(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,ee=1031,j=1033,M=33776,N=33777,P=33778,F=33779,te=35840,I=35841,ne=35842,re=35843,L=36196,ie=37492,ae=37496,R=37488,oe=37489,se=37490,z=37491,ce=37808,le=37809,ue=37810,de=37811,fe=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,Ee=36284,et=36285,tt=36286,nt=2300,B=2301,rt=2302,it=2303,at=2400,V=2401,ot=2402,H=3200,st=`srgb`,U=`srgb-linear`,ct=`linear`,lt=`srgb`,ut=7680,dt=35044,ft=35048,pt=2e3;function mt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ht(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function gt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function _t(){let e=gt(`canvas`);return e.style.display=`block`,e}var vt={};function yt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function bt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=bt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xt(...e){let t=e.join(` `);t in vt||(vt[t]=!0,W(...e))}function St(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Et=1234567,en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Tt[e&255]+Tt[e>>8&255]+Tt[e>>16&255]+Tt[e>>24&255]+`-`+Tt[t&255]+Tt[t>>8&255]+`-`+Tt[t>>16&15|64]+Tt[t>>24&255]+`-`+Tt[n&63|128]+Tt[n>>8&255]+`-`+Tt[n>>16&255]+Tt[n>>24&255]+Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]).toLowerCase()}function K(e,t,n){return Math.max(t,Math.min(n,e))}function rn(e,t){return(e%t+t)%t}function an(e,t,n){return(1-n)*e+n*t}function on(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function cn(e,t){if(t.constructor===Float32Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ln(e,t){if(t.constructor===Float32Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var un={DEG2RAD:en,RAD2DEG:tn,generateUUID:nn,clamp:K,euclideanModulo:rn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:an,damp:function(e,t,n,r){return an(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(rn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Et=e);let t=Et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*en},radToDeg:function(e){return e*tn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:on,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ln,denormalize:cn},dn=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(K(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(K(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new q,mn=new fn,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return xt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return xt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return xt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new J,gn=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:U,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ct:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[U]:{primaries:t,whitePoint:r,transfer:ct,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:st},outputColorSpaceConfig:{drawingBufferColorSpace:st}},[st]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:st}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=gt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=gt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new q,tr=class e extends wt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=nn(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new dn(0,0),this.repeat=new dn(1,1),this.center=new dn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var nr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=K(this.x,e.x,t.x),this.y=K(this.y,e.y,t.y),this.z=K(this.z,e.z,t.z),this.w=K(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=K(this.x,e,t),this.y=K(this.y,e,t),this.z=K(this.z,e,t),this.w=K(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(K(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nr(0,0,e,t),this.scissorTest=!1,this.viewport=new nr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ir=class extends rr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends tr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},or=class extends tr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Y=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new q,cr=new Y,lr=new q(0,0,0),ur=new q(1,1,1),dr=new q,fr=new q,pr=new q,mr=new Y,hr=new fn,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(K(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-K(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(K(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-K(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(K(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-K(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vr=0,yr=new q,br=new fn,xr=new Y,Sr=new q,Cr=new q,wr=new q,Tr=new fn,Er=new q(1,0,0),ei=new q(0,1,0),ti=new q(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=class e extends wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new gr,r=new fn,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Y},normalMatrix:{value:new J}}),this.matrix=new Y,this.matrixWorld=new Y,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};oi.DEFAULT_UP=new q(0,1,0),oi.DEFAULT_MATRIX_AUTO_UPDATE=!0,oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ci={type:`move`},li=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ui={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},di={h:0,s:0,l:0},fi={h:0,s:0,l:0};function pi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var mi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=st){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=rn(e,1),t=K(t,0,1),n=K(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=pi(i,r,e+1/3),this.g=pi(i,r,e),this.b=pi(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=st){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=st){let n=ui[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=st){return vn.workingToColorSpace(hi.copy(this),e),Math.round(K(hi.r*255,0,255))*65536+Math.round(K(hi.g*255,0,255))*256+Math.round(K(hi.b*255,0,255))}getHexString(e=st){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=st){vn.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(fi);let n=an(di.h,fi.h,t),r=an(di.s,fi.s,t),i=an(di.l,fi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new mi;mi.NAMES=ui;var gi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new q,vi=new q,yi=new q,bi=new q,xi=new q,Si=new q,Ci=new q,wi=new q,Ti=new q,Ei=new q,ea=new nr,ta=new nr,na=new nr,ra=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return!va(t,ca,la,ua,ha)||(t=[1,0,0,0,1,0,0,0,1],!va(t,ca,la,ua,ha))?!1:(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],va(t,ca,la,ua,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new q,new q,new q,new q,new q,new q,new q,new q],oa=new q,sa=new ia,ca=new q,la=new q,ua=new q,da=new q,fa=new q,pa=new q,ma=new q,ha=new q,ga=new q,_a=new q;function va(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ya=new q,ba=new dn,xa=0,Sa=class extends wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=dt,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix4(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyNormalMatrix(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.transformDirection(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.round(e*t)}},Ca=class extends Sa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wa=class extends Sa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ta=class extends Sa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ea=new ia,eo=new q,to=new q,no=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ea.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(eo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(to)),this.expandByPoint(eo.copy(e.center).sub(to))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ro=0,io=new Y,ao=new oi,oo=new q,so=new ia,co=new ia,lo=new q,uo=class e extends wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(mt(e)?wa:Ca)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return io.makeRotationFromQuaternion(e),this.applyMatrix4(io),this}rotateX(e){return io.makeRotationX(e),this.applyMatrix4(io),this}rotateY(e){return io.makeRotationY(e),this.applyMatrix4(io),this}rotateZ(e){return io.makeRotationZ(e),this.applyMatrix4(io),this}translate(e,t,n){return io.makeTranslation(e,t,n),this.applyMatrix4(io),this}scale(e,t,n){return io.makeScale(e,t,n),this.applyMatrix4(io),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ta(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(lo.addVectors(this.boundingBox.min,so.min),this.boundingBox.expandByPoint(lo),lo.addVectors(this.boundingBox.max,so.max),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(so.min),this.boundingBox.expandByPoint(so.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(so.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(lo.addVectors(so.min,co.min),so.expandByPoint(lo),lo.addVectors(so.max,co.max),so.expandByPoint(lo)):(so.expandByPoint(co.min),so.expandByPoint(co.max))}so.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lo.fromBufferAttribute(a,t),o&&(oo.fromBufferAttribute(e,t),lo.add(oo)),r=Math.max(r,n.distanceToSquared(lo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new dn,p=new dn,m=new dn,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lo.fromBufferAttribute(e,t),lo.normalize(),e.setXYZ(t,lo.x,lo.y,lo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sa(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fo=new q,po=new q,mo=new J,ho=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fo.subVectors(n,t).cross(po.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mo.getNormalMatrix(e),r=this.coplanarPoint(fo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},go=0,_o=class extends wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ut,this.stencilZFail=ut,this.stencilZPass=ut,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ho().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new dn().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dn().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vo=new q,yo=new q,bo=new q,xo=new q,So=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vo.copy(this.origin).addScaledVector(this.direction,t),vo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yo.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(yo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=xo.dot(this.direction),s=-xo.dot(bo),c=xo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yo).addScaledVector(bo,d),f}intersectSphere(e,t){if(e.radius<0)return null;vo.subVectors(e.center,this.origin);let n=vo.dot(this.direction),r=vo.dot(vo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,I=E-P*D,ne=O-N*A,re=k-P*A,L=ee-N*M,ie=j-P*M,ae=L*re-ie*ne,R=te*ie-I*L,oe=ne*I-re*te;if(r){if(ae<0||R<0||oe<0)return null}else if((ae<0||R<0||oe<0)&&(ae>0||R>0||oe>0))return null;let se=ae+R+oe;if(se===0)return null;let z=F*(ae*D+R*A+oe*M);return(se>0?z<0:z>0)?null:this.at(z/se,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Co=class extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new mi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wo=new Y,To=new So,Eo=new no,es=new q,ts=new q,ns=new q,rs=new q,is=new q,as=new q,os=new q,ss=new q,cs=class extends oi{constructor(e=new uo,t=new Co){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){as.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(is.fromBufferAttribute(s,e),a?as.addScaledVector(is,r):as.addScaledVector(is.sub(t),r))}t.add(as)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),To.copy(e.ray).recast(e.near),Eo.containsPoint(To.origin)===!1&&(To.intersectSphere(Eo,es)===null||To.origin.distanceToSquared(es)>(e.far-e.near)**2)||(wo.copy(i).invert(),To.copy(e.ray).applyMatrix4(wo),(n.boundingBox===null||To.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,To)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=us(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=us(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=us(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=us(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ls(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ss.copy(s),ss.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ss);return c<n.near||c>n.far?null:{distance:c,point:ss.clone(),object:e}}function us(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ts),e.getVertexPosition(c,ns),e.getVertexPosition(l,rs);let u=ls(e,t,n,r,ts,ns,rs,os);if(u){let e=new q;ra.getBarycoord(os,ts,ns,rs,e),i&&(u.uv=ra.getInterpolatedAttribute(i,s,c,l,e,new dn)),a&&(u.uv1=ra.getInterpolatedAttribute(a,s,c,l,e,new dn)),o&&(u.normal=ra.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};ra.getNormal(ts,ns,rs,t.normal),u.face=t,u.barycoord=e}return u}var ds=new nr,fs=new nr,ps=new nr,ms=new nr,hs=new Y,gs=new q,_s=new no,vs=new Y,ys=new So,bs=class extends cs{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new Y,this.bindMatrixInverse=new Y,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ia),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gs),this.boundingBox.expandByPoint(gs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new no),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,gs),this.boundingSphere.expandByPoint(gs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_s.copy(this.boundingSphere),_s.applyMatrix4(r),e.ray.intersectsSphere(_s)!==!1&&(vs.copy(r).invert(),ys.copy(e.ray).applyMatrix4(vs),this.boundingBox===null||ys.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ys))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;fs.fromBufferAttribute(r.attributes.skinIndex,e),ps.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ds.copy(t),t.set(0,0,0,0)):(ds.set(t.x,t.y,t.z,1),t.set(0,0,0)),ds.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ps.getComponent(e);if(r!==0){let i=fs.getComponent(e);hs.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ms.copy(ds).applyMatrix4(hs),r)}}return t.isVector4&&(t.w=ds.w),t.applyMatrix4(this.bindMatrixInverse)}},xs=class extends oi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Ss=class extends tr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=new Y,ws=new Y,Ts=class e{constructor(e=[],t=[]){this.uuid=nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Y)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Y;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ws;Cs.multiplyMatrices(i,t[r]),Cs.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ss(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new xs),this.bones.push(i),this.boneInverses.push(new Y().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Es=class extends Sa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ec=new Y,tc=new Y,nc=[],rc=new ia,ic=new Y,ac=new cs,oc=new no,sc=class extends cs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Es(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ic)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ec),rc.copy(e.boundingBox).applyMatrix4(ec),this.boundingBox.union(rc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new no),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ec),oc.copy(e.boundingSphere).applyMatrix4(ec),this.boundingSphere.union(oc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ac.geometry=this.geometry,ac.material=this.material,ac.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(n),e.ray.intersectsSphere(oc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ec),tc.multiplyMatrices(n,ec),ac.matrixWorld=tc,ac.raycast(e,nc);for(let e=0,n=nc.length;e<n;e++){let n=nc[e];n.instanceId=i,n.object=this,t.push(n)}nc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Es(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cc=new no,lc=new dn(.5,.5),uc=new q,dc=class{constructor(e=new ho,t=new ho,n=new ho,r=new ho,i=new ho,a=new ho){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cc)}intersectsSprite(e){return cc.center.set(0,0,0),cc.radius=.7071067811865476+lc.distanceTo(e.center),cc.applyMatrix4(e.matrixWorld),this.intersectsSphere(cc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(uc.x=r.normal.x>0?e.max.x:e.min.x,uc.y=r.normal.y>0?e.max.y:e.min.y,uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fc=new Y,pc=class e{constructor(){this.coordinateSystem=pt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];fc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new dc),n[e].setFromProjectionMatrix(fc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},mc=class extends _o{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new mi(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hc=new Y,gc=new So,_c=new no,vc=new q,yc=class extends oi{constructor(e=new uo,t=new mc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(r),_c.radius+=i,e.ray.intersectsSphere(_c)===!1)return;hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);vc.fromBufferAttribute(l,n),bc(vc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)vc.fromBufferAttribute(l,a),bc(vc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bc(e,t,n,r,i,a,o){let s=gc.distanceSqToPoint(e);if(s<n){let n=new q;gc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xc=class extends tr{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=i,this.minFilter=i,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this}},Sc=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cc=class extends tr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wc=class extends Cc{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tc=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ec=class e extends uo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ta(c,3)),this.setAttribute(`normal`,new Ta(l,3)),this.setAttribute(`uv`,new Ta(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},el=class e extends uo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ta(u,3)),this.setAttribute(`normal`,new Ta(d,3)),this.setAttribute(`uv`,new Ta(f,2));function _(n){let i=p,a=new dn,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tl=class e extends uo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ta(p,3)),this.setAttribute(`normal`,new Ta(m,3)),this.setAttribute(`uv`,new Ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},nl=class e extends uo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ta(p,3)),this.setAttribute(`normal`,new Ta(m,3)),this.setAttribute(`uv`,new Ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},rl=class e extends uo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Ta(c,3)),this.setAttribute(`normal`,new Ta(l,3)),this.setAttribute(`uv`,new Ta(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function il(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ol(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ol(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function al(e){let t={};for(let n=0;n<e.length;n++){let r=il(e[n]);for(let e in r)t[e]=r[e]}return t}function ol(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sl(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var ll={clone:il,merge:al},ul=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fl=class extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ul,this.fragmentShader=dl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=il(e.uniforms),this.uniformsGroups=sl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new mi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new dn().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new nr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Y().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pl=class extends fl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ml=class extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new mi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new dn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=H,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _l(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function vl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var yl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},bl=class extends yl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:at,endingEnd:at}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case V:i=e,o=2*t-n;break;case ot:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case V:a=e,s=2*n-t;break;case ot:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},xl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Sl=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends yl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=El(n,t,g,y,r);i[p]=wl(x,o,_,b,m)}return i}};function wl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Tl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function El(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=wl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Tl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var eu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_l(t,this.TimeBufferType),this.values=_l(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_l(e.times,Array),values:_l(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),vl(e.settings)&&(n.settings={inTangents:_l(e.settings.inTangents,Array),outTangents:_l(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case nt:t=this.InterpolantFactoryMethodDiscrete;break;case B:t=this.InterpolantFactoryMethodLinear;break;case rt:t=this.InterpolantFactoryMethodSmooth;break;case it:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nt;case this.InterpolantFactoryMethodLinear:return B;case this.InterpolantFactoryMethodSmooth:return rt;case this.InterpolantFactoryMethodBezier:return it}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;vl(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;vl(this.settings)&&(nu(this.settings.inTangents,e),nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ht(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,vl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function tu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function nu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}eu.prototype.ValueTypeName=``,eu.prototype.TimeBufferType=Float32Array,eu.prototype.ValueBufferType=Float32Array,eu.prototype.DefaultInterpolation=B;var ru=class extends eu{constructor(e,t,n){super(e,t,n)}};ru.prototype.ValueTypeName=`bool`,ru.prototype.ValueBufferType=Array,ru.prototype.DefaultInterpolation=nt,ru.prototype.InterpolantFactoryMethodLinear=void 0,ru.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};iu.prototype.ValueTypeName=`color`;var au=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};au.prototype.ValueTypeName=`number`;var ou=class extends yl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},su=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}};su.prototype.ValueTypeName=`quaternion`,su.prototype.InterpolantFactoryMethodSmooth=void 0;var cu=class extends eu{constructor(e,t,n){super(e,t,n)}};cu.prototype.ValueTypeName=`string`,cu.prototype.ValueBufferType=Array,cu.prototype.DefaultInterpolation=nt,cu.prototype.InterpolantFactoryMethodLinear=void 0,cu.prototype.InterpolantFactoryMethodSmooth=void 0;var lu=class extends eu{constructor(e,t,n,r){super(e,t,n,r)}};lu.prototype.ValueTypeName=`vector`;var uu={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(du(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!du(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function du(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var fu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},pu=class{constructor(e){this.manager=e===void 0?fu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var mu=new WeakMap,hu=class extends pu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=uu.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=mu.get(a);e===void 0&&(e=[],mu.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=gt(`img`);function s(){l(),t&&t(this);let n=mu.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}mu.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),uu.remove(`image:${e}`);let n=mu.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}mu.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),uu.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},gu=class extends pu{constructor(e){super(e)}load(e,t,n,r){let i=new tr,a=new hu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},_u=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new mi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vu=new Y,yu=new q,bu=new q,xu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dn(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new Y,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dc,this._frameExtents=new dn(1,1),this._viewportCount=1,this._viewports=[new nr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(yu),bu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){vu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(vu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Su=new q,Cu=new fn,wu=new q,Tu=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Y,this.projectionMatrix=new Y,this.projectionMatrixInverse=new Y,this.coordinateSystem=pt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Su,Cu,wu),wu.x===1&&wu.y===1&&wu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Su,Cu,wu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Su,Cu,wu),wu.x===1&&wu.y===1&&wu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Su,Cu,wu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Eu=new q,ed=new dn,td=new dn,nd=class extends Tu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Eu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Eu.x,Eu.y).multiplyScalar(-e/Eu.z),Eu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Eu.x,Eu.y).multiplyScalar(-e/Eu.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rd=class extends Tu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},id=class extends xu{constructor(){super(new rd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ad=class extends _u{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new id}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},od=class extends uo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},sd=-90,cd=1,ld=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nd(sd,cd,e,t);r.layers=this.layers,this.add(r);let i=new nd(sd,cd,e,t);i.layers=this.layers,this.add(i);let a=new nd(sd,cd,e,t);a.layers=this.layers,this.add(a);let o=new nd(sd,cd,e,t);o.layers=this.layers,this.add(o);let s=new nd(sd,cd,e,t);s.layers=this.layers,this.add(s);let c=new nd(sd,cd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ud=class extends nd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dd=RegExp(`[\\[\\]\\.:\\/]`,`g`),fd=`[^\\[\\]\\.:\\/]`,pd=`((?:WC+[\\/:])*)`.replace(`WC`,fd),md=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fd),hd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fd),gd=RegExp(`^`+pd+`([^\\[\\]:\\/]+)?`+md+hd+`$`),_d=[`material`,`materials`,`bones`,`map`],vd=class{constructor(e,t,n){let r=n||yd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dd,``)}static parseTrackName(e){let t=gd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_d.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yd.Composite=vd,yd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yd.prototype.GetterByBindingType=[yd.prototype._getValue_direct,yd.prototype._getValue_array,yd.prototype._getValue_arrayElement,yd.prototype._getValue_toArray],yd.prototype.SetterByBindingTypeAndVersioning=[[yd.prototype._setValue_direct,yd.prototype._setValue_direct_setNeedsUpdate,yd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yd.prototype._setValue_array,yd.prototype._setValue_array_setNeedsUpdate,yd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yd.prototype._setValue_arrayElement,yd.prototype._setValue_arrayElement_setNeedsUpdate,yd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yd.prototype._setValue_fromArray,yd.prototype._setValue_fromArray_setNeedsUpdate,yd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function bd(e,t,n,r){let i=xd(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case ee:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case re:return Math.max(e,16)*Math.max(t,8)/4;case te:case ne:return Math.max(e,8)*Math.max(t,8)/2;case L:case ie:case R:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case se:case z:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case de:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*8;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xd(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Sd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cd(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Z={common:{diffuse:{value:new mi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new dn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mi(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new mi(0xffffff)},opacity:{value:1},center:{value:new dn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},wd={basic:{uniforms:al([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:al([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new mi(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:al([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new mi(0)},specular:{value:new mi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:al([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new mi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:al([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new mi(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:al([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:al([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:al([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:al([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:al([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:al([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:al([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:al([Z.lights,Z.fog,{color:{value:new mi(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};wd.physical={uniforms:al([wd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new dn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new mi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new dn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new mi(0)},specularColor:{value:new mi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new dn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Td={r:0,b:0,g:0},Ed=new Y,ef=new J;ef.set(-1,0,0,0,1,0,0,0,1);function tf(e,t,n,r,i,a){let o=new mi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Td,cl(e)),n.buffers.color.setClear(Td.r,Td.g,Td.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new cs(new Ec(1,1,1),new fl({name:`BackgroundCubeMaterial`,uniforms:il(wd.backgroundCube.uniforms),vertexShader:wd.backgroundCube.vertexShader,fragmentShader:wd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ed.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ef),l.material.toneMapped=vn.getTransfer(i.colorSpace)!==lt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new cs(new tl(2,2),new fl({name:`BackgroundMaterial`,uniforms:il(wd.background.uniforms),vertexShader:wd.background.vertexShader,fragmentShader:wd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vn.getTransfer(i.colorSpace)!==lt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function nf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function rf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function af(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function of(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ho,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var sf=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ec(5,5,5),i=new fl({name:`CubemapFromEquirect`,uniforms:il(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new cs(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new ld(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cf=256,lf=3,uf=20,df=256,ff=16,pf=3,mf=new q,hf=new mi,gf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ld(1,10,null),this._boxMesh=new cs(new Ec(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hf));let h=new ld(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cf,on(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_f(e,!1,!1),n=Math.log2(e)-lf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_f(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yf(),this._integrationMaterial=bf());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ff);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pf)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(df*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=xf());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function _f(e,t,n){return new sf(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:U,depthBuffer:n})}function vf(e,t,n){return new fl({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yf(){return vf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${df}u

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
	`)}function bf(){return vf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ff}},`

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
	`)}function xf(){return vf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uf}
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
	`)}function Sf(){return vf(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Cf(){return vf(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new sf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new gf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Tf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&xt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ef(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?wa:Ca)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ep(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function tp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function np(e,t,n){let r=new WeakMap,i=new nr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ar(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new dn(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function rp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ip={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ap(e,t,n,r,i,a){let o=new ir(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new uo;u.setAttribute(`position`,new Ta([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ta([0,2,0,0,2,0],2));let d=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new cs(u,d),p=new rd(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ir(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new ir(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Cc(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ip[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var op=new tr,sp=new Cc(1,1),cp=new wc(1),lp=new ar,up=new or,dp=new Sc,fp=[],pp=[],mp=new Float32Array(16),hp=new Float32Array(9),gp=new Float32Array(4);function _p(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fp[i];if(a===void 0&&(a=new Float32Array(i),fp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bp(e,t){let n=pp[t];n===void 0&&(n=new Int32Array(t),pp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vp(n,t))return;e.uniform2fv(this.addr,t),yp(n,t)}}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vp(n,t))return;e.uniform3fv(this.addr,t),yp(n,t)}}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vp(n,t))return;e.uniform4fv(this.addr,t),yp(n,t)}}function Tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yp(n,t)}else{if(vp(n,r))return;gp.set(r),e.uniformMatrix2fv(this.addr,!1,gp),yp(n,r)}}function Ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yp(n,t)}else{if(vp(n,r))return;hp.set(r),e.uniformMatrix3fv(this.addr,!1,hp),yp(n,r)}}function em(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yp(n,t)}else{if(vp(n,r))return;mp.set(r),e.uniformMatrix4fv(this.addr,!1,mp),yp(n,r)}}function tm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vp(n,t))return;e.uniform2iv(this.addr,t),yp(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vp(n,t))return;e.uniform3iv(this.addr,t),yp(n,t)}}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vp(n,t))return;e.uniform4iv(this.addr,t),yp(n,t)}}function am(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vp(n,t))return;e.uniform2uiv(this.addr,t),yp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vp(n,t))return;e.uniform3uiv(this.addr,t),yp(n,t)}}function cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vp(n,t))return;e.uniform4uiv(this.addr,t),yp(n,t)}}function lm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function um(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?lm(sp):op,n.setTexture2D(t||a,i)}function dm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||up,i)}function fm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?lm(cp):dp,n.setTextureCube(t||a,i)}function pm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lp,i)}function mm(e){switch(e){case 5126:return xp;case 35664:return Sp;case 35665:return Cp;case 35666:return wp;case 35674:return Tp;case 35675:return Ep;case 35676:return em;case 5124:case 35670:return tm;case 35667:case 35671:return nm;case 35668:case 35672:return rm;case 35669:case 35673:return im;case 5125:return am;case 36294:return om;case 36295:return sm;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}function hm(e,t){e.uniform1fv(this.addr,t)}function gm(e,t){let n=_p(t,this.size,2);e.uniform2fv(this.addr,n)}function _m(e,t){let n=_p(t,this.size,3);e.uniform3fv(this.addr,n)}function vm(e,t){let n=_p(t,this.size,4);e.uniform4fv(this.addr,n)}function ym(e,t){let n=_p(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bm(e,t){let n=_p(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xm(e,t){let n=_p(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sm(e,t){e.uniform1iv(this.addr,t)}function Cm(e,t){e.uniform2iv(this.addr,t)}function wm(e,t){e.uniform3iv(this.addr,t)}function Tm(e,t){e.uniform4iv(this.addr,t)}function Em(e,t){e.uniform1uiv(this.addr,t)}function eh(e,t){e.uniform2uiv(this.addr,t)}function th(e,t){e.uniform3uiv(this.addr,t)}function nh(e,t){e.uniform4uiv(this.addr,t)}function rh(e,t,n){let r=this.cache,i=t.length,a=bp(n,i),o;vp(r,a)||(e.uniform1iv(this.addr,a),yp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?lm(sp):op;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ih(e,t,n){let r=this.cache,i=t.length,a=bp(n,i);vp(r,a)||(e.uniform1iv(this.addr,a),yp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||up,a[e])}function ah(e,t,n){let r=this.cache,i=t.length,a=bp(n,i),o;vp(r,a)||(e.uniform1iv(this.addr,a),yp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?lm(cp):dp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function oh(e,t,n){let r=this.cache,i=t.length,a=bp(n,i);vp(r,a)||(e.uniform1iv(this.addr,a),yp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lp,a[e])}function sh(e){switch(e){case 5126:return hm;case 35664:return gm;case 35665:return _m;case 35666:return vm;case 35674:return ym;case 35675:return bm;case 35676:return xm;case 5124:case 35670:return Sm;case 35667:case 35671:return Cm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return eh;case 36295:return th;case 36296:return nh;case 35678:case 36198:case 36298:case 36306:case 35682:return rh;case 35679:case 36299:case 36307:return ih;case 35680:case 36300:case 36308:case 36293:return ah;case 36289:case 36303:case 36311:case 36292:return oh}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mm(t.type)}},lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sh(t.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function fh(e,t){e.seq.push(t),e.map[t.id]=t}function ph(e,t,n){let r=e.name,i=r.length;for(dh.lastIndex=0;;){let a=dh.exec(r),o=dh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fh(n,l===void 0?new ch(s,e,t):new lh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new uh(s),fh(n,e)),n=e}}}var mh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ph(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gh=37297,_h=0;function vh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yh=new J;function bh(e){vn._getMatrix(yh,vn.workingColorSpace,e);let t=`mat3( ${yh.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case ct:return[t,`LinearTransferOETF`];case lt:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vh(e.getShaderSource(t),r)}return i}var Sh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Ch=new q;function wh(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Th(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Eh(e){return e!==``}function eg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function rg(e){return e.replace(ng,ig)}function ig(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return rg(n)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function og(e){return e.replace(ag,sg)}function sg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var lg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ug={302:`ENVMAP_MODE_REFRACTION`},dg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return lg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ug[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:dg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Eh).join(`
`),p=wh(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Eh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Eh).join(`
`)).length>0&&(g+=`
`)):(h=[cg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Eh).join(`
`),g=[cg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Sh[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=bh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(Ch),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ch.x.toFixed(4)}, ${Ch.y.toFixed(4)}, ${Ch.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Eh).join(`
`)),o=rg(o),o=eg(o,n),o=tg(o,n),s=rg(s),s=eg(s,n),s=tg(s,n),o=og(o),s=og(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hh(i,i.VERTEX_SHADER,v),x=hh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xh(i,b,`vertex`),n=xh(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mh(i,m),w=Th(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_h++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var pg=0,mg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hg(e),t.set(e,n)),n}},hg=class{constructor(e){this.id=pg++,this.code=e,this.usedTimes=0}};function gg(e,t,n,r,i,a){let o=new _r,s=new mg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=wd[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,I=te&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,R=!!i.emissiveMap,oe=!!i.metalnessMap,se=!!i.roughnessMap,z=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=z&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,ye=le&&!!i.diffuseRoughnessMap,be=fe&&!!i.iridescenceMap,xe=fe&&!!i.iridescenceThicknessMap,Se=pe&&!!i.sheenColorMap,Ce=pe&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=me&&!!i.transmissionMap,tt=me&&!!i.thicknessMap,nt=!!i.gradientMap,B=!!i.alphaMap,rt=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,V=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(V=e.toneMapping);let ot=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,H={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:I,envMapMaxLod:I?ot.length-1:null,envMapSize:I?ot[0].width:null,aoMap:ne,lightMap:re,bumpMap:L,normalMap:ie,displacementMap:ae,emissiveMap:R,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:oe,roughnessMap:se,anisotropy:z,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:ye,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:pe,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:me,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:rt,alphaHash:it,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:R&&p(i.emissiveMap.channel),metalnessMapUv:oe&&p(i.metalnessMap.channel),roughnessMapUv:se&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:B&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||z),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||B),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:R&&i.emissiveMap.isVideoTexture===!0&&vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return H.vertexUv1s=c.has(1),H.vertexUv2s=c.has(2),H.vertexUv3s=c.has(3),c.clear(),H},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wd[t];n=ll.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new fg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _g(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function vg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||vg),r.length>1&&r.sort(t||yg),i.length>1&&i.sort(t||yg)}}}function xg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new bg,e.set(t,[i])):n>=r.length?(i=new bg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Sg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new mi};break;case`SpotLight`:n={position:new q,direction:new q,color:new mi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new mi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new mi,groundColor:new mi};break;case`RectAreaLight`:n={color:new mi,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function Cg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dn};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dn,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var wg=0;function Tg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Eg(e){let t=new Sg,n=Cg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new Y,o=new Y;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Tg);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=wg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function e_(e){let t=new Eg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function t_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new e_(e),t.set(n,[a])):r>=i.length?(a=new e_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,i_=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],a_=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],o_=new Y,s_=new q,c_=new q;function l_(e,t,n){let r=new dc,a=new dn,o=new dn,c=new nr,l=new hl,u=new gl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new fl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dn},radius:{value:4}},vertexShader:n_,fragmentShader:r_}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new uo;y.setAttribute(`position`,new Sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new cs(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){W(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ir(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Cc(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new sf(a.x),p.map.depthTexture=new wc(a.x,h)):(p.map=new ir(a.x,a.y),p.map.depthTexture=new Cc(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),s_.setFromMatrixPosition(d.matrixWorld),e.position.copy(s_),c_.copy(e.position),c_.add(i_[t]),e.up.copy(a_[t]),e.lookAt(c_),e.updateMatrixWorld(),n.makeTranslation(-s_.x,-s_.y,-s_.z),o_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(o_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ir(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function u_(e,t){let n=new function(){let t=!1,n=new nr,r=null,i=new nr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new mi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new nr().fromArray(P),I=new nr().fromArray(F);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),se(!1),z(1),L(e.CULL_FACE),oe(0);function L(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let R={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function oe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(L(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(R[r],R[i],R[o],R[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function se(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function z(t){t===0?ie(e.CULL_FACE):(L(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:ie,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:oe,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),se(o),t.blending===1&&t.transparent===!1?oe(0):oe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:se,setCullFace:z,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?L(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new mi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function d_(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new dn,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):gt(`canvas`)}function O(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?ct:vn.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){ne(e.target)}function I(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,te),F(e),L(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function re(e){e.removeEventListener(`dispose`,I),F(e),ae(e)}function L(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ie(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ae(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ne(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let R=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function z(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ce={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},le={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,ce[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,ce[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,ce[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,le[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,le[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ue[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=pe(r.start,n.width,4),c=pe(t.start,n.width,4);r.start<=i+1&&s===c&&pe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function he(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=fe(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=vn.getPrimaries(vn.workingColorSpace),r=n.colorSpace===``?null:vn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=we(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=j(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);de(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=N(n,t);if(n.isDepthTexture)u=M(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&me(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=bd(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=bd(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Te(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Te(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r){if(n.image.length!==6)return;let i=fe(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=vn.getPrimaries(vn.workingColorSpace),s=n.colorSpace===``?null:vn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=we(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=j(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=N(n,h),C;if(de(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=M(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Te(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=j(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Se(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=j(a.internalFormat,o,s,a.normalized,a.colorSpace);Ce(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?z(n.depthTexture,0):se(n.depthTexture,0);let s=a.__webglTexture,c=Se(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ce(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)ye(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(n.__webglFramebuffer[0],t,0):ye(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=R;return e>=p.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),R+=1,e},this.resetTextureUnits=function(){R=0},this.getTextureUnits=function(){return R},this.setTextureUnits=function(e){R=e},this.setTexture2D=se,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=z,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,I),P(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ce(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=j(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),de(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)_e(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else _e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),de(s,i),_e(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),de(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)_e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else _e(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}C.clear(),b.clear()}}function f_(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,h_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fl({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new cs(new tl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g_=class extends wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new h_,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new dn,k=null,A=null,ee=new nd;ee.viewport=new nr;let j=new nd;j.viewport=new nr;let M=[ee,j],N=new ud,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new li,C[e]=t),t.getHandSpace()};function te(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ir(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Cc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ir(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;re(N,i);for(let e=0;e<a.length;e++)re(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),L(e,N,i)};function L(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ie=null,ae=new Sd;ae.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new nd,o.layers.enable(n),o.viewport=new nr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Tc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},__=new Y,v_=new J;v_.set(-1,0,0,0,1,0,0,0,1);function y_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(v_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function b_(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S_=null;function C_(){return S_===null&&(S_=new Ss(x_,16,16,A,_),S_.name=`DFG_LUT`,S_.minFilter=s,S_.magFilter=s,S_.wrapS=n,S_.wrapT=n,S_.generateMipmaps=!1,S_.needsUpdate=!0),S_}var w_=class{constructor(e={}){let{canvas:t=_t(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([j,ee,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,I=null,ne=null,re=null,L=null;this._outputColorSpace=st;let ie=0,ae=0,R=null,oe=-1,se=null,z=new nr,ce=new nr,le=null,ue=new mi(0),de=0,fe=t.width,pe=t.height,me=1,he=null,ge=null,_e=new nr(0,0,fe,pe),ve=new nr(0,0,fe,pe),ye=!1,be=new dc,xe=new pc,Se=!1,Ce=!1,we=new Y,Te=new q,Ee=new nr,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function nt(){return R===null?me:1}let B=n;function rt(e,n){return t.getContext(e,n)}let it,at,V,ot,H,U,ct,lt,ut,dt,ft,mt,ht,gt,vt,bt,xt,Ct,wt,Tt,Et,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,rn,!1),t.addEventListener(`webglcontextrestored`,an,!1),t.addEventListener(`webglcontextcreationerror`,on,!1),B===null){let t=`webgl2`;if((B=rt(t,e))===null)throw rt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,rn,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),G(`WebGLRenderer: `+e.message),e}function nn(){it=new Tf(B),it.init(),Et=new f_(B,it),at=new af(B,it,e,Et),V=new u_(B,it),at.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),ne=B.createFramebuffer(),re=B.createFramebuffer(),L=B.createFramebuffer(),ot=new tp(B),H=new _g,U=new d_(B,it,V,H,at,Et,ot),ct=new wf(F),lt=new Cd(B),en=new nf(B,lt),ut=new Ef(B,lt,ot,en),dt=new rp(B,ut,lt,en,ot),Ct=new np(B,at,U),vt=new of(H),ft=new gg(F,ct,it,at,en,vt),mt=new y_(F,H),ht=new xg,gt=new t_(it),xt=new tf(F,ct,V,dt,x,s),bt=new l_(F,dt,at),tn=new b_(B,ot,at,V),wt=new rf(B,it,ot),Tt=new ep(B,it,ot),ot.programs=ft.programs,F.capabilities=at,F.extensions=it,F.properties=H,F.renderLists=ht,F.shadowMap=bt,F.state=V,F.info=ot}S!==1009&&(P=new ap(S,t.width,t.height,o,r,i));let K=new g_(F,B);this.xr=K,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=it.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=it.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){K.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*me,pe*me).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(z)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),V.viewport(z.copy(_e).multiplyScalar(nt()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),V.scissor(ce.copy(ve).multiplyScalar(nt()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){V.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(R!==null){let t=R.texture.format;e=C.has(t)}if(e){let e=R.texture.type,t=w.has(e),n=xt.getClearColor(),r=xt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rn,!1),t.removeEventListener(`webglcontextrestored`,an,!1),t.removeEventListener(`webglcontextcreationerror`,on,!1),xt.dispose(),ht.dispose(),gt.dispose(),U.dispose(),H.dispose(),ct.dispose(),dt.dispose(),ut.dispose(),en.dispose(),tn.dispose(),ft.dispose(),K.dispose(),K.removeEventListener(`sessionstart`,un),K.removeEventListener(`sessionend`,dn),fn.stop()};function rn(e){e.preventDefault(),yt(`WebGLRenderer: Context Lost.`),te=!0}function an(){yt(`WebGLRenderer: Context Restored.`),te=!1;let e=ot.autoReset,t=bt.enabled,n=bt.autoUpdate,r=bt.needsUpdate,i=bt.type;nn(),ot.autoReset=e,bt.enabled=t,bt.autoUpdate=n,bt.needsUpdate=r,bt.type=i}function on(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function sn(e){let t=e.target;t.removeEventListener(`dispose`,sn),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ft.releaseProgram(e)}),e.isShaderMaterial&&ft.releaseShaderCache(e))})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=et);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Cn(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ut.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;en.setup(i,r,s,n,c);let h,g=wt;if(c!==null&&(h=lt.get(c),(g=Tt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*nt()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*nt()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(it.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?lt.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function cn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Se===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),A=gt.get(n),A.init(t),N.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Ce=this.localClippingEnabled,(Se=vt.init(this.clippingPlanes,Ce))===!0&&vt.setGlobalState(this.clippingPlanes,t),I!==null&&bt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];cn(o,n,t,e),r.add(o)}else cn(i,n,t,e),r.add(i)}}),A=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}it.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ln=null;function un(){fn.stop()}function dn(){fn.start()}let fn=new Sd;fn.setAnimationLoop(function(e){ln&&ln(e)}),typeof self<`u`&&fn.setContext(self),this.setAnimationLoop=function(e){ln=e,K.setAnimationLoop(e),e===null?fn.stop():fn.start()},K.addEventListener(`sessionstart`,un),K.addEventListener(`sessionend`,dn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;I!==null&&I.renderStart(e,t);let n=K.enabled===!0&&K.isPresenting===!0,r=P!==null&&(R===null||n)&&P.begin(F,R);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(t),t=K.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,R),A=gt.get(e,N.length),A.init(t),A.state.textureUnits=U.getTextureUnits(),N.push(A),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(we,pt,t.reversedDepth),Ce=this.localClippingEnabled,Se=vt.init(this.clippingPlanes,Ce),O=ht.get(e,M.length),O.init(),M.push(O),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&pn(e,t,-1/0,F.sortObjects)}pn(e,t,0,F.sortObjects),O.finish(),I!==null&&I.updateLights(A.state.lightsArray),F.sortObjects===!0&&O.sort(he,ge),(tt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1)&&xt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&vt.beginShadows();let i=A.state.shadowsArray;if(bt.render(i,e,t),Se===!0&&vt.endShadows(),(r&&P.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)J(n,r,e,i[t]);tt&&xt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mn(O,e,n,n.viewport)}}else r.length>0&&J(n,r,e,t),tt&&xt.render(e),mn(O,e,t)}R!==null&&ae===0&&(U.updateMultisampleRenderTarget(R),U.updateRenderTargetMipmap(R)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),en.resetDefaultState(),oe=-1,se=null,N.pop(),N.length>0?(A=N[N.length-1],U.setTextureUnits(A.state.textureUnits),Se===!0&&vt.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,M.pop(),O=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()};function pn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ee.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=dt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=dt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ee.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ee.copy(e.boundingSphere.center)),Ee.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ee.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ee.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pn(i[e],t,n,r)}function mn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Se===!0&&vt.setGlobalState(F.clippingPlanes,n),r&&V.viewport(z.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function J(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=it.has(`EXT_color_buffer_half_float`)||it.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new ir(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,at.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||z;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ue),(de=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),tt&&xt.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Se===!0&&vt.setGlobalState(F.clippingPlanes,r),hn(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),it.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(ue,de),p!==void 0&&(r.viewport=p),F.toneMapping=f}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function _n(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=et);let r=H.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=ft.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=ft.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ct.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,sn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=ft.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=ft.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_n(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e,t,n,r,i){t.isScene!==!0&&(t=et),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=R===null?F.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:vn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ct.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=A.state.lights;if(Se===!0&&(Ce===!0||e!==se)){let t=e===se&&r.id===oe;vt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_n(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?bn(r,t,i,s,h):yn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(V.useProgram(S.program)&&(T=w=C=!0),r.id!==oe&&(oe=r.id,w=!0),C||se!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(B,`projectionMatrix`,e.projectionMatrix),E.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(B,Te.setFromMatrixPosition(e.matrixWorld)),at.logarithmicDepthBuffer&&E.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(B,`sunShadowMap`,y.state.sunShadowMap,U),y.state.directionalShadowMap.length>0&&E.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,U),y.state.spotShadowMap.length>0&&E.setValue(B,`spotShadowMap`,y.state.spotShadowMap,U),y.state.pointShadowMap.length>0&&E.setValue(B,`pointShadowMap`,y.state.pointShadowMap,U)),i.isSkinnedMesh){E.setOptional(B,i,`bindMatrix`),E.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(E.setOptional(B,i,`batchingTexture`),E.setValue(B,`batchingTexture`,i._matricesTexture,U),E.setOptional(B,i,`batchingIdTexture`),E.setValue(B,`batchingIdTexture`,i._indirectTexture,U),E.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Ct.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=C_()),w){if(E.setValue(B,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&wn(O,T),a&&r.fog===!0&&mt.refreshFogUniforms(O,a),mt.refreshMaterialUniforms(O,r,me,pe,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}mh.upload(B,xn(v),O,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mh.upload(B,xn(v),O,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(B,`center`,i.center),E.setValue(B,`modelViewMatrix`,i.modelViewMatrix),E.setValue(B,`normalMatrix`,i.normalMatrix),E.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,S),tn.bind(n,S)}}return S}function wn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){R=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),z.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,V.viewport(z),V.scissor(ce),V.setScissorTest(le),oe=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,z.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else z.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=ne),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(z),V.scissor(ce),V.setScissorTest(le),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}oe=-1};function Tn(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=at.textureFormatReadable(e.format),t.__typeReadable=at.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{let e=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Tn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Et.convert(l),Et.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=R===null?null:H.get(R).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await St(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,re),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){ie=0,ae=0,R=null,V.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},T_=4.3,E_=.24,e1=class{world;camera;pivot=new q;arm=T_;fov=64;dip=0;dipV=0;dir=new q;get length(){return this.arm}constructor(e,t){this.world=e,this.camera=new nd(64,t,.1,9500)}jump(e,t,n){this.pivot.set(e,t+1.5,n),this.arm=T_,this.dip=this.dipV=0,this.fov=64}bump(e){this.dipV-=e}update(e,t,n,r,i,a,o,s,c){let l=this.pivot,u=1-Math.exp(-32*e),d=1-Math.exp(-(13+Math.abs(i)*1.5)*e),f=n+s;l.x+=(t-l.x)*u,l.z+=(r-l.z)*u,l.y+=(f-l.y)*d;let p=n+Math.min(1.4,s),m=l.x-t,h=l.y-p,g=l.z-r,_=Math.hypot(m,h,g),v=l.x,y=l.y,b=l.z;if(_>1e-4){let e=this.world.cast(t,p,r,0,E_,m/_,h/_,g/_,_);if(e){let n=Math.max(0,e.t-.01)/_;v=t+m*n,y=p+h*n,b=r+g*n}}this.dipV+=(-this.dip*190-this.dipV*21)*e,this.dip+=this.dipV*e;let x=un.clamp((-i-9)/34,0,1),S=T_+x*1.5+(o<-.7?(-o-.7)*1.4:0),C=a*2*Math.PI,w=Math.cos(o),T=this.dir.set(Math.sin(C)*w,Math.sin(o),Math.cos(C)*w),E=this.world.cast(v,y,b,0,E_,-T.x,-T.y,-T.z,S),D=E?Math.max(.05,E.t-.02):S;this.arm=Math.min(D,this.arm+(S-this.arm)*(1-Math.exp(-(S<this.arm?7:5)*e))),this.camera.position.set(v-T.x*this.arm,y-T.y*this.arm+Math.max(-.1,Math.min(.1,this.dip))*Math.min(1,this.arm/2),b-T.z*this.arm),this.camera.up.set(0,1,0),this.camera.lookAt(this.camera.position.x+T.x,this.camera.position.y+T.y,this.camera.position.z+T.z);let O=64+(this.camera.aspect<1?12:0)+x*20+c*5;this.fov+=(O-this.fov)*(1-Math.exp(-4*e)),Math.abs(this.camera.fov-this.fov)>.01&&(this.camera.fov=this.fov,this.camera.updateProjectionMatrix()),this.camera.updateMatrixWorld()}},t1=6.283185307179586;function n1(e){e-=Math.floor(e);let t=1;e>=.5&&(e-=.5,t=-1),e>.25&&(e=.5-e);let n=e*t1,r=n*n;return t*n*(1-r/6*(1-r/20*(1-r/42*(1-r/72*(1-r/110*(1-r/156))))))}var r1=e=>n1(e+.25);function i1(e,t){let n=Math.abs(e),r=Math.abs(t),i=Math.max(n,r);if(i<1e-12)return 0;let a=Math.min(n,r)/i,o=a/(1+Math.sqrt(1+a*a)),s=o*o,c=2*o*(1-s*(1/3-s*(.2-s*(1/7-s*(1/9-s*(1/11-s/13))))))/t1;return n>r&&(c=.25-c),t<0&&(c=.5-c),e<0&&(c=1-c),c>=1?0:c}var a1=(e,t,n)=>e<t?t:e>n?n:e;function o1(e,t){let n=e-t+.5;return n-Math.floor(n)-.5}function s1(e,t,n){let r=r1(e),i=n1(e),a=r1(t),o=n1(t),s=r1(n),c=n1(n);return[r*s+i*o*c,a*c,-i*s+r*o*c,-r*c+i*o*s,a*s,i*c+r*o*s,i*a,-o,r*a]}function c1(e,t){let n=Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[r*3+i]=e[i]*t[r*3]+e[3+i]*t[r*3+1]+e[6+i]*t[r*3+2];return n}function l1(e){let t=e.m,n,r,i;return e.kind===0?(n=Math.abs(t[0])*e.a+Math.abs(t[3])*e.b+Math.abs(t[6])*e.c,r=Math.abs(t[1])*e.a+Math.abs(t[4])*e.b+Math.abs(t[7])*e.c,i=Math.abs(t[2])*e.a+Math.abs(t[5])*e.b+Math.abs(t[8])*e.c):(n=Math.abs(t[3])*e.b+e.a,r=Math.abs(t[4])*e.b+e.a,i=Math.abs(t[5])*e.b+e.a),e.x0=e.x-n,e.x1=e.x+n,e.y0=e.y-r,e.y1=e.y+r,e.z0=e.z-i,e.z1=e.z+i,e}var u1={x:0,y:1,z:0};function d1(e,t,n,r){let i=e.m,a=t-e.x,o=n-e.y,s=r-e.z,c=i[0]*a+i[1]*o+i[2]*s,l=i[3]*a+i[4]*o+i[5]*s,u=i[6]*a+i[7]*o+i[8]*s,d=0,f=0,p=0,m;if(e.kind===0){let t=Math.abs(c)-e.a,n=Math.abs(l)-e.b,r=Math.abs(u)-e.c;if(t<=0&&n<=0&&r<=0)n>=t&&n>=r?(m=n,f=l<0?-1:1):t>=r?(m=t,d=c<0?-1:1):(m=r,p=u<0?-1:1);else{let e=t>0?t:0,i=n>0?n:0,a=r>0?r:0;m=Math.sqrt(e*e+i*i+a*a),d=(c<0?-e:e)/m,f=(l<0?-i:i)/m,p=(u<0?-a:a)/m}}else if(e.kind===1){let t=Math.sqrt(c*c+u*u),n=t-e.a,r=Math.abs(l)-e.b,i=t>1e-9?c/t:1,a=t>1e-9?u/t:0;if(n<=0&&r<=0)r>=n?(m=r,f=l<0?-1:1):(m=n,d=i,p=a);else{let e=n>0?n:0,t=r>0?r:0;m=Math.sqrt(e*e+t*t),d=i*e/m,p=a*e/m,f=(l<0?-t:t)/m}}else{let t=l-(l<-e.b?-e.b:l>e.b?e.b:l),n=Math.sqrt(c*c+t*t+u*u);m=n-e.a,n>1e-9?(d=c/n,f=t/n,p=u/n):d=1}return u1.x=i[0]*d+i[3]*f+i[6]*p,u1.y=i[1]*d+i[4]*f+i[7]*p,u1.z=i[2]*d+i[5]*f+i[8]*p,m}var f1={y:0};function p1(e,t,n,r,i){let a=0,o=i;if(i>0){if(e.m[4]>.999999&&e.kind!==2){let t=e.y-n;a=o=t<0?0:t>i?i:t}else for(let i=0;i<18;i++){let i=(o-a)*.382,s=a+i,c=o-i;d1(e,t,n+s,r)<=d1(e,t,n+c,r)?o=c:a=s}}return f1.y=(a+o)/2,d1(e,t,n+f1.y,r)}var m1=[1,0,0,0,1,0,0,0,1],h1=1/120;function g1(e,t){let n=t/(e.period*120)+e.phase,[r,i,a]=e.p;if(e.kind===`slide`){let t=n1(n);return{x:r+e.v[0]*t,y:i+e.v[1]*t,z:a+e.v[2]*t,m:m1}}if(e.kind===`orbit`){let t=e.v[0]*r1(n),o=e.v[0]*n1(n);return{x:r+t*r1(e.v[2]),y:i+o,z:a-t*n1(e.v[2]),m:m1}}if(e.kind===`swing`){let t=e.v[1]*n1(n),o=e.v[0],s=o*n1(t),c=c1(s1(e.v[2],0,0),c1(s1(0,0,t),s1(-e.v[2],0,0)));return{x:r+s*r1(e.v[2]),y:i-o*r1(t),z:a-s*n1(e.v[2]),m:c}}return e.kind===`roll`?{x:r,y:i,z:a,m:c1(s1(e.v[2],0,0),s1(0,0,n-Math.floor(n)))}:{x:r,y:i,z:a,m:s1(n-Math.floor(n),0,0)}}function _1(e,t,n,r){let i=s1(t.r[0],t.r[1],t.r[2]),a=t.s,[o,s,c]=e.p;return l1({kind:e.k===`box`?0:e.k===`cyl`?1:2,x:t.p[0]+(i[0]*o+i[3]*s+i[6]*c)*a,y:t.p[1]+(i[1]*o+i[4]*s+i[7]*c)*a,z:t.p[2]+(i[2]*o+i[5]*s+i[8]*c)*a,m:e.r?c1(i,s1(e.r[0],e.r[1],e.r[2])):i,a:e.s[0]*a,b:e.s[1]*a,c:e.s[2]*a,surface:e.f,owner:n,mover:r,x0:0,y0:0,z0:0,x1:0,y1:0,z1:0,stamp:0})}var v1=4,y1=(e,t,n)=>((e+512)*1024+(n+512))*256+(t+8),b1=class{base;cells=new Map;shapes=[];movers=[];y0=1/0;y1=-1/0;constructor(e,t,n){this.base=n,this.movers=e.movers.map(e=>({def:e,pose:g1(e,0),last:g1(e,0),shapes:[],home:[],reach:0,posed:-1})),e.items.forEach((e,r)=>{for(let i of t[e.a]){let t=_1(i,e,n+r,e.m<0?-1:n+e.m);if(e.m>=0){let n=this.movers[e.m];n.home.push(t),n.shapes.push({...t,m:t.m.slice()}),n.reach=Math.max(n.reach,Math.sqrt(t.x*t.x+t.y*t.y+t.z*t.z)+Math.sqrt(t.a*t.a+t.b*t.b+t.c*t.c)+(t.kind===2?t.a:0))}else{this.shapes.push(t),this.y0=Math.min(this.y0,t.y0),this.y1=Math.max(this.y1,t.y1);for(let e=Math.floor(t.x0/v1);e<=Math.floor(t.x1/v1);e++)for(let n=Math.floor(t.y0/v1);n<=Math.floor(t.y1/v1);n++)for(let r=Math.floor(t.z0/v1);r<=Math.floor(t.z1/v1);r++){let i=y1(e,n,r),a=this.cells.get(i);a?a.push(t):this.cells.set(i,[t])}}}})}setTick(e){for(let t of this.movers)t.last=g1(t.def,e-1),t.pose=g1(t.def,e),t.posed=-1}static pose(e,t){if(e.posed===t)return e.shapes;let{x:n,y:r,z:i,m:a}=e.pose;e.posed=t;for(let t=0;t<e.home.length;t++){let o=e.home[t],s=e.shapes[t];s.x=n+a[0]*o.x+a[3]*o.y+a[6]*o.z,s.y=r+a[1]*o.x+a[4]*o.y+a[7]*o.z,s.z=i+a[2]*o.x+a[5]*o.y+a[8]*o.z,s.m=a===m1?o.m:c1(a,o.m),l1(s)}return e.shapes}},x1=class{models;always;chunks=new Map;near=[];order=[];stamp=0;tick=0;constructor(e,t=[]){this.models=e,this.always=t;for(let e of t)l1(e)}add(e){let t=new b1(e,this.models,e.i*1e4);t.setTick(this.tick),this.chunks.set(e.i,t),this.sort()}remove(e){this.chunks.delete(e),this.sort()}sort(){this.order=[...this.chunks.keys()].sort((e,t)=>e-t).map(e=>this.chunks.get(e))}has(e){return this.chunks.has(e)}get loaded(){return[...this.chunks.keys()]}setTick(e){this.tick=e;for(let t of this.chunks.values())t.movers.length&&t.setTick(e)}mover(e){return this.chunks.get(Math.floor(e/1e4))?.movers[e%1e4]}query(e,t,n,r,i,a){let o=this.near,s=++this.stamp;o.length=0;let c=c=>{c.x0<=r&&c.x1>=e&&c.y0<=i&&c.y1>=t&&c.z0<=a&&c.z1>=n&&c.stamp!==s&&(c.stamp=s,o.push(c))};for(let e of this.always)c(e);for(let o of this.order){for(let s of o.movers){let o=s.pose,l=s.reach;if(o.x-l<=r&&o.x+l>=e&&o.y-l<=i&&o.y+l>=t&&o.z-l<=a&&o.z+l>=n)for(let e of b1.pose(s,this.tick))c(e)}if(!(o.y0>i||o.y1<t))for(let s=Math.floor(e/v1);s<=Math.floor(r/v1);s++)for(let e=Math.floor(t/v1);e<=Math.floor(i/v1);e++)for(let t=Math.floor(n/v1);t<=Math.floor(a/v1);t++){let n=o.cells.get(y1(s,e,t));if(n)for(let e of n)c(e)}}return o}fits(e,t,n,r,i,a=0){for(let o of this.query(e-r,t,n-r,e+r,t+i,n+r))if(p1(o,e,t+r,n,i-2*r)<r-a)return!1;return!0}hit={t:0,nx:0,ny:0,nz:0,shape:null,at:0};cast(e,t,n,r,i,a,o,s,c,l){let u=a*c,d=o*c,f=s*c,p=this.hit,m=this.query(Math.min(e,e+u)-i,Math.min(t,t+d)-i,Math.min(n,n+f)-i,Math.max(e,e+u)+i,Math.max(t,t+d)+r+i,Math.max(n,n+f)+i),h=1/0;for(let u of m){if(l&&!l(u))continue;let d=0;for(let l=0;l<48;l++){let l=p1(u,e+a*d,t+o*d,n+s*d,r)-i;if(l<.0015){u1.x*a+u1.y*o+u1.z*s<-1e-4&&d<h&&(h=d,p.t=d,p.nx=u1.x,p.ny=u1.y,p.nz=u1.z,p.shape=u,p.at=f1.y);break}if((d+=l)>=c||d>=h)break}}return h<=c?p:null}},S1={mx:0,mz:0,yaw:0,jump:!1,drop:!1,pace:2},C1=.3,w1=1.7,T1=.95,Q={walk:1.4,jog:3.5,run:6,sprint:9,windUp:36,windDown:27,accel:27,brake:38,airAccel:21,airDrag:1.2,brink:120,jump:7.75,rise:22,fall:28,cut:52,terminal:46,coyote:15,buffer:18,reachUp:2.2,reachOut:.56,reachLow:.14,tear:20,skidFrom:3.8,skidPush:1.6,skidMost:10.6,skidDrag:5,skidEnd:2.2,crawl:1.4,hangFeet:1.93,slideSpeed:3.4,slideTicks:150,step:.36,walkable:.69,shimmy:1.35};function E1(e,t,n,r){return{x:e,y:t,z:n,vx:0,vy:0,vz:0,face:r,mode:1,coyote:0,buffer:99,time:0,jumping:!1,held:!1,noGrab:0,stun:0,ground:-1,surface:0,nx:0,ny:1,nz:0,top:t,lx:0,ly:0,lz:0,lnx:0,lnz:0,lmover:-1,ltop:0,sx:0,sy:0,sz:0,low:!1,stride:0,slid:0,rush:0,carry:0,dur:1,push:0,rest:999,tuck:!1,run:0,peak:0}}var e0=(e,t)=>(e===0?Q.walk:e===1?Q.jog:Q.run)+(Q.sprint-Q.run)*t*t*(3-2*t),t0=class{world;s;events=[];wx=0;wz=0;constructor(e,t){this.world=e,this.s=t}step(e){let t=this.s,n=this.world;this.events.length=0,n.setTick(n.tick+1),t.run++,t.time++,t.noGrab>0&&t.noGrab--,t.stun>0&&t.stun--,t.rest<999&&t.rest++,e.drop||(t.tuck=!1),e.jump&&!t.held?t.buffer=0:t.buffer<99&&t.buffer++,t.held=e.jump;let r=e.mx/127,i=e.mz/127,a=Math.sqrt(r*r+i*i);a>1&&(r/=a,i/=a);let o=r1(e.yaw/65536),s=n1(e.yaw/65536);this.wx=s*i-o*r,this.wz=o*i+s*r;let c=this.wx*this.wx+this.wz*this.wz>.09;t.rush=e.pace===3&&c&&t.stun===0&&t.mode!==2&&t.mode!==4?Math.min(1,t.rush+1/Q.windUp):Math.max(0,t.rush-1/Q.windDown),t.mode===2?this.hang(e):t.mode===3?this.mantle():this.move(e),t.y>t.peak&&(t.peak=t.y)}move(e){let t=this.s,n=this.world,r=t.mode===5,i=t.mode===1||r;if(i&&t.ground>=0){let e=n.mover(t.ground);if(e){let[n,r,i]=n0(e.last,e.pose,t.x,t.y,t.z);t.x=n,t.y=r,t.z=i}}let a=e0(e.pace,t.rush)*(t.stun>0?.25:1);if(!i){let e=Math.sqrt(t.vx*t.vx+t.vz*t.vz);e>a&&t.vx*this.wx+t.vz*this.wz>.8*e*Math.sqrt(this.wx*this.wx+this.wz*this.wz)&&(a=e)}let o=this.wx*a,s=this.wz*a,c=Math.sqrt(o*o+s*s);if(r)this.skid(e);else if(i){let e=o-t.vx,n=s-t.vz,r=Math.sqrt(e*e+n*n),i=(c>.1&&t.vx*o+t.vz*s>=0?Q.accel:c<=.1&&this.brink()?Q.brink:Q.brake)*h1;r<=i?(t.vx=o,t.vz=s):(t.vx+=e/r*i,t.vz+=n/r*i)}else if(c>.1){let e=o-t.vx,n=s-t.vz,r=Math.sqrt(e*e+n*n),i=Q.airAccel*h1;r<=i?(t.vx=o,t.vz=s):(t.vx+=e/r*i,t.vz+=n/r*i)}else{let e=1-Q.airDrag*h1;t.vx*=e,t.vz*=e}if(i?(t.coyote=0,t.top=t.y):t.coyote<99&&t.coyote++,t.y>t.top&&(t.top=t.y),t.buffer<=Q.buffer&&t.coyote<=Q.coyote&&!t.jumping&&t.stun===0&&(!r||this.room())){let e=t.ground>=0?n.mover(t.ground):void 0,r=0;if(e&&i){let[n,i,a]=n0(e.last,e.pose,t.x,t.y,t.z);t.vx+=(n-t.x)/h1,t.vz+=(a-t.z)/h1,r=Math.max(0,(i-t.y)/h1)}t.vy=Q.jump+r,t.jumping=!0,t.buffer=99,t.coyote=99,t.mode=0,t.time=0,t.ground=-1,this.events.push({type:`jump`})}let l=t.mode!==1&&t.mode!==5;l?(t.jumping&&t.vy>0&&!e.jump?t.vy-=Q.cut*h1:t.vy-=(t.vy>0?Q.rise:Q.fall)*h1,t.vy<-Q.terminal&&(t.vy=-Q.terminal)):t.vy=t.ny>.05?-(t.nx*t.vx+t.nz*t.vz)/t.ny:0;let u=t.vy,d=t.vx,f=t.vz,p=this.slideMove(t.vx*h1,t.vy*h1,t.vz*h1);if(this.footing(l,u,e.drop),t.mode===5)this.turn(t.vx,t.vz,2);else if(t.mode===1){t.slid=0,t.stride=0;let n=Math.sqrt(t.vx*t.vx+t.vz*t.vz);if(e.drop&&!t.tuck&&c>.1&&n>=Q.skidFrom&&t.stun===0){this.duck(!1);return}if(p&&c>.1){if(this.stepUp()){t.vx=d,t.vz=f,t.push=0,this.turn(o,s,2.6);return}let n=p.nx*o+p.nz*s<-.6*c;if(t.push=n?t.push+1:0,n&&t.mode===1&&e.pace>0&&c>2&&!e.drop&&t.stun===0){let e=d*d+f*f>9,n=t.vx,r=t.vz;if(e&&(t.vx=d,t.vz=f),(e||t.push>5)&&this.over())return;t.vx=n,t.vz=r}}else t.push=0;(n>.2||c>.1)&&this.turn(c>.1?o:t.vx,c>.1?s:t.vz,2.6)}else t.push=0,c>.1&&this.turn(o,s,2.4),this.ledge(e)||(p&&c>.1&&p.nx*o+p.nz*s<-.55*c&&p.tall&&t.vy<0&&t.vy>-Q.tear&&t.slid<Q.slideTicks?(t.mode!==4&&(t.mode=4,t.time=0),t.slid++,t.surface=p.surface,t.vy<-Q.slideSpeed&&(t.vy=Math.min(-Q.slideSpeed,t.vy+62*h1)),this.turn(-p.nx,-p.nz,4)):t.mode===4&&(t.mode=0,t.time=0))}brink(){let e=this.s,t=Math.sqrt(e.vx*e.vx+e.vz*e.vz);if(t<.5)return!1;let n=t*t/(2*Q.brake)+.06,r=this.world.cast(e.x+e.vx/t*n,e.y+.4,e.z+e.vz/t*n,0,.06,0,-1,0,.85);return!r||r.ny<Q.walkable}room(){let e=this.s;return this.world.fits(e.x,e.y+.03,e.z,.27,1.67,.01)}duck(e){let t=this.s,n=Math.sqrt(t.vx*t.vx+t.vz*t.vz);if(t.rest>60&&n>.1){let e=Math.max(n,Math.min(Q.skidMost,n+Q.skidPush))/n;t.vx*=e,t.vz*=e}t.mode=5,t.time=0,t.push=0,this.events.push({type:`skid`,surface:t.surface,saved:e})}skid(e){let t=this.s;t.vx+=Q.rise*t.nx*t.ny*h1,t.vz+=Q.rise*t.nz*t.ny*h1;let n=Math.sqrt(t.vx*t.vx+t.vz*t.vz),r=(Q.skidDrag+.12*n)*h1,i=n>r?(n-r)/n:0,a=Math.sqrt(this.wx*this.wx+this.wz*this.wz);if(t.vx*=i,t.vz*=i,n*=i,a>.2&&n>.5){let e=t.vx+this.wx/a*n*2.4*h1,r=t.vz+this.wz/a*n*2.4*h1,i=Math.sqrt(e*e+r*r);i>.1&&e*t.vx+r*t.vz>0&&(t.vx=e/i*n,t.vz=r/i*n)}(e.drop||t.time<30)&&n>Q.skidEnd||(this.room()?(t.mode=1,t.time=0,t.rest=0,t.tuck=e.drop):n<Q.crawl&&(t.vx=this.wx*Q.crawl,t.vz=this.wz*Q.crawl))}over(){let e=this.s,t=Math.sqrt(this.wx*this.wx+this.wz*this.wz),n=this.wx/t,r=this.wz/t,i=this.findLedge(e.x,e.y,e.z,n,r,1.25,Q.step,.2);return!i||!this.standAbove(i.x,i.y,i.z,i.nx,i.nz)?!1:(this.vault(i),!0)}vault(e){let t=this.s;t.carry=Math.sqrt(t.vx*t.vx+t.vz*t.vz),t.dur=13+Math.round(Math.max(0,e.y-t.y)*12),this.hold(e),t.sx=t.x,t.sy=t.y,t.sz=t.z,t.surface=e.surface,t.time=0,t.jumping=!1,t.slid=0,t.push=0,t.mode=3,t.low=!0,t.vx=t.vy=t.vz=0,this.events.push({type:`mantle`,low:!0,surface:e.surface})}shove(e,t,n){this.slideMove(e,t,n)}get loose(){return this.s.mode===0||this.s.mode===4}wallHit={nx:0,nz:0,tall:!1,surface:0};slideMove(e,t,n){let r=this.s,i=this.world,a=Math.sqrt(e*e+t*t+n*n),o=Math.max(1,Math.ceil(a/.12)),s=C1,c=r.mode===5?T1:w1,l=c-2*C1,u=r.mode===1||r.mode===5,d=!1,f=9,p=-9;for(let a=0;a<o;a++){r.x+=e/o,r.y+=t/o,r.z+=n/o;let a=i.query(r.x-s-.1,r.y-.1,r.z-s-.1,r.x+s+.1,r.y+c+.1,r.z+s+.1);for(let e=0;e<6;e++){let e=-1e-5,t=0,n=0,i=0,o=0;for(let c of a){let a=p1(c,r.x,r.y+s,r.z,l)-s;a<e&&(e=a,t=u1.x,n=u1.y,i=u1.z,o=c.surface)}if(e>=-1e-5)break;if(u&&n>0&&n<Q.walkable){let r=Math.sqrt(t*t+i*i);r>.2&&(t/=r,i/=r,e/=r,n=0)}u&&n>=Q.walkable&&(e/=n,t=i=0,n=1),r.x-=t*e,r.y-=n*e,r.z-=i*e;let c=r.vx*t+r.vy*n+r.vz*i;if(c<0&&(r.vx-=c*t,r.vy-=c*n,r.vz-=c*i),Math.abs(n)<.35){d=!0;let e=Math.sqrt(t*t+i*i);this.wallHit.nx=t/e,this.wallHit.nz=i/e,this.wallHit.surface=o}}}if(!d)return null;let{nx:m,nz:h}=this.wallHit;for(let e of[.45,1.35])i.cast(r.x,r.y+e,r.z,0,.1,-m,0,-h,.4)&&(f=Math.min(f,e),p=Math.max(p,e));return this.wallHit.tall=f<.5&&p>1.3,this.wallHit}footing(e,t,n){let r=this.s,i=this.world;if(e&&r.vy>.5){r.mode=r.mode===4?4:0;return}let a=e?.03:.3,o=i.cast(r.x,r.y+C1+.04,r.z,0,.29,0,-1,0,a+.05),s=0,c=0,l=1,u=0;if(o&&(s=r.y+.04+.01-o.t,c=o.nx,l=o.ny,u=o.nz,l<Q.walkable)){let e=o.shape,t=i.cast(r.x,r.y+.2,r.z,0,.05,0,-1,0,.42);(o=t&&t.ny>Q.walkable?t:{...o,shape:e,t:-1}).t>=0&&(c=o.nx,l=o.ny,u=o.nz,s=r.y)}if(o&&o.t>=0&&l>=Q.walkable){let i=o.shape;if(i.surface===8){this.events.push({type:`splash`}),r.mode=1;return}if(e){let e=r.top-r.y;this.events.push({type:`land`,speed:-t,fell:e,surface:i.surface});let a=n&&e>6&&e<=16&&r.vx*r.vx+r.vz*r.vz>9;if(e>6&&!a&&(r.stun=e>16?84:46),r.stun>0&&(r.vx*=.35,r.vz*=.35),r.time=0,r.stride=0,r.jumping=!1,a){r.mode=1,r.ground=i.mover,r.surface=i.surface,r.nx=c,r.ny=l,r.nz=u,r.vy=0,r.top=r.y,r.tuck=!1,this.duck(!0);return}i.surface===0&&r.peak>8&&(r.run=0,r.peak=r.y,this.events.push({type:`newrun`}))}e||(r.y=s),r.mode!==5&&(r.mode=1),r.ground=i.mover,r.surface=i.surface,r.nx=c,r.ny=l,r.nz=u,r.vy=0,r.top=r.y}else e||(r.time=0,r.jumping=!1,r.vy=Math.min(r.vy,0),r.coyote=0,this.leave()),r.mode=r.mode===4?4:0}leave(){let e=this.s,t=e.ground>=0?this.world.mover(e.ground):void 0;if(!t)return;let[n,,r]=n0(t.last,t.pose,e.x,e.y,e.z);e.vx+=(n-e.x)/h1,e.vz+=(r-e.z)/h1,e.ground=-1}stepUp(){let e=this.s,t=this.world,n=Math.sqrt(this.wx*this.wx+this.wz*this.wz),r=e.x+this.wx/n*.14,i=e.z+this.wz/n*.14,a=Q.step,o=t.cast(r,e.y+C1+a,i,0,.27999999999999997,0,-1,0,a);if(!o||o.t<.005||o.ny<Q.walkable)return!1;let s=e.y+a-o.t+.022;return s-e.y<.02||!t.fits(r,s,i,.27999999999999997,1.7,.01)?!1:(e.x=r,e.y=s,e.z=i,!0)}turn(e,t,n){let r=this.s,i=o1(i1(e,t),r.face),a=n*h1;r.face+=a1(i,-a,a),r.face-=Math.floor(r.face)}findLedge(e,t,n,r,i,a,o,s){let c=this.world,l=.09,u=c.cast(e,t+o+l,n,a-o-l,l,r,0,i,C1+s-l);if(!u)return null;let d=u.nx,f=u.nz,p=Math.sqrt(d*d+f*f);if(p<.35?(d=-r,f=-i):(d/=p,f/=p),d*r+f*i>-.4)return null;let m=u.t+l,h=e+r*m,g=n+i*m,_=.05;for(let e of[.09,.03]){let n=h-d*e,r=g-f*e,i=t+a+_+.02;if(!c.fits(n,i-_,r,_,2*_))continue;let s=c.cast(n,i,r,0,_,0,-1,0,a-o);if(!s||s.ny<.62)continue;let l=i-s.t-_*(2-s.ny);if(!(l-t>a||l-t<o))return{x:h,y:l,z:g,nx:d,nz:f,mover:s.shape.mover,surface:s.shape.surface,gap:m-C1}}return null}feel(){let e=this.s,t=Math.sqrt(this.wx*this.wx+this.wz*this.wz),{reachUp:n,reachLow:r,reachOut:i}=Q,a=t>.2?this.wx/t:n1(e.face),o=t>.2?this.wz/t:r1(e.face),s=this.findLedge(e.x,e.y,e.z,a,o,n,r,i);if(s||e.vy>0)return s;for(let t of[.573576,-.573576])if(s=this.findLedge(e.x,e.y,e.z,a*.819152+o*t,o*.819152-a*t,n,r,i-.12))return s;let c=Math.sqrt(e.vx*e.vx+e.vz*e.vz);return t<=.2&&!e.jumping&&c>.05&&c<4.5?this.findLedge(e.x,e.y,e.z,-e.vx/c,-e.vz/c,n,1.15,i+.1):null}ahead(){let e=this.s,t=Math.sqrt(e.vx*e.vx+e.vz*e.vz),n=t>1?e.vx/t:n1(e.face),r=t>1?e.vz/t:r1(e.face);return e.mode!==0&&e.mode!==1||e.vy<-Q.tear?null:this.findLedge(e.x,e.y,e.z,n,r,Q.reachUp+.35,1.1,1.3)}ledge(e){let t=this.s;if(t.noGrab>0||e.drop||t.vy>5.2)return!1;let n=Math.sqrt(this.wx*this.wx+this.wz*this.wz),r=this.feel();if(!r)return!1;let i=r.y-t.y,a=t.vy<-.6;return t.vy>0&&(i-t.vy*t.vy/(2*Q.rise)<.05||i>1.2&&t.vy>2.2)||i<1.15&&n<.2||!this.standAbove(r.x,r.y,r.z,r.nx,r.nz)?!1:t.vy<-Q.tear?(t.noGrab=20,this.events.push({type:`slip`,surface:r.surface}),t.vy*=.6,!1):i<1.15?(this.vault(r),!0):(this.hold(r),t.sx=t.x,t.sy=t.y,t.sz=t.z,t.surface=r.surface,t.time=0,t.jumping=!1,t.slid=0,t.mode=2,t.vx=t.vy=t.vz=0,this.events.push({type:`grab`,margin:a?Q.reachUp-i:1,surface:r.surface}),!0)}hold(e){let t=this.s,n=e.mover>=0?this.world.mover(e.mover):void 0;if(t.lmover=n?e.mover:-1,t.ltop=e.y,n){let{x:r,y:i,z:a,m:o}=n.pose,s=e.x-r,c=e.y-i,l=e.z-a;t.lx=o[0]*s+o[1]*c+o[2]*l,t.ly=o[3]*s+o[4]*c+o[5]*l,t.lz=o[6]*s+o[7]*c+o[8]*l,t.lnx=o[0]*e.nx+o[2]*e.nz,t.lnz=o[6]*e.nx+o[8]*e.nz}else t.lx=e.x,t.ly=e.y,t.lz=e.z,t.lnx=e.nx,t.lnz=e.nz}edge(){let e=this.s,t=e.lmover>=0?this.world.mover(e.lmover):void 0;if(!t)return{x:e.lx,y:e.ly,z:e.lz,nx:e.lnx,nz:e.lnz};let{x:n,y:r,z:i,m:a}=t.pose,o=a[0]*e.lnx+a[6]*e.lnz,s=a[2]*e.lnx+a[8]*e.lnz,c=Math.sqrt(o*o+s*s)||1;return{x:n+a[0]*e.lx+a[3]*e.ly+a[6]*e.lz,y:r+a[1]*e.lx+a[4]*e.ly+a[7]*e.lz,z:i+a[2]*e.lx+a[5]*e.ly+a[8]*e.lz,nx:o/c,nz:s/c}}standAbove(e,t,n,r,i){let a=this.world;for(let o of[.3,.18,.06]){let s=e-r*o,c=n-i*o,l=a.cast(s,t+.4+C1,c,0,.27999999999999997,0,-1,0,.75);if(!l||l.t<.001)continue;let u=t+.4-l.t+.025;if(a.fits(s,u,c,.27999999999999997,1.7,.01))return{x:s,y:u,z:c}}return null}hang(e){let t=this.s,n=this.world,r=this.edge(),i=r.x+r.nx*.33999999999999997,a=r.y-Q.hangFeet,o=r.z+r.nz*.33999999999999997,s=t.time>=11?1:t.time/11,c=1-(1-s)*(1-s);t.x=t.sx+(i-t.sx)*c,t.y=t.sy+(a-t.sy)*c,t.z=t.sz+(o-t.sz)*c,t.top=t.y,t.vx=t.vy=t.vz=0,this.turn(-r.nx,-r.nz,5);let l=Math.sqrt(this.wx*this.wx+this.wz*this.wz),u=-(this.wx*r.nx+this.wz*r.nz);if(e.drop||u<-.6&&t.time>26){t.mode=0,t.time=0,t.noGrab=34,t.coyote=99,t.vx=r.nx*1.1,t.vz=r.nz*1.1,this.events.push({type:`drop`});return}if(t.time>=11&&(t.buffer<=Q.buffer||u>.5&&t.time>15)&&this.standAbove(r.x,r.y,r.z,r.nx,r.nz)){t.buffer=99,t.mode=3,t.time=0,t.low=!1,t.carry=0,t.dur=56,t.sx=t.x,t.sy=t.y,t.sz=t.z,this.events.push({type:`mantle`,low:!1,surface:t.surface});return}let d=this.wx*-r.nz+this.wz*r.nx;if(t.time>=11&&l>.3&&Math.abs(d)>.5){let e=d>0?1:-1,s=Q.shimmy*h1*e,c=i-r.nz*s,l=o+r.nx*s,u=this.findLedge(c-r.nz*e*.16,a,l+r.nx*e*.16,-r.nx,-r.nz,Q.reachUp,1.5,.3);if(u&&Math.abs(u.y-r.y)<.12&&n.fits(c,a+.05,l,.26,1.5999999999999999,.02)){let e=this.findLedge(c,a,l,-r.nx,-r.nz,Q.reachUp,1.5,.3);e&&(this.hold(e),t.sx=t.x,t.sy=t.y,t.sz=t.z,t.stride+=Q.shimmy*h1,t.stride>.42&&(t.stride=0,this.events.push({type:`foot`,surface:t.surface})))}}}mantle(){let e=this.s,t=this.edge(),n=e.dur,r=this.standAbove(t.x,t.y,t.z,t.nx,t.nz);if(!r){e.mode=e.low?0:2,e.time=e.low?0:11,e.noGrab=e.low?20:0;return}let i=Math.min(1,e.time/n),a=e.low?.68:.8,o=e.low?.42:.52,s=Math.min(1,i/a),c=i<o?0:(i-o)/(1-o),l=s*s*(3-2*s),u=c*c*(3-2*c);if(e.x=e.sx+(r.x-e.sx)*u,e.z=e.sz+(r.z-e.sz)*u,e.y=e.sy+(r.y+.02-e.sy)*l,this.turn(-t.nx,-t.nz,4),e.top=e.y,i>=1){e.x=r.x,e.y=r.y,e.z=r.z,e.mode=1,e.time=0,e.ground=e.lmover,e.nx=0,e.ny=1,e.nz=0,e.coyote=0,e.jumping=!1;let n=this.wx*-t.nx+this.wz*-t.nz>.3,i=e.low?Math.max(3.2,n?e.carry*.9:0):1.4;e.vx=-t.nx*i,e.vz=-t.nz*i,e.vy=0,e.stride=0}}};function n0(e,t,n,r,i){let a=n-e.x,o=r-e.y,s=i-e.z,c=e.m,l=t.m,u=c[0]*a+c[1]*o+c[2]*s,d=c[3]*a+c[4]*o+c[5]*s,f=c[6]*a+c[7]*o+c[8]*s;return[t.x+l[0]*u+l[3]*d+l[6]*f,t.y+l[1]*u+l[4]*d+l[7]*f,t.z+l[2]*u+l[5]*d+l[8]*f]}var r0=1.4,i0=3.5;function a0(e,t){let n=e.length,r=[],i=[];for(let i=0;i<n-1;i++)r.push((t[i+1]-t[i])/(e[i+1]-e[i]));for(let e=0;e<n;e++)i.push(e===0?r[0]:e===n-1?r[n-2]:r[e-1]*r[e]<=0?0:2*r[e-1]*r[e]/(r[e-1]+r[e]));return r=>{if(r<=e[0])return t[0];if(r>=e[n-1])return t[n-1];let a=0;for(;r>e[a+1];)a++;let o=e[a+1]-e[a],s=(r-e[a])/o,c=s*s,l=c*s;return(2*l-3*c+1)*t[a]+(l-2*c+s)*o*i[a]+(-2*l+3*c)*t[a+1]+(l-c)*o*i[a+1]}}var o0=(...e)=>a0([0,r0,i0,6,9],e),s0=o0(84,120,158,175,190),c0=o0(.7,.6,.335,.22,.155),l0={lean:o0(0,0,4,8,12),sink:o0(.012,.03,.05,.058,.07),bob:o0(0,.017,-.03,-.036,-.032),sway:o0(0,.022,.012,.008,.006),hipTurn:o0(0,4,5,8,10),hipDrop:o0(0,3.2,3,2.6,2.4),chestTurn:o0(0,5,8,12,15),swing:o0(0,19,27,38,54),centre:o0(3,4,2,2,4),elbow:o0(16,20,74,88,92),pump:o0(0,6,9,13,20),out:o0(9,8,13,13,11),fist:o0(24,26,44,50,22),lift:o0(.03,.05,.17,.3,.4),strike:o0(0,17,5,-5,-11),push:o0(20,40,50,56,60),track:o0(.1,.075,.06,.045,.035)},u0=fn,d0=q,f0=new d0(1,0,0),p0=new d0(0,1,0),m0=new d0(0,0,1),h0=Math.PI/180,g0=class{defs;root=new si;meshes=[];turn=[];at=[];rest=[];up;restTurn=[];bones=[];index={};constructor(e,t,n){this.defs=e;let r=new Y;this.up=e.map(e=>e.up),e.forEach((e,t)=>{if(e.up>=t)throw Error(`bone ${e.name} comes before its parent`);let n=new xs,i=new d0,a=new u0,o=new d0;n.name=e.name,this.index[e.name]=t,r.fromArray(e.inv).invert().decompose(i,a,o),this.rest.push(i),this.restTurn.push(a),this.at.push(i.clone()),this.turn.push(new u0),this.bones.push(n),this.root.add(n)});let i=new Ts(this.bones,e.map(e=>new Y().fromArray(e.inv)));t.forEach((e,t)=>{if(!e||!n[t])return;let r=new bs(e,n[t]);r.frustumCulled=!1,r.castShadow=t===0,r.receiveShadow=!0,r.bind(i,new Y),this.root.add(r),this.meshes.push(r)})}id(e){let t=this.index[e];if(t===void 0)throw Error(`no bone called ${e}`);return t}joint(e){let t=this.up[e];return this.at[e].copy(this.rest[e]).sub(this.rest[t]).applyQuaternion(this.turn[t]).add(this.at[t])}follow(e,t){let n=this.turn[e].copy(this.turn[this.up[e]]);return t&&n.multiply(t),this.joint(e),n}show(){for(let e=0;e<this.bones.length;e++){let t=this.bones[e];t.position.copy(this.at[e]),t.quaternion.copy(this.turn[e]).multiply(this.restTurn[e])}}},_0=new Y,v0=new Y,y0=new d0,b0=new d0,x0=new d0,S0=new d0,C0=new d0;function w0(e,t,n,r,i){return y0.copy(t).normalize(),b0.copy(n).addScaledVector(y0,-n.dot(y0)).normalize(),x0.crossVectors(y0,b0),_0.makeBasis(y0,b0,x0),S0.copy(r).normalize(),C0.copy(i).addScaledVector(S0,-i.dot(S0)).normalize(),x0.crossVectors(S0,C0),v0.makeBasis(S0,C0,x0),e.setFromRotationMatrix(v0.multiply(_0.transpose()))}var T0=new u0;function E0(e,t,n,r){return T0.copy(n).invert().multiply(t),function(e,t,n){let r=t.x*n.x+t.y*n.y+t.z*n.z,i=Math.hypot(r,t.w);return i<1e-6?e.identity():e.set(n.x*r/i,n.y*r/i,n.z*r/i,t.w/i)}(e,T0,r).invert(),e.premultiply(t)}var ev=new d0,tv=new d0;function nv(e,t,n,r,i,a,o){ev.copy(t).sub(e);let s=ev.length(),c=Math.min(Math.max(s,Math.abs(n-r)+.02),(n+r)*.9995);ev.normalize(),tv.copy(i).addScaledVector(ev,-i.dot(ev)),tv.lengthSq()<1e-8&&tv.set(0,0,1).addScaledVector(ev,-ev.z),tv.normalize();let l=Math.min(1,Math.max(-1,(n*n+c*c-r*r)/(2*n*c)));return a.copy(e).addScaledVector(ev,n*l).addScaledVector(tv,n*Math.sqrt(1-l*l)),o.copy(e).addScaledVector(ev,c),Math.max(0,s-c)}var rv=q,iv=1/120,av=class{x;v=0;constructor(e=0){this.x=e}to(e,t,n,r=1){let i=this.x-e,a=r*n;if(r>=1){let r=Math.exp(-n*t),a=this.v+n*i;this.x=e+(i+a*t)*r,this.v=(this.v-n*a*t)*r}else{let o=n*Math.sqrt(1-r*r),s=Math.exp(-a*t),c=Math.cos(o*t),l=Math.sin(o*t),u=(this.v+a*i)/o;this.x=e+(i*c+u*l)*s,this.v=(this.v*c-(a*u+o*i)*l)*s}return this.x}set(e){this.x=e,this.v=0}},ov={point:{tip:[.008,.075,-.004],speed:30,calm:6,weight:0,most:32,wind:.5},hair_01:{tip:[0,-.05,-.017],speed:15,calm:5,weight:.5,most:62,wind:1},hair_02:{tip:[0,-.055,-.006],speed:11,calm:4,weight:.7,most:70,wind:1.3},bag:{tip:[0,-.15,-.085],speed:17,calm:5,weight:.25,most:17,wind:.1},tail_01:{tip:[-.005,-.085,-.005],speed:5,calm:2.6,weight:1,most:85,wind:1.1},tail_02:{tip:[0,-.095,0],speed:3,calm:2.2,weight:1,most:85,wind:1.4},hem_f:{tip:[.015,-.195,.03],speed:15,calm:6,weight:.4,most:62,wind:.9,legs:!0},hem_b:{tip:[.015,-.195,-.03],speed:13,calm:5,weight:.4,most:52,wind:1,legs:!0},leg:{tip:[.002,-.2,-.025],speed:19,calm:7,weight:.3,most:11,wind:.8},cuff:{tip:[0,-.12,-.015],speed:17,calm:7,weight:.3,most:12,wind:.8},sleeve:{tip:[.13,-.146,.004],speed:18,calm:6,weight:.35,most:19,wind:1}},sv=class{rig;links=[];left=0;clock=0;fresh=!0;thigh;constructor(e){this.rig=e;for(let[t,n]of Object.entries(ov))for(let[r,i]of[[``,0],[`_l`,1],[`_r`,-1]]){let a;try{a=e.id(`s_${t}${r}`)}catch{continue}let o=new rv(n.tip[0]*(i||1),n.tip[1],n.tip[2]),s=o.length();o.normalize(),this.links.push({...n,i:a,rest:o,long:s,p:new rv,last:new rv,seed:this.links.length*1.7,cos:Math.cos(n.most*Math.PI/180),sin:Math.sin(n.most*Math.PI/180)})}this.links.sort((e,t)=>e.i-t.i),this.thigh=[`l`,`r`].map(t=>[e.id(`thigh_${t}`),e.id(`calf_${t}`)])}reset(){this.fresh=!0}update(e,t,n,r){let{rig:i,links:a}=this;this.left+=Math.min(e,.1);let o=Math.min(12,Math.floor(this.left/iv));this.left-=o*iv;let s=n.length(),c=Math.cos(-r*.6),l=Math.sin(-r*.6);for(let e of a){let a=i.joint(e.i),u=i.turn[i.up[e.i]];if(cv.copy(e.rest).applyQuaternion(u),this.fresh)e.p.copy(a).addScaledVector(cv,e.long),e.last.copy(e.p);else if(Math.abs(r)>1e-5)for(let t of[e.p,e.last]){let e=t.x*c+t.z*l;t.z=-t.x*l+t.z*c,t.x=e}for(let r=0;r<o;r++){let o=this.clock+r*iv,c=1+.55*Math.sin(o*11+e.seed)+.35*Math.sin(o*19.3+e.seed*2.1);if(lv.set(-t.x,-9.8*e.weight-t.y*.7,-t.z).multiplyScalar(.8).addScaledVector(n,-e.wind*c*(.5+s*.11)),lv.addScaledVector(cv,e.speed*e.speed*e.long),uv.copy(e.p).sub(a),lv.addScaledVector(uv,-e.speed*e.speed),uv.copy(e.p).sub(e.last).multiplyScalar(Math.exp(-e.calm*iv)),e.last.copy(e.p),e.p.add(uv).addScaledVector(lv,iv*iv),e.legs)for(let[t,n]of this.thigh)pv(e.p,i.at[t],i.at[n],.118);dv.copy(e.p).sub(a).normalize();let l=dv.dot(cv);l<e.cos?(uv.copy(dv).addScaledVector(cv,-l).normalize(),dv.copy(cv).multiplyScalar(e.cos).addScaledVector(uv,e.sin),e.p.copy(a).addScaledVector(dv,e.long),e.last.lerp(e.p,.5)):e.p.copy(a).addScaledVector(dv,e.long)}dv.copy(e.p).sub(a).normalize(),i.turn[e.i].setFromUnitVectors(cv,dv).multiply(u)}this.clock+=o*iv,this.fresh=!1}},cv=new rv,lv=new rv,uv=new rv,dv=new rv,fv=new rv;function pv(e,t,n,r){fv.copy(n).sub(t);let i=Math.min(1,Math.max(0,uv.copy(e).sub(t).dot(fv)/fv.lengthSq()));uv.copy(t).addScaledVector(fv,i).sub(e);let a=uv.length();a<r&&a>1e-5&&e.addScaledVector(uv,-(r-a)/a)}var mv=q,hv=fn,gv=0,_v=1,vv=2,yv=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),bv=e=>e-2*Math.PI*Math.round(e/(2*Math.PI)),xv=class{side;sole;heelAt;state=vv;ankle=new mv;turn=new hv;bend=0;pitch=0;yaw=0;normal=new mv(0,1,0);ball=new mv;carried=-1;own=new mv;ownYaw=0;settle=0;settlePitch=0;heel=0;late=!1;wait=!1;through=0;off=1;from=new mv;fromPitch=0;fromYaw=0;fromBend=0;since=0;own_=!1;age=0;fx=new av;fy=new av;fz=new av;fp=new av;fresh=!0;last=new mv;speed=new mv;constructor(e,t,n){this.side=e,this.sole=t,this.heelAt=n}},Sv=a0([0,r0,i0,6,9],[15,26,58,84,100]),Cv=a0([0,r0,i0,6,9],[.07,.075,.045,.03,.015]),wv=class{rig;stage;pair;phase=0;walking=!1;onStep=()=>{};tall=1;at0=new mv;wayX=0;wayZ=1;leg;constructor(e,t){this.rig=e,this.stage=t;let n=(t,n)=>{let r=e.rest[e.id(`foot_${t}`)],i=e.rest[e.id(`ball_${t}`)];return new xv(n,r.clone().sub(i),new mv(0,-i.y,-.098-i.z))};this.pair=[n(`l`,1),n(`r`,-1)],this.leg=e.rest[e.id(`thigh_l`)].distanceTo(e.rest[e.id(`calf_l`)])+e.rest[e.id(`calf_l`)].distanceTo(e.rest[e.id(`foot_l`)])}get thick(){return this.rig.rest[this.rig.id(`ball_l`)].y}stand(e,t,n){return t>=0?n.copy(e.sole).applyAxisAngle(f0,t*h0):n.copy(e.sole).sub(e.heelAt).applyAxisAngle(f0,t*h0).add(e.heelAt),n.applyAxisAngle(p0,e.yaw).applyQuaternion(Tv.setFromUnitVectors(p0,e.normal)).add(e.ball)}ground(e,t,n,r){let i=this.stage.probe(e,t,n,r);return i===null&&r.set(0,1,0),i}plant(e,t,n,r,i){ny.set(n,0,r);let a=this.ground(n,t.y,r,e.normal)??this.nearer(e,t,n,r);e.state=gv,e.yaw=i,e.ball.set(ny.x,a+this.thick,ny.z),e.carried=t.ground,e.heel=0,e.age=0,e.late=!1;let o=e.carried>=0?this.stage.carrier(e.carried):null;if(o){let t=e.ball.x-o.x,n=e.ball.y-o.y,r=e.ball.z-o.z;e.own.set(o.m[0]*t+o.m[1]*n+o.m[2]*r,o.m[3]*t+o.m[4]*n+o.m[5]*r,o.m[6]*t+o.m[7]*n+o.m[8]*r),e.ownYaw=i-Math.atan2(o.m[6],o.m[8])}else e.carried=-1}nearer(e,t,n,r){for(let i of[.66,.33,0]){let a=t.x+(n-t.x)*i,o=t.z+(r-t.z)*i,s=this.ground(a,t.y,o,e.normal);if(s!==null)return ny.set(a,0,o),s}return t.y}put(e,t,n,r,i){let a=e.ankle.y,o=e.pitch;this.plant(e,t,n,r,i),e.settlePitch=e.fresh?0:o,this.stand(e,e.settlePitch,Ev),e.settle=e.fresh?0:a-Ev.y,e.fresh=!1}lift(e,t,n,r){e.state=_v,e.since=n,e.own_=r,e.age=0,e.wait=!1,e.off=1,e.from.set(e.ankle.x-t.x,e.ankle.y,e.ankle.z-t.z),e.fromPitch=e.pitch,e.fromYaw=e.yaw,e.fromBend=e.bend}tow(e){for(let t of this.pair)t.state!==gv&&!t.fresh&&(t.ankle.x+=e.x-this.at0.x,t.ankle.y+=e.y-this.at0.y,t.ankle.z+=e.z-this.at0.z);this.at0.set(e.x,e.y,e.z)}walk(e,t=0){let{dt:n}=e,r=e.speed>(this.walking?.22:.4),i=120/s0(e.speed),a=c0(e.speed),o=e.speed>.01?e.vx/e.speed:Math.sin(e.yaw),s=e.speed>.01?e.vz/e.speed:Math.cos(e.yaw);this.wayX=o,this.wayZ=s;let c=Math.cos(e.yaw),l=-Math.sin(e.yaw),u=e.speed*a*i/2,d=Cv(e.speed)+Math.min(.1,e.braking*.004);this.tow(e);for(let t of this.pair)t.state===vv&&this.arrive(t,e,r,a,o,s);if(r&&!this.walking){let t=this.pair.map(t=>(t.ankle.x-e.x)*o+(t.ankle.z-e.z)*s),n=t[0]<t[1]?0:1;if(this.pair.every(e=>e.state===gv))this.phase=a+(n?.5:0);else{let e=this.pair.findIndex(e=>e.state===_v);this.phase=a+.12+(e?.5:0)}this.phase-=Math.floor(this.phase),this.pair.forEach((t,n)=>{t.state===_v&&(t.own_=!1,t.since=this.at(n),t.from.set(t.ankle.x-e.x,t.ankle.y,t.ankle.z-e.z),t.fromPitch=t.pitch,t.fromYaw=t.yaw,t.fromBend=t.bend)})}this.walking=r;let f=[this.at(0),this.at(1)];r&&(this.phase+=n/i,this.phase-=Math.floor(this.phase)),this.pair.forEach((p,m)=>{let h=this.at(m),g=p.side*(l0.track(e.speed)+t),_=e.yaw+p.side*(r?4:9)*h0;if(p.state===gv&&this.ride(p),r){if(p.state===_v&&!p.own_&&(h<f[m]||p.wait)){let t=p.wait?0:Math.min(n,h*i),r=e.x-e.vx*t+o*(u+d)+c*g,f=e.z-e.vz*t+s*(u+d)+l*g,m=this.ground(r,e.y,f,ey);m!==null&&m<e.y-.2&&h<a*.7?p.wait=!0:(this.plant(p,e,r,f,_),this.stand(p,-l0.strike(e.speed),Ev),p.settle=p.wait?p.ankle.y-Ev.y:0,p.settlePitch=0,p.wait=!1,this.onStep(p.side,e.speed))}else if(p.state===gv&&h>=a&&h-a<.5){let t=Math.min(n,(h-a)*i);this.lift(p,e,a,!1),p.from.x+=e.vx*t,p.from.z+=e.vz*t}else p.state===gv&&p.age>.06&&(p.late||Math.abs(bv(e.yaw-p.yaw))>1.1||Math.hypot(p.ball.x-e.x,p.ball.z-e.z)>.95)&&this.lift(p,e,h,!1)}else{let n=this.pair[1-m],r=p.side>0?.075:.035,i=e.x+c*p.side*(.1+t)+Math.sin(e.yaw)*(r+.05),a=e.z+l*p.side*(.1+t)+Math.cos(e.yaw)*(r+.05);if(p.state===_v&&!p.own_&&this.lift(p,e,0,!0),p.state===gv&&p.age>.08&&n.state===gv&&n.age>.05&&(Math.hypot(p.ball.x-i,p.ball.z-a)>(t?.12:.17)||Math.abs(bv(_-p.yaw))>.6)&&this.lift(p,e,0,!0),p.state===_v){let t=p.age/.24;t>=1?(this.put(p,e,i,a,_),this.onStep(p.side,.6)):this.swing(p,e,t,i-e.x,a-e.z,_,.05,0,0,14)}}if(p.age+=n,p.state===_v&&r){let t=p.wait?1:(h-p.since)/Math.max(.02,1-p.since),n=p.wait?0:(1-h)*i;this.swing(p,e,t,o*(u+d)+c*g,s*(u+d)+l*g,_,l0.lift(e.speed)*Math.min(1,Math.max(.15,(this.tall-.45)/.45)),Math.min(1.7,e.speed*i*(1-a)),Math.min(1.7,e.speed*i*(1-a)),Sv(e.speed),-l0.strike(e.speed),n)}else if(p.state===gv){let t=r?Math.min(1,h/a):.3,i=l0.strike(e.speed),o=r?1-yv(t/(i>0?.24:.5)):0,s=r?-i*o+l0.push(e.speed)*yv((t-.42)/.62)**1.15:0;p.heel=r?s:p.heel*Math.exp(-14*n),p.settle*=Math.exp(-38*n),p.settlePitch*=Math.exp(-30*n)}})}at(e){let t=this.phase+(e?.5:0);return t-Math.floor(t)}arrive(e,t,n,r,i,a){let o=this.pair[+(e.side>0)],s=(e.ankle.x-t.x)*i+(e.ankle.z-t.z)*a,c=(o.ankle.x-t.x)*i+(o.ankle.z-t.z)*a;if(o.state!==vv)return;let l=e=>{Ev.copy(e.sole).applyAxisAngle(f0,e.pitch*h0).applyAxisAngle(p0,e.yaw),this.put(e,t,e.ankle.x-Ev.x,e.ankle.z-Ev.z,e.yaw)};if(!n){l(e),l(o);return}let u=s>=c?e:o,d=u===e?o:e;l(u),this.onStep(u.side,t.speed),this.phase=Math.min(.4*r,.1)+(u.side>0?0:.5),this.walking=!0,this.lift(d,t,this.at(d.side>0?0:1),!1),d.off=0}ride(e){let t=e.carried>=0?this.stage.carrier(e.carried):null;if(!t)return;let n=e.own;e.ball.set(t.x+t.m[0]*n.x+t.m[3]*n.y+t.m[6]*n.z,t.y+t.m[1]*n.x+t.m[4]*n.y+t.m[7]*n.z,t.z+t.m[2]*n.x+t.m[5]*n.y+t.m[8]*n.z),e.yaw=e.ownYaw+Math.atan2(t.m[6],t.m[8])}swing(e,t,n,r,i,a,o,s,c,l,u=0,d=0){n=Math.min(1,Math.max(0,n)),e.through=n,s*=e.off;let f=n*n,p=f*n,m=t.speed>.01?t.vx/t.speed:0,h=t.speed>.01?t.vz/t.speed:0,g=t.x+t.vx*d,_=t.z+t.vz*d,v=this.ground(g+r,t.y,_+i,ey);v!==null&&(v=Math.max(v,t.y-.24));for(let e=.66;v===null&&e>.2;e-=.33)(v=this.ground(g+r*e,t.y,_+i*e,ey))!==null&&(r*=e,i*=e);v??=t.y,e.normal.lerp(ey,.2+.8*n).normalize();let y=u;ty.copy(e.ball);let b=e.yaw;e.ball.set(r,v+this.thick,i),e.yaw=a,this.stand(e,y,Ev),e.ball.copy(ty),e.yaw=b;let x=2*p-3*f+1,S=1-x,C=p-2*f+n,w=p-f,T=Math.min((t.speed>.01?c:0)*.85,1.35),E=x*e.from.x+S*Ev.x-(C*s+w*T)*m,D=x*e.from.z+S*Ev.z-(C*s+w*T)*h,O=n*(1+.55*(1-n));e.ankle.set(t.x+E,e.from.y+(Ev.y-e.from.y)*yv(n)+o*4*O*(1-O)*(e.off?1:yv(n*2.2)),t.z+D);let k=Math.max(l,e.fromPitch*.8);e.pitch=n<.32?e.fromPitch+(k-e.fromPitch)*yv(n/.32):n<.78?k+(-9-k)*yv((n-.32)/.46):-9+(y- -9)*yv((n-.78)/.22),e.yaw=e.fromYaw+bv(a-e.fromYaw)*yv(n*1.4),e.bend=e.fromBend*(1-yv(n*4)),this.orient(e)}orient(e){e.turn.setFromUnitVectors(p0,e.normal).multiply(Tv.setFromAxisAngle(p0,e.yaw)).multiply(Tv.setFromAxisAngle(f0,e.pitch*h0))}settle(e,t){let n=0,r=this.leg*.992;return this.pair.forEach((i,a)=>{if(i.state===_v){let t=Math.hypot(i.ankle.x-e[a].x,i.ankle.z-e[a].z),o=Math.sqrt(Math.max(.09,r*r-t*t));n=Math.max(n,(e[a].y-(i.ankle.y+o))*yv((i.through-.35)/.6))}if(i.state!==gv){i.speed.copy(i.ankle).sub(i.last).divideScalar(t),i.last.copy(i.ankle);return}let o=i.heel+i.settlePitch;if(this.stand(i,o,Ev),Ev.distanceTo(e[a])>r&&o>-1&&(i.ball.x-e[a].x)*this.wayX+(i.ball.z-e[a].z)*this.wayZ<.06){let t=72;if(this.stand(i,t,Ev),Ev.distanceTo(e[a])<=r){let n=o;for(let o=0;o<9;o++){let o=(n+t)/2;this.stand(i,o,Ev),Ev.distanceTo(e[a])>r?n=o:t=o}}o=Math.min(t,o+46),this.stand(i,o,Ev)}let s=Math.hypot(Ev.x-e[a].x,Ev.z-e[a].z),c=Math.sqrt(Math.max(.09,r*r-s*s)),l=e[a].y-(Ev.y+c);n=Math.max(n,l),i.late=l>.09&&i.age>.05,i.ankle.copy(Ev),i.ankle.y+=i.settle,i.pitch=o,i.bend=Math.max(0,o),this.orient(i),i.speed.copy(i.ankle).sub(i.last).divideScalar(t),i.last.copy(i.ankle)}),Math.min(.3,n)}float(e,t,n,r){let i=this.at0.x-e.x,a=this.at0.y-e.y,o=this.at0.z-e.z;this.at0.set(e.x,e.y,e.z),this.walking=!1;let s=Math.cos(e.yaw),c=Math.sin(e.yaw);this.pair.forEach((l,u)=>{if(l.state!==vv||l.fresh){let r=l.ankle.x-e.x-i,d=l.ankle.z-e.z-o,f=Math.min(1,9/Math.max(1e-6,Math.hypot(l.speed.x-e.vx,l.speed.y,l.speed.z-e.vz)));Ev.set(l.speed.x-e.vx,l.speed.y,l.speed.z-e.vz).multiplyScalar(f),l.fresh?(l.fx.set(t[u].x),l.fy.set(t[u].y),l.fz.set(t[u].z),l.fp.set(n[u]),l.yaw=e.yaw):(l.fx.x=r*s-d*c,l.fz.x=r*c+d*s,l.fy.x=l.ankle.y-e.y-a,l.fx.v=Ev.x*s-Ev.z*c,l.fz.v=Ev.x*c+Ev.z*s,l.fy.v=Math.max(-3,Math.min(3,Ev.y)),l.fp.set(l.pitch)),l.state=vv,l.fresh=!1}let d=l.fx.to(t[u].x,e.dt,r),f=l.fy.to(t[u].y,e.dt,r),p=l.fz.to(t[u].z,e.dt,r);l.ankle.set(e.x+d*s+p*c,e.y+f,e.z-d*c+p*s),l.pitch=l.fp.to(n[u],e.dt,r),l.bend*=Math.exp(-14*e.dt),l.yaw+=bv(e.yaw+l.side*5*h0-l.yaw)*(1-Math.exp(-18*e.dt)),l.normal.lerp(p0,1-Math.exp(-12*e.dt)).normalize(),this.orient(l)})}reset(){for(let e of this.pair)e.state=vv,e.fresh=!0,e.speed.set(0,0,0);this.walking=!1}place(e){let t=Math.cos(e.yaw),n=-Math.sin(e.yaw);for(let r of this.pair)r.fresh&&(this.put(r,e,e.x+t*r.side*.1+Math.sin(e.yaw)*.1,e.z+n*r.side*.1+Math.cos(e.yaw)*.1,e.yaw+r.side*9*h0),this.stand(r,0,r.ankle),r.last.copy(r.ankle),r.pitch=0)}},Tv=new hv,Ev=new mv,ey=new mv,ty=new mv,ny=new mv,ry=q,iy=fn,{clamp:ay,smoothstep:oy}=un,sy=0,cy=1,ly=2,uy=3,dy=4,fy=5,py=6,my=7,hy=8,gy=9,_y=10,vy=0,yy=1,by=2,xy=3,Sy=4,Cy=5,wy=6,Ty=24,Ey=0,e2=1,t2=2,n2=3,r2=32,i2=0,a2=1,o2=2,s2=3,c2=4,l2=5,u2=6,d2=7,f2=[.2,.17,.2,.15,.17,.15,.2,.15],p2=7.5,m2=class{air;rig;feet;chains;p=new Float64Array(r2);goal=new Float64Array(r2);shown=new Float64Array(r2);was=new Float64Array(r2);rate=new Float64Array(r2);rest=new Float64Array(r2);restV=new Float64Array(r2);blendAt=1;blendFor=.2;kind=-1;clock=Math.random()*10;first=!0;lead=1;x=0;y=0;z=0;px=0;pz=0;vx=0;vz=0;vy=0;heading=new av;lean=new av;bank=new av;eyesX=new av;eyesY=new av;stairs=new av;pace=new av;push=new ry;low=new av;hold=new av;reachFor=new av;down=new av;both=new av;hopX=new av;hopZ=new av;reachAt=new ry;dipAt=1;dipBy=0;hopAt=1;loose=[0,0,0,0,0].map(()=>new av);limp=0;i={};armLong;legLong;armDir=[];palm=[];handDir=[];fingers=[];get root(){return this.rig.root}get meshes(){return this.rig.meshes}constructor(e,t,n,r,i={value:new nr}){this.air=i;let a=this.rig=new g0(e,t,n);this.feet=new wv(a,r),this.chains=new sv(a);for(let t of e)this.i[t.name]=a.id(t.name);let o=(e,t)=>a.rest[this.i[e]].distanceTo(a.rest[this.i[t]]);this.armLong=[o(`upperarm_l`,`forearm_l`),o(`forearm_l`,`hand_l`)],this.legLong=[o(`thigh_l`,`calf_l`),o(`calf_l`,`foot_l`)],[`l`,`r`].forEach((e,t)=>{this.armDir.push(a.rest[this.i[`forearm_${e}`]].clone().sub(a.rest[this.i[`upperarm_${e}`]]).normalize());let n=a.rest[this.i[`hand_${e}`]].clone().sub(a.rest[this.i[`forearm_${e}`]]).normalize();this.handDir.push(n),this.palm.push(new ry(t?-n.y:n.y,t?n.x:-n.x,0).normalize()),this.fingers.push([`thumb`,`index`,`middle`,`ring`,`pinky`].flatMap(t=>[1,2,3].map(n=>this.i[`${t}_0${n}_${e}`])))})}land(e){this.dipBy=ay(.025+e*.0165,.04,.34),this.dipAt=0,this.limp=Math.min(1,e/14),this.loose[0].v+=e*13,this.loose[2].v+=e*16,this.loose[3].v-=e*14,this.loose[4].v+=e*11}jump(){this.hopAt=0,this.loose[3].v-=90}jolt(e){this.limp=Math.max(this.limp,e),this.loose[0].v-=70*e,this.loose[2].v+=90*e}arm(e,t,n,r,i=0,a=0,o=26,s=0){let c=_y+e*7,l=this.goal;l[c+vy]=t,l[c+yy]=n,l[c+by]=r,l[c+xy]=i,l[c+Sy]=a,l[c+Cy]=o,l[c+wy]=s}legs(e,t,n,r=3,i=0){let a=Ty+e*4,o=this.goal;o[a+Ey]=t,o[a+e2]=n,o[a+t2]=r,o[a+n2]=i}pose(e,t,n){let r=this.goal,i=this.clock,a=l0;if(r.fill(0),e===i2||e===d2){let o=this.feet.phase*2*Math.PI,s=Math.cos(o),c=Math.cos(o-.35),l=oy(n,.15,.9),u=Math.sin(i*1.7),d=this.heading.x,f=n>.2?ay((t.vx*Math.sin(d)+t.vz*Math.cos(d))/n,-1,1):1,p=a.swing(n)*f,m=a.hipTurn(n)*f;r[cy]=-m*s*l,r[ly]=a.hipDrop(n)*c*l,r[dy]=(m+a.chestTurn(n)*f)*s*l,r[fy]=-1.15*r[ly],r[my]=a.sway(n)*c*l+Math.sin(i*.6)*.006*(1-l),r[hy]=-a.sink(n)+(a.bob(n)*Math.cos(2*(o-.35))*l+u*.003*(1-l)),r[uy]=(1.5+u*1.2)*(1-l);for(let e of[0,1]){let t=e?s:-s,r=a.centre(n)+p*t*l;this.arm(e,r,a.out(n)+(1-l)*u*.7,a.elbow(n)+a.pump(n)*t*l,(10+8*oy(n,2,5))*l+8,0,a.fist(n),Math.max(0,t)*3*l)}if(e===d2){let e=Math.sin(Math.min(1,t.stun/44)*Math.PI/2);r[hy]-=.4*e,r[gy]-=.1*e,r[sy]+=22*e,r[uy]+=34*e,r[py]=-14*e,this.arm(0,56*e,14,20+14*e,6,-20*e,14),this.arm(1,30*e,22,26+60*e,22,0,20)}}else if(e===a2){let e=this.lead>0?0:1,n=1-e,a=oy(t.vy,-3.4,3.2),o=ay((t.fell-5)/16,0,1),s=i*(9+5*o),c=Math.min(1,Math.max(0,-t.vy/9)),l=(e,t)=>e+(t-e)*a,u=(e,t)=>Math.sin(s+e)*t*o;this.legs(e,l(24+14*(1-o)+u(1,28),64),l(34+14*c+u(2.4,24),86),6+5*o,l(8,12)),this.legs(n,l(4-6*(1-o)+u(3.4,28),-20),l(34+18*c+u(4.8,24),34),6+6*o,l(14,34)),this.arm(n,l(34+22*c+u(0,44),70),l(50+40*c,20),l(30,62),12,0,l(12,26),6),this.arm(e,l(16+22*c+u(2.4,44),-36),l(56+38*c,30),l(34,42),6,0,l(12,26),6),r[uy]=l(6+14*o,5),r[dy]=l(Math.sin(i*5)*8*o,(e?-1:1)*9),r[sy]=l(3+8*o,5),r[cy]=l(0,(e?1:-1)*6),r[py]=l(-4-8*o,0)}else if(e===o2)r[uy]=-6,this.legs(0,50,94,8,10),this.legs(1,14,50,6,18),this.arm(0,146,12,40,0,-30,12,14),this.arm(1,116,16,64,0,-34,12,6);else if(e===s2){let e=Math.sin(i*1.9)*3,n=Math.exp(-t.time/26),a=Math.sin(t.shimmy*p2);r[uy]=-3-9*n,r[sy]=3+10*n,r[hy]=.02,r[ly]=a*4,this.legs(0,16+e+30*n+a*13,34+22*n,4,22),this.legs(1,6-e+16*n-a*13,24+26*n,4,26),this.arm(0,168,8,14,0,0,58,22),this.arm(1,168,8,14,0,0,58,22)}else if(e===c2){let e=t.mantle,n=e<.34?Math.sin(e/.34*Math.PI)**2:0,i=Math.sin(Math.min(1,e/.86)*Math.PI)**2,a=oy(e,.28,.62)*(1-.86*oy(e,.72,1)),o=oy(e,.6,1);r[hy]=-.05*n-.12*oy(e,.45,.72)*(1-oy(e,.8,1)),r[sy]=20*i,r[uy]=24*i,r[py]=-12*i,this.legs(0,14+100*a,28+92*a,12,6),this.legs(1,4+16*o-14*i,30+16*i-16*o,4,30*(1-o));for(let t of[0,1])this.arm(t,168-160*oy(e,.1,.92),10+14*i,14+30*i,0,-40*i,40-14*o,18*(1-o))}else if(e===l2){let e=t.mantle,n=Math.sin(e*Math.PI),i=n*n;r[sy]=17*i,r[uy]=22*i,r[dy]=-10*i,r[fy]=-6*i,r[hy]=-.04+.05*n,this.legs(0,40+58*n,62+46*n,8,4),this.legs(1,6+58*oy(e,.3,.85),56+26*n,10,18),this.arm(0,66-60*e,14,20,0,-44*n,12,4),this.arm(1,-10+40*n,34,60,10,0,24)}else if(e===u2){let e=Math.sin(i*23)*.6;r[hy]=-.71,r[gy]=-.1,r[sy]=-34+e,r[ly]=-9,r[cy]=-8,r[uy]=20-e,r[fy]=7,r[dy]=14,r[py]=6,this.legs(0,48,10,5,-12),this.legs(1,74,122,34,20),this.arm(1,-42,34,22,-10,-34,8,4),this.arm(0,52,32,58,6,0,18,2)}}change(e){if(e!==this.kind){for(let e=0;e<r2;e++)this.rest[e]=this.shown[e]-this.goal[e],this.restV[e]=ay(this.rate[e],-900,900),this.rest[e]*this.restV[e]>0&&(this.restV[e]*=.35);this.blendAt=+(this.kind<0),this.blendFor=f2[e]+(e===i2&&this.kind===a2?.02:0),this.kind=e}}blend(e){let t=this.blendFor;this.blendAt+=e/t;let n=Math.min(1,this.blendAt),r=1-n,i=r*r*r*(1+3*n+6*n*n),a=r*r*r*n*(1+3*n)*t;for(let t=0;t<r2;t++){let n=this.goal[t]+this.rest[t]*i+this.restV[t]*a;this.p[t]=n,this.rate[t]=(n-this.was[t])/e,this.was[t]=n,this.shown[t]=n}}update(e,t,n,r,i){e=Math.max(1e-4,Math.min(e,.1));let a=this.rig,o=a.turn,s=a.at,c=this.i,l=this.p;if(this.clock+=e,this.first||Math.hypot(t-this.x,r-this.z)>2.5||Math.abs(n-this.y)>5){this.first=!1,this.heading.set(i.face*2*Math.PI),this.x=t,this.y=n,this.z=r,this.vx=i.vx,this.vz=i.vz,this.vy=i.vy,this.kind=-1,this.feet.reset(),this.chains.reset(),this.stairs.set(0),this.low.set(0),this.push.set(0,0,0),this.dipAt=this.hopAt=1;for(let e of this.loose)e.set(0);this.lean.set(0),this.bank.set(0),this.hopX.set(0),this.hopZ.set(0)}let u=this.heading.x,d=i.face*2*Math.PI,f=this.heading.to(u+(d-u)-2*Math.PI*Math.round((d-u)/(2*Math.PI)),e,30),p=f-u,m=Math.cos(f),h=Math.sin(f),g=Math.hypot(i.vx,i.vz),_=i.mode===1||i.mode===5,v=1-Math.exp(-e/.045),y=ay((i.vx-this.vx)/e,-45,45),b=ay((i.vz-this.vz)/e,-45,45),x=i.mode===1?0:ay((i.vy-this.vy)/e,-30,30);this.push.x+=(y*m-b*h-this.push.x)*v,this.push.z+=(y*h+b*m-this.push.z)*v,this.push.y+=(x-this.push.y)*v,_&&Math.abs(n-this.y)>.03+g*e*.9?this.stairs.x+=this.y-n:_||(this.stairs.x*=Math.exp(-20*e));let S=ay(this.stairs.to(0,e,17),-.3,.3),C=t-this.x-i.vx*e,w=r-this.z-i.vz*e,T=_&&Math.hypot(C,w)>.07;this.x=t,this.z=r,T&&(this.hopX.x-=C,this.hopZ.x-=w),t+=ay(this.hopX.to(0,e,20),-.3,.3),r+=ay(this.hopZ.to(0,e,20),-.3,.3),this.y=n,this.px=t,this.pz=r,this.vx=i.vx,this.vz=i.vz,this.vy=i.vy;let E=this.pace.to(g,e,34),D=g>.2?(i.vx*h+i.vz*m)/g:1,O=i.mode===1?i.stun>0?d2:i2:i.mode===0?a2:i.mode===4?o2:i.mode===2?s2:i.mode===3?i.low?l2:c2:u2;if(O===a2&&this.kind!==a2){let[e,n]=this.feet.pair,i=e=>(e.ankle.x-t)*h+(e.ankle.z-r)*m;this.lead=i(e)>=i(n)?1:-1}let k={dt:e,x:t,y:n,z:r,yaw:f,vx:i.vx,vz:i.vz,speed:O===d2?Math.min(g,1.2):g,braking:Math.max(0,-this.push.z*D),ground:i.ground},A=O===i2||O===d2;A&&(this.feet.place(k),this.feet.walk(k,O===d2?.05:0)),this.pose(O,i,E),this.change(O),this.blend(e);let ee=i.rush>0&&i.rush<1&&this.push.z>-4?Math.sin(i.rush*Math.PI)*4:0,j=O===i2?l0.lean(g)*D+ay(this.push.z*.3,-11,8)+ee:0,M=this.lean.to(j,e,14,.5),N=this.bank.to(O===i2?ay(-this.push.x*.62,-15,15):0,e,13,.7);this.limp*=Math.exp(-e/.16);let P=1-.5*this.limp,F=this.loose;F[0].to(ay(-this.push.z*.12-this.push.y*.1,-8,8),e,15*P,.42),F[1].to(ay(this.push.x*.14,-7,7),e,14*P,.42),F[2].to(ay(-this.push.z*.16,-8,8),e,19*P,.4),F[3].to(ay(this.push.z*.2,-10,10),e,12*P,.36),F[4].to(ay(Math.abs(this.push.x)*.25-this.push.y*.2,-4,12),e,12*P,.4);for(let e of F)e.x=ay(e.x,-34,34);let te=e/.4;this.dipAt=Math.min(1,this.dipAt+te);let I=this.dipAt,ne=this.dipBy*(I<.24?oy(I,0,.24):1-oy(I,.24,1));this.hopAt=Math.min(1,this.hopAt+e/.2);let re=Math.sin(this.hopAt*Math.PI)*.07*(1-this.hopAt),L=c.pelvis;o[c.root].identity(),s[c.root].set(0,0,0),o[L].setFromAxisAngle(p0,l[cy]*h0).multiply(g2.setFromAxisAngle(m0,(l[ly]+N*.7)*h0)).multiply(g2.setFromAxisAngle(f0,(l[sy]+M*.62+1.7+ne*40)*h0)),s[L].copy(a.rest[L]),s[L].x+=l[my],s[L].y+=l[hy]+S-ne-re,s[L].z+=l[gy]-ne*.22;let ie=[c.thigh_l,c.thigh_r],ae=[n4,r4];if(A){ie.forEach((e,t)=>this.world(a.joint(e),ae[t],m,h));let t=this.feet.settle(ae,e);s[L].y-=Math.max(0,this.low.to(t,e,t>this.low.x?80:16))}else{s[L].y-=Math.max(0,this.low.to(0,e,18));let t=[i4,a4],n=[0,0];ie.forEach((e,r)=>{let i=Ty+r*4,s=r?-1:1,c=l[i+Ey]*h0,u=c-l[i+e2]*h0,[d,f]=this.legLong;t[r].set(0,-Math.cos(c)*d-Math.cos(u)*f,Math.sin(c)*d+Math.sin(u)*f).applyAxisAngle(m0,s*l[i+t2]*h0).applyQuaternion(o[L]).add(a.joint(e)),n[r]=l[i+e2]-l[i+Ey]+l[sy]+l[i+n2],O===u2&&(t[r].y=Math.max(.09,t[r].y))}),this.feet.float(k,t,n,O===a2?17:24)}this.feet.tall=s[L].y/a.rest[L].y;let R=ay(this.down.to(+(O===u2),e,24),0,1);this.feet.pair.forEach((e,t)=>{let n=t?`r`:`l`,r=t?-1:1,i=c[`thigh_${n}`],l=c[`calf_${n}`],u=c[`foot_${n}`],d=a.joint(i);this.body(e.ankle,b2,m,h);let p=(e.yaw-f)*.5;C2.copy(b2).sub(d).normalize(),o4.crossVectors(C2,w2.set(Math.cos(p),0,-Math.sin(p))).normalize(),o4.x+=r*(.07+(t?.83:0)*R),o4.y+=.5*R,o4.normalize(),nv(d,b2,this.legLong[0],this.legLong[1],o4,x2,S2),s4.crossVectors(C2.copy(S2).sub(d),o4).normalize().negate(),w0(o[i],w2.copy(a.rest[l]).sub(a.rest[i]),f0,C2.copy(x2).sub(d),s4),w0(o[l],w2.copy(a.rest[u]).sub(a.rest[l]),f0,C2.copy(S2).sub(x2),s4),s[l].copy(x2),s[u].copy(S2);let g=c[`thigh_twist_${n}`];E0(o[g],o[i],o[L],w2.copy(a.rest[l]).sub(a.rest[i]).normalize()),s[g].copy(d),o[u].setFromAxisAngle(p0,-f).multiply(e.turn);let _=c[`ball_${n}`],v=c[`toe_${n}`];a.follow(_,g2.setFromAxisAngle(f0,-e.bend*.92*h0)),a.follow(v,g2.setFromAxisAngle(f0,-e.bend*.08*h0))});let oe=oy(Math.abs(i.lookYaw),.3,.44),se=this.eyesY.to(ay(i.lookYaw*360,-80,80)*(1-oe)*(A||O===a2?1:.3),e,13),z=this.eyesX.to(ay(-i.lookPitch/h0*.62,-32,44)*(1-oe),e,13),ce=l[uy]+M*.72+ne*72+F[0].x,le=l[dy]+se*.2,ue=l[fy]+N*.3+F[1].x;[c.spine_01,c.spine_02,c.spine_03,c.chest].forEach((e,t)=>{let n=[.18,.24,.26,.32][t];a.follow(e,g2.setFromEuler(y2.set(ce*n*h0,le*n*h0,ue*n*h0,`YZX`)))});let de=ay(z+l[py]-(ce+l[sy]+M*.62+ne*40)*.86+F[2].x,-58,48),fe=ay(se-le-l[cy],-76,76),pe=-(ue+l[ly]+N*.7)*.6;[c.neck,c.head].forEach((e,t)=>{let n=t?.6:.4;a.follow(e,g2.setFromEuler(y2.set(de*n*h0,fe*n*h0,pe*n*h0,`YXZ`)))});let me=i.edge!==null&&(i.mode===2||i.mode===3&&i.mantle<(i.low?.6:.72));this.hold.to(+!!me,e,me?34:18),i.edge&&(this.edge=i.edge);let he=0;if(i.ahead&&!me){this.body(b2.set(i.ahead.x,i.ahead.y,i.ahead.z),x2,m,h);let t=x2.distanceTo(s[c.neck]);he=(i.mode===0?.92:x2.y>.95?.42:0)*(1-oy(t,.75,1.65)),this.reachFor.x<.02?this.reachAt.copy(x2):this.reachAt.lerp(x2,1-Math.exp(-20*e))}this.reachFor.to(he,e,17),this.both.to(_?.35:1,e,20);for(let e of[0,1])this.oneArm(e,i,m,h,F[3].x,F[4].x);this.air.value.x+=e*(2.2+Math.min(16,Math.hypot(g,i.vy))*2.1),this.air.value.y=5e-4+Math.min(.0042,Math.hypot(g,i.vy)*4e-4),this.chains.update(e,T2.copy(this.push),E2.set(i.vx*m-i.vz*h,i.vy,i.vx*h+i.vz*m),p),a.root.position.set(t,n,r),a.root.rotation.set(0,f,0),a.show()}edge={x:0,y:0,z:0,nx:0,nz:1};oneArm(e,t,n,r,i,a){let o=this.rig,s=o.turn,c=o.at,l=this.i,u=this.p,d=_y+e*7,f=e?-1:1,p=e?`r`:`l`,m=l[`clavicle_${p}`],h=l[`upperarm_${p}`],g=l[`forearm_${p}`],_=l[`hand_${p}`],v=this.armDir[e];o.follow(m,g2.setFromEuler(y2.set(0,-f*ay(u[d+vy]*.1,-5,9)*h0,f*u[d+wy]*h0))),_2.setFromAxisAngle(f0,-(u[d+vy]+i)*h0).multiply(g2.setFromAxisAngle(m0,f*(Math.max(2,u[d+yy]+a)-43.6)*h0)).multiply(g2.setFromAxisAngle(v,f*u[d+xy]*h0)),o.follow(h,_2),o.follow(g,_2.setFromAxisAngle(b2.set(-v.y,f*Math.abs(v.x),0).normalize(),-u[d+by]*h0));let y=t4.crossVectors(this.handDir[e],this.palm[e]).normalize();o.follow(_,_2.setFromAxisAngle(y,u[d+Sy]*h0));let b=u[d+Cy],x=ay(this.reachFor.x,0,1)*(e===+(this.lead>0)?1:this.both.x),S=ay(this.hold.x,0,1),C=1-(1-x)*(1-S);if(C>.002){let i=this.edge,a=t.shimmy?Math.sin(t.shimmy*p2+(e?Math.PI:0)):0,l=-.19*f+a*.05,u=c[h];x2.copy(c[_]),x>0&&x2.lerp(S2.copy(this.reachAt).add(C2.set(f*.17,.02,-.06)),x*x*(3-2*x)),S>0&&x2.lerp(this.body(b2.set(i.x+i.nx*.05+i.nz*l,i.y+.012+Math.max(0,a)*.03,i.z+i.nz*.05-i.nx*l),S2,n,r),S*S*(3-2*S)),o4.set(f*.75,-.55,-.42).normalize(),e4.copy(c[g]).sub(u).addScaledVector(w2.copy(x2).sub(u).normalize(),-w2.dot(e4)),e4.lengthSq()>1e-6&&o4.lerp(e4.normalize(),1-C).normalize(),nv(u,x2,this.armLong[0],this.armLong[1],o4,S2,C2);let d=Math.min(1,C*6);if(_2.setFromUnitVectors(T2.copy(v).applyQuaternion(s[h]),E2.copy(S2).sub(u).normalize()).multiply(s[h]),s[h].slerp(_2,d),o.joint(g),E2.copy(C2).sub(S2).normalize(),_2.setFromUnitVectors(T2.copy(this.handDir[e]).applyQuaternion(s[g]),E2).multiply(s[g]),s[g].slerp(_2,d),o.joint(_),S>0){let t=-(i.nx*n-i.nz*r),a=-(i.nx*r+i.nz*n);w0(_2,this.handDir[e],this.palm[e],T2.set(t,.12,a),E2.set(0,-1,0)),s[_].slerp(_2,S)}b+=(8-b)*x,b+=(34-b)*S}let w=l[`upperarm_twist_${p}`],T=l[`forearm_twist_${p}`];E0(s[w],s[h],s[m],v),c[w].copy(c[h]),E0(v2,s[_],s[g],this.handDir[e]).invert().premultiply(s[_]),s[T].copy(s[g]),v2.copy(s[g]).invert().multiply(s[_]),h2(v2,this.handDir[e]),s[T].multiply(v2),o.joint(T);let E=this.fingers[e];for(let e=0;e<15;e++){let t=e<3,n=e%3,r=t?b*.45:b*[.85,1.1,.75][n]*(.9+.05*Math.floor(e/3));o.follow(E[e],_2.setFromAxisAngle(y,r*h0))}}world(e,t,n,r){return t.set(this.px+e.x*n+e.z*r,this.y+e.y,this.pz-e.x*r+e.z*n)}body(e,t,n,r){let i=e.x-this.px,a=e.z-this.pz;return t.set(i*n-a*r,e.y-this.y,i*r+a*n)}heel(e,t=new ry){let n=this.i[`foot_${e}`],r=this.rig;return this.world(t.copy(r.rest[this.i[`ball_${e}`]]).sub(r.rest[n]).add(b2.set(0,-r.rest[this.i[`ball_${e}`]].y,-.098-r.rest[this.i[`ball_${e}`]].z)).applyQuaternion(r.turn[n]).add(r.at[n]),t,Math.cos(this.heading.x),Math.sin(this.heading.x))}spot(e,t=new ry){return this.world(this.rig.at[this.i[e]],t,Math.cos(this.heading.x),Math.sin(this.heading.x))}};function h2(e,t){let n=e.x*t.x+e.y*t.y+e.z*t.z,r=Math.hypot(n,e.w);r<1e-6?e.identity():e.set(t.x*n/r,t.y*n/r,t.z*n/r,e.w/r)}var g2=new iy,_2=new iy,v2=new iy,y2=new gr,b2=new ry,x2=new ry,S2=new ry,C2=new ry,w2=new ry,T2=new ry,E2=new ry,e4=new ry,t4=new ry,n4=new ry,r4=new ry,i4=new ry,a4=new ry,o4=new ry,s4=new ry,c4=class{world;part=1;constructor(e){this.world=e}probe(e,t,n,r){let i=.035,a=.5,o=this.world.cast(e,t+a,n,0,i,0,-1,0,1);return!o||o.t<1e-4||o.ny<.55||o.shape.surface===8?null:(r.set(o.nx,o.ny,o.nz),t+a-o.t-i/o.ny)}carrier(e){let t=this.world.mover(e);if(!t)return null;let{last:n,pose:r}=t,i=this.part;return{x:n.x+(r.x-n.x)*i,y:n.y+(r.y-n.y)*i,z:n.z+(r.z-n.z)*i,m:r.m}}},l4=()=>({mode:1,vx:0,vy:0,vz:0,time:0,face:0,rush:0,fell:0,stun:0,edge:null,low:!1,mantle:0,ahead:null,lookYaw:0,lookPitch:0,shimmy:0,ground:-1});function u4(e,t,n,r,i,a){let o=t.s,s=o.mode===2||o.mode===3;return e.mode=o.mode,e.vx=o.vx,e.vy=o.vy,e.vz=o.vz,e.time=o.time,e.face=n,e.rush=o.rush,e.fell=o.top-o.y,e.stun=o.stun,e.edge=s?t.edge():null,e.low=o.low,e.mantle=Math.min(1,o.time/o.dur),e.ahead=s?null:t.ahead(),e.lookYaw=o1(r,o.face),e.lookPitch=i,e.shimmy=a,e.ground=o.ground,e}var d4=[`jump`,`drop`,`sprint`,`again`,`menu`],f4=[`jump`,`drop`,`sprint`],p4=`overhang.touch.v1`,m4=(e,t,n=`bottom`)=>({side:`right`,x:e,edge:n,y:t}),h4={tablet:{ring:62,rest:[140,160],size:{jump:116,drop:84,sprint:84,again:58,menu:58},at:{jump:m4(112,138),drop:m4(234,96),sprint:m4(222,206),again:m4(50,48,`top`),menu:m4(122,48,`top`)}},phone:{ring:52,rest:[98,104],size:{jump:96,drop:66,sprint:66,again:48,menu:48},at:{jump:m4(96,92),drop:m4(185,67),sprint:m4(174,151),again:m4(44,40,`top`),menu:m4(104,40,`top`)}}},g4=(e,t,n)=>Math.min(Math.max(t,n),Math.max(t,e)),_4=e=>document.getElementById(e),v4=class{canvas;host;stick={x:0,y:0};jump=!1;drop=!1;left=!1;size=1;arranging=!1;onArranged=()=>{};get rush(){return this.far||this.run}far=!1;run=!1;move=-1;eye=-1;sx=0;sy=0;lx=0;ly=0;spots={wide:{},tall:{}};ring=52;again=0;base=_4(`stick`);knob=this.base.firstElementChild;buttons={jump:_4(`t-jump`),drop:_4(`t-drop`),sprint:_4(`t-sprint`),again:_4(`t-restart`),menu:_4(`t-menu`)};constructor(e,t){this.canvas=e,this.host=t,this.load(),this.bindScreen();for(let e of d4)this.bindButton(e);this.bindArrange(),this.place(),addEventListener(`resize`,()=>this.place()),addEventListener(`orientationchange`,()=>setTimeout(()=>this.place(),350));for(let e of[`gesturestart`,`gesturechange`,`dblclick`,`contextmenu`])document.addEventListener(e,e=>e.preventDefault());document.addEventListener(`touchmove`,e=>{e.cancelable&&!e.target.closest?.(`#card, #arrange`)&&e.preventDefault()},{passive:!1}),e.addEventListener(`touchstart`,e=>{e.cancelable&&e.preventDefault()},{passive:!1})}release(){this.lift(),this.eye=-1,this.jump=this.drop=!1,clearTimeout(this.again);for(let e of Object.values(this.buttons))e.classList.remove(`on`,`filling`)}lift(){this.move=-1,this.stick.x=this.stick.y=0,this.far=this.run=!1,this.base.classList.remove(`on`,`rush`),this.buttons.sprint.classList.remove(`on`),this.rest()}bindScreen(){this.canvas.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`||this.arranging||(this.host.used(),e.preventDefault(),(this.left?e.clientX>innerWidth*.55:e.clientX<innerWidth*.45)&&this.move<0?(this.move=e.pointerId,this.sx=e.clientX,this.sy=e.clientY,this.base.classList.add(`on`),this.draw(0,0)):this.eye<0&&(this.eye=e.pointerId,this.lx=e.clientX,this.ly=e.clientY))}),addEventListener(`pointermove`,e=>{e.pointerId===this.move?this.push(e.clientX,e.clientY):e.pointerId===this.eye&&this.turn(e)});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{e.pointerId===this.move?this.lift():e.pointerId===this.eye&&(this.eye=-1)})}turn(e){this.host.look((e.clientX-this.lx)*68e-5,(e.clientY-this.ly)*.0041),this.lx=e.clientX,this.ly=e.clientY}push(e,t){let n=this.ring,r=e-this.sx,i=t-this.sy,a=Math.hypot(r,i);if(this.far=a>n*(this.far?1.35:1.6),a>n*2){let e=1-n*2/a;this.sx+=r*e,this.sy+=i*e,r-=r*e,i-=i*e,a=n*2}a>n&&(r*=n/a,i*=n/a,a=n);let o=g4((a-7)/(n-14),0,1),s=a>0?o/a:0;this.stick.x=r*s,this.stick.y=-i*s,this.base.classList.toggle(`rush`,this.rush),this.draw(r,i)}draw(e,t){this.base.style.transform=`translate(${this.sx}px, ${this.sy}px)`,this.knob.style.transform=`translate(${e}px, ${t}px)`}rest(){let[e,t]=this.plan.rest;this.sx=this.left?innerWidth-e:e,this.sy=innerHeight-t,this.draw(0,0)}bindButton(e){let t=this.buttons[e],n=-1,r=0,i=0,a=0,o=0,s=!1,c=0,l=0;t.addEventListener(`pointerdown`,u=>{if(u.preventDefault(),!(n>=0)){if(n=u.pointerId,t.setPointerCapture(u.pointerId),r=a=u.clientX,i=o=u.clientY,s=!1,this.arranging){let e=t.getBoundingClientRect();c=e.x+e.width/2-a,l=e.y+e.height/2-o,t.classList.add(`on`)}else this.host.used(),e===`sprint`?(this.run=!this.run,t.classList.toggle(`on`,this.run),this.base.classList.toggle(`rush`,this.rush&&this.move>=0)):e===`again`?this.host.guarded()?(t.classList.add(`filling`),this.again=window.setTimeout(()=>{this.again=0,t.classList.replace(`filling`,`on`),this.host.again()},500)):(t.classList.add(`on`),this.host.again()):(t.classList.add(`on`),e===`jump`?(this.jump=!0,this.host.tap()):e===`drop`&&(this.drop=!0))}}),t.addEventListener(`pointermove`,t=>{t.pointerId===n&&(this.arranging?this.put(e,t.clientX+c,t.clientY+l):e!==`again`&&e!==`menu`&&(!s&&Math.hypot(t.clientX-r,t.clientY-i)>9&&(s=!0,a=t.clientX,o=t.clientY),s&&(this.host.look((t.clientX-a)*68e-5,(t.clientY-o)*.0041),a=t.clientX,o=t.clientY)))});let u=r=>{r.pointerId===n&&(n=-1,this.arranging?(t.classList.remove(`on`),this.save()):e!==`sprint`&&(t.classList.remove(`on`,`filling`),e===`jump`?this.jump=!1:e===`drop`?this.drop=!1:e===`again`?this.again&&(clearTimeout(this.again),this.again=0,this.host.say(`Hold ↺ to start again from the ground.`)):r.type===`pointerup`&&this.host.menu()))};for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,u)}get plan(){return Math.min(innerWidth,innerHeight)>=600?h4.tablet:h4.phone}get own(){return innerWidth>=innerHeight?this.spots.wide:this.spots.tall}place(){let e=this.plan,t=innerWidth,n=innerHeight;this.ring=e.ring*this.size,this.base.style.setProperty(`--r`,`${this.ring}px`);for(let r of d4){let i=this.buttons[r],a=e.size[r]*this.size,o=e.at[r],s=this.own[r]??{...o,x:o.x*this.size,y:o.y*this.size,side:this.left&&f4.includes(r)?`left`:`right`},c=g4(s.x,a/2+4,t/2),l=g4(s.y,a/2+4,n/2);i.style.cssText=`width:${a}px;height:${a}px;--k:${this.size};${s.side}:calc(${c-a/2}px + env(safe-area-inset-${s.side}, 0px));${s.edge}:calc(${l-a/2}px + env(safe-area-inset-${s.edge}, 0px))`}this.move<0&&this.rest()}put(e,t,n){let r=innerWidth,i=innerHeight,a=t<r/2?`left`:`right`,o=n<i/2?`top`:`bottom`,s=getComputedStyle(this.base),c=e=>parseFloat(s.getPropertyValue(`padding-${e}`))||0;this.own[e]={side:a,x:(a===`left`?t:r-t)-c(a),edge:o,y:(o===`top`?n:i-n)-c(o)},this.place()}bindArrange(){let e=_4(`a-size`),t=_4(`a-left`);e.addEventListener(`input`,()=>{this.size=+e.value,this.place(),this.save()}),t.addEventListener(`change`,()=>{this.left=t.checked;for(let e of[this.spots.wide,this.spots.tall])for(let t of f4){let n=e[t];n&&(n.side=n.side===`left`?`right`:`left`)}this.place(),this.save()}),_4(`a-reset`).addEventListener(`click`,()=>{this.spots={wide:{},tall:{}},this.size=1,this.left=!1,this.show(),this.place();try{localStorage.removeItem(p4)}catch{}}),_4(`a-done`).addEventListener(`click`,()=>this.arrange(!1))}show(){_4(`a-size`).value=String(this.size),_4(`a-left`).checked=this.left}arrange(e){this.release(),this.arranging=e,this.show(),document.body.classList.toggle(`arrange`,e),_4(`arrange`).hidden=!e,this.place(),this.onArranged()}save(){try{localStorage.setItem(p4,JSON.stringify({size:this.size,left:this.left,...this.spots}))}catch{}}load(){try{let e=JSON.parse(localStorage.getItem(p4)??`null`);if(!e)return;e.size>=.7&&e.size<=1.5&&(this.size=e.size),this.left=e.left===!0;for(let t of[`wide`,`tall`])for(let n of d4){let r=e[t]?.[n];r&&Number.isFinite(r.x)&&Number.isFinite(r.y)&&(this.spots[t][n]={side:r.side===`left`?`left`:`right`,edge:r.edge===`top`?`top`:`bottom`,x:r.x,y:r.y})}}catch{}}},y4=e=>e.target instanceof HTMLInputElement&&e.target.type===`text`,b4=class{canvas;yaw=0;pitch=-.2;sensitivity=1;restart=!1;device=matchMedia(`(pointer: coarse)`).matches?`touch`:`keys`;onDevice=()=>{};onMenu=()=>{};onLock=()=>{};keys=new Set;tapped=!1;guarded=()=>!1;onSay=()=>{};touch;padJump=!1;padDrop=!1;padRush=!1;padRestart=!1;padMenu=!1;drag=!1;pad={x:0,y:0};constructor(e){this.canvas=e,addEventListener(`keydown`,e=>{y4(e)||e.repeat||e.ctrlKey||e.metaKey||e.altKey||(this.keys.add(e.code),this.use(`keys`),e.code===`Space`&&(this.tapped=!0),e.code===`KeyR`&&(this.restart=!0),(e.code===`KeyP`||e.code===`Escape`&&!this.locked)&&this.onMenu(),(e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault())}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.release()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.release()}),e.addEventListener(`mousedown`,()=>{this.drag=!0,this.device!==`touch`&&!this.locked&&this.lock()}),addEventListener(`mouseup`,()=>{this.drag=!1});let t=!1;document.addEventListener(`pointerlockchange`,()=>{let e=this.locked;e!==t&&(t=e,e||this.release(),this.onLock(e))}),document.addEventListener(`mousemove`,e=>{(this.locked||this.drag&&this.device===`keys`)&&(Math.abs(e.movementX)>400||Math.abs(e.movementY)>400||this.look(e.movementX*36e-5,e.movementY*.0022))}),this.touch=new v4(e,{used:()=>this.use(`touch`),look:(e,t)=>this.look(e,t),tap:()=>{this.tapped=!0},again:()=>{this.restart=!0},menu:()=>this.onMenu(),guarded:()=>this.guarded(),say:e=>this.onSay(e)})}get locked(){return document.pointerLockElement===this.canvas}lock(){Promise.resolve(this.canvas.requestPointerLock?.()).catch(()=>{})}use(e){e!==this.device&&(this.device=e,this.onDevice())}release(){this.keys.clear(),this.tapped=!1,this.touch.release()}look(e,t){this.yaw-=e*this.sensitivity,this.yaw-=Math.floor(this.yaw),this.pitch=Math.min(1.3,Math.max(-1.48,this.pitch-t*this.sensitivity))}frame(e){let t=navigator.getGamepads?.().find(e=>e&&e.mapping===`standard`);if(!t){this.pad.x=this.pad.y=0,this.padJump=this.padDrop=this.padRush=!1;return}let[n,r,i,a]=t.axes.map(e=>Math.abs(e)<.16?0:(e-Math.sign(e)*.16)/.84);this.pad.x=n,this.pad.y=-r,this.padJump=t.buttons[0].pressed,this.padDrop=t.buttons[1].pressed,this.padRush=t.buttons[5].pressed||t.buttons[7].pressed||t.buttons[10].pressed;let o=t.buttons[8].pressed||t.buttons[3].pressed;o&&!this.padRestart&&(this.restart=!0),this.padRestart=o;let s=t.buttons[9].pressed;s&&!this.padMenu&&this.onMenu(),this.padMenu=s,(n||r||i||a||this.padJump||this.padDrop)&&this.use(`pad`),(i||a)&&this.look(i*Math.abs(i)*.48*e,a*Math.abs(a)*2.6*e)}tick(){let e=this.keys,t=(...t)=>+!!t.some(t=>e.has(t)),n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`)+this.touch.stick.x+this.pad.x,r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`)+this.touch.stick.y+this.pad.y,i=this.tapped;this.tapped=!1;let a=e=>Math.round(Math.min(1,Math.max(-1,e))*127);return{mx:a(n),mz:a(r),yaw:Math.round(this.yaw*65536)%65536,jump:i||!!t(`Space`)||this.touch.jump||this.padJump,drop:!!t(`KeyC`)||this.touch.drop||this.padDrop,pace:t(`ShiftLeft`,`ShiftRight`)||this.touch.rush||this.padRush?3:t(`KeyQ`)?0:t(`KeyE`)?1:2}}},x4={long:5,short:1.5,reel:1.7,haul:2.4,tear:2.6},S4=.97,C4=class{mate;slack=0;tight=!1;was=!1;pulls=!1;over=null;strain=0;tug=0;constructor(e){this.mate=e}ease(e){let t=e.s,n=this.mate;this.slack=Math.max(0,Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z)-x4.long)}begin(){this.was=this.pulls,this.pulls=!1,this.tug=0,this.slack=Math.max(0,this.slack-2.4*h1)}get fresh(){return this.pulls=!0,!this.was}bend(e){let t=e.s,n=this.mate,r=n.x-t.x,i=n.y-t.y,a=n.z-t.z,o=Math.sqrt(r*r+i*i+a*a);if(!e.loose||n.held>=9||n.y<t.y||o<.5){this.over=null;return}let s=e.world.cast(t.x,t.y+S4,t.z,0,.04,r/o,i/o,a/o,o-.3);if(!s){this.over=null;return}if(this.over)return;let c=s.t/o,l=Math.sqrt(r*r+a*a),u=l>.05?Math.min(.42,l*c)/l:0;this.over={x:t.x+r*c-r*u,y:t.y+i*c-.25,z:t.z+a*c-a*u}}},w4=class{before=null;after=null;reel=0;dangling=!1;held(e,t){if(!e.loose)return 0;let n=t===`before`?this.after:this.before;return n&&n.tight&&n.mate.held<9?Math.min(9,n.mate.held+1):9}step(e,t){let n=e.s.vx,r=e.s.vz;e.step(t),this.dangling&&e.loose&&(e.s.vx=n+(e.s.vx-n)*.35,e.s.vz=r+(e.s.vz-r)*.35),this.pull(e,t)}pull(e,t){let n=[this.before,this.after],r=e.s;this.dangling=!1;for(let t of n)t?.begin(),t?.bend(e);if(e.loose)for(let e of n)e&&e.tight&&e.mate.held<9&&e.mate.y>r.y+.8&&(this.dangling=!0);if(this.dangling&&t.jump&&r.vy<1?this.reel=Math.min(x4.long-x4.short,this.reel+x4.reel*h1):this.dangling&&t.drop?this.reel=Math.max(0,this.reel-2.4*h1):e.loose||(this.reel=Math.max(0,this.reel-4*h1)),n.forEach((t,r)=>{t&&this.one(e,t,n[1-r])}),this.dangling){let e=1-1.3*h1;r.vx*=e,r.vz*=e,r.top=r.y,r.jumping=!1}}one(e,t,n){let r=e.s,i=t.mate,a=t.over,o=a??i,s=o.x-r.x,c=o.y-r.y,l=o.z-r.z,u=Math.sqrt(s*s+c*c+l*l),d=i.held<9&&i.y>r.y,f=0,p=0;if(a){let e=i.x-a.x,t=i.y-a.y,n=i.z-a.z;(f=Math.sqrt(e*e+t*t+n*n))>.05&&(p=(i.vx*e+i.vy*t+i.vz*n)/f)}let m=u+f-(x4.long+t.slack-(d&&e.loose?this.reel:0));if(t.tight=m>-.06,m<=0||u<.001){t.strain=0;return}let h=s/u,g=c/u,_=l/u,v=a?p-r.vx*h-r.vy*g-r.vz*_:(i.vx-r.vx)*h+(i.vy-r.vy)*g+(i.vz-r.vz)*_,y=t.fresh;if(e.loose){let a=n!==null&&n.tight&&n.mate.held<9,o=i.held<9?1:a?0:.5;if(!o)return;v>0&&(r.vx+=h*v*o,r.vy+=g*v*o,r.vz+=_*v*o,y&&(t.tug=v));let s=Math.min(m*.22,.036)*o;e.shove(h*s,g*s,_*s);return}if(r.mode===2){m>x4.tear&&(r.mode=0,r.time=0,r.noGrab=40,r.coyote=99,this.reel=0);return}let b=Math.sqrt(s*s+l*l);if(b<.05||u<.001)return;let x=s/b,S=l/b,C=-(r.vx*x+r.vz*S);if(i.held>=9){if(y&&v>1){let e=Math.min(3.2,v*.22);r.vx+=x*e,r.vz+=S*e,t.tug=v}if(C>x4.haul){let e=C-x4.haul;r.vx+=x*e,r.vz+=S*e}return}y&&C>1&&(t.tug=C);let w=b/u,T=.3*Math.max(0,1-m*3);if(C>T){let e=(C-T)*w;r.vx+=x*e,r.vz+=S*e}if(m>.35?t.strain++:t.strain=0,t.strain>60&&b>1.2){let t=Math.min((m-.35)*.05,.02)*w;e.shove(x*t,0,S*t)}}},T4=106*Math.PI/180,E4=26*Math.PI/180,e3=[Math.sin(T4)*Math.cos(E4),Math.sin(E4),Math.cos(T4)*Math.cos(E4)],t3=[1,.8,.54],n3=[.13,.34,.74],r3=[.72,.82,.88],i3=[.07,.2,.26],a3=e=>`vec3(${e.map(e=>e.toFixed(5)).join(`, `)})`,o3=5.2,s3=`
const vec3 SUN = ${a3(e3)};
const vec3 SUN_COLOR = ${a3(t3)};
const vec3 SEA_COLOR = ${a3(i3)};
vec3 skyColor(vec3 d) {
  float up = pow(max(d.y, 0.0), 0.55), s = max(dot(d, SUN), 0.0);
  // The horizon turns from pale blue to gold on the sun's side.
  float q = 0.5 + 0.5 * dot(d.xz, normalize(SUN.xz));
  vec3 c = mix(mix(${a3(r3)}, vec3(1.1, 0.84, 0.53), q * q * q * 0.85), ${a3(n3)}, up);
  c = mix(c, vec3(1.12, 0.8, 0.44), pow(s, 6.0) * 0.55) + vec3(1.0, 0.62, 0.28) * pow(s, 40.0) * 0.22;
  return c;
}
vec3 haze(vec3 c, vec3 world) {
  vec3 v = world - cameraPosition; float l = length(v); vec3 d = v / max(l, 1e-4);
  const float a = 0.0013, b = 0.0085;
  float k = b * d.y * l, thick = a * exp(-b * max(cameraPosition.y, 0.0)) * l * (abs(k) < 1e-3 ? 1.0 : (1.0 - exp(-k)) / k);
  return mix(c, skyColor(normalize(vec3(d.x, max(d.y, 0.0) + 0.03, d.z))) * 0.96, 1.0 - exp(-thick));
}
float hash1(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
`,c3=`
uniform sampler3D uLight;
uniform vec2 uLightY;
/** Light at a point: sky and bounce in rgb, sun in alpha. Stepping off the surface keeps its own wall out of it. */
vec4 baked(vec3 p, vec3 n) {
  p += n * 0.8;
  vec3 e = abs(vec3(p.x, p.z, 0.0)) / ${28 .toFixed(1)};
  float in_ = (1.0 - smoothstep(0.93, 0.99, max(e.x, e.y))) * smoothstep(uLightY.x, uLightY.x + 2.0, p.y) * (1.0 - smoothstep(uLightY.y - 2.0, uLightY.y, p.y));
  vec4 open = vec4(0.42, 0.46, 0.5, 1.0);
  if (in_ <= 0.0) return open;
  return mix(open, texture(uLight, vec3(p.x / ${56 .toFixed(1)} + 0.5, p.z / ${56 .toFixed(1)} + 0.5, max(p.y, 0.55) / ${160 .toFixed(1)})) * vec4(2.0, 2.0, 2.0, 1.0), in_);
}
`,l3=`
uniform mediump sampler2DArray uAlbedo, uNormal, uOrm;
vec3 toLinear(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
struct Surf { vec3 rgb; float rough; float metal; float ao; vec3 uvw; };
Surf surface(vec4 col, vec4 base, vec2 uv, vec3 tint, float seed) {
  Surf s;
  float layer = floor(col.a * 255.0 / 8.0 + 0.5);
  bool trim = layer == 12.0;
  // Every placed thing starts somewhere else in the texture, so no two copies wear the same marks.
  uv += trim ? vec2(seed * 3.0, 0.0) : layer == 8.0 ? vec2(floor(seed * 8.0) / 8.0, 0.0) : vec2(seed * 3.0, seed * 7.0);
  s.uvw = vec3(uv, layer);
  vec4 al = texture(uAlbedo, s.uvw); vec3 orm = texture(uOrm, s.uvw).rgb;
  vec3 paint = mix(toLinear(base.rgb), tint, base.a) * (0.93 + 0.14 * fract(seed * 17.0));
  s.rgb = al.rgb * paint; s.rough = orm.g; s.metal = orm.b;
  // Two scales of the rust layer break up the edge between fresh and worn.
  float n = texture(uAlbedo, vec3(uv * 0.37, 2.0)).r * 1.1 + texture(uAlbedo, vec3(uv * 1.7 + 0.31, 2.0)).g * 0.7;
  float worn = smoothstep(0.62, 0.86, col.g * 0.72 + n * 0.42 - 0.1 + (fract(seed * 29.0) - 0.5) * 0.14);
  if (layer < 0.5 || trim) {
    vec4 ru = texture(uAlbedo, vec3(uv * 1.3, 2.0)), st = texture(uAlbedo, vec3(uv, 1.0));
    vec3 bare = mix(st.rgb * 0.62, ru.rgb, smoothstep(0.35, 0.6, n * 0.62));
    float edge = worn * 0.92; s.rgb = mix(s.rgb, bare, edge); s.rough = mix(s.rough, 0.62, edge); s.metal = mix(s.metal, 0.45, edge);
  } else if (layer == 7.0) {
    s.rgb = mix(s.rgb, texture(uAlbedo, vec3(uv, 6.0)).rgb, smoothstep(0.75, 0.9, worn * 0.6 + col.b * 0.35 + n * 0.2) * 0.9);
  } else if (layer == 3.0 || layer == 4.0) {
    s.rgb = mix(s.rgb, s.rgb * 1.25 + 0.03, worn * 0.7); s.rough = mix(s.rough, s.rough * 0.8, worn);
  } else if (layer == 1.0 || layer == 11.0) {
    s.rgb = mix(s.rgb, s.rgb * 1.3, worn * 0.8); s.rough *= 1.0 - 0.35 * worn;
  } else s.rgb = mix(s.rgb, s.rgb * 1.16, worn * 0.6);
  float grime = clamp(col.b * (0.55 + n * 0.6), 0.0, 1.0);
  s.rgb *= mix(vec3(1.0), vec3(0.46, 0.39, 0.32), grime * 0.75); s.rough = mix(s.rough, 0.92, grime * 0.5); s.metal *= 1.0 - 0.5 * grime;
  s.ao = orm.r * col.r;
  return s;
}
`,u3=512;async function d3(e){let t=await fetch(e);if(!t.ok)throw Error(`${e}: ${t.status}`);let n=await createImageBitmap(await t.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=new OffscreenCanvas(n.width,n.height),i=r.getContext(`2d`,{willReadFrequently:!0});return i.drawImage(n,0,0),n.close(),i.getImageData(0,0,r.width,r.height)}async function f3(e,n,r){let i=await d3(e),a=i.height/u3,o=u3*4,c=new Uint8Array(i.data.length);for(let e=0;e<a;e++)for(let t=0;t<u3;t++)c.set(i.data.subarray((e*u3+t)*o,(e*u3+t+1)*o),(e*u3+u3-1-t)*o);let u=new ar(c,u3,u3,a);return u.colorSpace=n?st:``,u.wrapS=u.wrapT=t,u.minFilter=l,u.magFilter=s,u.generateMipmaps=!0,u.anisotropy=r,u.needsUpdate=!0,u}async function p3(e,t){let[n,r,i,a]=await Promise.all([f3(`${e}textures/albedo.webp`,!0,t),f3(`${e}textures/normal.webp`,!1,t),f3(`${e}textures/orm.webp`,!1,t),new gu().loadAsync(`${e}textures/decals.png`)]);return a.colorSpace=st,a.anisotropy=t,{albedo:n,normal:r,orm:i,decals:a}}var m3=class{texture;y=new dn(0,0);constructor(){let e=this.texture=new or(new Uint8Array(2007040).fill(110),56,56,160);e.format=T,e.minFilter=e.magFilter=s,e.wrapS=e.wrapT=n,e.wrapR=t,e.unpackAlignment=1,e.needsUpdate=!0}write(e,t,n,r){let i=new or(t,56,56,r);i.format=T,i.unpackAlignment=1,i.needsUpdate=!0,e.initTexture(this.texture),e.copyTextureToTexture(i,this.texture,null,new q(0,0,n*r%160)),i.dispose()}},h3=`
float gn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec4 h = fract(sin(vec4(dot(i, vec2(127.1, 311.7)), dot(i + vec2(1, 0), vec2(127.1, 311.7)), dot(i + vec2(0, 1), vec2(127.1, 311.7)), dot(i + vec2(1, 1), vec2(127.1, 311.7)))) * 43758.5453); return mix(mix(h.x, h.y, f.x), mix(h.z, h.w, f.x), f.y); }
Surf island(vec3 w, vec4 col, vec3 rock) {
  Surf s; float r = length(w.xz), big = gn(w.xz * 0.16 + 3.1) * 0.65 + gn(w.xz * 0.47) * 0.35, small = gn(w.xz * 2.3) * 0.6 + gn(w.xz * 6.1) * 0.4;
  vec2 u = w.xz; vec3 cu = vec3(u / 3.0, 5.0), gu = vec3(u / 0.8, 14.0), lu = vec3(u / 0.95, 15.0), ru = vec3(vSkin, 5.0);
  vec3 ca = texture(uAlbedo, cu).rgb, ga = texture(uAlbedo, gu).rgb, la = texture(uAlbedo, lu).rgb, ra = texture(uAlbedo, ru).rgb;
  float gravel = smoothstep(-0.05, 0.05, (r - 12.5) * 0.09 + (big - 0.5) * 1.5 + (small - 0.5) * 0.35 + (0.5 - ca.r) * 0.3);
  float grass = smoothstep(-0.04, 0.2, (r - 19.5) * 0.06 + (big - 0.52) * 2.1 + (small - 0.5) * 0.3 + (la.g - 0.3) * 0.1) * gravel;
  float cliff = smoothstep(0.3, 0.75, col.b * 0.0 + (1.0 - smoothstep(-0.9, -0.05, w.y - (small - 0.5) * 0.5)));
  vec3 grassC = la * mix(vec3(0.62, 0.68, 0.34), vec3(1.05, 1.0, 0.5), gn(w.xz * 0.31 + 9.0) * 0.6 + small * 0.4);
  s.rgb = mix(mix(ca * vec3(0.74, 0.71, 0.66), mix(vec3(0.34), ga, 0.55) * vec3(0.95, 0.84, 0.68), gravel), grassC, grass); s.rgb = mix(s.rgb, ra * vec3(0.52, 0.47, 0.4), cliff);
  vec3 co = texture(uOrm, cu).rgb, go = texture(uOrm, gu).rgb, lo = texture(uOrm, lu).rgb;
  vec3 o = mix(mix(co, go, gravel), lo, grass); s.rough = mix(0.88, o.g, 0.6); s.metal = 0.0; s.ao = mix(1.0, o.r, 0.8);
  s.uvw = cliff > 0.5 ? ru : grass > 0.5 ? lu : gravel > 0.5 ? gu : cu;
  s.rgb *= 0.86 + 0.28 * gn(w.xz * 0.09 + 20.0);
  return s;
}
`,g3=(e,t)=>({uAlbedo:{value:e.albedo},uNormal:{value:e.normal},uOrm:{value:e.orm},uDecals:{value:e.decals},uLight:{value:t.texture},uLightY:{value:t.y},uTime:{value:0},uLava:{value:new dn(0,0)}}),_3=(e,t,n)=>{if(!e.includes(t))throw Error(`shader changed: ${t.slice(0,60)}`);return e.replace(t,()=>n)};function v3(e,t,n,r,i,a){let o=new ml({roughness:1,metalness:0,transparent:t===`glass`||t===`decal`,depthWrite:t===`solid`||t===`ground`});t===`decal`&&(o.polygonOffset=!0,o.polygonOffsetFactor=-2,o.polygonOffsetUnits=-2),o.defines={...o.defines,[t.toUpperCase()]:``},t===`ground`&&(o.defines.SOLID=``),r&&(o.defines.FADES=``);let s={value:n??new mi(1,1,1)};return o.customProgramCacheKey=()=>`prop-${t}-${!!r}`,o.onBeforeCompile=t=>{Object.assign(t.uniforms,e,{uTint:s,uFade:r??{value:1},uAir:i??{value:new nr(0,0,0,0)},uTeam:a??{value:new nr(0,0,0,0)}}),t.vertexShader=_3(_3(_3(_3(t.vertexShader,`#include <common>`,`#include <common>
      attribute vec4 aCol, aBase; attribute float aSeed; varying vec4 vCol, vBase; varying vec2 vSkin; varying vec3 vWorld; flat varying float vSeed;
      #ifdef FADES
        // Loose cloth ripples in the wind it makes: waves run along it, faster and higher with speed. The fourth
        // number of a cloth's colour says how much; for the climber it is not a tint.
        uniform vec4 uAir, uTeam;
        vec3 ripple(vec3 p, out float d) {
          vec3 k = vec3(9.0, 31.0, 13.0); float a = dot(p, k) + uAir.x, b = dot(p, vec3(-17.0, 19.0, 23.0)) + uAir.x * 1.37;
          d = sin(a) * 0.6 + sin(b) * 0.4; return k * cos(a) * 0.6 + vec3(-17.0, 19.0, 23.0) * cos(b) * 0.4;
        }
      #endif`),`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
      #ifdef FADES
        float lap; vec3 slope = ripple(position, lap); float flap = aBase.a * uAir.y; objectNormal = normalize(objectNormal - (slope - objectNormal * dot(slope, objectNormal)) * flap);
      #endif`),`#include <begin_vertex>`,`#include <begin_vertex>
      #ifdef FADES
        transformed += normal * lap * flap;
      #endif`),`#include <project_vertex>`,`#include <project_vertex>
      vCol = aCol; vBase = aBase;
      #ifdef FADES
        vBase.a = 0.0; if (uTeam.a > 0.5 && distance(aBase.rgb, vec3(43.0, 44.0, 49.0) / 255.0) < 0.02) vBase.rgb = uTeam.rgb;
      #endif
      vSkin = uv / 4096.0;
      vec4 wp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        wp = instanceMatrix * wp;
          vSeed = aSeed > 0.0 ? aSeed : fract(dot(instanceMatrix[3].xyz, vec3(0.371, 0.7131, 0.1913)));  // What moves brings its own; the rest takes it from its place.
      #else
        vSeed = 0.0;
      #endif
      vWorld = (modelMatrix * wp).xyz;`);let n=t.fragmentShader;n=_3(n,`#include <common>`,`#include <common>
      varying vec4 vCol, vBase; varying vec2 vSkin; varying vec3 vWorld; flat varying float vSeed; uniform vec3 uTint; uniform sampler2D uDecals; uniform float uFade; uniform vec2 uLava;
      ${s3}${c3}${l3}
      #ifdef GROUND
      ${h3}
      #endif
      Surf skin; vec4 bakedLight;
      #ifdef GROUND
        #define MAPUV vWorld.xz
      #else
        #define MAPUV vSkin
      #endif`),n=_3(n,`#include <map_fragment>`,`
      #if !defined(FADES) && defined(SOLID) && !defined(GROUND)
        // Leaves have nothing to bump into, so they thin out where the camera pushes through them.
        if (vCol.a * 255.0 > 116.0 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > smoothstep(0.7, 2.4, length(vViewPosition))) discard;
      #endif
      #ifdef FADES
        if (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > uFade) discard;
      #endif
      vec3 tint = uTint;
      #ifdef USE_COLOR
        tint = vColor.rgb;
      #endif
      #if defined(GLASS)
        skin = Surf(toLinear(vBase.rgb), 0.07, 0.0, 1.0, vec3(0.0)); diffuseColor = vec4(skin.rgb * 0.5, 0.2);
      #elif defined(DECAL)
        vec4 dc = texture2D(uDecals, vSkin); if (dc.a < 0.02) discard; skin = Surf(dc.rgb, 0.75, 0.0, vCol.r, vec3(0.0)); diffuseColor = vec4(dc.rgb, dc.a * 0.92);
      #elif defined(GROUND)
        skin = island(vWorld, vCol, vBase.rgb); diffuseColor.rgb = skin.rgb;
      #else
        skin = surface(vCol, vBase, vSkin, tint, vSeed); diffuseColor.rgb = skin.rgb;
      #endif`),n=_3(n,`#include <color_fragment>`,``),n=_3(n,`#include <roughnessmap_fragment>`,`float roughnessFactor = skin.rough;`),n=_3(n,`#include <metalnessmap_fragment>`,`float metalnessFactor = skin.metal;`),n=_3(n,`#include <normal_fragment_maps>`,`
      #ifdef SOLID
      {
        vec3 nt = texture(uNormal, skin.uvw).xyz * 2.0 - 1.0, e0 = dFdx(-vViewPosition), e1 = dFdy(-vViewPosition); vec2 s0 = dFdx(MAPUV), s1 = dFdy(MAPUV);
        vec3 p1 = cross(e1, normal), p0 = cross(normal, e0), T = p1 * s0.x + p0 * s1.x, B = p1 * s0.y + p0 * s1.y; float dt = max(dot(T, T), dot(B, B)), k = dt == 0.0 ? 0.0 : inversesqrt(dt);
        normal = normalize(T * nt.x * k + B * nt.y * k + normal * nt.z);
      }
      #endif
      vec3 worldNormal = inverseTransformDirection(normal, viewMatrix);
      bakedLight = baked(vWorld, inverseTransformDirection(normalize(vNormal), viewMatrix));`),n=_3(n,`#include <lights_fragment_begin>`,X.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap[^;]*;/,e=>`{
          vec3 before = directLight.color; ${e}
          vec2 q = abs(vDirectionalShadowCoord[i].xy / vDirectionalShadowCoord[i].w - 0.5); float far = smoothstep(0.4, 0.49, max(q.x, q.y));
          directLight.color = mix(directLight.color, before * bakedLight.a, far);
        }`)),n=_3(n,`#include <lights_fragment_maps>`,`
      vec3 amb = bakedLight.rgb * mix(0.74, 1.2, worldNormal.y * 0.5 + 0.5);
      amb += vec3(1.0, 0.27, 0.05) * uLava.y * 1.7 * exp(-max(vWorld.y - uLava.x, 0.0) / 6.5) * (0.62 - 0.38 * worldNormal.y);
      irradiance += amb * PI;
      radiance += getIBLRadiance(geometryViewDir, geometryNormal, material.roughness) * clamp(dot(bakedLight.rgb, vec3(0.8)), 0.08, 1.1);`),n=_3(n,`#include <aomap_fragment>`,`reflectedLight.indirectDiffuse *= skin.ao; reflectedLight.indirectSpecular *= mix(1.0, skin.ao, 0.8); reflectedLight.directDiffuse *= mix(1.0, skin.ao, 0.35);`),n=_3(n,`#include <opaque_fragment>`,`
      #ifdef GLASS
        float fr = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 4.0); diffuseColor.a = mix(0.16, 0.7, fr);
        outgoingLight = outgoingLight / max(diffuseColor.a, 0.25) * 0.55;
      #endif
      #include <opaque_fragment>
      gl_FragColor.rgb = haze(gl_FragColor.rgb, vWorld);`),t.fragmentShader=n},o}var y3=18,b3=46,x3=15,S3=.035,C3=class{mesh;from;world;p=new Float64Array(54);q=new Float64Array(54);fresh=!0;along=new Float64Array(y3);speed=0;constructor(e,t,n){this.mesh=e,this.from=t,this.world=n}reset(){this.fresh=!0}update(e,t,n,r,i,a,o){let{p:s,q:c}=this,l=y3,u=Math.hypot(i-t,a-n,o-r),d=Math.max(x4.long*.985,u)/17;if(this.fresh||Math.hypot(s[0]-t,s[1]-n,s[2]-r)>4||Math.hypot(s[51]-i,s[52]-a,s[53]-o)>4){this.fresh=!1;for(let e=0;e<l;e++){let c=e/17,l=Math.sin(c*Math.PI)*Math.min(.8,Math.max(0,x4.long-u)*.4);s[e*3]=t+(i-t)*c,s[e*3+1]=Math.max(n+(a-n)*c-l,Math.min(n,a)-.9),s[e*3+2]=r+(o-r)*c}c.set(s)}let f=e>.024?2:1,p=Math.min(e,.05)/f,m=Math.exp(-1.6*p),h=0;for(let e=0;e<f&&p>0;e++){let e=s.slice();for(let e=1;e<17;e++)for(let t=0;t<3;t++){let n=e*3+t,r=Math.max(-.45,Math.min(.45,(s[n]-c[n])*m));c[n]=s[n],s[n]+=r-(t===1?x3*p*p:0)}s[0]=c[0]=t,s[1]=c[1]=n,s[2]=c[2]=r,s[51]=c[51]=i,s[52]=c[52]=a,s[53]=c[53]=o;for(let e=0;e<14;e++)for(let t=0;t<17;t++){let n=e&1?16-t:t,r=n*3,i=r+3,a=s[i]-s[r],o=s[i+1]-s[r+1],c=s[i+2]-s[r+2],l=Math.sqrt(a*a+o*o+c*c);if(l<=d||l<1e-6)continue;let u=n===0?0:1,f=n===16?0:1,p=(l-d)/l/(u+f||1);s[r]+=a*p*u,s[r+1]+=o*p*u,s[r+2]+=c*p*u,s[i]-=a*p*f,s[i+1]-=o*p*f,s[i+2]-=c*p*f}for(let t=1;t<17;t++)this.stop(t*3,e);h+=Math.hypot(s[27]-e[27],s[28]-e[28],s[29]-e[29])}e>0&&(this.speed+=(h/e-this.speed)*Math.min(1,e*9)),this.draw()}stop(e,t){let n=this.p,r=t[e],i=t[e+1],a=t[e+2],o=n[e]-r,s=n[e+1]-i,c=n[e+2]-a,l=Math.sqrt(o*o+s*s+c*c);if(l<1e-5)return;let u=this.world.cast(r,i,a,0,S3,o/l,s/l,c/l,l);if(!u)return;let d=Math.max(0,u.t-.002),f=(l-d)/l,p=o*u.nx+s*u.ny+c*u.nz,m=.75*f;n[e]=r+o/l*d+(o-u.nx*p)*m,n[e+1]=i+s/l*d+(s-u.ny*p)*m,n[e+2]=a+c/l*d+(c-u.nz*p)*m,this.world.fits(n[e],n[e+1]-S3,n[e+2],S3,S3*2,.01)||(n[e]=r,n[e+1]=i,n[e+2]=a)}draw(){let{p:e,along:t}=this,n=y3;t[0]=0;for(let r=1;r<n;r++)t[r]=t[r-1]+Math.hypot(e[r*3]-e[r*3-3],e[r*3+1]-e[r*3-2],e[r*3+2]-e[r*3-1]);let r=t[17]/b3,i=0;for(let n=0;n<b3;n++){let a=(n+.5)*r;for(;i<16&&t[i+1]<a;)i++;let o=(a-t[i])/Math.max(1e-6,t[i+1]-t[i]),s=i*3;w3.set(e[s]+(e[s+3]-e[s])*o,e[s+1]+(e[s+4]-e[s+1])*o,e[s+2]+(e[s+5]-e[s+2])*o),T3.set(e[s+3]-e[s],e[s+4]-e[s+1],e[s+5]-e[s+2]).normalize(),e6.crossVectors(T3,Math.abs(T3.y)>.97?i6:r6).normalize(),E3.crossVectors(e6,T3),n&1;let c=n&1?-.7071:.7071,l=n===0||n===45?1.35:1;t6.copy(E3).multiplyScalar(.7071).addScaledVector(e6,c),n6.crossVectors(T3,t6),a6.makeBasis(T3.multiplyScalar(Math.min(1.25,r/.108)*l),t6.multiplyScalar(l),n6.multiplyScalar(l)).setPosition(w3),this.mesh.setMatrixAt(this.from+n,a6)}}},w3=new q,T3=new q,E3=new q,e6=new q,t6=new q,n6=new q,r6=new q(0,1,0),i6=new q(1,0,0),a6=new Y,o6=class{mesh;views;constructor(e,t,n=3){let r=new rl(.036,.0125,7,14);r.scale(1.72,1,1);let i=r.attributes.position.count,a=new Uint8Array(i*4),o=new Uint8Array(i*4),s=r.attributes.uv;for(let e=0;e<i;e++)a.set([255,60,26,8],e*4),o.set([214,208,200,0],e*4),s.setXY(e,s.getX(e)*900,s.getY(e)*260);r.setAttribute(`aCol`,new Sa(a,4,!0)),r.setAttribute(`aBase`,new Sa(o,4,!0)),r.setAttribute(`aSeed`,new Es(Float32Array.from({length:n*b3},(e,t)=>.05+t*.618%.9),1)),this.mesh=new sc(r,v3(e,`solid`),n*b3),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.count=0,this.views=Array.from({length:n},(e,n)=>new C3(this.mesh,n*b3,t))}show(e){this.mesh.visible=e>0,this.mesh.count=e*b3,e&&(this.mesh.instanceMatrix.needsUpdate=!0);for(let t=e;t<this.views.length;t++)this.views[t].reset()}},s6={radius:34,sea:-3.2},c6={x:-6.5,y:0,z:17.5,face:.42},l6=(e,t,n,r,i,a,o,s)=>({kind:e,x:t,y:n,z:r,m:[1,0,0,0,1,0,0,0,1],a:i,b:a,c:o,surface:s,owner:-1,mover:-1,x0:0,y0:0,z0:0,x1:0,y1:0,z1:0,stamp:0}),u6=()=>[l6(1,0,-5,0,s6.radius,5,0,0),l6(0,0,s6.sea-10,0,4e3,10,4e3,8)],d6={wait:14,from:.16,to:.5,over:900,behind:42,hurry:1.4},f6=class{end;y=s6.sea;speed=0;time=0;constructor(e){this.end=e}step(e,t){if(this.time+=e,this.time<d6.wait){this.speed=0;return}let n=d6.from+(d6.to-d6.from)*Math.min(1,(this.time-d6.wait)/d6.over),r=t-this.y-d6.behind,i=this.y>=this.end?0:n+(r>0?Math.min(d6.hurry,r*.05):0);this.speed+=(i-this.speed)*(1-Math.exp(-e*1.5)),this.y=Math.min(this.end,this.y+this.speed*e)}},p6=`modulepreload`,m6=function(e,t){return new URL(e,t).href},h6={},g6={},_6=function(e){return e.pathname.endsWith(`.css`)},v6=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},y6=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=m6(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=_6(i);return v6(h6,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?g6[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:p6,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete g6[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(g6[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},b6=e=>`slowwater-overhang-${e.toLowerCase()}`,x6=()=>`PEAK-${[...crypto.getRandomValues(new Uint32Array(5))].map(e=>`BCDFGHJKMNPQRTVWXYZ2346789`[e%26]).join(``)}`,S6=e=>{let t=e.toUpperCase().replace(/[^A-Z0-9]/g,``).replace(/^PEAK(?=.{5}$)/,``);return t.length===5?`PEAK-${t}`:``},C6=null,w6=new Set;typeof addEventListener==`function`&&addEventListener(`pagehide`,()=>{for(let e of w6)e.destroy()});var T6=()=>C6??=y6(()=>import(`./bundler-CarXektf.js`).then(e=>t=>{let n=t?new e.Peer(t,{debug:0}):new e.Peer({debug:0});return w6.add(n),n.on(`close`,()=>w6.delete(n)),n},e=>{throw C6=null,e}),[],import.meta.url),E6=class{c;onMessage=()=>{};onClose=()=>{};closed=!1;constructor(e){this.c=e,e.on(`data`,e=>{if(this.closed||typeof e!=`string`||e.length>6e3)return;let t;try{t=JSON.parse(e)}catch{return}Array.isArray(t)&&this.onMessage(t)}),e.on(`close`,()=>this.end()),e.on(`error`,()=>this.end());let t=e.peerConnection,n=0;t?.addEventListener(`connectionstatechange`,()=>{let e=t.connectionState;clearTimeout(n),e===`failed`||e===`closed`?this.end():e===`disconnected`&&(n=window.setTimeout(()=>{t.connectionState!==`connected`&&this.end()},6e3))})}end(){this.closed||(this.closed=!0,this.onClose())}get open(){return!this.closed&&this.c.open}send(e,t=!1){if(!(!this.open||t&&(this.c.dataChannel?.bufferedAmount??0)>2e4))try{this.c.send(JSON.stringify(e))}catch{}}close(){this.closed||(this.closed=!0,setTimeout(()=>this.c.close(),150))}},eb=e=>new Promise(t=>setTimeout(t,e));async function tb(e,t){let n=await T6();for(let r=0;;r++){let i=x6(),a=n(b6(i));try{await new Promise((e,t)=>{let n=setTimeout(()=>t(Error(`slow`)),12e3);a.on(`open`,()=>{clearTimeout(n),e()}),a.on(`error`,e=>{clearTimeout(n),t(e)})})}catch(e){if(a.destroy(),r>=2)throw e;await eb(700);continue}let o=!1;return a.on(`open`,()=>t(!0)),a.on(`connection`,t=>t.on(`open`,()=>{o?t.close():e(new E6(t))})),a.on(`disconnected`,()=>{t(!1),!o&&!a.destroyed&&setTimeout(()=>{!o&&!a.destroyed&&a.disconnected&&a.reconnect()},1500)}),a.on(`error`,()=>{}),{code:i,stop:()=>{o=!0,setTimeout(()=>a.destroy(),300)}}}}async function nb(e){let t=await T6().catch(()=>{throw Error(`Online play did not load. Check the connection and try again.`)});for(let n=0;;n++){let r=t(),i=`far`,a=await new Promise(t=>{let n=setTimeout(()=>t(null),12e3),a=e=>{clearTimeout(n),t(e)};r.on(`error`,e=>{i=e.type===`peer-unavailable`?`none`:`far`,a(null)}),r.on(`open`,()=>{let t=r.connect(b6(e),{reliable:!0,serialization:`raw`});t.on(`open`,()=>a(new E6(t))),t.on(`error`,()=>a(null))})});if(a)return{wire:a,stop:()=>{a.close(),setTimeout(()=>r.destroy(),300)}};if(r.destroy(),n>=1)throw Error(i===`none`?`There is no party called ${e} right now.`:`Could not reach your friend. Try again in a moment.`);await eb(900)}}var rb=[{name:`Orange`,css:`#ff8a3c`,rgb:[.93,.42,.12]},{name:`Blue`,css:`#5fb2ff`,rgb:[.13,.44,.82]},{name:`Green`,css:`#6fd07a`,rgb:[.2,.6,.27]},{name:`Pink`,css:`#ff8fc7`,rgb:[.88,.3,.58]}],ib=[`t`,`x`,`y`,`z`,`vx`,`vy`,`vz`,`face`,`mode`,`time`,`rush`,`fell`,`stun`,`low`,`mantle`,`ground`,`ex`,`ey`,`ez`,`enx`,`enz`,`before`,`after`,`peak`],ab=e=>ib.map(t=>Math.round(e[t]*1e3)/1e3);function ob(e){if(!Array.isArray(e)||e.length!==ib.length||!e.every(e=>typeof e==`number`&&Number.isFinite(e)))return null;let t=Object.fromEntries(ib.map((t,n)=>[t,e[n]])),n=(e,t)=>Math.max(-t,Math.min(t,e));return Math.abs(t.x)>300||Math.abs(t.z)>300||t.y<-40||t.y>500?null:(t.vx=n(t.vx,60),t.vy=n(t.vy,60),t.vz=n(t.vz,60),t.mode=Math.max(0,Math.min(5,Math.round(t.mode))),t.peak=n(t.peak,500),t)}var sb=(e,t)=>(typeof e==`string`?e.replace(/[^\p{L}\p{N} _-]/gu,``).trim().slice(0,16):``)||rb[t].name,cb=class{id;name;list=[];out=!1;safe=!1;peak=0;heard=performance.now();constructor(e,t){this.id=e,this.name=t}get last(){return this.list.at(-1)??null}get away(){return!this.list.length||performance.now()-this.heard>2500}add(e){let t=this.last;t&&e.t<=t.t||(t&&Math.hypot(e.x-t.x,e.y-t.y,e.z-t.z)>7&&(this.list.length=0),this.list.push(e),this.list.length>24&&this.list.shift(),this.heard=performance.now(),this.peak=Math.max(this.peak,e.peak))}clear(){this.list.length=0,this.out=this.safe=!1,this.peak=0}mate(e,t,n){let r=this.last,i=Math.min(.25,Math.max(0,(t-r.t)/1e3)),a=t-r.t>600;n.held=a?0:r[e];let o=+!a;n.vx=r.vx*o,n.vy=r.vy*o,n.vz=r.vz*o,n.x=r.x+r.vx*i,n.z=r.z+r.vz*i,n.y=r.y+r.vy*i}view(e,t){let n=this.list;if(!n.length)return!1;let r=e-110,i=n.length-1;for(;i>0&&n[i-1].t>r;)i--;let a=n[i],o=n[Math.max(0,i-1)];if(Object.assign(t,a),r>a.t||o===a){let e=Math.min(.12,Math.max(0,(r-a.t)/1e3));return t.x+=a.vx*e,t.y+=a.vy*e,t.z+=a.vz*e,t.time+=e*120,!0}let s=Math.max(0,Math.min(1,(r-o.t)/Math.max(1,a.t-o.t)));for(let e of[`x`,`y`,`z`,`vx`,`vy`,`vz`,`rush`,`fell`])t[e]=o[e]+(a[e]-o[e])*s;let c=a.face-o.face;return c-=Math.round(c),t.face=o.face+c*s,o.mode===a.mode&&(t.time=o.time+(a.time-o.time)*s,t.mantle=o.mantle+(a.mantle-o.mantle)*s),!0}},lb=class e{name;top;mode;phase=`lobby`;code=``;me=0;host;live=!1;results=[];friends=new Map;at=0;round=0;out=!1;safe=!1;peak=0;onChange=()=>{};onGo=()=>{};onEnd=()=>{};onSay=()=>{};onOver=()=>{};guests=[];wire=null;door=null;shift=0;best=1/0;timer=0;beat=performance.now();quiet=0;ended=!1;height={y:-3.2,v:0,t:0};lava;constructor(e,t,n,r){this.name=n,this.top=r,this.host=e,this.mode=t,this.lava=new f6(r-9),this.timer=window.setInterval(()=>this.tick(),100)}static alone(t,n,r){return new e(!0,t,n,r)}held=!1;get solo(){return!this.code}static async create(t,n,r){let i=new e(!0,t,n,r);try{let e=await tb(e=>i.welcome(e),e=>{i.live=e,i.onChange()});i.door=e,i.code=e.code,i.live=!0,i.ended&&e.stop()}catch{throw i.stop(),Error(`Could not open a party. Check the connection and try again.`)}return i}static async join(t,n,r){let{wire:i,stop:a}=await nb(t),o=new e(!1,`chain`,n,r);return o.code=t,o.wire=i,o.door={stop:a},o.live=!0,new Promise((e,t)=>{let r=!1,a=setTimeout(()=>{o.stop(),t(Error(`Your friend did not answer. Try again in a moment.`))},9e3);i.onClose=()=>{clearTimeout(a),r?o.end(`The party is over: the host left.`):(o.stop(),t(Error(`The party closed.`)))},i.onMessage=n=>{n[0]===`no`?(clearTimeout(a),o.stop(),t(Error(n[1]===`full`?`That party is full. Four is the most.`:`One of you has an older version of the game. Reload the page, both of you.`))):(o.fromHost(n),!r&&n[0]===`room`&&(r=!0,clearTimeout(a),e(o)))},i.send([`hi`,1,n]);for(let e=0;e<5;e++)setTimeout(()=>o.ping(),60+e*180)})}now(){return performance.now()+this.shift}get order(){return[this.me,...this.friends.keys()].sort((e,t)=>e-t)}get count(){return this.friends.size+1}nameOf(e){return e===this.me?sb(this.name,e):this.friends.get(e)?.name??rb[e].name}get hostName(){return this.nameOf(0)}beside(){let e=null,t=null;for(let n of this.friends.values())n.away||(n.id<this.me&&(!e||n.id>e.id)&&(e=n),n.id>this.me&&(!t||n.id<t.id)&&(t=n));return[e,t]}lavaAt(){let e=this.height;return Math.min(this.top-9,e.y+e.v*Math.max(0,Math.min(3,(this.now()-e.t)/1e3)))}rename(e){e!==this.name&&(this.name=e,this.host?this.tell():this.wire?.send([`name`,e]),this.onChange())}setMode(e){this.host&&this.phase!==`play`&&e!==this.mode&&(this.mode=e,this.phase=`lobby`,this.tell())}start(e=``){if(this.host){this.phase=`play`,this.at=performance.now()+(e?1800:3200),this.round++,this.fresh(),this.tell();for(let t of this.guests)t.wire.send([`go`,this.at,-1,this.round,e]);e&&this.onSay(e),this.onGo(null),this.onChange()}}fresh(){this.out=this.safe=!1,this.peak=0,this.results=[];for(let e of this.friends.values())e.clear();this.lava=new f6(this.top-9),this.height={y:-3.2,v:0,t:this.at}}lobby(){this.host&&(this.phase=`lobby`,this.tell())}send(e){this.peak=e.peak;let t=[`p`,this.me,...ab(e)];if(this.host)for(let e of this.guests)e.wire.send(t,!0);else this.wire?.send(t,!0)}sank(){this.host?this.sunk(this.me):this.wire?.send([`sea`])}finish(e,t){this.out||this.safe||(this.peak=t,e?this.safe=!0:this.out=!0,this.host?(this.tell(),this.judge()):this.wire?.send([e?`safe`:`out`,Math.round(t*10)/10]),this.onChange())}sunk(e){this.phase!==`play`||this.mode!==`chain`||performance.now()<this.at+1200||this.start(`${this.nameOf(e)} fell in the sea. Everyone starts again.`)}judge(){this.host&&this.phase===`play`&&this.mode===`lava`&&(this.out||this.safe)&&![...this.friends.values()].some(e=>!e.out&&!e.safe)&&(this.phase=`over`,this.results=this.order.map(e=>{let t=this.friends.get(e);return{id:e,name:this.nameOf(e),peak:t?t.peak:this.peak,safe:t?t.safe:this.safe}}).sort((e,t)=>t.peak-e.peak),this.tell(),this.onOver())}welcome(e){let t=null,n=setTimeout(()=>{t||e.close()},9e3);e.onMessage=r=>{if(t){t.quiet=0,this.fromGuest(t,r);return}if(r[0]===`t`){e.send([`t`,r[1],performance.now()]);return}if(r[0]!==`hi`)return;clearTimeout(n);let i=new Set([0,...this.guests.map(e=>e.id)]),a=[1,2,3].find(e=>!i.has(e));if(r[1]!==1||a===void 0)e.send([`no`,a===void 0?`full`:`old`]),e.close();else if(t={wire:e,id:a,name:sb(r[2],a),quiet:0},this.guests.push(t),this.friends.set(a,new cb(a,t.name)),this.onSay(`${t.name} joined.`),this.tell(),this.phase===`play`){let t=[{id:0,y:this.peak?this.lastY:0,in:!this.out&&!this.safe},...[...this.friends.values()].filter(e=>e.id!==a&&e.last).map(e=>({id:e.id,y:e.last.y,in:!e.out&&!e.safe}))].filter(e=>e.in).sort((e,t)=>e.y-t.y);e.send([`go`,this.at,t[0]?.id??-1,this.round,``])}},e.onClose=()=>{clearTimeout(n),t&&this.gone(t)}}lastY=0;gone(e){this.guests.includes(e)&&(this.guests=this.guests.filter(t=>t!==e),this.friends.delete(e.id),this.onSay(`${e.name} left.`),this.tell(),this.judge())}fromGuest(e,t){let n=this.friends.get(e.id);if(n){if(t[0]===`p`){let r=ob(t.slice(2));if(!r)return;n.add(r);let i=[`p`,e.id,...t.slice(2)];for(let t of this.guests)t!==e&&t.wire.send(i,!0)}else t[0]===`t`?e.wire.send([`t`,t[1],performance.now()]):t[0]===`sea`?this.sunk(e.id):(t[0]===`out`||t[0]===`safe`)&&this.phase===`play`?(typeof t[1]==`number`&&Number.isFinite(t[1])&&(n.peak=Math.max(n.peak,Math.min(t[1],this.top+2))),t[0]===`out`?n.out=!0:n.safe=!0,this.tell(),this.judge()):t[0]===`name`?(e.name=n.name=sb(t[1],e.id),this.tell()):t[0]===`bye`&&(e.wire.close(),this.gone(e))}}tell(){let e=this.order.map(e=>{let t=this.friends.get(e);return[e,this.nameOf(e),(t?t.out:this.out)?1:0,(t?t.safe:this.safe)?1:0]}),t=this.results.map(e=>[e.id,e.peak,+!!e.safe]);for(let n of this.guests)n.wire.send([`room`,n.id,this.mode,this.phase,e,t]);this.onChange()}ping(){this.wire?.send([`t`,performance.now()])}fromHost(e){if(this.quiet=0,e[0]===`p`){let t=Number(e[1]),n=this.friends.get(t),r=ob(e.slice(2));n&&r&&n.add(r)}else if(e[0]===`t`){let t=Number(e[1]),n=Number(e[2]),r=performance.now(),i=r-t;Number.isFinite(i)&&Number.isFinite(n)&&i>=0&&i<this.best+4&&(this.best=Math.min(this.best,i),this.shift=n+i/2-r),this.best+=.6}else if(e[0]===`l`){let[t,n,r]=[e[1],e[2],e[3]].map(Number);[t,n,r].every(Number.isFinite)&&(this.height={y:t,v:n,t:r})}else if(e[0]===`room`){let[,t,n,r,i,a]=e;if(!Array.isArray(i)||typeof t!=`number`||!rb[t])return;this.me=t,this.mode=n===`lava`?`lava`:`chain`;let o=this.phase;this.phase=r===`play`||r===`over`?r:`lobby`;let s=new Set;for(let e of i){let n=Number(e?.[0]);if(!rb[n])continue;if(n===t){this.name=sb(e[1],n);continue}s.add(n);let r=this.friends.get(n);r||this.friends.set(n,r=new cb(n,sb(e[1],n))),r.name=sb(e[1],n),r.out=!!e[2],r.safe=!!e[3]}for(let e of[...this.friends.keys()])s.has(e)||(this.onSay(`${this.friends.get(e).name} left.`),this.friends.delete(e));Array.isArray(a)&&(this.results=a.filter(e=>rb[Number(e?.[0])]).map(e=>({id:Number(e[0]),name:this.nameOf(Number(e[0])),peak:Number(e[1])||0,safe:!!e[2]}))),this.onChange(),this.phase===`over`&&o===`play`&&this.onOver()}else if(e[0]===`go`){let t=Number(e[1]),n=Number(e[2]);if(!Number.isFinite(t))return;this.at=t,this.round=Number(e[3])||0,this.phase=`play`;let r=n>=0&&this.friends.has(n);r?(this.out=this.safe=!1,this.peak=0):this.fresh(),e[4]&&this.onSay(String(e[4]).slice(0,90)),this.onGo(r?n:null),this.onChange()}else e[0]===`bye`&&this.end(`The party is over: the host left.`)}beats=0;tick(){let e=performance.now(),t=Math.min(1100,e-this.beat);if(this.beat=e,this.beats++,this.held)this.height={y:this.lava.y,v:0,t:e};else if(this.host){for(let e of[...this.guests])e.quiet+=t,e.quiet>2e4&&(e.wire.close(),this.gone(e));if(this.phase===`play`&&this.mode===`lava`&&e>this.at){let n=this.out?0:this.lastY;for(let e of this.friends.values())!e.out&&e.last&&(n=Math.max(n,e.last.y));if(this.lava.step(t/1e3,n),this.height={y:this.lava.y,v:this.lava.speed,t:e},this.beats%3==0)for(let t of this.guests)t.wire.send([`l`,Math.round(this.lava.y*1e3)/1e3,Math.round(this.lava.speed*1e3)/1e3,e])}if(this.beats%10==0)for(let e of this.guests)e.wire.send([`b`])}else this.wire&&(this.quiet+=t,this.quiet>2e4?this.end(`The connection to the host was lost.`):this.beats%10==0&&this.ping())}end(e){this.ended||(this.stop(),this.onEnd(e))}stop(){if(this.ended)return;this.ended=!0,clearInterval(this.timer);for(let e of this.guests)e.wire.onClose=()=>{},e.wire.send([`bye`]),e.wire.close();this.guests=[],this.wire&&(this.wire.onClose=()=>{},this.wire.send([`bye`]));let e=this.door;setTimeout(()=>e?.stop(),200),this.friends.clear()}},ub=class{shared;lib;bones;stage;world;tags;group=new si;chains;seen=new Map;v=new q;constructor(e,t,n,r,i,a){this.shared=e,this.lib=t,this.bones=n,this.stage=r,this.world=i,this.tags=a,this.chains=new o6(e,i),this.group.add(this.chains.mesh)}make(e){let t=this.lib.parts(`climber`,0,performance.now()),n={value:new nr},r={value:new nr(...rb[e.id].rgb,1)},i=e=>v3(this.shared,e,void 0,{value:1},n,r),a=new m2(this.bones,t,[i(`solid`),i(`glass`),i(`decal`)],this.stage,n),o=document.createElement(`div`),s=document.createElement(`span`);return o.className=`tag`,o.style.setProperty(`--team`,rb[e.id].css),o.append(document.createElement(`b`),s),this.tags.append(o),this.group.add(a.root),{body:a,look:l4(),pose:{},tag:o,far:s,id:e.id,belt:new q,name:``,shown:!1}}drop(e){let t=this.seen.get(e);if(t){this.group.remove(t.body.root);for(let e of t.body.meshes)e.material.dispose();t.body.meshes[0]?.skeleton.dispose(),t.tag.remove(),this.seen.delete(e)}}clear(){for(let e of[...this.seen.keys()])this.drop(e);this.chains.show(0)}at(e){let t=this.seen.get(e);return t?.shown?t.pose:null}rattle=0;update(e,t,n,r){for(let e of[...this.seen.keys()])t.friends.has(e)||this.drop(e);let i=t.now(),a=[];for(let n of t.friends.values()){let o=this.seen.get(n.id);o||this.seen.set(n.id,o=this.make(n));let s=o.pose,c=n.view(i,s)&&!(n.out&&t.phase!==`lobby`);if(o.shown=c,o.body.root.visible=c,o.tag.hidden=!c,!c)continue;let l=o.look,u=s.mode===2||s.mode===3;l.mode=s.mode,l.vx=s.vx,l.vy=s.vy,l.vz=s.vz,l.time=s.time,l.face=s.face,l.rush=s.rush,l.fell=s.fell,l.stun=s.stun,l.low=!!s.low,l.mantle=s.mantle,l.ground=s.ground,l.edge=u?{x:s.ex,y:s.ey,z:s.ez,nx:s.enx,nz:s.enz}:null,e>0&&o.body.update(e,s.x,s.y,s.z,l),this.waist(o.body,s,o.belt),n.away||a.push({id:n.id,at:o.belt}),this.label(o,n,r)}let o=0;if(this.rattle=0,t.mode===`chain`&&(t.phase===`play`||t.phase===`lobby`)&&a.length)for(n&&a.push({id:t.me,at:this.waist(n.body,n,db)}),a.sort((e,t)=>e.id-t.id);o<a.length-1&&o<this.chains.views.length;o++){let t=a[o].at,n=a[o+1].at,r=this.chains.views[o];t.distanceTo(n)>30&&r.reset(),this.v.subVectors(n,t);let i=Math.hypot(this.v.x,this.v.z),s=i>.05?.17/i:0;r.update(e,t.x+this.v.x*s,t.y,t.z+this.v.z*s,n.x-this.v.x*s,n.y,n.z-this.v.z*s),this.rattle=Math.max(this.rattle,r.speed)}this.chains.show(o)}waist(e,t,n){let r=e.rig.at[e.rig.id(`pelvis`)];return e.root.updateMatrixWorld(),n.copy(r).applyMatrix4(e.root.matrixWorld),n.distanceToSquared(this.v.set(t.x,t.y+.97,t.z))>4&&n.copy(this.v),n}label(e,t,n){let r=e.pose,i=this.v.set(r.x,r.y+2.05,r.z),a=i.distanceTo(n.position);i.project(n);let o=i.z<1&&Math.abs(i.x)<1.05&&Math.abs(i.y)<1.05&&a<260;if(e.tag.hidden=!o,!o)return;e.name!==t.name&&(e.name=t.name,e.tag.firstElementChild.textContent=t.name);let s=t.away?`asleep`:a>14?`${Math.round(a)} m`:``;e.far.textContent!==s&&(e.far.textContent=s),e.tag.style.transform=`translate(${((i.x+1)/2*innerWidth).toFixed(1)}px, ${((1-i.y)/2*innerHeight).toFixed(1)}px) translate(-50%, -100%)`}},db=new q,fb=()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,held:0}),pb=`overhang.rounds.v1`,mb=()=>{try{let e=JSON.parse(localStorage.getItem(pb)??`{}`),t=e=>typeof e==`number`&&Number.isFinite(e)?e:0;return{chain:t(e.chain),lava:t(e.lava)}}catch{return{chain:0,lava:0}}},hb=class{world;party;climber;tether=new w4;ids=[-1,-1];kept=mb();top;beside=null;constructor(e,t){this.world=e,this.party=t,this.climber=new t0(e,this.spot()),this.top=t.top-.6}get state(){return this.climber.s}get best(){return this.kept[this.party.mode]}spot(){let e=this.party.me-(this.party.count-1)/2,t=c6.x-r1(c6.face)*e*1.1,n=c6.z+n1(c6.face)*e*1.1;return E1(t,c6.y,n,c6.face)}begin(e){this.climber.s=this.spot(),this.tether.before=this.tether.after=null,this.tether.reel=0,this.ids=[-1,-1],this.beside=e,this.crown=null,this.world.setTick(this.beside===null?0:this.due())}get wait(){return(this.party.at-this.party.now())/1e3}due(){return Math.max(0,Math.floor(-this.wait*120))}get behind(){return this.party.solo||this.party.phase!==`play`?0:this.due()-this.world.tick}get waiting(){return this.beside!==null}step(e){let t=this.party,n=this.climber;if(t.phase===`play`&&t.out||this.beside!==null&&!this.land())return n.events.length=0,n.events;(t.phase!==`play`||this.wait>0)&&(e={...S1,yaw:e.yaw}),Math.abs(this.behind)>90&&n.s.ground<0&&n.s.lmover<0&&this.world.setTick(this.due()),t.mode===`chain`&&t.phase===`play`&&t.friends.size?(this.links(),this.tether.step(n,e)):n.step(e);let r=n.s;if(t.host&&(t.lastY=r.y),t.phase!==`play`)return n.events.some(e=>e.type===`splash`)&&(n.s=this.spot()),n.events;if(r.peak>this.best+.01&&(this.kept[t.mode]=r.peak,this.dirty=!0),t.mode===`lava`){if(n.events.some(e=>e.type===`splash`)||t.lavaAt()>r.y+.12)return t.safe&&this.crown?(n.s={...this.crown},n.events.length=0,n.events):(this.keep(),t.finish(!1,r.peak),[{type:`splash`}]);r.y>this.top&&r.mode===1&&!t.safe&&(this.crown={...r,vx:0,vz:0},this.keep(),t.finish(!0,r.peak))}else if(n.events.some(e=>e.type===`splash`))return n.s=this.spot(),t.friends.size&&t.sank(),[{type:`splash`}];return n.events}dirty=!1;crown=null;keep(){if(this.dirty){this.dirty=!1;try{localStorage.setItem(pb,JSON.stringify({chain:Math.round(this.kept.chain*10)/10,lava:Math.round(this.kept.lava*10)/10}))}catch{}}}land(){let e=this.party.friends.get(this.beside);if(!e)return this.beside=null,!0;let t=e.last;if(!t||t.mode!==1)return!1;let n=E1(t.x,t.y+.02,t.z,t.face);return n.peak=t.y,this.climber.s=n,this.beside=null,!0}links(){let[e,t]=this.party.beside(),n=this.party.now(),r=this.tether,i=(e,t,i)=>{if(!e){r[t]=null,this.ids[i]=-1;return}let a=this.ids[i]!==e.id||!r[t];a&&(r[t]=new C4(fb()),this.ids[i]=e.id),e.mate(t===`before`?`after`:`before`,n,r[t].mate),a&&r[t].ease(this.climber)};i(e,`before`,0),i(t,`after`,1)}o={};pose(){let e=this.state,t=e.mode===2||e.mode===3?this.climber.edge():null,n=this.o;return n.t=this.party.now(),n.x=e.x,n.y=Math.max(e.y,s6.sea-3),n.z=e.z,n.vx=e.vx,n.vy=e.vy,n.vz=e.vz,n.face=e.face,n.mode=e.mode,n.time=Math.min(e.time,9999),n.rush=e.rush,n.fell=e.top-e.y,n.stun=e.stun,n.low=+e.low,n.mantle=Math.min(1,e.time/e.dur),n.ground=e.ground,n.ex=t?.x??0,n.ey=t?.y??0,n.ez=t?.z??0,n.enx=t?.nx??0,n.enz=t?.nz??0,n.before=this.tether.held(this.climber,`before`),n.after=this.tether.held(this.climber,`after`),n.peak=e.peak,n}},gb=12,_b=8,vb=288e3,yb=class e{data=new Uint8Array(_b*1024);view=new DataView(this.data.buffer);length=0;add(e,t,n,r,i,a){if(this.length>=vb)return;if((this.length+1)*_b>this.data.length){let e=new Uint8Array(this.data.length*2);e.set(this.data),this.data=e,this.view=new DataView(e.buffer)}let o=this.length++*_b,s=e=>Math.max(-32768,Math.min(32767,Math.round(e*100)));this.view.setInt16(o,s(e)),this.view.setUint16(o+2,Math.max(0,Math.min(65535,Math.round((t+20)*100)))),this.view.setInt16(o+4,s(n)),this.data[o+6]=Math.round((r-Math.floor(r))*256)&255,this.data[o+7]=i<<4|Math.min(15,Math.round(a*2))}cut(e){this.length=Math.min(this.length,Math.max(0,e))}clear(){this.length=0}copy(t=this.length){let n=new e;return n.data=this.data.slice(0,Math.max(_b,t*_b)),n.view=new DataView(n.data.buffer),n.length=Math.min(t,this.length),n}at(e,t){if(!this.length)return!1;let n=Math.max(0,e/gb),r=Math.min(this.length-1,Math.floor(n)),i=Math.min(this.length-1,r+1),a=Math.min(1,n-r),o=r*_b,s=i*_b,c=this.view,l=this.data,u=(e,t)=>(e+(t-e)*a)/100;t.x=u(c.getInt16(o),c.getInt16(s)),t.y=u(c.getUint16(o+2),c.getUint16(s+2))-20,t.z=u(c.getInt16(o+4),c.getInt16(s+4));let d=(l[s+6]-l[o+6])/256;return d-=Math.round(d),t.face=l[o+6]/256+d*a,t.mode=l[o+7]>>4,t.vx=(c.getInt16(s)-c.getInt16(o))/10,t.vz=(c.getInt16(s+4)-c.getInt16(o+4))/10,t.vy=(c.getUint16(s+2)-c.getUint16(o+2))/10,t.done=r>=this.length-1,Math.abs(t.vy)>60&&(t.x=c.getInt16(s)/100,t.y=c.getUint16(s+2)/100-20,t.z=c.getInt16(s+4)/100),!0}save(){let e=``,t=this.data.subarray(0,this.length*_b);for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)}static load(t){let n=atob(t),r=new e;r.length=Math.floor(n.length/_b),r.data=new Uint8Array(Math.max(_b,n.length));for(let e=0;e<n.length;e++)r.data[e]=n.charCodeAt(e);return r.view=new DataView(r.data.buffer),r}},bb=360,xb=()=>E1(c6.x,c6.y,c6.z,c6.face),Sb=class{world;climber;track=new yb;ghost=new yb;best=0;bestTicks=0;peakTick=0;begun=!1;runs=0;constructor(e){this.world=e,this.climber=new t0(e,xb()),e.setTick(0)}get state(){return this.climber.s}resume(e){this.climber.s={...e.state},this.world.setTick(e.tick),this.best=e.best,this.bestTicks=e.bestTicks,this.ghost=e.ghost,this.track=e.track,this.track.cut(Math.floor(e.state.run/gb)+1),this.begun=e.state.run>0,this.peakTick=e.state.run}saved(){return{state:this.state,tick:this.world.tick,best:this.best,bestTicks:this.bestTicks,ghost:this.ghost,track:this.track}}restart(){this.finish(),this.climber.s=xb(),this.begin()}begin(){this.world.setTick(0),this.track.clear(),this.peakTick=0,this.begun=!1,this.runs++}finish(){this.state.peak<1||this.bestTicks!==this.peakTick||this.state.peak<this.best||(this.ghost=this.track.copy(Math.ceil((this.peakTick+bb)/gb)))}step(e){let t=this.climber;!this.begun&&(e.mx||e.mz||e.jump)&&(this.begun=!0,this.world.setTick(0),t.s.run=0),t.step(e);let n=t.s;if(!this.begun)return n.run=0,n.peak=Math.max(0,n.y),t.events;for(let e of t.events){if(e.type===`splash`)return this.restart(),[e];if(e.type===`newrun`){let e=this.lastPeak,r=n.run;return n.peak=e,this.finish(),n.peak=n.y,n.run=r,this.begin(),this.lastPeak=0,t.events}}return n.peak>this.best&&(this.best=n.peak,this.bestTicks=this.peakTick=n.run),this.lastPeak=n.peak,n.run%gb===0&&this.track.add(n.x,n.y,n.z,n.face,n.mode,Math.hypot(n.vx,n.vz)),t.events}lastPeak=0},Cb=`overhang.run.v1`;function wb(e){try{return localStorage.setItem(Cb,JSON.stringify({state:e.state,tick:e.tick,best:Math.round(e.best*100)/100,bestTicks:e.bestTicks,ghost:e.ghost.save(),track:e.track.save()})),!0}catch{return!1}}function Tb(e){try{let t=JSON.parse(localStorage.getItem(Cb)??`null`);if(!t)return null;t.state={...e,...t.state};for(let[n,r]of Object.entries(e)){let e=t.state[n];if(typeof e!=typeof r||typeof e==`number`&&!Number.isFinite(e))return null}return[t.tick,t.best,t.bestTicks].every(Number.isFinite)?{state:t.state,tick:t.tick,best:t.best,bestTicks:t.bestTicks,ghost:yb.load(t.ghost),track:yb.load(t.track)}:null}catch{return null}}var Eb=class{ctx=null;out;noise;wind;sea;surf;fire;birdAt=0;hornAt=0;bellAt=0;crackAt=0;splashAt=0;breathAt=0;scrape;volume=.8;start(){if(this.ctx){this.wake();return}let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e,n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,this.out=t.createGain(),this.out.gain.value=this.volume,this.out.connect(n).connect(t.destination);let r=this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate),i=r.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;let a=e=>{let n=t.createBufferSource();return n.buffer=r,n.loop=!0,n.playbackRate.value=e,n.start(0,Math.random()*2),n},o=t.createBiquadFilter();o.type=`bandpass`,o.Q.value=.7,o.frequency.value=300;let s=t.createGain(),c=t.createGain(),l=t.createBiquadFilter(),u=t.createStereoPanner();s.gain.value=c.gain.value=0,l.type=`bandpass`,l.frequency.value=2300,l.Q.value=1.6,a(.7).connect(o).connect(s).connect(u).connect(this.out),a(1).connect(l).connect(c).connect(u),this.wind={gain:s,filter:o,high:c,pan:u};let d=t.createBiquadFilter();d.type=`lowpass`,d.frequency.value=420,this.sea=t.createGain(),this.sea.gain.value=0,a(.5).connect(d).connect(this.sea).connect(this.out);let f=t.createBiquadFilter();f.type=`bandpass`,f.frequency.value=900,f.Q.value=.5,this.surf=t.createGain(),this.surf.gain.value=0,a(.8).connect(f).connect(this.surf).connect(this.out);let p=t.createBiquadFilter();p.type=`lowpass`,p.frequency.value=260,this.fire=t.createGain(),this.fire.gain.value=0,a(.6).connect(p).connect(this.fire).connect(this.out);let m=t.createBiquadFilter(),h=t.createGain();m.type=`bandpass`,m.frequency.value=1500,m.Q.value=1.1,h.gain.value=0,a(1).connect(m).connect(h).connect(this.out),this.scrape={gain:h,filter:m}}wake(){this.ctx&&this.ctx.state!==`running`&&this.ctx.resume().catch(()=>{})}setVolume(e){this.volume=e,this.ctx&&this.out.gain.setTargetAtTime(e,this.ctx.currentTime,.05)}hush(e){this.ctx&&this.out.gain.setTargetAtTime(e?0:this.volume,this.ctx.currentTime,.08)}frame(e,t,n,r){let i=this.ctx;if(!i)return;let a=i.currentTime,o=Math.min(1,e/320),s=Math.min(1,Math.max(0,t-6)/38),c=.75+.25*Math.sin(a*.7)*Math.sin(a*.31+1);this.wind.gain.gain.setTargetAtTime((.018+o*.13)*c+s*s*.75,a,.12),this.wind.filter.frequency.setTargetAtTime(210+o*260*c+s*900,a,.12),this.wind.high.gain.setTargetAtTime(o*o*.022*c+s*s*.16,a,.12),this.wind.pan.pan.setTargetAtTime(Math.max(-.6,Math.min(.6,r)),a,.2),this.sea.gain.setTargetAtTime(Math.max(0,.13-e*.0022)*(.7+.3*Math.sin(a*.55)),a,.3),this.scrape.gain.gain.setTargetAtTime(n?.2:0,a,.05)}around(e,t,n,r,i,a){let o=this.ctx;if(!o||o.state!==`running`)return;let s=o.currentTime,c=Math.max(0,1-t/70),l=Math.min(1,Math.hypot(e,n)/34),u=Math.max(0,Math.sin(s*.75))**3+.6*Math.max(0,Math.sin(s*.47+2))**4;this.surf.gain.setTargetAtTime(.055*c*c*(.35+.65*l)*(.18+u),s,.25);let d=Math.max(0,1-Math.hypot(e-a.x,t,n-a.z)/13);this.fire.gain.setTargetAtTime(d*d*.24,s,.2),d>.1&&s>this.crackAt&&(this.crackAt=s+.05+Math.random()*.5,this.burst(s,.012+Math.random()*.02,`bandpass`,1500+Math.random()*2600,1.2,.09*d*(.3+Math.random())));let f=(t,i)=>{let a=Math.atan2(t-e,i-n)-r*2*Math.PI;return-Math.sin(a)*.8};if(i.splash>0&&s>this.splashAt){let r=Math.hypot(i.x-e,t+3,i.z-n),a=Math.min(.5,i.splash*.55/(1+(r/26)**2));a>.014&&(this.splashAt=s+.25+Math.random()*.4,this.from(f(i.x,i.z),()=>{this.burst(s,.42,`lowpass`,1500,.5,a,260),this.burst(s+.03,.3,`highpass`,2600,.5,a*.35,1500)}),Math.random()<.14&&this.from(f(i.x,i.z),()=>{for(let e=0,t=s+.25;e<5+Math.random()*5;e++,t+=.045+Math.random()*.04)this.tone(t,.05,3300+Math.random()*1500,a*.16,4600+Math.random()*1500)}))}if(i.breath>0&&s>this.breathAt){this.breathAt=s+1.2;let r=.5/(1+(Math.hypot(i.bx-e,t,i.bz-n)/40)**2);r>.01&&this.from(f(i.bx,i.bz),()=>this.burst(s,1.1,`bandpass`,900,.6,r,380))}s>this.birdAt&&(this.birdAt&&this.from(Math.random()*1.6-.8,()=>{let e=(.012+Math.random()*.02)*(.45+.55*c),t=950+Math.random()*350,n=2+Math.floor(Math.random()*5);for(let r=0;r<n;r++){let n=s+r*(.27-r*.012);this.tone(n,.2,t*1.35,e,t*.82,`triangle`),this.tone(n,.17,t*2.6,e*.4,t*1.7,`sawtooth`)}}),this.birdAt=s+2.5+Math.random()*7),s>this.bellAt&&(this.bellAt&&c>.02&&this.from(f(48,32),()=>{for(let[e,t]of[[612,1],[1290,.5],[1846,.28]])this.tone(s,2.2,e,.02*c*t,e*.998)}),this.bellAt=s+4+Math.random()*6),s>this.hornAt&&(this.hornAt&&this.from(Math.random()*1.4-.7,()=>{for(let[e,t]of[[98,.05],[147,.032],[196,.014]])this.hold(s,2.6,e,t)}),this.hornAt=s+45+Math.random()*70)}from(e,t){let n=this.ctx,r=this.out,i=n.createStereoPanner(),a=n.createGain();i.pan.value=Math.max(-1,Math.min(1,e)),a.connect(i).connect(r),this.out=a;try{t()}finally{this.out=r}setTimeout(()=>i.disconnect(),6e3)}hold(e,t,n,r){let i=this.ctx,a=i.createOscillator(),o=i.createBiquadFilter(),s=i.createGain();a.type=`sawtooth`,a.frequency.value=n,o.type=`lowpass`,o.frequency.value=420,s.gain.value=0,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+.35),s.gain.setValueAtTime(r,e+t-.7),s.gain.linearRampToValueAtTime(0,e+t),a.connect(o).connect(s).connect(this.out),a.start(e),a.stop(e+t+.1)}burst(e,t,n,r,i,a,o=r){let s=this.ctx,c=s.createBufferSource(),l=s.createBiquadFilter(),u=s.createGain();c.buffer=this.noise,l.type=n,l.frequency.setValueAtTime(r,e),l.frequency.exponentialRampToValueAtTime(Math.max(30,o),e+t),l.Q.value=i,u.gain.value=0,u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(a,e+.004),u.gain.exponentialRampToValueAtTime(1e-4,e+t),c.connect(l).connect(u).connect(this.out),c.start(e,Math.random()*2.5,t+.05)}tone(e,t,n,r,i=n,a=`sine`){let o=this.ctx,s=o.createOscillator(),c=o.createGain();s.type=a,s.frequency.setValueAtTime(n,e),s.frequency.exponentialRampToValueAtTime(Math.max(20,i),e+t),c.gain.value=0,c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(r,e+.004),c.gain.exponentialRampToValueAtTime(1e-4,e+t),s.connect(c).connect(this.out),s.start(e),s.stop(e+t+.05)}hit(e,t){let n=this.ctx;if(!n)return;let r=n.currentTime,i=Math.min(1.6,t),a=.92+Math.random()*.16;switch(e){case 1:this.burst(r,.07,`bandpass`,1900*a,2,.16*i);for(let[e,t]of[[214,.09],[523,.05],[877,.035],[1391,.018]])this.tone(r,.16+.3*i,e*a,t*i,e*a*.99);break;case 2:this.burst(r,.06,`lowpass`,1100*a,1,.26*i,300),this.tone(r,.09,168*a,.22*i,92);break;case 3:this.burst(r,.075,`bandpass`,720*a,.8,.34*i,260);break;case 4:this.burst(r,.11,`lowpass`,520*a,.6,.3*i,160);break;case 5:this.burst(r,.03,`highpass`,3600*a,1,.07*i);for(let[e,t]of[[1180,.06],[2140,.035],[3350,.014]])this.tone(r,.2,e*a,t*i);break;case 6:this.burst(r,.09,`lowpass`,380*a,1.4,.36*i,140),this.tone(r,.1,96*a,.16*i,62);break;case 7:this.burst(r,.045,`bandpass`,2300*a,1.4,.18*i),this.tone(r,.07,640*a,.08*i,540);break;default:this.burst(r,.1,`lowpass`,680*a,.6,.3*i,200),this.burst(r+.012,.05,`highpass`,2600,.6,.03*i)}}foot(e,t){this.hit(e,.24+.24*t)}jump(e){this.ctx&&(this.hit(e,.3),this.burst(this.ctx.currentTime,.13,`bandpass`,700,.8,.07,1300))}land(e,t){if(!this.ctx)return;let n=Math.min(1.6,t/11);this.hit(e,.35+n),t>9&&this.tone(this.ctx.currentTime,.22,88,.28*n,38),t>19&&(this.burst(this.ctx.currentTime,.5,`lowpass`,260,.7,.6,60),this.breath(.3,.16))}grab(e,t){let n=this.ctx;if(!n)return;let r=n.currentTime;this.hit(e,.5),this.burst(r,.05,`lowpass`,900,.8,.3,320),t>0&&(this.burst(r+.02,.17+.16*t,`bandpass`,2600,2.4,.13*t,1200),this.breath(.13,.13*t),this.tone(r+.05,.1,62,.3*t,44),this.tone(r+.27,.12,58,.24*t,40))}slip(){this.ctx&&(this.burst(this.ctx.currentTime,.34,`bandpass`,2100,2,.2,700),this.breath(.05,.14))}mantle(e){this.ctx&&(this.burst(this.ctx.currentTime+.08,.2,`bandpass`,760,.7,.09,420),this.breath(.05,.04),this.hit(e,.18))}chain(e){let t=this.ctx;if(!t)return;let n=t.currentTime,r=Math.min(1,e),i=r>.45?5:2;for(let e=0;e<i;e++){let t=n+e*(.024+Math.random()*.03),a=1500+Math.random()*1900,o=.055*r*(1-e/(i+1));this.tone(t,.05+.05*Math.random(),a,o,a*.985,`triangle`),this.tone(t,.04,a*2.31,o*.5),this.burst(t,.03,`bandpass`,4200,2.5,o*.9)}r>.45&&(this.tone(n,.16,210,.16*r,150),this.burst(n,.09,`lowpass`,900,.8,.2*r,300))}lava(e){let t=this.ctx;if(!t||t.state!==`running`)return;let n=t.currentTime,r=Math.max(0,1-Math.max(0,e)/46);if(this.fire.gain.setTargetAtTime(.03+r*r*.34,n,.3),this.sea.gain.setTargetAtTime(.02,n,.3),this.surf.gain.setTargetAtTime(0,n,.3),r>.05&&n>this.crackAt){this.crackAt=n+.12+Math.random()*.9*(1.3-r);let e=60+Math.random()*90;this.from(Math.random()*1.6-.8,()=>{this.tone(n,.16+Math.random()*.14,e,.16*r,e*1.9),this.burst(n+.1,.08,`lowpass`,700,1,.1*r,240)})}}burn(){let e=this.ctx;if(!e)return;let t=e.currentTime;this.burst(t,1.3,`highpass`,2600,.5,.3,5200),this.burst(t,.7,`lowpass`,900,.6,.6,120),this.tone(t,.5,80,.4,28)}beep(e){let t=this.ctx;t&&this.tone(t.currentTime,e?.5:.16,e?784:523,.12,e?784:523,`triangle`)}splash(){let e=this.ctx;if(!e)return;let t=e.currentTime;this.burst(t,.9,`lowpass`,1800,.5,.8,160),this.burst(t+.05,1.1,`highpass`,2400,.5,.16,900),this.tone(t,.4,90,.4,30)}breath(e,t){t>.005&&this.burst(this.ctx.currentTime+e,.26,`bandpass`,1250,1.5,t,640)}},e8=async e=>new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer(),t8=class{base;defs;groups=new Map;onDrop=()=>{};constructor(e,t){this.base=e,this.defs=t}parts(e,t,n){let r=this.defs[e].group,i=this.groups.get(r);return i?(i.used=n,i.state===`ready`?i.parts.get(`${e}:${t}`):null):(this.load(r),null)}async load(e){if(this.groups.has(e))return;let t={state:`loading`,parts:new Map,used:1/0};this.groups.set(e,t);try{let n=await fetch(`${this.base}models/${e}.bin`);if(!n.ok)throw Error(`${e}: ${n.status}`);let r=await e8(n);for(let[n,i]of Object.entries(this.defs))i.group===e&&i.lods.forEach((e,a)=>t.parts.set(`${n}:${a}`,n8(r,i,a)));t.state=`ready`,t.used=performance.now()}catch(t){console.warn(`model group failed to load`,t),setTimeout(()=>this.groups.delete(e),1500)}}sweep(e,t){for(let[n,r]of this.groups)if(r.state===`ready`&&!t.has(n)&&e-r.used>3e4){for(let[e,t]of r.parts){this.onDrop(e.split(`:`)[0]);for(let e of t)e?.dispose()}this.groups.delete(n)}}get loaded(){return[...this.groups].filter(([,e])=>e.state===`ready`).map(([e])=>e)}};function n8(e,t,n){let r=t.lods[n],i=r.n,a=new DataView(e,r.v,i*24),o=new Float32Array(i*3),s=new Int8Array(i*4),c=new Int16Array(i*2),l=new Uint8Array(e.slice(r.v,r.v+i*24)),u=new Uint8Array(i*4),d=new Uint8Array(i*4),f=[0,1,2].map(e=>Math.max(1e-6,t.max[e]-t.min[e])/65535);for(let e=0;e<i;e++){let n=e*24;for(let r=0;r<3;r++)o[e*3+r]=t.min[r]+a.getUint16(n+r*2,!0)*f[r],s[e*4+r]=a.getInt8(n+8+r);c[e*2]=a.getInt16(n+12,!0),c[e*2+1]=a.getInt16(n+14,!0);for(let t=0;t<4;t++)u[e*4+t]=l[n+16+t],d[e*4+t]=l[n+20+t]}let p={position:new Sa(o,3),normal:new Sa(s,4,!0),uv:new Sa(c,2),aCol:new Sa(u,4,!0),aBase:new Sa(d,4,!0)};r.j!==void 0&&(p.skinIndex=new Sa(new Uint8Array(e.slice(r.j,r.j+i*4)),4),p.skinWeight=new Sa(new Uint8Array(e.slice(r.w,r.w+i*4)),4,!0));let m=new q(...t.min).add(new q(...t.max)).multiplyScalar(.5),h=new q(...t.max).distanceTo(m),g=r.i;return r.k.map(t=>{let n=new Uint16Array(e.slice(g,g+t*2));if(g+=t*2,!t)return null;let r=new uo;for(let[e,t]of Object.entries(p))r.setAttribute(e,t);return r.setIndex(new Sa(n,1)),r.boundingSphere=new no(m.clone(),h),r})}var r8=2,i8=2,a8=class{base;world;ring;renderer;size;count;busy=new Set;light=new Map;shown=new Map;constructor(e,t,n,r,i,a){this.base=e,this.world=t,this.ring=n,this.renderer=r,this.size=i,this.count=a}chunkAt(e){return Math.min(this.count-1,Math.max(0,Math.floor(e/this.size)))}window(e){let t=Math.min(Math.max(this.chunkAt(e),i8),Math.max(i8,this.count-1-i8));return[Math.max(0,t-i8),Math.min(this.count-1,t+i8)]}ready(e){let t=this.chunkAt(e),n=e/this.size-t;return this.world.has(t)&&(t===0||n>.35||this.world.has(t-1))&&(t>=this.count-1||n<.65||this.world.has(t+1))}update(e,t){let[n,r]=this.window(e);for(let e=n;e<=r;e++)this.want(e);for(let e=0;e<Math.min(r8,this.count);e++)this.want(e);if(t<-14)for(let e=n-1;e>=Math.max(0,n-2);e--)this.want(e);let i=t<-14?n-2:n;for(let e of this.world.loaded)e>=r8&&(e<i-1||e>r+1)&&(this.world.remove(e),this.light.delete(e));let a=1/0,o=-1/0;for(let e=n;e<=r;e++){let t=this.light.get(e),n=e%5;t&&this.shown.get(n)!==e&&(this.ring.write(this.renderer,t,e,this.size),this.shown.set(n,e)),this.shown.get(n)===e&&(a=Math.min(a,e*this.size),o=Math.max(o,(e+1)*this.size))}this.ring.y.set(a===0?-3:a,o)}want(e){this.busy.has(e)||this.world.has(e)&&this.light.has(e)||(this.busy.add(e),this.fetch(e).catch(e=>console.warn(`a slice of the tower failed to load`,e)).finally(()=>setTimeout(()=>this.busy.delete(e),this.world.has(e)?0:600)))}async fetch(e){let[t,n]=await Promise.all([fetch(`${this.base}tower/chunk_${e}.json`),fetch(`${this.base}tower/light_${e}.bin`)]);if(!t.ok||!n.ok)throw Error(`slice ${e}: ${t.status} ${n.status}`);let r=await t.json(),i=new Uint8Array(await e8(n));this.light.set(e,i),this.world.has(e)||this.world.add(r)}async ensure(e){let[t,n]=this.window(e),r=new Set([...Array.from({length:n-t+1},(e,n)=>t+n),0,1].filter(e=>e<this.count));await Promise.all([...r].filter(e=>!this.world.has(e)).map(e=>this.fetch(e))),this.update(e,0)}get loaded(){return this.world.loaded.length}},o8=.0085,s8=.03,c8=class{strength=matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:.5;copy=null;size=new dn;before=new Y;now=new Y;was=new q;first=!0;scene=new gi;cam=new rd(-1,1,1,-1,0,1);mid=new q;mat=new fl({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{uMap:{value:null},uBefore:{value:this.before},uBack:{value:new Y},uEye:{value:new q},uGround:{value:0},uOpen:{value:0},uMan:{value:new nr},uAspect:{value:1}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform sampler2D uMap; uniform mat4 uBefore, uBack; uniform vec3 uEye; uniform float uGround, uOpen, uAspect; uniform vec4 uMan; varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0; vec4 q = uBack * vec4(p, 1.0, 1.0); vec3 ray = normalize(q.xyz / q.w - uEye);
  // How far away things are is only guessed: the floor the climber runs on, or a dozen metres.
  float d = 13.0; if (ray.y < -0.02) d = min(d, max(1.5, (uGround - uEye.y) / ray.y));
  vec4 o = uBefore * vec4(uEye + ray * d, 1.0); vec2 v = o.w > 0.1 ? (vUv - (o.xy / o.w * 0.5 + 0.5)) * uOpen : vec2(0.0);
  vec2 m = (vUv - uMan.xy) / uMan.zw; v *= smoothstep(0.75, 1.7, length(m));
  float l = length(v * vec2(uAspect, 1.0)); if (l > ${s8}) v *= ${s8} / l;
  if (l < 0.0007) { gl_FragColor = vec4(textureLod(uMap, vUv, 0.0).rgb, 1.0); return; }
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5; vec3 c = vec3(0.0); float w = 0.0;
  for (int i = 0; i < 9; i++) { vec2 a = vUv + v * ((float(i) + j) / 8.0 - 0.5); vec2 g = abs((a - uMan.xy) / uMan.zw); float k = 0.12 + 0.88 * smoothstep(0.7, 1.2, length(g)); c += textureLod(uMap, a, 0.0).rgb * k; w += k; }
  gl_FragColor = vec4(c / w, 1.0);
}`});constructor(){let e=new cs(new tl(2,2),this.mat);e.frustumCulled=!1,this.scene.add(e)}draw(e,t,n,r,i,a,o){this.now.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);let c=t.position,l=c.distanceTo(this.was),u=this.mat.uniforms;this.mid.set(0,0,-13).applyMatrix4(t.matrixWorld).applyMatrix4(this.before);let d=Math.hypot(this.mid.x,this.mid.y),f=!this.first&&o&&this.strength>.01&&l<2&&n>.001&&(l/n>1.6||d>.004);if(f){e.getDrawingBufferSize(this.size),this.copy&&this.copy.image.width===this.size.x&&this.copy.image.height===this.size.y||(this.copy?.dispose(),this.copy=new xc(this.size.x,this.size.y),this.copy.minFilter=this.copy.magFilter=s),e.copyFramebufferToTexture(this.copy),u.uMap.value=this.copy,u.uBack.value.copy(this.now).invert(),u.uEye.value.copy(c),u.uGround.value=i,u.uAspect.value=t.aspect,u.uOpen.value=Math.min(1.2,o8*2*this.strength/n),this.mid.set(r,i+.92,a).applyMatrix4(t.matrixWorldInverse);let o=Math.max(.6,-this.mid.z),l=1/Math.tan(t.fov*Math.PI/360)/o;this.mid.applyMatrix4(t.projectionMatrix),u.uMan.value.set(this.mid.x*.5+.5,this.mid.y*.5+.5,.52*l*.5/t.aspect,1.02*l*.5);let d=e.autoClear,f=e.shadowMap.autoUpdate;e.autoClear=!1,e.shadowMap.autoUpdate=!1,e.render(this.scene,this.cam),e.autoClear=d,e.shadowMap.autoUpdate=f}return this.before.copy(this.now),this.was.copy(c),this.first=!1,f}},l8=160,u8=class{mesh;pos=new Float32Array(480);vel=new Float32Array(480);life=new Float32Array(320);next=0;constructor(){let e=new uo;e.setAttribute(`position`,new Sa(this.pos,3).setUsage(ft)),e.setAttribute(`aLife`,new Sa(this.life,2).setUsage(ft)),this.mesh=new yc(e,new fl({transparent:!0,depthWrite:!1,uniforms:{uSize:{value:800}},vertexShader:`attribute vec2 aLife; uniform float uSize; varying float vA; varying vec3 vW; void main() { vW = position; vec4 p = viewMatrix * vec4(position, 1.0); vA = aLife.x; gl_Position = projectionMatrix * p; gl_PointSize = aLife.x <= 0.0 ? 0.0 : aLife.y * (1.6 - aLife.x) * uSize / max(0.2, -p.z); }`,fragmentShader:`varying float vA; varying vec3 vW; ${s3} void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.1, d) * vA * 0.4; if (a < 0.01) discard; gl_FragColor = vec4(haze(vec3(0.72, 0.64, 0.54), vW), a);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7}puff(e,t,n,r,i,a,o=.4){for(let s=0;s<r;s++){let r=this.next=(this.next+1)%l8,s=Math.random()*6.283,c=i*(.4+Math.random()*.8);this.pos.set([e+Math.cos(s)*.15,t+.04,n+Math.sin(s)*.15],r*3),this.vel.set([Math.cos(s)*c,o*(.3+Math.random()),Math.sin(s)*c],r*3),this.life.set([.7+Math.random()*.3,a*(.6+Math.random()*.8)],r*2)}}update(e,t){let n=Math.exp(-3.2*e),r=!1;for(let t=0;t<l8;t++)if(!(this.life[t*2]<=0)){r=!0,this.life[t*2]-=e*1.5;for(let r=0;r<3;r++)this.vel[t*3+r]*=n,this.pos[t*3+r]+=this.vel[t*3+r]*e}this.mesh.visible=r,this.mesh.material.uniforms.uSize.value=t,r&&(this.mesh.geometry.getAttribute(`position`).needsUpdate=!0,this.mesh.geometry.getAttribute(`aLife`).needsUpdate=!0)}},d8=24,f8=.87,p8=e=>[2048,Math.ceil(e*d8/32)*64],m8=`
vec2 frameUv(float model, float yaw, float pitch, vec2 c, vec2 grid) {
  float i = model * ${d8.toFixed(1)} + pitch * ${8 .toFixed(1)} + yaw;
  return (vec2(mod(i, ${32 .toFixed(1)}), floor(i / ${32 .toFixed(1)})) + c * 0.96 + 0.02) / grid;
}
void frameAxes(float yaw, float pitch, out vec3 right, out vec3 up, out vec3 dir) {
  float a = yaw * ${(2*Math.PI/8).toFixed(6)}, e = (pitch - 1.0) * ${f8.toFixed(3)};
  dir = vec3(sin(a) * cos(e), sin(e), cos(a) * cos(e)); right = vec3(cos(a), 0.0, -sin(a)); up = cross(dir, right);
}`;async function h8(e){let t=new gu,[n,r]=await Promise.all([t.loadAsync(`${e}textures/impostor_colour.webp`),t.loadAsync(`${e}textures/impostor_shape.webp`)]);n.colorSpace=st;for(let e of[n,r])e.flipY=!1,e.generateMipmaps=!0,e.minFilter=l,e.needsUpdate=!0;return{colour:n,shape:r}}var g8=class{data;max;mesh;geo=new od;a;b;c;d;count=0;constructor(e,t,n){this.data=e,this.max=n;let r=new tl(2,2);this.geo.index=r.index,this.geo.setAttribute(`position`,r.getAttribute(`position`));let i=e=>{let t=new Es(new Float32Array(n*e),e);return t.setUsage(ft),t};this.geo.setAttribute(`iPlace`,this.a=i(4)),this.geo.setAttribute(`iKind`,this.b=i(4)),this.geo.setAttribute(`iTint`,this.c=i(3)),this.geo.setAttribute(`iLight`,this.d=i(4));let a=p8(e.tower.models.length),o=new fl({uniforms:{uColour:{value:t.colour},uShape:{value:t.shape},uGrid:{value:new dn(a[0]/64,a[1]/64)}},vertexShader:`
        attribute vec4 iPlace, iKind, iLight; attribute vec3 iTint; uniform vec2 uGrid;
        varying vec2 vUvA; varying vec3 vTint, vWorld, vR, vU, vD; varying vec4 vLight;
        ${m8}
        vec3 turn(vec3 v) { return vec3(iKind.y * v.x + iKind.z * v.z, v.y, -iKind.z * v.x + iKind.y * v.z); }
        void main() {
          vec3 to = normalize(cameraPosition - iPlace.xyz), l = vec3(iKind.y * to.x - iKind.z * to.z, to.y, iKind.z * to.x + iKind.y * to.z);
          float yaw = mod(floor(atan(l.x, l.z) / ${(2*Math.PI/8).toFixed(6)} + 0.5), ${8 .toFixed(1)}), pitch = clamp(floor(asin(clamp(l.y, -1.0, 1.0)) / ${f8.toFixed(3)} + 0.5), -1.0, 1.0) + 1.0;
          vec3 r, u, d; frameAxes(yaw, pitch, r, u, d); vR = turn(r); vU = turn(u); vD = turn(d);
          vWorld = iPlace.xyz + (vR * position.x + vU * position.y) * iPlace.w;
          vUvA = frameUv(iKind.x, yaw, pitch, position.xy * 0.5 + 0.5, uGrid); vTint = iTint; vLight = iLight;
          gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
        }`,fragmentShader:`
        uniform sampler2D uColour, uShape; varying vec2 vUvA; varying vec3 vTint, vWorld, vR, vU, vD; varying vec4 vLight;
        ${s3}
        void main() {
          vec4 sh = texture2D(uShape, vUvA); if (sh.b < 0.22) discard;
          vec3 al = texture2D(uColour, vUvA).rgb * mix(vec3(1.0), vTint, clamp((sh.b - 0.45) / 0.55, 0.0, 1.0));
          vec2 n = sh.rg * 2.0 - 1.0; vec3 N = normalize(vR * n.x + vU * n.y + vD * sqrt(max(0.05, 1.0 - dot(n, n))));
          vec3 c = al * (SUN_COLOR * ${(o3/Math.PI).toFixed(4)} * max(dot(N, SUN), 0.0) * vLight.a + vLight.rgb * 2.0 * mix(0.74, 1.2, N.y * 0.5 + 0.5));
          gl_FragColor = vec4(haze(c, vWorld), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new cs(this.geo,o),this.mesh.frustumCulled=!1}begin(){this.count=0}add(e,t,n,r,i,a,o,s,c,l){let u=this.count++;this.a.setXYZW(u,t,n,r,i),this.b.setXYZW(u,e,a,o,0),this.c.setXYZ(u,s.r,s.g,s.b),this.d.setXYZW(u,c[l]/255,c[l+1]/255,c[l+2]/255,c[l+3]/255)}end(){this.geo.instanceCount=this.count,this.mesh.visible=this.count>0;for(let e of[this.a,this.b,this.c,this.d])e.clearUpdateRanges(),e.addUpdateRange(0,this.count*e.itemSize),e.needsUpdate=!0}},_8=class{clusters;group=new si;boxes=[];gl=null;turn=0;enabled=!0;constructor(e){this.clusters=e;let t=new Ec(1,1,1),n=new Co({colorWrite:!1,depthWrite:!1,transparent:!0,side:2});e.forEach(e=>{let r=new cs(t,n),i={mesh:r,query:null,asked:!1,misses:0};e.box.getCenter(r.position),e.box.getSize(r.scale).addScalar(.7),r.updateMatrix(),r.matrixAutoUpdate=!1,r.renderOrder=2,r.visible=!1,r.frustumCulled=!1,r.onBeforeRender=e=>{let t=this.gl=e.getContext();i.query??=t.createQuery(),t.beginQuery(t.ANY_SAMPLES_PASSED_CONSERVATIVE,i.query)},r.onAfterRender=()=>{this.gl.endQuery(this.gl.ANY_SAMPLES_PASSED_CONSERVATIVE),i.asked=!0},this.boxes.push(i),this.group.add(r)})}read(e){let t=this.gl;this.boxes.forEach((n,r)=>{let i=this.clusters[r];t&&n.asked&&t.getQueryParameter(n.query,t.QUERY_RESULT_AVAILABLE)&&(n.asked=!1,n.misses=t.getQueryParameter(n.query,t.QUERY_RESULT)?0:n.misses+1),(i.box.distanceToPoint(e)<1.5||!i.inView||!this.enabled)&&(n.misses=0),i.seen=n.misses<2})}ask(e,t,n){this.turn=(this.turn+1)%3,this.boxes.forEach((r,i)=>{let a=e[i];r.mesh.visible=this.enabled&&!r.asked&&a.inView&&a.ball.distanceToPoint(t)<n&&a.box.distanceToPoint(t)>=1.5&&(!a.seen||i%3===this.turn)})}},v8=1.12,y8=8,b8=class{scene;parts;mats;shadow;meshes=[];count=0;size=0;matrix;color;seed;constructor(e,t,n,r){this.scene=e,this.parts=t,this.mats=n,this.shadow=r,this.grow(8)}grow(e){let t=this.size?[this.matrix.array,this.color.array,this.seed.array]:null;this.matrix=new Es(new Float32Array(e*16),16),this.color=new Es(new Float32Array(e*3),3),this.seed=new Es(new Float32Array(e),1),t&&(this.matrix.array.set(t[0]),this.color.array.set(t[1]),this.seed.array.set(t[2])),this.matrix.setUsage(ft),this.color.setUsage(ft),this.seed.setUsage(ft),this.dispose(),this.size=e,this.parts.forEach((e,t)=>{if(!e)return;e.setAttribute(`aSeed`,this.seed);let n=new sc(e,this.mats[t],0);n.instanceMatrix=this.matrix,n.instanceColor=this.color,n.frustumCulled=!1,n.matrixAutoUpdate=!1,n.castShadow=t===0&&this.shadow,n.receiveShadow=!0,n.renderOrder=t===1?5:+(t===2),this.scene.add(n),this.meshes.push(n)})}add(e,t,n=0){this.count===this.size&&this.grow(this.size*2),e.toArray(this.matrix.array,this.count*16),t.toArray(this.color.array,this.count*3),this.seed.array[this.count]=n,this.count++}flush(){for(let e of this.meshes)e.count=this.count,e.visible=this.count>0;if(this.count)for(let e of[this.matrix,this.color,this.seed])e.clearUpdateRanges(),e.addUpdateRange(0,this.count*e.itemSize),e.needsUpdate=!0}dispose(){for(let e of this.meshes)this.scene.remove(e);this.meshes=[]}},x8=class{data;lib;pictures;ring;group=new si;things=[];clusters=[];occlusion;mats;batches=new Map;frustum=new dc;pv=new Y;detail={near:15,mid:36,far:66};stats={full:0,mid:0,far:0,pictures:0,hidden:0};constructor(e,t,n,r,i){this.data=e,this.lib=t,this.pictures=n,this.ring=i,this.mats=[v3(r,`solid`),v3(r,`glass`),v3(r,`decal`)];let a=e.tower.tints.map(e=>new mi(e)),o=new Map,s=new gr(0,0,0,`YXZ`),c=new fn,l=(t,n,r,i,l,u,d)=>{let f=e.models[e.tower.models[t]],p=2*Math.PI,m=new Y().compose(new q(...n),c.setFromEuler(s.set(r[1]*p,r[0]*p,r[2]*p)),new q(i,i,i)),h=new q(...f.min).add(new q(...f.max)).multiplyScalar(.5),g=new q(...f.max).distanceTo(h)*i;h.applyMatrix4(m);let _=-1;if(u<0){let e=`${Math.floor(h.x/y8)},${Math.floor(h.y/y8)},${Math.floor(h.z/y8)}`;(_=o.get(e)??-1)<0&&(o.set(e,_=this.clusters.length),this.clusters.push({box:new ia,ball:new no,things:[],seen:!0,inView:!0})),this.clusters[_].box.union(new ia(new q(...f.min),new q(...f.max)).applyMatrix4(m)),this.clusters[_].things.push(this.things.length)}this.things.push({a:t,m,x:h.x,y:h.y,z:h.z,r:g,tint:a[l]??a[0],cluster:_,level:3,cos:Math.cos(r[0]*p),sin:Math.sin(r[0]*p),mover:u,local:u<0?null:m.clone(),at:d,seed:u<0?0:.02+.96*(this.things.length*.381966%1)})};e.tower.far.forEach((e,t)=>l(e[0],e.slice(1,4),e.slice(4,7),e[7],e[8],-1,t*4)),e.tower.movers.forEach((e,t)=>e.items.forEach(e=>l(e.a,e.p,e.r,e.s,e.t,t,-1)));for(let e of this.clusters)e.box.getBoundingSphere(e.ball);this.occlusion=new _8(this.clusters),this.group.add(n.mesh,this.occlusion.group),t.onDrop=e=>{for(let t=0;t<3;t++)this.batches.get(`${e}:${t}`)?.dispose(),this.batches.delete(`${e}:${t}`)}}open=[110,120,130,255];update(e,t,n,r){this.frustum.setFromProjectionMatrix(this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let{near:i,mid:a,far:o}=this.detail,s=[i,a,o],c=e.position,l=new Y;this.occlusion.read(c);for(let e of this.clusters)e.inView=this.frustum.intersectsSphere(e.ball);for(let e of this.batches.values())e.count=0;this.pictures.begin();let u=this.stats={full:0,mid:0,far:0,pictures:0,hidden:0},d=this.data.tower.movers.map(e=>g1(e.def,n));for(let e of this.things){if(e.mover>=0){let t=d[e.mover],n=t.m;l.set(n[0],n[3],n[6],t.x,n[1],n[4],n[7],t.y,n[2],n[5],n[8],t.z,0,0,0,1),e.m.multiplyMatrices(l,e.local);let r=this.data.models[this.data.tower.models[e.a]],i=new q((r.min[0]+r.max[0])/2,(r.min[1]+r.max[1])/2,(r.min[2]+r.max[2])/2).applyMatrix4(e.m);e.x=i.x,e.y=i.y,e.z=i.z}let n=e.x-c.x,i=e.y-c.y,a=e.z-c.z,o=Math.max(0,Math.sqrt(n*n+i*i+a*a)-e.r*.8),f=e.level;for(;f<3&&o>s[f]*v8;)f++;for(;f>0&&o<s[f-1];)f--;e.level=f;let p=e.cluster>=0?this.clusters[e.cluster]:null,m=Math.abs(e.x-t.x)<24&&Math.abs(e.y-t.y)<26&&Math.abs(e.z-t.z)<24;if(p&&f<3&&!m&&(!p.inView||!p.seen))p.inView&&u.hidden++;else if(!(p&&f<3&&m&&!p.seen&&o>14&&(u.hidden++,o>20))){if(f<3){let t=this.data.tower.models[e.a],n=`${t}:${f}`,i=this.batches.get(n);if(!i){let e=this.lib.parts(t,f,r);e&&this.batches.set(n,i=new b8(this.group,e,this.mats,t!==`flowers`))}if(i){this.lib.parts(t,f,r),i.add(e.m,e.tint,e.seed),f===0?u.full++:f===1?u.mid++:u.far++;continue}}(!p||p.inView)&&(u.pictures++,this.pictures.add(e.a,e.x,e.y,e.z,e.r,e.cos,e.sin,e.tint,e.at>=0?this.data.tower.light:this.open,Math.max(0,e.at)))}}for(let e of this.batches.values())e.flush();this.pictures.end(),this.occlusion.ask(this.clusters,c,o)}};async function S8(e){let t=async t=>{let n=await fetch(e+t);if(!n.ok)throw Error(`${t}: ${n.status}`);return n.json()},[n,r]=await Promise.all([t(`tower/tower.json`),t(`models/models.json`)]);return{tower:n,models:r,colliders:n.models.map(e=>r[e].colliders)}}var C8=`
float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return vn(p) * 0.5 + vn(p * 2.03 + 7.1) * 0.25 + vn(p * 4.1 + 3.7) * 0.125 + vn(p * 8.3) * 0.0625; }`,w8=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function T8(e){let t=new gi,n=new cs(new nl(10,32,16),new fl({side:1,vertexShader:`varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vD; ${s3} void main() { vec3 d = normalize(vD); vec3 c = skyColor(d); if (d.y < 0.0) c = mix(c, vec3(0.3, 0.36, 0.38), smoothstep(0.0, -0.25, d.y)); c += vec3(1.0, 0.8, 0.55) * pow(max(dot(d, SUN), 0.0), 220.0) * 6.0; gl_FragColor = vec4(c, 1.0); }`}));t.add(n);let r=new gf(e),i=r.fromScene(t,.02).texture;return r.dispose(),n.geometry.dispose(),i}var E8=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296;function ex(e){let t=[0,3,6,9,12,15,17,19,21,23,25,27,29,31,32.6,33.6,34.2,34.9,35.4,36.5,38.5],n=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-.03,-.3,-1.2,-2.3,-3.6,-5.5],r=[],i=[],a=[],o=[],s=[],c=E8(5),l=Array.from({length:96},()=>c()),u=(e,t)=>{let n=e/(2*Math.PI)*96*t,r=Math.floor(n),i=n-r;return l[(r%96+96)%96]*(1-i)+l[((r+1)%96+96)%96]*i},d=(e,s,l)=>{let d=s/96*2*Math.PI,f=e>13,p=t[e]+(f?(u(d,.5)-.5)*2.6*Math.min(1,(e-13)/3)+(u(d,1)-.5)*.9:0),m=Math.sin(d)*p,h=Math.cos(d)*p,g=n[e]+(e>15?(c()-.5)*.35:0);r.push(m,g,h),i.push(m/2*4096,h/2*4096+(f?g*2048:0));let _=u(+d+t[e]*.3,.4)*.5+u(d*2-t[e]*.21,.7)*.5,v=Math.min(1,Math.max(0,(t[e]-15)/8+(_-.5)*1.5)),y=l===5?f?[.62,.58,.52]:[.86,.84,.8]:l===14?[.92-v*.2,.86-v*.04,.74-v*.22]:[.78+_*.3,.9+_*.1,.62];return a.push(255,0,Math.round((f?.35:.12+.35*_)*255),l*8),o.push(Math.min(255,y[0]*255),Math.min(255,y[1]*255),Math.min(255,y[2]*255),0),r.length/3-1};for(let e=0;e<t.length-1;e++)for(let n=0;n<96;n++){let r=(n+.5)/96*2*Math.PI,i=(t[e]+t[e+1])/2,a=u(+r+i*.3,.4)*.6+u(r*3+i*.17,.5)*.4,o=e>14?5:i<13.5+a*4?i<9+a*5?5:14:a+(i-20)*.05>.42?15:14,c=[d(e,n,o),d(e+1,n,o),d(e+1,n+1,o),d(e,n+1,o)];e?s.push(c[0],c[1],c[2],c[0],c[2],c[3]):s.push(c[0],c[1],c[2])}let f=new Map;for(let e=0;e<r.length;e+=3){let t=`${Math.round(r[e]*50)},${Math.round(r[e+2]*50)}`,n=f.get(t);n===void 0?f.set(t,r[e+1]):r[e+1]=n}let p=new uo;p.setAttribute(`position`,new Ta(r,3)),p.setAttribute(`uv`,new Ta(i,2)),p.setAttribute(`aCol`,new Sa(new Uint8Array(a),4,!0)),p.setAttribute(`aBase`,new Sa(new Uint8Array(o),4,!0)),p.setIndex(s),p.computeVertexNormals();let m=new cs(p,v3(e,`ground`));return m.receiveShadow=!0,m}function tx(e,t){let n=E8(23),r=new od,i=new tl(2,2),a=[],o=[];r.index=i.index,r.setAttribute(`position`,i.getAttribute(`position`));let s=Array.from({length:64},()=>{let e=n()*6.283,r=60+n()**1.5*260,i=[.22,.42,.63,.86][Math.floor(n()*4)]*t+(n()-.5)*26,a=16+n()*34;return[Math.sin(e)*r,i,Math.cos(e)*r,a,n()*40,.34+n()*.22]});for(let e of s)a.push(e[0],e[1],e[2],e[3]),o.push(e[4],e[5]);r.setAttribute(`iPlace`,new Es(new Float32Array(a),4)),r.setAttribute(`iShape`,new Es(new Float32Array(o),2)),r.instanceCount=64;let c=new cs(r,new fl({transparent:!0,depthWrite:!1,uniforms:{uTime:e.uTime},vertexShader:`attribute vec4 iPlace; attribute vec2 iShape; uniform float uTime; varying vec2 vP; varying vec3 vW; varying float vS, vA;
      void main() {
        float a = uTime * 0.0016 * (1.0 + 0.4 * sin(iShape.x)); mat2 t = mat2(cos(a), -sin(a), sin(a), cos(a)); vec3 c = vec3(t * iPlace.xz, iPlace.y).xzy;
        vec3 to = cameraPosition - c; float d = length(to); to /= d; vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), to) + vec3(1e-4, 0.0, 0.0)), u = cross(to, r);
        vW = c + (r * position.x * 1.7 + u * position.y) * iPlace.w; vP = position.xy; vS = iShape.x; vA = iShape.y * smoothstep(12.0, 60.0, d);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,fragmentShader:`varying vec2 vP; varying vec3 vW; varying float vS, vA; ${s3}${C8}
      void main() {
        float n = fbm(vP * vec2(2.1, 1.7) + vS), body = 1.0 - length(vP * vec2(1.0, vP.y < 0.0 ? 1.55 : 1.05)), a = smoothstep(0.02, 0.5, body + (n - 0.5) * 0.95) * smoothstep(1.0, 0.72, max(abs(vP.x), abs(vP.y))) * vA; if (a < 0.004) discard;
        float lit = clamp(0.62 + vP.y * 0.4 + (n - 0.45) * 0.9, 0.0, 1.2); vec3 c = mix(vec3(0.62, 0.69, 0.79), vec3(1.05, 0.98, 0.89), lit);
        gl_FragColor = vec4(haze(c, vW), a); ${w8}
      }`}));return c.frustumCulled=!1,c.renderOrder=8,c}var nx=e=>document.getElementById(e),rx={keys:[[`W A S D`,`move`],[`Mouse`,`look`],[`Shift`,`hold to sprint`],[`Space`,`jump, pull up`],[`C`,`slide, let go`],[`Q  E`,`walk, jog`],[`R`,`start again`]],touch:[[`Left thumb`,`move, far out to sprint`],[`Right thumb`,`look, also from a button`],[`Sprint`,`tap to keep sprinting`],[`Jump`,`jump, pull up`],[`Slide`,`slide, let go`],[`↺`,`hold to start again`]],pad:[[`Left stick`,`move`],[`RB`,`hold to sprint`],[`Right stick`,`look`],[`A`,`jump, pull up`],[`B`,`slide, let go`],[`Y`,`start again`]]},ix=class{controls;top;go=nx(`go`);modes=[nx(`m-chain`),nx(`m-lava`)];now=nx(`now`);height=nx(`height`);best=nx(`best`);hint=nx(`hint`);card=nx(`card`);text=nx(`state`);gauge=nx(`gauge`);shown=``;hintAt=0;onPlay=()=>{};constructor(e,t,n){this.controls=e,this.top=t,this.go.addEventListener(`click`,()=>this.onPlay()),nx(`speed`).addEventListener(`input`,e=>n.speed(+e.target.value)),nx(`volume`).addEventListener(`input`,e=>n.volume(+e.target.value)),nx(`blur`).addEventListener(`input`,e=>n.blur(+e.target.value)),location.pathname.includes(`/play/`)&&(nx(`home`).hidden=!1),e.onDevice=()=>this.device(),e.onSay=e=>this.say(e),e.touch.onArranged=()=>this.device(),nx(`f-move`).addEventListener(`click`,()=>e.touch.arrange(!0)),this.bindFull(),this.bindKeyboard(),this.device()}device(){let e=this.controls,t=e.device===`touch`,n=t&&e.touch.left?{"Left thumb":`Right thumb`,"Right thumb":`Left thumb`}:{};nx(`keys`).innerHTML=rx[e.device].map(([e,t])=>`<dt>${n[e]??e}</dt><dd>${t}</dd>`).join(``),document.body.classList.toggle(`touch`,t),nx(`touch`).hidden=!t||!this.card.hidden&&!e.touch.arranging}bindFull(){let e=nx(`f-full`),t=document,n=document.documentElement,r=()=>!!(t.fullscreenElement??t.webkitFullscreenElement);e.hidden=!(t.fullscreenEnabled||t.webkitFullscreenEnabled),e.addEventListener(`click`,()=>{r()?t.exitFullscreen?t.exitFullscreen().catch(()=>{}):t.webkitExitFullscreen?.():n.requestFullscreen?n.requestFullscreen({navigationUI:`hide`}).catch(()=>{}):n.webkitRequestFullscreen?.()});for(let t of[`fullscreenchange`,`webkitfullscreenchange`])document.addEventListener(t,()=>{e.textContent=r()?`Leave full screen`:`Full screen`,document.body.classList.toggle(`full`,r())})}bindKeyboard(){let e=window.visualViewport;if(!e)return;let t=()=>{let t=document.activeElement?.id===`p-type`&&e.height<innerHeight-90;this.card.style.top=t?`${e.offsetTop+e.height/2}px`:``,this.card.style.maxHeight=t?`${e.height-16}px`:``,t&&nx(`p-join`).scrollIntoView({block:`center`})};e.addEventListener(`resize`,t),e.addEventListener(`scroll`,t),nx(`p-type`).addEventListener(`blur`,()=>{setTimeout(()=>{t(),scrollTo(0,0)},60)})}state(e,t){if(this.text.textContent=e,t){this.go.textContent=t;for(let e of[this.go,...this.modes])e.disabled=!1}}show(e){this.card.hidden=!e,nx(`hud`).hidden=!1,document.body.classList.toggle(`menu`,e),this.device(),e?(this.card.scrollTop=0,nx(`menu`).hidden||this.go.focus({preventScroll:!0})):document.activeElement?.blur?.()}get open(){return!this.card.hidden}others(e,t){let n=e.map(e=>`${e.css}${e.y.toFixed(1)}`).join()+t?.toFixed(1);if(n===this.seen)return;for(this.seen=n;this.dots.length<e.length;){let e=document.createElement(`i`);e.className=`mark team`,this.gauge.append(e),this.dots.push(e)}let r=e=>`${Math.min(100,Math.max(0,e/this.top*100)).toFixed(2)}%`;this.dots.forEach((t,n)=>{t.hidden=!e[n],e[n]&&(t.style.setProperty(`--team`,e[n].css),t.style.bottom=r(e[n].y))}),this.hot||(this.hot=document.createElement(`i`),this.hot.className=`lava`,this.gauge.prepend(this.hot)),this.hot.hidden=t===null,t!==null&&(this.hot.style.height=r(t))}seen=``;dots=[];hot=null;doing(e){e!==this.does&&(this.does=e,nx(`t-jump`).textContent={free:`Jump`,edge:`Pull up`,chain:`Climb`}[e],nx(`t-drop`).textContent={free:`Slide`,edge:`Let go`,chain:`Let out`}[e])}does=`free`;say(e,t=4){this.hint.textContent=e,this.hint.classList.add(`on`),this.hintAt=performance.now()+t*1e3}frame(e,t,n,r){this.hintAt&&e>this.hintAt&&(this.hintAt=0,this.hint.classList.remove(`on`));let i=Math.max(0,t),a=n>3&&i>=n-.05,o=`${i.toFixed(1)}|${n.toFixed(1)}|${r?.toFixed(0)}|${a}`;if(o===this.shown)return;this.shown=o,this.now.textContent=String(Math.floor(i)),this.height.classList.toggle(`up`,a),this.best.textContent=n>=1?`Best ${Math.floor(n)} m`:``;let s=e=>`${Math.min(100,Math.max(0,e/this.top*100)).toFixed(2)}%`,c=e=>this.gauge.querySelector(e);c(`.fill`).style.height=s(i),c(`.mark.now`).style.bottom=s(i),c(`.mark.best`).style.bottom=s(n),c(`.mark.ghost`).style.bottom=s(r??0),c(`.mark.ghost`).hidden=r===null}},ax=e=>document.getElementById(e),ox=()=>window.Friends,sx=()=>ox()?.me?.name??``,cx={chain:`One chain holds you all. Fall, and a friend who stands still can hold you.`,lava:`The sea is lava, and it is coming up. Climb.`},lx=class{mode=`chain`;party=null;busy=``;onAlone=()=>{};onOpen=()=>{};onJoin=()=>{};onStart=()=>{};onMode=()=>{};onBack=()=>{};onResume=()=>{};go=ax(`p-go`);list=ax(`p-list`);copy=ax(`p-copy`);modes=[...document.querySelectorAll(`#p-modes button`)];constructor(){this.go.addEventListener(`click`,()=>{let e=this.party;e?e.phase===`play`&&!e.out?this.onResume():e.host&&this.onStart():this.onAlone()}),ax(`p-open`).addEventListener(`click`,()=>this.onOpen()),ax(`p-back`).addEventListener(`click`,()=>this.onBack()),ax(`p-friends`).addEventListener(`click`,()=>{this.party&&ox()?.invite(`overhang`,this.party.code)});for(let e of this.modes)e.addEventListener(`click`,()=>this.onMode(e.dataset.mode));ax(`p-join`).addEventListener(`submit`,e=>{e.preventDefault();let t=S6(ax(`p-type`).value);t?this.onJoin(t):ax(`p-type`).focus()}),this.copy.addEventListener(`click`,()=>{let e=this.party;if(!e)return;let t=new URL(location.href);if(t.search=``,t.hash=``,t.searchParams.set(`party`,e.code),this.shares){navigator.share({title:`Overhang`,text:`Climb with me in Overhang`,url:t.href}).catch(()=>{});return}let n=e=>{this.copy.textContent=e,setTimeout(()=>{this.copy.textContent=`Copy invite link`},1800)};navigator.clipboard?.writeText(t.href).then(()=>n(`Copied`),()=>n(e.code))??n(e.code)}),document.addEventListener(`friends:ready`,()=>this.draw())}get shares(){return!!navigator.share&&document.body.classList.contains(`touch`)}get open(){return!ax(`party`).hidden}show(e){ax(`party`).hidden=!e,ax(`menu`).hidden=e,ax(`keys`).hidden=e&&!!this.party&&this.party.phase!==`play`,this.draw()}get line(){let e=this.party;return this.busy?this.busy:e?e.phase===`over`?e.results[0]?.safe?`Out of the lava!`:e.solo?`The lava got you at ${Math.floor(e.results[0]?.peak??0)} m.`:`${e.results[0]?.name??``} got highest.`:e.phase===`play`?e.solo?`The lava waits while you do.`:e.out?`The lava got you. Your friends are still climbing.`:`Your friends are still climbing.`:e.host?e.count<2?`Invite a friend to start.`:cx[e.mode]:`Waiting for ${e.hostName} to start.`:cx[this.mode]}draw(){if(!this.open)return;let e=this.party,t=!!this.busy,n=!!e&&!e.solo,r=e?.phase===`play`,i=e?.phase===`over`,a=!!e&&!e.solo&&e.mode===`chain`&&e.count<2;ax(`state`).textContent=this.line,this.go.hidden=t||!e&&this.mode===`chain`||n&&!e.host&&!(r&&!e.out)||r&&!!e?.out&&!e.host,this.go.disabled=a&&!r,this.go.textContent=e?r&&!e.out?`Carry on`:i||r?`Play again`:`Start`:`Play alone`;let o=ax(`p-modes`);o.hidden=t||!n||r;for(let t of this.modes)t.setAttribute(`aria-pressed`,String(t.dataset.mode===e?.mode)),t.disabled=!e?.host;if(ax(`p-code`).hidden=ax(`p-invite`).hidden=!n||t,ax(`p-friends`).hidden=!ox(),this.copy.textContent=this.shares?`Send invite link`:`Copy invite link`,n&&(document.querySelector(`.oh-code`).textContent=e.code),ax(`p-open`).hidden=t||!!e,ax(`p-open`).classList.toggle(`second`,!this.go.hidden),ax(`p-join`).hidden=t||!!e,ax(`p-back`).textContent=n?`‹ Leave the party`:`‹ Back`,ax(`p-back`).hidden=t&&!e,this.list.hidden=!n&&!i,this.list.replaceChildren(),this.list.hidden)return;let s=(e,t,n=``)=>{let r=document.createElement(`li`),i=document.createElement(`span`);n?r.style.setProperty(`--team`,n):r.className=`free`,r.append(e,i),i.textContent=t,this.list.append(r)};if(i&&e)for(let t of e.results)s(e.solo?`You`:t.name,t.safe?`reached the top`:`${Math.floor(t.peak)} m`,rb[t.id].css);else if(e){for(let t of e.order)s(e.nameOf(t),[t===e.me?`you`:``,t===0?`host`:``].filter(Boolean).join(`, `),rb[t].css);for(let t=e.count;t<4;t++)s(t<2?`Waiting for a friend`:`Free`,``)}}},ux=new q,dx=new fn,fx=new gr(0,0,0,`YXZ`),px=new q,mx=new Y,hx=new no,gx=class e{static all=[];place;tint;seed;wide;levels=[];n;mid=new q;reach;far;shadow;constructor(t,n,r,i,a,o=[],s={}){let c=n.defs[r],l=new mi;this.n=a,this.shadow=!!s.shadow,this.far=[s.near??18,s.mid??60],this.mid.set((c.min[0]+c.max[0])/2,(c.min[1]+c.max[1])/2,(c.min[2]+c.max[2])/2),this.reach=Math.hypot(c.max[0]-c.min[0],c.max[1]-c.min[1],c.max[2]-c.min[2])/2*1.15,this.place=new Float32Array(a*16),this.tint=new Float32Array(a*3).fill(1),this.seed=new Float32Array(a),this.wide=new Float32Array(a),o.forEach((e,t)=>l.set(e).toArray(this.tint,t*3));for(let e=0;e<a;e++)this.seed[e]=_x(e);for(let e=0;e<3;e++){if(e<(s.from??0)){this.levels.push(null);continue}let o=e=>new Es(new Float32Array(a*e),e).setUsage(ft),c={meshes:[],matrix:o(16),color:o(3),seed:o(1),n:0};n.parts(r,e,0).forEach((e,n)=>{let a=i[n];if(!e||!a)return;let o=new uo;for(let t of Object.keys(e.attributes))t!==`aSeed`&&o.setAttribute(t,e.attributes[t]);o.setIndex(e.index),o.setAttribute(`aSeed`,c.seed);let s=new sc(o,a,0);s.instanceMatrix=c.matrix,s.instanceColor=c.color,s.frustumCulled=!1,s.matrixAutoUpdate=!1,s.castShadow=this.shadow&&n===0,s.receiveShadow=this.shadow,s.renderOrder=n===1?5:+(n===2),s.visible=!1,s.name=r,t.add(s),c.meshes.push(s)}),this.levels.push(c)}e.all.push(this)}set(e,t,n,r,i,a,o,s,c=1,l=e){mx.compose(ux.set(t,n,r),dx.setFromEuler(fx.set(a,i,o)),px.set(s,s*c,s)).toArray(this.place,e*16),this.seed[e]=_x(l),this.wide[e]=this.reach*s*Math.max(1,c)}use(e){this.n=e}show(e,t,n=1){let r=this.place,{x:i,y:a,z:o}=this.mid,s=hx.center;for(let e of this.levels)e&&(e.n=0);for(let c=0;c<this.n;c++){let l=c*16;hx.radius=this.wide[c],s.set(r[l]*i+r[l+4]*a+r[l+8]*o+r[l+12],r[l+1]*i+r[l+5]*a+r[l+9]*o+r[l+13],r[l+2]*i+r[l+6]*a+r[l+10]*o+r[l+14]);let u=Math.sqrt((s.x-t.x)**2+(s.y-t.y)**2+(s.z-t.z)**2);if(!(this.shadow&&u<60)&&!e.intersectsSphere(hx))continue;let d=u/hx.radius/n,f=d<this.far[0]?0:d<this.far[1]?1:2;for(;!this.levels[f];)f++;let p=this.levels[f],m=p.n++,h=p.matrix.array,g=p.color.array;for(let e=0;e<16;e++)h[m*16+e]=r[l+e];for(let e=0;e<3;e++)g[m*3+e]=this.tint[c*3+e];p.seed.array[m]=this.seed[c]}for(let e of this.levels)if(e){for(let t of e.meshes)t.count=e.n,t.visible=e.n>0;if(e.n)for(let t of[e.matrix,e.color,e.seed])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*t.itemSize),t.needsUpdate=!0}}},_x=e=>.01+.98*(e*.618034%1),vx=9.81,yx=[[214,112,4.4],[243,71,2.7],[189,46,1.7],[262,29,.95],[221,18,.5]].map(([e,t,n])=>{let r=2*Math.PI/t,i=e*Math.PI/180;return{x:Math.sin(i)*r,z:Math.cos(i)*r,w:Math.sqrt(vx*r)*.82,size:n,l:t}}),bx=.4658,xx=.028,Sx=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Cx=e=>.07+.93*Sx(40,165,e);function wx(e,t,n,r){let i=Math.hypot(e,t),a=Cx(i);r.h=r.dx=r.dz=0;for(let o of yx){let s=e*o.x+t*o.z-o.w*n,c=Math.exp(Math.sin(s)-1),l=o.size*a*(1-Sx(.12,.3,i*xx/o.l)),u=l*c*Math.cos(s);r.h+=l*(c-bx),r.dx+=u*o.x,r.dz+=u*o.z}return r}var Tx=e=>e.toFixed(6),Ex=`
vec3 swell(vec2 p, float t) {
  float r = length(p), c = 0.07 + 0.93 * smoothstep(40.0, 165.0, r); vec3 o = vec3(0.0);
  ${yx.map(e=>`{ float a = dot(p, vec2(${Tx(e.x)}, ${Tx(e.z)})) - t * ${Tx(e.w)}, e = exp(sin(a) - 1.0), s = ${Tx(e.size)} * (1.0 - smoothstep(0.12, 0.3, r * ${Tx(xx/e.l)})), d = s * e * cos(a); o += vec3(s * (e - ${bx}), d * ${Tx(e.x)}, d * ${Tx(e.z)}); }`).join(`
  `)}
  return o * c;
}`,e5=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,t5=2800,n5=`
uniform float uTime; uniform sampler2D uShore;
${Ex}
float coast(vec2 p) { return texture2D(uShore, p / ${t5.toFixed(1)} + 0.5).r; }
vec3 sea(vec2 p) { return swell(p, uTime) * (1.0 - 0.88 * smoothstep(0.15, 0.8, coast(p))); }`;function r5(e,t){let n=new fl({uniforms:{...t,uTime:e.uTime},vertexShader:`${n5} varying vec3 vW, vS; void main() { vec3 p = position, s = sea(p.xz); p.y = ${s6.sea.toFixed(2)} + s.x; vW = p; vS = s; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform float uTime; uniform sampler2D uNoise, uShore; varying vec3 vW, vS; ${s3}
      void main() {
        vec3 v = cameraPosition - vW; float l = length(v); v /= l; vec2 p = vW.xz; float r = length(p);
        // Three sheets of ripples, each turned its own way so that no pattern repeats; the small ones fade before the large.
        const mat2 A = mat2(0.829, 0.559, -0.559, 0.829), B = mat2(-0.342, 0.94, -0.94, -0.342);
        vec4 a = texture2D(uNoise, p / 9.1 + uTime * vec2(0.026, 0.015)), b = texture2D(uNoise, A * p / 31.7 - uTime * vec2(0.011, 0.014)), c1 = texture2D(uNoise, B * p / 137.0 + uTime * vec2(0.0032, -0.0026)); float f1 = smoothstep(130.0, 15.0, l), f2 = smoothstep(620.0, 60.0, l);
        // How coarse the picture may be for a patch one metre wide; reading only what shows keeps the sea cheap.
        float fine = log2(max(l * 0.32 / sqrt(max(v.y, 0.02)), 1e-3)), f0 = smoothstep(45.0, 4.0, l); vec2 a0 = f0 > 0.0 ? textureLod(uNoise, B * p / 3.1 + uTime * vec2(0.05, -0.04), max(fine - 1.63, 0.0)).xy - 0.5 : vec2(0.0);
        vec2 slope = vS.yz + a0 * B * 0.2 * f0 + (a.xy - 0.5) * 0.3 * f1 + (b.xy - 0.5) * A * 0.34 * f2 + (c1.xy - 0.5) * B * 0.2; vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
        float shore = texture2D(uShore, p / ${t5.toFixed(1)} + 0.5).r, home = r - ${s6.radius.toFixed(1)}, near = max(smoothstep(46.0, 1.0, home + (c1.b - 0.5) * 26.0), smoothstep(0.35, 0.86, shore + (c1.b - 0.5) * 0.12));
        // Deep water lets a little green light through where a crest is thin.
        vec3 deep = mix(vec3(0.012, 0.105, 0.19), vec3(0.02, 0.17, 0.25), c1.b), c = mix(deep, vec3(0.07, 0.46, 0.47), near * 0.88); float thin = clamp(vS.x * 0.17 + 0.12, 0.0, 1.0);
        c += vec3(0.03, 0.3, 0.27) * thin * (0.35 + 1.1 * pow(max(dot(-v, normalize(vec3(SUN.x, 0.12, SUN.z))), 0.0), 3.0));
        c *= 0.72 + 0.28 * max(dot(n, SUN), 0.0) * 2.0;
        vec3 q = reflect(-v, n); q.y = abs(q.y) + 0.02; float f = 0.02 + 0.98 * pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 5.0); f *= 1.0 / (1.0 + 0.55 * smoothstep(40.0, 900.0, l));
        c = mix(c, skyColor(normalize(q)), f);
        // The path of the sun: every little face that happens to point the right way flashes; far off they melt into a sheet of gold.
        vec3 h = normalize(v + SUN); vec2 off = h.xz / h.y + slope; float rough = 0.009 + 0.012 * (1.0 - f1) + 0.018 * (1.0 - f2) + 0.02 * smoothstep(400.0, 2000.0, l), glint = exp(-dot(off, off) / rough) / (rough * 3.1416);
        float spark = pow(a.a * b.a, 5.0) * 26.0 * smoothstep(420.0, 30.0, l); c += SUN_COLOR * min(glint * (0.02 + 0.98 * pow(1.0 - max(dot(h, v), 0.0), 5.0)) * 0.62 * (0.75 + spark), 7.0);
        // White water: on the steep crests, and running up every shore.
        float cap = smoothstep(0.9, 3.4, vS.x + length(vS.yz) * 2.2 + (c1.b - 0.5) * 3.4);
        if (cap > 0.0 || home < 9.0 || shore > 0.7) {
        float net = textureLod(uNoise, p / 11.0 + slope * 0.05 + uTime * vec2(0.008, 0.004), max(fine - 3.46, 0.0)).a * 0.6 + textureLod(uNoise, p / 37.0, max(fine - 5.2, 0.0)).a * 0.4;
        cap *= smoothstep(0.82 - cap * 0.34, 0.92 - cap * 0.2, net);
        float lap = smoothstep(9.0, 0.2, home) * smoothstep(0.35, 0.95, sin(home * 1.35 - uTime * 0.75 + b.b * 8.0) * 0.5 + net * 0.9) + smoothstep(0.7, 0.875, shore) * smoothstep(0.5, 1.0, sin(shore * 90.0 - uTime * 0.7 + c1.b * 14.0) * 0.45 + net * 0.85);
        c = mix(c, vec3(0.98, 0.95, 0.9) * (0.55 + 0.6 * max(dot(n, SUN), 0.0)), clamp(cap * 0.85 + lap * 0.8, 0.0, 0.92));
        }
        gl_FragColor = vec4(haze(c, vW), 1.0); ${e5}
      }`}),r=[30.5];for(;r.at(-1)<1500;)r.push(r.at(-1)*(1+xx));for(;r.at(-1)<8500;)r.push(r.at(-1)*1.13);let i=new si;for(let e=0;e<8;e++){let t=new Float32Array(r.length*29*3),a=[];r.forEach((n,r)=>{for(let i=0;i<=28;i++){let a=(e*28+i)/224*2*Math.PI;t.set([Math.sin(a)*n,0,Math.cos(a)*n],(r*29+i)*3)}});for(let e=0;e<r.length-1;e++)for(let t=0;t<28;t++){let n=e*29+t,r=n+28+1;a.push(n,r,r+1,n,r+1,n+1)}let o=new uo;o.setAttribute(`position`,new Sa(t,3)),o.setIndex(a),o.computeBoundingBox(),o.boundingBox.min.y=s6.sea-4,o.boundingBox.max.y=s6.sea+4,o.boundingSphere=o.boundingBox.getBoundingSphere(new no);let s=new cs(o,n);s.renderOrder=.4,s.name=`sea`,s.matrixAutoUpdate=!1,i.add(s)}return i}var i5=[{kind:`metropolis`,a:170,d:720,R:235,plain:7,hills:[[.62,-.55,.3,46]],seed:3,turn:.35},{kind:`metropolis`,a:134,d:1010,R:225,plain:6,hills:[[-.7,.3,.26,60]],seed:14,turn:1.1},{kind:`green`,a:80,d:900,R:250,plain:9,hills:[[.15,.1,.42,120],[-.5,-.3,.3,62]],seed:25,turn:.4},{kind:`harbour`,a:38,d:640,R:185,plain:6,hills:[[-.5,.45,.36,48]],seed:36,turn:.8},{kind:`metropolis`,a:344,d:1e3,R:275,plain:7,hills:[[.6,.6,.3,70],[-.72,.4,.24,44]],seed:47,turn:.1},{kind:`harbour`,a:313,d:900,R:170,plain:6,hills:[[-.4,-.5,.36,55]],seed:58,turn:.52},{kind:`green`,a:275,d:640,R:190,plain:8,hills:[[0,0,.36,165],[.45,.35,.26,50]],seed:69,turn:0},{kind:`metropolis`,a:232,d:830,R:225,plain:6,hills:[[.65,.4,.28,52]],seed:80,turn:.95},{kind:`islet`,a:62,d:178,R:25,plain:3.4,hills:[],seed:91,turn:0},{kind:`islet`,a:199,d:205,R:31,plain:2.4,hills:[[.3,.2,.4,3]],seed:102,turn:0},{kind:`islet`,a:298,d:165,R:20,plain:2,hills:[],seed:113,turn:0},{kind:`islet`,a:146,d:300,R:28,plain:2.6,hills:[[-.2,.3,.4,6]],seed:124,turn:0},{kind:`village`,a:256,d:330,R:58,plain:3.6,hills:[[-.35,-.3,.42,15]],seed:135,turn:.3},{kind:`far`,a:118,d:2500,R:520,plain:12,hills:[[0,0,.4,260],[.5,.2,.3,150]],seed:146,turn:0},{kind:`far`,a:15,d:2850,R:700,plain:12,hills:[[.2,0,.35,330],[-.45,.2,.3,210]],seed:157,turn:0},{kind:`far`,a:200,d:2700,R:620,plain:12,hills:[[-.2,0,.4,290],[.5,-.1,.3,160]],seed:168,turn:0},{kind:`far`,a:290,d:2450,R:480,plain:12,hills:[[0,0,.4,230]],seed:179,turn:0}],a5=e=>()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,o5=i5.map(e=>{let t=a5(e.seed),n=Math.sin(e.a*Math.PI/180)*e.d,r=Math.cos(e.a*Math.PI/180)*e.d,i=Math.cos(e.turn),a=Math.sin(e.turn),o=Array.from({length:6},(e,n)=>[n+2,t()*6.283,(.1+t()*.06)/(1+n*.6)]),s=Array.from({length:5},(e,n)=>[t()*6.283,(1.6+n*1.7)*(.8+t()*.4),t()*6.283,1/(1+n)]),c=t=>e.R*o.reduce((e,[n,r,i])=>e+Math.sin(t*n+r)*i,1),l=(t,o)=>{let l=t-n,u=o-r,d=Math.hypot(l,u),f=c(Math.atan2(l,u))-d;if(f<0)return Math.max(-14,f*.3);let p=Math.min(1,e.R/90),m=(l*i+u*a)/e.R,h=(u*i-l*a)/e.R,g=0;for(let[t,n,r,i]of e.hills)g+=i*Math.exp(-((m-t)**2+(h-n)**2)/(r*r));if(g>.5){let e=0;for(let[t,n,r,i]of s)e+=(1-Math.abs(Math.sin((m*Math.cos(t)+h*Math.sin(t))*n*2+r)))*i;g*=.62+.3*e}return Math.min(1.7,f*.16)+(e.plain-1.7)*Sx(9*p,34*p,f)+g*Sx(0,.3*e.R,f)};return{...e,x:n,z:r,cos:i,sin:a,coast:c,height:l}}),s5=(e,t,n)=>[(t-e.x)*e.cos+(n-e.z)*e.sin,(n-e.z)*e.cos-(t-e.x)*e.sin],c5=(e,t,n)=>[e.x+t*e.cos-n*e.sin,e.z+t*e.sin+n*e.cos],l5=e=>e.kind===`metropolis`||e.kind===`harbour`;function u5(){let e=new Uint8Array(262144),t=t5/512;for(let n of o5){let r=n.R*1.45+50,i=Math.max(0,Math.floor((n.x-r)/t+256)),a=Math.min(511,Math.ceil((n.x+r)/t+256)),o=Math.max(0,Math.floor((n.z-r)/t+256)),s=Math.min(511,Math.ceil((n.z+r)/t+256));for(let r=o;r<=s;r++)for(let o=i;o<=a;o++){let i=n.height((o+.5-256)*t,(r+.5-256)*t),a=Math.min(255,Math.max(0,(i+14)/16*255));a>e[r*512+o]&&(e[r*512+o]=a)}}let n=new Ss(e,512,512,O);return n.magFilter=n.minFilter=s,n.needsUpdate=!0,n}function d5(e){let t=[],n=[],r=[],i=[];for(let e of o5){let a=e.R>100?96:44,o=e.R>100?28:13,s=t.length/3,c=r.length;for(let r=0;r<=o;r++)for(let i=0;i<a;i++){let s=i/a*2*Math.PI,c=r/o,l=e.coast(s),u=r<3?l+(3-r)*Math.min(14,e.R*.12):l*(1-((r-3)/(o-3))**1.15),d=e.x+Math.sin(s)*u,f=e.z+Math.cos(s)*u,p=e.height(d,f),[m,h]=s5(e,d,f);t.push(d,s6.sea+p,f),n.push(p,l5(e)?Sx(.95,.84,c<.05?1:u/l)*Sx(e.plain+9,e.plain+4,p):0,m,h)}for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=s+e*a+t,i=s+e*a+(t+1)%a;r.push(n,i,i+a,n,i+a,n+a)}i.push([c,r.length-c])}let a=new uo;a.setAttribute(`position`,new Ta(t,3)),a.setAttribute(`aMore`,new Ta(n,4)),a.setIndex(r),a.computeVertexNormals();let o=new fl({uniforms:{uNoise:{value:e}},vertexShader:`attribute vec4 aMore; varying vec3 vW, vN; varying vec4 vM; void main() { vW = position; vN = normal; vM = aMore; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D uNoise; varying vec3 vW, vN; varying vec4 vM; ${s3}
      void main() {
        vec3 n = normalize(vN); vec4 a = texture2D(uNoise, vW.xz / 90.0), b = texture2D(uNoise, vW.xz / 21.0); float steep = 1.0 - n.y, wood = smoothstep(0.44, 0.6, a.b + (b.a - 0.5) * 0.2);
        vec3 sand = vec3(0.62, 0.5, 0.33), c = mix(mix(vec3(0.21, 0.3, 0.075), vec3(0.3, 0.36, 0.11), b.b), vec3(0.055, 0.135, 0.04) * (0.6 + b.a), wood);
        n = normalize(n + vec3(b.x - 0.5, 0.0, b.y - 0.5) * (0.25 + wood * 0.9));
        c = mix(c, vec3(0.31, 0.27, 0.22) * (0.65 + b.b * 0.8), smoothstep(0.2, 0.42, steep + (b.b - 0.5) * 0.2)); c = mix(sand * (0.85 + b.b * 0.3), c, smoothstep(1.3, 2.3, vM.x + (b.b - 0.5) * 1.2));
        // Streets, kerbs and parks. Too far off to see, they melt into the colour of a town.
        vec2 q = abs(fract(vM.zw / ${46 .toFixed(1)} + 0.5) - 0.5) * ${46 .toFixed(1)}, w = fwidth(vM.zw) + 0.4; vec2 e = smoothstep(vec2(5.5) + w, vec2(5.5) - w, ${23 .toFixed(1)} - q); float road = max(e.x, e.y);
        c = mix(c, mix(vec3(0.42, 0.4, 0.36) * (0.8 + b.b * 0.35), vec3(0.13, 0.135, 0.15), road), vM.y * 0.94);
        c *= SUN_COLOR * ${(o3/Math.PI).toFixed(3)} * max(dot(n, SUN), 0.0) + vec3(0.34, 0.4, 0.5) * (0.6 + 0.4 * n.y);
        gl_FragColor = vec4(haze(c, vW), 1.0); ${e5}
      }`}),s=new si;return i.forEach(([e,t],n)=>{let r=new uo,i=o5[n];r.setAttribute(`position`,a.attributes.position),r.setAttribute(`normal`,a.attributes.normal),r.setAttribute(`aMore`,a.attributes.aMore),r.setIndex(a.index),r.setDrawRange(e,t),r.boundingSphere=new no(new q(i.x,s6.sea,i.z),i.R*1.9);let c=new cs(r,o);c.matrixAutoUpdate=!1,c.name=`islands`,s.add(c)}),s}var f5=(e,t,n)=>Math.hypot(e.height(t+9,n)-e.height(t-9,n),e.height(t,n+9)-e.height(t,n-9))/18,p5=[0xe8dcc4,0xd9c6a5,0xe9e4d8,0xc98f6b,0xb9684c,0xd8b98a,0xcfd3d2,0xe2b48c],m5=[0xf0c35a,0xe58a5f,0xf3ead6,0x9fc4c9,0xe7a7a0,0xf6dfa4,0xb9cfa0,0xd96f4f];function h5(){let e=[];for(let t of o5){let n=a5(t.seed*31+7),r=(e,n)=>{let r=t.height(e,n);return r>t.plain-1&&r<t.plain+6},i=(r,i,a,o,s=20,c=1,l=p5[Math.floor(n()*p5.length)])=>{let[u,d]=c5(t,i,a);e.push({model:r,x:u,y:s6.sea+t.height(u,d),z:d,yaw:o-t.turn,s,high:c,tint:l})};if(l5(t)){let a=Math.ceil(t.R*1.3/46),o=t.kind===`metropolis`,s=(n()-.5)*t.R*.25,c=(n()-.5)*t.R*.25,l=!1;for(let e=-a;e<=a;e++)for(let u=-a;u<=a;u++){let a=e*46,d=u*46,[f,p]=c5(t,a,d),m=Math.hypot(a-s,d-c)/t.R;if(t.coast(Math.atan2(f-t.x,p-t.z))-Math.hypot(f-t.x,p-t.z)<24||!r(f,p))continue;let h=n(),g=Math.floor(n()*4)*Math.PI/2;if(!l&&m>.12&&m<.3)l=!0,i(`hall`,a,d,g,17);else if(h<.07)for(let e=0;e<3;e++)i(`grove`,a+(n()-.5)*18,d+(n()-.5)*18,n()*6,14+n()*5,1,5077555);else if(o&&m<.3+n()*.26){let e=1.12-m;i([`sky_a`,`sky_b`,`sky_c`,`sky_d`,`sky_e`][Math.floor(n()*5)],a,d,g,20+n()*3,(.6+n()*.55)*e)}else if(m<(o?.62:.34)+n()*.2)n()<.5?i(`mid_a`,a,d,g,20,.7+n()*1.3):i(`mid_b`,a,d,g,20,.9+n()*.9);else for(let e of[-1,1])i(`row`,a,d+e*11,e>0?0:Math.PI,19,.9+n()*.35,m5[Math.floor(n()*m5.length)])}if(!o)for(let n=0;n<4;n++){let r=t.a*Math.PI/180+Math.PI+(n-1.5)*.2,i=t.coast(r)-9,a=t.x+Math.sin(r)*i,o=t.z+Math.cos(r)*i;e.push({model:`crane`,x:a,y:s6.sea+1.2,z:o,yaw:r,s:20,high:1,tint:[0xd8432c,0xe9a52a][n%2]})}}if(t.R>100&&t.kind!==`far`)for(let r=0;r<(t.kind===`green`?120:46);r++){let i=n()*6.283,a=t.coast(i)*(.35+.58*Math.sqrt(n())),o=t.x+Math.sin(i)*a,s=t.z+Math.cos(i)*a,c=t.height(o,s);c>(l5(t)?t.plain+5:4)&&c<95&&f5(t,o,s)<.62&&e.push({model:`grove`,x:o,y:s6.sea+c-1,z:s,yaw:i*7,s:15+n()*13,high:1,tint:[4156202,5668661,7178810][r%3]})}if(t.kind===`green`)for(let r=0;r<34;r++){let i=t.a*Math.PI/180+Math.PI+(n()-.5)*1.9,a=t.coast(i)-22-n()*34,o=t.x+Math.sin(i)*a,s=t.z+Math.cos(i)*a;t.height(o,s)<26&&e.push({model:`row`,x:o,y:s6.sea+t.height(o,s)-.5,z:s,yaw:i+n()*.6,s:15,high:1,tint:m5[r%m5.length]})}}return e}function g5(e,t){return new fl({uniforms:{uTime:e.uTime},defines:t?{ROUND:``}:{},vertexShader:`attribute vec4 aCol, aBase; varying vec3 vW, vN, vP, vL, vC; varying vec2 vK; flat varying float vS;
      vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
      void main() {
        mat4 m = modelMatrix * instanceMatrix; vec4 w = m * vec4(position, 1.0); vW = w.xyz; vL = normal; vP = position * vec3(length(m[0].xyz), length(m[1].xyz), length(m[2].xyz));
        vN = normalize(mat3(m) * (normal / vec3(dot(m[0].xyz, m[0].xyz), dot(m[1].xyz, m[1].xyz), dot(m[2].xyz, m[2].xyz)))); vC = mix(lin(aBase.rgb), instanceColor, aBase.a); if (aCol.a > 0.46 && aCol.a < 0.49) vC = instanceColor;
        float layer = floor(aCol.a * 255.0 / 8.0 + 0.5); vK = vec2(layer == 7.0 ? 1.0 : layer == 13.0 && aBase.b < 0.3 ? 2.0 : layer == 15.0 ? 3.0 : 0.0, aCol.r); if (layer == 8.0) vC = vec3(0.42, 0.14, 0.075); if (layer == 6.0) vC = vec3(0.36, 0.13, 0.08);
        vS = fract(dot(m[3].xz, vec2(0.371, 0.713))); gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`varying vec3 vW, vN, vP, vL, vC; varying vec2 vK; flat varying float vS; ${s3}
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW), c = vC * (0.88 + 0.24 * vS), shine = vec3(0.0); float glass = 0.0, lamp = 0.0;
        if (vK.x > 0.5 && vK.x < 2.5 && abs(vL.y) < 0.6) {
          vec3 q = normalize(vL); 
          #ifdef ROUND
            float u = atan(vP.z, vP.x) * 13.0;
          #else
            float u = dot(vP.xz, vec2(-q.z, q.x));
          #endif
          bool sheet = vK.x > 1.5; vec2 cell = vec2(u / (sheet ? 3.0 : 3.6), vP.y / 3.7), f = fract(cell), w = fwidth(cell); float far = clamp(max(w.x, w.y) * 1.7 - 0.35, 0.0, 1.0), id = hash1(vec3(floor(cell), vS * 50.0));
          vec2 lo = sheet ? vec2(0.05, 0.08) : vec2(0.24, 0.27), hi = sheet ? vec2(0.95, 0.92) : vec2(0.76, 0.82), e = min(w, 0.5) * 0.7 + 0.01;
          vec2 b = smoothstep(lo - e, lo + e, f) * (1.0 - smoothstep(hi - e, hi + e, f)); glass = mix(b.x * b.y, sheet ? 0.76 : 0.3, far); lamp = mix(step(0.86, id) * b.x * b.y, 0.09, far) * step(3.0, vP.y);
          c = sheet ? mix(vec3(0.42, 0.46, 0.5), vC * 0.4 + vec3(0.008, 0.03, 0.05) * (0.5 + id), glass) : mix(c, vec3(0.03, 0.045, 0.06), glass);
        } else if (vK.x > 2.5) c = vC * 0.75;
        c *= SUN_COLOR * ${(o3/Math.PI).toFixed(3)} * max(dot(n, SUN), 0.0) * smoothstep(0.25, 0.7, vK.y) + vec3(0.36, 0.42, 0.52) * (0.62 + 0.38 * n.y) * vK.y;
        if (glass > 0.0) { vec3 r = reflect(-v, n); r.y = abs(r.y) * 0.8 + 0.05; float fr = 0.22 + 0.78 * pow(1.0 - max(dot(n, v), 0.0), 4.0); c += (skyColor(normalize(r)) * fr + SUN_COLOR * pow(max(dot(normalize(r), SUN), 0.0), 60.0) * 3.5) * glass; }
        c += vec3(1.0, 0.62, 0.26) * lamp * 0.8; gl_FragColor = vec4(haze(c, vW), 1.0); ${e5}
      }`})}function _5(e,t){let n=new si,r=new Map,i=g5(e,!1),a=g5(e,!0);for(let e of h5()){let t=Math.hypot(e.x,e.z),n=e.model.startsWith(`sky`)||e.model===`crane`||t<760&&e.model!==`grove`?1:2,i=`${e.model}:${n}`,a=r.get(i);a?a.push(e):r.set(i,[e])}for(let[e,o]of r){let[r,s]=e.split(`:`),c=new gx(n,t,r,[r===`sky_b`?a:i,null,null],o.length,o.map(e=>e.tint),{from:+s,mid:r===`grove`?0:45});o.forEach((e,t)=>c.set(t,e.x,e.y,e.z,e.yaw,0,0,e.s,e.high))}return n}var $=(e,t,n,r,i,a,o=0)=>({a:e,d:t,rx:n,rz:r,turn:o*Math.PI/180,speed:i,at:a});function v5(e,t,n){let r=e.speed/((e.rx+e.rz)/2),i=e.at*2*Math.PI+t*r,a=Math.cos(e.turn),o=Math.sin(e.turn),s=e.a*Math.PI/180,c=Math.sin(i)*e.rx,l=Math.cos(i)*e.rz,u=Math.sign(r),d=Math.cos(i)*e.rx*u,f=-Math.sin(i)*e.rz*u,p=Math.hypot(d,f);return n.x=Math.sin(s)*e.d+c*a+l*o,n.z=Math.cos(s)*e.d+l*a-c*o,n.fx=(d*a+f*o)/p,n.fz=(f*a-d*o)/p,n}var y5=(e,t,n)=>{let[r,i,a,o,s]={sailboat:[1.15,9,2.8,.17,.6],fisher:[1,12,4,0,.9],rowboat:[1,4,1.5,0,0],speedboat:[1,6,2.2,0,1.5],ferry:[10,52,11,0,1.3],cargo:[10,130,21,0,1.2],buoy:[1,2,2,0,0]}[e];return{model:e,tint:t,scale:r,long:i,wide:a,heel:o,wake:s,path:n}},b5=0xc8412f,x5=3111080,S5=0xe8ab33,C5=4164200,w5=0xe06f2c,T5=0xd9828a,E5=[y5(`sailboat`,b5,$(0,0,79,79,3.2,.36)),y5(`sailboat`,C5,$(0,0,79,79,3.2,.9)),y5(`sailboat`,S5,$(0,0,91,91,-3,.2)),y5(`sailboat`,0xe9e3d4,$(0,0,91,91,-3,.55)),y5(`sailboat`,x5,$(0,0,103,103,3.6,.52)),y5(`sailboat`,T5,$(0,0,115,115,-3.4,.82)),y5(`sailboat`,w5,$(12,205,22,16,3.4,.1)),y5(`sailboat`,2902648,$(133,246,24,24,-3.3,.6)),y5(`sailboat`,b5,$(168,300,45,36,3.5,.3)),y5(`sailboat`,S5,$(35,260,50,36,-3.4,.5)),y5(`sailboat`,T5,$(322,300,46,36,3.6,.7)),y5(`sailboat`,C5,$(232,215,28,30,-3.2,.2)),y5(`sailboat`,x5,$(109,505,60,60,4,.8)),y5(`fisher`,x5,$(0,0,61,61,-2.6,.24)),y5(`fisher`,b5,$(92,215,26,22,2.8,.15)),y5(`fisher`,C5,$(345,220,45,30,3.2,.6)),y5(`fisher`,S5,$(222,330,34,40,-3,.3)),y5(`fisher`,w5,$(172,190,26,18,2.6,.7)),y5(`speedboat`,b5,$(0,0,127,127,15,.4)),y5(`speedboat`,S5,$(75,290,45,35,-12,.2,30)),y5(`speedboat`,x5,$(320,440,70,45,14,.9)),y5(`rowboat`,b5,$(121,45,1.2,.8,.05,.1)),y5(`rowboat`,C5,$(80,46,4,3,.4,.5)),y5(`rowboat`,x5,$(205,46,4,3,.35,.2)),y5(`ferry`,x5,$(109,505,122,122,8,.35)),y5(`ferry`,b5,$(8,420,130,90,-8,.6)),y5(`ferry`,C5,$(196,440,90,100,7,.1)),y5(`cargo`,b5,$(0,0,1530,1550,9,.31)),y5(`cargo`,b5,$(109,505,192,192,-7,.4)),y5(`cargo`,b5,$(0,0,1650,1640,-9,.02)),...[[20,70],[75,70],[140,70],[190,70],[265,70],[325,70],[108,140],[180,141]].map(([e,t],n)=>y5(`buoy`,n%2?C5:b5,$(e,t,.01,.01,1e-4,0)))],e7=[{path:$(0,0,53,52,5.6,.42),n:9,wide:6,seed:1},{path:$(0,0,55,54,-5.8,.9),n:8,wide:6,seed:12},{path:$(0,0,78,80,-6.8,.38),n:10,wide:9,seed:2},{path:$(0,0,80,76,6.6,.75),n:9,wide:9,seed:11},{path:$(0,0,100,96,7,.1),n:10,wide:10,seed:3},{path:$(0,0,122,124,-7.2,.7),n:10,wide:10,seed:4},{path:$(112,190,50,60,7,.2),n:7,wide:10,seed:5},{path:$(165,245,50,40,-7,.5),n:6,wide:9,seed:6},{path:$(20,210,60,50,7,.8),n:7,wide:10,seed:7},{path:$(330,240,60,50,-7,.3),n:6,wide:9,seed:8},{path:$(230,210,36,50,7,.6),n:6,wide:8,seed:9}],t7=[$(118,180,30,25,2.6,.55),$(28,330,50,40,2.6,.2)],n7=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},r7=9.81,i7=()=>({x:0,z:0,fx:0,fz:0,y:0,vy:0,air:0,long:0,high:0,spin:0,out:{x:0,z:0,fx:0,fz:0},in_:{x:0,z:0,fx:0,fz:0}}),a7={x:0,z:0,fx:0,fz:0};function o7(e,t,n,r){let i=2.9+n7(e.seed,t)*1.2,a=n+n7(e.seed+9,t)*40,o=Math.floor(a/i),s=n7(e.seed*7+t,o),c=s<.38?.6+s:s<.82?1.6+(s-.38)*3.2:3.4+(s-.82)*9,l=(n7(e.seed+3,t)-.5)*2*e.wide,u=(n7(e.seed+5,t)-.5)*2*e.wide/Math.abs(e.path.speed),d=(t,n)=>(v5(e.path,t-u,n),n.x+=n.fz*l,n.z-=n.fx*l,n);r.air=a-o*i-.3,r.long=2*Math.sqrt(2*c/r7),r.high=c;let f=r7*r.long/2;return d(n,a7),r.x=a7.x,r.z=a7.z,r.fx=a7.fx,r.fz=a7.fz,r.y=f*r.air-r7*r.air*r.air/2,r.vy=f-r7*r.air,r.spin=s>.95?Sx(.1,.9,r.air/r.long)*2*Math.PI:0,d(n-r.air,r.out),d(n-r.air+r.long,r.in_),r}var s7=Math.PI/180,c7=9.81;function l7(e,t,n){return new fl({uniforms:{uTime:e.uTime},defines:{[t]:``},vertexShader:`attribute vec4 aCol, aBase; attribute float aSeed; uniform float uTime; varying vec3 vW, vN, vC; varying float vA;
      vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
      void main() {
        vec3 p = position, n = normal; float k = aSeed * 6.283;
        #ifdef SWIMS
          float u = p.z / ${n.toFixed(2)}, bend = sin(uTime * ${(9/Math.sqrt(n)).toFixed(2)} + k + u * 1.6); float w = u < 0.1 ? (u - 0.1) * (u - 0.1) : (u - 0.1) * (u - 0.1) * 0.25;
          p.y += bend * w * ${(n*.3).toFixed(2)} - u * u * ${(n*.22).toFixed(2)}; n = normalize(vec3(n.x, n.y, n.z - n.y * (bend * (u - 0.1) * 0.6 * step(u, 0.1) - u * 0.44)));
        #else
          // A few beats, then a long glide.
          float b = uTime * (7.0 + sin(k) * 1.2) + k * 3.0, glide = smoothstep(-0.25, 0.35, sin(uTime * 0.55 + k * 5.0)), a = sin(b) * 0.62 * (1.0 - glide) + 0.1, s = abs(p.x), tip = max(s - 0.3, 0.0);
          p.y += s * a + tip * tip * (cos(b) * -0.9 * (1.0 - glide) - 0.35 * glide); n = normalize(vec3(n.x - sign(p.x) * n.y * a, n.y, n.z));
        #endif
        mat4 m = modelMatrix * instanceMatrix; vec4 w4 = m * vec4(p, 1.0); vW = w4.xyz; vN = mat3(m) * n; vC = lin(aBase.rgb); vA = aCol.r; gl_Position = projectionMatrix * viewMatrix * w4;
      }`,fragmentShader:`varying vec3 vW, vN, vC; varying float vA; ${s3}
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW), h = normalize(v + SUN); float l = dot(n, SUN);
        vec3 c = vC * (SUN_COLOR * ${(o3/Math.PI).toFixed(3)} * max(l * 0.85 + 0.15, 0.0) + mix(vec3(0.16, 0.26, 0.3), vec3(0.42, 0.48, 0.58), n.y * 0.5 + 0.5) * vA);
        #ifdef SWIMS
          float f = 0.03 + 0.97 * pow(1.0 - max(dot(n, v), 0.0), 5.0); vec3 r = reflect(-v, n); r.y = abs(r.y); c += skyColor(r) * f * 0.7 + SUN_COLOR * pow(max(dot(n, h), 0.0), 90.0) * 2.6 * step(0.0, l);
        #else
          c += vC * SUN_COLOR * 0.7 * max(-l, 0.0);
        #endif
        gl_FragColor = vec4(haze(c, vW), 1.0); ${e5}
      }`,side:t===`FLIES`?2:0})}var u7=class{max;mesh;a;b;g=new od;n=0;constructor(e,t){this.max=e;let n=new tl(2,2);this.g.index=n.index,this.g.setAttribute(`position`,n.getAttribute(`position`)),this.a=new Es(new Float32Array(e*4),4).setUsage(ft),this.b=new Es(new Float32Array(e*3),3).setUsage(ft),this.g.setAttribute(`iPlace`,this.a),this.g.setAttribute(`iLife`,this.b),this.mesh=new cs(this.g,new fl({transparent:!0,depthWrite:!1,uniforms:{uNoise:{value:t}},polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,vertexShader:`attribute vec4 iPlace; attribute vec3 iLife; varying vec2 vP; varying vec3 vW, vK;
        void main() {
          vP = position.xy; vK = iLife; vec3 c = iPlace.xyz;
          if (iLife.z < 0.5) { c.xz += position.xy * iPlace.w * (0.35 + 0.65 * sqrt(iLife.x)); c.y += 0.12; }
          else { vec3 to = cameraPosition - c; vec3 r = normalize(cross(vec3(0.0, 1.0, 0.0), to)); float w = iLife.z > 1.5 ? 0.3 : 0.75; c += r * position.x * iPlace.w * w * (0.55 + 0.6 * iLife.x) + vec3(0.0, (position.y * 0.5 + 0.46) * iPlace.w * 1.25, 0.0); }
          vW = c; gl_Position = projectionMatrix * viewMatrix * vec4(c, 1.0);
        }`,fragmentShader:`uniform sampler2D uNoise; varying vec2 vP; varying vec3 vW, vK; ${s3}
        void main() {
          float t = vK.x, a; vec4 n = texture2D(uNoise, vP * 0.23 + vK.y); 
          if (vK.z < 0.5) { float r = length(vP), w = 0.5 * (1.0 - t) + 0.1; a = smoothstep(1.0, 0.9, r) * smoothstep(1.0 - w * 2.0, 1.0, r + (n.b - 0.5) * 0.5) * smoothstep(0.42, 0.72, n.a + (1.0 - t) * 0.3) * (1.0 - t) * 0.8; }
          else {
            // Drops thrown up in a fan: they rise fast, spread, and fall back.
            float y = vP.y * 0.5 + 0.5, top = 4.0 * t * (1.0 - t) * 0.95 + 0.05, fan = abs(vP.x) / (0.24 + y * 0.72); vec4 d = texture2D(uNoise, vec2(vP.x * 0.42 / (0.4 + y), y * 0.55 - t * 0.85) + vK.y);
            a = smoothstep(1.0, 0.45, fan + (n.b - 0.5) * 0.7) * smoothstep(top, top * 0.35, y + (d.b - 0.5) * 0.4) * smoothstep(0.38 + y * 0.18 + t * 0.12, 0.7, d.a) * (1.0 - t * t);
          }
          if (a < 0.012) discard;
          vec3 c = vec3(0.86, 0.92, 0.96) * 0.62 + SUN_COLOR * 0.62; gl_FragColor = vec4(haze(c, vW), min(a, 0.95)); ${e5}
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}add(e,t,n,r,i,a,o){i<=0||i>=1||this.n>=this.max||(this.a.setXYZW(this.n,e,t,n,r),this.b.setXYZ(this.n,i,a,o),this.n++)}flush(){this.g.instanceCount=this.n,this.mesh.visible=this.n>0,this.a.needsUpdate=this.b.needsUpdate=!0,this.n=0}},d7=class{mesh;p;STEPS=14;list=E5.filter(e=>e.wake>0);constructor(e,t){let n=this.STEPS+1,r=new uo,i=[],a=new Float32Array(this.list.length*n*2*4);this.p=new Sa(new Float32Array(this.list.length*n*2*3),3).setUsage(ft),this.list.forEach((e,t)=>{for(let r=0;r<n;r++)for(let o=0;o<2;o++){let s=(t*n+r)*2+o;a.set([r/this.STEPS,o*2-1,t,e.wake],s*4),r<n-1&&!o&&i.push(s,s+1,s+3,s,s+3,s+2)}}),r.setAttribute(`position`,this.p),r.setAttribute(`aMore`,new Sa(a,4)),r.setIndex(i),this.mesh=new cs(r,new fl({transparent:!0,depthWrite:!1,side:2,uniforms:{...e,uTime:t.uTime},polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,vertexShader:`attribute vec4 aMore; varying vec4 vM; varying vec3 vW; ${n5} void main() { vec3 p = position; p.y = ${s6.sea.toFixed(2)} + sea(p.xz).x + 0.08 + length(p.xz) * 0.0012; vW = p; vM = aMore; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform sampler2D uNoise; varying vec4 vM; varying vec3 vW; ${s3} void main() { float e = abs(vM.y), t = vM.x; vec4 n = texture2D(uNoise, vW.xz / 9.0), k = texture2D(uNoise, vW.xz / 31.0); float a = (smoothstep(0.45, 0.85, e) * smoothstep(1.0, 0.88, e) * 1.1 + smoothstep(0.55, 0.0, e) * (1.0 - t) * 0.9) * smoothstep(0.35, 0.8, n.a * 0.65 + k.a * 0.35 + (1.0 - t) * 0.22) * (1.0 - t) * smoothstep(0.0, 0.05, t); a *= min(1.0, vM.w); if (a < 0.01) discard; gl_FragColor = vec4(haze(vec3(0.95, 0.94, 0.92), vW), min(0.9, a)); ${e5} }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1.5}update(e){let t={x:0,z:0,fx:0,fz:0},n=this.STEPS+1;this.list.forEach((r,i)=>{let a=r.long*(r.model===`speedboat`?6:r.long>40?2.6:3),o=Math.abs(r.path.speed);for(let s=0;s<n;s++){let c=s/this.STEPS,l=r.long*.32+a*c;v5(r.path,e-l/o,t);let u=r.wide*(.42+c*1.9);for(let e=0;e<2;e++)this.p.setXYZ((i*n+s)*2+e,t.x+t.fz*u*(e*2-1),0,t.z-t.fx*u*(e*2-1))}}),this.p.needsUpdate=!0}};function f7(e,t,n,r){let i=new od,a=new tl(2,2);i.index=a.index,i.setAttribute(`position`,a.getAttribute(`position`)),i.setAttribute(`iKind`,new Es(new Float32Array([0,1,2]),1)),i.instanceCount=3;let o=new cs(i,new fl({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{uTime:e.uTime,uNoise:{value:t},uAt:{value:new q(n,0,r)}},vertexShader:`attribute float iKind; uniform vec3 uAt; varying vec2 vP; varying float vK; varying vec3 vW; void main() { vP = position.xy; vK = iKind; vec3 c = uAt, r = normalize(cross(vec3(0.0, 1.0, 0.0), cameraPosition - uAt)); if (iKind < 0.5) c += vec3(position.x * 2.3, 0.03, -position.y * 2.3); else if (iKind < 1.5) c += r * position.x * 0.52 + vec3(0.0, position.y * 0.72 + 0.78, 0.0); else c += r * position.x * 1.5 + vec3(0.0, position.y * 4.6 + 5.2, 0.0); vW = c; gl_Position = projectionMatrix * viewMatrix * vec4(c, 1.0); }`,fragmentShader:`uniform float uTime; uniform sampler2D uNoise; varying vec2 vP; varying float vK; varying vec3 vW;
      void main() {
        vec4 o; float y = vP.y * 0.5 + 0.5, flick = 0.86 + 0.14 * sin(uTime * 11.0) * sin(uTime * 17.3);
        if (vK < 0.5) o = vec4(vec3(1.0, 0.42, 0.12) * pow(max(1.0 - length(vP), 0.0), 2.0) * 0.42 * flick, 0.0);
        else if (vK < 1.5) { float n = texture2D(uNoise, vec2(vP.x * 0.16, y * 0.2 - uTime * 0.42)).b * 0.65 + texture2D(uNoise, vec2(vP.x * 0.4 + 0.3, y * 0.42 - uTime * 0.9)).b * 0.35, lean = vP.x + (n - 0.5) * y * 1.5, b = 1.0 - abs(lean) / (0.72 * (1.0 - y * 0.8)) - y * 0.35 + (n - 0.5) * 1.1, a = smoothstep(0.0, 0.5, b) * smoothstep(0.0, 0.08, y); vec3 c = mix(vec3(1.0, 0.17, 0.02), vec3(1.0, 0.78, 0.3), smoothstep(0.1, 0.95, b)); o = vec4(c * a * 2.3, a * 0.55); }
        else { float n = texture2D(uNoise, vec2(vP.x * 0.2 - y * 0.12, y * 0.6 - uTime * 0.045)).b, drift = vP.x - y * 0.55 - (n - 0.5) * y; float a = smoothstep(0.4, 0.0, abs(drift + 0.1) - 0.05 - y * 0.32) * smoothstep(0.35, 0.75, n + 0.12) * smoothstep(0.0, 0.2, y) * (1.0 - y) * 0.34; o = vec4(vec3(0.72, 0.7, 0.68) * a, a); }
        if (max(o.a, o.r) < 0.004) discard; gl_FragColor = o;
#include <tonemapping_fragment>
#include <colorspace_fragment>

      }`}));return o.frustumCulled=!1,o.renderOrder=6,o}var p7={x:Math.sin(133*s7)*26.5,z:Math.cos(133*s7)*26.5},m7=[[128,118,62,0xd9452f,1],[168,96,118,0xe9a92c,-1],[92,170,96,3112870,1],[40,120,175,4035184,1],[330,105,88,0xc2487a,-1],[215,130,205,0xe2702b,1],[285,150,150,6970288,-1],[10,210,262,0xd9452f,1],[150,190,290,3112870,-1],[250,110,318,0xe9a92c,1],[112,260,190,0xf0e2c4,1]],h7=class{group=new si;heard={splash:0,x:0,z:0,breath:0,bx:0,bz:0};boats=[];dolphins;whales;gulls;balloons;planes;blades;spray;wakes;birds=[];mills=[];constructor(e,t,n){let r=this.group,i=[v3(e,`solid`),v3(e,`glass`),v3(e,`decal`)];for(let e of new Set(E5.map(e=>e.model))){let n=E5.filter(t=>t.model===e);this.boats.push({list:n,flock:new gx(r,t,e,i,n.length,n.map(e=>e.tint),{shadow:e===`rowboat`})})}this.dolphins=new gx(r,t,`dolphin`,[l7(e,`SWIMS`,2.6),null,null],e7.reduce((e,t)=>e+t.n,0)),this.whales=new gx(r,t,`whale`,[l7(e,`SWIMS`,12.5),null,null],t7.length);let a=a5(4411);for(let e=0;e<58;e++){let t=e<26?3+a()*26:25+a()**1.2*320;this.birds.push({a:a()*6.283,d:14+a()*62,r:9+a()*26,y:t,w:(5.5+a()*3)*(a()<.5?-1:1),p:a()*6.283,v:a()})}this.gulls=new gx(r,t,`gull`,[l7(e,`FLIES`,1),null,null],this.birds.length+34),this.balloons=new gx(r,t,`balloon`,i,m7.length,m7.map(e=>e[3])),this.planes=new gx(r,t,`biplane`,i,2,[0xd23f2c,3111080]);for(let e=0;e<9;e++){let t=(54+e%3*5.5+Math.floor(e/3)*1.5)*s7,n=420+Math.floor(e/3)*95;this.mills.push([Math.sin(t)*n,Math.cos(t)*n,e*1.3])}let o=g5(e,!1),s=new gx(r,t,`turbine`,[o,null,null],this.mills.length);this.blades=new gx(r,t,`blades`,[o,null,null],this.mills.length),this.mills.forEach(([e,t],n)=>s.set(n,e,s6.sea,t,214*s7,0,0,20)),this.settle(t,i,o),this.spray=new u7(420,n.uNoise.value),this.wakes=new d7(n,e),r.add(this.spray.mesh,this.wakes.mesh,f7(e,n.uNoise.value,p7.x,p7.z))}settle(e,t,n){let r=new Map,i=(e,t,n,i,a,o=1,s=0xffffff)=>{let c=r.get(e)??[];c.push([t,n,i,a,o,s]),r.set(e,c)},a=(e,t,n,r,a,o=1,s=0xffffff,c=.1)=>{let l=e.x+n,u=e.z+r;i(t,l,s6.sea+e.height(l,u)-c,u,a,o,s)},o=o5.filter(e=>e.kind===`islet`),s=o5.find(e=>e.kind===`village`),c=a5(808),l=[0xf3ead6,0xf0c35a,0xe7a7a0,0x9fc4c9,0xe58a5f,0xb9cfa0];a(o[0],`lighthouse`,0,0,200*s7,1.15,0xc5372a),a(o[0],`cottage`,-9,9,215*s7,1,l[0]),a(o[0],`cottage`,10,7,160*s7,.85,l[2]);for(let e of o.slice(1)){let t=e.a*s7+Math.PI;a(e,`beachhut`,Math.sin(t)*e.R*.35,Math.cos(t)*e.R*.35,t,1,4165544),e.R>24&&a(e,`beachhut`,Math.sin(t+1.5)*e.R*.42,Math.cos(t+1.5)*e.R*.42,t+.7,1,0xd9704a);for(let t=0;t<e.R*.6;t++){let t=c()*6.283,n=e.coast(t)*(.3+c()*.52);a(e,`palm`,Math.sin(t)*n,Math.cos(t)*n,t-1.57+c(),.85+c()*.5)}}for(let e=0;e<30;e++){let t=s.a*s7+Math.PI+(e%10-4.5)*.24,n=Math.floor(e/10),r=s.coast(t)-14-n*11;r>6&&a(s,`cottage`,Math.sin(t)*r,Math.cos(t)*r,t+(c()-.5)*.3,1.05,l[e%l.length],.2)}for(let e=0;e<26;e++){let t=c()*6.283,n=s.coast(t)*(.55+c()*.34);a(s,e%3?`tree`:`palm`,Math.sin(t)*n,Math.cos(t)*n,t,1.2+c()*.6,5668661)}for(let e of[s,o[0],o[1],o[2]]){let t=e.a*s7+Math.PI+.35,n=e.coast(t)-3;i(`jetty`,e.x+Math.sin(t)*n,s6.sea+1.4,e.z+Math.cos(t)*n,t,1)}for(let[n,i]of r){let r=new gx(this.group,e,n,t,i.length,i.map(e=>e[5]),{from:1,mid:32});i.forEach((e,t)=>r.set(t,e[0],e[1],e[2],e[3],0,0,e[4]))}let[u,d]=[o5.find(e=>e.a===344),o5.find(e=>e.a===313)],f=new gx(this.group,e,`span`,[n,null,null],1,[0xc4452e],{from:1}),p=Math.hypot(d.x-u.x,d.z-u.z),m=(u.R*1.02+(p-u.R*1.02-d.R*1.02)/2)/p;f.set(0,u.x+(d.x-u.x)*m,s6.sea,u.z+(d.z-u.z)*m,Math.atan2(d.x-u.x,d.z-u.z),0,0,22)}update(e){let t={x:0,z:0,fx:0,fz:0},n={h:0,dx:0,dz:0},r=s6.sea,i=this.spray,a=this.heard;a.splash=a.breath=0;for(let{flock:i,list:a}of this.boats)a.forEach((a,o)=>{v5(a.path,e,t);let s=a.long*.36,c=a.wide*.6,l=wx(t.x+t.fx*s,t.z+t.fz*s,e,n).h,u=wx(t.x-t.fx*s,t.z-t.fz*s,e,n).h,d=wx(t.x+t.fz*c,t.z-t.fx*c,e,n).h,f=wx(t.x-t.fz*c,t.z+t.fx*c,e,n).h,p=a.model===`speedboat`?.09:0;i.set(o,t.x,r+(l+u+d+f)/4+(p?.15:0),t.z,Math.atan2(t.fx,t.fz),-Math.atan2(l-u,2*s)-p,Math.atan2(d-f,2*c)*.7+a.heel*(.8+.2*Math.sin(e*.6+o))*Math.sign(a.path.speed)+(p?.16*Math.sign(-a.path.speed):0)+(a.long<5?Math.sin(e*1.3+o)*.03:0),a.scale)});this.wakes.update(e);let o=i7(),s=0,c=1e9;e7.forEach(t=>{for(let l=0;l<t.n;l++){if(o7(t,l,e,o),o.air<o.long+.3){let i=r+wx(o.x,o.z,e,n).h,a=-Math.atan2(o.vy,Math.abs(t.path.speed))*(o.high>1?.95:.8);this.dolphins.set(s,o.x,i+o.y-.12,o.z,Math.atan2(o.fx,o.fz),a,o.spin,1.12+l*7%5*.07,1,t.seed*13+l),s++}let u=Math.min(1.5,.45+o.high*.32),d=l*.137+t.seed*.31;o.air<.7&&i.add(o.out.x,r+wx(o.out.x,o.out.z,e,n).h,o.out.z,u*1.3,o.air/.7,d,1);let f=o.air-o.long;if(f>-.05){let t=r+wx(o.in_.x,o.in_.z,e,n).h;if(i.add(o.in_.x,t,o.in_.z,u*2,(f+.05)/.95,d+.5,1),i.add(o.in_.x,t,o.in_.z,1.2+u*2,f/1.9,d,0),f<.05){let e=Math.hypot(o.in_.x,o.in_.z);e<c&&(c=e,a.splash=u,a.x=o.in_.x,a.z=o.in_.z)}}}}),this.dolphins.use(s),t7.forEach((o,s)=>{let c=e+s*13,l=Math.floor(c/31),u=c-l*31,d=(l+s)%3==0,f=v5(o,e,t),p=r+wx(f.x,f.z,e,n).h*.7,m=Math.atan2(f.fx,f.fz),h=-4.5,g=0,_=0;if(d&&u>17&&u<21.4){let e=u-17,t=13.2;h=-5+t*e-c7*e*e/2+1,g=-Math.atan2(t-c7*e,6)*.92,_=Sx(.4,2.4,e)*1.5}else if(u<9){let e=u/9;h=-4.5+3.9*Sx(0,.2,e)+.5*Math.sin(u*1.4)*Sx(.1,.3,e)*(1-Sx(.6,.75,e))-4.6*Sx(.78,1,e),g=Sx(.62,.95,e)*.85-(1-Sx(0,.25,e))*.2}this.whales.set(s,f.x,p+h,f.z,m,g,_,1);let v=f.x+f.fx*4,y=f.z+f.fz*4;for(let e of[1.6,4.4]){let t=(u-e)/2.4;t>0&&t<1&&(i.add(v-f.fx*(u-e)*2.6,p+.7,y-f.fz*(u-e)*2.6,3.6,t,s*.4+e,2),t<.04&&(a.breath=1,a.bx=v,a.bz=y))}if(d){let e=f.x-f.fx*(u-19.6)*2.6,t=f.z-f.fz*(u-19.6)*2.6;for(let n=0;n<4;n++)i.add(e+Math.sin(n*1.7)*2.5,p-.4,t+Math.cos(n*1.7)*2.5,6.5-n*.8,(u-19.5-n*.12)/2.2,n*.23,1);i.add(e,p,t,11,(u-19.7)/5,.4,0),i.add(e,p-.3,t,4.5,(u-17.2)/1.6,.7,1),u>19.6&&u<19.66&&(a.splash=4,a.x=e,a.z=t)}else i.add(f.x,p,f.z,7,(u-1)/9,.2,0)}),i.flush(),this.birds.forEach((t,n)=>{let r=t.w/t.r,i=t.p+e*r,a=Math.sign(r),o=Math.sin(t.a)*t.d+Math.sin(i)*t.r,s=Math.cos(t.a)*t.d+Math.cos(i)*t.r*.8;this.gulls.set(n,o,t.y+Math.sin(e*.31+t.p*3)*2.2,s,Math.atan2(Math.cos(i)*a,-Math.sin(i)*.8*a),-.05*Math.cos(e*.31+t.p*3),-.42*a,1+t.v*.3)});for(let t=0;t<2;t++)for(let n=0;n<17;n++){let r=n%2?1:-1,i=Math.ceil(n/2),a=(e*9+t*700)%1400-700,o=(t?118:206)*s7,s=Math.sin(o),c=Math.cos(o),l=t?-95:120,u=a-i*2.6,d=l+r*i*2.1;this.gulls.set(this.birds.length+t*17+n,s*u+c*d,(t?236:74)+Math.sin(e*.5+n)*.5,c*u-s*d,o,0,0,1.5)}m7.forEach(([t,n,r,,i],a)=>{let o=t*s7+i*e*.0045;this.balloons.set(a,Math.sin(o)*n,r+Math.sin(e*.13+a*1.7)*3,Math.cos(o)*n,a+e*.02*i,Math.sin(e*.4+a)*.02,Math.cos(e*.33+a)*.02,1)}),[[150,128,27,1],[205,226,31,-1]].forEach(([t,n,r,i],a)=>{let o=e*r/t*i+a*2;this.planes.set(a,Math.sin(o)*t,n+Math.sin(o*2)*12,Math.cos(o)*t*.9,Math.atan2(Math.cos(o)*i,-Math.sin(o)*.9*i),-Math.cos(o*2)*.13*i,-.42*i,1.25)}),this.mills.forEach(([t,n,i],a)=>{let o=214*s7;this.blades.set(a,t+Math.sin(o)*4.2,r+91,n+Math.cos(o)*4.2,o,0,e*.9+i,17)})}},g7=class{shared;group=new si;level={value:0};embers;constructor(e,t){this.shared=e;let n={uTime:e.uTime,uNoise:{value:t},uLevel:this.level},r=new fl({uniforms:n,vertexShader:`uniform float uTime, uLevel; varying vec3 vW; varying float vH;
        void main() { vec3 p = position; float r = length(p.xz), t = uTime * 0.32;
          float h = sin(p.x * 0.21 + t) * cos(p.z * 0.17 - t * 0.8) * 0.16 + sin(dot(p.xz, vec2(0.041, 0.057)) - t * 0.7) * 0.42 * smoothstep(12.0, 60.0, r);
          vH = h; p.y = uLevel + h; vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,fragmentShader:`uniform float uTime; uniform sampler2D uNoise; varying vec3 vW; varying float vH; ${s3}
        void main() {
          vec3 v = cameraPosition - vW; float l = length(v); v /= l; vec2 p = vW.xz; float t = uTime * 0.012;
          const mat2 A = mat2(0.829, 0.559, -0.559, 0.829);
          // The crust drifts on a slow current that bends it.
          vec2 bend = (texture2D(uNoise, p / 63.0 + t * 0.35).bg - 0.5) * 7.0; vec2 q = p + bend;
          vec4 big = texture2D(uNoise, q / 47.0 + t * vec2(0.5, 0.2)), mid = texture2D(uNoise, A * q / 15.0 - t * vec2(0.3, 0.6)), fine = texture2D(uNoise, q / 4.3 + t * 0.7); float f1 = smoothstep(140.0, 15.0, l), f2 = smoothstep(700.0, 80.0, l);
          // Cracks: thin bright lines where the net of the noise peaks, wide pools where the current pulls the crust apart.
          float net = big.a * 0.55 + mix(0.5, mid.a, f2) * 0.45 + (fine.a - 0.5) * 0.16 * f1, open = smoothstep(0.5, 0.68, big.b + (mid.b - 0.5) * 0.4);
          float heat = smoothstep(0.6 - open * 0.16, 0.8 - open * 0.12, net) * 0.85 + open * 0.42; heat *= 0.82 + 0.18 * sin(uTime * 0.9 + big.b * 30.0); heat = clamp(heat + (vH + 0.1) * 0.12, 0.0, 1.0);
          vec3 n = normalize(vec3((mid.xy - 0.5) * 0.9 * f2 + (fine.xy - 0.5) * 0.7 * f1, 1.0).xzy);
          vec3 crust = vec3(0.045, 0.026, 0.024) * (0.5 + 1.5 * fine.b) * (0.55 + 1.3 * max(dot(n, SUN), 0.0)) + vec3(0.12, 0.018, 0.004);
          vec3 glow = mix(vec3(0.75, 0.07, 0.008), vec3(2.3, 0.72, 0.075), smoothstep(0.15, 0.75, heat)); glow = mix(glow, vec3(3.1, 1.9, 0.55), smoothstep(0.78, 1.0, heat));
          vec3 c = mix(crust, glow, smoothstep(0.05, 0.42, heat)); c += skyColor(reflect(-v, n)) * 0.05 * pow(1.0 - max(dot(n, v), 0.0), 4.0) * (1.0 - heat);
          // Far off it all melts into one red glow under the haze.
          c = mix(c, vec3(0.72, 0.15, 0.03), smoothstep(200.0, 1500.0, l) * 0.8);
          gl_FragColor = vec4(mix(haze(c, vW), c, 0.45), 1.0); ${e5}
        }`}),i=[0,4];for(;i.at(-1)<60;)i.push(i.at(-1)+4);for(;i.at(-1)<8500;)i.push(i.at(-1)*1.12);let a=[],o=[];i.forEach((e,t)=>{for(let n=0;n<96;n++){let r=n/96*2*Math.PI;if(a.push(Math.sin(r)*e,0,Math.cos(r)*e),t){let e=(t-1)*96+n,r=(t-1)*96+(n+1)%96;o.push(e,e+96,r+96,e,r+96,r)}}});let s=new uo;s.setAttribute(`position`,new Ta(a,3)),s.setIndex(o);let c=new cs(s,r);c.frustumCulled=!1,c.renderOrder=.4,c.name=`lava`;let l=new Float32Array(660);for(let e=0;e<l.length;e++)l[e]=Math.random();let u=new uo;u.setAttribute(`position`,new Sa(l,3)),this.embers=new yc(u,new fl({transparent:!0,depthWrite:!1,blending:2,uniforms:{...n,uSize:{value:800}},vertexShader:`uniform float uTime, uLevel, uSize; varying float vA; void main() { float life = fract(position.y * 7.0 + uTime * (0.07 + 0.09 * position.x)); vec2 at = cameraPosition.xz + (fract(position.xz * vec2(5.3, 9.1) - cameraPosition.xz / 44.0) - 0.5) * 44.0;
        vec3 p = vec3(at.x + sin(uTime * 0.9 + position.x * 40.0) * 0.7 * life, uLevel + life * (7.0 + 12.0 * position.z), at.y + cos(uTime * 0.7 + position.z * 40.0) * 0.7 * life); vA = smoothstep(0.0, 0.08, life) * (1.0 - life) * (0.6 + 0.4 * sin(uTime * 11.0 + position.x * 90.0));
        vec4 q = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * q; gl_PointSize = clamp((0.03 + 0.05 * position.x) * uSize / max(0.4, -q.z), 1.0, 14.0); }`,fragmentShader:`varying float vA; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(2.2, 0.75, 0.12) * smoothstep(1.0, 0.2, d) * vA, 1.0); ${e5} }`})),this.embers.frustumCulled=!1,this.embers.renderOrder=8,this.group.add(c,this.embers),this.group.visible=!1}set(e,t=800){this.group.visible=e!==null;let n=this.shared.uLava.value;n.y=e===null?0:1,e!==null&&(n.x=this.level.value=e,this.embers.material.uniforms.uSize.value=t)}};function _7(e=256){let n=77,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,i=new Uint8Array(e*e*4),a=Array.from({length:34},()=>{let e=3+r()**1.6*22,t=r()*6.283,n=Math.round(Math.cos(t)*e),i=Math.round(Math.sin(t)*e);return{x:n,y:i,p:r()*6.283,s:1/Math.hypot(n,i)**.55}}).filter(e=>e.x||e.y),o=Math.sqrt(a.reduce((e,t)=>e+t.s*t.s,0)),c=Array.from({length:4096},()=>r()),u=(e,t,n,r)=>{let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,l=o*o*(3-2*o),u=s*s*(3-2*s),d=(e,t)=>c[((e%n+n)%n+r*7)%64+((t%n+n)%n+r*13)%64*64];return(d(i,a)*(1-l)+d(i+1,a)*l)*(1-u)+(d(i,a+1)*(1-l)+d(i+1,a+1)*l)*u};for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=n/e,s=t/e,c=(t*e+n)*4,l=0,d=0;for(let e of a){let t=Math.cos((r*e.x+s*e.y)*6.28319+e.p)*e.s,n=Math.hypot(e.x,e.y);l+=t*e.x/n,d+=t*e.y/n}let f=0,p=0,m=.5;for(let e=0,t=4;e<5;e++,t*=2,m*=.5)f+=u(r*t,s*t,t,e)*m,p+=(1-Math.abs(u(r*t*2%(t*2),s*t*2,Math.min(64,t*2),e+5)*2-1))*m;i[c]=Math.min(255,Math.max(0,(.5+l/o*.36)*255)),i[c+1]=Math.min(255,Math.max(0,(.5+d/o*.36)*255)),i[c+2]=f/.97*255,i[c+3]=Math.min(255,p/.97*255)}let d=new Ss(i,e,e);return d.wrapS=d.wrapT=t,d.magFilter=s,d.minFilter=l,d.generateMipmaps=!0,d.anisotropy=2,d.needsUpdate=!0,d}var v7=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function y7(e,t){let n=new fl({side:1,depthWrite:!1,uniforms:{uTime:e.uTime,uNoise:{value:t}},vertexShader:`varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = vec4(p.xy, p.w * 0.999999, p.w); }`,fragmentShader:`varying vec3 vD; uniform float uTime; uniform sampler2D uNoise; ${s3}
      float bank(vec2 p) { return textureLod(uNoise, p, 0.0).b * 0.6 + textureLod(uNoise, p * vec2(3.0, 2.7) + 0.31, 0.0).b * 0.27 + textureLod(uNoise, p * vec2(8.0, 7.1) + 0.77, 0.0).b * 0.13; }
      void main() {
        vec3 d = normalize(vD), c = skyColor(d); float s = max(dot(d, SUN), 0.0), veil = 0.0;
        if (d.y > 0.015) {
          vec2 p = d.xz / (d.y + 0.14) * 0.16 + vec2(uTime * 0.00022, 0.0); float thin = texture2D(uNoise, p * vec2(1.0, 2.3)).b * 0.6 + texture2D(uNoise, p * vec2(3.1, 5.2) + 0.4).b * 0.4;
          float w = smoothstep(0.47, 0.8, thin) * smoothstep(0.03, 0.3, d.y) * 0.62; veil = w;
          c = mix(c, mix(vec3(0.93, 0.93, 0.94), vec3(1.25, 1.02, 0.76), pow(s, 5.0)), w);
        }
        // Heaped cloud in a ring round the horizon, lit from the sun's side and gold along its edges.
        if (d.y > 0.0 && d.y < 0.42) {
          float az = atan(d.z, d.x) / 6.283185; vec2 p = vec2(az * 3.0 + uTime * 0.00007, d.y * 1.55), sun = normalize(vec2(sin(atan(SUN.z, SUN.x) - az * 6.283185) + 0.001, 0.75));
          float rise = smoothstep(0.015, 0.05, d.y) * (1.0 - smoothstep(0.05, 0.36, d.y)), n = bank(p), a = smoothstep(0.0, 0.13, n - 0.76 + rise * 0.3);
          if (a > 0.003) {
            float lit = clamp(0.5 + (n - bank(p + sun * 0.018)) * 5.5 + d.y * 0.8, 0.0, 1.0), edge = a * (1.0 - a) * 4.0;
            vec3 h = mix(mix(vec3(0.6, 0.66, 0.78), skyColor(vec3(d.x, 0.05, d.z)), 0.45), vec3(1.08, 0.98, 0.86), lit); h += vec3(1.0, 0.66, 0.34) * (pow(s, 6.0) * 0.35 + edge * pow(s, 10.0) * 1.3);
            c = mix(c, h, a * 0.86); veil = max(veil, a * 0.9);
          }
        }
        // The sun: a bright disc in a soft crown, and slow rays that fan out from it.
        vec3 side = normalize(cross(SUN, vec3(0.0, 1.0, 0.0))), top = cross(side, SUN); float ang = atan(dot(d, top), dot(d, side));
        float ray = 0.5 + 0.22 * sin(ang * 7.0 + uTime * 0.021) + 0.17 * sin(ang * 13.0 - uTime * 0.034 + 1.3) + 0.11 * sin(ang * 23.0 + uTime * 0.05 + 4.0), out_ = acos(min(s, 0.999999));
        c += vec3(1.0, 0.68, 0.34) * (ray * ray * exp(-out_ * 5.0) * 0.8 + exp(-out_ * 13.0) * 0.9) * (1.0 - veil * 0.3);
        c += vec3(1.0, 0.84, 0.55) * (smoothstep(0.034, 0.02, out_) * 9.0 + exp(-out_ * 30.0) * 3.4) * (1.0 - veil * 0.5);
        gl_FragColor = vec4(c, 1.0); ${v7}
      }`}),r=new cs(new nl(10,32,16),n);return r.frustumCulled=!1,r.renderOrder=.6,r.name=`sky`,r}var b7=[`sea`,`air`,`shore`,`city`,`nature`],x7=class{group=new si;life;lava;sea;hot=!1;view=new dc;pv=new Y;constructor(e,t){let n=_7(),r={uTime:e.uTime,uNoise:{value:n},uShore:{value:u5()}};this.life=new h7(e,t,r),this.sea=r5(e,r),this.lava=new g7(e,n),this.group.add(y7(e,n),this.sea,this.lava.group,d5(n),_5(e,t),this.life.group)}update(e){this.hot||this.life.update(e)}melt(e,t){this.lava.set(e,t);let n=e!==null;n!==this.hot&&(this.hot=n,this.sea.visible=this.life.group.visible=!n,n&&(this.life.heard.splash=this.life.heard.breath=0))}show(e,t=1){this.view.setFromProjectionMatrix(this.pv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let n of gx.all)n.show(this.view,e.position,t)}},S7=`./`,C7=new URLSearchParams(location.search).has(`debug`),w7=e=>document.getElementById(e),T7=w7(`view`),E7=10,e9=new q,t9=new q,n9=new q,r9=new q,i9=e=>e.tower.far.length+e.tower.movers.reduce((e,t)=>e+t.items.length,0)+1;(async function(){let e=new b4(T7),t=new w_({canvas:T7,antialias:!0,powerPreference:`high-performance`});t.toneMapping=7,t.toneMappingExposure=.84,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.info.autoReset=!1;let[n,r,i]=await Promise.all([S8(S7),p3(S7,Math.min(8,t.capabilities.getMaxAnisotropy())),h8(S7)]),a=new Eb,o=new c8,s=new ix(e,n.tower.height,{speed:t=>{e.sensitivity=t},volume:e=>a.setVolume(e),blur:e=>{o.strength=e}}),c=new m3,l=g3(r,c),u=new x1(n.colliders,u6()),d=new Sb(u),f=new a8(S7,u,c,t,n.tower.chunk,n.tower.count),p=Tb(xb());await f.ensure(p?.state.y??0),p&&d.resume(p);let m=new gi,h=new t8(`${S7}`,n.models),g=new Set([`climber`,...b7,...n.tower.far.filter(e=>e[2]<45).map(e=>n.models[n.tower.models[e[0]]].group)]);await Promise.all([...g].map(e=>h.load(e)));let _=h.parts(`climber`,0,0);if(!_)throw Error(`the climber did not load`);m.environment=T8(t);let v=new x8(n,h,new g8(n,i,i9(n)),l,c),y=function(){let e=new cs(new el(19,19,.09,160,1,!0),new fl({transparent:!0,depthWrite:!1,side:2,uniforms:{uA:{value:0}},vertexShader:`varying vec2 vU; varying vec3 vW; void main() { vU = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`uniform float uA; varying vec2 vU; varying vec3 vW; void main() { float d = step(0.42, fract(vU.x * 120.0)); gl_FragColor = vec4(1.0, 0.93, 0.78, d * uA * smoothstep(90.0, 20.0, length(cameraPosition - vW))); ${w8} }`}));return e.frustumCulled=!1,e.renderOrder=9,e.visible=!1,e}(),b=new u8,x=new x7(l,h);m.add(v.group,x.group,ex(l),tx(l,n.tower.height),y,b.mesh);let S=new ad(new mi(...t3),o3);S.castShadow=!0,S.shadow.mapSize.set(2048,2048),S.shadow.bias=-6e-4,S.shadow.normalBias=.035,S.shadow.radius=1.6,Object.assign(S.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:130}),S.shadow.camera.updateProjectionMatrix(),m.add(S,S.target);let C={value:1},w={value:new nr},T={value:new nr},E=e=>v3(l,e,void 0,C,w,T),D=new c4(u),O=n.models.climber.bones,k=new m2(O,_,[E(`solid`),E(`glass`),E(`decal`)],D,w);m.add(k.root);let A=new fl({transparent:!0,depthWrite:!1,uniforms:{uA:{value:0}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
varying vec3 vN, vV; void main() {
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <defaultnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
#include <project_vertex>
vN = normalize(transformedNormal); vV = -mvPosition.xyz; }`,fragmentShader:`uniform float uA; varying vec3 vN, vV; void main() { float f = 1.0 - abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vec3(1.0, 0.92, 0.78) * (0.8 + f), uA * (0.12 + 0.75 * f * f)); ${w8} }`}),ee=new m2(O,h.parts(`climber`,1,0)??_,[A,null,null],D),j=null,M=0,N=()=>j??d,P=new ub(l,h,O,D,u,w7(`tags`));m.add(P.group),k.feet.onStep=(e,t)=>{if(!z)return;let n=N().state;a.foot(n.surface,Math.min(1.3,t/6)),t>7&&b.puff(n.x,n.y,n.z,2,.5,.07)},m.add(ee.root);for(let e of ee.meshes)e.castShadow=e.receiveShadow=!1,e.renderOrder=6;let F=new e1(u,1),te=F.camera,I=()=>{let t=N().state;e.yaw=t.face,e.pitch=-.12,F.jump(t.x,t.y,t.z)};I(),p||(e.yaw=c6.face,e.pitch=.16);let ne=Math.min(devicePixelRatio,1.75),re=0,L=0,ie=16,ae=!1,R=()=>{let e=T7.clientWidth||innerWidth,n=T7.clientHeight||innerHeight;t.setPixelRatio(ne),t.setSize(e,n,!1),te.aspect=e/n,te.updateProjectionMatrix()};addEventListener(`resize`,R),new ResizeObserver(R).observe(T7),R();let oe={...v.detail},se=e=>{ie+=(e-ie)*.03,!ae&&ne<=.65&&re>60&&v.detail.near<=9&&Math.abs(ie-33.3)<1.2&&(ae=!0,re=0,ne=Math.min(devicePixelRatio,1.25),v.detail={...oe},R()),re=e>(ae?38:21)?re+1:Math.max(0,re-.5),L=e<17.4?L+1:0,re>40&&ne>.65?(ne=Math.max(.65,ne*.86),re=0,R()):re>90&&v.detail.near>9&&(v.detail={near:8,mid:24,far:48},re=0),L>1500&&ne<Math.min(devicePixelRatio,1.75)&&(ne=Math.min(devicePixelRatio,1.75,ne*1.1),L=0,R())},z=!1,ce=!1,le=performance.now(),ue=0,de=0,fe=0,pe=0,me=!1,he=0,ge=null,_e={x:d.state.x,y:d.state.y,z:d.state.z,face:d.state.face,tick:u.tick},ve=()=>{j?j.keep():wb(d.saved()),de=performance.now()+6e3},ye=()=>{if(j){if(s.open)return;j.keep(),j.party.solo&&(z=!1,j.party.held=!0,a.hush(!0)),H.show(!0),s.show(!0)}else z&&(z=!1,ve(),a.hush(!0),s.state(d.state.y>1?`Holding at ${Math.floor(d.state.y)} m`:`Ready when you are`,`Carry on`),s.show(!0))},be=()=>{(!z||j)&&(j&&(j.party.held=!1),z=!0,le=performance.now(),a.start(),a.hush(!1),s.show(!1),e.device===`keys`&&e.lock())};s.onPlay=be,e.onLock=e=>{e?s.open&&document.exitPointerLock():ye()},e.onMenu=()=>{j&&s.open?j.party.phase===`play`&&!j.party.out&&be():z?(ye(),e.locked&&document.exitPointerLock()):!s.go.disabled&&!H.open&&be()},addEventListener(`pagehide`,ve),e.guarded=()=>(!j||j.party.solo)&&N().state.y>6,addEventListener(`pointerup`,()=>a.wake()),document.addEventListener(`visibilitychange`,()=>{document.hidden||a.wake()}),T7.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),ve(),ye(),s.say(`Drawing stopped. Loading again.`,8)}),T7.addEventListener(`webglcontextrestored`,()=>location.reload()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(!j||j.party.solo)&&ye()});let xe=()=>{let e=N().state;_e.x=e.x,_e.y=e.y,_e.z=e.z,_e.face=e.face,_e.tick=u.tick},Se=0,Ce=()=>{if(j){let e=j.party;if(e.phase!==`play`)return;if(e.solo){e.start();return}e.host?performance.now()<Se?(Se=0,e.start()):(Se=performance.now()+3e3,s.say(`Once more to start again for everyone.`,3)):s.say(`Only ${e.hostName} can start everyone again.`)}else d.restart(),xe(),I(),e.pitch=.05,ee.root.visible=!1},we=t=>{xe();let r=N(),i=r.step(t),o=r.state,c=e=>Math.min(1,Math.max(0,1-e/.2));for(let t of i)if(t.type===`jump`)a.jump(o.surface),k.jump();else if(t.type===`skid`)a.slip(),F.bump(.5),b.puff(o.x,o.y,o.z,t.saved?22:9,1,.12);else if(t.type===`land`)a.land(t.surface,t.speed),t.speed>1.5&&k.land(t.speed),t.speed>4&&(F.bump(Math.min(2.6,t.speed*.13)),b.puff(o.x,o.y,o.z,Math.min(26,Math.round(t.speed*1.2)),.7+t.speed*.09,.16+t.speed*.006));else if(t.type===`foot`)a.foot(t.surface,Math.hypot(o.vx,o.vz)/5.4);else if(t.type===`grab`){let e=c(t.margin),n=r.climber.edge();a.grab(t.surface,e),k.jolt(.45+e*.55),F.bump(.35+e*1.5),b.puff(n.x+n.nx*.05,n.y,n.z+n.nz*.05,3+Math.round(e*12),.35+e*.6,.07+e*.05,.1)}else t.type===`slip`?(a.slip(),F.bump(1.2),b.puff(o.x,o.y+1.9,o.z,10,.6,.09,.1)):t.type===`mantle`?a.mantle(t.surface):t.type===`splash`?j?.party.mode===`lava`?(a.burn(),b.puff(o.x,o.y+.3,o.z,26,2,.3,3)):(a.splash(),xe(),I(),e.pitch=.05):t.type===`newrun`&&xe();if(j){let t=j.tether;for(let e of[t.before,t.after])e&&e.tug>1.2&&(a.chain(.3+e.tug/9),F.bump(Math.min(1.6,e.tug*.16)));t.dangling&&!B&&(B=!0,s.say(e.device===`touch`?`Hold Climb to go up the chain, Let out to go down.`:e.device===`pad`?`Hold A to climb the chain.`:`Hold Space to climb the chain, C to let it out.`,5))}if(o.y>n.tower.height-.6&&!me){me=!0;let e=Math.round((j?u.tick:o.run)/120);s.say(`The top. ${Math.floor(e/60)} min ${e%60} s.`,9)}o.y<n.tower.height-5&&(me=!1)},Te={x:0,y:0,z:0,face:0,mode:0,vx:0,vy:0,vz:0,done:!1},Ee=l4(),et=l4(),tt=0,nt=0,B=!1,rt=0,it=0,at=0,V=0,ot=0,H=new lx,st=w7(`heat`),U=w7(`count`),ct=w7(`crew`),lt=t=>{j||(ve(),M=u.tick);let n=j=new hb(u,t);H.party=t,H.mode=t.mode,H.busy=``;let r=t.phase;ee.root.visible=!1,ot=-3.2,it=0,t.onChange=()=>{t.phase===`lobby`&&r!==`lobby`&&(n.begin(null),xe(),I()),r=t.phase;let e=rb[t.me].rgb;T.value.set(e[0],e[1],e[2],+!t.solo),H.draw(),it=0},t.onGo=r=>{n.begin(r),xe(),I(),e.pitch=.05,ot=-3.2,V=9,t.held=!1,s.show(!1),z=!0,le=performance.now(),a.hush(!1),e.device===`keys`&&!e.locked&&(t.host?e.lock():s.say(`Click to look around with the mouse.`,5))},t.onOver=()=>{H.show(!0),s.show(!0),e.locked&&document.exitPointerLock()},t.onEnd=e=>{ut(),H.busy=``,s.state(e)},t.onSay=e=>s.say(e,5),n.begin(null),xe(),I(),z=!t.solo,le=performance.now(),t.onChange()},ut=()=>{j&&(j.keep(),j.party.stop(),j=null,P.clear(),x.melt(null),T.value.w=0,u.setTick(M),xe(),I(),s.others([],null),st.style.opacity=`0`,U.hidden=ct.hidden=!0,e.locked&&document.exitPointerLock()),z=!1,a.hush(!0),H.party=null,H.show(!1),s.state(d.state.y>1?`Holding at ${Math.floor(d.state.y)} m`:`${Math.floor(n.tower.height)} m to the top. No checkpoints.`,d.state.y>1?`Carry on`:`Climb`),s.show(!0)},dt=0,ft=async(e,t)=>{let n=++dt;a.start(),H.busy=e,H.show(!0),s.show(!0);try{let e=await t();if(n!==dt){e.stop();return}lt(e),H.show(!0)}catch(e){if(n!==dt)return;H.busy=``,H.draw(),s.state(e.message)}},pt=n.tower.height,mt=e=>{H.mode=e,H.show(!0)};s.modes[0].addEventListener(`click`,()=>mt(`chain`)),s.modes[1].addEventListener(`click`,()=>mt(`lava`)),H.onBack=()=>{dt++,H.busy=``,ut()},H.onAlone=()=>{a.start(),lt(lb.alone(`lava`,``,pt)),j.party.start(),be()},H.onOpen=()=>void ft(`Opening a party`,()=>lb.create(H.mode,sx(),pt)),H.onJoin=e=>void ft(`Joining ${e}`,()=>lb.join(e,sx(),pt)),H.onStart=()=>{a.start(),j?.party.start(),j?.party.solo&&be()},H.onMode=e=>j?.party.setMode(e),H.onResume=be;let ht=()=>{let e=sx();e&&j&&!j.party.solo&&j.party.rename(e)};document.addEventListener(`friends:ready`,ht),setInterval(ht,2500),Object.defineProperty(window,"__overhang",{value:{get room(){return j&&!j.party.solo?j.party.code:``}}});let gt=(e,t)=>{let n=j.party,r=n.solo?[]:n.order.map(t=>{let r=n.friends.get(t),i=r?r.last?.y??0:e,a=r?r.out:n.out;return[n.nameOf(t),a?`out`:r?.away?`asleep`:`${Math.max(0,Math.floor(i))} m`,rb[t].css,a]});t!==null&&r.push([`Lava`,n.out?`${Math.max(0,Math.floor(t))} m`:`${Math.max(0,Math.round(e-t))} m below`,`#ff4d14`,!1]),ct.hidden=!r.length||n.phase===`lobby`;let i=r.join(`|`);ct.dataset.k!==i&&(ct.dataset.k=i,ct.replaceChildren(...r.map(([e,t,n,r])=>{let i=document.createElement(`li`),a=document.createElement(`span`);return i.style.setProperty(`--team`,n),i.classList.toggle(`out`,r),a.textContent=t,i.append(e,a),i}))),s.others([...n.friends.values()].filter(e=>e.last&&!e.out).map(e=>({css:rb[e.id].css,y:e.last.y})),t)},_t=n=>{requestAnimationFrame(_t);let r=n-le,i=Math.min(.1,Math.max(0,r/1e3));if(le=n,e.frame(i),z){for(!document.hidden&&r<200&&se(r),e.restart&&Ce(),ue=Math.min(ue+i+(j?Math.max(-.5,Math.min(.5,j.behind*.08))*h1:0),E7*h1);ue>=h1;){if(!f.ready(N().state.y)){pe+=i,ue=0;break}let t=ge?ge(u.tick):j&&s.open?{...S1,yaw:Math.round(e.yaw*65536)%65536}:e.tick();if(!t){ge=null;break}we(t),ue-=h1}n>de&&N().state.mode===1&&ve()}e.restart=!1;let c=N(),p=c.state,_=j?.party??null,w=z?ue/h1:1,T=_e.x+(p.x-_e.x)*w,E=_e.y+(p.y-_e.y)*w,O=_e.z+(p.z-_e.z)*w,M=_e.face+o1(p.face,_e.face)*w,I=_e.tick+(u.tick-_e.tick)*w,re=_?.out&&_.phase===`play`?[..._.friends.values()].filter(e=>!e.out&&P.at(e.id)).sort((e,t)=>t.last.y-e.last.y)[0]:void 0,L=re?P.at(re.id):null;L?f.update(L.y,L.vy):f.update(p.y,p.vy);let ie=Math.hypot(p.vx,p.vz);D.part=w,p.mode===2?he+=p.stride>0&&p.time<3?0:Math.hypot(p.x-_e.x,p.z-_e.z)*w:he=0,u4(Ee,c.climber,M,e.yaw,e.pitch,he),i>0&&(z||!ce)&&(k.update(i,T,E,O,Ee),ce=!0),p.mode===5&&z&&n>nt&&(nt=n+45,b.puff(T,E,O,2,.6,.1)),s.doing(p.mode===2?`edge`:j?.tether.dangling?`chain`:`free`),L?F.update(i,L.x,L.y,L.z,L.vy,e.yaw,e.pitch,1.5,0):F.update(i,T,E,O,p.vy,e.yaw,e.pitch,p.mode===2||p.mode===3?1.7:p.mode===5?.95:1.5,p.rush),C.value=un.smoothstep(F.length,.55,1.35),k.root.visible=C.value>.02&&!_?.out;let ae=null,R=!j&&d.ghost.at(p.run+w-1,Te)&&!Te.done&&d.begun;ee.root.visible=R,R&&(ae=Te.y,(Te.mode===1||Te.mode===5)&&(tt=Te.y),tt=Math.max(tt,Te.y),Object.assign(et,{mode:Te.mode,vx:Te.vx,vy:Te.vy,vz:Te.vz,time:60,face:Te.face,fell:tt-Te.y,rush:+(Math.hypot(Te.vx,Te.vz)>7.5),mantle:.5}),i>0&&z&&ee.update(i,Te.x,Te.y,Te.z,et),A.uniforms.uA.value=.75*un.smoothstep(Math.hypot(Te.x-T,Te.y-E,Te.z-O),.5,2.2)*Math.min(1,p.run/60));let oe=L?.x??T,me=L?.y??E,ye=L?.z??O,be=e9.set(e3[2],0,-e3[0]).normalize(),xe=t9.crossVectors(n9.set(...e3),be),Se=42/2048,B=Math.round((oe*be.x+ye*be.z)/Se)*Se,H=Math.round((oe*xe.x+(me+1)*xe.y+ye*xe.z)/Se)*Se,ct=oe*e3[0]+(me+1)*e3[1]+ye*e3[2];if(S.target.position.set(0,0,0).addScaledVector(be,B).addScaledVector(xe,H).addScaledVector(n9,ct),S.position.copy(S.target.position).addScaledVector(n9,62),l.uTime.value=n/1e3%3600,x.update(l.uTime.value),j&&_){!_.solo&&n>rt&&!_.out&&!j.waiting&&(rt=n+30,_.send(j.pose())),P.update(i,_,_.out?null:{body:k,x:T,y:E,z:O,mode:p.mode},te),P.rattle>1.1&&n>at&&(at=n+90+Math.random()*160,a.chain(Math.min(.4,P.rattle*.07)));let e=_.mode===`lava`,t=_.lavaAt();ot=Math.abs(t-ot)>4?t:ot+(t-ot)*Math.min(1,i*6),x.melt(e?ot:null,innerHeight*ne/(2*Math.tan(te.fov*Math.PI/360))),st.style.opacity=e&&_.phase!==`lobby`?(.85*Math.max(0,1-Math.max(0,te.position.y-ot-1)/7)).toFixed(2):`0`,n>it&&(it=n+200,gt(p.y,e?ot:null));let r=_.phase===`play`?Math.max(-1,Math.ceil(j.wait)):-1;if(r!==V){let e=V===1&&r===0;V=r,U.hidden=!(e||r>0&&r<4),U.hidden||(U.textContent=e?`Go`:String(r),a.beep(e))}}y.visible=!j&&d.best>6&&Math.abs(d.best-p.y)<90,y.visible&&(y.position.y=d.best,y.material.uniforms.uA.value=.75*un.smoothstep(Math.abs(d.best-p.y),.3,3)),b.update(i,innerHeight*ne/(2*Math.tan(te.fov*Math.PI/360))),v.update(te,r9.set(T,E,O),I,n),x.show(te,v.detail.near/15),n>fe&&(fe=n+5e3,h.sweep(n,g)),a.frame(p.y,z?Math.hypot(ie,p.vy):0,p.mode===4||p.mode===5,Math.sin((e.yaw-.15)*2*Math.PI)),z&&(_?.mode===`lava`?a.lava(te.position.y-ot-1.5):a.around(T,E,O,e.yaw,x.life.heard,p7)),s.frame(n,_?.out?_.peak:p.y,c.best,ae),t.info.reset(),t.render(m,te),o.draw(t,te,i,T,E,O,z)};s.state(p&&d.state.y>1?`Holding at ${Math.floor(d.state.y)} m`:`${Math.floor(n.tower.height)} m to the top. No checkpoints.`,p&&d.state.y>1?`Carry on`:`Climb`),s.show(!0);let vt=S6(new URLSearchParams(location.search).get(`party`)??``);vt&&H.onJoin(vt),C7&&Object.assign(window,{__oh:{run:d,world:u,stream:f,scenery:v,follow:F,controls:e,renderer:t,lib:h,body:k,ghost:ee,blur:o,scene:m,around:x,shared:l,play:be,pause:ye,keep:ve,crew:P,card:H,get match(){return j},script:e=>{ge=e},stats:()=>({...v.stats,calls:t.info.render.calls,tris:t.info.render.triangles,geos:t.info.memory.geometries,scale:ne,usual:ie,capped:ae,stall:pe,chunks:u.loaded,groups:h.loaded,detail:v.detail.near})}}),requestAnimationFrame(_t)})().catch(e=>{console.error(e),w7(`state`).textContent=`It did not load. Check the connection and reload the page.`});