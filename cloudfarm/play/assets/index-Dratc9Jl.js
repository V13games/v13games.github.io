(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,O=1030,k=1031,te=1033,A=33776,ne=33777,j=33778,re=33779,M=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,De=37821,Oe=36492,ke=36494,Ae=36495,je=36283,Me=36284,Ne=36285,Pe=36286,Fe=2300,Ie=2301,N=2302,Le=2303,Re=2400,ze=2401,P=2402,Be=3200,Ve=`srgb`,He=`srgb-linear`,Ue=`linear`,We=`srgb`,Ge=7680,Ke=35044,qe=35048,Je=2e3;function Ye(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ze(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Qe(){let e=Ze(`canvas`);return e.style.display=`block`,e}var $e={};function et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function nt(...e){e=tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function rt(...e){e=tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function it(...e){let t=e.join(` `);t in $e||($e[t]=!0,nt(...e))}function at(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ot={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},st=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ct=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),lt=Math.PI/180,ut=180/Math.PI;function dt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ct[e&255]+ct[e>>8&255]+ct[e>>16&255]+ct[e>>24&255]+`-`+ct[t&255]+ct[t>>8&255]+`-`+ct[t>>16&15|64]+ct[t>>24&255]+`-`+ct[n&63|128]+ct[n>>8&255]+`-`+ct[n>>16&255]+ct[n>>24&255]+ct[r&255]+ct[r>>8&255]+ct[r>>16&255]+ct[r>>24&255]).toLowerCase()}function ft(e,t,n){return Math.max(t,Math.min(n,e))}function pt(e,t){return(e%t+t)%t}function mt(e,t,n){return(1-n)*e+n*t}function ht(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function gt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _t(e,t){if(t.constructor===Float32Array)return e;let n=gt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vt(e,t){if(t.constructor===Float32Array)return e;let n=gt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var F=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:nt(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bt.copy(this).projectOnVector(e),this.sub(bt)}reflect(e){return this.sub(bt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bt=new I,xt=new yt,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return it(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ct.makeScale(e,t)),this}rotate(e){return it(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ct.makeRotation(-e)),this}translate(e,t){return it(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ct.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ct=new St,wt=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tt=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Et(){let e={enabled:!0,workingColorSpace:He,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ot(e.r),e.g=Ot(e.g),e.b=Ot(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=kt(e.r),e.g=kt(e.g),e.b=kt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ue:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[He]:{primaries:t,whitePoint:r,transfer:Ue,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:r,transfer:We,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),e}var Dt=Et();function Ot(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function kt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var At,jt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{At===void 0&&(At=Ze(`canvas`)),At.width=e.width,At.height=e.height;let t=At.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=At}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ze(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ot(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ot(t[e]/255)*255):t[e]=Ot(t[e]);return{data:t,width:e.width,height:e.height}}return nt(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Mt=0,Nt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mt++}),this.uuid=dt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Pt(r[t].image)):e.push(Pt(r[t]))}else e=Pt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Pt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?jt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(nt(`Texture: Unable to serialize Texture.`),{})}var Ft=0,It=new I,Lt=class r extends st{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ft++}),this.uuid=dt(),this.name=``,this.source=new Nt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new F(0,0),this.repeat=new F(1,1),this.center=new F(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(It).x}get height(){return this.source.getSize(It).y}get depth(){return this.source.getSize(It).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nt(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=300,Lt.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zt=class extends st{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Lt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Nt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Bt=class extends zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vt=class extends Lt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ht=class extends Lt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},L=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ut.setFromMatrixColumn(e,0).length(),i=1/Ut.setFromMatrixColumn(e,1).length(),a=1/Ut.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gt,e,Kt)}lookAt(e,t,n){let r=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),qt.crossVectors(n,Yt),qt.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),qt.crossVectors(n,Yt)),qt.normalize(),Jt.crossVectors(Yt,qt),r[0]=qt.x,r[4]=Jt.x,r[8]=Yt.x,r[1]=qt.y,r[5]=Jt.y,r[9]=Yt.y,r[2]=qt.z,r[6]=Jt.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],A=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*ee+s*A+c*M,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*ee+d*A+f*M,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*ee+h*A+g*M,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*ee+y*A+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ut.set(r[0],r[1],r[2]).length(),o=Ut.set(r[4],r[5],r[6]).length(),s=Ut.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Wt.copy(this);let c=1/a,l=1/o,u=1/s;return Wt.elements[0]*=c,Wt.elements[1]*=c,Wt.elements[2]*=c,Wt.elements[4]*=l,Wt.elements[5]*=l,Wt.elements[6]*=l,Wt.elements[8]*=u,Wt.elements[9]*=u,Wt.elements[10]*=u,t.setFromRotationMatrix(Wt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Je,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ut=new I,Wt=new L,Gt=new I(0,0,0),Kt=new I(1,1,1),qt=new I,Jt=new I,Yt=new I,Xt=new L,Zt=new yt,Qt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ft(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:nt(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zt.setFromEuler(this),this.setFromQuaternion(Zt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER=`XYZ`;var $t=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},en=0,tn=new I,nn=new yt,rn=new L,an=new I,on=new I,sn=new I,cn=new yt,ln=new I(1,0,0),un=new I(0,1,0),dn=new I(0,0,1),fn={type:`added`},pn={type:`removed`},mn={type:`childadded`,child:null},hn={type:`childremoved`,child:null},gn=class e extends st{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=dt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new I,n=new Qt,r=new yt,i=new I(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new L},normalMatrix:{value:new St}}),this.matrix=new L,this.matrixWorld=new L,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $t,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.multiply(nn),this}rotateOnWorldAxis(e,t){return nn.setFromAxisAngle(e,t),this.quaternion.premultiply(nn),this}rotateX(e){return this.rotateOnAxis(ln,e)}rotateY(e){return this.rotateOnAxis(un,e)}rotateZ(e){return this.rotateOnAxis(dn,e)}translateOnAxis(e,t){return tn.copy(e).applyQuaternion(this.quaternion),this.position.add(tn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ln,e)}translateY(e){return this.translateOnAxis(un,e)}translateZ(e){return this.translateOnAxis(dn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?an.copy(e):an.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),on.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(on,an,this.up):rn.lookAt(an,on,this.up),this.quaternion.setFromRotationMatrix(rn),r&&(rn.extractRotation(r.matrixWorld),nn.setFromRotationMatrix(rn),this.quaternion.premultiply(nn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(rt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fn),mn.child=e,this.dispatchEvent(mn),mn.child=null):rt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fn),mn.child=e,this.dispatchEvent(mn),mn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,e,sn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,cn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};gn.DEFAULT_UP=new I(0,1,0),gn.DEFAULT_MATRIX_AUTO_UPDATE=!0,gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var R=class extends gn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},_n={type:`move`},vn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new R,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new R,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new R,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_n)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new R;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},bn={h:0,s:0,l:0},xn={h:0,s:0,l:0};function Sn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ve){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=pt(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Sn(i,r,e+1/3),this.g=Sn(i,r,e),this.b=Sn(i,r,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ve){function n(t){t!==void 0&&parseFloat(t)<1&&nt(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:nt(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);nt(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ve){let n=yn[e.toLowerCase()];return n===void 0?nt(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}copyLinearToSRGB(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ve){return Dt.workingToColorSpace(Cn.copy(this),e),Math.round(ft(Cn.r*255,0,255))*65536+Math.round(ft(Cn.g*255,0,255))*256+Math.round(ft(Cn.b*255,0,255))}getHexString(e=Ve){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,r=Cn.g,i=Cn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=Ve){Dt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,r=Cn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(bn),this.setHSL(bn.h+e,bn.s+t,bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bn),e.getHSL(xn);let n=mt(bn.h,xn.h,t),r=mt(bn.s,xn.s,t),i=mt(bn.l,xn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new z;z.NAMES=yn;var wn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new z(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Tn=class extends gn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},En=new I,Dn=new I,On=new I,kn=new I,An=new I,jn=new I,Mn=new I,Nn=new I,Pn=new I,Fn=new I,In=new Rt,Ln=new Rt,Rn=new Rt,zn=class e{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),En.subVectors(e,t),r.cross(En);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){En.subVectors(r,t),Dn.subVectors(n,t),On.subVectors(e,t);let a=En.dot(En),o=En.dot(Dn),s=En.dot(On),c=Dn.dot(Dn),l=Dn.dot(On),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,kn)!==null&&kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,kn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,kn.x),s.addScaledVector(a,kn.y),s.addScaledVector(o,kn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return In.setScalar(0),Ln.setScalar(0),Rn.setScalar(0),In.fromBufferAttribute(e,t),Ln.fromBufferAttribute(e,n),Rn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(In,i.x),a.addScaledVector(Ln,i.y),a.addScaledVector(Rn,i.z),a}static isFrontFacing(e,t,n,r){return En.subVectors(n,t),Dn.subVectors(e,t),En.cross(Dn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),En.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;An.subVectors(r,n),jn.subVectors(i,n),Nn.subVectors(e,n);let s=An.dot(Nn),c=jn.dot(Nn);if(s<=0&&c<=0)return t.copy(n);Pn.subVectors(e,r);let l=An.dot(Pn),u=jn.dot(Pn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(An,a);Fn.subVectors(e,i);let f=An.dot(Fn),p=jn.dot(Fn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(jn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Mn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Mn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(An,a).addScaledVector(jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Hn):Hn.fromBufferAttribute(r,t),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Un.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Un.copy(e.boundingBox)),Un.applyMatrix4(e.matrixWorld),this.union(Un)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xn),Zn.subVectors(this.max,Xn),Wn.subVectors(e.a,Xn),Gn.subVectors(e.b,Xn),Kn.subVectors(e.c,Xn),qn.subVectors(Gn,Wn),Jn.subVectors(Kn,Gn),Yn.subVectors(Wn,Kn);let t=[0,-qn.z,qn.y,0,-Jn.z,Jn.y,0,-Yn.z,Yn.y,qn.z,0,-qn.x,Jn.z,0,-Jn.x,Yn.z,0,-Yn.x,-qn.y,qn.x,0,-Jn.y,Jn.x,0,-Yn.y,Yn.x,0];return!er(t,Wn,Gn,Kn,Zn)||(t=[1,0,0,0,1,0,0,0,1],!er(t,Wn,Gn,Kn,Zn))?!1:(Qn.crossVectors(qn,Jn),t=[Qn.x,Qn.y,Qn.z],er(t,Wn,Gn,Kn,Zn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new I,new I,new I,new I,new I,new I,new I,new I],Hn=new I,Un=new Bn,Wn=new I,Gn=new I,Kn=new I,qn=new I,Jn=new I,Yn=new I,Xn=new I,Zn=new I,Qn=new I,$n=new I;function er(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){$n.fromArray(e,a);let o=i.x*Math.abs($n.x)+i.y*Math.abs($n.y)+i.z*Math.abs($n.z),s=t.dot($n),c=n.dot($n),l=r.dot($n);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var tr=new I,nr=new F,rr=0,ir=class extends st{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ke,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:gt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix4(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyNormalMatrix(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.transformDirection(e),this.setXYZ(t,tr.x,tr.y,tr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_t(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vt(e,this.array):Math.round(e*t)}},ar=class extends ir{constructor(e,t,n){super(new Uint16Array(e),t,n)}},or=class extends ir{constructor(e,t,n){super(new Uint32Array(e),t,n)}},sr=class extends ir{constructor(e,t,n){super(new Float32Array(e),t,n)}},cr=new Bn,lr=new I,ur=new I,dr=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?cr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ur.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(ur)),this.expandByPoint(lr.copy(e.center).sub(ur))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fr=0,pr=new L,mr=new gn,hr=new I,gr=new Bn,_r=new Bn,vr=new I,yr=class e extends st{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=dt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ye(e)?or:ar)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new St().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pr.makeRotationFromQuaternion(e),this.applyMatrix4(pr),this}rotateX(e){return pr.makeRotationX(e),this.applyMatrix4(pr),this}rotateY(e){return pr.makeRotationY(e),this.applyMatrix4(pr),this}rotateZ(e){return pr.makeRotationZ(e),this.applyMatrix4(pr),this}translate(e,t,n){return pr.makeTranslation(e,t,n),this.applyMatrix4(pr),this}scale(e,t,n){return pr.makeScale(e,t,n),this.applyMatrix4(pr),this}lookAt(e){return mr.lookAt(e),mr.updateMatrix(),this.applyMatrix4(mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new sr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&nt(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gr.setFromBufferAttribute(n),this.morphTargetsRelative?(vr.addVectors(this.boundingBox.min,gr.min),this.boundingBox.expandByPoint(vr),vr.addVectors(this.boundingBox.max,gr.max),this.boundingBox.expandByPoint(vr)):(this.boundingBox.expandByPoint(gr.min),this.boundingBox.expandByPoint(gr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new I,1/0);else if(e){let n=this.boundingSphere.center;if(gr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_r.setFromBufferAttribute(n),this.morphTargetsRelative?(vr.addVectors(gr.min,_r.min),gr.expandByPoint(vr),vr.addVectors(gr.max,_r.max),gr.expandByPoint(vr)):(gr.expandByPoint(_r.min),gr.expandByPoint(_r.max))}gr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)vr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(vr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)vr.fromBufferAttribute(a,t),o&&(hr.fromBufferAttribute(e,t),vr.add(hr)),r=Math.max(r,n.distanceToSquared(vr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ir(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new I,s[e]=new I;let l=new I,u=new I,d=new I,f=new F,p=new F,m=new F,h=new I,g=new I;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new I,b=new I,x=new I,S=new I;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ir(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new I,i=new I,a=new I,o=new I,s=new I,c=new I,l=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vr.fromBufferAttribute(e,t),vr.normalize(),e.setXYZ(t,vr.x,vr.y,vr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ir(a,r,i)}if(this.index===null)return nt(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},br=new I,xr=new I,Sr=new St,Cr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=br.subVectors(n,t).cross(xr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(br),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sr.getNormalMatrix(e),r=this.coplanarPoint(br).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wr=0,Tr=class extends st{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=dt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ge,this.stencilZFail=Ge,this.stencilZPass=Ge,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?nt(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Cr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new F().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new F().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Er=new I,Dr=new I,Or=new I,kr=new I,Ar=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Er.copy(this.origin).addScaledVector(this.direction,t),Er.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Dr.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(Dr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=kr.dot(this.direction),s=-kr.dot(Or),c=kr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Dr).addScaledVector(Or,d),f}intersectSphere(e,t){if(e.radius<0)return null;Er.subVectors(e.center,this.origin);let n=Er.dot(this.direction),r=Er.dot(Er)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Er)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,te,A,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,te=_,A=v):(S=l,C=c,T=f,E=d,ee=h,O=m,te=v,A=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,te=v,A=g):(S=s,C=l,T=u,E=f,ee=p,O=h,te=g,A=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,te=g,A=_):(S=c,C=s,T=d,E=u,ee=m,O=p,te=_,A=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=ee-j*k,se=O-re*k,ce=te-j*ne,le=A-re*ne,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=M*(ue*D+de*k+fe*ne);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jr=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mr=new L,Nr=new Ar,Pr=new dr,Fr=new I,Ir=new I,Lr=new I,Rr=new I,zr=new I,Br=new I,Vr=new I,Hr=new I,Ur=class extends gn{constructor(e=new yr,t=new jr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Br.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(zr.fromBufferAttribute(s,e),a?Br.addScaledVector(zr,r):Br.addScaledVector(zr.sub(t),r))}t.add(Br)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(i),Nr.copy(e.ray).recast(e.near),Pr.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Pr,Fr)===null||Nr.origin.distanceToSquared(Fr)>(e.far-e.near)**2)||(Mr.copy(i).invert(),Nr.copy(e.ray).applyMatrix4(Mr),(n.boundingBox===null||Nr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Gr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Gr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Gr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Gr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Wr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Hr.copy(s),Hr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Hr);return l<n.near||l>n.far?null:{distance:l,point:Hr.clone(),object:e}}function Gr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ir),e.getVertexPosition(c,Lr),e.getVertexPosition(l,Rr);let u=Wr(e,t,n,r,Ir,Lr,Rr,Vr);if(u){let e=new I;zn.getBarycoord(Vr,Ir,Lr,Rr,e),i&&(u.uv=zn.getInterpolatedAttribute(i,s,c,l,e,new F)),a&&(u.uv1=zn.getInterpolatedAttribute(a,s,c,l,e,new F)),o&&(u.normal=zn.getInterpolatedAttribute(o,s,c,l,e,new I),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new I,materialIndex:0};zn.getNormal(Ir,Lr,Rr,t.normal),u.face=t,u.barycoord=e}return u}var Kr=class extends Lt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qr=class extends ir{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jr=new L,Yr=new L,Xr=[],Zr=new Bn,Qr=new L,$r=new Ur,ei=new dr,ti=class extends Ur{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Qr)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),Zr.copy(e.boundingBox).applyMatrix4(Jr),this.boundingBox.union(Zr)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Jr),ei.copy(e.boundingSphere).applyMatrix4(Jr),this.boundingSphere.union(ei)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ei.copy(this.boundingSphere),ei.applyMatrix4(n),e.ray.intersectsSphere(ei)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Jr),Yr.multiplyMatrices(n,Jr),$r.matrixWorld=Yr,$r.raycast(e,Xr);for(let e=0,n=Xr.length;e<n;e++){let n=Xr[e];n.instanceId=i,n.object=this,t.push(n)}Xr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ni=new dr,ri=new F(.5,.5),ii=new I,ai=class{constructor(e=new Cr,t=new Cr,n=new Cr,r=new Cr,i=new Cr,a=new Cr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Je,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(e){return ni.center.set(0,0,0),ni.radius=.7071067811865476+ri.distanceTo(e.center),ni.applyMatrix4(e.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ii.x=r.normal.x>0?e.max.x:e.min.x,ii.y=r.normal.y>0?e.max.y:e.min.y,ii.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ii)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oi=new L,si=class e{constructor(){this.coordinateSystem=Je,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];oi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ai),n[e].setFromProjectionMatrix(oi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ai),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ci=class extends Lt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends Lt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ui=class extends li{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},di=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class e extends yr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new sr(c,3)),this.setAttribute(`normal`,new sr(l,3)),this.setAttribute(`uv`,new sr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new I;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pi=class e extends yr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new sr(u,3)),this.setAttribute(`normal`,new sr(d,3)),this.setAttribute(`uv`,new sr(f,2));function _(){let a=new I,_=new I,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new F,m=new I,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class e extends yr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new sr(i,3)),this.setAttribute(`normal`,new sr(i.slice(),3)),this.setAttribute(`uv`,new sr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new I,r=new I,i=new I;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new I;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new I;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new I,t=new I,n=new I,r=new I,o=new F,s=new F,c=new F;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},hi=class e extends mi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},gi=class e extends yr{constructor(e=[new F(0,-.5),new F(.5,0),new F(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new I,d=new F,f=new I,p=new I,m=new I,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new sr(a,3)),this.setAttribute(`uv`,new sr(o,2)),this.setAttribute(`normal`,new sr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},_i=class e extends yr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new sr(p,3)),this.setAttribute(`normal`,new sr(m,3)),this.setAttribute(`uv`,new sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vi=class e extends yr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new I,p=new F;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new sr(s,3)),this.setAttribute(`normal`,new sr(c,3)),this.setAttribute(`uv`,new sr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},yi=class e extends yr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new I,d=new I,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new sr(p,3)),this.setAttribute(`normal`,new sr(m,3)),this.setAttribute(`uv`,new sr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},bi=class e extends yr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new I,f=new I,p=new I;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new sr(c,3)),this.setAttribute(`normal`,new sr(l,3)),this.setAttribute(`uv`,new sr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ci(i))i.isRenderTargetTexture?(nt(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ci(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Si(e){let t={};for(let n=0;n<e.length;n++){let r=xi(e[n]);for(let e in r)t[e]=r[e]}return t}function Ci(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ti(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dt.workingColorSpace}var Ei={clone:xi,merge:Si},Di=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Oi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Di,this.fragmentShader=Oi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xi(e.uniforms),this.uniformsGroups=wi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new I().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new St().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new L().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ai=class extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ji=class extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new F(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Mi=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Be,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ni=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Fi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ii=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Li=class extends Ii{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Re,endingEnd:Re}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ze:i=e,o=2*t-n;break;case P:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ze:a=e,s=2*n-t;break;case P:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ri=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},zi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class extends Ii{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ui(n,t,g,y,r);i[p]=Vi(x,o,_,b,m)}return i}};function Vi(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Hi(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ui(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Vi(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Hi(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Wi=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Pi(t,this.TimeBufferType),this.values=Pi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pi(e.times,Array),values:Pi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Fi(e.settings)&&(n.settings={inTangents:Pi(e.settings.inTangents,Array),outTangents:Pi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ri(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Li(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fe:t=this.InterpolantFactoryMethodDiscrete;break;case Ie:t=this.InterpolantFactoryMethodLinear;break;case N:t=this.InterpolantFactoryMethodSmooth;break;case Le:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return nt(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fe;case this.InterpolantFactoryMethodLinear:return Ie;case this.InterpolantFactoryMethodSmooth:return N;case this.InterpolantFactoryMethodBezier:return Le}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Fi(this.settings)&&(Gi(this.settings.inTangents,e),Gi(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Fi(this.settings)&&(Ki(this.settings.inTangents,e),Ki(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(rt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){rt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){rt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Xe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){rt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===N,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Fi(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Gi(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ki(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Wi.prototype.ValueTypeName=``,Wi.prototype.TimeBufferType=Float32Array,Wi.prototype.ValueBufferType=Float32Array,Wi.prototype.DefaultInterpolation=Ie;var qi=class extends Wi{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName=`bool`,qi.prototype.ValueBufferType=Array,qi.prototype.DefaultInterpolation=Fe,qi.prototype.InterpolantFactoryMethodLinear=void 0,qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}};Ji.prototype.ValueTypeName=`color`;var Yi=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}};Yi.prototype.ValueTypeName=`number`;var Xi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Zi=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Xi(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName=`quaternion`,Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Wi{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName=`string`,Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=Fe,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}};$i.prototype.ValueTypeName=`vector`;var ea=class extends gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ta=class extends ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},na=new L,ra=new I,ia=new I,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new F(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new L,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ai,this._frameExtents=new F(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ra.setFromMatrixPosition(e.matrixWorld),t.position.copy(ra),ia.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ia),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(na,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oa=new I,sa=new yt,ca=new I,la=class extends gn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new L,this.projectionMatrix=new L,this.projectionMatrixInverse=new L,this.coordinateSystem=Je,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oa,sa,ca),ca.x===1&&ca.y===1&&ca.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,sa,ca.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(oa,sa,ca),ca.x===1&&ca.y===1&&ca.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,sa,ca.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ua=new I,da=new F,fa=new F,pa=class extends la{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ut*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ut*2*Math.atan(Math.tan(lt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ua.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ua.x,ua.y).multiplyScalar(-e/ua.z),ua.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ua.x,ua.y).multiplyScalar(-e/ua.z)}getViewSize(e,t){return this.getViewBounds(e,da,fa),t.subVectors(fa,da)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ma=class extends la{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ha=class extends aa{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new ha}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_a=class extends yr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},va=-90,ya=1,ba=class extends gn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pa(va,ya,e,t);r.layers=this.layers,this.add(r);let i=new pa(va,ya,e,t);i.layers=this.layers,this.add(i);let a=new pa(va,ya,e,t);a.layers=this.layers,this.add(a);let o=new pa(va,ya,e,t);o.layers=this.layers,this.add(o);let s=new pa(va,ya,e,t);s.layers=this.layers,this.add(s);let c=new pa(va,ya,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xa=class extends pa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ca.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ca(){this._document.hidden===!1&&this.reset()}var wa=`\\[\\]\\.:\\/`,Ta=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ea=`[^\\[\\]\\.:\\/]`,Da=`[^`+wa.replace(`\\.`,``)+`]`,Oa=`((?:WC+[\\/:])*)`.replace(`WC`,Ea),ka=`(WCOD+)?`.replace(`WCOD`,Da),Aa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ea),ja=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ea),Ma=RegExp(`^`+Oa+ka+Aa+ja+`$`),Na=[`material`,`materials`,`bones`,`map`],Pa=class{constructor(e,t,n){let r=n||Fa.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Fa=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ta,``)}static parseTrackName(e){let t=Ma.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Na.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){nt(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){rt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){rt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){rt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){rt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){rt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){rt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){rt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){rt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){rt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){rt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fa.Composite=Pa,Fa.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Fa.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Fa.prototype.GetterByBindingType=[Fa.prototype._getValue_direct,Fa.prototype._getValue_array,Fa.prototype._getValue_arrayElement,Fa.prototype._getValue_toArray],Fa.prototype.SetterByBindingTypeAndVersioning=[[Fa.prototype._setValue_direct,Fa.prototype._setValue_direct_setNeedsUpdate,Fa.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fa.prototype._setValue_array,Fa.prototype._setValue_array_setNeedsUpdate,Fa.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fa.prototype._setValue_arrayElement,Fa.prototype._setValue_arrayElement_setNeedsUpdate,Fa.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fa.prototype._setValue_fromArray,Fa.prototype._setValue_fromArray_setNeedsUpdate,Fa.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ia=new L,La=class{constructor(e,t,n=0,r=1/0){this.ray=new Ar(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new $t,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ia.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ia),this}intersectObject(e,t=!0,n=[]){return za(e,this,n,t),n.sort(Ra),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)za(e[r],this,n,t);return n.sort(Ra),n}};function Ra(e,t){return e.distance-t.distance}function za(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)za(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ba(e,t,n,r){let i=Va(r);switch(n){case S:return e*t;case D:case ee:return e*t/i.components*i.byteLength;case O:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case A:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case M:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Oe:case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Va(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?nt(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ha(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ua(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Wa={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},B={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Ga={basic:{uniforms:Si([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:Wa.meshbasic_vert,fragmentShader:Wa.meshbasic_frag},lambert:{uniforms:Si([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:Wa.meshlambert_vert,fragmentShader:Wa.meshlambert_frag},phong:{uniforms:Si([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Wa.meshphong_vert,fragmentShader:Wa.meshphong_frag},standard:{uniforms:Si([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wa.meshphysical_vert,fragmentShader:Wa.meshphysical_frag},toon:{uniforms:Si([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new z(0)}}]),vertexShader:Wa.meshtoon_vert,fragmentShader:Wa.meshtoon_frag},matcap:{uniforms:Si([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:Wa.meshmatcap_vert,fragmentShader:Wa.meshmatcap_frag},points:{uniforms:Si([B.points,B.fog]),vertexShader:Wa.points_vert,fragmentShader:Wa.points_frag},dashed:{uniforms:Si([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wa.linedashed_vert,fragmentShader:Wa.linedashed_frag},depth:{uniforms:Si([B.common,B.displacementmap]),vertexShader:Wa.depth_vert,fragmentShader:Wa.depth_frag},normal:{uniforms:Si([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:Wa.meshnormal_vert,fragmentShader:Wa.meshnormal_frag},sprite:{uniforms:Si([B.sprite,B.fog]),vertexShader:Wa.sprite_vert,fragmentShader:Wa.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wa.background_vert,fragmentShader:Wa.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Wa.backgroundCube_vert,fragmentShader:Wa.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wa.cube_vert,fragmentShader:Wa.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wa.equirect_vert,fragmentShader:Wa.equirect_frag},distance:{uniforms:Si([B.common,B.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wa.distance_vert,fragmentShader:Wa.distance_frag},shadow:{uniforms:Si([B.lights,B.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:Wa.shadow_vert,fragmentShader:Wa.shadow_frag}};Ga.physical={uniforms:Si([Ga.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Wa.meshphysical_vert,fragmentShader:Wa.meshphysical_frag};var Ka={r:0,b:0,g:0},qa=new L,Ja=new St;Ja.set(-1,0,0,0,1,0,0,0,1);function Ya(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Ur(new fi(1,1,1),new ki({name:`BackgroundCubeMaterial`,uniforms:xi(Ga.backgroundCube.uniforms),vertexShader:Ga.backgroundCube.vertexShader,fragmentShader:Ga.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qa.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ja),l.material.toneMapped=Dt.getTransfer(i.colorSpace)!==We,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Ur(new _i(2,2),new ki({name:`BackgroundMaterial`,uniforms:xi(Ga.background.uniforms),vertexShader:Ga.background.vertexShader,fragmentShader:Ga.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(i.colorSpace)!==We,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ka,Ti(e)),n.buffers.color.setClear(Ka.r,Ka.g,Ka.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Xa(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Za(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Qa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(nt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&nt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&nt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function $a(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Cr,s=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eo=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ci(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fi(5,5,5),i=new ki({name:`CubemapFromEquirect`,uniforms:xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Ur(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ba(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},to=256,no=3,ro=20,io=256,ao=16,oo=3,so=new I,co=new z,lo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ba(1,10,null),this._boxMesh=new Ur(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=so}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(co));let h=new ba(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_o(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=go(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(to,ht(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?to:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uo(e,!1,!1),n=Math.log2(e)-no;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_o()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=go()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=po(),this._integrationMaterial=mo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ao);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-oo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(io*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ho());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function uo(e,t,n){return new eo(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:He,depthBuffer:n})}function fo(e,t,n){return new ki({name:e,uniforms:t,vertexShader:Wa.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function po(){return fo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${io}u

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
	`)}function mo(){return fo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ao}},`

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
	`)}function ho(){return fo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ro}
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
	`)}function go(){return fo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _o(){return fo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new eo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new lo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new lo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function yo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&it(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?or:ar)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function xo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function So(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:rt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Co(e,t,n){let r=new WeakMap,i=new Rt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Vt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new F(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function wo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var To={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Eo(e,t,n,r,i,a){let o=new Bt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yr;u.setAttribute(`position`,new sr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new sr([0,2,0,0,2,0],2));let d=new Ai({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ur(u,d),p=new ma(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Bt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new li(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Dt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=To[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Do=new Lt,Oo=new li(1,1),ko=new ui(1),Ao=new Vt,jo=new Ht,Mo=new ci,No=[],Po=[],Fo=new Float32Array(16),Io=new Float32Array(9),Lo=new Float32Array(4);function Ro(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=No[i];if(a===void 0&&(a=new Float32Array(i),No[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function zo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Bo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Vo(e,t){let n=Po[t];n===void 0&&(n=new Int32Array(t),Po[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ho(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Uo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zo(n,t))return;e.uniform2fv(this.addr,t),Bo(n,t)}}function Wo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(zo(n,t))return;e.uniform3fv(this.addr,t),Bo(n,t)}}function Go(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zo(n,t))return;e.uniform4fv(this.addr,t),Bo(n,t)}}function Ko(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bo(n,t)}else{if(zo(n,r))return;Lo.set(r),e.uniformMatrix2fv(this.addr,!1,Lo),Bo(n,r)}}function qo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bo(n,t)}else{if(zo(n,r))return;Io.set(r),e.uniformMatrix3fv(this.addr,!1,Io),Bo(n,r)}}function Jo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bo(n,t)}else{if(zo(n,r))return;Fo.set(r),e.uniformMatrix4fv(this.addr,!1,Fo),Bo(n,r)}}function Yo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Xo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zo(n,t))return;e.uniform2iv(this.addr,t),Bo(n,t)}}function Zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zo(n,t))return;e.uniform3iv(this.addr,t),Bo(n,t)}}function Qo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zo(n,t))return;e.uniform4iv(this.addr,t),Bo(n,t)}}function $o(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zo(n,t))return;e.uniform2uiv(this.addr,t),Bo(n,t)}}function ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zo(n,t))return;e.uniform3uiv(this.addr,t),Bo(n,t)}}function ns(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zo(n,t))return;e.uniform4uiv(this.addr,t),Bo(n,t)}}function rs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function is(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?rs(Oo):Do,n.setTexture2D(t||a,i)}function as(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||jo,i)}function os(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?rs(ko):Mo,n.setTextureCube(t||a,i)}function ss(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ao,i)}function cs(e){switch(e){case 5126:return Ho;case 35664:return Uo;case 35665:return Wo;case 35666:return Go;case 35674:return Ko;case 35675:return qo;case 35676:return Jo;case 5124:case 35670:return Yo;case 35667:case 35671:return Xo;case 35668:case 35672:return Zo;case 35669:case 35673:return Qo;case 5125:return $o;case 36294:return es;case 36295:return ts;case 36296:return ns;case 35678:case 36198:case 36298:case 36306:case 35682:return is;case 35679:case 36299:case 36307:return as;case 35680:case 36300:case 36308:case 36293:return os;case 36289:case 36303:case 36311:case 36292:return ss}}function ls(e,t){e.uniform1fv(this.addr,t)}function us(e,t){let n=Ro(t,this.size,2);e.uniform2fv(this.addr,n)}function ds(e,t){let n=Ro(t,this.size,3);e.uniform3fv(this.addr,n)}function fs(e,t){let n=Ro(t,this.size,4);e.uniform4fv(this.addr,n)}function ps(e,t){let n=Ro(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ms(e,t){let n=Ro(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hs(e,t){let n=Ro(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gs(e,t){e.uniform1iv(this.addr,t)}function _s(e,t){e.uniform2iv(this.addr,t)}function vs(e,t){e.uniform3iv(this.addr,t)}function ys(e,t){e.uniform4iv(this.addr,t)}function bs(e,t){e.uniform1uiv(this.addr,t)}function xs(e,t){e.uniform2uiv(this.addr,t)}function Ss(e,t){e.uniform3uiv(this.addr,t)}function Cs(e,t){e.uniform4uiv(this.addr,t)}function ws(e,t,n){let r=this.cache,i=t.length,a=Vo(n,i);zo(r,a)||(e.uniform1iv(this.addr,a),Bo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?rs(Oo):Do;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ts(e,t,n){let r=this.cache,i=t.length,a=Vo(n,i);zo(r,a)||(e.uniform1iv(this.addr,a),Bo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||jo,a[e])}function Es(e,t,n){let r=this.cache,i=t.length,a=Vo(n,i);zo(r,a)||(e.uniform1iv(this.addr,a),Bo(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?rs(ko):Mo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ds(e,t,n){let r=this.cache,i=t.length,a=Vo(n,i);zo(r,a)||(e.uniform1iv(this.addr,a),Bo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ao,a[e])}function Os(e){switch(e){case 5126:return ls;case 35664:return us;case 35665:return ds;case 35666:return fs;case 35674:return ps;case 35675:return ms;case 35676:return hs;case 5124:case 35670:return gs;case 35667:case 35671:return _s;case 35668:case 35672:return vs;case 35669:case 35673:return ys;case 5125:return bs;case 36294:return xs;case 36295:return Ss;case 36296:return Cs;case 35678:case 36198:case 36298:case 36306:case 35682:return ws;case 35679:case 36299:case 36307:return Ts;case 35680:case 36300:case 36308:case 36293:return Es;case 36289:case 36303:case 36311:case 36292:return Ds}}var ks=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cs(t.type)}},As=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Os(t.type)}},js=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ms=/(\w+)(\])?(\[|\.)?/g;function Ns(e,t){e.seq.push(t),e.map[t.id]=t}function Ps(e,t,n){let r=e.name,i=r.length;for(Ms.lastIndex=0;;){let a=Ms.exec(r),o=Ms.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ns(n,l===void 0?new ks(s,e,t):new As(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new js(s),Ns(n,e)),n=e}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ps(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Is(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ls=37297,Rs=0;function zs(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Bs=new St;function Vs(e){Dt._getMatrix(Bs,Dt.workingColorSpace,e);let t=`mat3( ${Bs.elements.map(e=>e.toFixed(4))} )`;switch(Dt.getTransfer(e)){case Ue:return[t,`LinearTransferOETF`];case We:return[t,`sRGBTransferOETF`];default:return nt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zs(e.getShaderSource(t),r)}return i}function Us(e,t){let n=Vs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ws={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gs(e,t){let n=Ws[t];return n===void 0?(nt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ks=new I;function qs(){return Dt.getLuminanceCoefficients(Ks),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ks.x.toFixed(4)}, ${Ks.y.toFixed(4)}, ${Ks.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Js(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zs).join(`
`)}function Ys(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xs(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zs(e){return e!==``}function Qs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $s(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ec=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(e){return e.replace(ec,nc)}function nc(e,t){let n=Wa[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tc(n)}var rc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(e){return e.replace(rc,ac)}function ac(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function oc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var sc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function cc(e){return sc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var lc={302:`ENVMAP_MODE_REFRACTION`};function uc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:lc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var dc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:dc[e.combine]||`ENVMAP_BLENDING_NONE`}function pc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=cc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=uc(n),d=fc(n),f=Js(n),p=Ys(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zs).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zs).join(`
`),g.length>0&&(g+=`
`)):(h=[oc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zs).join(`
`),g=[oc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Wa.tonemapping_pars_fragment,n.toneMapping===0?``:Gs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Wa.colorspace_pars_fragment,Us(`linearToOutputTexel`,n.outputColorSpace),qs(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zs).join(`
`)),o=tc(o),o=Qs(o,n),o=$s(o,n),s=tc(s),s=Qs(s,n),s=$s(s,n),o=ic(o),s=ic(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Is(i,i.VERTEX_SHADER,v),x=Is(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Hs(i,b,`vertex`),n=Hs(i,x,`fragment`);rt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):nt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Fs(i,m),w=Xs(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ls)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rs++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var mc=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gc(e),t.set(e,n)),n}},gc=class{constructor(e){this.id=mc++,this.code=e,this.usedTimes=0}};function _c(e){return e===1030||e===37490||e===36285}function vc(e,t,n,r,i,a){let o=new $t,s=new hc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&nt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=Ga[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,j=!!i.map,re=!!i.matcap,M=!!b,ie=M&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,De=ve&&!!i.iridescenceThicknessMap,Oe=ye&&!!i.sheenColorMap,ke=ye&&!!i.sheenRoughnessMap,Ae=!!i.specularMap,je=!!i.specularColorMap,Me=!!i.specularIntensityMap,Ne=be&&!!i.transmissionMap,Pe=be&&!!i.thicknessMap,Fe=!!i.gradientMap,Ie=!!i.alphaMap,N=i.alphaTest>0,Le=!!i.alphaHash,Re=!!i.extensions,ze=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ze=e.toneMapping);let P=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Be={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:re,envMap:M,envMapMode:M&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?P.length-1:null,envMapSize:ie?P[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&_c(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:ye,sheenColorMap:Oe,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:je,specularIntensityMap:Me,transmission:be,transmissionMap:Ne,thicknessMap:Pe,gradientMap:Fe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ie,alphaTest:N,alphaHash:Le,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:De&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ke&&p(i.sheenRoughnessMap.channel),specularMapUv:Ae&&p(i.specularMap.channel),specularColorMapUv:je&&p(i.specularColorMap.channel),specularIntensityMapUv:Me&&p(i.specularIntensityMap.channel),transmissionMapUv:Ne&&p(i.transmissionMap.channel),thicknessMapUv:Pe&&p(i.thicknessMap.channel),alphaMapUv:Ie&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Ie),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&Dt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Re&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Re&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ga[t];n=Ei.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new pc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function yc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||bc),r.length>1&&r.sort(t||xc),i.length>1&&i.sort(t||xc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Cc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Sc,e.set(t,[i])):n>=r.length?(i=new Sc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function wc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new I,color:new z};break;case`SpotLight`:n={position:new I,direction:new I,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new I,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new I,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=n,n}}}function Tc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ec=0;function Dc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Oc(e){let t=new wc,n=Tc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new I);let i=new I,a=new L,o=new L;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Dc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Ec++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function kc(e){let t=new Oc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ac(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new kc(e),t.set(n,[a])):r>=i.length?(a=new kc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var jc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mc=`uniform sampler2D shadow_pass;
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
}`,Nc=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Pc=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Fc=new L,Ic=new I,Lc=new I;function Rc(e,t,n){let i=new ai,a=new F,s=new F,c=new Rt,l=new Mi,u=new Ni,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:jc,fragmentShader:Mc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new yr;y.setAttribute(`position`,new ir(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ur(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(nt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){nt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){nt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Bt(a.x,a.y,{format:O,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new li(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new eo(a.x),p.map.depthTexture=new ui(a.x,m)):(p.map=new Bt(a.x,a.y),p.map.depthTexture=new li(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ic.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ic),Lc.copy(e.position),Lc.add(Nc[t]),e.up.copy(Pc[t]),e.lookAt(Lc),e.updateMatrixWorld(),n.makeTranslation(-Ic.x,-Ic.y,-Ic.z),Fc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Fc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Bt(a.x,a.y,{format:O,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function zc(e,t){function n(){let t=!1,n=new Rt,r=null,i=new Rt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ot[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=j>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Rt().fromArray(ae),ce=new Rt().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),de(e.CULL_FACE),ve(0);function de(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(de(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:rt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:rt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:rt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function Se(t){t!==O&&(ne&&e.lineWidth(t),O=t)}function Ce(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+A-1),M!==t&&(e.activeTexture(t),M=t)}function Ee(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+A-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function De(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Ie(){try{e.texImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function N(){try{e.texImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function ze(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function P(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Be(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ve(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:de,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:Ie,texImage3D:N,pixelStorei:Re,getParameter:Le,updateUBOMapping:Be,uniformBlockBinding:Ve,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:ze,viewport:P,reset:He}}function Bc(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new F,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ze(`canvas`)}function ee(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),nt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&nt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(e){l.generateMipmap(e)}function te(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function A(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];nt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||nt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ue:Dt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ne(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,nt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ue(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&oe(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let de=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(e,t){let n=f.get(e);if(e.isVideoTexture&&je(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)nt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)nt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function me(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Ce(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let he={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ge={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},_e={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ve(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&nt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,he[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,he[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,he[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ge[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ge[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,_e[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ye(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ie),re(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=fe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=be(r.start,t.width,4),c=be(n.start,t.width,4);r.start<=o+1&&s===c&&be(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function Se(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ye(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Dt.getPrimaries(Dt.workingColorSpace),n=t.colorSpace===``?null:Dt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=ee(t.image,!1,p.maxTextureSize);e=Me(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=A(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ve(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=j(t,e);if(t.isDepthTexture)u=ne(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&xe(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Ba(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else nt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?nt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Ba(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ne(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ne(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);O(t)&&t.mipmapsAutoUpdate===!0&&k(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n){if(t.image.length!==6)return;let r=ye(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Dt.getPrimaries(Dt.workingColorSpace),o=t.colorSpace===``?null:Dt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=ee(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Me(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=A(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=j(t,h);ve(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=ne(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?nt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ne(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}O(t)&&t.mipmapsAutoUpdate===!0&&k(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function we(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=A(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ae(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,ke(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Te(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ne(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Ae(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,ke(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,ke(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=A(i.internalFormat,a,o,i.normalized,i.colorSpace);Ae(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,ke(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,ke(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ee(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?me(t.depthTexture,0):pe(t.depthTexture,0);let o=i.__webglTexture,s=ke(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Ae(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)Ae(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ee(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ee(t.__webglFramebuffer[0],e,0):Ee(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Te(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Te(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Oe=[];function ke(e){return Math.min(p.maxSamples,e.samples)}function Ae(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function je(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Dt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&nt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):rt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=de;return e>=p.maxTextures&&nt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=pe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Se(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=me,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&we(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&De(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ae),re(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ae(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=A(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=ke(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Te(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ve(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)we(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else we(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);O(t)?k(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ve(o,r),we(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),O(r)&&k(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ve(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)we(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else we(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);O(t)?k(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&De(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(O(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ae(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Oe.length=0,Oe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Oe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Oe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ae,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function Vc(e,t){function n(n,r=``){let i,a=Dt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Hc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uc=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new di(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ki({vertexShader:Hc,fragmentShader:Uc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ur(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends st{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Wc,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new F,O=null,k=null,te=new pa;te.viewport=new Rt;let A=new pa;A.viewport=new Rt;let ne=[te,A],j=new xa,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new vn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new vn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new vn,C[e]=t),t.getHandSpace()};function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&nt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&nt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Bt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new li(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Bt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=A.near=te.near=t,j.far=A.far=te.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,A.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new pa,o.layers.enable(n),o.viewport=new Rt,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new di,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let de=new Ha;de.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Kc=new L,qc=new St;qc.set(-1,0,0,0,1,0,0,0,1);function Jc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ti(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Kc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(qc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Yc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?nt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):nt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Xc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zc=null;function Qc(){return Zc===null&&(Zc=new Kr(Xc,16,16,O,g),Zc.name=`DFG_LUT`,Zc.minFilter=o,Zc.magFilter=o,Zc.wrapS=t,Zc.wrapT=t,Zc.generateMipmaps=!1,Zc.needsUpdate=!0),Zc}var $c=class{constructor(e={}){let{canvas:t=Qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([te,k,ee]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,ne=[],j=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=Ve;let le=0,ue=0,de=null,fe=-1,pe=null,me=new Rt,he=new Rt,ge=null,_e=new z(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new Rt(0,0,ye,be),Te=new Rt(0,0,ye,be),Ee=!1,De=new ai,Oe=new si,ke=!1,Ae=!1,je=new L,Me=new I,Ne=new Rt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function Ie(){return de===null?xe:1}let N=n;function Le(e,n){return t.getContext(e,n)}let Re,ze,P,Be,He,Ue,We,Ge,Ke,qe,Ye,Xe,Ze,$e,tt,it,ot,st,ct,lt,ut,dt,ft;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ht,!1),t.addEventListener(`webglcontextrestored`,gt,!1),t.addEventListener(`webglcontextcreationerror`,_t,!1),N===null){let t=`webgl2`;if(N=Le(t,e),N===null)throw Le(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}pt()}catch(e){throw t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),rt(`WebGLRenderer: `+e.message),e}function pt(){Re=new yo(N),Re.init(),ut=new Vc(N,Re),ze=new Qa(N,Re,e,ut),P=new zc(N,Re),ze.reversedDepthBuffer&&h&&P.buffers.depth.setReversed(!0),oe=N.createFramebuffer(),se=N.createFramebuffer(),ce=N.createFramebuffer(),Be=new So(N),He=new yc,Ue=new Bc(N,Re,P,He,ze,ut,Be),We=new vo(M),Ge=new Ua(N),dt=new Xa(N,Ge),Ke=new bo(N,Ge,Be,dt),qe=new wo(N,Ke,Ge,dt,Be),st=new Co(N,ze,Ue),tt=new $a(He),Ye=new vc(M,We,Re,ze,dt,tt),Xe=new Jc(M,He),Ze=new Cc,$e=new Ac(Re),ot=new Ya(M,We,P,qe,x,s),it=new Rc(M,qe,ze),ft=new Yc(N,Be,ze,P),ct=new Za(N,Re,Be),lt=new xo(N,Re,Be),Be.programs=Ye.programs,M.capabilities=ze,M.extensions=Re,M.properties=He,M.renderLists=Ze,M.shadowMap=it,M.state=P,M.info=Be}S!==1009&&(re=new Eo(S,t.width,t.height,o,r,i));let mt=new Gc(M,N);this.xr=mt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Re.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){mt.isPresenting?nt(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)rt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){nt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(Ie()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=C.has(t)}if(e){let e=de.texture.type,t=w.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferuiv(N.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferiv(N.COLOR,0,E))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),ot.dispose(),Ze.dispose(),$e.dispose(),Ue.dispose(),He.dispose(),We.dispose(),qe.dispose(),Ke.dispose(),dt.dispose(),ft.dispose(),Ye.dispose(),mt.dispose(),mt.removeEventListener(`sessionstart`,Ct),mt.removeEventListener(`sessionend`,wt),Tt.stop()};function ht(e){e.preventDefault(),et(`WebGLRenderer: Context Lost.`),ie=!0}function gt(){et(`WebGLRenderer: Context Restored.`),ie=!1;let e=Be.autoReset,t=it.enabled,n=it.autoUpdate,r=it.needsUpdate,i=it.type;pt(),Be.autoReset=e,it.enabled=t,it.autoUpdate=n,it.needsUpdate=r,it.type=i}function _t(e){rt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vt(e){let t=e.target;t.removeEventListener(`dispose`,vt),F(t)}function F(e){yt(e),He.remove(e)}function yt(e){let t=He.get(e).programs;t!==void 0&&(t.forEach(function(e){Ye.releaseProgram(e)}),e.isShaderMaterial&&Ye.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Pe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Lt(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dt.setup(i,r,s,n,c);let h,g=ct;if(c!==null&&(h=Ge.get(c),g=lt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Ie()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Ie()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(Re.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ge.get(c).bytesPerElement:1,o=He.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function bt(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),ke===!0&&tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Nt(e,t,r),e.side=0,e.needsUpdate=!0,Nt(e,t,r),e.side=2):Nt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),A=$e.get(n),A.init(t),j.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ae!==null&&ae.updateLights(A.state.lightsArray),Ae=this.localClippingEnabled,ke=tt.init(this.clippingPlanes,Ae),ke===!0&&tt.setGlobalState(this.clippingPlanes,t),ae!==null&&it.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];bt(o,n,t,e),r.add(o)}else bt(i,n,t,e),r.add(i)}}),A=j.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=He.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Re.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let xt=null;function St(e){xt&&xt(e)}function Ct(){Tt.stop()}function wt(){Tt.start()}let Tt=new Ha;Tt.setAnimationLoop(St),typeof self<`u`&&Tt.setContext(self),this.setAnimationLoop=function(e){xt=e,mt.setAnimationLoop(e),e===null?Tt.stop():Tt.start()},mt.addEventListener(`sessionstart`,Ct),mt.addEventListener(`sessionend`,wt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){rt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=mt.enabled===!0&&mt.isPresenting===!0,r=re!==null&&(de===null||n)&&re.begin(M,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(t),t=mt.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,de),A=$e.get(e,j.length),A.init(t),A.state.textureUnits=Ue.getTextureUnits(),j.push(A),je.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Oe.setFromArrayCamera(t):De.setFromProjectionMatrix(je,Je,t.reversedDepth),Ae=this.localClippingEnabled,ke=tt.init(this.clippingPlanes,Ae),O=Ze.get(e,ne.length),O.init(),ne.push(O),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&Et(e,t,-1/0,M.sortObjects)}Et(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(A.state.lightsArray),M.sortObjects===!0&&O.sort(Se,Ce),Fe=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Fe&&ot.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),ke===!0&&tt.beginShadows();let i=A.state.shadowsArray;if(it.render(i,e,t),ke===!0&&tt.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)kt(n,r,e,i[t]);Fe&&ot.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ot(O,e,n,n.viewport)}}else r.length>0&&kt(n,r,e,t),Fe&&ot.render(e),Ot(O,e,t)}de!==null&&ue===0&&(Ue.updateMultisampleRenderTarget(de),Ue.updateRenderTargetMipmap(de)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),dt.resetDefaultState(),fe=-1,pe=null,j.pop(),j.length>0?(A=j[j.length-1],Ue.setTextureUnits(A.state.textureUnits),ke===!0&&tt.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,ne.pop(),O=ne.length>0?ne[ne.length-1]:null,ae!==null&&ae.renderEnd()};function Et(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ne.setFromMatrixPosition(e.matrixWorld).applyMatrix4(je);let i=qe.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Ne.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Oe:De;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=qe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ne.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ne.copy(e.boundingSphere.center)),Ne.applyMatrix4(e.matrixWorld).applyMatrix4(je)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Ne.z,s,t)}}else a.visible&&O.push(e,i,a,n,Ne.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Et(i[e],t,n,r)}function Ot(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),ke===!0&&tt.setGlobalState(M.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&At(i,t,n),a.length>0&&At(a,t,n),o.length>0&&At(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function kt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Re.has(`EXT_color_buffer_half_float`)||Re.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Bt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ze.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(_e),ve=M.getClearAlpha(),ve<1&&M.setClearColor(0xffffff,.5),M.clear(),Fe&&ot.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),ke===!0&&tt.setGlobalState(M.clippingPlanes,r),At(e,n,r),Ue.updateMultisampleRenderTarget(a),Ue.updateRenderTargetMipmap(a),Re.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,jt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ue.updateMultisampleRenderTarget(a),Ue.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),M.toneMapping=f}function At(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&jt(o,t,n,s,l,c)}}function jt(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Mt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Nt(e,t,n){t.isScene!==!0&&(t=Pe);let r=He.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Ye.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Ye.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=We.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return It(e,s),d}else s.uniforms=Ye.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=Ye.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tt.uniform),It(e,s),r.needsLights=Vt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Mt(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Pt(e,t,n,r,i){let a=He.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Nt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Ft(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fs.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function It(e,t){let n=He.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Lt(e,t,n,r,i){t.isScene!==!0&&(t=Pe),Ue.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?M.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Dt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=We.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=He.get(r),y=A.state.lights;if(ke===!0&&(Ae===!0||e!==pe)){let t=e===pe&&r.id===fe;tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tt.numPlanes||v.numIntersection!==tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Mt(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Pt(r,t,i,s,h):Nt(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),ee=v.uniforms;if(P.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,Me.setFromMatrixPosition(e.matrixWorld)),ze.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,Ue),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,Ue),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,Ue),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,Ue)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,Ue))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,Ue),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,Ue),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,Ue));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&st.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=Qc()),w){if(E.setValue(N,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&zt(ee,T),a&&r.fog===!0&&Xe.refreshFogUniforms(ee,a),Xe.refreshMaterialUniforms(ee,r,xe,be,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}Fs.upload(N,Ft(v),ee,Ue)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fs.upload(N,Ft(v),ee,Ue),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ft.update(n,S),ft.bind(n,S)}}return S}function zt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Vt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=He.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),He.get(e.texture).__webglTexture=t,He.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=He.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=He.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)Ue.setupRenderTarget(e);else if(o.__hasExternalTextures)Ue.rebindTextures(e,He.get(e.texture).__webglTexture,He.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&He.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ue.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=He.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ue.useMultisampledRTT(e)===!1?He.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=oe),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=He.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=He.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=He.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function Ht(e){let t=He.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ze.textureFormatReadable(e.format),t.__typeReadable=ze.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=He.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=Ht(o);if(u.__formatReadable===!1){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,ut.convert(c),ut.convert(l),a)}finally{let e=de===null?null:He.get(de).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=He.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=Ht(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,ut.convert(l),ut.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=de===null?null:He.get(de).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await at(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ue.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ut.convert(t.format),_=ut.convert(t.type),v;t.isData3DTexture?(Ue.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ue.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(Ue.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=He.get(e),r=He.get(t),h=He.get(n.__renderTarget),g=He.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||He.has(e)){let n=He.get(e),r=He.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,se),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){He.get(e).__webglFramebuffer===void 0&&Ue.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ue.setTextureCube(e,0):e.isData3DTexture?Ue.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ue.setTexture2DArray(e,0):Ue.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,P.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Je}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}},V={cream:0xe8dfcc,creamShade:0xc4b79e,creamEdge:0xf7f1e6,orange:0xe06d28,orangeShade:0xb3511b,orangeEdge:0xf39050,joint:3882307,jointDark:2500396,jointLight:5922149,steel:0xc9ced5,steelDark:9080985,chip:0xa6aab0,rust:9195310,rubber:2763053,glass:857629,glowCyan:9434111,glowAmber:0xffb347,glowRed:0xff4d3d,glowGreen:0x9dff7a,glowWhite:0xffffff,water:8378111,wet:2894404,grass:7320668,grassDark:5741391,grassLight:9685868,dirt:0x9c6b47,dirtDark:7227954,dirtLight:0xb4825a,rock:9406333,rockDark:7038064,rockDeep:5130848,moss:8232527,root:5913642,petalLavender:0xb9a7f0,petalWhite:0xf4f0ff,petalYellow:0xffd45a,skyTop:6253212,skyHorizon:0xa9aedb,skyDeep:6976170,fog:9278924,cloudLit:0xfbf1f3,cloudMid:0xc3bdef,cloudShadow:8489420,cloudWarm:0xffc9bd,hemiSky:0x9aa8e8,hemiGround:0xc49a74,sun:0xffd6a3},el={main:V.cream,mainShade:V.creamShade,edge:V.creamEdge,accent:V.orange,accentShade:V.orangeShade,accentEdge:V.orangeEdge,glow:V.glowCyan,glowSecondary:V.glowAmber},tl=3.2,nl={paint:new ji({vertexColors:!0,roughness:.72,metalness:.08,flatShading:!0}),steel:new ji({vertexColors:!0,roughness:.32,metalness:.9}),joint:new ji({vertexColors:!0,roughness:.55,metalness:.45,flatShading:!0}),rubber:new ji({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0}),glass:new ji({vertexColors:!0,roughness:.06,metalness:.3}),glow:new jr({vertexColors:!0,color:new z(tl,tl,tl)}),ground:new ji({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0})},rl=Object.fromEntries(Object.keys(nl).filter(e=>e!==`glow`).map(e=>{let t=nl[e];return[e,[t.roughness,t.metalness,+!!t.flatShading]]})),il=new class extends ji{constructor(){super({vertexColors:!0,roughness:1,metalness:0}),this.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 surface;
varying vec3 vSurface;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
	vSurface = surface;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSurface;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vSurface.x;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = vSurface.y;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
	vec3 solidFlat = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) );
	if ( vSurface.z > 0.5 ) { normal = solidFlat; nonPerturbedNormal = solidFlat; }`)}}customProgramCacheKey(){return`solid`}};function al(e){nl.glow.color.setScalar(tl*e)}var ol=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`]);function sl(e){return e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement}var cl=class{down=new Set;pressed=new Set;wheelAccum=0;lastWheelStep=0;pendingZoom=0;pointerX=0;pointerY=0;pointerInside=!1;pointerMovedAt=-1e9;clicked=!1;stickX=0;stickY=0;constructor(e){window.addEventListener(`keydown`,e=>{sl(e.target)||(ol.has(e.code)&&e.preventDefault(),e.repeat||this.pressed.add(e.code),this.down.add(e.code))}),window.addEventListener(`keyup`,e=>this.down.delete(e.code)),window.addEventListener(`blur`,()=>this.down.clear()),e.addEventListener(`wheel`,e=>this.onWheel(e),{passive:!1}),e.addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(this.pointerX=e.clientX,this.pointerY=e.clientY,this.pointerInside=!0,this.pointerMovedAt=performance.now())}),e.addEventListener(`pointerleave`,e=>{e.pointerType!==`touch`&&(this.pointerInside=!1)}),e.addEventListener(`pointerdown`,e=>{e.pointerType!==`touch`&&(this.pointerX=e.clientX,this.pointerY=e.clientY,this.pointerInside=!0,e.button===0&&(this.clicked=!0))})}onWheel(e){e.preventDefault();let t=e.deltaMode===1?33:e.deltaMode===2?400:1;this.wheelAccum+=e.deltaY*t;let n=performance.now();Math.abs(this.wheelAccum)>=60&&n-this.lastWheelStep>110&&(this.pendingZoom+=Math.sign(this.wheelAccum),this.wheelAccum=0,this.lastWheelStep=n)}isDown(e){return this.down.has(e)}wasPressed(e){return this.pressed.has(e)}axisX(){let e=this.isDown(`KeyD`)||this.isDown(`ArrowRight`)?1:0,t=this.isDown(`KeyA`)||this.isDown(`ArrowLeft`)?1:0;return Math.max(-1,Math.min(1,e-t+this.stickX))}axisY(){let e=this.isDown(`KeyW`)||this.isDown(`ArrowUp`)?1:0,t=this.isDown(`KeyS`)||this.isDown(`ArrowDown`)?1:0;return Math.max(-1,Math.min(1,e-t+this.stickY))}press(e){this.down.has(e)||this.pressed.add(e),this.down.add(e)}release(e){this.down.delete(e)}tap(e,t){this.pointerX=e,this.pointerY=t,this.pointerInside=!0,this.pointerMovedAt=performance.now(),this.clicked=!0}zoomStep(e){this.pendingZoom+=e}consumeZoom(){let e=this.pendingZoom;return this.pendingZoom=0,e}wasClicked(){return this.clicked}endFrame(){this.pressed.clear(),this.clicked=!1}};function ll(e){let t=performance.now(),n=0,r=i=>{let a=Math.max(0,(i-t)/1e3);t=i;let o=Math.min(a,.05);n+=o,e(o,n,a),requestAnimationFrame(r)};return requestAnimationFrame(r),(t,r=1/60)=>{for(let i=0;i<t;i++)n+=r,e(r,n,r)}}var ul=Math.PI/180,H=Math.PI*2;function dl(e,t,n,r){return t+(e-t)*Math.exp(-n*r)}function fl(e){return e=(e+Math.PI)%H,e<0&&(e+=H),e-Math.PI}function pl(e,t,n,r){return e+fl(t-e)*(1-Math.exp(-n*r))}function ml(e,t,n){return e<t?t:e>n?n:e}function hl(e,t,n){let r=ml((n-e)/(t-e),0,1);return r*r*(3-2*r)}var gl=[{id:`carrot`,name:`Gulerod`,growTime:10,yield:2,price:4,unlockCost:0,color:0xf08a2c},{id:`lettuce`,name:`Salat`,growTime:16,yield:2,price:7,unlockCost:0,color:9426522},{id:`tomato`,name:`Tomat`,growTime:22,yield:3,price:12,unlockCost:120,color:0xe8453a},{id:`corn`,name:`Majs`,growTime:30,yield:3,price:30,unlockCost:450,color:0xf5cf3f},{id:`pumpkin`,name:`Græskar`,growTime:40,yield:2,price:110,unlockCost:1400,color:0xf2952f},{id:`glowberry`,name:`Lysbær`,growTime:50,yield:4,price:140,unlockCost:3500,color:7332863},{id:`melon`,name:`Krystalmelon`,growTime:65,yield:1,price:1400,unlockCost:8e3,color:0xb59bff}].map((e,t)=>({...e,index:t})),_l=Object.fromEntries(gl.map(e=>[e.id,e])),vl=[{id:`speed`,tab:`robot`,name:`Gåhastighed`,desc:`Hurtigere ben og stempler`,unit:`m/s`,values:[4,4.6,5.2,5.8,6.4,7],prices:[50,150,400,900,1800],workshopFrom:3},{id:`harvest`,tab:`robot`,name:`Høstetid`,desc:`Hurtigere kloarm pr. bed`,unit:`s`,values:[.9,.7,.55,.4,.3,.2],prices:[60,180,500,1100,2200],workshopFrom:3},{id:`carry`,tab:`robot`,name:`Bæreevne`,desc:`Stk. pr. slot i rygkurven`,unit:`stk`,values:[1,2,3,4,5],prices:[150,500,1400,3e3],workshopFrom:3},{id:`slots`,tab:`inventory`,name:`Inventar-slots`,desc:`Flere pladser i rygkurven`,unit:`slots`,values:[4,6,8,12,16,20,25,30,35,40],prices:[25,60,140,280,500,850,1400,2200,3200]},{id:`shopLevel`,tab:`shop`,name:`Butiksniveau`,desc:`Højere priser, flere kunder, flere ved disken`,unit:``,values:[1,2,3,4,5],prices:[250,900,2500,6e3]},{id:`shelf`,tab:`shop`,name:`Hylde-slots`,desc:`Flere kasser på hylderne`,unit:`kasser`,values:[4,6,8,10,12,16,20,24],prices:[40,120,280,550,1e3,1800,3e3]},{id:`queue`,tab:`shop`,name:`Kø-pladser`,desc:`Flere kunder kan vente`,unit:`pladser`,values:[2,3,4,5,6,8],prices:[100,300,800,1800,3500]},{id:`island`,tab:`island`,name:`Udvid øen`,desc:`Ny ring: flere bede og byggepladser`,unit:`ring`,values:[0,1,2,3,4,5,6,7,8,9],prices:[150,450,1200,2800,6e3,12e3,22e3,38e3,6e4]},{id:`droneCount`,tab:`auto`,name:`Antal droner`,desc:`Flere høste-droner på dokken`,unit:`droner`,values:[1,2,3,4,6],prices:[1800,4200,9e3,16e3],needs:`dock`,dockFrom:3},{id:`droneSpeed`,tab:`auto`,name:`Dronefart`,desc:`Kraftigere rotorer: hurtigere ture`,unit:`×`,values:[1,1.2,1.4,1.6,1.8],prices:[900,2400,5200,1e4],needs:`dock`},{id:`droneCap`,tab:`auto`,name:`Dronekurv`,desc:`Flere afgrøder pr. tur`,unit:`stk`,values:[4,6,8,12],prices:[1200,3400,8e3],needs:`dock`},{id:`replant`,tab:`auto`,name:`Genplant`,desc:`Dronerne sår samme afgrøde igen efter høst`,unit:``,values:[0,1],prices:[6e3],needs:`dock`},{id:`sprinklerPower`,tab:`auto`,name:`Sprinkler-tryk`,desc:`Mere vand: hurtigere vækst inden for rækkevidden`,unit:`×`,values:[1.25,1.4,1.6],prices:[2500,7e3],needs:`sprinkler`},{id:`sprinklerRange`,tab:`auto`,name:`Sprinkler-rækkevidde`,desc:`Længere stråler: flere bede pr. sprinkler`,unit:`m`,values:[3,4.5,6],prices:[2e3,6500],needs:`sprinkler`}],yl=Object.fromEntries(vl.map(e=>[e.id,e])),bl=40;function xl(e){return Math.round(25*1.12**Math.min(e,bl)+300*Math.max(0,e-bl))}var Sl=[{type:`storage`,name:`Lager`,desc:`Siloer bag butikken`,prices:[350,1200,3200],maxCount:1,effects:[`+4 hylde-slots, aflevering ×1,5`,`+8 hylde-slots, aflevering ×2`,`+12 hylde-slots, aflevering ×3`]},{type:`greenhouse`,name:`Drivhus`,desc:`Vækst-felt for nære bede`,prices:[600,1400,3500],maxCount:2,secondPrice:1400,effects:[`Vækst ×1,4 inden for 2 fliser`,`Vækst ×1,7 inden for 2 fliser`,`Vækst ×2,0 inden for 2 fliser`]},{type:`workshop`,name:`Værksted`,desc:`Låser robot-opgraderinger op`,prices:[800,2500,6e3],maxCount:1,effects:[`Robot-trin 3 låst op`,`Robot-trin 4 låst op`,`Robot-trin 5 låst op`]},{type:`tower`,name:`Kundetårn`,desc:`Landingsplads og beacon`,prices:[1200,3500,8e3],maxCount:1,effects:[`Kunder ×1,3, +1 landing`,`Kunder ×1,6, +2 landinger, Crawler`,`Kunder ×2,0, +3 landinger, Hauler`]},{type:`dock`,name:`Drone-dok`,desc:`Landingsfelter og ladestation til høste-droner`,prices:[2500,9e3],maxCount:1,effects:[`3 landingsfelter og 1 høste-drone`,`6 landingsfelter (op til 6 droner)`]},{type:`power`,name:`Kraftværk`,desc:`Global fart på alt`,prices:[1e4,2e4],maxCount:1,effects:[`Alt ×1,15 hurtigere`,`Alt ×1,3 hurtigere`]}],Cl=Object.fromEntries(Sl.map(e=>[e.type,e])),wl=[0,4,8,12],Tl=[1,1.5,2,3],El=[1,1.4,1.7,2],Dl=[1,1.3,1.6,2],Ol=[1,1.15,1.3],kl={storage:4.5,greenhouse:3.3,workshop:3.8,tower:6.4,dock:1.6,power:4};function Al(e){return Math.round(350*1.22**e)}var jl=[{kind:`lamp`,name:`Lysmast`,price:60},{kind:`sign`,name:`Skilt`,price:120},{kind:`antenna`,name:`Antennemast`,price:200},{kind:`solar`,name:`Solblomst`,price:300},{kind:`radar`,name:`Radarskål`,price:500},{kind:`turbine`,name:`Vindturbine`,price:800}],Ml=Object.fromEntries(jl.map(e=>[e.kind,e])),U=class{state;constructor(e){this.state=e|0}next(){this.state=this.state+0x6d2b79f5|0;let e=this.state;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}pick(e){return e[Math.floor(this.next()*e.length)]}},Nl=[7.5,10,12.5,15,18,21,25,29,34,40],Pl=Nl.length-1,Fl=1.4,Il=.9,Ll=1.6,Rl=class{phases;constructor(e=1337){let t=new U(e);this.phases=[t.range(0,H),t.range(0,H),t.range(0,H)]}phasesForShader(){return[...this.phases]}edgeNoise(e){let[t,n,r]=this.phases;return .5*Math.sin(3*e+t)+.3*Math.sin(5*e+n)+.2*Math.sin(9*e+r)}outlineRadius(e,t){return Nl[t]*2+Fl+Il*this.edgeNoise(e)}walkRadius(e,t){return this.outlineRadius(e,t)-.85}maxOutline(e){return Nl[e]*2+Fl+Il}minOutline(e){return Nl[e]*2+Fl-Il}isTileLand(e,t,n){for(let r=0;r<4;r++){let i=e*2+(r&1?1:-1),a=t*2+(r&2?1:-1);if(Math.hypot(i,a)>this.outlineRadius(Math.atan2(a,i),n)-Ll)return!1}return!0}tiles(e){let t=[],n=Math.ceil(Nl[e])+1;for(let r=-n;r<=n;r++)for(let i=-n;i<=n;i++)this.isTileLand(r,i,e)&&t.push({gx:r,gz:i});return t}},zl=Object.fromEntries([{id:`seedCarrot`,kind:`seed`,name:`Kæmpe-gulerod`,desc:`+1 gulerod pr. høst`,price:900,effect:{crop:`carrot`,yield:1}},{id:`seedLettuce`,kind:`seed`,name:`Lyn-salat`,desc:`Salat vokser 30 % hurtigere`,price:1200,effect:{crop:`lettuce`,growth:1.3}},{id:`seedTomato`,kind:`seed`,name:`Rødglød-tomat`,desc:`+1 tomat pr. høst`,price:2400,effect:{crop:`tomato`,yield:1}},{id:`seedCorn`,kind:`seed`,name:`Guldkolbe-majs`,desc:`+1 majs pr. høst`,price:6e3,effect:{crop:`corn`,yield:1}},{id:`seedPumpkin`,kind:`seed`,name:`Tøndegræskar`,desc:`+1 græskar pr. høst`,price:14e3,effect:{crop:`pumpkin`,yield:1}},{id:`seedGlowberry`,kind:`seed`,name:`Neonbær`,desc:`Lysbær vokser 30 % hurtigere`,price:22e3,effect:{crop:`glowberry`,growth:1.3}},{id:`seedMelon`,kind:`seed`,name:`Prisme-melon`,desc:`Krystalmeloner vokser 25 % hurtigere`,price:4e4,effect:{crop:`melon`,growth:1.25}},{id:`turboLegs`,kind:`tool`,name:`Turbo-ben`,desc:`Robotten går 12 % hurtigere`,price:2e3,effect:{walk:1.12}},{id:`doubleClaw`,kind:`tool`,name:`Dobbeltklo`,desc:`Høster 25 % hurtigere`,price:3500,effect:{harvest:.75}},{id:`magnetBasket`,kind:`tool`,name:`Magnetkurv`,desc:`Når bedene en halv meter længere væk`,price:5e3,effect:{reach:.5}},{id:`sidePouch`,kind:`tool`,name:`Sidetaske`,desc:`+2 inventar-slots`,price:4500,effect:{slots:2}},{id:`pressureNozzles`,kind:`tool`,name:`Højtryks-dyser`,desc:`Sprinklere når 1 m længere`,price:9e3,effect:{sprinklerRange:1}},{id:`droneBatteries`,kind:`tool`,name:`Drone-batterier`,desc:`Dronerne flyver 20 % hurtigere`,price:12e3,effect:{droneSpeed:1.2}},{id:`droneBasketXL`,kind:`tool`,name:`Dronekurv XL`,desc:`+2 pladser i hver dronekurv`,price:16e3,effect:{droneCap:2}},{id:`customerWhistle`,kind:`tool`,name:`Kundefløjte`,desc:`Kunder kommer 15 % oftere`,price:2e4,effect:{spawn:1.15}},{id:`neonTags`,kind:`tool`,name:`Neon-prisskilte`,desc:`Kunderne betaler 10 % mere`,price:45e3,effect:{price:1.1}}].map(e=>[e.id,e])),Bl=e=>typeof e==`string`&&e in zl;function Vl(e,t){t.walk=t.harvest=t.droneSpeed=t.spawn=t.price=1,t.slots=t.reach=t.droneCap=t.sprinklerRange=0;for(let n of e){let e=zl[n].effect;t.walk*=e.walk??1,t.harvest*=e.harvest??1,t.slots+=e.slots??0,t.reach+=e.reach??0,t.droneSpeed*=e.droneSpeed??1,t.droneCap+=e.droneCap??0,t.sprinklerRange+=e.sprinklerRange??0,t.spawn*=e.spawn??1,t.price*=e.price??1}return t}var Hl=[{kind:`pip`,items:[2,4],lines:[1,1],patience:40,weight:4,tower:0},{kind:`strider`,items:[3,6],lines:[1,2],patience:55,weight:3,tower:0},{kind:`crawler`,items:[5,9],lines:[2,3],patience:70,weight:2,tower:2},{kind:`hauler`,items:[8,14],lines:[2,3],patience:90,weight:1.2,tower:3}],Ul=1.7,Wl=1.5,Gl=1.7,Kl=.3,ql=4.5,Jl=1.2,Yl=class{active=!1;serial=0;kind=`pip`;state=`landing`;stateTime=0;spot=-1;x=0;z=0;yaw=0;moving=!1;lines=[];patience=0;patienceMax=1;serving=!1;serveTimer=0;paid=0;happy=!0;get complete(){for(let e of this.lines)if(e.filled<e.qty)return!1;return this.lines.length>0}tickServe(e){return this.serveTimer+=e,this.serveTimer<Kl?!1:(this.serveTimer-=Kl,!0)}resetServe(){this.serveTimer=0}},Xl=class{hooks;pool=[];spawnTimer=ql*.6;sinceSpawn=10;serial=0;rng;orderPool=[];orderWeights=[];constructor(e=77,t){this.hooks=t,this.rng=new U(e);for(let e=0;e<10;e++)this.pool.push(new Yl)}get queued(){let e=0;for(let t of this.pool)t.active&&t.spot>=0&&e++;return e}update(e,t){this.sinceSpawn+=e,this.spawnTimer+=e*t.spawnMult;let n=0;for(let e of this.pool)e.active&&e.state===`landing`&&n++;if(this.spawnTimer>=4.5){let e=this.queued;e<t.shop.queueSlots&&n<t.maxLandings&&this.sinceSpawn>=Jl?(this.spawn(e,t),this.spawnTimer-=ql):this.spawnTimer=ql}let r=t.shop.stats.serveSlots;for(let n of this.pool){if(!n.active)continue;if(n.stateTime+=e,n.state===`landing`){n.stateTime>=1.7&&this.setState(n,`waiting`);continue}if(n.state===`leaving`){n.stateTime>=1.5&&(n.active=!1,this.hooks.left(n));continue}let i=t.queueSpots[n.spot],a=i.x-n.x,o=i.z-n.z,s=Math.hypot(a,o);if(n.moving=s>.02,n.moving){let t=Math.min(s,Gl*e);n.x+=a/s*t,n.z+=o/s*t,n.yaw=Math.atan2(a,o)}else n.yaw=n.spot<r?-Math.PI/2:0;if(n.serving=!n.moving&&n.spot<r,n.patience-=e*(n.serving?1:.55),n.patience<=0)n.patience=0,this.depart(n,t,!1);else if(n.serving){if(n.tickServe(e)){for(let e of n.lines)if(!(e.filled>=e.qty)&&t.shop.shelf.take(e.crop)){e.filled++,this.hooks.served(n,e.crop);break}n.complete&&this.depart(n,t,!0)}}else n.resetServe()}}setState(e,t){e.state=t,e.stateTime=0}spawn(e,t){let n=this.pool.find(e=>!e.active);if(!n)return;let r=this.rng,i=Hl.filter(e=>e.tower<=t.towerLevel),a=0;for(let e of i)a+=e.weight;let o=r.next()*a,s=i[0];for(let e of i)if(o-=e.weight,o<=0){s=e;break}n.active=!0,n.serial=++this.serial,n.kind=s.kind,n.spot=e,n.x=t.queueSpots[e].x,n.z=t.queueSpots[e].z,n.yaw=0,n.moving=!1,n.serving=!1,n.paid=0,n.happy=!0,n.patienceMax=s.patience,n.patience=s.patience,n.resetServe(),this.makeOrder(n,s,t),this.setState(n,`landing`),this.sinceSpawn=0,this.hooks.spawned(n)}makeOrder(e,t,n){let r=this.rng,i=this.orderPool,a=this.orderWeights;i.length=0,a.length=0;for(let e of gl){let t=n.unlocked.has(e.id)?n.demandWeight(e.id):0;t>0&&(i.push(e.id),a.push(t))}if(i.length===0)for(let e of gl)n.unlocked.has(e.id)&&(i.push(e.id),a.push(1));let o=Math.min(i.length,r.int(t.lines[0],t.lines[1])),s=r.int(t.items[0],t.items[1]);e.lines.length=0;for(let t=0;t<o;t++){let n=0;for(let e of a)n+=e;let c=r.next()*n,l=i.length-1;for(let e=0;e<i.length;e++)if(c-=a[e],c<=0){l=e;break}let u=i[l];i.splice(l,1),a.splice(l,1);let d=o-t-1,f=t===o-1?s:r.int(1,Math.max(1,s-d)),p=_l[u].price;f=Math.max(1,Math.min(f,p>=500?2:p>=80?3:99)),s=Math.max(d,s-f),e.lines.push({crop:u,qty:f,filled:0})}}depart(e,t,n){let r=0;for(let t of e.lines)r+=_l[t.crop].price*t.filled;let i=0;if(r>0){let a=n?1+.08*(e.lines.length-1):1,o=n?.2*(e.patience/e.patienceMax):0;i=Math.max(1,Math.round(r*a*t.shop.stats.priceMult*t.shop.priceBonus*(1+o)))}e.paid=i,e.happy=n;let a=e.spot;e.spot=-1,e.serving=!1,e.moving=!1,this.setState(e,`leaving`),this.hooks.paid(e,i);for(let e of this.pool)e.active&&e.spot>a&&e.spot--}},Zl=class{slots=[];stackSize;version=0;constructor(e,t){this.stackSize=t,this.setSlotCount(e)}get stack(){return this.stackSize}get slotCount(){return this.slots.length}get capacity(){return this.slots.length*this.stackSize}get total(){let e=0;for(let t of this.slots)e+=t.count;return e}get isEmpty(){for(let e of this.slots)if(e.count>0)return!1;return!0}setSlotCount(e){for(;this.slots.length<e;)this.slots.push({crop:null,count:0});this.version++}setStack(e){this.stackSize=Math.max(this.stackSize,e),this.version++}count(e){let t=0;for(let n of this.slots)n.crop===e&&(t+=n.count);return t}room(e){let t=0;for(let n of this.slots)n.count===0?t+=this.stackSize:n.crop===e&&(t+=this.stackSize-n.count);return t}add(e,t){let n=t;for(let t of this.slots){if(n===0)break;if(t.count>0&&t.crop===e&&t.count<this.stackSize){let e=Math.min(n,this.stackSize-t.count);t.count+=e,n-=e}}for(let t of this.slots){if(n===0)break;if(t.count===0){let r=Math.min(n,this.stackSize);t.crop=e,t.count=r,n-=r}}return n!==t&&this.version++,t-n}takeOne(){for(let e=this.slots.length-1;e>=0;e--){let t=this.slots[e];if(t.count===0)continue;let n=t.crop;return t.count--,t.count===0&&(t.crop=null),this.version++,n}return null}take(e){for(let t=this.slots.length-1;t>=0;t--){let n=this.slots[t];if(n.crop===e&&n.count!==0)return n.count--,n.count===0&&(n.crop=null),this.version++,!0}return!1}clear(){for(let e of this.slots)e.crop=null,e.count=0;this.version++}},Ql=[[-1.15,.85],[0,.85],[1.15,.85],[-1.15,-.35],[0,-.35],[1.15,-.35]],$l=.3,eu=[0,3,6],tu=.9,nu=.75,ru=4.2,iu=7.5,au=2.6,ou=.6,su=1.2,cu=.16,lu=4,uu=3.6,du=.8,fu=class{index;active=!1;state=`parked`;x=0;y=nu;z=0;vx=0;vy=0;vz=0;yaw=0;bed=-1;stateTime=0;grip=0;charging=!1;cargo=new Zl(4,1);padX=0;padZ=0;dropX=0;dropY=0;dropZ=0;dropTimer=0;dropWait=0;constructor(e){this.index=e}setState(e){this.state=e,this.stateTime=0}},pu=class{list=[];reserved;count=0;speedMult=1;constructor(e){for(let e=0;e<6;e++)this.list.push(new fu(e));this.reserved=new Int8Array(e).fill(-1)}configure(e,t,n,r){this.count=Math.min(e,6);for(let e of this.list){let[i,a]=Ql[e.index];e.padX=n+i,e.padZ=r+a,e.cargo.setSlotCount(t);let o=e.index<this.count;o&&!e.active?(e.active=!0,e.x=e.padX,e.z=e.padZ,e.y=nu,e.vx=e.vy=e.vz=0,e.setState(`parked`)):!o&&e.active&&(e.active=!1,this.release(e))}}release(e){e.bed>=0&&this.reserved[e.bed]===e.index&&(this.reserved[e.bed]=-1),e.bed=-1}obstacle(e,t,n){let r=0,i=e.layout.shop;Math.abs(t-i.x)<i.half+.6&&Math.abs(n-i.z)<i.half+.6&&(r=uu);for(let i of e.buildings){let a=e.layout.sites[i.site];Math.abs(t-a.x)<a.half+.4&&Math.abs(n-a.z)<a.half+.4&&(r=Math.max(r,kl[i.type]))}return r}pickBed(e,t){if(t.cargo.room(`carrot`)===0)return-1;let n=e.farm,r=-1,i=1/0;for(let a=0;a<n.owned;a++){let o=n.beds[a];if(o.state!==`ready`||this.reserved[a]>=0||a===e.targetBed)continue;let s=(o.slot.x-t.x)**2+(o.slot.z-t.z)**2;s<i&&(i=s,r=a)}return r>=0&&(this.reserved[r]=t.index),r}next(e,t){this.release(t);let n=this.pickBed(e,t);n>=0?(t.bed=n,t.setState(`toBed`)):t.cargo.total>0&&this.shelfHasRoom(e,t)?(this.chooseDrop(e,t),t.setState(`toDrop`)):t.setState(`home`)}shelfHasRoom(e,t){for(let n of t.cargo.slots)if(n.count>0&&n.crop&&e.shop.shelf.room(n.crop)>0)return!0;return!1}chooseDrop(e,t){let n=e.layout.hopper;t.dropX=n.x,t.dropY=n.y+.75,t.dropZ=n.z;let r=Math.hypot(n.x-t.x,n.z-t.z);for(let n of e.buildings){if(n.type!==`storage`)continue;let i=e.layout.sites[n.site],a=Math.hypot(i.x-t.x,i.z-t.z);a<r&&(r=a,t.dropX=i.x,t.dropY=kl.storage+.3,t.dropZ=i.z)}}fly(e,t,n,r,i,a,o){let s=n-t.x,c=r-t.z,l=Math.hypot(s,c),u=o??2.7;if(o===null){let n=Math.max(this.obstacle(e,t.x,t.z),this.obstacle(e,t.x+t.vx*.7,t.z+t.vz*.7));n>0&&(u=Math.max(u,n+du))}let d=Math.max(-2.6,Math.min(au,(u-t.y)*3));t.vy+=Math.max(-7.5*i,Math.min(iu*i,d-t.vy)),t.y+=t.vy*i;let f=u-t.y>.6?.3:1,p=Math.min(a*f,l*2.2);l<.02&&(p=0);let m=l>1e-4?s/l*p:0,h=l>1e-4?c/l*p:0,g=m-t.vx,_=h-t.vz,v=Math.hypot(g,_),y=iu*i;return v>y&&(g*=y/v,_*=y/v),t.vx+=g,t.vz+=_,t.x+=t.vx*i,t.z+=t.vz*i,Math.hypot(t.vx,t.vz)>.4&&(t.yaw=pl(t.yaw,Math.atan2(t.vx,t.vz),5,i)),l}hover(e,t,n,r,i){e.vx+=(t-e.x)*6*i-e.vx*Math.min(1,8*i),e.vz+=(n-e.z)*6*i-e.vz*Math.min(1,8*i),e.x+=e.vx*i,e.z+=e.vz*i;let a=Math.max(-2.6,Math.min(au,(r-e.y)*4));e.vy+=Math.max(-7.5*i,Math.min(iu*i,a-e.vy)),e.y+=e.vy*i}update(e,t){if(this.count===0)return;let n=t.farm,r=ru*t.trackValue(`droneSpeed`)*this.speedMult*t.globalMult,i=t.trackValue(`replant`)>0;for(let a of this.list)if(a.active)switch(a.stateTime+=e,a.charging=!1,a.state){case`parked`:{if(this.hover(a,a.padX,a.padZ,nu,e),a.grip=Math.max(0,a.grip-e*3),a.stateTime<su){a.charging=!0;break}if(a.cargo.total>0&&this.shelfHasRoom(t,a)){this.chooseDrop(t,a),a.setState(`toDrop`);break}let n=this.pickBed(t,a);n>=0?(a.bed=n,a.setState(`toBed`)):a.charging=!0;break}case`toBed`:{let i=n.beds[a.bed];if(!i||a.bed>=n.owned||i.state!==`ready`){this.next(t,a);break}a.grip=Math.max(0,a.grip-e*3),this.fly(t,a,i.slot.x,i.slot.z,e,r,null)<.15&&Math.hypot(a.vx,a.vz)<.6&&a.setState(`grab`);break}case`grab`:{let r=n.beds[a.bed];if(this.hover(a,r.slot.x,r.slot.z,tu,e),r.state!==`ready`){this.next(t,a);break}if(a.y>.98){a.stateTime=0;break}if(a.grip=Math.min(1,a.stateTime/ou),a.stateTime<ou)break;let o=r.crop,s=n.harvest(a.bed,a.cargo);s>0&&t.emit(`droneHarvested`,a.index,a.bed,o,s),i&&n.beds[a.bed].state===`empty`&&n.plant(a.bed,o)&&t.emit(`planted`,a.bed,o),this.next(t,a);break}case`toDrop`:a.grip=Math.max(0,a.grip-e*3),this.fly(t,a,a.dropX,a.dropZ,e,r,null)<.2&&Math.hypot(a.vx,a.vz)<.6&&(a.dropTimer=0,a.dropWait=0,a.setState(`drop`));break;case`drop`:if(this.hover(a,a.dropX,a.dropZ,a.dropY,e),Math.abs(a.y-a.dropY)>.15)break;if(a.dropTimer+=e*t.shop.deliverMult*t.globalMult,a.dropWait+=e,a.dropTimer>=cu){a.dropTimer-=cu;let e=!1;for(let n=a.cargo.slots.length-1;n>=0&&!e;n--){let r=a.cargo.slots[n];if(r.count===0||!r.crop||t.shop.shelf.room(r.crop)===0)continue;let i=r.crop;a.cargo.take(i),t.shop.shelf.add(i,1),t.emit(`droneDelivered`,a.index,i),e=!0,a.dropWait=0}}a.cargo.total===0?this.next(t,a):a.dropWait>lu&&a.setState(`home`);break;case`home`:if(a.grip=Math.max(0,a.grip-e*3),a.stateTime>.5&&a.cargo.room(`carrot`)>0){let e=this.pickBed(t,a);if(e>=0){a.bed=e,a.setState(`toBed`);break}}this.fly(t,a,a.padX,a.padZ,e,r,mu(a)<.25?.75:null)<.1&&Math.abs(a.y-.75)<.1&&a.setState(`parked`)}}cargoLists(){return this.list.filter(e=>e.active).map(e=>{let t=[];for(let n of e.cargo.slots)n.count>0&&n.crop&&t.push(n.crop);return t})}};function mu(e){return(e.padX-e.x)**2+(e.padZ-e.z)**2}var hu=class{slot;state=`empty`;crop=null;progress=0;stock=0;growthMult=1;sprinkled=!1;constructor(e){this.slot=e}},gu=class{beds;owned;version=0;cropYield=Object.fromEntries(gl.map(e=>[e.id,e.yield]));cropGrowth=Object.fromEntries(gl.map(e=>[e.id,1]));constructor(e,t){this.beds=e.map(e=>new hu(e)),this.owned=t}isActive(e){return e<this.owned}update(e,t){for(let n=0;n<this.owned;n++){let r=this.beds[n];r.state===`growing`&&r.crop&&(r.progress+=e*t*r.growthMult*this.cropGrowth[r.crop]/_l[r.crop].growTime,r.progress>=1&&(r.progress=1,r.state=`ready`,r.stock=this.cropYield[r.crop],this.version++))}}plant(e,t){let n=this.beds[e];return!this.isActive(e)||n.state!==`empty`?!1:(n.state=`growing`,n.crop=t,n.progress=0,this.version++,!0)}harvest(e,t){let n=this.beds[e];if(n.state!==`ready`||!n.crop)return 0;let r=t.add(n.crop,n.stock);return n.stock-=r,n.stock<=0&&(n.state=`empty`,n.crop=null,n.progress=0,n.stock=0),r>0&&this.version++,r}},_u=3,vu=2,yu=15,bu=[{id:`rustvig`,kind:`village`,name:`Rustvig`,level:4,angle:150,w:3,h:3,price:4500},{id:`molledal`,kind:`village`,name:`Mølledal`,level:5,angle:315,w:3,h:3,price:9e3},{id:`neonnord`,kind:`city`,name:`Neon-Nord`,level:6,angle:250,w:5,h:5,price:25e3},{id:`gnisthavn`,kind:`village`,name:`Gnisthavn`,level:7,angle:70,w:3,h:3,price:18e3},{id:`kronstad`,kind:`city`,name:`Kronstad`,level:9,angle:195,w:7,h:6,price:9e4}],xu=Math.PI*2,Su=(e,t)=>(e+64)*256+(t+64),Cu=[[`beds`,`beds`,`site`,`beds`,`beds`,`site`,`pad`,`beds`,`deco`],[`beds`,`site`,`beds`,`site`,`beds`,`deco`],[`beds`,`site`,`beds`,`deco`,`deco`]],wu=[12,20,28,32,40,50,60,72,84,96];function Tu(e){return Cu[Math.min(e,Cu.length-1)]}var Eu=class{shape;shop={x:1,z:1,half:vu};deliveryPad={x:1,z:4.1};hopper={x:1.1,y:1.58,z:2.95};queueSpots=[];spawn={x:-.6,z:4.6};beds=[];sites=[];decoSpots=[];districts=[];sprinklerSpots=[];pad=null;blockMap=new Map;constructor(e){this.shape=e;for(let e=0;e<8;e++)this.queueSpots.push({x:4.1,z:1.7-e*1.25});this.build()}blockMinLevel(e,t){for(let n=0;n<=Pl;n++){let r=!0;for(let i=0;i<2&&r;i++)for(let a=0;a<2&&r;a++)this.shape.isTileLand(e*_u+i,t*_u+a,n)||(r=!1);if(r)return n}return-1}build(){let e=new Map,t=[];for(let n=-15;n<=yu;n++)for(let r=-15;r<=yu;r++){let i=this.blockMinLevel(n,r);if(i<0||(e.set(Su(n,r),i),n===0&&r===0))continue;let a=n*6+1,o=r*6+1;Math.abs(a-this.queueSpots[0].x)<2.4&&o<3||t.push({i:n,j:r,x:a,z:o,minLevel:i,dist:Math.hypot(a-this.shop.x,o-this.shop.z)})}t.sort((e,t)=>e.minLevel-t.minLevel||e.dist-t.dist||e.i-t.i||e.j-t.j),this.blockMap.set(Su(0,0),{use:`shop`,minLevel:0}),this.placeDistricts(e);let n=new Map;for(let e of t){if(this.blockMap.has(Su(e.i,e.j)))continue;let t=n.get(e.minLevel)??0;n.set(e.minLevel,t+1);let r=Tu(e.minLevel),i=t<r.length?r[t]:`green`;if(this.blockMap.set(Su(e.i,e.j),{use:i,minLevel:e.minLevel}),i===`beds`){let t=[];for(let n=0;n<2;n++)for(let r=0;r<2;r++)t.push({x:(e.i*_u+n)*2,z:(e.j*_u+r)*2});t.sort((e,t)=>Math.hypot(e.x-this.shop.x,e.z-this.shop.z)-Math.hypot(t.x-this.shop.x,t.z-this.shop.z));for(let n of t)this.beds.push({index:this.beds.length,x:n.x,z:n.z,minLevel:e.minLevel})}else if(i===`site`)this.sites.push({index:this.sites.length,x:e.x,z:e.z,minLevel:e.minLevel,half:vu});else if(i===`deco`)for(let t=0;t<2;t++)for(let n=0;n<2;n++)this.decoSpots.push({x:(e.i*_u+t)*2,z:(e.j*_u+n)*2,minLevel:e.minLevel});else i===`pad`&&(this.pad={x:e.x,z:e.z,half:vu})}this.buildSprinklerSpots()}buildSprinklerSpots(){let e=[];for(let t=-15;t<yu;t++)for(let n=-15;n<yu;n++){let r=99;for(let[e,i]of[[0,0],[1,0],[0,1],[1,1]]){let a=this.blockMap.get(Su(t+e,n+i));a?.use===`beds`&&(r=Math.min(r,a.minLevel))}if(r===99)continue;let i=t*_u+2,a=n*_u+2,o=-1;for(let e=0;e<=Pl&&o<0;e++)this.shape.isTileLand(i,a,e)&&(o=e);if(o<0)continue;let s=i*2,c=a*2;if(this.districtAt(s,c,.5)||this.isReserved(s,c,.3,!1))continue;let l=[];for(let e of this.beds){let t=Math.hypot(e.x-s,e.z-c);t<=7.2&&l.push({bed:e.index,d:t})}l.sort((e,t)=>e.d-t.d),e.push({index:0,x:s,z:c,minLevel:Math.max(o,r),beds:l,dist:Math.hypot(s-this.shop.x,c-this.shop.z)})}e.sort((e,t)=>e.minLevel-t.minLevel||e.dist-t.dist||e.x-t.x||e.z-t.z),e.forEach((e,t)=>this.sprinklerSpots.push({index:t,x:e.x,z:e.z,minLevel:e.minLevel,beds:e.beds}))}placeDistricts(e){let t=new Set;for(let n of bu){let r=n.angle*Math.PI/180,i=null;for(let a=-15;a<=yu-n.w+1;a++)for(let o=-15;o<=yu-n.h+1;o++){let s=!0,c=-1,l=99;for(let r=-1;r<=n.w&&s;r++)for(let i=-1;i<=n.h&&s;i++){let u=Su(a+r,o+i),d=r>=0&&i>=0&&r<n.w&&i<n.h;if(t.has(u)&&(s=!1),!d)continue;if(a+r===0&&o+i===0||!e.has(u)){s=!1;continue}let f=e.get(u);c=Math.max(c,f),l=Math.min(l,f)}if(!s||c>n.level||l<1)continue;let u=(a+(n.w-1)/2)*6+1,d=(o+(n.h-1)/2)*6+1,f=Math.abs(((Math.atan2(d,u)-r)%xu+3*Math.PI)%xu-Math.PI)*6+(n.level-c)*1.2+(n.level-l)*.35;(!i||f<i.score)&&(i={i0:a,j0:o,score:f})}if(!i)continue;for(let e=0;e<n.w;e++)for(let r=0;r<n.h;r++){let a=Su(i.i0+e,i.j0+r);t.add(a),this.blockMap.set(a,{use:`district`,minLevel:n.level})}let a=n.w*6-2,o=n.h*6-2;this.districts.push({...n,i0:i.i0,j0:i.j0,x:i.i0*6+1-vu+a/2,z:i.j0*6+1-vu+o/2,halfX:a/2,halfZ:o/2})}}blockOfTile(e,t){let n=(e%_u+_u)%_u,r=(t%_u+_u)%_u;return n===2||r===2?null:this.blockMap.get(Su(Math.floor(e/_u),Math.floor(t/_u)))??null}districtAt(e,t,n=0){for(let r of this.districts)if(Math.abs(e-r.x)<r.halfX+n&&Math.abs(t-r.z)<r.halfZ+n)return r;return null}static isPathTile(e,t){return(e%_u+_u)%_u===2||(t%_u+_u)%_u===2}bedsAvailable(e){let t=0;for(let n of this.beds)n.minLevel<=e&&t++;return Math.min(t,wu[Math.min(e,wu.length-1)])}isReserved(e,t,n=.25,r=!0){let i=Math.round((e-1)/6),a=Math.round((t-1)/6),o=this.blockMap.get(Su(i,a));if(o&&o.use!==`deco`&&o.use!==`green`&&o.use!==`district`){let r=vu+n+(o.use===`shop`?.6:0);if(Math.abs(e-(i*6+1))<r&&Math.abs(t-(a*6+1))<r)return!0}return!!(r&&this.districtAt(e,t,n)||Math.abs(e-this.deliveryPad.x)<1.6&&Math.abs(t-this.deliveryPad.z)<1.2||Math.abs(e-this.queueSpots[0].x)<.9+n&&t<2.6&&t>this.queueSpots[this.queueSpots.length-1].z-.8)}},Du={main:0x9cc29a,mainShade:7313008,edge:0xc4e3bf,accent:V.cream,accentShade:V.creamShade,accentEdge:V.creamEdge,glow:V.glowGreen,glowSecondary:V.glowAmber},Ou={main:0xd8a63c,mainShade:0xa67a22,edge:0xf1cc6c,accent:7031436,accentShade:4993894,accentEdge:9795253,glow:V.glowAmber,glowSecondary:V.glowCyan},ku={main:0xd88a8a,mainShade:0xa86262,edge:0xf2b4ad,accent:V.cream,accentShade:V.creamShade,accentEdge:V.creamEdge,glow:V.glowCyan,glowSecondary:V.glowAmber},Au={main:7110568,mainShade:4938364,edge:0x9fb0d4,accent:V.orange,accentShade:V.orangeShade,accentEdge:V.orangeEdge,glow:V.glowAmber,glowSecondary:V.glowRed},ju={main:6271917,mainShade:4162944,edge:9821396,accent:0xd8a63c,accentShade:0xa67a22,accentEdge:0xf1cc6c,glow:V.glowCyan,glowSecondary:V.glowAmber},Mu={main:V.cream,mainShade:V.creamShade,edge:V.creamEdge,accent:9403094,accentShade:6969003,accentEdge:0xb7a6f0,glow:V.glowCyan,glowSecondary:V.glowAmber},Nu={main:0xe0b85a,mainShade:0xb08a35,edge:0xf5d98a,accent:9080729,accentShade:6251372,accentEdge:0xb4b9c2,glow:V.glowGreen,glowSecondary:V.glowCyan},Pu={main:8368233,mainShade:5932873,edge:0xadd494,accent:0xc94a3c,accentShade:9712939,accentEdge:0xe8735f,glow:V.glowAmber,glowSecondary:V.glowGreen},Fu={main:0xc94a3c,mainShade:9712939,edge:0xe8735f,accent:3882307,accentShade:2500396,accentEdge:5922149,glow:V.glowAmber,glowSecondary:V.glowRed},Iu={main:V.cream,mainShade:V.creamShade,edge:V.creamEdge,accent:4165530,accentShade:2910064,accentEdge:7126214,glow:V.glowAmber,glowSecondary:V.glowCyan},Lu={main:0xf08a2c,mainShade:0xb8651d,edge:0xf9b26a,accent:V.cream,accentShade:V.creamShade,accentEdge:V.creamEdge,glow:V.glowCyan,glowSecondary:V.glowAmber},Ru={main:6118028,mainShade:4210278,edge:9210050,accent:0x9dd9a8,accentShade:7319164,accentEdge:0xc6f0cd,glow:0xd4b8ff,glowSecondary:V.glowGreen},zu=[{id:`mira`,village:`rustvig`,name:`Mira`,role:`frøhandler`,kind:`seller`,minLevel:1,spot:`stall`,colors:Du,head:`lens`,hat:`beret`,antenna:!1,build:`slim`,greet:[`Velkommen til Rustvig! Frisk frø, næsten ikke rustne.`,`Nå, der er du igen. Jorden kalder, hva'?`],talk:[`Jeg sorterer frø efter farve. Og efter humør. Gulerødder er altid glade.`,`Tip: står du stille ved et modent bed, høster robotten helt af sig selv.`,`En kæmpe-gulerod giver en ekstra rod pr. høst. Det lyder ikke af meget, før man regner på det.`,`Engang plantede jeg en skrue. Der kom ingenting op. Jeg lærte meget af det.`],stock:[{item:`seedCarrot`,minLevel:1},{item:`seedLettuce`,minLevel:1},{item:`seedTomato`,minLevel:2},{item:`seedCorn`,minLevel:3}]},{id:`bolt`,village:`rustvig`,name:`Borgmester Bolt`,role:`borgmester`,kind:`mayor`,minLevel:1,spot:`hall`,colors:Ou,head:`screen`,hat:`top`,antenna:!1,build:`round`,greet:[`Ah, vores grundlægger! Rustvig hilser dig velkommen.`,`Goddag, goddag! Har du set vores nye postkasser?`],talk:[`Rustvig var bare et hegn og et skilt, indtil du kom. Nu har vi postkasser!`,`Jeg har underskrevet fjorten dokumenter i dag. De handlede alle om vimpler.`,`Flere huse betyder flere beboere, og flere beboere betyder flere varer i boden.`,`Tip: kortet (M) viser, hvor de næste landsbyer ligger. Udvid øen for at finde dem.`]},{id:`fjeder`,village:`rustvig`,name:`Fru Fjeder`,role:`pensionist`,kind:`resident`,minLevel:2,spot:`stroll`,colors:ku,head:`dome`,hat:`none`,antenna:!0,build:`round`,greet:[`Hej med dig, skat. Pas på bedene, de er nymalede.`,`Nej, se! Det er robotten med gulerødderne.`],talk:[`Jeg var kunde-robot i fyrre år. Nu køber jeg kun det, jeg selv kan lide.`,`Glade kunder betaler ekstra. Sure kunder ... flyver bare videre.`,`Tip: et kundetårn får flere kunder til at lande ved butikken.`,`Jeg strikker varmeskjolde til duerne. De er ikke glade for det.`]},{id:`krumtap`,village:`rustvig`,name:`Krumtap`,role:`smed`,kind:`seller`,minLevel:3,spot:`kiosk`,colors:Au,head:`lens`,hat:`hard`,antenna:!1,build:`stout`,greet:[`Hammer, skrue, fjeder. Hvad skal det være?`,`Gnister! Nå nej, det er bare mig, der smiler.`],talk:[`Turbo-ben er bare almindelige ben, der har drukket for meget olie.`,`Dobbeltkloen tager to tag på én gang. Bedene når ikke at blinke.`,`Tip: i Værkstedet låser du flere robot-trin op.`,`Jeg har aldrig tabt en skrue. Jeg har bare placeret mange på gulvet.`],stock:[{item:`turboLegs`,minLevel:3},{item:`doubleClaw`,minLevel:3}]},{id:`spjaeld`,village:`molledal`,name:`Spjæld`,role:`mekaniker`,kind:`seller`,minLevel:1,spot:`stall`,colors:ju,head:`screen`,hat:`cap`,antenna:!0,build:`slim`,greet:[`Mølledal Mekanik! Vi fikser alt undtagen mandage.`,`Ah, en kunde! Eller en reservedel? Nej, en kunde.`],talk:[`Sidetasken syr jeg selv. Den har plads til to ting mere og en hemmelig lomme.`,`En magnetkurv trækker afgrøderne til dig, så du ikke skal helt hen til bedet.`,`Tip: sprinklere i sti-krydsene vander alle bede inden for rækkevidden.`,`Vindmøllen derovre drejer kun, når nogen kigger. Jeg har tjekket.`],stock:[{item:`turboLegs`,minLevel:1},{item:`sidePouch`,minLevel:1},{item:`doubleClaw`,minLevel:2},{item:`magnetBasket`,minLevel:2}]},{id:`vinge`,village:`molledal`,name:`Borgmester Vinge`,role:`borgmester`,kind:`mayor`,minLevel:1,spot:`hall`,colors:Mu,head:`lens`,hat:`top`,antenna:!1,build:`slim`,greet:[`Velkommen til Mølledal, hvor vinden altid har travlt.`,`Nå, vores grundlægger! Har du hørt vindens sang i dag?`],talk:[`Mølledal har den bedste udsigt over skyhavet. Det står i vores vedtægter.`,`Hver gang vi bygger et hus, holder vi fest. Vi holder mange fester.`,`Tip: drivhuse får bedene tæt ved til at vokse hurtigere.`,`Jeg kan godt lide vind. Vind er bare luft med travlt.`]},{id:`kvaern`,village:`molledal`,name:`Kværn`,role:`møller`,kind:`resident`,minLevel:2,spot:`stroll`,colors:Nu,head:`dome`,hat:`cap`,antenna:!1,build:`stout`,greet:[`Hej! Vil du have mel? Det er af ingenting, men det er gratis.`,`Hrm. Tandhjulene knirker. Det er vejret.`],talk:[`Jeg maler mel af ingenting. Det er let at sælge, men svært at bage med.`,`Tip: et lager giver flere hylder i butikken og hurtigere aflevering.`,`Robotterne siger, jeg er gammeldags. Jeg siger, mine tandhjul er klassiske.`,`Når skyerne er lyserøde, er det, fordi de har set dine græskar.`]},{id:`hanne`,village:`molledal`,name:`Hvede-Hanne`,role:`frøhandler`,kind:`seller`,minLevel:3,spot:`kiosk`,colors:Pu,head:`lens`,hat:`beret`,antenna:!0,build:`slim`,greet:[`Frø fra dalen, dyrket med kærlighed og lidt olie.`,`Hej igen! Mine frø har savnet dig.`],talk:[`Guldkolbe-majs gror så tæt, at der er plads til en ekstra kolbe.`,`Tøndegræskar er så store, at de næsten har deres egen tyngdekraft.`,`Tip: dyre afgrøder giver mest pr. bed, men de tager længere tid.`,`Jeg taler med mine frø. De svarer ikke, men de lytter.`],stock:[{item:`seedCorn`,minLevel:3},{item:`seedPumpkin`,minLevel:3}]},{id:`volta`,village:`gnisthavn`,name:`Volta`,role:`elektriker`,kind:`seller`,minLevel:1,spot:`stall`,colors:Fu,head:`screen`,hat:`none`,antenna:!0,build:`stout`,greet:[`Pas på ledningerne. Og på mig. Jeg er højspændt i dag!`,`Bzzt! Undskyld, det var bare hej.`],talk:[`Drone-batterierne giver dronerne mere strøm og mindre ventetid. Cirka.`,`Med en XL-kurv kan dronerne bære mere hjem pr. tur.`,`Tip: kraftværket gør alt på øen hurtigere. Også dig.`,`Jeg fik et stød for mange år siden og har smilet lige siden.`],stock:[{item:`droneBatteries`,minLevel:1},{item:`pressureNozzles`,minLevel:1},{item:`droneBasketXL`,minLevel:2},{item:`customerWhistle`,minLevel:2},{item:`neonTags`,minLevel:3}]},{id:`lanterne`,village:`gnisthavn`,name:`Borgmester Lanterne`,role:`borgmester`,kind:`mayor`,minLevel:1,spot:`hall`,colors:Iu,head:`dome`,hat:`cap`,antenna:!0,build:`round`,greet:[`Velkommen til Gnisthavn! Her lyser selv postkasserne.`,`Ah, grundlæggeren! Vores lamper blinker for dig.`],talk:[`Gnisthavn lyser om natten. Vi har ingen nat, men vi øver os.`,`Neon-prisskilte får kunderne til at betale mere. De kan ikke modstå et blink.`,`Tip: kundefløjten får flere kunder til at lande ved butikken.`,`Vores havn har aldrig set et skib. Vi venter tålmodigt.`]},{id:`gnist`,village:`gnisthavn`,name:`Gnist`,role:`lærling`,kind:`resident`,minLevel:2,spot:`stroll`,colors:Lu,head:`lens`,hat:`cap`,antenna:!0,build:`slim`,greet:[`Hej! Jeg er lærling. Spørg mig om alt! Jeg ved ingenting.`,`Ej, hvor er du sej. Har du selv bygget dig?`],talk:[`Jeg er lærling. Indtil videre har jeg lært at sige "lærling".`,`Tip: Genplant får dronerne til at så den samme afgrøde igen efter høst.`,`Når jeg bliver stor, vil jeg være drone. Eller lampe.`,`Volta siger, jeg ikke må røre ved noget. Så jeg rører ved alt med en pind.`]},{id:`lumi`,village:`gnisthavn`,name:`Lumi`,role:`botaniker`,kind:`seller`,minLevel:3,spot:`kiosk`,colors:Ru,head:`dome`,hat:`none`,antenna:!0,build:`slim`,greet:[`Psst. Vil du se et frø, der lyser i mørke?`,`Mine planter nynner, når du kommer. Hør!`],talk:[`Neonbær gror hurtigere, hvis man synger for dem. Eller bruger mine frø.`,`Prisme-melonen bryder lyset i syv farver og prisen i to.`,`Tip: drivhus og sprinkler tilsammen kan tredoble væksten.`,`Planter er bare robotter, der har valgt at stå stille.`],stock:[{item:`seedGlowberry`,minLevel:3},{item:`seedMelon`,minLevel:3}]}];Object.fromEntries(zu.map(e=>[e.id,e]));function Bu(e,t){return zu.filter(n=>n.village===e&&n.minLevel<=t)}var Vu={pitch:(e,t)=>`Med lidt mønter kan ${e} vokse til niveau ${t}: flere huse, en ny beboer og flere varer i boden.`,done:(e,t)=>`Hurra! ${e} er nu niveau ${t}. Husene er allerede på vej.`,poor:`Kassen siger nej. Kom tilbage med lidt flere mønter.`,maxed:e=>`${e} er færdigbygget. Jeg er så stolt, at mine bolte sidder løst.`,bought:`Tak for handlen! Den virker med det samme.`,boughtPoor:`Den er lidt for dyr for dig lige nu. Jeg gemmer den til dig.`,shopIntro:`Kig bare. Alt er permanent, og det virker med det samme.`,bye:[`Farvel! Kom snart igen.`,`Vi ses! Pas på kanten.`,`Hej hej! Hils dine gulerødder.`]},Hu=[1,2.5,6],Uu=[0,3,5,7];function Wu(e,t){return e.kind!==`village`||t>=3?null:Math.round(e.price*Hu[t])}var Gu=[{a:0,b:0,ry:0,hall:!0},{a:1,b:0,ry:0},{a:0,b:1,ry:Math.PI/2},{a:2,b:0,ry:0},{a:0,b:2,ry:Math.PI/2},{a:2,b:1,ry:0,low:!0},{a:2,b:2,ry:0,low:!0}],Ku={a:1,b:2,level:3},qu=[{priceMult:1,spawnMult:1,serveSlots:1},{priceMult:1.15,spawnMult:1.25,serveSlots:2},{priceMult:1.3,spawnMult:1.5,serveSlots:2},{priceMult:1.5,spawnMult:1.8,serveSlots:3},{priceMult:1.75,spawnMult:2.2,serveSlots:4}],Ju=.14,Yu=1.25,Xu=class{level=0;shelf;queueSlots;deliverMult=1;priceBonus=1;deliverTimer=0;constructor(e,t){this.shelf=new Zl(e,5),this.queueSlots=t}get stats(){return qu[this.level]}deliver(e,t,n,r){if(!n)return this.deliverTimer=0,null;if(this.deliverTimer+=e*this.deliverMult*r,this.deliverTimer<Ju)return null;this.deliverTimer-=Ju;for(let e=t.slots.length-1;e>=0;e--){let n=t.slots[e];if(n.count===0||!n.crop||this.shelf.room(n.crop)===0)continue;let r=n.crop;return t.take(r),this.shelf.add(r,1),r}return this.deliverTimer=0,null}},Zu=1.35,Qu=.12,$u=1.4,ed=class{shape=new Rl;layout=new Eu(this.shape);inventory=new Zl(4,1);farm=new gu(this.layout.beds,4);unlocked=new Set(gl.filter(e=>e.unlockCost===0).map(e=>e.id));shop=new Xu(4,2);customers=new Xl(77,{spawned:e=>this.emit(`customerSpawned`,e),served:(e,t)=>this.emit(`served`,e,t),paid:(e,t)=>{this.coins+=t,this.totalEarned+=t,this.emit(`paid`,e,t)},left:e=>this.emit(`customerLeft`,e)});coins=0;totalEarned=0;towerLevel=0;towerSpawnMult=1;onPad=!1;islandLevel=0;selectedCrop=`carrot`;walkSpeed=4;harvestTime=.9;globalMult=1;reach=Zu;sprinklerRange=3;fx=Vl(new Set,{});targetBed=-1;harvestProgress=0;blockedByFull=!1;plantCooldown=0;customerCtx;fullCooldown=0;listeners={planted:[],harvested:[],full:[],seedChanged:[],delivered:[],customerSpawned:[],served:[],paid:[],customerLeft:[],purchased:[],islandExpanded:[],buildingsChanged:[],stateChanged:[],droneHarvested:[],droneDelivered:[],sprinklersChanged:[],settlementsChanged:[]};trackLevels=Object.fromEntries(vl.map(e=>[e.id,0]));bedsBought=0;buildings=[];decos=[];sprinklers=[];drones=new pu(this.layout.beds.length);playTime=0;settlements={};items=new Set;constructor(){let e=this;this.customerCtx={shop:this.shop,queueSpots:this.layout.queueSpots,unlocked:this.unlocked,demandWeight:t=>e.demandWeight(t),get spawnMult(){return e.shop.stats.spawnMult*e.towerSpawnMult*e.globalMult*e.fx.spawn},get towerLevel(){return e.towerLevel},get maxLandings(){return 1+e.towerLevel}}}trackValue(e){return yl[e].values[this.trackLevels[e]]}buildingLevel(e){let t=0;for(let n of this.buildings)n.type===e&&(t=Math.max(t,n.level));return t}buildingCount(e){let t=0;for(let n of this.buildings)n.type===e&&t++;return t}apply(){let e=Ol[this.buildingLevel(`power`)],t=Vl(this.items,this.fx);this.globalMult=e,this.walkSpeed=this.trackValue(`speed`)*e*t.walk,this.harvestTime=this.trackValue(`harvest`)*t.harvest,this.reach=Zu+t.reach,this.inventory.setSlotCount(this.trackValue(`slots`)+t.slots),this.inventory.setStack(this.trackValue(`carry`));let n=this.buildingLevel(`storage`);this.shop.level=this.trackLevels.shopLevel,this.shop.shelf.setSlotCount(this.trackValue(`shelf`)+wl[n]),this.shop.queueSlots=this.trackValue(`queue`),this.shop.deliverMult=Tl[n],this.shop.priceBonus=t.price;for(let e of gl)this.farm.cropYield[e.id]=e.yield,this.farm.cropGrowth[e.id]=1;for(let e of this.items){let t=zl[e].effect;t.crop&&(this.farm.cropYield[t.crop]+=t.yield??0,this.farm.cropGrowth[t.crop]*=t.growth??1)}this.islandLevel=this.trackLevels.island,this.farm.owned=Math.min(4+this.bedsBought,this.layout.bedsAvailable(this.islandLevel)),this.towerLevel=this.buildingLevel(`tower`),this.towerSpawnMult=Dl[this.towerLevel];let r=this.buildings.find(e=>e.type===`dock`),i=r?this.layout.sites[r.site]:null,a=eu[r?Math.min(r.level,eu.length-1):0];this.drones.speedMult=t.droneSpeed,this.drones.configure(r?Math.min(this.trackValue(`droneCount`),a):0,this.trackValue(`droneCap`)+t.droneCap,i?.x??0,i?.z??0);for(let e of this.farm.beds)e.growthMult=1,e.sprinkled=!1;for(let e of this.buildings){if(e.type!==`greenhouse`)continue;let t=this.layout.sites[e.site],n=t.half+4;for(let r of this.farm.beds)Math.abs(r.slot.x-t.x)<=n&&Math.abs(r.slot.z-t.z)<=n&&(r.growthMult=Math.max(r.growthMult,El[e.level]))}let o=this.trackValue(`sprinklerRange`)+t.sprinklerRange;this.sprinklerRange=o;for(let e of this.sprinklers)for(let t of this.layout.sprinklerSpots[e].beds){if(t.d>o)break;this.farm.beds[t.bed].sprinkled=!0}let s=this.trackValue(`sprinklerPower`);for(let e of this.farm.beds)e.sprinkled&&(e.growthMult=Math.min(3,e.growthMult*s));this.farm.version++}spend(e,t){return this.coins<e?!1:(this.coins-=e,this.apply(),this.emit(`purchased`,t),!0)}trackPrice(e){let t=yl[e],n=this.trackLevels[e];return n<t.prices.length?t.prices[n]:null}trackBlocked(e){let t=yl[e],n=this.trackLevels[e]+1;if(t.workshopFrom!==void 0&&n>=t.workshopFrom){let e=n-t.workshopFrom+1;if(this.buildingLevel(`workshop`)<e)return`Kræver Værksted ${e}`}return t.needs===`dock`&&this.buildingLevel(`dock`)===0?`Kræver Drone-dok`:t.dockFrom!==void 0&&n>=t.dockFrom&&this.buildingLevel(`dock`)<2?`Kræver Drone-dok 2`:t.needs===`sprinkler`&&this.sprinklers.length===0?`Placer en sprinkler først`:null}buyTrack(e){let t=this.trackPrice(e);if(t===null||this.trackBlocked(e)||this.coins<t)return!1;this.trackLevels[e]++;let n=this.spend(t,yl[e].name);return n&&e===`island`&&this.emit(`islandExpanded`,this.islandLevel),n}bedPrice(){return 4+this.bedsBought>=this.layout.bedsAvailable(this.islandLevel)?null:xl(this.bedsBought)}bedsMaxed(){return 4+this.bedsBought>=this.layout.beds.length}buyBed(){let e=this.bedPrice();return e===null||this.coins<e?!1:(this.bedsBought++,this.spend(e,`Bed`))}unlockCrop(e){let t=_l[e];if(this.unlocked.has(e)||this.coins<t.unlockCost)return!1;this.unlocked.add(e);let n=this.spend(t.unlockCost,t.name);return n&&this.selectSeed(e),n}buildPrice(e){let t=Cl[e],n=this.buildingCount(e);return n>=t.maxCount?null:n===1&&t.secondPrice?t.secondPrice:t.prices[0]}siteFree(e){let t=this.layout.sites[e];if(!t||t.minLevel>this.islandLevel)return!1;for(let t of this.buildings)if(t.site===e)return!1;return!0}decoSpotFree(e){let t=this.layout.decoSpots[e];if(!t||t.minLevel>this.islandLevel)return!1;for(let t of this.decos)if(t.spot===e)return!1;return!0}affordableUpgrades(){let e=0;for(let t of vl){let n=this.trackPrice(t.id);n!==null&&n<=this.coins&&!this.trackBlocked(t.id)&&e++}let t=this.bedPrice();t!==null&&t<=this.coins&&e++;for(let t of gl)!this.unlocked.has(t.id)&&t.unlockCost<=this.coins&&e++;for(let t of this.villages()){let n=this.settlementPrice(t.id);this.settlementLevel(t.id)===0&&n!==null&&n<=this.coins&&!this.settlementBlocked(t.id)&&e++}return e}affordableBuilds(){let e=0,t=!1;for(let e=0;e<this.layout.sites.length;e++)this.siteFree(e)&&(t=!0);if(t)for(let t of Object.values(Cl)){let n=this.buildPrice(t.type);n!==null&&n<=this.coins&&e++}for(let t=0;t<this.buildings.length;t++){let n=this.upgradePrice(t);n!==null&&n<=this.coins&&e++}return this.sprinklerPrice()<=this.coins&&this.freeSprinklerSpots().length>0&&e++,e}freeSites(){let e=[];for(let t of this.layout.sites)t.minLevel>this.islandLevel||this.buildings.some(e=>e.site===t.index)||e.push(t.index);return e}placeBuilding(e,t){let n=this.buildPrice(e);if(n===null||this.coins<n||!this.freeSites().includes(t))return!1;this.buildings.push({type:e,site:t,level:1});let r=this.spend(n,Cl[e].name);return this.emit(`buildingsChanged`),r}upgradePrice(e){let t=this.buildings[e],n=Cl[t.type];return t.level<n.prices.length?n.prices[t.level]:null}upgradeBuilding(e){let t=this.upgradePrice(e);if(t===null||this.coins<t)return!1;this.buildings[e].level++;let n=this.spend(t,Cl[this.buildings[e].type].name);return this.emit(`buildingsChanged`),n}freeDecoSpots(){let e=[];return this.layout.decoSpots.forEach((t,n)=>{t.minLevel<=this.islandLevel&&!this.decos.some(e=>e.spot===n)&&e.push(n)}),e}placeDeco(e,t){let n=Ml[e].price;if(this.coins<n||!this.freeDecoSpots().includes(t))return!1;this.decos.push({kind:e,spot:t});let r=this.spend(n,Ml[e].name);return this.emit(`buildingsChanged`),r}sprinklerPrice(){return Al(this.sprinklers.length)}sprinklerSpotFree(e){let t=this.layout.sprinklerSpots[e];return!!t&&t.minLevel<=this.islandLevel&&!this.sprinklers.includes(e)}freeSprinklerSpots(){let e=[];for(let t=0;t<this.layout.sprinklerSpots.length;t++)this.sprinklerSpotFree(t)&&e.push(t);return e}placeSprinkler(e){let t=this.sprinklerPrice();if(this.coins<t||!this.sprinklerSpotFree(e))return!1;this.sprinklers.push(e);let n=this.spend(t,`Sprinkler`);return this.emit(`sprinklersChanged`),n}settlementLevel(e){return this.settlements[e]??0}district(e){return this.layout.districts.find(t=>t.id===e)}villages(){return this.layout.districts.filter(e=>e.kind===`village`)}settlementPrice(e){let t=this.district(e);return t?Wu(t,this.settlementLevel(e)):null}settlementBlocked(e){let t=this.district(e);return t?this.islandLevel<t.level?`Udvid øen til ring ${t.level} for at finde stedet`:null:`Findes ikke`}raiseSettlement(e){let t=this.settlementPrice(e);if(t===null||this.settlementBlocked(e)||this.coins<t)return!1;let n=this.settlementLevel(e)+1;this.settlements[e]=n;let r=this.district(e),i=this.spend(t,n===1?`${r.name} grundlagt`:`${r.name} niv. ${n}`);return this.emit(`settlementsChanged`,e,n),i}itemAvailable(e){for(let t of zu){let n=this.settlementLevel(t.village);if(!(n<t.minLevel||!t.stock)){for(let r of t.stock)if(r.item===e&&r.minLevel<=n)return!0}}return!1}buyItem(e){let t=zl[e];return this.items.has(e)||!this.itemAvailable(e)||this.coins<t.price?!1:(this.items.add(e),this.spend(t.price,t.name))}cropYield(e){return this.farm.cropYield[e]}cropGrowTime(e){return _l[e].growTime/this.farm.cropGrowth[e]}allBought(e=!1){for(let e of vl)if(this.trackPrice(e.id)!==null)return!1;if(!this.bedsMaxed()||this.unlocked.size<gl.length)return!1;for(let e of Object.values(Cl))if(this.buildingCount(e.type)<e.maxCount)return!1;for(let e=0;e<this.buildings.length;e++)if(this.upgradePrice(e)!==null)return!1;if(e)return!0;for(let e of this.villages())if(this.settlementPrice(e.id)!==null)return!1;return!(this.items.size<Object.keys(zl).length)}demandWeight(e){let t=this.shop.shelf;if(t.count(e)>0)return 4;if(t.room(e)===0)return 0;if(this.inventory.count(e)>0)return 2;for(let t=0;t<this.farm.owned;t++)if(this.farm.beds[t].crop===e)return 1;return 0}on(e,t){this.listeners[e].push(t)}emit(e,...t){for(let n of this.listeners[e])n(...t)}selectSeed(e){this.unlocked.has(e)&&e!==this.selectedCrop&&(this.selectedCrop=e,this.emit(`seedChanged`,e))}selectSeedIndex(e){let t=gl[e];t&&this.selectSeed(t.id)}findBed(e,t){let n=-1,r=this.reach*this.reach;for(let i=0;i<this.farm.owned;i++){let a=this.farm.beds[i].slot,o=a.x-e,s=a.z-t,c=o*o+s*s;c<r&&(r=c,n=i)}return n}update(e,t,n,r){this.playTime+=e,this.farm.update(e,this.globalMult),this.drones.update(e,this);let i=this.layout.deliveryPad;this.onPad=Math.hypot(t-i.x,n-i.z)<Yu;let a=this.shop.deliver(e,this.inventory,this.onPad,this.globalMult);a&&this.emit(`delivered`,a),this.customers.update(e,this.customerCtx),this.plantCooldown=Math.max(0,this.plantCooldown-e),this.fullCooldown=Math.max(0,this.fullCooldown-e);let o=this.findBed(t,n);if(o!==this.targetBed&&(this.targetBed=o,this.harvestProgress=0),this.blockedByFull=!1,o<0)return;let s=this.farm.beds[o];if(s.state===`empty`)r&&this.plantCooldown===0&&this.farm.plant(o,this.selectedCrop)&&(this.plantCooldown=Qu,this.emit(`planted`,o,this.selectedCrop));else if(s.state===`ready`&&s.crop){if(this.inventory.room(s.crop)===0){this.harvestProgress=0,this.blockedByFull=!0,this.fullCooldown===0&&(this.fullCooldown=$u,this.emit(`full`,o));return}if(this.harvestProgress+=e*this.globalMult/this.harvestTime,this.harvestProgress>=1){this.harvestProgress=0;let e=s.crop,t=this.farm.harvest(o,this.inventory);t>0&&this.emit(`harvested`,o,e,t)}}}cropName(e){return _l[e].name}},td=.42,nd=class{x=0;z=0;vx=0;vz=0;yaw=0;speed=0;turnRate=0;maxSpeed=4;update(e,t,n,r){let i=1-Math.exp(-(t!==0||n!==0?14:10)*e);this.vx+=(t*this.maxSpeed-this.vx)*i,this.vz+=(n*this.maxSpeed-this.vz)*i,this.x+=this.vx*e,this.z+=this.vz*e;let a=r.near(this.x,this.z);for(let e=0;e<a.length;e++){let t=a[e],n=this.x-t.x,r=this.z-t.z,i=t.r+td,o=n*n+r*r;if(o>=i*i||o<1e-8)continue;let s=Math.sqrt(o),c=n/s,l=r/s;this.x=t.x+c*i,this.z=t.z+l*i;let u=this.vx*c+this.vz*l;u<0&&(this.vx-=u*c,this.vz-=u*l)}let o=td;for(let e of r.boxes){let t=this.x-e.x,n=this.z-e.z;if(Math.abs(t)>=e.hw+o||Math.abs(n)>=e.hd+o)continue;let r=Math.max(-e.hw,Math.min(t,e.hw)),i=Math.max(-e.hd,Math.min(n,e.hd)),a=t-r,s=n-i,c=a*a+s*s,l,u;if(c>1e-8){if(c>=o*o)continue;let t=Math.sqrt(c);l=a/t,u=s/t,this.x=e.x+r+l*o,this.z=e.z+i+u*o}else e.hw-Math.abs(t)<e.hd-Math.abs(n)?(l=Math.sign(t)||1,u=0,this.x=e.x+l*(e.hw+o)):(l=0,u=Math.sign(n)||1,this.z=e.z+u*(e.hd+o));let d=this.vx*l+this.vz*u;d<0&&(this.vx-=d*l,this.vz-=d*u)}let s=Math.hypot(this.x,this.z);if(s>1e-6){let e=r.walkRadius(Math.atan2(this.z,this.x));if(s>e){let t=this.x/s,n=this.z/s;this.x=t*e,this.z=n*e;let r=this.vx*t+this.vz*n;r>0&&(this.vx-=r*t,this.vz-=r*n)}}if(this.speed=Math.hypot(this.vx,this.vz),this.speed>.2){let t=Math.atan2(this.vx,this.vz),n=pl(this.yaw,t,12,e);this.turnRate=e>0?fl(n-this.yaw)/e:0,this.yaw=n}else this.turnRate*=Math.exp(-10*e)}},rd=9999999;function id(e){let t=e.islandLevel;for(let t of gl)e.unlocked.add(t.id);for(let t of vl)e.trackLevels[t.id]=t.values.length-1;e.apply(),e.islandLevel!==t&&e.emit(`islandExpanded`,e.islandLevel);for(let t of e.villages())e.settlementLevel(t.id)>=3||(e.settlements[t.id]=3,e.emit(`settlementsChanged`,t.id,3));e.emit(`stateChanged`)}function ad(e,t){e.coins=Math.max(0,Math.floor(t)),e.emit(`stateChanged`)}var od=`cloudfarm.save.v1`,sd=2,cd=[4.5,6,7.5,9,10.5,12,13.5],ld=[8,16,28,32,36,40,44],ud=[[1,7],[-5,-5],[7,-5],[-11,1],[13,1],[1,13]],dd=e=>typeof e==`string`&&e in _l;function fd(e){return e.slots.map(e=>[e.count>0?e.crop:null,e.count])}function pd(e,t){if(Array.isArray(t)){e.clear();for(let n=0;n<Math.min(t.length,e.slots.length);n++){let[r,i]=t[n];!dd(r)||typeof i!=`number`||i<=0||(e.slots[n].crop=r,e.slots[n].count=Math.min(i,e.stack))}e.version++}}function md(e,t,n){return{v:sd,coins:e.coins,totalEarned:e.totalEarned,playTime:e.playTime,trackLevels:{...e.trackLevels},bedsBought:e.bedsBought,unlocked:[...e.unlocked],selectedCrop:e.selectedCrop,buildings:e.buildings.map(t=>{let n=e.layout.sites[t.site];return{...t,x:n.x,z:n.z}}),decos:e.decos.map(t=>{let n=e.layout.decoSpots[t.spot];return{...t,x:n.x,z:n.z}}),sprinklers:e.sprinklers.map(t=>{let n=e.layout.sprinklerSpots[t];return{spot:t,x:n.x,z:n.z}}),droneCargo:e.drones.cargoLists(),settlements:{...e.settlements},items:[...e.items],inventory:fd(e.inventory),shelf:fd(e.shop.shelf),beds:e.farm.beds.slice(0,e.farm.owned).map(e=>[e.state,e.crop,e.progress,e.stock]),player:[t,n]}}function hd(e){return typeof e.v!=`number`||e.v>sd?null:e}function gd(e,t){let n=Math.min(cd.length-1,Math.max(0,Math.floor(Number(t.trackLevels?.island)||0))),r=Math.min(4+Math.max(0,Math.floor(Number(t.bedsBought)||0)),ld[n]),i=Array.isArray(t.buildings)?t.buildings.length:0,a=yl.island.values.length-1,o=e.layout;for(let e=0;e<=a;e++)if(!(Nl[e]<cd[n])&&!(o.bedsAvailable(e)<r)&&!(o.sites.filter(t=>t.minLevel<=e).length<i))return e;return a}function _d(e,t,n){let r=Cl[e],i=n&&r.secondPrice?r.secondPrice:r.prices[0];for(let e=1;e<Math.min(t,r.prices.length);e++)i+=r.prices[e];return i}function vd(e,t){let n=e.trackLevels.island,r=e.layout,i=0,a=(e,t,n)=>typeof t==`number`&&typeof n==`number`&&Math.abs(e.x-t)<.5&&Math.abs(e.z-n)<.5,o=(e,t,r,i)=>{let a=-1,o=1/0;for(let s=0;s<e.length;s++){let c=e[s];if(t.has(s)||c.minLevel>n)continue;if(typeof r!=`number`||typeof i!=`number`)return s;let l=Math.hypot(c.x-r,c.z-i);l<o&&(o=l,a=s)}return a},s=new Set,c=new Map,l=(Array.isArray(t.buildings)?t.buildings:[]).filter(e=>e&&e.type in Cl).map(e=>{let n=t.v<2?ud[e.site]:void 0;return{...e,x:n?n[0]:e.x,z:n?n[1]:e.z,level:Math.min(Cl[e.type].prices.length,Math.max(1,Math.floor(Number(e.level)||1)))}}).sort((e,n)=>t.v<2?(Number(e.site)||0)-(Number(n.site)||0):0),u=[];for(let t of l){let o=c.get(t.type)??0;if(o>=Cl[t.type].maxCount){i+=_d(t.type,t.level,o>0);continue}c.set(t.type,o+1);let l=r.sites.findIndex((e,r)=>!s.has(r)&&e.minLevel<=n&&a(e,t.x,t.z));l>=0?(s.add(l),e.buildings.push({type:t.type,site:l,level:t.level})):u.push(t)}for(let t of u){let n=o(r.sites,s,t.x,t.z);n>=0?(s.add(n),e.buildings.push({type:t.type,site:n,level:t.level})):i+=_d(t.type,t.level,e.buildings.some(e=>e.type===t.type))}let d=new Set,f=(Array.isArray(t.decos)?t.decos:[]).filter(e=>e&&e.kind in Ml),p=[];for(let t of f){let i=r.decoSpots.findIndex((e,r)=>!d.has(r)&&e.minLevel<=n&&a(e,t.x,t.z));i>=0?(d.add(i),e.decos.push({kind:t.kind,spot:i})):p.push(t)}for(let t of p){let n=o(r.decoSpots,d,t.x,t.z);n>=0?(d.add(n),e.decos.push({kind:t.kind,spot:n})):i+=Ml[t.kind].price}let m=new Set,h=Array.isArray(t.sprinklers)?t.sprinklers.filter(e=>e&&typeof e==`object`):[],g=[];for(let t of h){let i=r.sprinklerSpots.findIndex((e,r)=>!m.has(r)&&e.minLevel<=n&&a(e,t.x,t.z));i>=0?(m.add(i),e.sprinklers.push(i)):g.push(t)}for(let t of g){let n=o(r.sprinklerSpots,m,t.x,t.z);n>=0?(m.add(n),e.sprinklers.push(n)):i+=Al(e.sprinklers.length)}return i}function yd(){try{let e=localStorage.getItem(od);return e?hd(JSON.parse(e)):null}catch{return null}}function bd(e,t){let n=t.v<2;e.coins=Math.max(0,Number(t.coins)||0),e.totalEarned=Math.max(0,Number(t.totalEarned)||0),e.playTime=Math.max(0,Number(t.playTime)||0);for(let n of Object.keys(e.trackLevels)){let r=t.trackLevels?.[n];typeof r==`number`&&(e.trackLevels[n]=Math.max(0,Math.floor(r)))}let r=yl.island.values.length-1;if(e.trackLevels.island=n?gd(e,t):Math.min(e.trackLevels.island,r),e.bedsBought=Math.max(0,Math.floor(Number(t.bedsBought)||0)),Array.isArray(t.unlocked))for(let n of t.unlocked)dd(n)&&e.unlocked.add(n);e.buildings.length=0,e.decos.length=0,e.sprinklers.length=0;let i=vd(e,t);e.coins+=i;for(let t of Object.keys(e.settlements))delete e.settlements[t];if(t.settlements&&typeof t.settlements==`object`)for(let n of e.villages()){let r=Math.floor(Number(t.settlements[n.id])||0);r>0&&e.trackLevels.island>=n.level&&(e.settlements[n.id]=Math.min(r,3))}if(e.items.clear(),Array.isArray(t.items))for(let n of t.items)Bl(n)&&e.items.add(n);e.apply(),dd(t.selectedCrop)&&e.unlocked.has(t.selectedCrop)&&(e.selectedCrop=t.selectedCrop),pd(e.inventory,t.inventory),pd(e.shop.shelf,t.shelf),Array.isArray(t.droneCargo)&&t.droneCargo.forEach((t,n)=>{let r=e.drones.list[n];if(r?.active&&Array.isArray(t))for(let e of t)dd(e)&&r.cargo.add(e,1)}),Array.isArray(t.beds)&&(t.beds.forEach((t,n)=>{if(n>=e.farm.owned||!Array.isArray(t))return;let[r,i,a,o]=t,s=e.farm.beds[n];r!==`empty`&&dd(i)&&(s.state=r===`ready`?`ready`:`growing`,s.crop=i,s.progress=Math.min(1,Math.max(0,Number(a)||0)),s.stock=s.state===`ready`?Math.max(1,Number(o)||_l[i].yield):0)}),e.farm.version++);let a=!n&&Array.isArray(t.player)?t.player:[e.layout.spawn.x,e.layout.spawn.z];return[Number(a[0])||0,Number(a[1])||0]}function xd(e,t,n){try{localStorage.setItem(od,JSON.stringify(md(e,t,n)))}catch{}}function Sd(){try{localStorage.removeItem(od)}catch{}}function Cd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new yr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=wd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=wd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function wd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ir(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Td(e,t,n,r=.04){let i=Math.min(r,e*.45,t*.45,n*.45),a=e/2,o=t/2,s=n/2,c=a-i,l=o-i,u=s-i,d=[],f=(e,t,n)=>{let r=t[0]-e[0],i=t[1]-e[1],a=t[2]-e[2],o=n[0]-e[0],s=n[1]-e[1],c=n[2]-e[2],l=i*c-a*s,u=a*o-r*c,f=r*s-i*o;l*(e[0]+t[0]+n[0])+u*(e[1]+t[1]+n[1])+f*(e[2]+t[2]+n[2])>=0?d.push(e[0],e[1],e[2],t[0],t[1],t[2],n[0],n[1],n[2]):d.push(e[0],e[1],e[2],n[0],n[1],n[2],t[0],t[1],t[2])},p=(e,t,n,r)=>{f(e,t,n),f(e,n,r)};for(let e of[-1,1])p([e*a,-l,-u],[e*a,l,-u],[e*a,l,u],[e*a,-l,u]),p([-c,e*o,-u],[c,e*o,-u],[c,e*o,u],[-c,e*o,u]),p([-c,-l,e*s],[c,-l,e*s],[c,l,e*s],[-c,l,e*s]);if(i>1e-4){for(let e of[-1,1])for(let t of[-1,1])p([e*a,t*l,-u],[e*c,t*o,-u],[e*c,t*o,u],[e*a,t*l,u]),p([e*a,-l,t*u],[e*c,-l,t*s],[e*c,l,t*s],[e*a,l,t*u]),p([-c,e*o,t*u],[-c,e*l,t*s],[c,e*l,t*s],[c,e*o,t*u]);for(let e of[-1,1])for(let t of[-1,1])for(let n of[-1,1])f([e*a,t*l,n*u],[e*c,t*o,n*u],[e*c,t*l,n*s])}let m=new yr;return m.setAttribute(`position`,new ir(new Float32Array(d),3)),m.computeVertexNormals(),m.userData.chamfer=!0,m}var W=Td;function G(e,t,n,r=10){return new pi(e,t,n,r,1)}function K(e,t=1){return new hi(e,t)}function Ed(e,t,n=6,r=16){return new bi(e,t,n,r)}var Dd=Math.PI/2,Od=Math.PI/2,kd=new Qt,Ad=new yt,jd=new I,Md=new I;function q(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=o,c=o){return new L().compose(jd.set(e,t,n),Ad.setFromEuler(kd.set(r,i,a)),Md.set(o,s,c))}var Nd=new z;function Pd(e,t,n){let r=e.getAttribute(`position`),i=e.getAttribute(`normal`),a=r.count,o=new Float32Array(a*3);e.computeBoundingBox();let s=e.boundingBox.min.y,c=Math.max(e.boundingBox.max.y-s,1e-5),l=e.userData.chamfer===!0,u=t.jitter??.03;for(let e=0;e+2<a;e+=3){let a=(i.getX(e)+i.getX(e+1)+i.getX(e+2))/3,d=(i.getY(e)+i.getY(e+1)+i.getY(e+2))/3,f=(i.getZ(e)+i.getZ(e+1)+i.getZ(e+2))/3,p=Math.max(Math.abs(a),Math.abs(d),Math.abs(f)),m=t.color;l&&p<.97?m=d<-.3?t.bottom??t.color:t.chip&&n.chance(t.chip.chance)?t.chip.color:Math.abs(d)<=.3&&t.vbevel!==void 0?t.vbevel:t.bevel??(d>.3?t.top??t.color:t.color):d>.75&&t.top!==void 0?m=t.top:d<-.75&&t.bottom!==void 0&&(m=t.bottom),Nd.setHex(m);let h=1+(n.next()*2-1)*u;for(let n=0;n<3;n++){let i=h*(t.ao===void 0?1:t.ao+(1-t.ao)*hl(0,1,(r.getY(e+n)-s)/c)),a=(e+n)*3;o[a]=Nd.r*i,o[a+1]=Nd.g*i,o[a+2]=Nd.b*i}}e.setAttribute(`color`,new ir(o,3))}function Fd(e){let t=e.index?e.toNonIndexed():e.clone();t.userData={...e.userData};for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&t.deleteAttribute(e);return t.getAttribute(`normal`)||t.computeVertexNormals(),t.clearGroups(),t.morphAttributes={},t}function Id(e,t){for(let n of e.children){let e=n.geometry;if(!e||e.index)continue;let r=e.getAttribute(`position`),i=[];for(let e=0;e<r.count;e+=3)Math.max(r.getY(e),r.getY(e+1),r.getY(e+2))>=t&&i.push(e);if(i.length*3!==r.count){for(let t of Object.keys(e.attributes)){let n=e.getAttribute(t),r=n.itemSize,a=new Float32Array(i.length*3*r),o=0;for(let e of i)for(let t=0;t<3;t++)for(let i=0;i<r;i++)a[o++]=n.array[(e+t)*r+i];e.setAttribute(t,new ir(a,r))}e.computeBoundingSphere(),e.computeBoundingBox()}}return e}function Ld(e,t){let n=e.getAttribute(`position`).count,r=rl[t],i=new Float32Array(n*3);for(let e=0;e<n;e++)i[e*3]=r[0],i[e*3+1]=r[1],i[e*3+2]=r[2];e.setAttribute(`surface`,new ir(i,3))}var J=class{rng;lists=new Map;constructor(e=new U(7)){this.rng=e}add(e,t,n,r){let i=Fd(e);e.dispose(),Pd(i,typeof n==`number`?{color:n}:n,this.rng),r&&i.applyMatrix4(r),t!==`glow`&&Ld(i,t);let a=t===`glow`?`glow`:`solid`,o=this.lists.get(a);return o||(o=[],this.lists.set(a,o)),o.push(i),this}build(e=!0){let t=new R;for(let[n,r]of this.lists){let i=Cd(r,!1);for(let e of r)e.dispose();if(!i)continue;i.computeBoundingSphere();let a=new Ur(i,n===`glow`?nl.glow:il);a.castShadow=e&&n!==`glow`,a.receiveShadow=n!==`glow`,t.add(a)}return this.lists.clear(),t}},Rd={0:`abcdef`,1:`bc`,2:`abged`,3:`abgcd`,4:`fgbc`,5:`afgcd`,6:`afgedc`,7:`abc`,8:`abcdefg`,9:`abcdfg`};function zd(e,t,n,r,i,a,o=.012){let s=r*.55,c=r*.17,l=s+c*2;for(let u=0;u<t.length;u++){let d=Rd[t[u]]??``,f=(u-(t.length-1)/2)*l;for(let t of d){let l=`fbec`.includes(t),u=t===`f`||t===`e`?f-s/2+c/2:t===`b`||t===`c`?f+s/2-c/2:f,d=t===`a`?r/2-c/2:t===`d`?-r/2+c/2:t===`g`?0:t===`f`||t===`b`?r/4:-r/4,p=l?c:s,m=l?r/2:c;e.add(Td(p,m,o,Math.min(p,m)*.2),i,{color:a,jitter:.01},n.clone().multiply(q(u,d,0)))}}}function Bd(e,t,n,r=.016,i=9080985){for(let[a,o,s]of t){let t=n===`x`?q(a,o,s,0,0,Dd):n===`z`?q(a,o,s,Od,0,0):q(a,o,s);e.add(G(r,r*1.1,.02,6),`steel`,i,t)}}function Y(e,t={}){return{color:e.main,bottom:e.mainShade,bevel:e.edge,jitter:.035,ao:.8,chip:{chance:.12,color:V.chip},...t}}function X(e,t={}){return{color:e.accent,bottom:e.accentShade,bevel:e.accentEdge,jitter:.03,chip:{chance:.1,color:V.chip},...t}}var Vd=.49;function Hd(e,t=1){let n=new U(100+t),r=new R,i=new J(n);i.add(G(.085,.085,.15,10),`joint`,V.joint,q(0,0,0,0,0,Dd)),i.add(W(.2,.27,.24,.04),`paint`,Y(e,{top:e.accent}),q(0,-.14,.01)),i.add(W(.206,.05,.246,.012),`paint`,X(e,{chip:void 0}),q(0,-.07,.01)),i.add(G(.024,.024,.2,8),`steel`,V.steel,q(0,-.13,-.14)),i.add(G(.036,.036,.09,8),`joint`,V.jointLight,q(0,-.07,-.14)),r.add(i.build());let a=new R;a.position.set(0,-.27,0),r.add(a);let o=new J(n);o.add(G(.068,.068,.23,10),`joint`,V.joint,q(0,0,0,0,0,Dd)),o.add(G(.06,.054,.12,10),`joint`,V.jointLight,q(0,-.07,0)),o.add(G(.036,.036,.15,10),`steel`,V.steel,q(0,-.15,0)),a.add(o.build());let s=new R;s.position.set(0,-.22,0),a.add(s);let c=new J(n);return c.add(G(.05,.05,.15,8),`joint`,V.joint,q(0,0,0,0,0,Dd)),c.add(W(.23,.07,.33,.025),`rubber`,{color:V.rubber,jitter:.04},q(0,-.035,.04)),c.add(W(.22,.055,.12,.02),`paint`,X(e),q(0,-.002,.145)),s.add(c.build()),{hip:r,knee:a,ankle:s}}function Ud(e,t,n=1){let r=new U(200+n*7+t),i=new R,a=new J(r);a.add(G(.07,.07,.1,10),`joint`,V.joint,q(t*.04,0,0,0,0,Dd)),a.add(W(.13,.24,.15,.03),`paint`,Y(e),q(t*.1,-.11,0)),a.add(W(.14,.07,.16,.02),`paint`,X(e),q(t*.1,-.005,0)),i.add(a.build());let o=new R;o.position.set(t*.1,-.24,0),i.add(o);let s=new J(r);s.add(G(.05,.05,.15,10),`joint`,V.joint,q(0,0,0,0,0,Dd)),s.add(G(.042,.042,.07,8),`joint`,V.jointLight,q(0,-.045,0)),s.add(G(.026,.026,.13,8),`steel`,V.steel,q(0,-.11,0)),s.add(W(.1,.06,.1,.02),`joint`,V.jointLight,q(0,-.19,0)),o.add(s.build());let c=[];for(let t of[1,-1]){let n=new R;n.position.set(t*.032,-.215,0),o.add(n);let i=new J(r);i.add(W(.024,.09,.05,.008),`steel`,V.steelDark,q(0,-.045,0)),i.add(W(.03,.03,.055,.008),`paint`,X(e,{chip:void 0}),q(-t*.008,-.095,0)),n.add(i.build()),c.push(n)}return{shoulder:i,elbow:o,fingerA:c[0],fingerB:c[1]}}function Wd(e,t){let n=new R,r=new J(new U(300));r.add(G(e*1.2,e*1.28,.06,16),`joint`,V.jointDark,q(0,0,0,Od,0,0)),r.add(Ed(e*1.03,e*.13,6,20),`steel`,V.steel,q(0,0,.035)),r.add(G(e*.96,e*.96,.03,18),`glass`,V.glass,q(0,0,.032,Od,0,0)),r.add(Ed(e*.56,e*.05,4,16),`joint`,V.jointLight,q(0,0,.05)),n.add(r.build());let i=new R;i.position.z=.052,n.add(i);let a=new J(new U(301));return a.add(G(e*.36,e*.36,.008,16),`glow`,t,q(0,0,0,Od,0,0)),a.add(K(e*.08,0),`glow`,V.glowWhite,q(-e*.2,e*.2,.006)),i.add(a.build(!1)),{root:n,pupil:i}}function Gd(e,t){let n=new R,r=new J(new U(400));return r.add(W(.09,.05,.09,.015),`joint`,V.joint,q(0,.025,0)),r.add(G(.011,.017,e,6),`steel`,V.steel,q(0,e/2+.04,0)),r.add(G(.024,.024,.03,8),`joint`,V.jointLight,q(0,e*.45,0)),r.add(K(.04,1),`glow`,t,q(0,e+.06,0)),n.add(r.build()),n}function Kd(e){let t=new J(new U(500));t.add(W(.72,.48,.05,.02),`joint`,{color:V.joint,ao:.7},q(0,0,0)),t.add(W(.74,.05,.34,.02),`joint`,V.jointLight,q(0,-.21,-.18));for(let e of[-.35,.35])t.add(G(.016,.016,.42,6),`steel`,V.steel,q(e,-.02,-.34));t.add(W(.74,.035,.035,.01),`paint`,X(e),q(0,.18,-.34));for(let n of[-1,1])t.add(W(.035,.035,.34,.01),`paint`,X(e),q(n*.36,.18,-.17)),t.add(W(.02,.12,.32,.006),`paint`,Y(e,{chip:void 0}),q(n*.36,-.13,-.17));return t.build()}var qd=.24,Jd=5216828,Yd=8176204,Xd=3832372,Zd=7178810;function Qd(){let e=el,t=new J(new U(71));t.add(W(1.58,.2,1.58,.04),`ground`,{color:V.dirtDark,top:5978919,jitter:.05},q(0,.1,0));for(let e of[-.45,0,.45])t.add(W(1.42,.07,.27,.03),`ground`,{color:V.dirt,top:8410938,jitter:.08,ao:.8},q(0,.205,e));for(let n of[-1,1])t.add(W(1.84,.26,.12,.03),`paint`,Y(e,{ao:.75}),q(0,.13,n*.86)),t.add(W(.12,.26,1.6,.03),`paint`,Y(e,{ao:.75}),q(n*.86,.13,0));for(let n of[-1,1])for(let r of[-1,1])t.add(W(.2,.31,.2,.035),`paint`,X(e),q(n*.86,.155,r*.86));t.add(G(.06,.07,.05,8),`joint`,V.jointDark,q(.86,.335,.86)),t.add(G(.035,.035,1.5,8),`steel`,V.steel,q(-.86,.33,0,Od,0,0));for(let e of[-.45,0,.45])t.add(G(.022,.03,.12,6),`steel`,V.steelDark,q(-.78,.33,e,0,0,Dd));return t.add(W(.12,.12,.12,.02),`joint`,V.joint,q(-.86,.36,-.82)),Bd(t,[[-.92,.2,.5],[-.92,.2,-.5]],`x`,.014),t.build()}function $d(){let e=el,t=new J(new U(74));t.add(W(1.5,.06,1.5,.03),`ground`,{color:V.dirt,top:V.dirtLight,jitter:.06,ao:.85},q(0,.02,0));for(let e of[-.42,0,.42])t.add(W(1.28,.05,.2,.02),`ground`,{color:V.dirtDark,top:V.dirt,jitter:.1,ao:.8},q(0,.06,e,0,e*.08,0));for(let n of[-1,1])for(let r of[-1,1])t.add(G(.03,.035,.34,5),`steel`,V.steelDark,q(n*.82,.17,r*.82)),t.add(G(.045,.045,.06,6),`paint`,X(e),q(n*.82,.35,r*.82));for(let e of[-1,1])t.add(W(1.64,.018,.018,0),`joint`,V.jointLight,q(0,.28,e*.82)),t.add(W(.018,.018,1.64,0),`joint`,V.jointLight,q(e*.82,.28,0));return t.build(!1)}function ef(){let e=new J(new U(72));return e.add(G(.045,.045,.05,8),`glow`,0xffffff,q(0,0,0)),e.build(!1)}function tf(){let e=new J(new U(73));e.add(G(.012,.016,.1,4),`ground`,Zd,q(0,.05,0));for(let t of[-1,1])e.add(W(.1,.012,.06,.004),`ground`,{color:Yd,jitter:.05},q(t*.05,.1,0,0,0,t*.35));return e.build(!1)}function nf(e,t,n,r,i,a=0,o=Jd){for(let s=0;s<n;s++){let c=s/n*H+t.range(-.3,.3),l=r*t.range(.8,1.15);e.add(G(0,.035,l,3),`ground`,{color:t.chance(.5)?o:Yd,ao:.6,jitter:.05},q(Math.cos(c)*.03,a+l/2,Math.sin(c)*.03,Math.sin(c)*i,0,-Math.cos(c)*i))}}function rf(){let e=new U(81),t=new J(e);return t.add(G(.065,.04,.1,6),`ground`,{color:0xf08a2c,top:0xf7a24a,jitter:.04},q(0,.02,0)),nf(t,e,5,.3,.4,.06,Yd),t.build()}function af(){let e=new J(new U(82));for(let t=0;t<7;t++){let n=t/7*H;e.add(K(.13,0),`ground`,{color:t%2?9426522:7651914,bottom:Xd,jitter:.06},q(Math.cos(n)*.12,.08,Math.sin(n)*.12,Math.sin(n)*.5,n,-Math.cos(n)*.5,1,.55,1.2))}return e.add(K(.12,1),`ground`,{color:0xb6ea7a,bottom:9426522},q(0,.12,0,0,0,0,1,.8,1)),e.build()}function of(){let e=new U(83),t=new J(e);t.add(G(.015,.015,.7,5),`steel`,V.steelDark,q(.07,.35,-.05));for(let n=0;n<6;n++){let n=e.range(0,H),r=e.range(.04,.12);t.add(K(e.range(.1,.15),0),`ground`,{color:e.pick([Jd,Xd,Yd]),jitter:.06},q(Math.cos(n)*r,e.range(.16,.48),Math.sin(n)*r))}for(let e=0;e<4;e++){let n=e/4*H+.4;t.add(K(.065,1),`ground`,{color:0xe8453a,top:0xff6a55,jitter:.04},q(Math.cos(n)*.15,.2+e*.07,Math.sin(n)*.15))}return t.build()}function sf(){let e=new U(84),t=new J(e);t.add(G(.025,.035,.95,5),`ground`,{color:Zd,ao:.7},q(0,.475,0));for(let n=0;n<5;n++){let r=n/5*H+e.range(-.3,.3),i=.2+n*.13;t.add(W(.06,.012,.38,.004),`ground`,{color:e.chance(.5)?Jd:Yd,jitter:.05},q(Math.sin(r)*.16,i,Math.cos(r)*.16,.45,r,0))}return t.add(G(.045,.05,.22,6),`ground`,{color:0xf5cf3f,top:0xffe27a},q(.06,.62,0,0,0,-.3)),t.add(G(.01,.05,.16,5),`ground`,Yd,q(.075,.53,0,0,0,-.3)),t.add(G(0,.03,.09,4),`ground`,0xc98a3c,q(.03,.97,0)),t.build()}function cf(){let e=new J(new U(85));e.add(K(.26,1),`ground`,{color:0xe88a2a},q(0,.2,0,0,0,0,1,.72,1));for(let t=0;t<8;t++){let n=t/8*H;e.add(K(.13,1),`ground`,{color:t%2?0xf2952f:0xe07f24,top:0xf7aa4a,bottom:0xb85f1c},q(Math.cos(n)*.17,.2,Math.sin(n)*.17,0,-n,0,.75,1.35,1.1))}return e.add(G(.025,.035,.12,5),`ground`,6969898,q(0,.42,0,.2,0,.15)),e.add(W(.3,.014,.24,.006),`ground`,{color:Jd,jitter:.06},q(-.22,.05,.18,.1,.6,.1)),e.build()}function lf(){let e=new U(86),t=new J(e);for(let n=0;n<5;n++){let n=e.range(0,H),r=e.range(.03,.11);t.add(K(e.range(.1,.14),0),`ground`,{color:e.pick([Xd,3107402,Jd]),jitter:.07},q(Math.cos(n)*r,e.range(.12,.34),Math.sin(n)*r))}for(let n=0;n<7;n++){let r=n/7*H+e.range(-.2,.2);t.add(K(.04,0),`glow`,7332863,q(Math.cos(r)*.15,e.range(.14,.4),Math.sin(r)*.15))}return t.build()}function uf(){let e=new U(87),t=new J(e);t.add(K(.36,0),`steel`,{color:0xb59bff,top:0xd9ccff,bottom:8218825,jitter:.08},q(0,.3,0,.3,.2,0,1,.85,1));for(let e=0;e<3;e++){let n=e/3*H;t.add(G(0,.05,.22,4),`glow`,0xc9b6ff,q(Math.cos(n)*.12,.6,Math.sin(n)*.12,Math.sin(n)*.4,0,-Math.cos(n)*.4))}return nf(t,e,6,.22,1.1,.02,Xd),t.build()}function df(){return[rf(),af(),of(),sf(),cf(),lf(),uf()]}var ff=(e,t)=>e.flatMap(e=>t.map(t=>[e,t])),pf=[ff([-.48,0,.48],[-.45,0,.45]),ff([-.38,.38],[-.4,.4]),ff([-.38,.38],[-.4,.4]),ff([-.45,0,.45],[-.36,.36]),[[-.36,-.2],[.36,.25]],ff([-.38,.38],[-.4,.4]),[[0,0]]],mf=Vd+.07,hf=.62,gf=Math.PI/.55,_f=[];for(let e of[-.115,.02])for(let t of[-.255,-.1])for(let n of[-.21,0,.21])_f.push([n,e,t,(n*7+t*13+e*5)%.3-.15]);var vf=new L,yf=new z;function bf(e){let t=new J(new U(11));t.add(W(.91,.66,.77,.03),`joint`,{color:V.joint,jitter:.02},q(0,.42000000000000004,0)),t.add(W(.95,.42,.51,.035),`paint`,Y(e),q(0,.30000000000000004,.15)),t.add(W(.95,.42,.28,.035),`paint`,Y(e),q(0,.30000000000000004,-.265)),t.add(W(.95,.23,.81,.045),`paint`,X(e),q(0,.6449999999999999,0));for(let e=0;e<3;e++)t.add(W(.34,.035,.05,.012),`joint`,V.joint,q(.17,.775,-.2+e*.085));for(let n of[-1,1])t.add(W(.012,.06,.44,.004),`paint`,X(e,{chip:void 0}),q(n*.478,.17000000000000004,.15)),zd(t,`5`,q(n*.477,.33999999999999997,-.265,0,n*Math.PI/2,0),.19,`paint`,V.jointDark),t.add(G(.105,.105,.05,12),`joint`,V.joint,q(n*.485,.4,.08,0,0,Dd));t.add(W(.25,.2,.03,.02),`joint`,V.jointDark,q(.24,.28,.408));for(let e=0;e<4;e++)t.add(W(.21,.022,.026,.008),`steel`,V.steelDark,q(.24,.835+e*.044+-.62,.422));for(let n of[-.32,.32])t.add(G(.035,.04,.03,10),`joint`,V.jointDark,q(n,.62,.405,Od,0,0)),t.add(G(.026,.026,.02,10),`glow`,e.glowSecondary,q(n,.62,.418,Od,0,0));return Bd(t,[[-.41,.135,.405],[.41,.135,.405],[.41,.46499999999999997,.405],[-.41,.46499999999999997,.405]],`z`),t.build()}var xf=class{root=new R;hips=new R;body=new R;legL;legR;armL;armR;eye;antenna;statusLed;walkPhase=0;walkWeight=0;lean=0;lastSpeed=0;blinkTimer=1.5;blinkTime=-1;antX=0;antVX=0;antZ=0;antVZ=0;rack;cargo;work=0;workTarget=0;shakeTime=-1;bumpTime=-1;constructor(e=el){this.root.add(this.hips);let t=new J(new U(12));t.add(W(.6,.2,.44,.05),`joint`,{color:V.joint,ao:.7},q(0,mf+.03,0)),t.add(W(.34,.08,.3,.02),`steel`,V.steelDark,q(0,mf+.15,0)),this.hips.add(t.build()),this.legL=Hd(e,1),this.legR=Hd(e,2),this.legL.hip.position.set(.22,mf,0),this.legR.hip.position.set(-.22,mf,0),this.hips.add(this.legL.hip,this.legR.hip),this.body.position.y=hf,this.hips.add(this.body),this.body.add(bf(e)),this.eye=Wd(.155,e.glow),this.eye.root.position.set(-.13,.31000000000000005,.405),this.body.add(this.eye.root);let n=new J(new U(13));n.add(G(.02,.02,.02,8),`glow`,V.glowRed,q(0,0,0,Od,0,0)),this.statusLed=n.build(!1),this.statusLed.position.set(.34,.42000000000000004,.418),this.body.add(this.statusLed),this.antenna=Gd(.42,e.glowSecondary),this.antenna.position.set(-.3,.7599999999999999,-.24),this.body.add(this.antenna),this.rack=Kd(e),this.rack.position.set(0,.38,-.43),this.body.add(this.rack);let r=new J(new U(14));r.add(W(.15,.13,.13,.025),`paint`,{color:0xffffff,bevel:0xf4efe6,bottom:0xb9b2a6,jitter:.04});let i=r.build().children[0].geometry;this.cargo=new ti(i,nl.paint,_f.length),this.cargo.count=0,this.cargo.castShadow=!0,this.cargo.frustumCulled=!1;for(let e=0;e<_f.length;e++){let[t,n,r,i]=_f[e];this.cargo.setMatrixAt(e,vf.makeRotationY(i).setPosition(t,n,r)),this.cargo.setColorAt(e,yf.setRGB(1,1,1))}this.rack.add(this.cargo),this.armL=Ud(e,1,1),this.armR=Ud(e,-1,2),this.armL.shoulder.position.set(.5,.4,.08),this.armR.shoulder.position.set(-.5,.4,.08),this.body.add(this.armL.shoulder,this.armR.shoulder)}setCargo(e){let t=Math.min(e.length,_f.length);for(let n=0;n<t;n++)this.cargo.setColorAt(n,yf.setHex(e[n]));this.cargo.count=t,this.cargo.instanceColor&&(this.cargo.instanceColor.needsUpdate=!0)}setWorking(e){this.workTarget=+!!e}shake(){this.shakeTime=0}bump(){this.bumpTime=0}update(e,t,n,r){this.walkWeight=dl(this.walkWeight,+(n>.15),9,e);let i=this.walkWeight;this.walkPhase+=n*e*gf;let a=Math.sin(this.walkPhase),o=Math.cos(this.walkPhase),s=.55*i,c=a*s,l=-a*s,u=Math.max(0,-o)*.9*i,d=Math.max(0,o)*.9*i;this.legL.hip.rotation.x=c,this.legR.hip.rotation.x=l,this.legL.knee.rotation.x=u,this.legR.knee.rotation.x=d,this.legL.ankle.rotation.x=-(c+u)*.85,this.legR.ankle.rotation.x=-(l+d)*.85,this.hips.position.y=-Vd*(1-Math.cos(a*s));let f=(1-i)*Math.sin(t*2.2)*.018;this.body.position.y=hf+f-Math.abs(o)*.02*i,this.lean=dl(this.lean,ml(n/4,0,1.4)*.11,6,e),this.body.rotation.x=this.lean,this.body.rotation.z=a*.045*i+ml(-r*.03,-.12,.12)*i;let p=(1-i)*Math.sin(t*1.6)*.05;this.armL.shoulder.rotation.x=-a*.5*i+p,this.armR.shoulder.rotation.x=a*.5*i+p,this.armL.elbow.rotation.x=-.3-Math.max(0,a)*.25*i,this.armR.elbow.rotation.x=-.3-Math.max(0,-a)*.25*i;let m=.12+Math.sin(t*.9)*.05;if(this.armL.fingerA.rotation.z=m,this.armL.fingerB.rotation.z=-m,this.armR.fingerA.rotation.z=m,this.armR.fingerB.rotation.z=-m,this.work=dl(this.work,this.workTarget,10,e),this.work>.01){let e=this.work,n=.05+Math.max(0,Math.sin(t*11))*.3;this.armL.shoulder.rotation.x+=(-1.25-this.armL.shoulder.rotation.x)*e,this.armL.elbow.rotation.x+=(-.15+Math.sin(t*11)*.12-this.armL.elbow.rotation.x)*e,this.armL.fingerA.rotation.z+=(n-this.armL.fingerA.rotation.z)*e,this.armL.fingerB.rotation.z+=(-n-this.armL.fingerB.rotation.z)*e,this.body.rotation.x+=.12*e}let h=0;if(this.shakeTime>=0){this.shakeTime+=e;let t=this.shakeTime/.6;t>=1?this.shakeTime=-1:h=Math.sin(t*Math.PI*6)*.28*(1-t)}this.body.rotation.y=h;let g=1;if(this.bumpTime>=0){this.bumpTime+=e;let t=this.bumpTime/.22;t>=1?this.bumpTime=-1:g=1-Math.sin(t*Math.PI)*.12}this.rack.scale.set(2-g,g,2-g);let _=(n-this.lastSpeed)/Math.max(e,1e-4);this.lastSpeed=n;let v=ml(-_*.02,-.5,.5)-i*.12,y=ml(r*.05,-.45,.45);this.antVX+=(-(this.antX-v)*140-this.antVX*7)*e,this.antX+=this.antVX*e,this.antVZ+=(-(this.antZ-y)*140-this.antVZ*7)*e,this.antZ+=this.antVZ*e,this.antenna.rotation.set(this.antX,0,this.antZ),this.blinkTimer-=e,this.blinkTimer<=0&&(this.blinkTime=0,this.blinkTimer=2+Math.random()*4);let b=1;if(this.blinkTime>=0){this.blinkTime+=e;let t=this.blinkTime/.14;t>=1?this.blinkTime=-1:b=1-Math.sin(t*Math.PI)*.92}this.eye.pupil.scale.y=b,this.eye.pupil.position.x=dl(this.eye.pupil.position.x,ml(r*.012,-.035,.035),10,e),this.statusLed.visible=t*1.1%1<.12}},Sf=[12,16,21,27,34,44],Cf=[55,57.5,60,62.5,65,67.5].map(e=>e*ul),wf=1,Tf=35,Ef=.6,Df=.5,Of=1.8,kf=typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches===!0,Af=class{camera;yaw=45*ul;screenRight=new I;screenUp=new I;distance=Sf[wf];pitch=Cf[wf];focusX=0;focusZ=0;maxFocusRadius=1/0;zoomIndex=wf;leadX=0;leadZ=0;trauma=0;shakeT=0;constructor(e){this.camera=new pa(Tf,e,.5,400),this.screenRight.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),this.screenUp.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.place()}get zoomStep(){return this.zoomIndex}shake(e){kf||(this.trauma=ml(this.trauma+e,0,1))}zoomBy(e){this.zoomIndex=ml(this.zoomIndex+e,0,Sf.length-1)}snapTo(e,t){this.focusX=e,this.focusZ=t,this.leadX=0,this.leadZ=0,this.place()}update(e,t,n,r,i){this.leadX=dl(this.leadX,r*.3,3,e),this.leadZ=dl(this.leadZ,i*.3,3,e);let a=t+this.leadX,o=n+this.leadZ,s=Math.hypot(a,o);s>this.maxFocusRadius&&(a*=this.maxFocusRadius/s,o*=this.maxFocusRadius/s),this.focusX=dl(this.focusX,a,6,e),this.focusZ=dl(this.focusZ,o,6,e),this.distance=dl(this.distance,Sf[this.zoomIndex],7,e),this.pitch=dl(this.pitch,Cf[this.zoomIndex],7,e),this.shakeT+=e,this.trauma=Math.max(0,this.trauma-Of*e),this.place()}horizontalOffset(){return Math.cos(this.pitch)*this.distance}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}place(){let e=Math.cos(this.pitch)*this.distance;if(this.camera.position.set(this.focusX-this.screenUp.x*e,Ef+Math.sin(this.pitch)*this.distance,this.focusZ-this.screenUp.z*e),this.camera.lookAt(this.focusX,Ef,this.focusZ),this.trauma>0){let e=this.shakeT,t=this.trauma*this.trauma*Df*(this.distance/Sf[wf]),n=Math.sin(e*37.1)*.6+Math.sin(e*61.7+1.3)*.4,r=Math.sin(e*41.3+2.1)*.6+Math.sin(e*67.9+.7)*.4;this.camera.position.x+=this.screenRight.x*n*t,this.camera.position.z+=this.screenRight.z*n*t,this.camera.position.y+=r*t}}};function jf(e,t){let n=new Tn,r=new yi(10,32,16),i=r.getAttribute(`position`),a=new Float32Array(i.count*3),o=new z(V.skyTop),s=new z(V.skyHorizon),c=new z(V.hemiGround),l=new z;for(let e=0;e<i.count;e++){let t=i.getY(e)/10;t>=0?l.copy(s).lerp(o,t**.6):l.copy(s).lerp(c,(-t)**.45).multiplyScalar(.8),a[e*3]=l.r,a[e*3+1]=l.g,a[e*3+2]=l.b}r.setAttribute(`color`,new ir(a,3));let u=new jr({vertexColors:!0,side:1});n.add(new Ur(r,u));let d=new yi(1.4,16,8),f=new jr({color:new z(V.sun).multiplyScalar(14)}),p=new Ur(d,f);p.position.copy(t).multiplyScalar(8),n.add(p);let m=new lo(e),h=m.fromScene(n,.035);return m.dispose(),r.dispose(),u.dispose(),d.dispose(),f.dispose(),h.texture}var Mf=new I(0,1,0),Nf=new I,Pf=class{sun;hemi;sunDir=new I;lightRight=new I;lightUp=new I;halfSize=0;mapSize=2048;constructor(e,t){let n=new I(Math.cos(t),0,-Math.sin(t)),r=new I(-Math.sin(t),0,-Math.cos(t)),i=n.multiplyScalar(-1).addScaledVector(r,.45).normalize(),a=48*ul;this.sunDir.copy(i).multiplyScalar(Math.cos(a)).setY(Math.sin(a)).normalize(),this.hemi=new ta(V.hemiSky,V.hemiGround,1.15),e.add(this.hemi),this.sun=new ga(V.sun,3.1),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.sun.shadow.radius=3;let o=this.sun.shadow.camera;o.near=1,o.far=140,e.add(this.sun,this.sun.target);let s=this.sunDir.clone().negate();this.lightRight.crossVectors(s,Mf).normalize(),this.lightUp.crossVectors(this.lightRight,s).normalize()}update(e,t,n){let r=Math.round((8+n*.62)*2)/2;if(r!==this.halfSize){this.halfSize=r;let e=this.sun.shadow.camera;e.left=-r,e.right=r,e.top=r,e.bottom=-r,e.updateProjectionMatrix()}let i=this.halfSize*2/this.mapSize;Nf.set(e,0,t);let a=Nf.dot(this.lightRight),o=Nf.dot(this.lightUp);Nf.addScaledVector(this.lightRight,Math.round(a/i)*i-a),Nf.addScaledVector(this.lightUp,Math.round(o/i)*i-o),this.sun.target.position.copy(Nf),this.sun.position.copy(Nf).addScaledVector(this.sunDir,60)}applyQuality(e){this.sun.castShadow=e.shadows,e.shadowMapSize!==this.mapSize&&(this.mapSize=e.shadowMapSize,this.sun.shadow.mapSize.set(this.mapSize,this.mapSize),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)}},Ff=.28,If=6,Lf=.9,Rf=class{list=[];add(e,t,n,r,i){let a={root:e,x:t,z:n,half:r,height:i,opacity:1,clones:null};return this.list.push(a),a}remove(e){let t=this.list.indexOf(e);t>=0&&this.list.splice(t,1),this.restore(e)}update(e,t,n,r,i,a){for(let o of this.list){let s=o.x-t,c=o.z-n,l=s*r+c*i,u=Math.abs(s*i-c*r),d=o.half*1.3+.35,f=!1;l>-o.half&&u<d&&(f=Lf+Math.max(0,l-o.half)*a<o.height);let p=f?Ff:1;if(o.opacity===p)continue;let m=Math.min(1,e*If);o.opacity+=(p-o.opacity)*m,Math.abs(o.opacity-p)<.01&&(o.opacity=p),o.opacity>=1?this.restore(o):(o.clones||o.onFade?.(!0),this.apply(o))}}apply(e){e.clones||(e.clones=new Map,e.root.traverse(t=>{let n=t;if(!n.isMesh||Array.isArray(n.material))return;let r=n.material,i=e.clones.get(r);i||(i=r.clone(),i.transparent=!0,i.userData.baseOpacity=r.transparent?r.opacity:1,e.clones.set(r,i)),n.userData.origMaterial=r,n.material=i}));for(let t of e.clones.values())t.opacity=t.userData.baseOpacity*e.opacity}restore(e){if(e.clones){e.root.traverse(e=>{let t=e;t.isMesh&&t.userData.origMaterial&&(t.material=t.userData.origMaterial,delete t.userData.origMaterial)});for(let t of e.clones.values())t.dispose();e.clones=null,e.opacity=1,e.onFade?.(!1)}}},zf={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Bf=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Vf=new ma(-1,1,1,-1,0,1),Hf=new class extends yr{constructor(){super(),this.setAttribute(`position`,new sr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new sr([0,2,0,0,2,0],2))}},Uf=class{constructor(e){this._mesh=new Ur(Hf,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Wf=class extends Bf{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ki?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ei.clone(e.uniforms),this.material=new ki({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Uf(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Gf=class extends Bf{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Kf=class extends Bf{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},qf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new F);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wf(zf),this.copyPass.material.blending=0,this.timer=new Sa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Gf!==void 0&&(r instanceof Gf?n=!0:r instanceof Kf&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new F);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Jf={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Yf=class extends Bf{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ei.clone(Jf.uniforms),this.material=new Ai({name:Jf.name,uniforms:this.uniforms,vertexShader:Jf.vertexShader,fragmentShader:Jf.fragmentShader}),this._fsQuad=new Uf(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Dt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Xf=class extends Bf{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new z}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Zf={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Qf=class e extends Bf{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new F(256,256):new F(e.x,e.y),this.clearColor=new z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Bt(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Bt(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Zf;this.highPassUniforms=Ei.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ki({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new F(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ei.clone(zf.uniforms),this.blendMaterial=new ki({uniforms:this.copyUniforms,vertexShader:zf.vertexShader,fragmentShader:zf.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z,this._oldClearAlpha=1,this._basic=new jr,this._fsQuad=new Uf(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new F(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new ki({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new F(.5,.5)},direction:{value:new F(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new ki({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Qf.BlurDirectionX=new F(1,0),Qf.BlurDirectionY=new F(0,1);var $f=2.3,ep=.55,tp=.45,np=class{renderer;scene;camera;composer=null;bloom=null;enabled=!1;msaa=!1;size=new F;constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n}configure(e,t){if(this.enabled=e,!e)return;if(this.composer&&this.msaa===t){this.resize();return}this.dispose(),this.msaa=t;let n=this.renderer;n.getDrawingBufferSize(this.size);let r=new qf(n,new Bt(this.size.x,this.size.y,{type:g,samples:t?4:0}));r.addPass(new Xf(this.scene,this.camera)),this.bloom=new Qf(new F(this.size.x/2,this.size.y/2),ep,tp,$f),r.addPass(this.bloom),r.addPass(new Yf),this.composer=r,this.resize()}resize(){if(!this.composer)return;let e=this.renderer,t=e.domElement.clientWidth||window.innerWidth,n=e.domElement.clientHeight||window.innerHeight;this.composer.setPixelRatio(e.getPixelRatio()),this.composer.setSize(t,n)}get sceneTarget(){return this.enabled&&this.composer?this.composer.renderTarget1:null}render(){this.enabled&&this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}dispose(){this.composer&&(this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.bloom?.dispose(),this.composer=null,this.bloom=null)}},rp=new L,ip=new I,ap=new yt,op=new I,sp=new I,cp=new Qt,lp=new I(0,1,0),up=class e{cap;gravity;mode;mesh;n=0;f;static STRIDE=13;constructor(t,n,r,i,a){this.cap=r,this.gravity=i,this.mode=a,this.mesh=new ti(t,n,r),this.mesh.instanceMatrix.setUsage(qe),this.mesh.instanceColor=new qr(new Float32Array(r*3),3),this.mesh.instanceColor.setUsage(qe),this.mesh.count=0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.f=new Float32Array(r*e.STRIDE)}emit(t,n,r,i,a,o,s,c,l,u,d){if(this.n>=this.cap)return;let f=this.n++*e.STRIDE,p=this.f;p[f]=n,p[f+1]=r,p[f+2]=i,p[f+3]=a,p[f+4]=o,p[f+5]=s,p[f+6]=t,p[f+7]=c,p[f+8]=l,p[f+9]=u,p[f+10]=d.r,p[f+11]=d.g,p[f+12]=d.b}update(t){let n=this.f,r=e.STRIDE,i=this.mesh.instanceMatrix.array,a=this.mesh.instanceColor.array,o=this.gravity,s=0;for(;s<this.n;){let e=s*r,c=t-n[e+6],l=n[e+7];if(c>=l){let t=--this.n*r;if(t!==e)for(let i=0;i<r;i++)n[e+i]=n[t+i];continue}let u=c/l,d=n[e+8],f=n[e+9],p=n[e]+n[e+3]*c,m=n[e+1]+n[e+4]*c+.5*o*c*c,h=n[e+2]+n[e+5]*c,g=d;switch(this.mode){case`tumble`:m<.04&&(m=.04),g=d*(u<.7?1:1-(u-.7)/.3),ap.setFromEuler(cp.set(f*c,f*c*.7,f*.3)),op.setScalar(g);break;case`spark`:case`drop`:sp.set(n[e+3],n[e+4]+o*c,n[e+5]).normalize(),ap.setFromUnitVectors(lp,sp),g=this.mode===`spark`?d*(1-u):d,op.set(g,g*(this.mode===`spark`?1.4:1),g);break;case`puff`:{let t=(1-Math.exp(-2.5*c))/2.5;p=n[e]+n[e+3]*t,m=n[e+1]+n[e+4]*t+.25*c,h=n[e+2]+n[e+5]*t,g=d*(.45+u*.9)*(u>.65?(1-u)/.35:1),ap.setFromEuler(cp.set(f,f*2.1+c*.6,0)),op.setScalar(g);break}}rp.compose(ip.set(p,m,h),ap,op),rp.toArray(i,s*16),a[s*3]=n[e+10],a[s*3+1]=n[e+11],a[s*3+2]=n[e+12],s++}let c=this.n;if(this.mesh.count=c,this.mesh.visible=c>0,c>0){let e=this.mesh.instanceMatrix;e.clearUpdateRanges(),e.addUpdateRange(0,c*16),e.needsUpdate=!0;let t=this.mesh.instanceColor;t.clearUpdateRanges(),t.addUpdateRange(0,c*3),t.needsUpdate=!0}}};function dp(e){return e.children[0].geometry}var fp=[new z(V.dirt),new z(V.dirtDark),new z(V.dirtLight)],pp=[new z(5216828),new z(8176204)],mp=[new z(0xffd45a),new z(0xffb347),new z(0xfff1c2)],hp=new z(0xe9e2d4),gp=new z(0xf4f1fb),_p=new z(1,1,1),vp=new z,yp=class{root=new R;time=0;densityValue=1;rng=new U(77);bits;sparks;drops;puffs;constructor(){let e=new J(new U(1801));e.add(W(.11,.08,.11,.025),`paint`,{color:0xffffff,jitter:.06}),this.bits=new up(dp(e.build(!1)),il,240,-11,`tumble`);let t=new J(new U(1802));t.add(W(.035,.14,.035,.008),`glow`,0xffffff),this.sparks=new up(dp(t.build(!1)),nl.glow,160,-5,`spark`);let n=new J(new U(1803));n.add(G(.016,.026,.15,5),`glow`,0xffffff);let r=new jr({color:new z(V.water).multiplyScalar(1.35),transparent:!0,opacity:.78,depthWrite:!1});this.drops=new up(dp(n.build(!1)),r,2e3,-9.8,`drop`);let i=new J(new U(1804));i.add(K(.2,0),`paint`,{color:0xffffff,bottom:0xd6d1e4,jitter:.04}),this.puffs=new up(dp(i.build(!1)),il,120,0,`puff`);for(let e of[this.bits,this.sparks,this.drops,this.puffs])this.root.add(e.mesh)}setQuality(e){this.densityValue=e===`low`?.5:e===`medium`?.75:1}get density(){return this.densityValue}count(e){return Math.max(1,Math.round(e*this.densityValue))}update(e){this.time+=e,this.bits.update(this.time),this.sparks.update(this.time),this.drops.update(this.time),this.puffs.update(this.time)}harvest(e,t,n,r){let i=this.rng,a=this.count(10);for(let o=0;o<a;o++){let a=o%5,s=a<2?fp[o%3]:a<4?pp[o%2]:vp.setHex(r),c=i.range(0,Math.PI*2),l=i.range(.6,1.8);this.bits.emit(this.time,e+i.range(-.5,.5),t,n+i.range(-.5,.5),Math.cos(c)*l,i.range(2.2,3.8),Math.sin(c)*l,i.range(.7,1.1),i.range(.45,.85)*(a<2?1:.8),i.range(4,10),s)}}sale(e,t,n){let r=this.rng,i=this.count(12);for(let a=0;a<i;a++){let i=r.range(0,Math.PI*2),o=r.range(.8,2.2);this.sparks.emit(this.time,e,t,n,Math.cos(i)*o,r.range(2.5,4.5),Math.sin(i)*o,r.range(.45,.75),r.range(.8,1.2),0,mp[a%3])}}sparksAt(e,t,n,r,i){let a=this.rng;vp.setHex(i);let o=this.count(r);for(let r=0;r<o;r++){let r=a.range(0,Math.PI*2),i=a.range(.5,1.6);this.sparks.emit(this.time,e,t,n,Math.cos(r)*i,a.range(1,2.6),Math.sin(r)*i,a.range(.3,.55),a.range(.6,.9),0,vp)}}dust(e,t,n,r){let i=this.rng,a=this.count(r);for(let r=0;r<a;r++){let o=r/a*Math.PI*2+i.range(-.2,.2),s=i.range(.8,1.6)*(.6+n*.25);this.puffs.emit(this.time,e+Math.cos(o)*n,.15,t+Math.sin(o)*n,Math.cos(o)*s,i.range(.1,.5),Math.sin(o)*s,i.range(.8,1.3),i.range(.9,1.5),i.range(0,6),hp)}}steam(e,t,n){let r=this.rng;this.puffs.emit(this.time,e+r.range(-.05,.05),t,n+r.range(-.05,.05),r.range(.05,.25),r.range(1.1,1.5),r.range(-.1,.1),r.range(1.8,2.4),r.range(.95,1.3),r.range(0,6),gp)}drop(e,t,n,r,i,a,o,s=1){this.drops.emit(this.time,e,t,n,r,i,a,o,s,0,_p)}get alive(){return this.bits.n+this.sparks.n+this.drops.n+this.puffs.n}},Z=el,bp=new ji({color:0xd9f4ff,transparent:!0,opacity:.3,roughness:.08,metalness:.1,depthWrite:!1,flatShading:!0});function xp(){}function Sp(e,t,n){e.add(W(t,.18,n,.05),`joint`,{color:V.joint,top:V.jointLight,ao:.7},q(0,.09,0)),e.add(W(t-.2,.05,n-.2,.02),`paint`,Y(Z,{chip:void 0,jitter:.02}),q(0,.205,0));for(let r of[-1,1])for(let i of[-1,1])e.add(W(.34,.26,.34,.05),`paint`,X(Z),q(r*(t/2-.17),.13,i*(n/2-.17)))}function Cp(e,t,n,r,i){return q(e,t,n,0,Math.atan2(r,i),0).multiply(q(0,0,0,Math.PI/2,0,0))}function wp(e,t,n,r){let i=new R;return i.position.set(t,n,r),e.add(i),{g:i,b:new J(new U(Math.round((t+7)*31+(n+3)*17+r*13)))}}function Tp(e){let t=new R,n=new J(new U(400+e));Sp(n,3.8,3.8);let r=e>=3?[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]]:e>=2?[[-.9,-.75],[.9,-.75],[0,.85]]:[[-.85,0],[.85,0]],i=e>=3?.66:.72,a=new R;t.add(a);let o=new J(new U(401)),s=0;if(r.forEach(([t,r],a)=>{let c=2.3+e*.25+a%2*.35,l=.55;s=Math.max(s,l+c+.5);for(let e=0;e<4;e++){let a=e/4*Math.PI*2+Math.PI/4;n.add(G(.05,.06,.4,6),`steel`,V.steelDark,q(t+Math.cos(a)*i*.75,.42,r+Math.sin(a)*i*.75))}n.add(G(i*.9,i*.75,.22,14),`joint`,V.joint,q(t,.53,r)),n.add(G(i,i,c,14),`paint`,Y(Z,{jitter:.04}),q(t,l+c/2,r));for(let e=0;e<4;e++){let a=e/4*Math.PI*2;n.add(W(.03,c-.2,.03,.01),`joint`,V.jointLight,q(t+Math.cos(a)*(i+.005),l+c/2,r+Math.sin(a)*(i+.005),0,-a,0))}for(let e of[.35,c-.3])n.add(G(i+.03,i+.03,.16,14),`paint`,X(Z),q(t,l+e,r));n.add(G(.18,i+.02,.42,14),`paint`,Y(Z,{top:V.creamEdge}),q(t,l+c+.21,r)),n.add(G(.2,.2,.1,10),`joint`,V.joint,q(t,l+c+.46,r));let u=Math.PI/4;n.add(W(.1,c*.55,.04,.015),`glow`,V.glowAmber,q(t+Math.cos(u)*(i+.01),l+c*.45,r+Math.sin(u)*(i+.01),0,-u+Math.PI/2,0));let d=-Math.PI/4,f=t+Math.cos(d)*(i+.1),p=r+Math.sin(d)*(i+.1);for(let e of[-1,1])n.add(G(.02,.02,c,5),`steel`,V.steel,q(f+Math.cos(d+Math.PI/2)*.13*e,l+c/2,p+Math.sin(d+Math.PI/2)*.13*e));for(let e=0;e<Math.floor(c/.28);e++)n.add(G(.014,.014,.26,4),`steel`,V.steelDark,Cp(f,.75+e*.28,p,Math.cos(d+Math.PI/2),Math.sin(d+Math.PI/2)));o.add(K(.07,0),`glow`,V.glowRed,q(t,l+c+.56,r))}),e>=2)for(let e=1;e<r.length;e++){let[t,i]=r[e-1],[a,o]=r[e],s=Math.hypot(a-t,o-i);n.add(G(.07,.07,s,8),`steel`,V.steel,Cp((t+a)/2,2.4,(i+o)/2,a-t,o-i))}return t.add(n.build()),a.add(o.build(!1)),{root:t,height:s,update(e,t){a.visible=t%1.6<.9}}}function Ep(e,t){return new bi(e,t,5,18,Math.PI)}function Dp(e){let t=new R,n=new J(new U(500+e));Sp(n,3.8,3.8);let r=1.5+(e>=3?.12:0);n.add(G(r+.05,r+.1,.42,18),`paint`,Y(Z),q(0,.44,0)),n.add(G(r+.12,r+.12,.1,18),`paint`,X(Z),q(0,.62,0)),n.add(G(r+.02,r+.02,.04,18),`joint`,{color:V.joint,top:V.jointLight,jitter:.04},q(0,.66,0));let i=.66;for(let e=0;e<3;e++)n.add(Ep(r,.04),`steel`,V.steel,q(0,i,0,0,e/3*Math.PI,0));n.add(new bi(r*.72,.035,5,24),`steel`,V.steel,q(0,i+r*.69,0,Math.PI/2,0,0)),n.add(G(.16,.2,.14,10),`joint`,V.joint,q(0,i+r,0));let a=new U(510);for(let e of[-.6,0,.6]){n.add(W(2,.18,.4,.03),`paint`,{color:V.dirtDark,top:V.dirt,jitter:.05},q(0,.76,e));for(let t=0;t<5;t++){let r=-.8+t*.4,i=.12+a.next()*.06;n.add(K(i,0),`paint`,{color:a.chance(.5)?V.grassLight:9426522,bottom:V.grassDark,jitter:.08},q(r,.9+i*.6,e,a.next(),a.next(),0,1,1.2,1))}}let o=new Ur(new yi(r,14,6,0,Math.PI*2,0,Math.PI/2),bp);o.position.y=i,o.renderOrder=2;let s=r+.18;n.add(W(.34,.8,.8,.04),`paint`,Y(Z),q(s,.62,.3)),n.add(G(.34,.34,.06,14),`joint`,V.jointDark,q(s+.17,.66,.3,0,0,Dd));let c=wp(t,s+.22,.66,.3);for(let e=0;e<4;e++)c.b.add(W(.02,.26,.1,.01),`steel`,V.steel,q(0,0,0,e/4*Math.PI*2,0,0).multiply(q(0,.14,0,0,.5,0)));if(c.b.add(G(.06,.06,.05,8),`paint`,X(Z),q(.01,0,0,0,0,Dd)),c.g.add(c.b.build()),e>=2){n.add(new bi(r*.55,.035,5,24),`glow`,0xff8ae2,q(0,i+r*.82,0,Math.PI/2,0,0));for(let e=0;e<3;e++)n.add(G(.012,.012,.3,4),`steel`,V.steelDark,q(Math.cos(e*2.1)*r*.55,i+r*.82+.15,Math.sin(e*2.1)*r*.55))}let l=null;if(e>=3){n.add(W(.8,.8,.34,.04),`paint`,Y(Z),q(-.3,.62,r+.18)),n.add(G(.34,.34,.06,14),`joint`,V.jointDark,q(-.3,.66,r+.35,Od,0,0));let e=wp(t,-.3,.66,r+.4);for(let t=0;t<4;t++)e.b.add(W(.26,.02,.1,.01),`steel`,V.steel,q(0,0,0,0,0,t/4*Math.PI*2).multiply(q(.14,0,0,.5,0,0)));e.g.add(e.b.build()),l=e.g,n.add(G(.24,.24,.3,10),`paint`,X(Z),q(0,i+r+.2,0))}return t.add(n.build()),t.add(o),{root:t,height:i+r+.3,update(e){c.g.rotation.x+=e*9,l&&(l.rotation.z+=e*9)}}}var Op=7;function kp(e){let t=new R,n=new J(new U(600+e));Sp(n,3.8,3.8);let r=-.35,i=-.35,a=2.4;n.add(W(2.5,1.55,a,.06),`paint`,Y(Z),q(r,1.0050000000000001,i)),n.add(W(2.56,.2,2.46,.04),`paint`,X(Z),q(r,1.68,i));for(let e=0;e<2;e++){let t=-.9499999999999998+a/2*e;n.add(W(2.6,.08,1.3,.02),`paint`,X(Z),q(r,2,t,-.42,0,0)),n.add(W(2.4,.36,.05,.015),`glass`,V.glass,q(r,1.98,t+a/4-.02))}n.add(W(1.4,1.15,.06,.02),`joint`,V.jointDark,q(r,.23+.58,.87));for(let e=0;e<6;e++)n.add(W(1.36,.03,.03,.008),`steel`,V.steelDark,q(r,.35+e*.18,.85+.06));for(let e of[-1,1])n.add(W(.12,1.25,.1,.02),`paint`,X(Z),q(r+e*.76,.85,.89));n.add(W(.7,.22,.04,.015),`joint`,V.joint,q(r,1.56,.9)),zd(n,String(e),q(r,1.56,.85+.075),.14,`glow`,V.glowAmber,.008),Bd(n,[[-1.5,.4,.86],[.8,.4,.86]],`z`),n.add(G(.14,.16,.7,8),`steel`,V.steel,q(-1.15,2.23,-.95)),n.add(G(.2,.2,.08,8),`joint`,V.joint,q(-1.15,2.6,-.95));let o=1.35,s=-1.3,c=2.7+e*.15;n.add(W(.3,.3,.3,.04),`paint`,X(Z),q(o,.36,s)),n.add(G(.08,.1,c,8),`steel`,V.steel,q(o,.5+c/2,s));let l=wp(t,o,.5+c,s);l.b.add(G(.14,.14,.16,10),`joint`,V.joint,q(0,0,0)),l.b.add(W(1.9,.14,.16,.03),`paint`,X(Z),q(-.7,.1,0)),l.b.add(W(.36,.26,.3,.04),`joint`,V.jointLight,q(.35,.12,0)),l.b.add(G(.012,.012,1.1,4),`steel`,V.steelDark,q(-1.45,-.5,0)),l.b.add(W(.14,.12,.14,.02),`joint`,V.joint,q(-1.45,-1.1,0)),l.b.add(Ed(.06,.02,4,10),`steel`,V.steel,q(-1.45,-1.2,0,0,0,0)),l.g.add(l.b.build());let u=1.15,d=1.15;n.add(W(.9,.08,.55,.02),`steel`,V.steelDark,q(u,.85,d));for(let e of[-1,1])for(let t of[-1,1])n.add(G(.025,.025,.62,4),`joint`,V.joint,q(u+e*.38,.52,d+t*.22));if(n.add(W(.2,.16,.16,.02),`paint`,X(Z),q(.9299999999999999,.97,d)),n.add(W(.3,.1,.22,.02),`paint`,Y(Z),q(1.3299999999999998,.94,d)),e>=2){for(let e=0;e<3;e++)n.add(Ed(.22,.09,6,12),`rubber`,V.rubber,q(-1.35,.34+e*.17,1.35,Math.PI/2,0,0));n.add(W(.12,1.2,.9,.02),`steel`,V.steelDark,q(1.62,.83,.1));for(let e=0;e<4;e++)n.add(W(.05,.22,.05,.01),`paint`,e%2?X(Z):Y(Z),q(1.55,.75+e%2*.3,-.2+e*.18))}let f=new R;t.add(f);let p=[];for(let e=0;e<Op;e++){let t=new J(new U(620+e));t.add(W(.035,.035,.035,.005),`glow`,e%2?V.glowAmber:0xfff2a8);let n=t.build(!1);f.add(n),p.push(n)}let m=null;if(e>=3){n.add(G(.16,.2,.2,10),`joint`,V.joint,q(1.25,.99,.5999999999999999));let e=wp(t,1.25,1.1,.5999999999999999);e.b.add(W(.1,.55,.1,.02),`paint`,X(Z),q(0,.25,0,.5,0,0)),e.b.add(G(.05,.05,.12,8),`joint`,V.joint,q(0,.5,.24,0,0,Dd)),e.b.add(W(.08,.08,.35,.02),`paint`,Y(Z),q(0,.48,.42)),e.b.add(K(.04,0),`glow`,V.glowCyan,q(0,.46,.6)),e.g.add(e.b.build()),m=e.g}return t.add(n.build()),{root:t,height:.5+c+.3,vents:[[-1.15,2.66,-.95]],update(e,t){l.g.rotation.y=Math.sin(t*.35)*.9+.4,m&&(m.rotation.y=Math.sin(t*1.3)*.5);let n=t*.7%1;f.visible=n<.45;for(let e=0;e<Op;e++){let n=(t*2.2+e/Op)%1*.6,r=e*2.4;p[e].position.set(.9299999999999999+Math.cos(r)*n*.9,1.05+n*1.6-n*n*4.5,d+Math.sin(r)*n*.9)}}}}function Ap(e){let t=new R,n=new J(new U(700+e));Sp(n,3.8,3.8);let r=3+e*.55,i=1.45,a=.55;for(let e=0;e<4;e++){let t=e/4*Math.PI*2+Math.PI/4,o=Math.cos(t)*i,s=Math.sin(t)*i,c=Math.cos(t)*a,l=Math.sin(t)*a,u=Math.hypot(o-c,r,s-l),d=Math.atan2(.8999999999999999,r);n.add(G(.07,.09,u,6),`steel`,V.steel,q((o+c)/2,.2+r/2,(s+l)/2,0,-t,0).multiply(q(0,0,0,0,0,d))),n.add(W(.3,.2,.3,.04),`paint`,X(Z),q(o,.3,s));for(let e of[.35,.65]){let a=i+-.8999999999999999*e,o=t+Math.PI/2,s=Math.cos(t)*a,c=Math.sin(t)*a,l=Math.cos(o)*a,u=Math.sin(o)*a;n.add(G(.025,.025,Math.hypot(l-s,u-c),4),`steel`,V.steelDark,Cp((s+l)/2,.2+r*e,(c+u)/2,l-s,u-c))}}n.add(G(.22,.26,r,10),`paint`,Y(Z),q(0,.2+r/2,0)),n.add(G(.25,.25,.12,10),`paint`,X(Z),q(0,.2+r*.5,0));let o=.2+r;n.add(G(1.25,1,.24,18),`joint`,{color:V.joint,top:V.jointLight},q(0,o,0)),n.add(G(1.3,1.3,.08,18),`paint`,X(Z),q(0,o+.14,0)),n.add(G(1.1,1.1,.04,18),`paint`,Y(Z,{chip:void 0}),q(0,o+.17,0)),n.add(W(1.2,.02,.14,.005),`paint`,X(Z,{chip:void 0}),q(0,o+.2,0,0,Math.PI/4,0)),n.add(W(1.2,.02,.14,.005),`paint`,X(Z,{chip:void 0}),q(0,o+.2,0,0,-Math.PI/4,0)),n.add(G(.03,.04,1.1,6),`steel`,V.steel,q(.95,o+.7,-.4));let s=new R;t.add(s);let c=new J(new U(701));c.add(K(.12,1),`glow`,V.glowRed,q(.95,o+1.3,-.4)),s.add(c.build(!1));let l=new R,u=new R;t.add(l,u);let d=new J(new U(702)),f=new J(new U(703));for(let e=0;e<12;e++){let t=e/12*Math.PI*2;(e%2?f:d).add(W(.1,.06,.1,.02),`glow`,V.glowCyan,q(Math.cos(t)*1.3,o+.21,Math.sin(t)*1.3,0,-t,0))}l.add(d.build(!1)),u.add(f.build(!1));let p=null;if(e>=2){n.add(G(.05,.06,.4,6),`steel`,V.steelDark,q(-.85,o+.38,.5));let e=wp(t,-.85,o+.62,.5);e.b.add(new yi(.32,10,4,0,Math.PI*2,0,Math.PI/2.6),`paint`,Y(Z,{chip:void 0}),q(0,.05,0,-1.2,0,0,1,.45,1)),e.b.add(G(.015,.015,.3,4),`steel`,V.steel,q(0,.12,.12,.9,0,0)),e.g.add(e.b.build()),p=e.g}return e>=3&&n.add(new bi(.9,.05,5,24),`glow`,V.glowAmber,q(0,o-.35,0,Math.PI/2,0,0)),t.add(n.build()),{root:t,height:o+1.4,update(e,t){s.visible=t%1.2<.25;let n=Math.floor(t*3)%2==0;l.visible=n,u.visible=!n,p&&(p.rotation.y=t*1.4)}}}var jp=5;function Mp(e,t){return e*(.72+.28*(Math.abs(t-.65)/.65)**1.6+(t>.65?.06*(t-.65)/.35:0))}function Np(e,t){let n=[];for(let r=0;r<=8;r++)n.push(new F(Mp(t,r/8),r/8*e));return new gi(n,14)}function Pp(e){let t=new R,n=new J(new U(800+e));Sp(n,3.8,3.8);let r=e>=2?[[-.75,-.7,2.7,.95],[.85,-1.05,1.9,.62]]:[[-.7,-.6,2.6,.95]];for(let[e,t,i,a]of r){n.add(Np(i,a),`paint`,Y(Z,{jitter:.03,ao:.75}),q(e,.22,t));for(let r of[.14,.86]){let o=Mp(a,r+.035)+.03,s=Mp(a,r-.035)+.03;n.add(G(o,s,i*.07,14),`paint`,X(Z),q(e,.22+i*r,t))}n.add(G(Mp(a,1)*.97,Mp(a,1)*.97,.06,14),`joint`,V.jointDark,q(e,.22+i,t))}let i=.95,a=.85;n.add(G(.6,.66,.3,14),`joint`,V.joint,q(i,.36,a)),n.add(G(.5,.5,1.2,14),`steel`,V.steel,q(i,1.1,a));for(let t of[.8,1.15,1.5])n.add(G(.52,.52,.1,14),`glow`,e>=2?9437168:V.glowCyan,q(i,t,a));n.add(G(.3,.55,.35,14),`paint`,X(Z),q(i,1.88,a)),n.add(G(.08,.08,.5,6),`steel`,V.steelDark,q(i,2.25,a));{let[e,t]=[r[0][0],r[0][1]],o=Math.hypot(i-e,a-t)-1.25,s=Math.atan2(i-e,a-t),c=(i+e)/2+Math.sin(s)*.15,l=(a+t)/2+Math.cos(s)*.15;n.add(G(.09,.09,o,8),`steel`,V.steel,Cp(c,.55,l,i-e,a-t)),n.add(W(.16,.34,.16,.03),`joint`,V.joint,q(c,.38,l))}let o=[];for(let[e,r]of[[-1.2,1.1],[-.35,1.35]]){n.add(W(.5,.5,.3,.05),`paint`,Y(Z),q(e,.47,r)),n.add(G(.22,.22,.05,12),`joint`,V.jointDark,q(e,.5,r+.17,Od,0,0));let i=wp(t,e,.5,r+.21);for(let e=0;e<3;e++)i.b.add(W(.06,.2,.02,.008),`paint`,X(Z,{chip:void 0}),q(0,0,0,0,0,e/3*Math.PI*2).multiply(q(0,.1,0,0,.6,0)));i.g.add(i.b.build()),o.push(i.g)}let[s,c,l]=r[0],u=[];for(let e=0;e<jp;e++){let n=new J(new U(820+e));n.add(K(.32,1),`paint`,{color:0xf4f1fb,bottom:0xc9c6e6,jitter:.02});let r=n.build(!1);t.add(r),u.push(r)}return t.add(n.build()),{root:t,height:.22+l+1.2,update(e,t){for(let t of o)t.rotation.z+=e*11;for(let e=0;e<jp;e++){let n=(t*.32+e/jp)%1,r=(.5+n*1.1)*(n>.75?(1-n)/.25:1);u[e].position.set(s+Math.sin(e*1.7)*.2+n*.4,.22+l+n*2.2,c+Math.cos(e*2.3)*.2),u[e].scale.setScalar(Math.max(.01,r))}}}}function Fp(e){let t=new R,n=new J(new U(950+e));Sp(n,3.8,3.8);let r=Ql.slice(0,eu[Math.min(e,eu.length-1)]),i=$l;for(let[e,t]of r){n.add(G(.56,.6,.1,16),`joint`,{color:V.joint,top:V.jointLight,ao:.8},q(e,i-.05,t)),n.add(G(.4,.4,.012,16),`paint`,Y(Z,{chip:void 0,jitter:.02}),q(e,i+.004,t));for(let r of[1,-1])n.add(W(.5,.012,.09,.004),`paint`,X(Z,{chip:void 0}),q(e,i+.012,t,0,r*Math.PI/4,0));for(let r=0;r<4;r++){let a=Math.PI/4+r*Math.PI/2;n.add(G(.035,.04,.03,6),`steel`,V.steel,q(e+Math.cos(a)*.5,i+.012,t+Math.sin(a)*.5))}n.add(W(.1,.05,.32,.01),`joint`,V.jointDark,q(e,.255,t-.74))}n.add(W(3.1,.55,.42,.05),`paint`,Y(Z),q(0,.48,-1.4)),n.add(W(3.14,.08,.46,.03),`paint`,X(Z),q(0,.79,-1.4));for(let t of[-1,0,1])n.add(W(.62,.26,.03,.01),`joint`,V.jointDark,q(t,.5,-1.18)),n.add(W(.5,.15,.012,.004),`glow`,e>=2?V.glowGreen:V.glowCyan,q(t,.5,-1.162));Bd(n,[[-1.5,.66,-1.185],[1.5,.66,-1.185],[-1.5,.3,-1.185],[1.5,.3,-1.185]],`z`,.016),n.add(G(.05,.07,1.6,6),`steel`,V.steel,q(1.3,1.63,-1.4)),n.add(W(.2,.12,.2,.03),`paint`,X(Z),q(1.3,.89,-1.4)),n.add(G(.012,.012,.5,4),`steel`,V.steelDark,q(1.42,2.4,-1.4,0,0,-.2)),e>=2&&(n.add(G(.04,.05,1,6),`steel`,V.steelDark,q(-1.3,1.33,-1.4)),n.add(new yi(.22,10,4,0,Math.PI*2,0,Math.PI/2.6),`paint`,Y(Z,{chip:void 0}),q(-1.3,1.9,-1.4,.9,.8,0,1,.45,1))),t.add(n.build());let a=new R,o=new J(new U(951));return o.add(K(.08,1),`glow`,V.glowRed,q(1.3,2.5,-1.4)),a.add(o.build(!1)),t.add(a),{root:t,height:2.7,update(e,t){a.visible=t%1.4<.3}}}var Ip={storage:Tp,greenhouse:Dp,workshop:kp,tower:Ap,dock:Fp,power:Pp};function Lp(e,t){return Ip[e](Math.max(1,t))}function Rp(e,t=.45){e.add(G(t,t+.05,.14,10),`joint`,{color:V.joint,top:V.jointLight},q(0,.07,0)),e.add(G(t*.7,t*.7,.06,10),`paint`,X(Z),q(0,.17,0))}function zp(){let e=new R,t=new J(new U(900));return Rp(t,.3),t.add(G(.05,.07,2.2,8),`steel`,V.steel,q(0,1.25,0)),t.add(W(.7,.08,.12,.02),`paint`,X(Z),q(.25,2.3,0)),t.add(G(.2,.14,.16,10),`paint`,Y(Z),q(.5,2.22,0)),t.add(G(.13,.13,.04,10),`glow`,V.glowAmber,q(.5,2.13,0)),e.add(t.build()),{root:e,height:2.4,update:xp}}function Bp(){let e=new R,t=new J(new U(901));for(let e of[-1,1])t.add(G(.05,.06,1.5,6),`steel`,V.steelDark,q(e*.55,.75,0)),t.add(W(.18,.14,.18,.03),`paint`,X(Z),q(e*.55,.07,0));return t.add(W(1.4,.75,.1,.04),`paint`,Y(Z),q(0,1.3,0)),t.add(W(1.46,.12,.12,.03),`paint`,X(Z),q(0,1.71,0)),t.add(G(.22,.22,.04,14),`glow`,V.glowAmber,q(-.38,1.28,.06,Od,0,0)),t.add(G(.13,.13,.05,14),`paint`,X(Z,{chip:void 0}),q(-.38,1.28,.07,Od,0,0)),zd(t,`24`,q(.2,1.28,.06),.36,`glow`,V.glowGreen,.01),e.add(t.build()),{root:e,height:1.8,update:xp}}function Vp(){let e=new R,t=new J(new U(902));Rp(t,.42);for(let e=0;e<3;e++){let n=e/3*Math.PI*2,r=Math.cos(n)*.22,i=Math.sin(n)*.22;t.add(G(.025,.03,3,4),`steel`,V.steel,q(r*.6,1.65,i*.6,0,-n,0).multiply(q(0,0,0,0,0,-.04)))}for(let e=1;e<7;e++)t.add(G(.16-e*.012,.16-e*.012,.03,3),`steel`,V.steelDark,q(0,.15+3/7*e,0));t.add(W(.3,.06,.06,.01),`paint`,X(Z),q(.1,2.2,0)),t.add(new pi(.25,.04,.16,10,1,!0),`paint`,Y(Z,{chip:void 0}),q(.25,2.2,0,0,0,Dd));let n=new R;e.add(n);let r=new J(new U(903));return r.add(K(.07,0),`glow`,V.glowRed,q(0,3.2,0)),n.add(r.build(!1)),e.add(t.build()),{root:e,height:3.3,update(e,t){n.visible=t%1.4<.3}}}function Hp(){let e=new R,t=new J(new U(904));Rp(t,.32),t.add(G(.05,.06,1,8),`steel`,V.steel,q(0,.65,0));let n=wp(e,0,1.2,0);n.b.add(G(.16,.16,.12,12),`paint`,X(Z),q(0,0,0)),n.b.add(K(.1,0),`glow`,V.glowAmber,q(0,.08,0));for(let e=0;e<6;e++){let t=e/6*Math.PI*2;n.b.add(W(.36,.03,.22,.01),`glass`,{color:1715282,top:2837126},q(Math.cos(t)*.34,.03,Math.sin(t)*.34,0,-t,.22)),n.b.add(W(.38,.02,.025,.005),`paint`,Y(Z,{chip:void 0}),q(Math.cos(t)*.34,.035,Math.sin(t)*.34,0,-t,.22))}return n.g.add(n.b.build()),n.g.rotation.x=-.25,e.add(t.build()),{root:e,height:1.4,update(e,t){n.g.rotation.y=Math.sin(t*.2)*.6}}}function Up(){let e=new R,t=new J(new U(905));Rp(t,.45),t.add(W(.5,.5,.5,.05),`paint`,Y(Z),q(0,.45,0)),t.add(W(.52,.1,.52,.03),`paint`,X(Z),q(0,.68,0));let n=wp(e,0,.75,0);n.b.add(G(.12,.14,.12,10),`joint`,V.joint,q(0,.06,0));for(let e of[-1,1])n.b.add(W(.05,.4,.08,.01),`steel`,V.steelDark,q(e*.22,.3,0));return n.b.add(new yi(.55,12,4,0,Math.PI*2,0,Math.PI/2.8),`paint`,Y(Z,{chip:void 0}),q(0,.6,.05,-1,0,0,1,.5,1)),n.b.add(G(.015,.015,.45,4),`steel`,V.steel,q(0,.72,.25,.6,0,0)),n.b.add(K(.05,0),`glow`,V.glowCyan,q(0,.9,.42)),n.g.add(n.b.build()),e.add(t.build()),{root:e,height:1.7,update(e,t){n.g.rotation.y=t*.8}}}function Wp(){let e=new R,t=new J(new U(906));Rp(t,.38),t.add(G(.06,.13,3.2,8),`paint`,Y(Z),q(0,1.75,0)),t.add(G(.14,.14,.12,8),`paint`,X(Z),q(0,.6,0)),t.add(W(.2,.22,.5,.05),`paint`,Y(Z),q(0,3.4000000000000004,0)),t.add(W(.21,.06,.51,.02),`paint`,X(Z),q(0,3.4800000000000004,0));let n=wp(e,0,3.4000000000000004,.3);n.b.add(G(.08,.08,.1,8),`joint`,V.joint,q(0,0,0,Od,0,0));for(let e=0;e<3;e++)n.b.add(W(.1,1,.03,.01),`paint`,Y(Z,{chip:void 0}),q(0,0,.03,0,0,e/3*Math.PI*2).multiply(q(0,.55,0,0,.25,0))),n.b.add(W(.1,.18,.035,.01),`paint`,X(Z,{chip:void 0}),q(0,0,.03,0,0,e/3*Math.PI*2).multiply(q(0,1,0,0,.25,0)));return n.g.add(n.b.build()),e.add(t.build()),{root:e,height:4.4,update(e,t){n.g.rotation.z=t*2.2}}}var Gp={lamp:zp,sign:Bp,antenna:Vp,solar:Hp,radar:Up,turbine:Wp};function Kp(e){return Gp[e]()}function qp(e){e.traverse(e=>e.geometry?.dispose())}var Jp=new Map;function Yp(e,t,n,r){let i=performance.now(),a=e.getRenderTarget();e.setRenderTarget(r),e.compile(t,n);let o=new Tn,s=[];for(let e of Sl)s.push(Lp(e.type,e.prices.length).root);for(let e of jl)s.push(Kp(e.kind).root);for(let e of s)o.add(e);let c=[];for(let e of s.slice(Sl.length))e.traverse(e=>{let t=e;t.isMesh&&!Array.isArray(t.material)&&c.push(new ti(t.geometry,t.material,1))});for(let e of c)o.add(e);let l=new Set,u=[],d=e=>{e.traverse(e=>{let t=e;if(!t.isMesh||t.isInstancedMesh||Array.isArray(t.material))return;let n=t.material;if(l.has(n)||n.transparent)return;l.add(n);let r=Jp.get(n);r||(r=n.clone(),r.transparent=!0,Jp.set(n,r)),u.push(new Ur(t.geometry,r))})};d(t),d(o);for(let e of u)o.add(e);e.compile(o,n,t);for(let e of s)qp(e);for(let e of c)e.dispose();return e.setRenderTarget(a),performance.now()-i}var Xp={low:{resolution:.7,shadows:!1,shadowMapSize:1024,bloom:!1,clouds:`low`,particles:`low`,antialias:!1},medium:{resolution:.9,shadows:!0,shadowMapSize:1024,bloom:!1,clouds:`medium`,particles:`medium`,antialias:!0},high:{resolution:1,shadows:!0,shadowMapSize:2048,bloom:!0,clouds:`high`,particles:`high`,antialias:!0}},Zp=`cloudfarm.quality.v1`;function Qp(){try{let e=localStorage.getItem(Zp);if(!e)return null;let t=JSON.parse(e);return{preset:`medium`,...Xp.medium,...t}}catch{return null}}var $p=class{settings;hasSaved;persist=!0;listeners=[];constructor(){let e=Qp();this.hasSaved=e!==null,this.settings=e??{preset:`medium`,...Xp.medium}}applyPreset(e){this.settings={preset:e,...Xp[e]},this.emit()}set(e){Object.assign(this.settings,e),this.settings.preset=`custom`,this.emit()}onChange(e){this.listeners.push(e)}emit(){try{this.persist&&localStorage.setItem(Zp,JSON.stringify(this.settings))}catch{}for(let e of this.listeners)e(this.settings)}};function em(e){let t=String(e.getParameter(e.RENDERER)??``);if(!t||/webkit|mozilla/i.test(t)){let n=e.getExtension(`WEBGL_debug_renderer_info`);n&&(t=String(e.getParameter(n.UNMASKED_RENDERER_WEBGL)??``))}return/intel|iris|uhd|hd graphics|mali|adreno|powervr/i.test(t)?`low`:/apple|vega|radeon\(tm\) graphics/i.test(t)?`medium`:t?`high`:`medium`}function tm(e,t){let n=new $c({canvas:e,antialias:t.settings.antialias,powerPreference:`high-performance`,stencil:!1});return n.outputColorSpace=Ve,n.toneMapping=7,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=1,n}function nm(e,t){let n=Math.min(window.devicePixelRatio||1,2);e.setPixelRatio(n*t.settings.resolution)}var rm=new URLSearchParams(window.location.search).has(`debug`),im=new Set([`text`,`search`,`email`,`number`,`password`,`tel`,`url`]);function am(e){let t=e instanceof Element?e:document.activeElement;return t?t instanceof HTMLInputElement?im.has(t.type):t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t instanceof HTMLElement&&t.isContentEditable?!0:t.closest(`[role="dialog"], dialog[open]`)!==null:!1}var om=class{constructor(e,t){if(!rm)return;let n=window.matchMedia(`(pointer: coarse)`).matches;{let r=document.createElement(`span`);r.className=`debug-badge`,r.textContent=`DEBUG`,(e.querySelector(`.brand`)??e).appendChild(r),n&&this.tapMenu(e,r,t)}window.addEventListener(`keydown`,e=>{e.code!==`F1`&&e.code!==`F2`&&e.code!==`F3`||am(e.target)||(e.preventDefault(),e.repeat||(e.code===`F1`?t.unlockAll():e.code===`F2`?t.coins():t.overlay()))})}tapMenu(e,t,n){t.classList.add(`tap`);let r=document.createElement(`div`);r.className=`debug-menu panel hidden`;let i=[[`Lås op`,()=>n.unlockAll()],[`Mønter`,()=>n.coins()],[`Overlay`,()=>n.overlay()]];for(let[e,t]of i){let n=document.createElement(`button`);n.type=`button`,n.textContent=e,n.addEventListener(`click`,t),r.appendChild(n)}e.appendChild(r),t.addEventListener(`click`,()=>r.classList.toggle(`hidden`))}},sm=e=>`<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">${e}</svg>`,cm=`#5fb848`,lm=`#3d8a37`,um={carrot:sm(`<path d="M16 6 l-3 -4 M16 6 l0 -5 M16 6 l3 -4" stroke="${cm}" stroke-width="2.6" stroke-linecap="round" fill="none"/><path d="M10 9 Q16 5 22 9 L17 29 Q16 31 15 29 Z" fill="#f08a2c"/><path d="M12 14 h4 M13 19 h3 M14 24 h2" stroke="#c96a1c" stroke-width="1.6" stroke-linecap="round"/>`),lettuce:sm(`<circle cx="10" cy="18" r="7" fill="${lm}"/><circle cx="22" cy="18" r="7" fill="${lm}"/><circle cx="16" cy="13" r="8" fill="#74c24a"/><circle cx="16" cy="20" r="8" fill="#8fd65a"/><circle cx="16" cy="18" r="4" fill="#c4f08a"/>`),tomato:sm(`<circle cx="16" cy="18" r="11" fill="#e8453a"/><circle cx="12" cy="14" r="3" fill="#ff8a78" opacity=".7"/><path d="M16 8 l-5 -2 l3 4 l-4 2 l6 -1 l6 1 l-4 -2 l3 -4 z" fill="${cm}"/>`),corn:sm(`<path d="M16 3 Q24 8 22 22 Q19 29 16 29 Q13 29 10 22 Q8 8 16 3 Z" fill="#f5cf3f"/><path d="M12 10 h8 M11 15 h10 M11 20 h10 M13 25 h6 M16 4 v24" stroke="#d6a920" stroke-width="1.3"/><path d="M9 31 Q6 18 12 12 Q11 22 16 30 Z M23 31 Q26 18 20 12 Q21 22 16 30 Z" fill="${cm}"/>`),pumpkin:sm(`<path d="M16 7 q1 -4 4 -4" stroke="#6a5a2a" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="9" cy="18" rx="6" ry="10" fill="#d9761f"/><ellipse cx="23" cy="18" rx="6" ry="10" fill="#d9761f"/><ellipse cx="16" cy="18" rx="7" ry="11" fill="#f2952f"/>`),glowberry:sm(`<path d="M16 4 v8 M16 8 l-6 -3" stroke="${lm}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="11" cy="15" r="5" fill="#6fe3ff"/><circle cx="21" cy="15" r="5" fill="#6fe3ff"/><circle cx="16" cy="23" r="5" fill="#6fe3ff"/><circle cx="16" cy="16" r="9" fill="#6fe3ff" opacity=".22"/><circle cx="10" cy="14" r="1.6" fill="#fff"/><circle cx="20" cy="14" r="1.6" fill="#fff"/><circle cx="15" cy="22" r="1.6" fill="#fff"/>`),melon:sm(`<path d="M16 3 L27 12 L23 27 L9 27 L5 12 Z" fill="#b59bff"/><path d="M16 3 L20 13 L16 27 L12 13 Z" fill="#d9ccff"/><path d="M5 12 H27" stroke="#8d74e0" stroke-width="1.2"/><path d="M16 3 L12 13 M16 3 L20 13" stroke="#fff" stroke-width="1" opacity=".6"/>`)},dm=sm(`<rect x="8" y="14" width="16" height="13" rx="3" fill="currentColor"/><path d="M11 14 v-4 a5 5 0 0 1 10 0 v4" stroke="currentColor" stroke-width="3" fill="none"/>`),fm=sm(`<circle cx="16" cy="16" r="13" fill="#ffb02e"/><circle cx="16" cy="16" r="10" fill="#ffc94d"/><circle cx="16" cy="16" r="10" fill="none" stroke="#e08a12" stroke-width="1.5"/><path d="M16 9 v14 M12.5 12.5 h5 a2.5 2.5 0 0 1 0 5 h-4 a2.5 2.5 0 0 0 0 5 h5" stroke="#b86a0a" stroke-width="2.2" fill="none" stroke-linecap="round" transform="translate(0 -1.5) scale(1 .85) translate(0 2.5)"/>`),pm=`#e8dfcc`,mm=`#c4b79e`,hm=`#e06d28`,gm=`#c9ced5`,_m=`#3b3d43`,vm=`#8ff3ff`,ym=`#ffb347`,bm={shop:sm(`<path d="M6 14 h20 v12 a2 2 0 0 1 -2 2 h-16 a2 2 0 0 1 -2 -2 z" fill="${pm}"/><rect x="10" y="19" width="12" height="9" rx="1" fill="${mm}"/><path d="M4 14 L7.5 5 H24.5 L28 14 Z" fill="${hm}"/><path d="M12.2 5 L11 14 M16 5 V14 M19.8 5 L21 14" stroke="#f7f1e6" stroke-width="2.4"/><path d="M4 14 q3 3.4 6 0 q3 3.4 6 0 q3 3.4 6 0 q3 3.4 6 0" fill="${hm}"/>`),storage:sm(`<rect x="5" y="12" width="9" height="16" rx="1.5" fill="${pm}"/><path d="M5 12.5 a4.5 4 0 0 1 9 0z" fill="${hm}"/><rect x="17" y="9" width="10" height="19" rx="1.5" fill="${pm}"/><path d="M17 9.5 a5 4.5 0 0 1 10 0z" fill="${hm}"/><path d="M5 18 h9 M5 23 h9 M17 15 h10 M17 21 h10" stroke="${mm}" stroke-width="1.4"/>`),greenhouse:sm(`<path d="M4 28 V15 Q16 2 28 15 V28 Z" fill="${vm}" opacity=".5"/><path d="M4 28 V15 Q16 2 28 15 V28 Z" fill="none" stroke="${pm}" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 6.5 V28 M4 20 H28" stroke="${pm}" stroke-width="1.6"/><circle cx="10" cy="25" r="3" fill="#5fb848"/><circle cx="22" cy="25" r="3" fill="#5fb848"/>`),workshop:sm(`<circle cx="14" cy="14" r="8.5" fill="none" stroke="${pm}" stroke-width="4.2" stroke-dasharray="3.4 2.3"/><circle cx="14" cy="14" r="7" fill="${pm}"/><circle cx="14" cy="14" r="3.2" fill="${_m}"/><path d="M20 20 L27.5 27.5" stroke="${hm}" stroke-width="3.6" stroke-linecap="round"/>`),tower:sm(`<path d="M11.5 29 L14 11 H18 L20.5 29 Z" fill="${pm}"/><path d="M13.2 18 H18.8 M12.4 24 H19.6" stroke="${mm}" stroke-width="1.5"/><rect x="10.5" y="8" width="11" height="4" rx="1.5" fill="${hm}"/><circle cx="16" cy="5" r="2.6" fill="${ym}"/><path d="M8.5 2.5 a9 9 0 0 0 0 6 M23.5 2.5 a9 9 0 0 1 0 6" stroke="${ym}" stroke-width="1.7" fill="none" stroke-linecap="round"/>`),power:sm(`<circle cx="16" cy="16" r="12" fill="${_m}"/><circle cx="16" cy="16" r="12" fill="none" stroke="${hm}" stroke-width="2.2"/><path d="M18 5.5 L9.5 18 H15 L13 26.5 L22.5 13.5 H17 Z" fill="#ffd45a"/>`),dock:sm(`<path d="M8 9 L24 23 M24 9 L8 23" stroke="${_m}" stroke-width="2.6"/><ellipse cx="7" cy="8.5" rx="5" ry="2" fill="${gm}"/><ellipse cx="25" cy="8.5" rx="5" ry="2" fill="${gm}"/><ellipse cx="7" cy="23.5" rx="5" ry="2" fill="${gm}"/><ellipse cx="25" cy="23.5" rx="5" ry="2" fill="${gm}"/><rect x="10.5" y="11.5" width="11" height="9" rx="3.2" fill="${pm}"/><circle cx="16" cy="16" r="2.2" fill="${vm}"/>`),sprinkler:sm(`<path d="M16 3.5 Q24.5 14.5 24.5 20 a8.5 8.5 0 0 1 -17 0 Q7.5 14.5 16 3.5 Z" fill="#7fd6ff"/><circle cx="12.6" cy="19.5" r="2.3" fill="#fff" opacity=".8"/>`),airfield:sm(`<path d="M16 3 C17.6 3 18 5 18 7 V13 L28.5 18 V21 L18 18.5 V24 L21.5 27 V29 L16 27.8 L10.5 29 V27 L14 24 V18.5 L3.5 21 V18 L14 13 V7 C14 5 14.4 3 16 3 Z" fill="${pm}"/><path d="M16 3 C17.6 3 18 5 18 7 H14 C14 5 14.4 3 16 3 Z" fill="${hm}"/><path d="M3.5 18 V21 L6 20.4 V17 Z M28.5 18 V21 L26 20.4 V17 Z" fill="${hm}"/>`),village:sm(`<rect x="20" y="6" width="3.2" height="7" fill="${mm}"/><path d="M3.5 16 L16 4.5 L28.5 16 Z" fill="${hm}"/><rect x="7" y="15" width="18" height="13" rx="1.5" fill="${pm}"/><circle cx="12.5" cy="20.5" r="2.5" fill="${ym}"/><rect x="17.5" y="19" width="4.6" height="9" rx="1" fill="${mm}"/>`),city:sm(`<rect x="3.5" y="14" width="7.5" height="15" rx="1" fill="${gm}"/><rect x="12" y="5" width="8" height="24" rx="1" fill="${pm}"/><rect x="21" y="10" width="7.5" height="19" rx="1" fill="${gm}"/><path d="M16 1 V5" stroke="${hm}" stroke-width="1.8"/><path d="M14 9 h4 M14 13 h4 M14 17 h4 M14 21 h4 M5.5 18 h3.5 M5.5 22 h3.5 M23 14 h3.5 M23 18 h3.5 M23 22 h3.5" stroke="${vm}" stroke-width="1.6"/>`)},xm=sm(`<path d="M16 2.5 L27 27.5 L16 21.5 L5 27.5 Z" fill="#ff7a1a" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>`),Sm=`#e8dfcc`,Cm=`#e06d28`,wm=`#c9ced5`,Tm=`#3b3d43`,Em=`#ffc14d`,Dm=`#8ff3ff`,Om={turboLegs:sm(`<path d="M3 12 h6 M2 17 h6 M4 22 h5" stroke="${Em}" stroke-width="2" stroke-linecap="round"/><rect x="12" y="3" width="9" height="12" rx="2.5" fill="${Sm}"/><rect x="12" y="7" width="9" height="2.5" fill="${Cm}"/><circle cx="16.5" cy="16" r="2.6" fill="${Tm}"/><rect x="15" y="17" width="3" height="7" fill="${wm}"/><rect x="11" y="24" width="15" height="5" rx="2" fill="${Tm}"/><rect x="20" y="24" width="6" height="3" rx="1" fill="${Cm}"/>`),doubleClaw:sm(`<rect x="6" y="3" width="6" height="11" rx="2" fill="${Sm}"/><rect x="20" y="3" width="6" height="11" rx="2" fill="${Sm}"/><path d="M6 14 l-2 8 l3 4 M12 14 l2 8 l-3 4 M20 14 l-2 8 l3 4 M26 14 l2 8 l-3 4" stroke="${wm}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="9" width="6" height="2" fill="${Cm}"/><rect x="20" y="9" width="6" height="2" fill="${Cm}"/>`),magnetBasket:sm(`<path d="M7 5 v11 a9 9 0 0 0 18 0 v-11 h-6 v11 a3 3 0 0 1 -6 0 v-11 z" fill="${Cm}"/><rect x="7" y="5" width="6" height="5" fill="${wm}"/><rect x="19" y="5" width="6" height="5" fill="${wm}"/><path d="M4 2 l2 2 M28 2 l-2 2 M16 30 v-2" stroke="${Dm}" stroke-width="1.8" stroke-linecap="round"/>`),sidePouch:sm(`<path d="M9 9 a7 4 0 0 1 14 0" stroke="${Tm}" stroke-width="2.4" fill="none"/><rect x="5" y="9" width="22" height="18" rx="4" fill="${Sm}"/><rect x="5" y="9" width="22" height="7" rx="3" fill="${Cm}"/><circle cx="16" cy="16" r="2" fill="${Tm}"/><path d="M12 22 h8" stroke="#c4b79e" stroke-width="2" stroke-linecap="round"/>`),pressureNozzles:sm(`<rect x="4" y="18" width="12" height="7" rx="2" fill="${Sm}"/><rect x="14" y="17" width="6" height="9" rx="1.5" fill="${Cm}"/><path d="M21 21.5 L29 15 M21 21.5 L30 21.5 M21 21.5 L29 28" stroke="${Dm}" stroke-width="2" stroke-linecap="round"/><circle cx="9" cy="14" r="3" fill="${Tm}"/><path d="M9 11 v-6" stroke="${wm}" stroke-width="2"/>`),droneBatteries:sm(`<rect x="7" y="6" width="18" height="23" rx="3" fill="${Sm}"/><rect x="12" y="3" width="8" height="4" rx="1" fill="${Tm}"/><rect x="7" y="20" width="18" height="9" rx="3" fill="${Cm}"/><path d="M17 9 l-5 8 h4 l-2 7 l6 -9 h-4 z" fill="${Em}"/>`),droneBasketXL:sm(`<path d="M4 12 h24 l-3 15 h-18 z" fill="${Sm}"/><path d="M4 12 h24 v3 h-24 z" fill="${Cm}"/><path d="M10 16 v9 M16 16 v9 M22 16 v9" stroke="#c4b79e" stroke-width="1.8"/><circle cx="11" cy="9" r="3.5" fill="#f2952f"/><circle cx="18" cy="8" r="3.5" fill="#6fe3ff"/><circle cx="23" cy="10" r="2.5" fill="#8fd65a"/>`),customerWhistle:sm(`<path d="M6 13 h13 a7 7 0 1 1 -7 7 h-6 z" fill="${Sm}"/><rect x="6" y="13" width="7" height="4" fill="${Cm}"/><circle cx="19" cy="20" r="3" fill="${Tm}"/><path d="M23 6 q2 2 0 4 M27 4 q3 4 0 8" stroke="${Em}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`),neonTags:sm(`<path d="M4 15 L15 4 h11 v11 L15 26 z" fill="${Tm}" stroke="${Em}" stroke-width="1.6"/><circle cx="21" cy="9" r="2.2" fill="${Em}"/><path d="M11 17 l5 -5 M13 20 l5 -5" stroke="${Dm}" stroke-width="1.8" stroke-linecap="round"/>`)},km=55;function Am(e,t,n,r){let i=document.createElement(e);return t&&(i.className=t),r!==void 0&&(i.textContent=r),n?.appendChild(i),i}var jm=e=>`#${e.toString(16).padStart(6,`0`)}`,Mm=e=>e.toLocaleString(`da-DK`);function Nm(e){let t=e.colors,n=jm(t.main),r=jm(t.edge),i=jm(t.accent),a=jm(t.accentShade),o=jm(t.glow),s=jm(t.glowSecondary),c=[];c.push(`<circle cx="50" cy="50" r="48" fill="#161a26"/><circle cx="50" cy="56" r="40" fill="${o}" opacity=".08"/>`),c.push(`<path d="M14 100 Q16 78 34 74 H66 Q84 78 86 100 Z" fill="${n}"/><path d="M14 100 Q16 78 34 74 H66 Q84 78 86 100 Z" fill="none" stroke="${r}" stroke-width="1.5" opacity=".6"/>`),c.push(`<rect x="30" y="80" width="40" height="5" fill="${i}"/><rect x="43" y="66" width="14" height="10" fill="#3b3d43"/>`);let l=22;if(e.head===`lens`)c.push(`<rect x="24" y="24" width="52" height="44" rx="10" fill="${n}"/><rect x="24" y="56" width="52" height="7" fill="${i}"/>`),c.push(`<rect x="24" y="24" width="52" height="44" rx="10" fill="none" stroke="${r}" stroke-width="1.5"/>`),c.push(`<rect x="18" y="38" width="7" height="12" rx="2" fill="#5a5d65"/><rect x="75" y="38" width="7" height="12" rx="2" fill="#5a5d65"/>`),c.push(`<circle cx="50" cy="44" r="14" fill="#26272c"/><circle cx="50" cy="44" r="11" fill="none" stroke="#c9ced5" stroke-width="2.4"/>`),c.push(`<g class="dlg-eye"><circle cx="50" cy="44" r="5.5" fill="${o}"/><circle cx="47.5" cy="41.5" r="1.6" fill="#fff"/></g>`),l=24;else if(e.head===`dome`)c.push(`<rect x="22" y="54" width="56" height="12" rx="4" fill="${i}"/><rect x="25" y="49" width="50" height="7" rx="3" fill="${n}"/>`),c.push(`<path d="M26 50 A24 26 0 0 1 74 50 Z" fill="#0d161d"/><path d="M33 34 A18 18 0 0 1 48 27" stroke="#fff" stroke-width="2" fill="none" opacity=".25"/>`),c.push(`<g class="dlg-eye"><ellipse cx="41" cy="40" rx="4" ry="5.5" fill="${o}"/><ellipse cx="59" cy="40" rx="4" ry="5.5" fill="${o}"/></g>`),c.push(`<rect x="45" y="46" width="10" height="1.8" rx="1" fill="${s}"/>`),l=24;else{c.push(`<rect x="20" y="26" width="60" height="42" rx="8" fill="${n}"/><rect x="20" y="26" width="60" height="42" rx="8" fill="none" stroke="${r}" stroke-width="1.5"/>`),c.push(`<rect x="26" y="31" width="48" height="31" rx="4" fill="#26272c"/><rect x="28" y="33" width="44" height="27" rx="3" fill="#10202a"/>`),c.push(`<g class="dlg-eye"><rect x="37" y="38" width="7" height="10" rx="1" fill="${o}"/><rect x="56" y="38" width="7" height="10" rx="1" fill="${o}"/></g>`),c.push(`<rect x="43" y="53" width="14" height="2.4" rx="1" fill="${o}"/>`);for(let[e,t]of[[23,29],[77,29],[23,65],[77,65]])c.push(`<circle cx="${e}" cy="${t}" r="1.4" fill="#8a9099"/>`);l=26}if(e.hat===`cap`?c.push(`<path d="M30 ${l+2} Q30 ${l-12} 50 ${l-12} Q70 ${l-12} 70 ${l+2} Z" fill="${i}"/><path d="M50 ${l} H82 Q80 ${l+5} 66 ${l+5} H50 Z" fill="${a}"/>`):e.hat===`top`?c.push(`<rect x="22" y="${l-2}" width="56" height="5" rx="2" fill="#26272c"/><rect x="34" y="${l-30}" width="32" height="29" rx="2" fill="#26272c"/><rect x="34" y="${l-10}" width="32" height="6" fill="${i}"/>`):e.hat===`hard`?c.push(`<path d="M28 ${l+3} Q28 ${l-16} 50 ${l-16} Q72 ${l-16} 72 ${l+3} Z" fill="${i}"/><rect x="22" y="${l+1}" width="56" height="5" rx="2" fill="${a}"/><rect x="47" y="${l-16}" width="6" height="19" fill="${r}" opacity=".7"/>`):e.hat===`beret`&&c.push(`<ellipse cx="52" cy="${l-2}" rx="27" ry="8" fill="${i}" transform="rotate(-8 52 ${l-2})"/><rect x="51" y="${l-13}" width="3" height="5" fill="#3b3d43"/>`),e.antenna){let t=e.hat===`none`?50:68,n=e.hat===`none`?l:l-6;c.push(`<path d="M${t} ${n} V${n-16}" stroke="#c9ced5" stroke-width="2"/><circle class="dlg-tip" cx="${t}" cy="${n-18}" r="3.4" fill="${s}"/>`)}return`<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs><clipPath id="dlgclip"><circle cx="50" cy="50" r="48"/></clipPath></defs><g clip-path="url(#dlgclip)">${c.join(``)}</g><circle cx="50" cy="50" r="48" fill="none" stroke="${i}" stroke-width="3"/></svg>`}function Pm(e){let t=zl[e];return t.effect.crop?um[t.effect.crop]:Om[e]??``}var Fm=class{game;root;portraitEl;nameEl;roleEl;placeEl;textEl;shopEl;choicesEl;npc=null;mode=`main`;line=``;shown=0;closing=-1;choices=[];shopKey=``;choiceKey=``;cards=[];talkIndex=new Map;onClose=null;constructor(e,t){this.game=t,this.root=Am(`div`,`dialog panel hidden`,e),this.portraitEl=Am(`div`,`dlg-portrait`,this.root);let n=Am(`div`,`dlg-main`,this.root),r=Am(`div`,`dlg-head`,n);this.nameEl=Am(`b`,`dlg-name`,r),this.roleEl=Am(`span`,`dlg-role`,r),this.placeEl=Am(`span`,`dlg-place`,r),this.textEl=Am(`div`,`dlg-text`,n),this.textEl.addEventListener(`click`,()=>this.advance()),new ResizeObserver(()=>{this.height=this.root.offsetHeight,document.body.style.setProperty(`--dlg-h`,`${this.height}px`)}).observe(this.root),this.shopEl=Am(`div`,`dlg-shop hidden`,n),this.choicesEl=Am(`div`,`dlg-choices`,n);let i=Am(`button`,`dlg-close`,this.root,`×`);i.type=`button`,i.setAttribute(`aria-label`,`Luk samtalen`),i.addEventListener(`click`,()=>this.close())}height=0;get isOpen(){return this.npc!==null}get npcId(){return this.npc?.id??null}open(e){this.npc=e,this.closing=-1,this.root.classList.remove(`hidden`,`out`),this.root.classList.add(`in`),document.body.classList.add(`talking`),this.portraitEl.innerHTML=Nm(e),this.nameEl.textContent=e.name,this.roleEl.textContent=e.role;let t=e.greet[Math.floor(Math.random()*e.greet.length)];this.setMode(`main`),this.say(t)}close(){this.npc&&(this.npc=null,this.root.classList.add(`hidden`),this.root.classList.remove(`in`),document.body.classList.remove(`talking`),this.onClose?.())}advance(){!this.npc||this.closing>=0||(this.shown<this.line.length?(this.shown=this.line.length,this.textEl.textContent=this.line):this.mode===`main`&&this.talk())}choose(e){if(!this.npc||this.closing>=0)return;if(this.mode===`shop`&&e<this.cards.length){this.buy(this.cards[e].id,this.cards[e].el);return}let t=this.mode===`shop`?e-this.cards.length:e,n=this.choices[t];n&&!n.disabled&&n.run()}say(e){this.line=e,this.shown=0,this.textEl.textContent=``,this.portraitEl.classList.add(`talking`)}villageName(){return this.npc?this.game.district(this.npc.village)?.name??``:``}villageLevel(){return this.npc?this.game.settlementLevel(this.npc.village):0}talk(){let e=this.npc,t=this.talkIndex.get(e.id)??0;this.talkIndex.set(e.id,(t+1)%e.talk.length),this.say(e.talk[t])}setMode(e){this.mode=e,this.shopKey=``,this.choiceKey=``,this.shopEl.classList.toggle(`hidden`,e!==`shop`),this.root.classList.toggle(`shopping`,e===`shop`);let t=this.npc,n=()=>this.bye();if(e===`main`){let e=[];t.kind===`seller`&&e.push({label:`Køb`,run:()=>this.openShop()}),e.push({label:`Snak`,run:()=>this.talk()}),t.kind===`mayor`&&e.push({label:`Opgrader`,run:()=>this.openUpgrade()}),e.push({label:`Farvel`,run:n}),this.choices=e}else this.choices=e===`shop`?[{label:`Tilbage`,run:()=>this.setMode(`main`)},{label:`Farvel`,run:n}]:[];this.renderChoices()}openShop(){this.setMode(`shop`),this.say(Vu.shopIntro)}openUpgrade(){this.setMode(`upgrade`);let e=this.villageName(),t=this.villageLevel();this.say(t>=3?Vu.maxed(e):Vu.pitch(e,t+1))}upgradeChoices(){let e=this.npc,t=this.villageLevel(),n=this.game.settlementPrice(e.village),r=[];return n!==null&&r.push({label:`Opgrader til niv. ${t+1}`,price:n,run:()=>{let n=this.villageName();this.game.raiseSettlement(e.village)?this.say(Vu.done(n,t+1)):this.say(Vu.poor),this.choiceKey=``}}),r.push({label:`Tilbage`,run:()=>this.setMode(`main`)}),r.push({label:`Farvel`,run:()=>this.bye()}),r}bye(){this.say(Vu.bye[Math.floor(Math.random()*Vu.bye.length)]),this.choices=[],this.renderChoices(),this.closing=.9}buy(e,t){let n=this.game;!n.items.has(e)&&n.itemAvailable(e)&&(n.buyItem(e)?(this.say(Vu.bought),t.classList.remove(`bought`),t.offsetWidth,t.classList.add(`bought`)):(this.say(Vu.boughtPoor),t.classList.remove(`denied`),t.offsetWidth,t.classList.add(`denied`)),this.shopKey=``)}renderChoices(){let e=this.choices.map(e=>`${e.label}:${e.price??``}:${+!!e.disabled}:${+(e.price!==void 0&&this.game.coins>=e.price)}`).join(`|`);if(e===this.choiceKey)return;this.choiceKey=e,this.choicesEl.textContent=``;let t=this.mode===`shop`?this.cards.length:0;this.choices.forEach((e,n)=>{let r=Am(`button`,`dlg-choice`,this.choicesEl);r.type=`button`,r.disabled=!!e.disabled;let i=t+n+1;if(i<=9&&Am(`span`,`key no-touch`,r,String(i)),Am(`span`,`dlg-choice-label`,r,e.label),e.price!==void 0){let t=Am(`span`,`dlg-price`,r);Am(`span`,`buy-coin`,t).innerHTML=fm,Am(`span`,``,t,Mm(e.price)),r.classList.toggle(`poor`,this.game.coins<e.price),r.classList.add(`primary`)}r.addEventListener(`click`,()=>{e.disabled||e.run()})})}renderShop(){let e=this.npc,t=this.game,n=this.villageLevel(),r=e.stock??[],i=`${n}|${t.items.size}|${r.map(e=>+(t.coins>=zl[e.item].price)).join(``)}`;if(i===this.shopKey)return;let a=this.cards.length!==r.length||this.cards.some((e,t)=>e.id!==r[t].item);this.shopKey=i,a&&(this.shopEl.textContent=``,this.cards=r.map((e,t)=>{let n=zl[e.item],r=Am(`button`,`dlg-card`,this.shopEl);r.type=`button`;let i=Am(`span`,`dlg-card-top`,r);return t<9&&Am(`span`,`key no-touch`,i,String(t+1)),Am(`span`,`dlg-card-icon ${n.kind}`,i).innerHTML=Pm(e.item),Am(`span`,`dlg-card-kind`,i,n.kind===`seed`?`Frø`:`Værktøj`),Am(`b`,`dlg-card-name`,r,n.name),Am(`span`,`dlg-card-desc`,r,n.desc),Am(`span`,`dlg-card-foot`,r),r.addEventListener(`click`,()=>this.buy(e.item,r)),{id:e.item,el:r}}),this.choiceKey=``,this.renderChoices()),this.cards.forEach((e,i)=>{let a=zl[e.id],o=t.items.has(e.id),s=r[i].minLevel,c=!o&&s>n,l=e.el.querySelector(`.dlg-card-foot`);e.el.classList.toggle(`owned`,o),e.el.classList.toggle(`soldout`,c),e.el.classList.toggle(`poor`,!o&&!c&&t.coins<a.price),e.el.disabled=o||c,l.innerHTML=o?`<span class="dlg-owned">Købt</span>`:c?`<span class="dlg-soldout">Udsolgt · kommer på niv. ${s}</span>`:`<span class="dlg-price"><span class="buy-coin">${fm}</span>${Mm(a.price)}</span>`})}update(e){if(!this.npc)return;this.shown<this.line.length&&(this.shown=Math.min(this.line.length,this.shown+e*km),this.textEl.textContent=this.line.slice(0,Math.floor(this.shown)),this.shown>=this.line.length&&this.portraitEl.classList.remove(`talking`));let t=this.villageLevel();this.placeEl.textContent=`${this.villageName()} · niv. ${t}`,this.mode===`shop`&&this.renderShop(),this.mode===`upgrade`?(this.choices=this.upgradeChoices(),this.renderChoices()):this.choices.some(e=>e.price!==void 0)&&this.renderChoices(),this.closing>=0&&this.shown>=this.line.length&&(this.closing-=e,this.closing<0&&this.close())}},Im=8,Lm=new I;function Rm(e,t,n,r){let i=document.createElement(e);return t&&(i.className=t),r!==void 0&&(i.textContent=r),n?.appendChild(i),i}var zm=class{game;inv;invCells;invCount;cells=[];invVersion=-1;fullFlash=0;seedInfo;seedButtons=[];seedKey=``;prompt;promptKey;promptText;promptBar;promptFill;promptState=``;talk=null;floats=[];constructor(e,t){this.game=t,this.inv=Rm(`div`,`inv panel`,e);let n=Rm(`div`,`inv-head`,this.inv);Rm(`span`,`inv-title`,n,`Last`),this.invCount=Rm(`span`,`inv-count`,n),Rm(`span`,`inv-full`,n,`Fuld`),this.invCells=Rm(`div`,`inv-cells`,this.inv);let r=Rm(`div`,`seeds panel`,e);this.seedInfo=Rm(`div`,`seed-info`,r);let i=Rm(`div`,`seed-row`,r);gl.forEach((e,n)=>{let r=Rm(`button`,`seed`,i);r.type=`button`,Rm(`span`,`seed-key`,r,String(n+1));let a=Rm(`span`,`seed-icon`,r);a.innerHTML=um[e.id];let o=Rm(`span`,`seed-lock`,r);o.innerHTML=dm,r.addEventListener(`click`,()=>t.selectSeed(e.id)),this.seedButtons.push(r)}),this.prompt=Rm(`div`,`prompt hidden`,e),this.promptKey=Rm(`span`,`key no-touch`,this.prompt,`E`),this.promptText=Rm(`span`,`prompt-text`,this.prompt),this.promptBar=Rm(`span`,`prompt-bar`,this.prompt),this.promptFill=Rm(`span`,`prompt-fill`,this.promptBar);for(let t=0;t<Im;t++)this.floats.push({el:Rm(`div`,`floater hidden`,e),t:-1,x:0,y:0,z:0});this.syncSeeds()}floatText(e,t,n,r,i=``){let a=this.floats.find(e=>e.t<0);a||=this.floats.reduce((e,t)=>e.t>t.t?e:t),a.t=0,a.x=t,a.y=n,a.z=r,a.el.className=`floater ${i}`,a.el.innerHTML=e}onHarvested(e,t,n,r){this.floatText(`<span class="floater-icon">${um[e]}</span>+${t}`,n,2.1,r)}onFull(e,t){this.fullFlash=.9,this.floatText(`Lasten er fuld`,e,2.2,t,`bad`)}syncSeeds(){let e=this.game,t=`${e.selectedCrop}|${[...e.unlocked].join(`,`)}|${e.items.size}`;if(t===this.seedKey)return;this.seedKey=t,gl.forEach((t,n)=>{let r=this.seedButtons[n],i=e.unlocked.has(t.id);r.classList.toggle(`active`,t.id===e.selectedCrop),r.classList.toggle(`locked`,!i),r.disabled=!i,r.title=i?t.name:`${t.name} — låses op for ${t.unlockCost}`});let n=_l[e.selectedCrop],r=e.cropGrowTime(n.id),i=e.cropYield(n.id);this.seedInfo.innerHTML=`<span class="seed-name">${n.name}</span><span class="seed-stat${r<n.growTime?` boosted`:``}"><b>${Math.round(r*10)/10}</b> s</span><span class="seed-stat${i>n.yield?` boosted`:``}"><b>${i}</b> stk</span><span class="seed-stat"><b>${n.price}</b> mønter</span>`}syncInventory(){let e=this.game.inventory;if(e.version!==this.invVersion){for(this.invVersion=e.version;this.cells.length<e.slotCount;){let e=Rm(`div`,`cell`,this.invCells),t=Rm(`span`,`cell-icon`,e),n=Rm(`span`,`cell-count`,e);this.cells.push({root:e,icon:t,count:n,crop:null,n:-1})}for(let t=0;t<e.slotCount;t++){let n=e.slots[t],r=this.cells[t],i=n.count>0?n.crop:null;i!==r.crop&&(r.crop=i,r.icon.innerHTML=i?um[i]:``,r.root.classList.toggle(`filled`,i!==null),i&&(r.root.classList.remove(`pop`),r.root.offsetWidth,r.root.classList.add(`pop`))),n.count!==r.n&&(r.n=n.count,r.count.textContent=e.stack>1&&n.count>0?`${n.count}/${e.stack}`:``)}this.invCells.style.gridTemplateColumns=`repeat(${Math.min(10,e.slotCount)}, 40px)`,this.invCount.textContent=`${e.total}/${e.capacity}`,this.inv.classList.toggle(`is-full`,e.total>=e.capacity)}}setTalk(e){this.talk=e}syncPrompt(e,t,n){let r=this.game,i=r.targetBed;if(this.talk){let r=this.talk,i=`talk:${r.name}`;i!==this.promptState&&(this.promptState=i,this.prompt.classList.remove(`hidden`),this.prompt.dataset.kind=`plant`,this.promptKey.style.display=``,this.promptBar.style.display=`none`,this.promptText.textContent=`Snak med ${r.name}`),Lm.set(r.x,r.y,r.z).project(e);let a=(Lm.x*.5+.5)*t,o=(-Lm.y*.5+.5)*n;this.prompt.style.transform=`translate3d(${a.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -100%)`;return}if(i<0&&r.onPad){this.syncPadPrompt(e,t,n);return}if(i<0){this.promptState!==`none`&&(this.prompt.classList.add(`hidden`),this.promptState=`none`);return}let a=r.farm.beds[i],o,s=0;if(r.blockedByFull?o=`full`:a.state===`empty`?o=`plant:${r.selectedCrop}`:a.state===`ready`?(o=`harvest`,s=r.harvestProgress):(o=`grow:${a.crop}:${Math.floor(a.progress*100)}`,s=a.progress),o!==this.promptState){this.promptState=o,this.prompt.classList.remove(`hidden`);let e=o.split(`:`)[0];this.prompt.dataset.kind=e,this.promptKey.style.display=e===`plant`?``:`none`,this.promptBar.style.display=e===`harvest`||e===`grow`?``:`none`,e===`plant`?this.promptText.textContent=`Så ${_l[r.selectedCrop].name.toLowerCase()}`:e===`full`?this.promptText.textContent=`Lasten er fuld — aflever i butikken`:e===`harvest`?this.promptText.textContent=`Høster`:a.crop&&(this.promptText.textContent=`${_l[a.crop].name} ${Math.floor(a.progress*100)} %`)}this.promptFill.style.transform=`scaleX(${s.toFixed(3)})`,Lm.set(a.slot.x,.9,a.slot.z).project(e);let c=(Lm.x*.5+.5)*t,l=(-Lm.y*.5+.5)*n;this.prompt.style.transform=`translate3d(${c.toFixed(1)}px, ${l.toFixed(1)}px, 0) translate(-50%, -100%)`}syncPadPrompt(e,t,n){let r=this.game,i=r.inventory,a=r.shop.shelf,o;if(i.isEmpty)o=`pad-empty`;else{let e=!1;for(let t of i.slots)t.count>0&&t.crop&&a.room(t.crop)>0&&(e=!0);o=e?`pad-deliver`:`pad-full`}o!==this.promptState&&(this.promptState=o,this.prompt.classList.remove(`hidden`),this.prompt.dataset.kind=o===`pad-full`?`full`:o===`pad-deliver`?`harvest`:`grow`,this.promptKey.style.display=`none`,this.promptBar.style.display=o===`pad-deliver`?``:`none`,this.promptText.textContent=o===`pad-empty`?`Ingen varer at aflevere`:o===`pad-full`?`Hylderne er fulde`:`Afleverer`),this.promptFill.style.transform=`scaleX(${(a.total/a.capacity).toFixed(3)})`;let s=r.layout.deliveryPad;Lm.set(s.x,1,s.z).project(e);let c=(Lm.x*.5+.5)*t,l=(-Lm.y*.5+.5)*n;this.prompt.style.transform=`translate3d(${c.toFixed(1)}px, ${l.toFixed(1)}px, 0) translate(-50%, -100%)`}update(e,t,n,r){this.syncSeeds(),this.syncInventory(),this.syncPrompt(t,n,r),this.fullFlash>0&&(this.fullFlash-=e,this.inv.classList.toggle(`flash`,this.fullFlash>0));for(let i of this.floats){if(i.t<0)continue;if(i.t+=e,i.t>1.1){i.t=-1,i.el.classList.add(`hidden`);continue}Lm.set(i.x,i.y+i.t*.9,i.z).project(t);let a=(Lm.x*.5+.5)*n,o=(-Lm.y*.5+.5)*r,s=i.t<.15?i.t/.15:1-Math.max(0,(i.t-.7)/.4);i.el.style.opacity=s.toFixed(2),i.el.style.transform=`translate3d(${a.toFixed(1)}px, ${o.toFixed(1)}px, 0) translate(-50%, -50%)`}}},Bm={low:`Lav`,medium:`Mellem`,high:`Høj`};function Vm(e,t,n,r){let i=document.createElement(e);return t&&(i.className=t),r!==void 0&&(i.textContent=r),n?.appendChild(i),i}var Hm=class{quality;renderer;onReset;fpsNum;msNum;debug;panel;presetButtons=new Map;cloudButtons=new Map;particleButtons=new Map;shadowToggle;bloomToggle;resolutionSlider;resolutionValue;frames=0;acc=0;showDebug=!1;constructor(e,t,n,r){this.quality=t,this.renderer=n,this.onReset=r;let i=Vm(`div`,`brand panel`,e);if(window.location.pathname.includes(`/play/`)){let e=Vm(`a`,`brand-back`,i,`‹`);e.href=`../../`,e.title=`Alle spil`,e.setAttribute(`aria-label`,`Alle spil`)}Vm(`span`,`brand-mark`,i),Vm(`span`,`brand-name`,i,`CLOUDFARM`);let a=Vm(`div`,`hint panel`,e);for(let e of[`W`,`A`,`S`,`D`])Vm(`span`,`key`,a,e);Vm(`span`,`hint-label`,a,`Bevæg`),Vm(`span`,`hint-sep`,a),Vm(`span`,`key`,a,`E`),Vm(`span`,`hint-label`,a,`Så`),Vm(`span`,`hint-sep`,a),Vm(`span`,`key wide`,a,`1–7`),Vm(`span`,`hint-label`,a,`Frø`),Vm(`span`,`hint-sep`,a),Vm(`span`,`key wide`,a,`Scroll`),Vm(`span`,`hint-label`,a,`Zoom`);let o=Vm(`div`,`perf panel`,e),s=Vm(`div`,`perf-readout`,o);this.fpsNum=Vm(`span`,`perf-fps`,s,`--`),Vm(`span`,`perf-unit`,s,`FPS`),this.msNum=Vm(`span`,`perf-ms`,s,``),Vm(`button`,`btn`,o,`Grafik`).addEventListener(`click`,()=>this.panel.classList.toggle(`hidden`)),this.debug=Vm(`div`,`perf-debug`,o),this.panel=Vm(`div`,`quality panel hidden`,e),this.buildQualityPanel(),this.syncPanel(),t.onChange(()=>this.syncPanel())}toggleDebug(){this.showDebug=!this.showDebug,this.debug.classList.toggle(`on`,this.showDebug)}buildQualityPanel(){Vm(`div`,`panel-title`,this.panel,`Grafik`);let e=Vm(`div`,`segmented`,this.panel);for(let t of[`low`,`medium`,`high`]){let n=Vm(`button`,`seg`,e,Bm[t]);n.addEventListener(`click`,()=>this.quality.applyPreset(t)),this.presetButtons.set(t,n)}Vm(`div`,`row-label sub`,this.panel,`Skyer`);let t=Vm(`div`,`segmented`,this.panel);for(let e of[`low`,`medium`,`high`]){let n=Vm(`button`,`seg`,t,Bm[e]);n.addEventListener(`click`,()=>this.quality.set({clouds:e})),this.cloudButtons.set(e,n)}Vm(`div`,`row-label sub`,this.panel,`Partikler`);let n=Vm(`div`,`segmented`,this.panel);for(let e of[`low`,`medium`,`high`]){let t=Vm(`button`,`seg`,n,Bm[e]);t.addEventListener(`click`,()=>this.quality.set({particles:e})),this.particleButtons.set(e,t)}let r=Vm(`label`,`row`,this.panel);Vm(`span`,`row-label`,r,`Skygger`),this.shadowToggle=Vm(`input`,`toggle`,r),this.shadowToggle.type=`checkbox`,this.shadowToggle.addEventListener(`change`,()=>this.quality.set({shadows:this.shadowToggle.checked}));let i=Vm(`label`,`row`,this.panel);Vm(`span`,`row-label`,i,`Bloom`),this.bloomToggle=Vm(`input`,`toggle`,i),this.bloomToggle.type=`checkbox`,this.bloomToggle.addEventListener(`change`,()=>this.quality.set({bloom:this.bloomToggle.checked}));let a=Vm(`label`,`row`,this.panel);Vm(`span`,`row-label`,a,`Opløsning`),this.resolutionValue=Vm(`span`,`row-value`,a),this.resolutionSlider=Vm(`input`,`slider`,this.panel),this.resolutionSlider.type=`range`,this.resolutionSlider.min=`50`,this.resolutionSlider.max=`100`,this.resolutionSlider.step=`5`,this.resolutionSlider.addEventListener(`input`,()=>{this.quality.set({resolution:Number(this.resolutionSlider.value)/100})}),rm&&Vm(`div`,`panel-note`,this.panel,`F3 viser draw calls og trekanter.`),this.onReset&&(Vm(`button`,`btn danger`,this.panel,`Nulstil spil`).addEventListener(`click`,()=>{window.confirm(`Slet det gemte spil og start forfra?`)&&this.onReset?.()}),Vm(`div`,`panel-note`,this.panel,`Spillet gemmes automatisk i browseren.`))}syncPanel(){let e=this.quality.settings;for(let[t,n]of this.presetButtons)n.classList.toggle(`active`,e.preset===t);for(let[t,n]of this.cloudButtons)n.classList.toggle(`active`,e.clouds===t);for(let[t,n]of this.particleButtons)n.classList.toggle(`active`,e.particles===t);this.shadowToggle.checked=e.shadows,this.bloomToggle.checked=e.bloom;let t=Math.round(e.resolution*100);this.resolutionSlider.value=String(t),this.resolutionValue.textContent=`${t}%`}update(e){if(this.frames++,this.acc+=e,this.acc<.5)return;let t=this.frames/this.acc;if(this.fpsNum.textContent=String(Math.round(t)),this.fpsNum.dataset.level=t>=55?`good`:t>=30?`ok`:`bad`,this.msNum.textContent=`${(this.acc/this.frames*1e3).toFixed(1)} ms`,this.showDebug){let e=this.renderer.info;this.debug.textContent=`${e.render.calls} calls · ${(e.render.triangles/1e3).toFixed(1)}k tris · ${e.programs?.length??0} shaders · ${e.memory.geometries} geo · ${e.memory.textures} tex`}this.frames=0,this.acc=0}};function Um(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,0x4bf19f61),n^=n>>>16,(n>>>0)/4294967296}function Wm(e,t,n){return Um(e+Math.imul(n|0,0x85ebca77),t-Math.imul(n|0,0xc2b2ae3d))}function Gm(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Um(n,r),l=Um(n+1,r),u=Um(n,r+1),d=Um(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function Km(e,t,n=3){let r=0,i=.5,a=1,o=0;for(let s=0;s<n;s++)r+=Gm(e*a,t*a)*i,o+=i,i*=.5,a*=2;return r/o}var qm=Math.PI*2,Jm=1,Ym=3,Xm=.5,Zm=240,Qm=.9,$m=1.8,eh=3,th=7,nh=8,rh=[.72,.72,.42],ih=[`#4f9a48`,`#a493e4`,`#5d9f4e`],ah=[`#80c75f`,`#d4c8ff`,`#8acb68`],oh=e=>e.toLocaleString(`da-DK`),sh=e=>`#${e.toString(16).padStart(6,`0`)}`,ch=(e,t,n)=>Math.min(n,Math.max(t,e));function lh(e,t,n,r){let i=document.createElement(e);return i.className=t,r!==void 0&&(i.textContent=r),n.appendChild(i),i}var uh=class{game;plants;onDiscover;founded=new Set;panel;view;canvas;ctx;pinLayer;playerEl;arrowEl;tip;stat;button=null;R;U;isShown=!1;zoom=1;cx=0;cz=0;w=0;h=0;s=1;baseScale=1;fit=30;dirty=!0;geo=null;stateKey=``;pinsKey=``;farmVersion=-1;cropTimer=0;openedLevel=-1;pins=[];tipPin=null;discovered=new Set;fresh=new Set;pointers=new Map;pinch=null;moved=0;playerX=0;playerZ=0;constructor(e,t,n,r,i,a){this.game=t,this.plants=n,this.onDiscover=a,this.R=[r.x,r.z],this.U=[i.x,i.z];for(let e of t.layout.districts)t.islandLevel>=e.level&&this.discovered.add(e.id);t.on(`islandExpanded`,e=>this.onExpanded(e)),this.panel=lh(`div`,`map panel hidden`,e),this.panel.setAttribute(`role`,`dialog`),this.panel.setAttribute(`aria-label`,`Kort`);let o=lh(`div`,`menu-head`,this.panel);lh(`span`,`menu-title`,o,`Kort`),lh(`span`,`key no-touch`,o,`M`);let s=lh(`button`,`menu-close`,o,`×`);s.type=`button`,s.title=`Luk (M / Esc)`,s.addEventListener(`click`,()=>this.close()),this.view=lh(`div`,`map-view`,this.panel),this.canvas=lh(`canvas`,`map-canvas`,this.view),this.ctx=this.canvas.getContext(`2d`),this.pinLayer=lh(`div`,`map-pins`,this.view),this.playerEl=lh(`div`,`map-player`,this.pinLayer),this.playerEl.title=`Dig`,this.arrowEl=lh(`div`,`map-arrow`,this.playerEl),this.arrowEl.innerHTML=xm,this.tip=lh(`div`,`map-tip`,this.view);let c=lh(`div`,`map-foot`,this.panel);this.stat=lh(`span`,`map-stat`,c),lh(`span`,`map-help no-touch`,c,`Hjul: zoom · træk: panorér`),lh(`span`,`map-help touch-only`,c,`Knib: zoom · træk: panorér`);let l=(e,t,n)=>{let r=lh(`button`,`map-btn`,c,e);r.type=`button`,r.title=t,r.addEventListener(`click`,n)};l(`−`,`Zoom ud`,()=>this.zoomAt(this.zoom/1.5,this.w/2,this.h/2)),l(`+`,`Zoom ind`,()=>this.zoomAt(this.zoom*1.5,this.w/2,this.h/2)),l(`◎`,`Find robotten`,()=>this.centerOnPlayer());let u=this.view;u.addEventListener(`wheel`,e=>{e.preventDefault();let t=u.getBoundingClientRect(),n=e.deltaMode===1?e.deltaY*33:e.deltaY;this.zoomAt(this.zoom*Math.exp(-n*.0016),e.clientX-t.left,e.clientY-t.top)},{passive:!1}),u.addEventListener(`pointerdown`,e=>this.onDown(e)),u.addEventListener(`pointermove`,e=>this.onMove(e)),u.addEventListener(`pointerup`,e=>this.onUp(e)),u.addEventListener(`pointercancel`,e=>this.onUp(e,!0))}get isOpen(){return this.isShown}setButton(e){this.button=e}toggle(){this.isShown?this.close():this.open()}open(){this.isShown||(this.isShown=!0,this.panel.classList.remove(`hidden`),this.button?.classList.add(`active`),this.game.islandLevel!==this.openedLevel&&(this.openedLevel=this.game.islandLevel,this.zoom=1,this.cx=0,this.cz=0),this.pinsKey=``,this.w=-1,this.dirty=!0)}close(){this.isShown&&(this.isShown=!1,this.panel.classList.add(`hidden`),this.button?.classList.remove(`active`),this.hideTip(),this.pointers.clear(),this.pinch=null,this.view.classList.remove(`dragging`))}stateOf(e,t=this.game.islandLevel){return this.founded.has(e.id)||this.game.settlementLevel(e.id)>0?`founded`:t>=e.level?`discovered`:`hidden`}update(e,t){if(this.playerX=t.x,this.playerZ=t.z,!this.isShown)return;let n=this.game,r=this.view.clientWidth,i=this.view.clientHeight;(r!==this.w||i!==this.h)&&(this.w=r,this.h=i,this.dirty=!0);let a=n.villages().map(e=>n.settlementLevel(e.id)).join(``),o=`${n.islandLevel}|${n.buildings.map(e=>`${e.type}@${e.site}`).join(`,`)}|${[...this.founded].join(`,`)}|${a}`;o!==this.pinsKey&&(this.pinsKey=o,this.buildPins(),this.dirty=!0);let s=this.plants(),c=`${o}|${n.sprinklers.length}|${n.farm.owned}|${n.decos.length}|${s.version}`;c!==this.stateKey&&(this.stateKey=c,this.dirty=!0),this.cropTimer+=e,this.cropTimer>=Xm&&(this.cropTimer=0,n.farm.version!==this.farmVersion&&(this.dirty=!0)),this.dirty&&this.draw(),this.placePlayer(t)}draw(){this.dirty=!1;let{w:e,h:t}=this;if(e<=0||t<=0)return;let n=this.game,r=n.islandLevel,i=this.geometry(r);this.fit=i.fit,this.baseScale=Math.min(e,t)/2/i.fit,this.s=this.baseScale*this.zoom,this.clampCenter(),this.farmVersion=n.farm.version;let a=Math.min(window.devicePixelRatio||1,2),o=Math.round(e*a),s=Math.round(t*a);(this.canvas.width!==o||this.canvas.height!==s)&&(this.canvas.width=o,this.canvas.height=s);let c=this.ctx;c.setTransform(a,0,0,a,0,0);let l=c.createLinearGradient(0,0,0,t);l.addColorStop(0,`#bcbaea`),l.addColorStop(1,`#8890ca`),c.fillStyle=l,c.fillRect(0,0,e,t),this.worldTransform(a);let u=1/this.s;c.fillStyle=`rgba(110, 116, 196, 0.22)`,c.fill(i.farShadow),c.fillStyle=`rgba(251, 241, 243, 0.26)`,c.fill(i.farPuffs);let[d,f]=this.U,p=(e,t,n=!1)=>{c.save(),c.translate(-d*e,-f*e),n&&(c.shadowColor=`rgba(36, 32, 90, 0.5)`,c.shadowBlur=26*a,c.shadowOffsetY=10*a),c.fillStyle=t,c.fill(i.coast),c.restore()};p(eh,`#4e4a60`,!0),p($m,`#7b7380`),p(Qm,`#9c6b47`);let m=c.createRadialGradient(0,0,0,0,0,i.edge);m.addColorStop(0,`#a2d474`),m.addColorStop(.35,`#86c464`),m.addColorStop(.8,`#6fb45c`),m.addColorStop(1,`#5fa553`),c.fillStyle=m,c.fill(i.coast),c.save(),c.clip(i.coast),this.drawGround(c,i,u),c.restore(),c.strokeStyle=`rgba(214, 242, 170, 0.6)`,c.lineWidth=1.6*u,c.stroke(i.coast),c.fillStyle=`rgba(129, 137, 204, 0.8)`,c.fill(i.cloudShadow),c.fillStyle=`#bfb9ee`,c.fill(i.cloudBody),c.fillStyle=`rgba(255, 201, 189, 0.6)`,c.fill(i.cloudWarm),c.fillStyle=`rgba(251, 241, 243, 0.78)`,c.fill(i.cloudTop),this.placePins(),this.stat.innerHTML=this.statText()}drawVillages(e){let t=this.game;for(let n of t.layout.districts){let r=t.settlementLevel(n.id);if(r<=0)continue;let i=(e,t)=>[(n.i0+e)*6+1,(n.j0+t)*6+1];e.fillStyle=`rgba(236, 226, 203, 0.8)`,e.fillRect(n.x-n.halfX-.6,n.z-n.halfZ-.6,n.halfX*2+1.2,n.halfZ*2+1.2);for(let t=0;t<3;t++)for(let n=0;n<3;n++){let[r,a]=i(t,n);e.fillStyle=t===1&&n===1?`#c9bfac`:`#7cba62`,e.fillRect(r-2,a-2,4,4)}let[a,o]=i(1,1);if(e.fillStyle=`#e06d28`,e.fillRect(a-1.3,o-1.4,2.6,1.3),Gu.slice(0,Uu[r]).forEach((t,r)=>{let[a,o]=i(t.a,t.b),s=t.hall?1.5:1.15;fh(e,a,o,s,.35),e.fillStyle=`#e8dfcc`,e.fill(),fh(e,a,o,s*.55,.2),e.fillStyle=[`#e8772f`,`#c9573e`,`#4fa7a0`,`#e0b048`][(r+n.i0+n.j0+8)%4],e.fill()}),r>=Ku.level){let[t,n]=i(Ku.a,Ku.b);fh(e,t,n,.85,.25),e.fillStyle=`#e06d28`,e.fill()}}}villageTip(e,t){let n=this.game.settlementLevel(e.id);if(n<=0)return`<b>${e.name}</b><span>${t} · grundlagt</span>`;let r=Bu(e.id,n),i=new Set;for(let e of r)for(let t of e.stock??[])t.minLevel<=n&&i.add(zl[t.item].kind===`seed`?`frø`:`værktøj`);let a=[...i].sort().join(` og `);return`<b>${e.name}</b><span>${t} · niv. ${n} · ${r.length} beboere</span>${a?`<span>Sælger ${a}</span>`:``}`}drawGround(e,t,n){let r=this.game,i=r.layout,a=r.islandLevel;e.setLineDash([5*n,4*n]),e.lineWidth=1.6*n;for(let t of i.districts)r.settlementLevel(t.id)>0||(e.fillStyle=this.stateOf(t,a)===`hidden`?`rgba(156, 107, 71, 0.16)`:`rgba(156, 107, 71, 0.3)`,e.fillRect(t.x-t.halfX,t.z-t.halfZ,t.halfX*2,t.halfZ*2),e.strokeStyle=`rgba(255, 122, 26, 0.9)`,e.strokeRect(t.x-t.halfX-.3,t.z-t.halfZ-.3,t.halfX*2+.6,t.halfZ*2+.6));e.setLineDash([]),this.drawVillages(e),e.lineCap=`round`,e.lineJoin=`round`,e.globalAlpha=ch((this.s-1.5)/5,.4,1),e.strokeStyle=`rgba(70, 110, 60, 0.35)`,e.lineWidth=1.7,e.stroke(t.paths),e.strokeStyle=`#ece2cb`,e.lineWidth=1.15,e.stroke(t.paths),e.globalAlpha=1;let o=i.shop;fh(e,o.x,o.z,o.half+.4,.8),e.fillStyle=`#e8dfcc`,e.fill(),e.lineWidth=.35,e.strokeStyle=`#e06d28`,e.stroke(),fh(e,i.deliveryPad.x,i.deliveryPad.z,.75,.3),e.fillStyle=`#8ff3ff`,e.fill(),i.pad&&(fh(e,i.pad.x,i.pad.z,i.pad.half-.2,.5),e.fillStyle=`rgba(201, 206, 213, 0.35)`,e.fill(),e.setLineDash([3*n,3*n]),e.lineWidth=1.4*n,e.strokeStyle=`rgba(255, 255, 255, 0.75)`,e.stroke(),e.setLineDash([]));let s=new Set;for(let e of r.buildings)s.add(e.site);for(let t of i.sites)t.minLevel>a||(s.has(t.index)?(fh(e,t.x,t.z,t.half-.15,.5),e.fillStyle=`#e3d8c2`,e.fill(),e.lineWidth=.3,e.strokeStyle=`#c4b79e`,e.stroke()):(fh(e,t.x,t.z,t.half-.35,.5),e.setLineDash([3*n,3*n]),e.lineWidth=1.2*n,e.strokeStyle=`rgba(255, 255, 255, 0.55)`,e.stroke(),e.setLineDash([])));let c=r.farm.owned,l=i.bedsAvailable(a);for(let t of i.beds){if(t.minLevel>a||t.index>=Math.max(c,l))continue;if(t.index>=c){fh(e,t.x,t.z,.8,.25),e.lineWidth=+n,e.strokeStyle=`rgba(110, 74, 50, 0.55)`,e.stroke();continue}fh(e,t.x,t.z,.88,.25),e.fillStyle=`#6e4a32`,e.fill();let i=r.farm.beds[t.index];if(i.crop&&i.state!==`empty`){let n=i.state===`ready`;e.globalAlpha=n?1:.35+.55*i.progress,fh(e,t.x,t.z,n?.62:.3+.3*i.progress,.2),e.fillStyle=sh(_l[i.crop].color),e.fill(),e.globalAlpha=1}else e.strokeStyle=`rgba(180, 130, 90, 0.7)`,e.lineWidth=.16,e.beginPath(),e.moveTo(t.x-.55,t.z-.3),e.lineTo(t.x+.55,t.z-.3),e.moveTo(t.x-.55,t.z+.3),e.lineTo(t.x+.55,t.z+.3),e.stroke()}e.fillStyle=`#f4efe2`,e.beginPath();for(let t of r.decos){let n=i.decoSpots[t.spot];n&&(e.moveTo(n.x+.4,n.z),e.arc(n.x,n.z,.4,0,qm))}e.fill(),e.fillStyle=`rgba(28, 40, 48, 0.24)`,e.fill(t.plantShadow);for(let n=0;n<3;n++)e.fillStyle=ih[n],e.fill(t.plantBody[n]),e.fillStyle=ah[n],e.fill(t.plantTop[n]);e.beginPath();for(let t of r.sprinklers){let n=i.sprinklerSpots[t];n&&(e.moveTo(n.x+.55,n.z),e.arc(n.x,n.z,.55,0,qm))}e.fillStyle=`#7fd6ff`,e.fill(),e.lineWidth=1.2*n,e.strokeStyle=`#ffffff`,e.stroke()}geometry(e){let t=this.plants(),n=`${e}|${t.version}`;if(this.geo&&this.geo.key===n)return this.geo;let r=this.game,i=r.shape,a=r.layout,[o,s]=this.U,c=new Path2D;for(let t=0;t<Zm;t++){let n=t/Zm*qm,r=i.outlineRadius(n,e);t===0?c.moveTo(Math.cos(n)*r,Math.sin(n)*r):c.lineTo(Math.cos(n)*r,Math.sin(n)*r)}c.closePath();let l=new Path2D,u=Math.ceil(i.maxOutline(e)/2)+1,d=(t,n)=>i.isTileLand(t,n,e)&&a.districtAt(t*2,n*2)===null;for(let e=-u;e<=u;e++)if((e%3+3)%3==2)for(let t of[!0,!1]){let n=null;for(let r=-u;r<=u+1;r++){let i=r<=u&&(t?d(e,r):d(r,e));if(i&&n===null&&(n=r),!i&&n!==null){let i=n*2-.6,a=(r-1)*2+.6,o=e*2;t?(l.moveTo(o,i),l.lineTo(o,a)):(l.moveTo(i,o),l.lineTo(a,o)),n=null}}}let f=new Path2D,p=[new Path2D,new Path2D,new Path2D],m=[new Path2D,new Path2D,new Path2D],h=t.list;for(let e=0;e+3<h.length;e+=4){let t=h[e],n=h[e+1],r=h[e+2],i=rh[r]*h[e+3];dh(f,t-o*i*.45,n-s*i*.45,i),dh(p[r],t,n,i),dh(m[r],t+o*i*.3,n+s*i*.3,i*.55)}let g=new Path2D,_=new Path2D,v=new Path2D,y=new Path2D,b=(e,t,n,r)=>{dh(g,e-o*n*.35,t-s*n*.35,n),dh(_,e,t,n),dh(r?v:y,e+o*n*.32,t+s*n*.32,n*.52)},x=i.maxOutline(e),S=Math.ceil(qm*x/2.4);for(let t=0;t<S;t++){let n=Um(t*7+3,e*13+1),r=Um(t*3+1,e*7+29),a=Um(t*13+5,e*3+5),o=(t+(n-.5)*.7)/S*qm,s=i.outlineRadius(o,e),c=[[3+r*1.2,1.6+a*1.3],[6+a*1.6,2.8+n*1.8]];t%2==0&&c.push([10.5+r*2.2,4+r*2.4]);for(let[e,t]of c){let r=s+e;b(Math.cos(o)*r,Math.sin(o)*r,t,n>.84&&e>3)}}let C=new Path2D,w=new Path2D,T=i.maxOutline(Pl)+60;for(let t=-Math.ceil(T/7);t<=Math.ceil(T/7);t++)for(let n=-Math.ceil(T/7);n<=Math.ceil(T/7);n++){let r=Um(t*5+1,n*3+7),a=Um(t*11+2,n*17+3),c=(t+r-.5)*7,l=(n+a-.5)*7,u=Math.hypot(c,l);if(u>T||u<i.outlineRadius(Math.atan2(l,c),e)+13||Um(t*23,n*29)<.35)continue;let d=2.2+Um(t*31,n*37)*3.2;dh(C,c-o*d*.4,l-s*d*.4,d),dh(w,c,l,d)}return this.geo={key:n,fit:i.maxOutline(Math.min(e+1,Pl))+th,edge:x,coast:c,paths:l,plantShadow:f,plantBody:p,plantTop:m,cloudShadow:g,cloudBody:_,cloudWarm:v,cloudTop:y,farShadow:C,farPuffs:w},this.geo}worldTransform(e){let[t,n]=this.R,[r,i]=this.U,a=this.s*e,o=this.cx*t+this.cz*n,s=this.cx*r+this.cz*i;this.ctx.setTransform(a*t,-a*r,a*n,-a*i,e*(this.w/2)-a*o,e*(this.h/2)+a*s)}toScreen(e,t){let n=e-this.cx,r=t-this.cz,i=n*this.R[0]+r*this.R[1],a=n*this.U[0]+r*this.U[1];return[this.w/2+this.s*i,this.h/2-this.s*a]}toWorld(e,t){let n=(e-this.w/2)/this.s,r=-(t-this.h/2)/this.s;return[this.cx+n*this.R[0]+r*this.U[0],this.cz+n*this.R[1]+r*this.U[1]]}buildPins(){for(let e of this.pins)e.el.remove();this.pins=[],this.hideTip();let e=this.game,t=e.layout,n=e.islandLevel,r=(e,t,n,r,i,a)=>{let o=lh(`div`,`map-pin ${t}`,this.pinLayer);o.innerHTML=bm[e],a&&(lh(`span`,`map-label`,o).innerHTML=a);let s={el:o,x:n,z:r,tip:i};return o.addEventListener(`pointerenter`,e=>{e.pointerType===`mouse`&&this.pointers.size===0&&this.showTip(s)}),o.addEventListener(`pointerleave`,e=>{e.pointerType===`mouse`&&this.tipPin===s&&this.hideTip()}),this.pins.push(s),o};r(`shop`,`shop`,t.shop.x,t.shop.z,()=>`<b>Butik</b><span>Lv ${yl.shopLevel.values[e.trackLevels.shopLevel]} · aflever høsten her</span>`),t.pad&&r(`airfield`,`empty`,t.pad.x,t.pad.z,()=>`<b>Flyveplads</b><span>Tom, indtil flyveren er købt</span>`);for(let n of e.buildings){let e=t.sites[n.site],i=Cl[n.type];r(n.type,`building`,e.x,e.z,()=>`<b>${i.name}</b><span>Niveau ${n.level} · ${i.effects[n.level-1]??``}</span>`)}let i=0;for(let e of t.districts){let t=this.stateOf(e,n);if(t===`hidden`)continue;let a=e.kind===`city`?`Storby`:`Landsby`,o=t===`founded`?()=>this.villageTip(e,a):e.kind===`village`?()=>`<b>${e.name}</b><span>${a} · opdaget</span><span class="map-tip-lock">${dm}Låst · grundlæg for ${oh(e.price)}</span><span>Opgrader (U) → Øen</span>`:()=>`<b>${e.name}</b><span>${a} · opdaget</span><span class="map-tip-lock">${dm}Låst · ${oh(e.price)}</span>`,s=r(e.kind,`place ${t}`,e.x,e.z,o,`${e.name}<small>${a}</small>`);this.fresh.has(e.id)&&(s.classList.add(`pop`),s.style.animationDelay=`${i}s`,i+=.25)}this.fresh.clear(),this.pinLayer.appendChild(this.playerEl)}placePins(){let e=ch(Math.round(this.s*3.6),24,40);this.pinLayer.style.setProperty(`--pin`,`${e}px`);for(let e of this.pins){let[t,n]=this.toScreen(e.x,e.z);e.el.style.left=`${t.toFixed(1)}px`,e.el.style.top=`${n.toFixed(1)}px`}this.tipPin&&this.placeTip(this.tipPin)}placePlayer(e){let[t,n]=this.toScreen(e.x,e.z),r=Math.sin(e.yaw),i=Math.cos(e.yaw),a=Math.atan2(r*this.R[0]+i*this.R[1],r*this.U[0]+i*this.U[1]);this.playerEl.style.transform=`translate(${t.toFixed(1)}px, ${n.toFixed(1)}px)`,this.arrowEl.style.transform=`rotate(${a.toFixed(3)}rad)`}showTip(e){this.tipPin=e,this.tip.innerHTML=e.tip(),this.tip.classList.add(`on`),this.placeTip(e)}hideTip(){this.tipPin=null,this.tip.classList.remove(`on`)}placeTip(e){let[t,n]=this.toScreen(e.x,e.z),r=this.tip.offsetWidth/2,i=this.tip.offsetHeight,a=e.el.offsetHeight/2,o=n-a-10-i<6;this.tip.classList.toggle(`below`,o),this.tip.style.left=`${ch(t,r+6,this.w-r-6).toFixed(1)}px`,this.tip.style.top=`${(o?n+a+10:n-a-10).toFixed(1)}px`}statText(){let e=this.game.layout,t=this.game.islandLevel,n=0;for(let r of e.districts)this.stateOf(r,t)!==`hidden`&&n++;return`<b>Ring ${t}</b> af ${Pl} · <b>${n}</b> af ${e.districts.length} steder opdaget`}zoomAt(e,t,n){let r=ch(e,Jm,Ym);if(r===this.zoom||this.w<=0)return;let[i,a]=this.toWorld(t,n);this.zoom=r,this.s=this.baseScale*r;let o=(t-this.w/2)/this.s,s=-(n-this.h/2)/this.s;this.cx=i-(o*this.R[0]+s*this.U[0]),this.cz=a-(o*this.R[1]+s*this.U[1]),this.clampCenter(),this.dirty=!0}panBy(e,t){let n=-e/this.s,r=t/this.s;this.cx+=n*this.R[0]+r*this.U[0],this.cz+=n*this.R[1]+r*this.U[1],this.clampCenter(),this.dirty=!0}clampCenter(){let e=this.fit*(1-1/this.zoom),t=Math.hypot(this.cx,this.cz);if(t>e){let n=t>0?e/t:0;this.cx*=n,this.cz*=n}}centerOnPlayer(){this.zoom=Math.max(this.zoom,2),this.s=this.baseScale*this.zoom,this.cx=this.playerX,this.cz=this.playerZ,this.clampCenter(),this.dirty=!0}local(e){let t=this.view.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}onDown(e){if((e.pointerType!==`mouse`||e.button===0)&&!e.target.closest(`button`)){this.pointers.set(e.pointerId,this.local(e));try{this.view.setPointerCapture(e.pointerId)}catch{}this.pointers.size===1&&(this.moved=0),this.pinch=null}}onMove(e){let t=this.pointers.get(e.pointerId);if(!t)return;let n=this.local(e);if(this.pointers.size===1){this.panBy(n.x-t.x,n.y-t.y),this.moved+=Math.hypot(n.x-t.x,n.y-t.y),this.moved>nh&&(this.view.classList.add(`dragging`),this.hideTip()),this.pointers.set(e.pointerId,n);return}this.pointers.set(e.pointerId,n);let[r,i]=[...this.pointers.values()],a=Math.hypot(r.x-i.x,r.y-i.y),o=(r.x+i.x)/2,s=(r.y+i.y)/2;this.pinch&&this.pinch.d>0&&(this.zoomAt(this.zoom*(a/this.pinch.d),o,s),this.panBy(o-this.pinch.mx,s-this.pinch.my)),this.pinch={d:a,mx:o,my:s},this.moved=9,this.hideTip()}onUp(e,t=!1){if(!this.pointers.delete(e.pointerId)||(this.pinch=null,this.pointers.size>0)||(this.view.classList.remove(`dragging`),t||this.moved>nh))return;let n=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.map-pin`),r=n?this.pins.find(e=>e.el===n)??null:null;r&&r!==this.tipPin?this.showTip(r):r&&e.pointerType===`mouse`||this.hideTip()}onExpanded(e){let t=[];for(let n of this.game.layout.districts)e<n.level||this.discovered.has(n.id)||(this.discovered.add(n.id),this.fresh.add(n.id),t.push(n.name));t.length>0&&this.onDiscover(t),this.pinsKey=``,this.dirty=!0}};function dh(e,t,n,r){e.moveTo(t+r,n),e.arc(t,n,r,0,qm)}function fh(e,t,n,r,i){e.beginPath(),e.roundRect(t-r,n-r,r*2,r*2,i)}var ph=28,mh=.75,hh=2*Math.PI*9,gh=new I;function _h(e,t,n,r){let i=document.createElement(e);return t&&(i.className=t),r!==void 0&&(i.textContent=r),n?.appendChild(i),i}function vh(e){return Math.floor(e).toLocaleString(`da-DK`)}var yh=class{game;coinsPanel;coinsIcon;coinsNum;shownCoins=0;pendingCoins=0;lastText=``;pulse=0;flies=[];bubbles=[];constructor(e,t){this.game=t,this.coinsPanel=_h(`div`,`coins panel`,e),this.coinsIcon=_h(`span`,`coins-icon`,this.coinsPanel),this.coinsIcon.innerHTML=fm,this.coinsNum=_h(`span`,`coins-num`,this.coinsPanel,`0`),this.shownCoins=t.coins;for(let t=0;t<ph;t++){let t=_h(`div`,`coin-fly hidden`,e);t.innerHTML=fm,this.flies.push({el:t,t:-1,x0:0,y0:0,value:0})}for(let t=0;t<10;t++){let t=_h(`div`,`order hidden`,e),n=_h(`div`,`order-lines`,t),r=`http://www.w3.org/2000/svg`,i=document.createElementNS(r,`svg`);i.setAttribute(`viewBox`,`0 0 24 24`),i.setAttribute(`class`,`order-ring`);let a=document.createElementNS(r,`circle`);a.setAttribute(`cx`,`12`),a.setAttribute(`cy`,`12`),a.setAttribute(`r`,`9`),a.setAttribute(`class`,`ring-bg`);let o=document.createElementNS(r,`circle`);o.setAttribute(`cx`,`12`),o.setAttribute(`cy`,`12`),o.setAttribute(`r`,`9`),o.setAttribute(`class`,`ring-fg`),o.setAttribute(`stroke-dasharray`,hh.toFixed(2)),i.append(a,o),t.prepend(i),this.bubbles.push({el:t,lines:n,ring:o,sig:``,shown:!1})}}onPaid(e,t,n,r,i,a){gh.set(e.x,a,e.z).project(n);let o=(gh.x*.5+.5)*r,s=(-gh.y*.5+.5)*i,c=Math.max(1,Math.min(8,Math.ceil(Math.sqrt(t)))),l=t;for(let e=0;e<c;e++){let n=e===c-1?l:Math.floor(t/c);l-=n;let r=this.flies.find(e=>e.t<-.5);r?(r.t=-e*.06,r.x0=o+(e%3-1)*10,r.y0=s+e%2*8,r.value=n):this.pendingCoins-=n}this.pendingCoins+=t}updateCoins(e){let t=0,n=0;if(this.flies.some(e=>e.t>=-.5)){let e=this.coinsIcon.getBoundingClientRect();t=e.left+e.width/2,n=e.top+e.height/2}for(let r of this.flies){if(r.t<-.5)continue;if(r.t+=e,r.t<0){r.el.classList.add(`hidden`);continue}let i=r.t/mh;if(i>=1){r.t=-1,r.el.classList.add(`hidden`),this.pendingCoins-=r.value,this.pulse=1;continue}let a=i*i,o=r.x0+(t-r.x0)*a,s=r.y0+(n-r.y0)*a-Math.sin(i*Math.PI)*90,c=1-i*.35;r.el.classList.remove(`hidden`),r.el.style.transform=`translate3d(${o.toFixed(1)}px, ${s.toFixed(1)}px, 0) translate(-50%, -50%) scale(${c.toFixed(2)})`}let r=this.game.coins-Math.max(0,this.pendingCoins);this.shownCoins+=(r-this.shownCoins)*Math.min(1,e*14),Math.abs(r-this.shownCoins)<.5&&(this.shownCoins=r);let i=vh(this.shownCoins);i!==this.lastText&&(this.lastText=i,this.coinsNum.textContent=i),this.pulse>0&&(this.pulse=Math.max(0,this.pulse-e*4),this.coinsPanel.style.transform=`scale(${(1+this.pulse*.06).toFixed(3)})`)}updateBubbles(e,t,n,r){let i=this.game.customers.pool;for(let a=0;a<i.length;a++){let o=i[a],s=this.bubbles[a];if(!(o.active&&(o.state===`waiting`||o.state===`landing`&&o.stateTime>1.275))){s.shown&&=(s.el.classList.add(`hidden`),!1);continue}let c=`${o.serial}`;for(let e of o.lines)c+=`|${e.crop}${e.filled}/${e.qty}`;if(c!==s.sig){s.sig=c;let e=``;for(let t of o.lines){let n=t.filled>=t.qty?` done`:``;e+=`<span class="order-line${n}"><span class="order-icon">${um[t.crop]}</span>${t.filled}/${t.qty}</span>`}s.lines.innerHTML=e}s.shown||=(s.el.classList.remove(`hidden`),!0);let l=o.patience/o.patienceMax;s.ring.style.strokeDashoffset=(hh*(1-l)).toFixed(2),s.el.dataset.mood=l>.5?`good`:l>.25?`ok`:`bad`,s.el.classList.toggle(`serving`,o.serving),gh.set(o.x,r[a]+.35,o.z).project(e);let u=(gh.x*.5+.5)*t,d=(-gh.y*.5+.5)*n;s.el.style.transform=`translate3d(${u.toFixed(1)}px, ${d.toFixed(1)}px, 0) translate(-50%, -100%)`}}update(e,t,n,r,i){this.updateCoins(e),this.updateBubbles(t,n,r,i)}};function Q(e,t,n,r){let i=document.createElement(e);return t&&(i.className=t),r!==void 0&&(i.textContent=r),n?.appendChild(i),i}var bh=e=>e.toLocaleString(`da-DK`,{maximumFractionDigits:2}),xh={speed:e=>`${e.toLocaleString(`da-DK`,{minimumFractionDigits:1,maximumFractionDigits:1})} m/s`,harvest:e=>`${bh(e)} s`,carry:e=>`${e} stk/slot`,slots:e=>`${e} slots`,shopLevel:e=>`Lv ${e}`,shelf:e=>`${e} kasser`,queue:e=>`${e} pladser`,island:e=>`Ring ${e}`,droneCount:e=>`${e} ${e===1?`drone`:`droner`}`,droneSpeed:e=>`×${bh(e)} fart`,droneCap:e=>`${e} stk`,replant:e=>e>0?`Til`:`Fra`,sprinklerPower:e=>`+${Math.round((e-1)*100)} % vækst`,sprinklerRange:e=>`${bh(e)} m`},Sh=[{id:`robot`,label:`Robot`},{id:`inventory`,label:`Inventar`},{id:`shop`,label:`Butik`},{id:`farm`,label:`Farm`},{id:`auto`,label:`Automatik`},{id:`island`,label:`Øen`}],Ch={lamp:`Varm lampe til stierne`,sign:`Døgnåbent-skilt med glødende cifre`,antenna:`Gittermast med blinkende top`,solar:`Solpaneler der følger lyset`,radar:`Drejende radarskål`,turbine:`Vindmølle med orange vingespidser`},wh=class{read;onBuy;root;dotsEl;valEl;noteEl;btn;btnLabel;btnPrice;key=``;constructor(e,t,n,r,i,a){this.read=r,this.onBuy=i,this.root=Q(`div`,`mrow`,e);let o=Q(`div`,`mrow-main`,this.root),s=Q(`div`,`mrow-title`,o);a&&(Q(`span`,`mrow-icon`,s).innerHTML=a),Q(`span`,`mrow-name`,s,t),this.dotsEl=Q(`span`,`mrow-dots`,s),Q(`div`,`mrow-desc`,o,n),this.valEl=Q(`div`,`mrow-val`,o),this.noteEl=Q(`div`,`mrow-note`,o),this.btn=Q(`button`,`buy`,this.root),this.btn.type=`button`,this.btnLabel=Q(`span`,`buy-label`,this.btn);let c=Q(`span`,`buy-price`,this.btn);Q(`span`,`buy-coin`,c).innerHTML=fm,this.btnPrice=Q(`span`,`buy-num`,c),this.btn.addEventListener(`click`,()=>{this.onBuy()?(this.root.classList.remove(`bought`),this.root.offsetWidth,this.root.classList.add(`bought`)):(this.root.classList.remove(`denied`),this.root.offsetWidth,this.root.classList.add(`denied`))})}sync(e){let t=this.read(),n=t.price!==null&&e>=t.price,r=`${t.value}|${t.dots?.join(`/`)}|${t.price}|${t.blocked??``}|${n}|${t.action??``}|${t.done??``}`;if(r===this.key)return;if(this.key=r,this.valEl.innerHTML=t.value,t.dots){let[e,n]=t.dots,r=``;for(let t=0;t<n;t++)r+=`<i class="${t<e?`on`:``}"></i>`;this.dotsEl.innerHTML=r}else this.dotsEl.innerHTML=``;this.noteEl.textContent=t.blocked??``,this.noteEl.style.display=t.blocked?``:`none`;let i=t.price===null;this.btn.disabled=i||!!t.blocked,this.btn.classList.toggle(`max`,i),this.btn.classList.toggle(`poor`,!i&&!n),this.btn.classList.toggle(`blocked`,!i&&!!t.blocked),this.btnLabel.textContent=i?t.done??`Maks`:t.action??``,this.btnLabel.style.display=this.btnLabel.textContent?``:`none`,this.btnPrice.parentElement.style.display=i?`none`:``,i||(this.btnPrice.textContent=vh(t.price))}},Th=class{game;upgrade;build;tabButtons=new Map;tabBodies=new Map;tabRows=new Map;buildRows=[];upgradeRows=[];upgradeList;shownBuildings=-1;villageList;villageRows=[];shownVillages=``;open=null;tab=`robot`;syncTimer=0;barUpgradeBadge;barBuildBadge;barButtons;bar;badgeKey=``;onOpen=null;banner;bannerName;bannerPrice;bannerState;bannerKey=``;constructor(e,t,n){this.game=t;let r=Q(`div`,`menubar panel`,e);this.bar=r;let i=(e,t,n)=>{let i=Q(`button`,`menubar-btn`,r);i.type=`button`,Q(`span`,`key no-touch`,i,t),Q(`span`,`menubar-label`,i,n);let a=Q(`span`,`badge hidden`,i);return i.addEventListener(`click`,()=>this.toggle(e)),[i,a]},[a,o]=i(`upgrade`,`U`,`Opgrader`),[s,c]=i(`build`,`B`,`Byg`);this.barButtons={upgrade:a,build:s},this.barUpgradeBadge=o,this.barBuildBadge=c,this.upgrade=Q(`div`,`menu panel hidden`,e),this.head(this.upgrade,`Opgraderinger`,`upgrade`);let l=Q(`div`,`tabs`,this.upgrade),u=Q(`div`,`menu-body`,this.upgrade);for(let e of Sh){let t=Q(`button`,`tab`,l,e.label);t.type=`button`,t.addEventListener(`click`,()=>this.setTab(e.id)),this.tabButtons.set(e.id,t);let n=Q(`div`,`tab-body`,u);this.tabBodies.set(e.id,n),e.id===`auto`&&Q(`div`,`menu-note`,n,`Byg en Drone-dok (B), så høster dronerne de modne bede og flyver varerne til butikken. Sprinklere placeres i sti-krydsene fra byggemenuen.`),this.tabRows.set(e.id,[])}for(let e of vl)this.trackRow(e.id);this.farmRows(),this.islandInfo(),this.build=Q(`div`,`menu panel hidden`,e),this.head(this.build,`Byg`,`build`);let d=Q(`div`,`menu-body`,this.build);Q(`div`,`menu-section`,d,`Bygninger`);for(let e of Sl)e.type!==`dock`&&this.buildingRow(d,e,n);Q(`div`,`menu-section`,d,`Automatisering`),this.buildingRow(d,Cl.dock,n),this.buildRows.push(new wh(d,`Sprinkler`,`Vander bedene omkring et sti-kryds, så de vokser hurtigere`,()=>{let e=t.freeSprinklerSpots().length;return{value:`<span class="muted">${t.sprinklers.length} placeret</span> · vækst ×${bh(t.trackValue(`sprinklerPower`))} inden for ${bh(t.sprinklerRange)} m`,price:t.sprinklerPrice(),action:`Placer`,blocked:e>0?null:`Ingen ledig plads ved bedene — udvid øen`}},()=>(this.close(),n.place({kind:`sprinkler`}),!0))),Q(`div`,`menu-section`,d,`Opgrader bygninger`),this.upgradeList=Q(`div`,`menu-list`,d),Q(`div`,`menu-section`,d,`Pynt`);for(let e of jl)this.buildRows.push(new wh(d,e.name,Ch[e.kind],()=>{let n=0;for(let r of t.decos)r.kind===e.kind&&n++;let r=!1;for(let e=0;e<t.layout.decoSpots.length&&!r;e++)t.decoSpotFree(e)&&(r=!0);let i=t.layout.decoSpots.reduce((e,t)=>Math.min(e,t.minLevel),99);return{value:`<span class="muted">${n} placeret</span>`,price:e.price,action:`Placer`,blocked:r?null:t.islandLevel<i?`Kræver ø-ring ${i}`:`Ingen ledig pynt-plads`}},()=>(this.close(),n.place({kind:`deco`,deco:e.kind}),!0)));this.banner=Q(`div`,`place-banner panel hidden`,e);let f=Q(`div`,`place-title`,this.banner);Q(`span`,`place-label`,f,`Placer`),this.bannerName=Q(`span`,`place-name`,f),this.bannerPrice=Q(`span`,`place-price`,f),this.bannerState=Q(`div`,`place-state`,this.banner),Q(`span`,`hint-label`,Q(`div`,`place-keys touch-only`,this.banner),`Tryk på en markering eller på Placer · ✕ annullerer`);let p=Q(`div`,`place-keys no-touch`,this.banner);Q(`span`,`key wide`,p,`Klik`),Q(`span`,`hint-label`,p,`eller`),Q(`span`,`key`,p,`E`),Q(`span`,`hint-label`,p,`placer`),Q(`span`,`hint-sep`,p),Q(`span`,`key wide`,p,`Esc`),Q(`span`,`hint-label`,p,`annullér`),this.setTab(`robot`),t.on(`purchased`,()=>this.syncNow()),t.on(`buildingsChanged`,()=>this.syncNow()),t.on(`sprinklersChanged`,()=>this.syncNow()),t.on(`stateChanged`,()=>this.syncNow())}buildingRow(e,t,n){let r=this.game;this.buildRows.push(new wh(e,t.name,t.desc,()=>{let e=r.buildingCount(t.type),n=r.buildPrice(t.type),i=!1;for(let e=0;e<r.layout.sites.length&&!i;e++)r.siteFree(e)&&(i=!0);return{value:`<span class="muted">${e}/${t.maxCount} bygget</span> · ${t.effects[0]}`,price:n,action:`Byg`,done:`Bygget`,blocked:n!==null&&!i?`Ingen ledig byggeplads — udvid øen`:null}},()=>r.buildPrice(t.type)!==null&&(this.close(),n.place({kind:`building`,type:t.type}),!0)))}head(e,t,n){let r=Q(`div`,`menu-head`,e);Q(`span`,`menu-title`,r,t),Q(`span`,`key no-touch`,r,n===`upgrade`?`U`:`B`);let i=Q(`button`,`menu-close`,r,`×`);i.type=`button`,i.title=`Luk (Esc)`,i.addEventListener(`click`,()=>this.close())}trackRow(e){let t=yl[e],n=this.game,r=new wh(this.tabBodies.get(t.tab),t.name,t.desc,()=>{let r=n.trackLevels[e],i=xh[e],a=t.values[r],o=n.trackPrice(e),s=o===null?`<b>${i(a)}</b>`:`<b>${i(a)}</b><span class="arrow">→</span><b class="next">${i(t.values[r+1])}</b>`;if(e===`shopLevel`&&o!==null){let e=qu[r+1];s+=`<div class="sub">Priser ×${bh(e.priceMult)} · kunder ×${bh(e.spawnMult)} · ${e.serveSlots} ved disken</div>`}if(e===`island`&&o!==null){let e=n.layout,t=e.bedsAvailable(r+1)-e.bedsAvailable(r),i=e.sites.filter(e=>e.minLevel===r+1).length,a=e.decoSpots.filter(e=>e.minLevel===r+1).length,o=[];t>0&&o.push(`+${t} bed-pladser`),i>0&&o.push(`+${i} byggepladser`),a>0&&o.push(`+${a} pynt-pladser`),s+=`<div class="sub">Ny ring: ${o.join(` · `)||`mere plads`}</div>`}return{value:s,dots:[r+1,t.values.length],price:o,blocked:o===null?null:n.trackBlocked(e)}},()=>n.buyTrack(e));this.tabRows.get(t.tab).push(r)}farmRows(){let e=this.game,t=this.tabBodies.get(`farm`),n=this.tabRows.get(`farm`);n.push(new wh(t,`Nyt bed`,`Endnu et højbed med vanding og lampe`,()=>{let t=e.bedPrice(),n=e.layout.bedsAvailable(e.islandLevel);return{value:`<b>${e.farm.owned}</b><span class="muted"> / ${n} bede på øen</span>`,price:e.bedsMaxed()?null:t??0,done:`Alle bede`,blocked:!e.bedsMaxed()&&t===null?`Udvid øen for flere bed-pladser`:null}},()=>e.buyBed())),Q(`div`,`menu-section`,t,`Frø`);for(let r of gl)r.unlockCost!==0&&n.push(new wh(t,r.name,`${r.growTime} s vækst · ${r.yield} stk pr. høst · ${r.price} mønter/stk`,()=>{let t=e.unlocked.has(r.id);return{value:t?`<span class="good">Låst op — vælg med tast `+(r.index+1)+`</span>`:`<span class="muted">Værdi pr. bed:</span> <b>${bh(Math.round(r.price*r.yield*60/r.growTime))}</b><span class="muted"> mønter/min</span>`,price:t?null:r.unlockCost,action:`Lås op`,done:`Låst op`}},()=>e.unlockCrop(r.id),um[r.id]))}islandInfo(){let e=this.tabBodies.get(`island`);Q(`div`,`menu-note`,e,`Hver ny ring hæver øen ud i skyerne med plads til flere bede, bygninger og pynt.`),Q(`div`,`menu-section`,e,`Landsbyer`),this.villageList=Q(`div`,`menu-list`,e)}syncVillageList(){let e=this.game,t=e.villages(),n=t.filter(t=>e.islandLevel>=t.level),r=n.map(e=>e.id).join(`,`);if(r===this.shownVillages)return;this.shownVillages=r,this.villageList.textContent=``,this.villageRows=[];for(let t of n){let n=zu.find(e=>e.village===t.id&&e.kind===`mayor`);this.villageRows.push(new wh(this.villageList,t.name,`Landsby med markedsbod, beboere og egne varer`,()=>{let r=e.settlementLevel(t.id),i=e.settlementPrice(t.id);if(r===0)return{value:`<span class="muted">Ikke grundlagt</span> · 3 huse, en sælger og en borgmester`,price:i,action:`Grundlæg`,blocked:e.settlementBlocked(t.id)};let a=Bu(t.id,r).length,o=i===null?``:`<div class="sub">Opgrader hos ${n?.name??`borgmesteren`} i ${t.name}</div>`;return{value:`<b>Niveau ${r}</b> · ${Uu[r]} huse · ${a} beboere${o}`,dots:[r,3],price:null,done:r>=3?`Færdig`:`Grundlagt`}},()=>e.settlementLevel(t.id)===0&&e.raiseSettlement(t.id),bm.village))}let i=t.length-n.length;i>0&&Q(`div`,`menu-note`,this.villageList,i===t.length?`Udvid øen for at finde den første landsby. Kortet (M) viser, hvor du har været.`:`Udvid øen for at finde ${i===1?`den sidste landsby`:`${i} landsbyer mere`}.`)}syncUpgradeList(){let e=this.game;e.buildings.length!==this.shownBuildings&&(this.shownBuildings=e.buildings.length,this.upgradeList.textContent=``,this.upgradeRows=[],e.buildings.length===0?Q(`div`,`menu-note`,this.upgradeList,`Ingen bygninger endnu.`):e.buildings.forEach((t,n)=>{let r=Cl[t.type],i=e.buildings.filter(e=>e.type===t.type),a=i.length>1?`${r.name} ${i.indexOf(t)+1}`:r.name;this.upgradeRows.push(new wh(this.upgradeList,a,r.desc,()=>{let t=e.buildings[n],i=e.upgradePrice(n);return{value:i===null?`<b>Lv ${t.level}</b> · ${r.effects[t.level-1]}`:`<b>Lv ${t.level}</b><span class="arrow">→</span><b class="next">Lv ${t.level+1}</b><div class="sub">${r.effects[t.level]}</div>`,dots:[t.level,r.prices.length],price:i,action:`Opgrader`}},()=>e.upgradeBuilding(n)))}))}setTab(e){this.tab=e;for(let[t,n]of this.tabButtons)n.classList.toggle(`active`,t===e);for(let[t,n]of this.tabBodies)n.classList.toggle(`hidden`,t!==e);this.syncNow()}get isOpen(){return this.open!==null}toggle(e){this.open===e?this.close():(this.open===null&&this.onOpen?.(),this.open=e,this.upgrade.classList.toggle(`hidden`,e!==`upgrade`),this.build.classList.toggle(`hidden`,e!==`build`),this.syncNow()),this.barButtons.upgrade.classList.toggle(`active`,this.open===`upgrade`),this.barButtons.build.classList.toggle(`active`,this.open===`build`)}addBarButton(e,t,n){let r=Q(`button`,`menubar-btn`,this.bar);return r.type=`button`,Q(`span`,`key no-touch`,r,e),Q(`span`,`menubar-label`,r,t),r.addEventListener(`click`,n),r}close(){this.open=null,this.upgrade.classList.add(`hidden`),this.build.classList.add(`hidden`),this.barButtons.upgrade.classList.remove(`active`),this.barButtons.build.classList.remove(`active`)}syncNow(){this.syncTimer=0;let e=this.game.coins;if(this.open===`upgrade`){for(let t of this.tabRows.get(this.tab))t.sync(e);if(this.tab===`island`){this.syncVillageList();for(let t of this.villageRows)t.sync(e)}}if(this.open===`build`){this.syncUpgradeList();for(let t of this.buildRows)t.sync(e);for(let t of this.upgradeRows)t.sync(e)}}setPlacement(e,t,n){let r=e===null?``:`${e}|${t}|${n}`;r!==this.bannerKey&&(this.bannerKey=r,this.banner.classList.toggle(`hidden`,e===null),e!==null&&(this.bannerName.textContent=e,this.bannerPrice.innerHTML=`<span class="buy-coin">${fm}</span>${vh(t)}`,this.banner.dataset.state=n,this.bannerState.textContent=n===`ok`?`Vælg en markeret plads`:n===`poor`?`Ikke nok mønter`:`Ingen ledig plads her — gå tættere på en markering`))}update(e){if(this.syncTimer+=e,this.syncTimer>.2&&this.syncNow(),this.syncTimer===0){let e=this.game.affordableUpgrades(),t=this.game.affordableBuilds(),n=`${e}|${t}`;n!==this.badgeKey&&(this.badgeKey=n,this.barUpgradeBadge.textContent=String(e),this.barUpgradeBadge.classList.toggle(`hidden`,e===0),this.barBuildBadge.textContent=String(t),this.barBuildBadge.classList.toggle(`hidden`,t===0))}}},Eh=2e3,Dh=class{node;tag;text;timer=0;constructor(e){this.node=document.createElement(`div`),this.node.className=`toast`,this.node.setAttribute(`role`,`status`),this.node.setAttribute(`aria-live`,`polite`),this.tag=document.createElement(`span`),this.tag.className=`toast-tag`,this.text=document.createElement(`span`),this.text.className=`toast-text`,this.node.append(this.tag,this.text),e.appendChild(this.node)}show(e,t=``,n=Eh){this.tag.textContent=t,this.tag.hidden=t===``,this.text.textContent=e,this.node.classList.remove(`on`),this.node.offsetWidth,this.node.classList.add(`on`),window.clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.node.classList.remove(`on`),n)}},Oh=56,kh=.14,Ah=12,jh=350,Mh=1.2;function Nh(e,t,n,r){let i=document.createElement(e);return i.className=t,r!==void 0&&(i.textContent=r),n.appendChild(i),i}function Ph(e,t){try{e.setPointerCapture(t)}catch{}}var Fh=class{input;base;knob;action;actionLabel;cancel;cluster;menuOpen=!1;touches=new Map;stickId=-1;pinchD=0;pinching=!1;placing=!1;talk=!1;enabled=!1;constructor(e,t,n,r){this.input=n,this.base=Nh(`div`,`stick touch-only`,e),this.knob=Nh(`div`,`stick-knob`,this.base);let i=Nh(`div`,`touch-hint panel touch-only`,e);i.innerHTML=`<b>Træk</b> gå · <b>Hold Så</b> så · <b>Knib</b> zoom · <b>Tryk</b> vælg`;let a=Nh(`div`,`touch-buttons touch-only`,e);this.cluster=a,this.cancel=Nh(`button`,`touch-cancel hidden`,a,`✕`),this.cancel.type=`button`,this.cancel.setAttribute(`aria-label`,`Annullér placering`),this.cancel.addEventListener(`click`,()=>r()),this.action=Nh(`button`,`touch-action`,a),this.action.type=`button`,this.actionLabel=Nh(`span`,`touch-action-label`,this.action,`Så`);let o=()=>{this.input.release(`KeyE`),this.action.classList.remove(`on`)};this.action.addEventListener(`pointerdown`,e=>{e.preventDefault(),Ph(this.action,e.pointerId),this.input.press(`KeyE`),this.action.classList.add(`on`)}),this.action.addEventListener(`pointerup`,o),this.action.addEventListener(`pointercancel`,o),this.action.addEventListener(`lostpointercapture`,o),this.action.addEventListener(`contextmenu`,e=>e.preventDefault()),t.addEventListener(`pointerdown`,e=>this.down(e,t)),t.addEventListener(`pointermove`,e=>this.move(e)),t.addEventListener(`pointerup`,e=>this.up(e)),t.addEventListener(`pointercancel`,e=>this.up(e,!0)),document.addEventListener(`gesturestart`,e=>e.preventDefault()),document.addEventListener(`dblclick`,e=>e.preventDefault()),window.matchMedia(`(pointer: coarse)`).matches&&this.enable()}enable(){this.enabled||(this.enabled=!0,document.body.classList.add(`touch-ui`))}down(e,t){e.pointerType===`touch`&&(e.preventDefault(),this.enable(),Ph(t,e.pointerId),this.touches.set(e.pointerId,{x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t0:performance.now(),moved:!1}),this.touches.size===1?(this.stickId=e.pointerId,this.base.style.transform=`translate(${e.clientX}px, ${e.clientY}px)`,this.knob.style.transform=`translate(0px, 0px)`,this.base.classList.add(`on`)):this.touches.size===2&&(this.endStick(),this.pinching=!0,this.pinchD=this.pinchDistance()))}move(e){let t=this.touches.get(e.pointerId);if(!t)return;if(t.x=e.clientX,t.y=e.clientY,Math.hypot(t.x-t.x0,t.y-t.y0)>Ah&&(t.moved=!0),this.pinching){if(this.touches.size<2)return;let e=this.pinchDistance();this.pinchD>0&&e/this.pinchD>Mh?(this.input.zoomStep(-1),this.pinchD=e):this.pinchD>0&&this.pinchD/e>Mh&&(this.input.zoomStep(1),this.pinchD=e);return}if(e.pointerId!==this.stickId)return;let n=t.x-t.x0,r=t.y-t.y0,i=Math.hypot(n,r);i>Oh&&(n*=Oh/i,r*=Oh/i),this.knob.style.transform=`translate(${n}px, ${r}px)`;let a=Math.min(1,i/Oh),o=a<kh?0:(a-kh)/.86/Math.max(.001,a);this.input.stickX=n/Oh*o,this.input.stickY=-r/Oh*o}up(e,t=!1){let n=this.touches.get(e.pointerId);n&&(this.touches.delete(e.pointerId),e.pointerId===this.stickId&&(!t&&!n.moved&&!this.pinching&&performance.now()-n.t0<jh&&this.input.tap(n.x,n.y),this.endStick()),this.touches.size===0&&(this.pinching=!1))}endStick(){this.stickId=-1,this.input.stickX=0,this.input.stickY=0,this.base.classList.remove(`on`)}pinchDistance(){let[e,t]=[...this.touches.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}setMenuOpen(e){e!==this.menuOpen&&(this.menuOpen=e,this.cluster.classList.toggle(`menu-open`,e),e&&(this.input.release(`KeyE`),this.action.classList.remove(`on`)))}setTalk(e){e!==this.talk&&(this.talk=e,this.placing||(this.actionLabel.textContent=e?`Snak`:`Så`))}setPlacing(e){e!==this.placing&&(this.placing=e,this.actionLabel.textContent=e?`Placer`:this.talk?`Snak`:`Så`,this.action.classList.toggle(`place`,e),this.cancel.classList.toggle(`hidden`,!e))}},Ih=`cloudfarm.tips.v1`,Lh=.25,Rh=1.2,zh=[{id:`sow`,beginner:!0,text:e=>`Stil dig ved et tomt bed og <b>${e?`hold Så`:`hold E`}</b> for at så`,show:e=>e.totalEarned===0,done:e=>e.totalEarned>0||e.farm.beds.some(e=>e.state!==`empty`)},{id:`harvest`,beginner:!0,text:()=>`Når et bed er modent, så gå hen til det: robotten høster selv`,show:e=>e.totalEarned===0&&e.inventory.total===0,done:(e,t)=>e.totalEarned>0||e.inventory.total>0||t.has(`harvested`)},{id:`deliver`,beginner:!0,text:()=>`Bær høsten hen til <b>butikken</b> og aflever den, så kunderne kan købe`,show:e=>e.totalEarned===0&&e.inventory.total>0,done:(e,t)=>e.totalEarned>0||t.has(`delivered`)},{id:`upgrade`,beginner:!0,text:e=>`Du har råd til en opgradering: åbn <b>Opgrader</b>${e?``:` (U)`}`,show:e=>e.affordableUpgrades()>0,done:e=>Object.values(e.trackLevels).some(e=>e>0)},{id:`build`,text:e=>`Du har råd til en bygning: åbn <b>Byg</b>${e?``:` (B)`}`,show:e=>e.buildings.length===0&&e.affordableBuilds()>0,done:e=>e.buildings.length>0},{id:`dock`,text:()=>`Nyt: <b>Drone-dokken</b>. Høste-droner høster de modne bede og flyver varerne til butikken`,show:e=>{let t=e.buildPrice(`dock`);return t!==null&&e.coins>=t},done:e=>e.buildingCount(`dock`)>0},{id:`drones`,text:()=>`Dronerne arbejder nu. Flere, hurtigere og større droner finder du under <b>Opgrader → Automatik</b>`,show:e=>e.buildingCount(`dock`)>0,done:()=>!1,ttl:9},{id:`sprinkler`,text:()=>`Nyt: <b>Sprinklere</b>. Placér dem i sti-krydsene, så bedene omkring vokser hurtigere (Byg → Automatisering)`,show:e=>e.buildingCount(`dock`)>0&&e.sprinklers.length===0&&e.coins>=e.sprinklerPrice(),done:e=>e.sprinklers.length>0}],Bh=class{root;game;touch;persist;node;textNode;seen;current=null;shownFor=0;sinceCheck=Lh;hidden=!1;flags=new Set;constructor(e,t,n,r=!0){if(this.root=e,this.game=t,this.touch=n,this.persist=r,this.seen=new Set(this.load()),t.on(`harvested`,()=>this.flags.add(`harvested`)),t.on(`delivered`,()=>this.flags.add(`delivered`)),t.totalEarned>0)for(let e of zh)e.beginner&&this.seen.add(e.id);this.node=document.createElement(`div`),this.node.className=`tip panel`,this.node.setAttribute(`role`,`status`),this.node.setAttribute(`aria-live`,`polite`);let i=document.createElement(`span`);i.className=`tip-tag`,i.textContent=`TIP`,this.textNode=document.createElement(`span`),this.textNode.className=`tip-text`,this.node.append(i,this.textNode),e.appendChild(this.node)}setHidden(e){e!==this.hidden&&(this.hidden=e,this.render())}update(e){if(this.current&&(this.shownFor+=e),this.sinceCheck+=e,this.sinceCheck<Lh)return;this.sinceCheck=0;let t=this.game;if(this.current){let e=this.current,n=e.ttl!==void 0&&this.shownFor>=e.ttl;if(e.done(t,this.flags)||n)this.markSeen(e.id);else if(this.shownFor<Rh||e.show(t,this.flags))return;this.current=null}for(let e of zh)if(!this.seen.has(e.id)){if(e.done(t,this.flags))this.markSeen(e.id);else if(e.show(t,this.flags)){this.current=e,this.shownFor=0;break}}this.render()}render(){let e=this.current;e&&(this.textNode.innerHTML=e.text(this.touch()),this.place()),this.node.classList.toggle(`on`,e!==null&&!this.hidden)}place(){let e=this.root.querySelector(`.inv`)?.getBoundingClientRect(),t=Math.min(this.node.offsetWidth||340,window.innerWidth-24)/2,n=e&&e.width>0?e.left+e.width/2:window.innerWidth/2,r=Math.min(Math.max(n,t+12),window.innerWidth-t-12),i=e&&e.height>0?e.bottom+10:18;this.node.style.left=`${Math.round(r)}px`,this.node.style.top=`${Math.round(i)}px`}markSeen(e){if(this.seen.add(e),this.persist)try{localStorage.setItem(Ih,JSON.stringify([...this.seen]))}catch{}}load(){if(!this.persist)return[];try{let e=localStorage.getItem(Ih),t=e?JSON.parse(e):[];return Array.isArray(t)?t.filter(e=>typeof e==`string`):[]}catch{return[]}}},Vh=el,Hh=.68,Uh=.4,Wh=.045,Gh=[0,2*Math.PI/3,4*Math.PI/3],Kh=.46;function qh(){let e=new J(new U(1701));e.add(G(.42,.47,.12,6),`joint`,{color:V.joint,top:V.jointLight,ao:.75},q(0,.06,0)),e.add(G(.36,.41,.05,6),`paint`,Y(Vh,{chip:void 0,jitter:.02}),q(0,.145,0));for(let t=0;t<6;t++){let n=t*Math.PI/3;e.add(W(.11,.17,.11,.025),`paint`,X(Vh),q(Math.sin(n)*.42,.085,Math.cos(n)*.42,0,n,0));let r=n+Math.PI/6;e.add(W(.012,.08,.012,0),`joint`,V.jointDark,q(Math.sin(r)*.392,.065,Math.cos(r)*.392,0,r,0))}let t=[];for(let e=0;e<6;e++){let n=e*Math.PI/3+Math.PI/6;t.push([Math.sin(n)*.31,.172,Math.cos(n)*.31])}Bd(e,t,`y`,.014),e.add(G(.25,.27,.26,12),`paint`,Y(Vh,{ao:.8}),q(0,.3,0)),e.add(G(.268,.268,.06,12),`paint`,X(Vh),q(0,.35,0)),e.add(K(.25,1),`paint`,Y(Vh,{top:V.creamEdge,chip:void 0}),q(0,.43,0,0,0,0,1,.5,1)),e.add(Ed(.25,.018,4,16),`joint`,V.jointDark,q(0,.43,0,Math.PI/2,0,0)),e.add(G(.04,.05,.16,8),`steel`,V.steel,q(0,.6,0));let n=Math.PI/4,r=Math.sin(n)*.27,i=Math.cos(n)*.27;e.add(W(.075,.18,.02,.006),`joint`,V.jointDark,q(r,.3,i,0,n,0));for(let t=0;t<3;t++)e.add(W(.04,.03,.012,.004),`glow`,t===2?V.glowAmber:V.glowGreen,q(r+Math.sin(n)*.012,.245+t*.055,i+Math.cos(n)*.012,0,n,0));let a=-Math.PI*.75,o=Math.sin(a)*.52,s=Math.cos(a)*.52;return e.add(G(.028,.028,.3,6),`steel`,V.steelDark,q(o,.12,s)),e.add(G(.026,.026,.26,6),`steel`,V.steelDark,q(o*.75,.26,s*.75,0,a-Math.PI/2,Math.PI/2)),e.add(Ed(.05,.012,4,10),`paint`,X(Vh,{chip:void 0}),q(o,.2,s,0,a,0)),e.build()}function Jh(){let e=new J(new U(1702));e.add(G(.075,.085,.09,10),`steel`,V.steel,q(0,0,0)),e.add(G(.045,.075,.05,10),`paint`,X(Vh,{chip:void 0}),q(0,.07,0));for(let t of Gh){let n=Math.cos(t),r=Math.sin(t);e.add(W(.3,.035,.045,.01),`steel`,V.steelDark,q(n*.19,.012,r*.19,0,-t,.08));let i=q(0,0,0,0,-t,0).multiply(q(0,0,0,0,0,-Math.PI/2+.45));e.add(G(.03,.036,.08,8),`joint`,V.joint,q(n*.34,.03,r*.34).multiply(i)),e.add(G(.02,.03,.035,8),`paint`,X(Vh,{chip:void 0}),q(n*Uh,Wh,r*Uh).multiply(i)),e.add(K(.02,0),`glow`,0xffffff,q(n*.33,.07,r*.33))}return e.build()}function Yh(){let e=new R;e.add(qh());let t=new R;return t.position.y=Hh,t.add(Jh()),e.add(t),{root:e,height:.85,update(e,n){t.rotation.y=-n*1.6,t.rotation.z=Math.sin(n*2.3)*.04}}}var Xh=class{meshes=[];capacity;constructor(e,t,n=!0){this.capacity=t;for(let r of e.children){let e=r,i=new ti(e.geometry,e.material,t);i.count=0,i.castShadow=n&&e.castShadow,i.receiveShadow=e.receiveShadow,this.meshes.push(i)}}set(e,t){let n=Math.min(e.length,this.capacity);for(let r of this.meshes){for(let i=0;i<n;i++)r.setMatrixAt(i,e[i]),t&&r.setColorAt(i,t[i]);r.count=n,r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.computeBoundingSphere()}}setMatrixAt(e,t){for(let n of this.meshes)n.setMatrixAt(e,t),n.instanceMatrix.needsUpdate=!0}get maxCount(){return this.capacity}setDynamic(){for(let e of this.meshes)e.frustumCulled=!1;return this}writeMatrix(e,t){for(let n of this.meshes)n.setMatrixAt(e,t)}writeColor(e,t){for(let n of this.meshes)n.setColorAt(e,t)}commit(e){let t=Math.min(e,this.capacity);for(let e of this.meshes)e.count=t,e.visible=t>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}refreshBounds(){for(let e of this.meshes)e.computeBoundingSphere()}addTo(e){for(let t of this.meshes)e.add(t)}dispose(){for(let e of this.meshes)e.removeFromParent(),e.dispose()}},Zh=96,Qh=2,$h=1.4,eg=new L,tg=new L,ng=new I,rg=new yt,ig=new I,ag=new I(0,1,0),og=new L().makeScale(0,0,0);function sg(e){let t=[],n=[];for(let r of e.root.children){let e=r.children[0];e&&e.isMesh?t.push(r):e&&n.push(r)}return{parts:t,joints:n}}function cg(e,t){e.count=t;let n=e.instanceMatrix;n.clearUpdateRanges(),n.addUpdateRange(0,Math.max(1,t)*16),n.needsUpdate=!0}var lg=class{fader;root=new R;batches=new Map;items=[];constructor(e){this.fader=e;for(let e of jl){let t=Kp(e.kind),{parts:n,joints:r}=sg(t),i={kind:e.kind,rig:t,parts:n.map(e=>new Xh(e,Zh)),joints:r.map(e=>({pivot:e,prop:new Xh(e.children[0],Zh)})),items:[],pool:[],dirty:!1};for(let e of i.parts)e.addTo(this.root);for(let e of i.joints){e.prop.addTo(this.root);for(let t of e.prop.meshes)t.instanceMatrix.setUsage(qe)}this.hideEmpty(i),this.batches.set(e.kind,i)}}add(e,t,n,r,i,a){let o=this.batches.get(e),s=new R;s.position.set(t,0,n),s.rotation.y=r,this.root.add(s);let c={batch:o,x:t,z:n,ry:r,phase:i,scale:a,standIn:null,slot:s,occ:null};return o.rig.height>Qh&&(c.occ=this.fader.add(s,t,n,.5,o.rig.height),c.occ.onFade=e=>this.swap(c,e)),o.items.push(c),o.dirty=!0,this.items.push(c),c}clear(){for(let e of this.items)e.occ&&this.fader.remove(e.occ),this.root.remove(e.slot);this.items.length=0;for(let e of this.batches.values())e.items.length=0,e.dirty=!0}swap(e,t){let n=e.batch;if(t&&!e.standIn){let t=n.pool.pop()??Kp(n.kind);e.slot.add(t.root),e.standIn=t}else!t&&e.standIn&&(e.slot.remove(e.standIn.root),n.pool.push(e.standIn),e.standIn=null);n.dirty=!0}hideEmpty(e){let t=e.items.length;for(let n of e.parts)for(let e of n.meshes)e.visible=t>0;for(let n of e.joints)for(let e of n.prop.meshes)e.visible=t>0}update(e){for(let t of this.batches.values()){let n=t.items.length,r=t.joints.length>0;if(!t.dirty&&(!r||n===0))continue;let i=t.dirty;for(let a=0;a<n;a++){let n=t.items[a];if(ng.set(n.x,0,n.z),rg.setFromAxisAngle(ag,n.ry),ig.setScalar(n.scale),eg.compose(ng,rg,ig),n.standIn&&(n.slot.scale.setScalar(n.scale),n.standIn.update(0,e+n.phase)),i)for(let e of t.parts)e.writeMatrix(a,n.standIn?og:eg);if(r){t.rig.update(0,e+n.phase);for(let e of t.joints)e.pivot.updateMatrix(),n.standIn||!e.pivot.visible?e.prop.writeMatrix(a,og):e.prop.writeMatrix(a,tg.multiplyMatrices(eg,e.pivot.matrix))}}if(i)for(let e of t.parts)for(let t of e.meshes)cg(t,n),t.computeBoundingSphere();for(let e of t.joints)for(let t of e.prop.meshes)cg(t,n),i&&(t.computeBoundingSphere(),t.boundingSphere&&(t.boundingSphere.radius+=$h));i&&this.hideEmpty(t),t.dirty=!1}}touch(e){e.batch.dirty=!0}get meshCount(){let e=0;for(let t of this.batches.values())e+=t.parts.reduce((e,t)=>e+t.meshes.length,0)+t.joints.reduce((e,t)=>e+t.prop.meshes.length,0);return e}},ug=new L,dg=new z,fg=1.85,pg=.45,mg=4.2,hg=2,gg=3,_g=.55,vg=160,yg=3,bg=new z(0xff9a4a).multiplyScalar(.9),xg=new z(0x9dff7a).multiplyScalar(1.1),Sg=new z(0x9dff7a).multiplyScalar(tl*.8),Cg=new z(0xff5a4a).multiplyScalar(tl*.6);function wg(e){let t=e-1;return 1+2.9*t*t*t+1.9*t*t}var Tg=class{game;world;fader;root=new R;shown=[];decos=[];decoField;boxBase;boxPool=[];circlePool=[];sprinklerPool=[];shownSprinklers=0;markers;markerSite=new Int16Array(vg);placing=null;candidate=-1;valid=!1;ghost=null;ghostMat=new jr({color:0x9dff7a,transparent:!0,opacity:.45,depthWrite:!1});ghostX=0;ghostZ=0;pulses=[];onBuilt=null;onSteam=null;steamInterval=.45;constructor(e,t,n){this.game=e,this.world=t,this.fader=n,this.boxBase=t.boxes.length,this.decoField=new lg(n),this.root.add(this.decoField.root);let r=new vi(2.05,2.35,4,1,Math.PI/4);r.rotateX(-Math.PI/2),this.markers=new ti(r,new jr({color:0xffffff,transparent:!0,opacity:.85,depthWrite:!1}),vg),this.markers.instanceMatrix.setUsage(qe),this.markers.count=0,this.markers.frustumCulled=!1,this.markers.renderOrder=1,this.root.add(this.markers);for(let e=0;e<yg;e++){let e=new jr({color:0xffffff,transparent:!0,opacity:0,depthWrite:!1,blending:2}),t=new Ur(new vi(.92,1,64),e);t.rotation.x=-Math.PI/2,t.visible=!1,this.root.add(t),this.pulses.push({mesh:t,mat:e,t:-1,dur:1,r0:1,r1:2})}e.on(`buildingsChanged`,()=>this.sync()),e.on(`sprinklersChanged`,()=>this.sync()),this.sync(!0)}sync(e=!1){let t=this.game;t.buildings.forEach((n,r)=>{let i=`${n.type}:${n.level}`,a=this.shown[r];if(a&&a.key===i)return;let o=t.layout.sites[n.site],s=Lp(n.type,n.level);s.root.position.set(o.x,0,o.z),this.root.add(s.root),a&&(a.occ&&this.fader.remove(a.occ),this.root.remove(a.model.root),qp(a.model.root));let c=this.fader.add(s.root,o.x,o.z,o.half-.1,s.height);this.shown[r]={key:i,model:s,pop:+!!e,from:a?.82:.05,occ:c,steam:0},e||(this.pulse(o.x,o.z,1.6,3.6,.7,0xffb066),this.onBuilt?.(o.x,o.z,a?1.4:1.9))}),t.decos.length<this.decos.length&&(this.decoField.clear(),this.decos.length=0);for(let n=this.decos.length;n<t.decos.length;n++){let r=t.decos[n],i=t.layout.decoSpots[r.spot],a=r.spot*7%4*(Math.PI/2)+Math.PI/4,o=+!!e,s=this.decoField.add(r.kind,i.x,i.z,a,r.spot*2.399%17,o?1:.05);this.decos.push({item:s,pop:o,from:.05}),e||(this.pulse(i.x,i.z,.6,1.8,.5,0xffb066),this.onBuilt?.(i.x,i.z,.5))}let n=this.world.boxes;n.length=this.boxBase,t.buildings.forEach((e,r)=>{let i=t.layout.sites[e.site],a=this.boxPool[r]??(this.boxPool[r]={x:0,z:0,hw:0,hd:0});a.x=i.x,a.z=i.z,a.hw=fg,a.hd=fg,n.push(a)});let r=this.world.statics;r.length=0,t.decos.forEach((e,n)=>{let i=t.layout.decoSpots[e.spot],a=this.circlePool[n]??(this.circlePool[n]={x:0,z:0,r:0});a.x=i.x,a.z=i.z,a.r=pg,r.push(a)}),t.sprinklers.forEach((n,i)=>{let a=t.layout.sprinklerSpots[n],o=this.sprinklerPool[i]??(this.sprinklerPool[i]={x:0,z:0,r:0});o.x=a.x,o.z=a.z,o.r=Kh,r.push(o),!e&&i>=this.shownSprinklers&&this.pulse(a.x,a.z,.5,2.4,.6,7332863)}),this.shownSprinklers=t.sprinklers.length,this.world.collidersChanged()}pulse(e,t,n,r,i,a){let o=this.pulses.find(e=>e.t<0);o||=this.pulses.reduce((e,t)=>e.t>t.t?e:t),o.t=0,o.dur=i,o.r0=n,o.r1=r,o.mat.color.setHex(a).multiplyScalar(tl*.7),o.mesh.position.set(e,.06,t),o.mesh.visible=!0}begin(e){this.end(),this.placing=e;let t=e.kind===`building`?Lp(e.type,1):e.kind===`deco`?Kp(e.deco):Yh();t.root.traverse(e=>{let t=e;t.isMesh&&(t.material=this.ghostMat,t.castShadow=!1,t.receiveShadow=!1,t.renderOrder=3)}),this.ghost=t,this.root.add(t.root),this.candidate=-1,this.valid=!1}end(){this.ghost&&=(this.root.remove(this.ghost.root),qp(this.ghost.root),null),this.placing=null,this.candidate=-1,this.valid=!1}get price(){let e=this.placing;return e?e.kind===`sprinkler`?this.game.sprinklerPrice():e.kind===`building`?this.game.buildPrice(e.type)??0:Ml[e.deco].price:0}get label(){let e=this.placing;return e?e.kind===`sprinkler`?`Sprinkler`:e.kind===`building`?Cl[e.type].name:Ml[e.deco].name:``}updatePlacement(e,t){let n=this.placing;if(!n)return;let r=this.game,i=n.kind===`building`?r.layout.sites:n.kind===`deco`?r.layout.decoSpots:r.layout.sprinklerSpots,a=n.kind===`building`?mg:n.kind===`deco`?hg:gg,o=-1,s=a*a;for(let r=0;r<i.length;r++){if(!this.spotFree(n,r))continue;let a=i[r],c=a.x-e,l=a.z-t,u=c*c+l*l;u<s&&(s=u,o=r)}this.candidate=o;let c=r.coins>=this.price;if(this.valid=o>=0&&c,o>=0){let e=i[o];this.ghostX=e.x,this.ghostZ=e.z}else this.ghostX=e,this.ghostZ=t}spotFree(e,t){let n=this.game;return e.kind===`building`?n.siteFree(t):e.kind===`deco`?n.decoSpotFree(t):n.sprinklerSpotFree(t)}confirm(){let e=this.placing;if(!e||!this.valid)return!1;let t=this.game,n=e.kind===`building`?t.placeBuilding(e.type,this.candidate):e.kind===`deco`?t.placeDeco(e.deco,this.candidate):t.placeSprinkler(this.candidate);return n&&this.end(),n}syncMarkers(e){let t=this.game,n=this.placing,r=0;if(n&&n.kind!==`building`){let i=n.kind===`deco`?t.layout.decoSpots:t.layout.sprinklerSpots,a=n.kind===`deco`?.4:.3;for(let t=0;t<i.length&&r<vg;t++){if(!this.spotFree(n,t))continue;let o=i[t],s=t===this.candidate,c=a*(s?1.1+Math.sin(e*8)*.04:1);ug.makeScale(c,1,c).setPosition(o.x,.05,o.z),this.markers.setMatrixAt(r,ug),this.markers.setColorAt(r,s?this.valid?Sg:Cg:xg),this.markerSite[r++]=t}}else for(let i=0;i<t.layout.sites.length;i++){if(!t.siteFree(i))continue;let a=t.layout.sites[i],o=n!==null&&i===this.candidate,s=o?1+Math.sin(e*8)*.03:1;ug.makeScale(s,1,s).setPosition(a.x,.05,a.z),this.markers.setMatrixAt(r,ug),n?this.markers.setColorAt(r,o?this.valid?Sg:Cg:xg):this.markers.setColorAt(r,dg.copy(bg).multiplyScalar(.75+.25*Math.sin(e*2+i))),this.markerSite[r++]=i}this.markers.count=r,this.markers.instanceMatrix.needsUpdate=!0,this.markers.instanceColor&&(this.markers.instanceColor.needsUpdate=!0)}update(e,t){for(let n of this.shown){if(!n)continue;n.model.update(e,t);let r=n.model.vents;if(r&&this.onSteam&&n.pop>=1&&(n.steam-=e,n.steam<=0)){n.steam+=this.steamInterval;let e=n.model.root.position;for(let[t,n,i]of r)this.onSteam(e.x+t,n,e.z+i)}if(n.pop<1){n.pop=Math.min(1,n.pop+e/_g);let t=n.from+(1-n.from)*wg(n.pop);n.model.root.scale.set(t,t,t)}}for(let t of this.decos)t.pop<1&&(t.pop=Math.min(1,t.pop+e/_g),t.item.scale=t.from+(1-t.from)*wg(t.pop),this.decoField.touch(t.item));if(this.decoField.update(t),this.ghost){let n=this.ghost.root;n.position.x+=(this.ghostX-n.position.x)*Math.min(1,e*18),n.position.z+=(this.ghostZ-n.position.z)*Math.min(1,e*18),n.position.y=.05+Math.sin(t*4)*.04,this.ghostMat.color.setHex(this.valid?0x9dff7a:0xff5a4a),this.ghostMat.opacity=.38+Math.sin(t*5)*.08,this.ghost.update(e,t)}this.syncMarkers(t);for(let t of this.pulses){if(t.t<0)continue;t.t+=e;let n=t.t/t.dur;if(n>=1){t.t=-1,t.mesh.visible=!1;continue}let r=t.r0+(t.r1-t.r0)*(1-(1-n)*(1-n));t.mesh.scale.set(r,r,1),t.mat.opacity=1-n}}};function Eg(e,t=40){let n=[],r=[],i=[],a=e.length;for(let i=0;i<a;i++){let[a,o]=e[i];for(let e=0;e<t;e++){let i=e/t*Math.PI*2;n.push(Math.cos(i)*a,0,Math.sin(i)*a),r.push(o)}}for(let e=0;e<a-1;e++)for(let n=0;n<t;n++){let r=e*t+n,a=e*t+(n+1)%t,o=(e+1)*t+n,s=(e+1)*t+(n+1)%t;i.push(r,a,o,a,s,o)}let o=new yr;return o.setAttribute(`position`,new ir(new Float32Array(n),3)),o.setAttribute(`alpha`,new ir(new Float32Array(r),1)),o.setIndex(i),o.computeBoundingSphere(),o}function Dg(e,t,n=1,r=64){return Eg([[e,0],[t,1],[n,0]],r)}function Og(e=20){return Eg([[.001,1],[.55,.75],[1,0]],e)}function kg(e,t){let n=new jr({color:e,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float alpha;
varying float vSoft;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
	vSoft = alpha;
#ifdef USE_INSTANCING_COLOR
	vSoft *= instanceColor.r;
#endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vSoft;`).replace(`#include <color_fragment>`,`diffuseColor.a *= vSoft;`)},n.customProgramCacheKey=()=>`soft`,n}function Ag(e,t,n){let r=[-e/2,-e/2+n,e/2-n,e/2],i=[-t/2,-t/2+n,t/2-n,t/2],a=[],o=[];for(let e=0;e<4;e++)for(let t=0;t<4;t++)a.push(r[e],0,i[t]),o.push(e===0||e===3||t===0||t===3?0:1);let s=[],c=(e,t)=>e*4+t;for(let e=0;e<3;e++)for(let t=0;t<3;t++)s.push(c(e,t),c(e,t+1),c(e+1,t),c(e+1,t),c(e,t+1),c(e+1,t+1));let l=new yr;return l.setAttribute(`position`,new ir(new Float32Array(a),3)),l.setAttribute(`alpha`,new ir(new Float32Array(o),1)),l.setIndex(s),l.computeBoundingSphere(),l}function jg(e,t,n,r,i,a){e.add(G(i*1.25,i*1.3,.05,14),`joint`,V.jointDark,q(t,n,r,Od,0,0)),e.add(Ed(i*1.05,i*.14,5,16),`steel`,V.steel,q(t,n,r+.03)),e.add(G(i*.95,i*.95,.02,14),`glass`,V.glass,q(t,n,r+.028,Od,0,0)),e.add(G(i*.4,i*.4,.01,12),`glow`,a,q(t,n,r+.042,Od,0,0))}function Mg(e,t){e.add(G(.42,.36,.2,14),`paint`,Y(t,{chip:void 0}),q(0,0,0)),e.add(G(.3,.4,.1,14),`paint`,X(t),q(0,.15,0)),e.add(K(.22,1),`glass`,V.glass,q(0,.22,0,0,0,0,1,.7,1)),e.add(Ed(.215,.03,5,18),`steel`,V.steel,q(0,.215,0,Math.PI/2,0,0)),e.add(W(.2,.03,.04,.01),`glow`,t.glow,q(0,.285,.19,-.45,0,0)),e.add(G(.405,.405,.025,14),`joint`,V.jointDark,q(0,.1,0));let n=[];for(let e=0;e<6;e++){let t=e/6*Math.PI*2+.26;n.push([Math.cos(t)*.33,.205,Math.sin(t)*.33])}Bd(e,n,`y`,.018),e.add(G(.2,.26,.12,12),`joint`,V.joint,q(0,-.16,0)),jg(e,0,0,.37,.09,t.glow);for(let t=0;t<3;t++){let n=t/3*Math.PI*2+.5;e.add(W(.36,.04,.06,.01),`steel`,V.steelDark,q(Math.cos(n)*.5,.02,Math.sin(n)*.5,0,-n,0))}e.add(K(.04,0),`glow`,t.glowSecondary,q(0,.38,0))}function Ng(){let e=new R,t=new J(new U(402));t.add(Ed(.62,.045,5,24),`joint`,V.joint,q(0,0,0,Math.PI/2,0,0));for(let e=0;e<4;e++)t.add(W(.18,.015,.07,.005),`steel`,V.steel,q(Math.cos(e*1.571)*.62,0,Math.sin(e*1.571)*.62,.5,-e*1.571,0));return e.add(t.build()),e}function Pg(e,t){let n=new J(new U(5));return n.add(G(e,e*.15,t,8),`glow`,0xffb347,q(0,-t/2,0)),n.add(G(e*.55,0,t*.7,8),`glow`,0xfff1c2,q(0,-t*.35,0)),n.build(!1)}var Fg=el,Ig=.78,Lg=-.27,Rg=.13,zg=[Math.PI/2,Math.PI/2+2*Math.PI/3,Math.PI/2+4*Math.PI/3],Bg=.62,Vg=.06,Hg=-.32,Ug=[[-.085,-.265,-.48],[0,-.265,-.48],[.085,-.265,-.48],[-.085,-.265,-.56],[0,-.265,-.56],[.085,-.265,-.56]],Wg=.02;function Gg(){let e=new J(new U(451));Mg(e,Fg),e.add(G(.14,.12,.06,10),`steel`,V.steel,q(0,-.25,0)),e.add(G(.07,.09,.06,8),`joint`,V.jointDark,q(0,-.3,0));for(let t of zg)e.add(G(.012,.012,.1,4),`joint`,V.jointLight,q(Math.cos(t)*.1,-.215,Math.sin(t)*.1,Math.sin(t)*.6,0,-Math.cos(t)*.6));let t=-.52;e.add(W(.3,.025,.18,.008),`joint`,V.joint,q(0,-.31,t));for(let t of[-.43000000000000005,-.61]){for(let n of[-.14,-.07,0,.07,.14])e.add(G(.007,.007,.13,4),`steel`,V.steel,q(n,-.24,t));e.add(W(.3,.022,.022,.006),`paint`,X(Fg,{chip:void 0}),q(0,-.17,t))}for(let n of[-.14,.14])e.add(G(.007,.007,.13,4),`steel`,V.steel,q(n,-.24,t)),e.add(W(.022,.022,.2,.006),`paint`,X(Fg,{chip:void 0}),q(n,-.17,t)),e.add(W(.03,.1,.03,.008),`steel`,V.steelDark,q(n*.7,-.13,-.41));return e.add(W(.22,.11,.012,.004),`paint`,Y(Fg,{chip:void 0,jitter:.01}),q(0,-.24,-.618)),Bd(e,[[-.095,-.2,-.625],[.095,-.2,-.625]],`z`,.008),e.build()}function Kg(){return Ng().children[0]}function qg(){let e=new J(new U(452));return e.add(G(.028,.028,.07,8),`joint`,V.joint,q(0,0,0,0,0,Dd)),e.add(W(.045,.12,.036,.01),`paint`,X(Fg),q(0,-.07,.008)),e.add(G(.011,.011,.09,6),`steel`,V.steel,q(0,-.065,-.026)),e.add(G(.02,.02,.05,6),`joint`,V.jointLight,q(0,-.135,0,0,0,Dd)),e.add(W(.036,.085,.03,.008),`steel`,V.steelDark,q(0,-.175,-.012,.42,0,0)),e.build(!1)}function Jg(){let e=new J(new U(453));for(let t=0;t<8;t++){let n=t/8*Math.PI*2+Math.PI/8;e.add(W(.05,.03,.02,.006),`glow`,0xffffff,q(Math.cos(n)*.388,-.045,Math.sin(n)*.388,0,-n+Math.PI/2,0))}return e.build(!1)}function Yg(){return Pg(.07,.32)}function Xg(){let e=new J(new U(454));return e.add(W(.07,.06,.07,.012),`paint`,{color:0xffffff,bevel:0xf4efe6,bottom:0xb9b2a6,jitter:.04}),e.build(!1)}function Zg(){let e=new J(new U(455));return e.add(W(1,1,1,0),`paint`,{color:0xffffff,jitter:0}),e.build(!1)}function Qg(){let e=new J(new U(456));return e.add(Ed(.47,.028,4,28),`glow`,0xffffff,q(0,0,0,Math.PI/2,0,0)),e.build(!1)}var $g={0:`abcdef`,1:`bc`,2:`abged`,3:`abgcd`,4:`fgbc`,5:`afgcd`,6:`afgedc`,7:`abc`,8:`abcdefg`,9:`abcdfg`};function e_(e){let t=[],n=.07,r=n*.55,i=n*.17,a=q(0,-.24,-.625,0,Math.PI,0);for(let o=0;o<e.length;o++){let s=(o-(e.length-1)/2)*.06230000000000001;for(let c of $g[e[o]]??``){let e=`fbec`.includes(c),o=c===`f`||c===`e`?s-r/2+i/2:c===`b`||c===`c`?s+r/2-i/2:s,l=c===`a`?n/2-i/2:c===`d`?-.029050000000000003:c===`g`?0:c===`f`||c===`b`?n/4:-.0175;t.push(a.clone().multiply(q(o,l,0,0,0,0,e?i:r,e?n/2:i,.008)))}}return t}var t_=12,n_=14,r_=.32,i_=new z(7332863),a_=new z(0xffb347),o_=new z(0x9dff7a),s_=new z(0x9dff7a),c_=new z(V.jointDark),l_=new z(1,1,1),u_=new I(0,1,0),d_=new L,f_=new L,p_=new yt,m_=new yt,h_=new yt,g_=new Qt,__=new I,v_=new I,y_=new I,b_=new I,x_=new z;function S_(e){if(e<=0)return 0;if(e>=.3)return 1;let t=e/.3;return Math.sin(t*Math.PI*.5)+Math.sin(t*Math.PI)*.3}var C_=class{game;farmView;particles;root=new R;body=new Xh(Gg(),6,!1).setDynamic();ring=new Xh(Kg(),6,!1).setDynamic();led=new Xh(Jg(),6,!1).setDynamic();flame=new Xh(Yg(),6,!1).setDynamic();fingers=new Xh(qg(),18,!1).setDynamic();crates=new Xh(Xg(),6*t_,!1).setDynamic();segments=new Xh(Zg(),6*n_,!1).setDynamic();charge=new Xh(Qg(),6,!1).setDynamic();shadows;looks=[];constructor(e,t,n){this.game=e,this.farmView=t,this.particles=n;for(let e of[this.body,this.ring,this.led,this.flame,this.fingers,this.crates,this.segments,this.charge])e.addTo(this.root);for(let e=0;e<6;e++)this.led.writeColor(e,i_),this.charge.writeColor(e,s_);for(let e=0;e<6*t_;e++)this.crates.writeColor(e,l_);for(let e=0;e<6*n_;e++)this.segments.writeColor(e,c_);this.shadows=new ti(Og(16),kg(1907248,.5),6),this.shadows.instanceMatrix.setUsage(qe),this.shadows.instanceColor=new qr(new Float32Array(18),3),this.shadows.frustumCulled=!1,this.shadows.count=0,this.shadows.renderOrder=1,this.root.add(this.shadows);for(let e=0;e<6;e++)this.looks.push({pvx:0,pvz:0,ax:0,az:0,open:.2,spin:e*1.3,body:new L,segs:e_(String(e+1).padStart(2,`0`)),crateAge:new Float32Array(t_).fill(1),crateFilled:new Uint8Array(t_)})}basket(e){return y_.set(0,-.24,-.52).applyMatrix4(this.looks[e].body)}onHarvested(e,t,n,r){let i=this.game.farm.beds[t].slot,a=this.basket(e),o=a.x,s=a.y,c=a.z,l=Math.min(r,4);for(let e=0;e<l;e++)this.farmView.fly(n,i.x+(e%2?.28:-.28),qd+.2,i.z+(e%3-1)*.28,o,s,c,e*.06,.45,.42);this.particles.harvest(i.x,qd+.1,i.z,_l[n].color)}onDelivered(e,t){let n=this.game.drones.list[e],r=this.basket(e);this.farmView.fly(t,r.x,r.y,r.z,n.dropX,n.dropY-.7,n.dropZ,0,.25,.42),this.particles.sparksAt(r.x,r.y-.1,r.z,2,_l[t].color)}groundAt(e,t,n,r){if(Math.abs(e-n)<.55&&Math.abs(t-r)<.55)return $l+.01;let i=this.game.farm;for(let n=0;n<i.owned;n++){let r=i.beds[n].slot;if(Math.abs(e-r.x)<.92&&Math.abs(t-r.z)<.92)return qd+.01}return .02}update(e,t){let n=this.game,r=n.drones,i=0,a=0,o=0,s=0,c=0,l=this.shadows.instanceMatrix.array,u=this.shadows.instanceColor.array;for(let d of r.list){if(!d.active)continue;let r=this.looks[d.index];if(e>0){let t=1-Math.exp(-8*e);r.ax+=((d.vx-r.pvx)/e-r.ax)*t,r.az+=((d.vz-r.pvz)/e-r.az)*t}r.pvx=d.vx,r.pvz=d.vz;let f=d.vx*.045+r.ax*.03,p=d.vz*.045+r.az*.03,m=Math.hypot(f,p);m_.setFromAxisAngle(u_,d.yaw),m>1e-4?(h_.setFromAxisAngle(b_.set(p/m,0,-f/m),Math.min(m,r_)),p_.multiplyQuaternions(h_,m_)):p_.copy(m_);let h=d.state===`grab`||d.state===`drop`?.3:1,g=Math.sin(t*2.6+d.index*1.7)*.035*h;r.body.compose(__.set(d.x,d.y+g,d.z),p_,v_.setScalar(Ig)),this.body.writeMatrix(i,r.body);let _=Math.hypot(d.vx,d.vz);r.spin+=e*(d.charging?5:9+_*1.5+Math.abs(d.vy)*2.5),d_.makeRotationY(r.spin).setPosition(0,Wg,0),this.ring.writeMatrix(i,f_.multiplyMatrices(r.body,d_)),this.led.writeMatrix(i,r.body),d.charging?x_.copy(o_).multiplyScalar(.55+.45*Math.sin(t*4+d.index)):d.cargo.total>0?x_.copy(a_):d.state===`home`||d.state===`parked`?x_.copy(o_):x_.copy(i_),d.state===`grab`&&x_.multiplyScalar(1+d.grip*.6),this.led.writeColor(i,x_);let v=ml(.55+d.vy*.22+_*.04,.3,1.15)*(d.charging?.5:1);d_.makeScale(1,v*(.9+Math.sin(t*47+d.index*3)*.1),1).setPosition(0,Hg,0),this.flame.writeMatrix(i,f_.multiplyMatrices(r.body,d_));let y=.2;if(d.state===`grab`)y=Bg+(Vg-Bg)*d.grip;else if(d.state===`toBed`&&d.bed>=0){let e=n.farm.beds[d.bed].slot;Math.hypot(e.x-d.x,e.z-d.z)<1.8&&(y=Bg)}r.open+=(y-r.open)*Math.min(1,e*10);for(let e of zg)p_.setFromEuler(g_.set(-r.open,Math.PI/2-e,0,`YXZ`)),d_.compose(__.set(Math.cos(e)*Rg,Lg,Math.sin(e)*Rg),p_,v_.setScalar(1)),this.fingers.writeMatrix(a++,f_.multiplyMatrices(r.body,d_));let b=d.cargo.slots;for(let t=0;t<t_;t++){let n=t<b.length?b[t]:null,i=n!==null&&n.count>0&&n.crop!==null;if(i&&!r.crateFilled[t]&&(r.crateAge[t]=-.35),r.crateFilled[t]=+!!i,r.crateAge[t]+=e,!i||!n?.crop)continue;let a=S_(r.crateAge[t]);if(a<=0)continue;let[s,c,l]=Ug[t%6];d_.makeScale(a,a,a).setPosition(s,c+(t>=6?.062:0),l),this.crates.writeMatrix(o,f_.multiplyMatrices(r.body,d_)),this.crates.writeColor(o++,x_.setHex(_l[n.crop].color))}for(let e of r.segs)this.segments.writeMatrix(s++,f_.multiplyMatrices(r.body,e));let x=this.groundAt(d.x,d.z,d.padX,d.padZ),S=Math.max(0,d.y-x),C=.5+S*.07;if(d_.makeScale(C,1,C).setPosition(d.x,x,d.z),d_.toArray(l,i*16),u[i*3]=ml(.95-S*.2,.25,.9),d.charging){let e=.94+Math.sin(t*4+d.index)*.05;d_.makeScale(e,1,e).setPosition(d.padX,$l+.02,d.padZ),this.charge.writeMatrix(c,d_),this.charge.writeColor(c++,x_.copy(s_).multiplyScalar(.5+.35*Math.sin(t*4+d.index)))}i++}this.body.commit(i),this.ring.commit(i),this.led.commit(i),this.flame.commit(i),this.fingers.commit(a),this.crates.commit(o),this.segments.commit(s),this.charge.commit(c),this.shadows.count=i,this.shadows.visible=i>0,i>0&&(this.shadows.instanceMatrix.needsUpdate=!0,this.shadows.instanceColor.needsUpdate=!0)}},w_=96,T_=40,E_=.5,D_=new L,O_=new yt,k_=new Qt,A_=new I,j_=new I,M_=new z,N_=new z(3752026),P_=new z(0xffb347).multiplyScalar(.55),F_=new z(0x9dff7a),I_=new z(0xff9a4a),L_=new z(0x9dff7a),R_=new z(0xff4d3d),z_=new z(0xd8d4ff).multiplyScalar(.45);function B_(e,t){if(e>=t)return 1;let n=e/t;return Math.sin(n*Math.PI*.5)+Math.sin(n*Math.PI)*.25}var V_=class{game;root=new R;beds=new Xh(Qd(),w_);lamps=new Xh(ef(),w_,!1);plots=new Xh($d(),w_,!1);sprouts=new Xh(tf(),864,!1).setDynamic();crops;cropCounts=new Int32Array(gl.length);highlight;highlightMat;ownedShown=-1;availShown=-1;sinceChange=new Float32Array(w_).fill(10);lastState=new Uint8Array(w_);flyers=[];flyArrived=0;constructor(e){this.game=e,this.crops=df().map((e,t)=>new Xh(e,w_*pf[t].length+T_).setDynamic()),this.beds.addTo(this.root),this.lamps.addTo(this.root),this.plots.addTo(this.root),this.sprouts.addTo(this.root);for(let e of this.crops)e.addTo(this.root);for(let e=0;e<T_;e++)this.flyers.push({active:!1,crop:0,t:0,x:0,y:0,z:0,spin:0,toRack:!1,tx:0,ty:0,tz:0,dur:E_,arc:1,scale:.7});let t=new J(new U(90)),n=2.04,r=.06;for(let e of[-1,1])t.add(W(n,.035,r,.01),`glow`,0xffffff,q(0,.02,n/2*e)),t.add(W(r,.035,n,.01),`glow`,0xffffff,q(n/2*e,.02,0));let i=t.build(!1);this.highlightMat=new jr({vertexColors:!0}),this.highlight=i.children[0],this.highlight.material=this.highlightMat,this.highlight.visible=!1,this.root.add(this.highlight)}takeArrivals(){let e=this.flyArrived;return this.flyArrived=0,e}onHarvested(e,t,n){let r=this.game.farm.beds[e].slot,i=_l[t].index,a=Math.min(n,6);for(let e=0;e<a;e++){let t=this.launch(i,r.x+(e%2?.3:-.3),qd+.2,r.z+(e%3-1)*.3,0,0,0,e*.07,1.1,.7);t&&(t.toRack=!0)}}fly(e,t,n,r,i,a,o,s=0,c=.8,l=.55){this.launch(_l[e].index,t,n,r,i,a,o,s,c,l)}launch(e,t,n,r,i,a,o,s,c,l){let u=this.flyers.find(e=>!e.active);return u?(u.active=!0,u.crop=e,u.t=-s,u.x=t,u.y=n,u.z=r,u.tx=i,u.ty=a,u.tz=o,u.toRack=!1,u.dur=E_,u.arc=c,u.scale=l,u.spin=Math.random()*6,u):null}syncBeds(){let e=Math.min(this.game.farm.owned,w_),t=Math.min(this.game.layout.bedsAvailable(this.game.islandLevel),w_);if(e===this.ownedShown&&t===this.availShown)return;this.ownedShown=e,this.availShown=t;let n=[],r=[],i=[];for(let t=0;t<e;t++){let e=this.game.farm.beds[t].slot;n.push(new L().makeTranslation(e.x,0,e.z)),r.push(new L().makeTranslation(e.x+.86,.38,e.z+.86))}for(let n=e;n<t;n++){let e=this.game.farm.beds[n].slot;i.push(new L().makeTranslation(e.x,0,e.z))}this.beds.set(n),this.lamps.set(r),this.plots.set(i)}update(e,t,n,r,i){this.syncBeds();let a=this.game,o=a.farm,s=Math.min(o.owned,w_);this.cropCounts.fill(0);let c=0;for(let n=0;n<s;n++){let r=o.beds[n],i=r.state===`empty`?0:r.state===`growing`?1:2;if(i===this.lastState[n]?this.sinceChange[n]+=e:(this.lastState[n]=i,this.sinceChange[n]=0),i===2?M_.copy(F_).multiplyScalar(.75+.25*Math.sin(t*5+n)):M_.copy(i===1?P_:N_),this.lamps.writeColor(n,M_),i===0||!r.crop)continue;let a=_l[r.crop].index,s=pf[a],l=i===2?1:r.progress,u=this.sinceChange[n],d=i===1?B_(u,.35):1,f=i===2?1+Math.max(0,1-u/.4)*Math.sin(Math.min(1,u/.4)*Math.PI)*.3:1,p=i===2?1+Math.sin(t*3+n*1.3)*.025:1,m=.25+.75*hl(.18,1,l),h=this.crops[a];for(let e=0;e<s.length;e++){let i=s[e][0],o=s[e][1],u=r.slot.x+i,g=r.slot.z+o,_=n*7.13+e*2.71,v=_*2.399%H,y=.9+_*.618%1*.2,b=Math.sin(t*1.7+u*.8+g*.6)*.06,x=Math.cos(t*1.3+u*.5-g*.7)*.05;if(l<.3){let e=(.5+l/.3*.9)*d*y;D_.compose(A_.set(u,qd,g),O_.setFromEuler(k_.set(b,v,x)),j_.setScalar(e)),this.sprouts.writeMatrix(c++,D_)}if(l>=.18){let e=m*y*f*p*ml((l-.18)/.08,0,1);D_.compose(A_.set(u,qd,g),O_.setFromEuler(k_.set(b,v,x)),j_.setScalar(e)),h.writeMatrix(this.cropCounts[a]++,D_)}}}this.lamps.commit(s);for(let t of this.flyers){if(!t.active||(t.t+=e,t.t<0))continue;let a=t.t/t.dur;if(a>=1){t.active=!1,t.toRack&&this.flyArrived++;continue}let o=t.toRack?n:t.tx,s=t.toRack?r:t.ty,c=t.toRack?i:t.tz,l=a*a*(3-2*a),u=t.x+(o-t.x)*l,d=t.z+(c-t.z)*l,f=t.y+(s-t.y)*l+Math.sin(a*Math.PI)*t.arc,p=t.scale*(1-.45*a);D_.compose(A_.set(u,f,d),O_.setFromEuler(k_.set(t.spin+a*6,a*4,0)),j_.setScalar(p)),this.crops[t.crop].writeMatrix(this.cropCounts[t.crop]++,D_)}for(let e=0;e<this.crops.length;e++)this.crops[e].commit(this.cropCounts[e]);this.sprouts.commit(c);let l=a.targetBed;if(l<0)this.highlight.visible=!1;else{let e=o.beds[l];this.highlight.visible=!0,this.highlight.position.set(e.slot.x,0,e.slot.z);let n=1+Math.sin(t*6)*.012;this.highlight.scale.set(n,1,n);let r=a.blockedByFull?R_:e.state===`ready`?L_:e.state===`empty`?I_:z_;this.highlightMat.color.copy(r).multiplyScalar(tl*.6)}}},H_=el,U_={cottage:{w:2.2,d:2,top:1.75,sign:[.55,1.42,1.011],roofs:[`gable`,`saw`,`dome`]},twostory:{w:2.3,d:2.1,top:2.95,sign:[-.55,1.62,1.061],roofs:[`gable`,`saw`]},silo:{w:2.1,d:2.1,top:2.25,sign:[0,1.78,1.07],roofs:[`dome`]},hall:{w:2.9,d:2.5,top:2.6,sign:[0,2.12,1.261],roofs:[`gable`,`dome`]}},W_={gable:.95,dome:.85,saw:.62},G_={gable:.5,dome:.8,saw:.74};function K_(e,t,n){e.add(W(t,.16,n,.05),`joint`,{color:V.joint,top:V.jointLight,ao:.7},q(0,.08,0));for(let r of[-1,1])for(let i of[-1,1])e.add(W(.26,.22,.26,.04),`paint`,X(H_),q(r*(t/2-.13),.11,i*(n/2-.13)))}function q_(e,t,n,r,i,a=0){let o=q(t,n,r,0,a,0);e.add(G(i*1.22,i*1.22,.05,14),`paint`,X(H_,{chip:void 0}),o.clone().multiply(q(0,0,.005,Od,0,0))),e.add(Ed(i*1.02,i*.12,5,16),`steel`,V.steel,o.clone().multiply(q(0,0,.035))),e.add(G(i*.92,i*.92,.02,14),`glow`,V.glowAmber,o.clone().multiply(q(0,0,.03,Od,0,0))),e.add(W(i*1.8,.025,.02,0),`joint`,V.joint,o.clone().multiply(q(0,0,.045)))}function J_(e,t,n,r=1.05,i=0){let a=q(t,0,n,0,i,0);e.add(W(.66,r+.08,.06,.02),`joint`,{color:V.joint,top:V.jointLight},a.clone().multiply(q(0,.2+(r+.08)/2,.01))),e.add(W(.54,r,.05,.02),`paint`,X(H_,{chip:{chance:.2,color:V.chip}}),a.clone().multiply(q(0,.2+r/2,.03))),e.add(W(.4,.03,.02,0),`joint`,V.jointDark,a.clone().multiply(q(0,.2+r*.62,.06))),e.add(K(.03,0),`steel`,V.steel,a.clone().multiply(q(.18,.2+r*.48,.065))),e.add(W(.56,.04,.03,0),`glow`,V.glowCyan,a.clone().multiply(q(0,.2+r+.09,.05))),e.add(W(.8,.08,.28,.02),`joint`,V.jointLight,a.clone().multiply(q(0,.2,.16)))}function Y_(e,t,n,r){e.add(W(.34,.24,.03,.01),`joint`,V.jointDark,q(t,n,r)),Bd(e,[[t-.14,n+.09,r+.016],[t+.14,n+.09,r+.016]],`z`,.01)}function X_(e,t,n,r,i,a,o=0){let s=q(n,r,i,0,o,0);e.add(W(a,.14,.2,.02),`paint`,X(H_),s.clone().multiply(q(0,0,.1))),e.add(W(a-.06,.04,.16,0),`ground`,{color:V.dirtDark},s.clone().multiply(q(0,.07,.1)));let c=Math.round(a/.12);for(let n=0;n<c;n++){let r=-a/2+.07+n/Math.max(1,c-1)*(a-.14);e.add(K(.06,0),`ground`,{color:V.grass,top:V.grassLight},s.clone().multiply(q(r,.12,.1)));let i=[V.petalYellow,V.petalWhite,V.petalLavender,0xff8a6a][Math.floor(t.next()*4)];e.add(K(.035,0),`ground`,{color:i},s.clone().multiply(q(r+t.range(-.02,.02),.18,.12)))}}function Z_(e,t,n,r,i,a=0){let o=q(0,0,0,0,a,0);for(let a of[-.5,.5])e.add(W(.025,r-.12,.012,0),`joint`,V.jointLight,o.clone().multiply(q(a*t*.66,n+r/2,i)));let s=[];for(let e=0;e<5;e++)s.push([-t/2+.12+e/4*(t-.24),n+r-.1,i]);for(let t of s){let n=o.clone().multiply(q(t[0],t[1],t[2])).elements;Bd(e,[[n[12],n[13],n[14]]],a===0?`z`:`x`,.014)}}function Q_(){let e=U_.cottage,t=new U(2101),n=new J(t);K_(n,e.w+.3,e.d+.3);let r=e.top-.16;return n.add(W(e.w,r,e.d,.06),`paint`,Y(H_),q(0,.16+r/2,0)),n.add(W(e.w+.03,.12,e.d+.03,.02),`paint`,X(H_),q(0,e.top-.1,0)),Z_(n,e.w,.16,r-.2,e.d/2+.005),Z_(n,e.d,.16,r-.2,e.w/2+.005,Math.PI/2),J_(n,-.45,e.d/2),q_(n,.55,.95,e.d/2,.22),q_(n,e.w/2,.95,0,.22,Math.PI/2),X_(n,t,.55,.62,e.d/2,.62),Y_(n,e.sign[0],e.sign[1],e.sign[2]-.006),n.build()}function $_(){let e=U_.twostory,t=new U(2102),n=new J(t);K_(n,e.w+.3,e.d+.3);let r=e.top-.16;n.add(W(e.w,r,e.d,.06),`paint`,Y(H_),q(0,.16+r/2,0));for(let t of[1.45,e.top-.1])n.add(W(e.w+.03,.12,e.d+.03,.02),`paint`,X(H_),q(0,t,0));Z_(n,e.w,.16,1.2,e.d/2+.005),Z_(n,e.w,1.52,e.top-1.7,e.d/2+.005),Z_(n,e.d,.16,r-.2,e.w/2+.005,Math.PI/2),J_(n,.5,e.d/2),q_(n,-.5,.92,e.d/2,.2),q_(n,-.45,2.2,e.d/2,.24),q_(n,.5,2.2,e.d/2,.24),q_(n,e.w/2,2.2,0,.24,Math.PI/2),q_(n,e.w/2,.92,-.3,.2,Math.PI/2),X_(n,t,-.45,1.83,e.d/2,.66),Y_(n,e.sign[0],e.sign[1],e.sign[2]-.006);for(let t=0;t<4;t++)n.add(G(.015,.015,.24,5),`steel`,V.steel,q(.26+t*.16,1.66,e.d/2+.2));return n.add(W(.66,.03,.03,0),`steel`,V.steel,q(.5,1.79,e.d/2+.2)),n.add(W(.72,.05,.26,.01),`joint`,V.joint,q(.5,1.52,e.d/2+.11)),n.build()}function e1(){let e=U_.silo,t=e.w/2,n=new U(2103),r=new J(n);r.add(G(t+.18,t+.22,.16,16),`joint`,{color:V.joint,top:V.jointLight,ao:.7},q(0,.08,0));let i=e.top-.16;r.add(G(t,t,i,18),`paint`,Y(H_,{jitter:.04}),q(0,.16+i/2,0));for(let n of[.4,1.4,e.top-.1])r.add(G(t+.03,t+.03,.12,18),`paint`,X(H_),q(0,n,0));for(let e=0;e<6;e++){let n=e/6*H+.26;r.add(W(.025,i-.3,.025,0),`joint`,V.jointLight,q(Math.sin(n)*(t+.005),.16+i/2,Math.cos(n)*(t+.005),0,n,0))}J_(r,0,t-.04);for(let e of[Math.PI/2,Math.PI/4])q_(r,Math.sin(e)*t,1,Math.cos(e)*t,.2,e);return q_(r,Math.sin(Math.PI/3)*t,1.85,Math.cos(Math.PI/3)*t,.18,Math.PI/3),X_(r,n,Math.sin(Math.PI/4)*(t+.02),.66,Math.cos(Math.PI/4)*(t+.02),.5,Math.PI/4),Y_(r,e.sign[0],e.sign[1],e.sign[2]-.02),r.build()}function t1(){let e=U_.hall,t=new U(2104),n=new J(t);K_(n,e.w+.3,e.d+.3);let r=e.top-.16;n.add(W(e.w,r,e.d,.06),`paint`,Y(H_),q(0,.16+r/2,0)),n.add(W(e.w+.03,.14,e.d+.03,.02),`paint`,X(H_),q(0,e.top-.1,0)),Z_(n,e.w,.16,r-.2,e.d/2+.005),Z_(n,e.d,.16,r-.2,e.w/2+.005,Math.PI/2),n.add(W(1.5,.1,.5,.02),`joint`,V.jointLight,q(0,.12,e.d/2+.25)),n.add(W(1.2,.1,.3,.02),`joint`,V.jointLight,q(0,.22,e.d/2+.15)),J_(n,0,e.d/2,1.3);for(let t of[-1,1])n.add(G(.08,.1,1.6,10),`paint`,Y(H_,{chip:void 0}),q(t*.62,.95,e.d/2+.42)),n.add(G(.12,.12,.08,10),`paint`,X(H_),q(t*.62,1.78,e.d/2+.42)),n.add(G(.12,.12,.08,10),`joint`,V.joint,q(t*.62,.2,e.d/2+.42));n.add(W(1.6,.1,.62,.03),`paint`,X(H_),q(0,1.86,e.d/2+.3)),n.add(W(1.5,.03,.03,0),`glow`,V.glowAmber,q(0,1.8,e.d/2+.62));for(let t of[-1.05,1.05])q_(n,t,1.2,e.d/2,.24);q_(n,e.w/2,1.2,-.55,.24,Math.PI/2),q_(n,e.w/2,1.2,.55,.24,Math.PI/2);for(let r of[-1.05,1.05])X_(n,t,r,.82,e.d/2,.6);return n.add(G(.3,.3,.05,18),`joint`,V.jointDark,q(0,2.45,e.d/2+.02,Od,0,0)),n.add(Ed(.3,.035,5,20),`steel`,V.steel,q(0,2.45,e.d/2+.05)),n.add(W(.035,.2,.02,0),`glow`,V.glowAmber,q(0,2.53,e.d/2+.06)),n.add(W(.15,.035,.02,0),`glow`,V.glowAmber,q(.07,2.45,e.d/2+.06)),Y_(n,e.sign[0]+0,+e.sign[1],e.sign[2]-.006),n.build()}function n1(e){return e===`cottage`?Q_():e===`twostory`?$_():e===`silo`?e1():t1()}var r1={color:0xf3eee6,top:0xfffbf4,bottom:0xb9b2a6,bevel:0xffffff,jitter:.03,ao:.85},i1={color:V.joint,top:V.jointLight,jitter:.02};function a1(){let e=new J(new U(2201));e.add(W(1,.707,.707,0),`paint`,Y(H_,{chip:void 0}),q(0,0,0,Math.PI/4,0,0));let t=Math.SQRT1_2+.12;for(let n of[-1,1]){e.add(W(1.12,.06,t,.02),`paint`,r1,q(0,.27,n*.25,-n*(Math.PI/4),0,0));for(let r of[-.42,0,.42])e.add(W(.06,.05,t,.01),`joint`,i1,q(r,.305,n*.25,-n*(Math.PI/4),0,0))}return e.add(G(.05,.05,1.16,8),`joint`,i1,q(0,.52,0,0,0,Dd)),e.build()}function o1(){let e=new J(new U(2202));e.add(K(.5,2),`paint`,r1,q(0,0,0,0,0,0,1,1.6,1)),e.add(Ed(.5,.045,5,24),`joint`,i1,q(0,.02,0,Math.PI/2,0,0));for(let t=0;t<4;t++){let n=t/4*H+Math.PI/4;e.add(W(.04,.05,.55,.01),`joint`,i1,q(Math.sin(n)*.3,.55,Math.cos(n)*.3,-.95,n,0))}return e.add(G(.05,.07,.12,8),`joint`,V.joint,q(0,.82,0)),e.add(K(.05,1),`glow`,V.glowAmber,q(0,.9,0)),e.build()}function s1(){let e=new J(new U(2203));e.add(W(1.08,.12,1.08,.02),`joint`,i1,q(0,.06,0));for(let t=0;t<3;t++){let n=-.33+t*.33;e.add(W(1.04,.05,.42,.01),`paint`,r1,q(0,.42,n-.02,.95,0,0)),e.add(W(1,.62,.04,0),`glass`,V.glass,q(0,.42,n+.14)),e.add(W(1.04,.05,.06,0),`joint`,i1,q(0,.74,n+.14))}return e.build()}function c1(e){return e===`gable`?a1():e===`dome`?o1():s1()}var l1=.78;function u1(){let e=new J(new U(2301));return e.add(W(.3,.7,.3,.03),`paint`,Y(H_),q(0,.35,0)),e.add(W(.36,.1,.36,.02),`paint`,X(H_),q(0,.68,0)),e.add(G(.1,.1,.1,8),`joint`,V.jointDark,q(0,.76,0)),e.build()}function d1(){let e=new J(new U(2302));e.add(W(.14,.06,.14,.02),`joint`,V.joint,q(0,.03,0)),e.add(G(.015,.02,.9,5),`steel`,V.steel,q(0,.5,0));for(let[t,n]of[[.55,.36],[.75,.24]])e.add(G(.01,.01,n,4),`steel`,V.steelDark,q(0,t,0,0,0,Dd));return e.add(K(.04,1),`glow`,V.glowRed,q(0,.97,0)),e.build()}function f1(){let e=new J(new U(2303));e.add(G(.03,.04,.3,6),`steel`,V.steelDark,q(0,.15,0)),e.add(W(.62,.04,.42,.01),`joint`,V.joint,q(0,.32,0,-.5,0,0)),e.add(W(.56,.02,.36,0),`glass`,1915750,q(0,.345,.01,-.5,0,0));for(let t of[-.14,.14])e.add(W(.015,.025,.36,0),`steel`,V.steel,q(t,.35,.01,-.5,0,0));return e.build()}function p1(){let e=new J(new U(2304));e.add(G(.04,.05,.3,6),`steel`,V.steelDark,q(0,.15,0));let t=q(0,.38,0,-.7,Math.PI/4,0);return e.add(G(.3,.12,.08,16),`paint`,Y(H_,{chip:void 0}),t.clone().multiply(q(0,.02,0))),e.add(G(.012,.012,.32,4),`steel`,V.steel,t.clone().multiply(q(0,.2,0))),e.add(K(.035,0),`glow`,V.glowCyan,t.clone().multiply(q(0,.37,0))),e.build()}function m1(e){return e===`chimney`?u1():e===`antenna`?d1():e===`solar`?f1():p1()}function h1(e,t,n,r,i){let a=Math.hypot(r-t,i-n),o=Math.max(2,Math.round(a/.6)+1),s=Math.atan2(r-t,i-n);for(let a=0;a<o;a++){let s=a/(o-1),c=t+(r-t)*s,l=n+(i-n)*s;e.add(W(.07,.52,.07,.015),`paint`,Y(H_,{chip:void 0}),q(c,.26,l)),e.add(W(.08,.05,.08,.01),`paint`,X(H_,{chip:void 0}),q(c,.54,l))}for(let o of[.2,.42])e.add(W(.035,.035,a,0),`steel`,V.steelDark,q((t+r)/2,o,(n+i)/2,0,s,0))}function g1(e,t,n){e.add(G(.025,.035,.62,6),`steel`,V.steelDark,q(t,.31,n)),e.add(W(.3,.24,.38,.05),`paint`,Y(H_),q(t,.74,n)),e.add(W(.2,.025,.02,0),`joint`,V.jointDark,q(t,.8,n+.195)),e.add(K(.035,0),`glow`,V.glowCyan,q(t-.08,.68,n+.19)),e.add(K(.035,0),`glow`,V.glowCyan,q(t+.08,.68,n+.19)),e.add(G(.01,.01,.28,4),`steel`,V.steel,q(t+.16,.92,n-.05)),e.add(W(.02,.1,.14,0),`paint`,X(H_,{chip:void 0}),q(t+.16,1.02,n+.02))}function _1(e,t,n,r,i){for(let[a,o,s,c]of[[0,0,0,.38],[.42,0,.04,.34],[.2,.38,.02,.32]]){let l=t.range(-.25,.25),u=n+a*i;e.add(W(c,c,c,.03),`paint`,{color:0xb98a5a,top:0xcfa274,bottom:8215098,bevel:0xd8b086,jitter:.05},q(u,o+c/2,r+s,0,l,0)),e.add(W(c+.01,.05,c+.01,0),`joint`,V.joint,q(u,o+c*.7,r+s,0,l,0))}}var v1=[-1.55,1.6],y1=[1.3,1.6];function b1(e){let t=new U(e===`left`?2401:2402),n=new J(t),r=1.82,i=e===`left`?-1:1;return h1(n,-1.82,-1.82,r,-1.82),h1(n,i*r,-1.82,i*r,.6),g1(n,i*v1[0],v1[1]),_1(n,t,i*1.52,y1[1]-.05,-i),n.build()}function x1(e){return b1(e)}function S1(){let e=new J(new U(2501));e.add(W(1,.015,.015,0),`steel`,V.steelDark,q(0,0,0));let t=[V.orange,V.cream,6271917,V.petalYellow,0xc94a3c];for(let n=0;n<7;n++){let r=-.5+(n+.5)/7;e.add(W(.07,.07,.01,0),`paint`,{color:t[n%t.length],jitter:.04},q(r,-.05,0,0,0,Math.PI/4,1,1.6,1))}return e.build(!1)}var C1=[1.62,.1],w1=.55,T1=[1,1.05];function E1(){let e=new U(2601),t=new J(e);t.add(W(2.4,.86,.7,.04),`paint`,Y(H_),q(0,.43,.1)),t.add(W(2.48,.08,.8,.02),`joint`,{color:V.joint,top:V.jointLight},q(0,.9,.1)),t.add(W(2.42,.12,.02,0),`paint`,X(H_),q(0,.7,.46)),Bd(t,[[-1.1,.78,.46],[1.1,.78,.46],[-1.1,.2,.46],[1.1,.2,.46]],`z`,.014);let n=[0xf08a2c,9426522,0xe8453a,0xf5cf3f];for(let r=0;r<4;r++){let i=-.85+r*.57;t.add(W(.44,.16,.36,.02),`paint`,{color:0xb98a5a,top:0xcfa274,bottom:8215098,jitter:.05},q(i,1.02,.12,0,e.range(-.1,.1),0));for(let a=0;a<5;a++)t.add(K(.065,0),`ground`,{color:n[r],jitter:.06},q(i+e.range(-.13,.13),1.13,.12+e.range(-.1,.1)))}let r=Math.tan(.22);for(let e of[-1.18,1.18])for(let n of[-.85,.42]){let i=2.28-(n+.18)*r;t.add(G(.04,.05,i,6),`steel`,V.steelDark,q(e,i/2,n))}for(let e=0;e<8;e++){let n=-1.3+(e+.5)*.325,r=e%2?Y(H_,{chip:void 0}):X(H_,{chip:void 0});t.add(W(.325,.05,1.6,.005),`paint`,r,q(n,2.28,-.18,-.22,0,0)),t.add(W(.305,.18,.03,.005),`paint`,r,q(n,2.03,.62))}return t.add(W(.5,.32,.04,.01),`joint`,V.jointDark,q(.9,1.5,.43)),t.add(G(.08,.08,.02,12),`glow`,V.glowAmber,q(.9,1.5,.46,Od,0,0)),t.add(W(.9,.04,.02,0),`glow`,V.glowAmber,q(-.4,2.13,.63)),t.build()}var D1=[-.02,0],O1=[1.35,0];function k1(){let e=new U(2602),t=new J(e);t.add(W(.12,2.1,1.8,.03),`paint`,Y(H_),q(-.72,1.05,0));for(let e of[-1,1])t.add(W(.56,2.1,.1,.03),`paint`,Y(H_),q(-.42,1.05,e*.86)),t.add(W(.88,1.02,.1,.03),`paint`,Y(H_),q(.3,.51,e*.86));t.add(W(.5,.9,1.6,.03),`paint`,X(H_),q(.5,.45,0)),t.add(W(.6,.07,1.7,.02),`joint`,{color:V.joint,top:V.jointLight},q(.5,.93,0)),t.add(W(.8,.1,2,.03),`paint`,X(H_),q(-.5,2.18,0,0,0,.12)),t.add(W(.04,.04,1.9,0),`glow`,V.glowAmber,q(-.1,2.18,0)),t.add(W(.03,.8,1.3,.01),`joint`,V.jointDark,q(-.65,1.55,0));for(let e=0;e<3;e++){let n=-.42+e*.42;t.add(W(.03,.42,.05,.01),`steel`,V.steel,q(-.62,1.6,n,.3*(e-1),0,0)),t.add(Ed(.08,.025,4,8),`steel`,V.steel,q(-.62,1.84,n,0,Math.PI/2,0))}t.add(Ed(.13,.04,4,10),`paint`,X(H_,{chip:void 0}),q(-.62,1.3,0,0,Math.PI/2,0));for(let n=0;n<3;n++)t.add(W(.22,.12,.3,.02),`joint`,V.jointLight,q(.5,1.03,-.5+n*.5,0,e.range(-.2,.2),0));return Bd(t,[[.76,.75,-.7],[.76,.75,.7],[.76,.15,-.7],[.76,.15,.7]],`x`,.014),t.build()}function A1(){let e=new J(new U(2701));return e.add(W(.92,.06,.92,.025),`ground`,{color:0xb3a998,top:0xc4bba9,bevel:0xd2c9b8,jitter:.03},q(0,0,0)),e.build(!1)}function j1(){let e=new J(new U(2702));return e.add(W(1,1,1,0),`glow`,V.glowAmber),e.build(!1)}var M1={slim:{leg:.5,hipX:.11,torsoW:.4,torsoH:.52,torsoD:.32,round:!1,shoulderX:.25},round:{leg:.4,hipX:.13,torsoW:.56,torsoH:.5,torsoD:.56,round:!0,shoulderX:.31},stout:{leg:.36,hipX:.17,torsoW:.62,torsoH:.46,torsoD:.42,round:!1,shoulderX:.35}};function N1(e,t,n){let r=new J(new U(n)),i=t*.45;r.add(G(.06,.06,.12,8),`joint`,V.joint,q(0,0,0,0,0,Dd)),r.add(W(.13,i,.15,.03),`paint`,Y(e,{top:e.accent}),q(0,-i/2,0)),r.add(G(.055,.055,.15,8),`joint`,V.joint,q(0,-i,0,0,0,Dd)),r.add(G(.03,.03,t*.42,6),`steel`,V.steel,q(0,-i-t*.21,0)),r.add(G(.045,.05,t*.12,8),`joint`,V.jointLight,q(0,-t*.86,0)),r.add(W(.15,.06,.24,.02),`rubber`,V.rubber,q(0,-t+.03,.03)),r.add(W(.14,.045,.08,.015),`paint`,X(e),q(0,-t+.07,.11));let a=new R;return a.add(r.build()),a}function P1(e,t,n){let r=new J(new U(n));r.add(G(.05,.05,.08,8),`joint`,V.joint,q(t*.03,0,0,0,0,Dd)),r.add(W(.09,.2,.1,.025),`paint`,Y(e),q(t*.07,-.1,0)),r.add(W(.1,.05,.11,.015),`paint`,X(e),q(t*.07,-.01,0)),r.add(G(.035,.035,.1,8),`joint`,V.joint,q(t*.07,-.21,0,0,0,Dd)),r.add(G(.022,.022,.14,6),`steel`,V.steel,q(t*.07,-.29,0));for(let e of[-1,1])r.add(W(.02,.07,.035,.006),`steel`,V.steelDark,q(t*.07+e*.022,-.39,0));let i=new R;return i.add(r.build()),i}function F1(e,t,n,r){n===`cap`?(e.add(G(.17,.19,.1,14),`paint`,X(t),q(0,r+.05,0)),e.add(W(.26,.025,.16,.01),`paint`,X(t,{chip:void 0}),q(0,r+.01,.2)),e.add(K(.03,0),`joint`,V.joint,q(0,r+.11,0))):n===`top`?(e.add(G(.25,.25,.025,16),`joint`,V.jointDark,q(0,r+.012,0)),e.add(G(.14,.15,.3,14),`joint`,{color:V.jointDark,top:V.joint},q(0,r+.17,0)),e.add(G(.152,.152,.06,14),`paint`,X(t,{chip:void 0}),q(0,r+.06,0))):n===`hard`?(e.add(K(.2,1),`paint`,X(t),q(0,r-.02,0,0,0,0,1,.75,1)),e.add(G(.24,.24,.025,16),`paint`,X(t,{chip:void 0}),q(0,r-.01,.02)),e.add(W(.05,.03,.2,.01),`paint`,Y(t,{chip:void 0}),q(0,r+.12,0))):n===`beret`&&(e.add(K(.2,1),`paint`,X(t,{chip:void 0}),q(.03,r+.03,0,0,0,-.25,1,.32,1)),e.add(G(.015,.02,.05,6),`joint`,V.joint,q(.03,r+.1,0)))}function I1(e,t){let n=e.colors,r=new R,i=new J(new U(t)),a=new R,o=new J(new U(t+1));i.add(G(.07,.09,.08,10),`joint`,V.joint,q(0,.04,0));let s,c=e.head;if(c===`lens`){i.add(W(.34,.28,.3,.06),`paint`,Y(n),q(0,.22,0)),i.add(W(.35,.06,.31,.015),`paint`,X(n,{chip:void 0}),q(0,.12,0)),i.add(G(.11,.12,.05,16),`joint`,V.jointDark,q(0,.23,.15,Od,0,0)),i.add(Ed(.1,.014,5,16),`steel`,V.steel,q(0,.23,.175)),i.add(G(.09,.09,.02,14),`glass`,V.glass,q(0,.23,.17,Od,0,0)),o.add(G(.04,.04,.008,12),`glow`,n.glow,q(0,0,0,Od,0,0)),o.add(K(.012,0),`glow`,V.glowWhite,q(-.014,.014,.005)),a.position.set(0,.23,.185);for(let e of[-1,1])i.add(G(.05,.05,.04,10),`joint`,V.jointLight,q(e*.18,.22,0,0,0,Dd));s=.36}else if(c===`dome`){i.add(G(.2,.22,.1,16),`paint`,X(n),q(0,.12,0)),i.add(G(.18,.2,.06,16),`paint`,Y(n,{chip:void 0}),q(0,.19,0)),i.add(K(.18,2),`glass`,V.glass,q(0,.22,0,0,0,0,1,.95,1));for(let e of[-1,1])o.add(K(.035,1),`glow`,n.glow,q(e*.06,0,0,0,0,0,1,1.3,.6));a.position.set(0,.28,.15),i.add(W(.08,.012,.01,0),`glow`,n.glowSecondary,q(0,.22,.17)),s=.38}else{i.add(W(.42,.3,.28,.05),`paint`,Y(n),q(0,.22,0)),i.add(W(.34,.22,.02,.01),`glass`,1056810,q(0,.22,.142)),i.add(W(.38,.26,.02,.01),`joint`,V.jointDark,q(0,.22,.135));for(let e of[-1,1])o.add(W(.05,.07,.008,0),`glow`,n.glow,q(e*.07,0,0));a.position.set(0,.25,.155),i.add(W(.1,.014,.008,0),`glow`,n.glow,q(0,.17,.155)),Bd(i,[[-.19,.34,.14],[.19,.34,.14],[-.19,.1,.14],[.19,.1,.14]],`z`,.01),s=.37}if(F1(i,n,e.hat,s),e.antenna){let t=e.hat===`none`?0:.12,r=e.hat===`none`?s:s-.04;i.add(G(.008,.012,.22,5),`steel`,V.steel,q(t,r+.11,-.04)),i.add(K(.03,1),`glow`,n.glowSecondary,q(t,r+.24,-.04))}return r.add(i.build()),a.add(o.build(!1)),r.add(a),{head:r,eyes:a,height:s+.15}}function L1(e,t,n){let r=e.colors,i=new J(new U(n)),a=t.torsoH/2;t.round?(i.add(G(t.torsoW/2,t.torsoW/2-.03,t.torsoH,16),`paint`,Y(r,{jitter:.04}),q(0,a,0)),i.add(G(t.torsoW/2+.02,t.torsoW/2+.02,.08,16),`paint`,X(r),q(0,t.torsoH-.06,0)),i.add(G(t.torsoW/2-.02,t.torsoW/2-.06,.08,16),`joint`,V.joint,q(0,.02,0))):(i.add(W(t.torsoW,t.torsoH,t.torsoD,.06),`paint`,Y(r),q(0,a,0)),i.add(W(t.torsoW+.02,.07,t.torsoD+.02,.02),`paint`,X(r),q(0,t.torsoH-.07,0)),i.add(W(t.torsoW-.08,.06,t.torsoD-.06,.02),`joint`,V.joint,q(0,0,0)));let o=t.round?t.torsoW/2-.01:t.torsoD/2;i.add(W(.2,.14,.02,.01),`joint`,V.jointDark,q(0,a+.02,o+.005)),i.add(W(.06,.03,.01,0),`glow`,r.glowSecondary,q(-.04,a+.04,o+.016)),i.add(K(.022,0),`glow`,r.glow,q(.06,a+.03,o+.016)),Bd(i,[[-.08,a-.05,o+.01],[.08,a-.05,o+.01]],`z`,.012);let s=t.round?-t.torsoW/2+.02:-t.torsoD/2;i.add(G(.07,.07,t.torsoH*.7,10),`steel`,V.steelDark,q(0,a,s-.05));let c=new R;return c.add(i.build()),c}var R1=class{root=new R;height;body=new R;head;eyes;legs;armL;armR;walkPhase=0;walkWeight=0;waveWeight=0;headYaw=0;blink=0;nextBlink;seed;constructor(e,t){let n=M1[e.build],r=3e3+t*17;this.seed=t*1.7,this.nextBlink=1+t%5*.7,this.root.add(this.body);let i=n.leg;this.legs=[-1,1].map((t,a)=>{let o=N1(e.colors,n.leg,r+a);return o.position.set(t*n.hipX,i,0),this.body.add(o),o});let a=L1(e,n,r+5);a.position.y=i-.04,this.body.add(a);let o=i-.04+n.torsoH,s=I1(e,r+7);this.head=s.head,this.eyes=s.eyes,this.head.position.y=o,this.body.add(this.head);let c=o-.1;this.armL=P1(e.colors,-1,r+9),this.armR=P1(e.colors,1,r+10),this.armL.position.set(-n.shoulderX,c,0),this.armR.position.set(n.shoulderX,c,0),this.body.add(this.armL,this.armR),this.height=o+s.height}update(e,t,n){let r=t+this.seed,i=n.speed>.05;this.walkWeight=dl(this.walkWeight,+!!i,8,e),this.walkPhase+=e*(2+n.speed*5)*(.2+this.walkWeight);let a=this.walkWeight;this.legs[0].rotation.x=Math.sin(this.walkPhase)*.5*a,this.legs[1].rotation.x=Math.sin(this.walkPhase+Math.PI)*.5*a;let o=Math.abs(Math.cos(this.walkPhase))*.035*a+Math.sin(r*1.9)*.012*(1-a);this.body.position.y=o,this.body.rotation.x=.05*a,this.waveWeight=dl(this.waveWeight,+!!n.wave,7,e);let s=Math.sin(this.walkPhase)*.35*a;this.armL.rotation.x=-s,this.armL.rotation.z=-.08-Math.sin(r*1.3)*.03*(1-a);let c=this.waveWeight;this.armR.rotation.x=s*(1-c),this.armR.rotation.z=.08+c*(2.5+Math.sin(r*9)*.32);let l=Math.sin(r*.37)*.35*(1-a),u=ml(n.look===0?l:n.look,-1.1,1.1);this.headYaw=pl(this.headYaw,u,6,e),this.head.rotation.y=this.headYaw,this.head.rotation.x=n.talking?Math.sin(r*7)*.05:Math.sin(r*.8)*.03,this.head.rotation.z=n.talking?Math.sin(r*3.1)*.04:0,this.nextBlink-=e,this.nextBlink<=0&&(this.blink=.14,this.nextBlink=2.5+(Math.sin(r*12.9898)*43758.5453%1+1)%1*3),this.blink>0&&(this.blink-=e),this.eyes.scale.y=this.blink>0?.12:1}},z1=(e,t)=>(e+512)*1024+(t+512),B1=.5,V1=class{template;castShadow;size;root=new R;chunks=new Map;buckets=new Map;constructor(e,t=!0,n=32){this.template=e,this.castShadow=t,this.size=n}set(e,t){for(let e of this.buckets.values())e.length=0;for(let t=0;t<e.length;t++){let n=e[t].elements,r=z1(Math.floor(n[12]/this.size+B1),Math.floor(n[14]/this.size+B1)),i=this.buckets.get(r);i||(i=[],this.buckets.set(r,i)),i.push(t)}let n=[],r=[];for(let[i,a]of this.buckets){let o=this.chunks.get(i);if(a.length===0)o?.set([]);else{(!o||o.maxCount<a.length)&&(o?.dispose(),o=new Xh(this.template,Math.ceil(a.length*1.3)+4,this.castShadow),o.addTo(this.root),this.chunks.set(i,o)),n.length=0,r.length=0;for(let i of a)n.push(e[i]),t&&r.push(t[i]);o.set(n,t?r:void 0)}}}},H1={color:0x9c9384,top:0xaea595,bevel:0xbdb5a6,bottom:7301214,jitter:0},U1=20;function W1(){let e=new J(new U(1201));return e.add(W(.62,.07,.56,.025),`ground`,H1,q(0,-.005,0)),Id(e.build(!1),-.01)}function G1(e){return new hi(e,0)}function K1(e,t,n,r){let i=new U(r),a=new J(i);a.add(G(.09,.15,1.1,6),`ground`,{color:V.dirtDark,top:V.dirt,jitter:.06},q(0,.55,0));for(let e=0;e<3;e++){let t=e/3*H+.4;a.add(G(.02,.07,.35,4),`ground`,{color:V.dirtDark,jitter:.06},q(Math.cos(t)*.12,.1,Math.sin(t)*.12,Math.sin(t)*.9,0,-Math.cos(t)*.9))}let o={color:e,top:t,bottom:n,jitter:.07,ao:.75};return a.add(G1(.78),`ground`,o,q(0,1.55,0,i.next(),i.next(),0)),a.add(G1(.55),`ground`,o,q(.42,1.3,.22,i.next(),i.next(),0)),a.add(G1(.5),`ground`,o,q(-.36,1.35,-.26,i.next(),i.next(),0)),a.add(G1(.46),`ground`,o,q(.08,2.1,.06,i.next(),i.next(),0)),a.build()}function q1(){let e=new U(1301),t=new J(e),n={color:V.grass,top:V.grassLight,bottom:V.grassDark,jitter:.08,ao:.7};t.add(G1(.42),`ground`,n,q(0,.3,0,e.next(),e.next(),0)),t.add(G1(.32),`ground`,n,q(.34,.22,.12,e.next(),e.next(),0)),t.add(G1(.28),`ground`,n,q(-.28,.2,-.16,e.next(),e.next(),0));for(let n=0;n<5;n++){let r=e.range(0,H);t.add(K(.045,0),`ground`,{color:n%2?V.petalWhite:V.petalYellow},q(Math.cos(r)*.3,.45+e.range(-.1,.1),Math.sin(r)*.3))}return t.build()}function J1(){let e=new J(new U(1401));return e.add(G(.16,.2,.12,8),`joint`,{color:V.joint,top:V.jointLight},q(0,.06,0)),e.add(G(.035,.05,1.8,6),`steel`,V.steel,q(0,.95,0)),e.add(G(.06,.06,.1,6),`paint`,X(el),q(0,.5,0)),e.add(G(.2,.12,.14,8),`paint`,X(el),q(0,1.92,0)),e.add(G(.1,.1,.05,8),`glow`,V.glowAmber,q(0,1.83,0)),e.build()}function Y1(){let e=new J(new U(1501));return e.add(G(.09,.11,.1,6),`joint`,{color:V.joint,top:V.jointLight},q(0,.05,0)),e.add(G(.035,.04,.78,6),`steel`,V.steelDark,q(0,.47,0)),e.add(G(.05,.05,.08,6),`paint`,X(el),q(0,.86,0)),e.add(K(.025,0),`glow`,V.glowRed,q(0,.92,0)),e.build()}function X1(){let e=new J(new U(1502));return e.add(W(1,.05,.012,0),`paint`,X(el,{chip:void 0,jitter:0}),q(0,0,0)),e.build(!1)}function Z1(e){let t=el,n=new J(new U(e?1602:1601));for(let e of[-1,1])n.add(G(.04,.05,1.3,6),`steel`,V.steelDark,q(e*.55,.65,-.02)),n.add(G(.08,.1,.08,6),`joint`,V.joint,q(e*.55,.04,-.02));n.add(W(1.4,.8,.06,.02),`paint`,Y(t,{ao:.8}),q(0,1,.02)),n.add(W(1.44,.07,.08,.015),`paint`,X(t),q(0,1.43,.02)),n.add(W(1.36,.14,.02,0),`joint`,V.jointDark,q(0,.68,.06));for(let e=0;e<6;e++)n.add(W(.1,.17,.022,0),`paint`,X(t,{chip:void 0}),q(-.56+e*.225,.68,.065,0,0,.6));if(e)[.32,.46,.26].forEach((e,t)=>n.add(W(.13,e,.02,0),`joint`,V.joint,q(-.2+t*.2,.82+e/2,.06))),n.add(K(.03,0),`glow`,V.glowAmber,q(0,.82+.5,.07));else{n.add(W(.34,.24,.02,0),`joint`,V.joint,q(0,.94,.06));for(let e of[-1,1])n.add(W(.28,.06,.022,0),`paint`,X(t,{chip:void 0}),q(e*.1,1.13,.065,0,0,-e*.6));n.add(W(.07,.1,.022,0),`glow`,V.glowAmber,q(.08,.9,.07))}return Bd(n,[[-.6,1.3,.055],[.6,1.3,.055],[-.6,.78,.055],[.6,.78,.055]],`z`,.014),n.build()}var Q1=new yt,$1=new Qt,e0=new I,t0=new I;function n0(e,t,n,r,i,a=i,o=i){return new L().compose(e0.set(e,t,n),Q1.setFromEuler($1.set(0,r,0)),t0.set(i,a,o))}var r0=class{layout;shape;colliders;root=new R;pavers=new V1(W1(),!1);trees=new V1(K1(V.grass,V.grassLight,V.grassDark,1101));lavender=new V1(K1(0xb3a3ec,0xd8cdff,8681668,1102));bushes=new V1(q1());lamps=new V1(J1());posts=new V1(Y1());ropes=new V1(X1(),!1);villageSigns=new Xh(Z1(!1),8);citySigns=new Xh(Z1(!0),4);plants=[];plantsVersion=0;level=0;founded=new Set;constructor(e,t,n){this.layout=e,this.shape=t,this.colliders=n;for(let e of[this.pavers,this.trees,this.lavender,this.bushes,this.lamps,this.posts,this.ropes])this.root.add(e.root);this.villageSigns.addTo(this.root),this.citySigns.addTo(this.root)}setLevel(e){this.level=e;let t=this.layout,n=this.shape,r=t.deliveryPad,i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=[],f=[],p=this.plants;p.length=0,this.plantsVersion++,this.colliders.length=0;let m=Math.ceil(Nl[Pl])+1;for(let h=-m;h<=m;h++)for(let g=-m;g<=m;g++){if(!n.isTileLand(h,g,e))continue;let m=h*2,_=g*2,v=Um(h*7+3,g*13-5),y=t.districtAt(m,_),b=y!==null;if(Eu.isPathTile(h,g)){if(y&&!this.founded.has(y.id))continue;for(let e=0;e<4;e++){let t=(e&1?.45:-.45)+(Um(h*31+e,g*17)-.5)*.22,n=(e&2?.45:-.45)+(Um(h*19,g*23+e)-.5)*.22,o=m+t,s=_+n;if(Um(h*5+e*11,g*3-e)<.16||Math.hypot(o-r.x,s-r.z)<1.25)continue;let c=Um(h+e*3,g-e*7);i.push(n0(o,0,s,(c-.5)*.7,.8+c*.35,1)),a.push(new z().setScalar(.82+Um(h-e,g+e*5)*.26))}if(Eu.isPathTile(h+1,g)&&Eu.isPathTile(h,g+1)&&Eu.isPathTile(h-1,g)&&Eu.isPathTile(h,g-1)&&v<.45){let e=m+.72,n=_+.72;!t.isReserved(e,n,.1)&&Math.hypot(e-r.x,n-r.z)>2&&Math.hypot(e,n)>3&&(f.push(n0(e,0,n,v*H,1)),this.colliders.push({x:e,z:n,r:.16}))}continue}let x=t.blockOfTile(h,g);if(x&&x.use!==`green`||b||t.isReserved(m,_,.2))continue;let S=Math.hypot(m,_),C=m+_>0&&S>6&&S<U1,w=(Um(h*3,g*5)-.5)*.7,T=(Um(h*11,g*2)-.5)*.7,E=m+w,D=_+T,ee=new z().setScalar(.88+Um(h*9,g*4)*.2),O=S<U1?.55:.34;if(!C&&v<O){let e=.8+Um(h*2,g*9)*.45,t=n0(E,0,D,v*37,e);v<O*.31?(c.push(t),l.push(ee),p.push(E,D,1,e)):(o.push(t),s.push(ee),p.push(E,D,0,e)),this.colliders.push({x:E,z:D,r:.32*e})}else if(v<.85){let e=.8+Um(h*4,g*6)*.5;if(u.push(n0(E,0,D,v*23,e)),d.push(ee),p.push(E,D,2,e),this.colliders.push({x:E,z:D,r:.3*e}),Um(h*8,g*8)<.4){let t=v*50;u.push(n0(E+Math.cos(t)*.65,0,D+Math.sin(t)*.65,t,e*.6)),d.push(ee)}}}this.pavers.set(i,a),this.trees.set(o,s),this.lavender.set(c,l),this.bushes.set(u,d),this.lamps.set(f),this.fenceDistricts(e)}setFounded(e){let t=new Set(e);t.size===this.founded.size&&[...t].every(e=>this.founded.has(e))||(this.founded=t,this.setLevel(this.level))}onLand(e,t,n){return Math.hypot(e,t)<this.shape.walkRadius(Math.atan2(t,e),n)-.2}fenceDistricts(e){let t=[],n=[],r=[],i=[];for(let a of this.layout.districts){if(this.founded.has(a.id))continue;let o=this.perimeter(a),s=!1;for(let r=0;r<=o.length;r++){let[i,c]=o[r%o.length],l=this.onLand(i,c,e);if(l&&r<o.length&&(t.push(n0(i,0,c,Um(r,a.i0)*H,1)),this.colliders.push({x:i,z:c,r:.12})),r>0&&l&&s){let[e,t]=o[r-1],a=i-e,s=c-t,l=Math.hypot(a,s),u=-Math.atan2(s,a);n.push(n0((i+e)/2,.72,(c+t)/2,u,1,1,1).multiply(new L().makeScale(l,1,1))),n.push(n0((i+e)/2,.42,(c+t)/2,u,1,1,1).multiply(new L().makeScale(l,1,1)))}s=l}let c=null;for(let[t,n]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let r=a.x+t*(a.halfX+.9),i=a.z+n*(a.halfZ+.9);this.onLand(r,i,e)&&(!c||Math.hypot(r,i)<Math.hypot(c[0],c[1]))&&(c=[r,i])}c&&((a.kind===`city`?i:r).push(n0(c[0],0,c[1],Math.PI/4,1)),this.colliders.push({x:c[0],z:c[1],r:.5}))}this.posts.set(t),this.ropes.set(n),this.villageSigns.set(r),this.citySigns.set(i)}perimeter(e){let t=[],n=e.halfX+.3,r=e.halfZ+.3,i=Math.max(2,Math.round(n*2/2)),a=Math.max(2,Math.round(r*2/2));for(let a=0;a<i;a++)t.push([e.x-n+a/i*n*2,e.z-r]);for(let i=0;i<a;i++)t.push([e.x+n,e.z-r+i/a*r*2]);for(let a=0;a<i;a++)t.push([e.x+n-a/i*n*2,e.z+r]);for(let i=0;i<a;i++)t.push([e.x-n,e.z+r-i/a*r*2]);return t}static onPath(e,t){let n=Math.round(e/2),r=Math.round(t/2);return Eu.isPathTile(n,r)}},i0=.55,a0=.42,o0=45,s0=1.6,c0=1,l0=.75,u0=[`cottage`,`twostory`,`silo`],d0=[0xe8772f,0xc9573e,5220256,0xe0b048,9403094,0xe8772f].map(e=>new z(e)),f0=[0xffffff,0xfff0dc,0xe4f1ff,0xe6fbe6,0xffe6ea,0xfff6cf].map(e=>new z(e)),p0=[`chimney`,`chimney`,`antenna`,`solar`,`dish`],m0=new z(1,1,1),h0={0:`abcdef`,1:`bc`,2:`abged`,3:`abgcd`,4:`fgbc`,5:`afgcd`,6:`afgedc`,7:`abc`,8:`abcdefg`,9:`abcdfg`};function g0(e,t,n){let r=[],i=n*.55,a=n*.17,o=i+a*2;for(let s=0;s<e.length;s++){let c=(s-(e.length-1)/2)*o;for(let o of h0[e[s]]??``){let e=`fbec`.includes(o),s=o===`f`||o===`e`?c-i/2+a/2:o===`b`||o===`c`?c+i/2-a/2:c,l=o===`a`?n/2-a/2:o===`d`?-n/2+a/2:o===`g`?0:o===`f`||o===`b`?n/4:-n/4;r.push(t.clone().multiply(q(s,l,0,0,0,0,e?a:i,e?n/2:a,.01)))}}return r}var _0=new L,v0=new L,y0=new yt,b0=new Qt,x0=new I,S0=new I;function C0(e){let t=e-1;return 1+2.9*t*t*t+1.9*t*t}var w0=class{game;world;root=new R;onBuilt=null;onPulse=null;onSteam=null;steamInterval=.45;bodies;roofs;gears;yards;digits=new Xh(j1(),294,!1);stalls=new Xh(E1(),3);kiosks=new Xh(k1(),3);tiles=new Xh(A1(),48,!1);lamps=new Xh(J1(),12);bunting=new Xh(S1(),12,!1);props;pieces=[];buntings=[];npcs=[];levels=new Map;boxes;statics=[];clock=0;animating=!0;steamTimer=0;talkingId=null;px=0;pz=0;constructor(e,t){this.game=e,this.world=t,this.bodies={cottage:new Xh(n1(`cottage`),9),twostory:new Xh(n1(`twostory`),9),silo:new Xh(n1(`silo`),9),hall:new Xh(n1(`hall`),3)},this.roofs={gable:new Xh(c1(`gable`),21),dome:new Xh(c1(`dome`),21),saw:new Xh(c1(`saw`),21)},this.gears={chimney:new Xh(m1(`chimney`),21),antenna:new Xh(m1(`antenna`),21),solar:new Xh(m1(`solar`),21),dish:new Xh(m1(`dish`),21)},this.yards={left:new Xh(x1(`left`),21),right:new Xh(x1(`right`),21)},this.props=[...Object.values(this.bodies),...Object.values(this.roofs),...Object.values(this.gears),...Object.values(this.yards),this.digits,this.stalls,this.kiosks,this.tiles,this.lamps];for(let e of this.props)e.addTo(this.root),e.commit(0);this.bunting.addTo(this.root),this.bunting.setDynamic(),this.bunting.commit(0);let n=Gu.length*3+2;this.boxes=[];for(let r=0;r<n*e.villages().length;r++){let e={x:0,z:0,hw:-1,hd:-1};this.boxes.push(e),t.boxes.push(e)}e.on(`settlementsChanged`,()=>this.sync(!1)),e.on(`stateChanged`,()=>this.sync(!1)),this.sync(!0)}levelOf(e){return this.levels.get(e)??0}blockCenter(e,t,n){return[(e.i0+t)*6+1,(e.j0+n)*6+1]}sync(e){let t=this.game,n=!1;for(let e of t.villages())t.settlementLevel(e.id)!==this.levelOf(e.id)&&(n=!0);if(!n&&!e)return;let r=new Map(this.pieces.map(e=>[e.key,e.born]));this.pieces.length=0,this.buntings.length=0;let i=.25,a=t=>{let n=r.get(t);if(n!==void 0)return n;if(e)return-10;let a=this.clock+i;return i+=a0,a},o=0;for(let e of this.boxes)e.hw=e.hd=-1;this.statics.length=0,t.villages().forEach((e,n)=>{let r=t.settlementLevel(e.id);if(this.levels.set(e.id,r),o=n*(Gu.length*3+2),r<=0)return;let[i,s]=this.blockCenter(e,1,1),l=this.piece(`${e.id}:plaza`,i,s,0,a(`${e.id}:plaza`),2.2);for(let e=0;e<16;e++){let t=-1.5+e%4,r=-1.5+Math.floor(e/4),i=Um(t*3+n,r*5);l.parts.push({prop:this.tiles,local:q(t+(i-.5)*.04,0,r,0,(i-.5)*.06,0),color:new z().setScalar(.9+i*.16)})}l.parts.push({prop:this.stalls,local:q(0,0,-.5),color:m0});for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])l.parts.push({prop:this.lamps,local:q(e*1.78,0,t*1.78,0,Um(e,t)*6,0),color:m0}),this.addStatic(i,s,0,e*1.78,t*1.78,.16);this.pieces.push(l),this.setBox(o++,i,s-.75,1.32,.78);let u=[[-1,-1,1,-1],[-1,-1,-1,1],[1,-1,1,1],[-1,1,1,1]],d=r>=3?4:r>=2?3:2;for(let e=0;e<d;e++){let[t,r,a,o]=u[e];this.buntings.push({x0:i+t*1.78,z0:s+r*1.78,x1:i+a*1.78,z1:s+o*1.78,y:1.86,phase:e*1.7+n,born:l.born+.3})}let f=Uu[r];for(let t=0;t<f;t++){let r=Gu[t],i=Um(n*13+t*7,t*3+1),s=Um(n*5+t,t*11+4),c=Um(n*17-t,t*2+9),l=r.hall?`hall`:r.low?`cottage`:u0[Math.floor(i*u0.length)],u=U_[l],[d,f]=this.blockCenter(e,r.a,r.b),p=.15,m=d-Math.sin(r.ry)*p,h=f-Math.cos(r.ry)*p,g=`${e.id}:house${t}`,_=this.piece(g,m,h,r.ry,a(g),Math.max(u.w,u.d)*.7);_.parts.push({prop:this.bodies[l],local:new L,color:f0[Math.floor(s*f0.length)]});let v=u.roofs[Math.floor(c*u.roofs.length)],y=W_[v],b=y/G_[v],x=l===`silo`?u.w:Math.min(u.w,u.d),S=v===`dome`?[x,b,x]:[u.w,b,u.d];_.parts.push({prop:this.roofs[v],local:q(0,u.top,0,0,0,0,S[0],S[1],S[2]),color:d0[Math.floor(i*7+s*3)%d0.length]});let C=l===`hall`?`dish`:p0[Math.floor(s*7+c*5)%p0.length],w=this.gearLocal(C,v,u.w,u.d,u.top,y);if(_.parts.push({prop:this.gears[C],local:w,color:m0}),C===`chimney`){let e=x0.set(0,l1,0).applyMatrix4(w),t=Math.cos(r.ry),n=Math.sin(r.ry);_.vents.push([m+e.x*t+e.z*n,e.y,h-e.x*n+e.z*t])}let T=c<.5?`left`:`right`;_.parts.push({prop:this.yards[T],local:q(0,0,p),color:m0});let E=q(u.sign[0],u.sign[1],u.sign[2]+.02);for(let e of g0(String(t+1),E,.15))_.parts.push({prop:this.digits,local:e,color:m0});this.pieces.push(_);let D=u.w/2+.15,ee=u.d/2+.15+(l===`hall`?.55:0),O=u.d/2+.15;this.setLocalBox(o++,m,h,r.ry,0,(ee-O)/2,D,(ee+O)/2);let k=d,te=f,A=T===`left`?-1:1;this.setLocalBox(o++,k,te,r.ry,0,-1.82,1.86,.07),this.setLocalBox(o++,k,te,r.ry,A*1.82,-.61,.07,1.25),this.addStatic(k,te,r.ry,A*v1[0],v1[1],.22),this.addStatic(k,te,r.ry,A*y1[0],y1[1],.36)}if(r>=Ku.level){let[t,r]=this.blockCenter(e,Ku.a,Ku.b),i=this.piece(`${e.id}:kiosk`,t,r,0,a(`${e.id}:kiosk`),1.4);i.parts.push({prop:this.kiosks,local:new L,color:m0}),this.pieces.push(i),this.setBox(c(n)-1,t,r,.8,.95)}});for(let n of zu){let r=t.settlementLevel(n.village),a=this.npcs.find(e=>e.def.id===n.id);r>=n.minLevel&&!a&&this.addNpc(n,e?-10:this.clock+i+.2)}let s=this.world.settlement;s.length=0;for(let e of this.npcs)e.collider.r>0&&s.push(e.collider);for(let e of this.statics)s.push(e);this.animating=!0;function c(e){return(e+1)*(Gu.length*3+2)}}piece(e,t,n,r,i,a){return{key:e,x:t,z:n,ry:r,born:i,radius:a,announced:i<this.clock,parts:[],vents:[]}}addStatic(e,t,n,r,i,a){let o=Math.round(Math.cos(n)),s=Math.round(Math.sin(n));this.statics.push({x:e+r*o+i*s,z:t-r*s+i*o,r:a})}setBox(e,t,n,r,i){let a=this.boxes[e];a&&(a.x=t,a.z=n,a.hw=r,a.hd=i)}setLocalBox(e,t,n,r,i,a,o,s){let c=Math.round(Math.cos(r)),l=Math.round(Math.sin(r)),u=t+i*c+a*l,d=n-i*l+a*c;l===0?this.setBox(e,u,d,o,s):this.setBox(e,u,d,s,o)}gearLocal(e,t,n,r,i,a){return t===`dome`?e===`chimney`?q(n*.2,i+a*.55,-r*.12):q(0,i+a-.06,0):t===`saw`?q(n*.32,i+.1,-r*.42,0,e===`solar`?0:Math.PI/4,0):e===`chimney`?q(n*.25,i+a*.42,-r*.22):e===`solar`?q(-n*.2,i+a*.55,r*.2,.25,0,0):q(e===`dish`?n*.3:-n*.3,i+a-.04,0)}addNpc(e,t){let n=this.game.district(e.village);if(!n)return;let r=new R1(e,zu.indexOf(e));this.root.add(r.root);let[i,a]=this.blockCenter(n,1,1),o=i,s=a,c=Math.PI/4,l=[],u=0,d=0,f=!1;if(e.spot===`stall`)o=i+C1[0],s=a-.5+C1[1],c=w1,u=i+T1[0],d=a-.5+T1[1],f=!0;else if(e.spot===`kiosk`){let[e,t]=this.blockCenter(n,Ku.a,Ku.b);o=e+D1[0],s=t+D1[1],c=Math.PI/2,u=e+O1[0],d=t+O1[1],f=!0}else e.spot===`hall`?(o=i-1.15,s=a+1.05,l=[[o,s],[i-1.15,a+.2],[i+.2,a+1.25]]):(l=[[i+3,a-3],[i+3,a+3],[i-3,a+3]],o=l[0][0],s=l[0][1]);!f&&l.length===0&&(l=[[o,s]]),l.length===0&&(l=[[o,s]]);let p={x:o,z:s,r:e.spot===`kiosk`?0:f?.3:.34};r.root.position.set(o,0,s),r.root.rotation.y=c,this.npcs.push({def:e,model:r,district:n,x:o,z:s,yaw:c,homeYaw:c,path:l,target:0,dir:1,wait:1+this.npcs.length%3,speed:0,talkX:f?u:o,talkZ:f?d:s,talkR:f?c0:s0,counter:f,waveT:0,waved:!1,born:t,collider:p})}talkTarget(e,t){let n=null,r=1/0;for(let i of this.npcs){if(!i.model.root.visible||this.clock<i.born+.3)continue;let a=i.counter?i.talkX:i.x,o=i.counter?i.talkZ:i.z,s=Math.hypot(e-a,t-o);s<i.talkR&&s<r&&(r=s,n=i)}return n?{id:n.def.id,def:n.def,x:n.x,z:n.z,height:n.model.height}:null}setTalking(e){this.talkingId=e}npcPosition(e){let t=this.npcs.find(t=>t.def.id===e);return t?{x:t.x,z:t.z,height:t.model.height}:null}update(e,t,n,r){this.clock+=e,this.px=n,this.pz=r,this.animating&&this.writeInstances(),this.updateBunting(t),this.updateNpcs(e,t),this.updateSteam(e)}writeInstances(){let e=this.clock,t=!1,n=new Map;for(let e of this.props)n.set(e,0);for(let r of this.pieces){let i=e-r.born,a;i<0?(a=1e-4,t=!0):i<i0?(a=Math.max(1e-4,C0(i/i0)),t=!0):a=1,i>=0&&!r.announced&&(r.announced=!0,this.onPulse?.(r.x,r.z,r.radius*.6,r.radius*2,.7,0xffb066),this.onBuilt?.(r.x,r.z,r.radius)),v0.compose(x0.set(r.x,0,r.z),y0.setFromEuler(b0.set(0,r.ry,0)),S0.set(a,a,a));for(let e of r.parts){let t=n.get(e.prop);_0.multiplyMatrices(v0,e.local),e.prop.writeMatrix(t,_0),e.prop.writeColor(t,e.color),n.set(e.prop,t+1)}}for(let e of this.props)e.commit(n.get(e)),e.refreshBounds();this.animating=t}updateBunting(e){let t=0;for(let n of this.buntings){let r=this.clock-n.born;if(r<0)continue;let i=ml(r/.5,.001,1),a=Math.hypot(n.x1-n.x0,n.z1-n.z0),o=Math.sin(e*1.6+n.phase)*.22+Math.sin(e*2.7+n.phase*2)*.08;v0.compose(x0.set((n.x0+n.x1)/2,n.y,(n.z0+n.z1)/2),y0.setFromEuler(b0.set(o,-Math.atan2(n.z1-n.z0,n.x1-n.x0),0,`YXZ`)),S0.set(a*i,1,1)),this.bunting.writeMatrix(t,v0),this.bunting.writeColor(t,m0),t++}this.bunting.commit(t)}updateNpcs(e,t){let n=this.px,r=this.pz;for(let i of this.npcs){let a=n-i.x,o=r-i.z,s=Math.hypot(a,o),c=s<o0&&this.clock>=i.born;if(i.model.root.visible=c,!c){i.collider.x=i.x,i.collider.z=i.z;continue}let l=this.talkingId===i.def.id,u=0;if(!i.counter&&i.path.length>1&&!l&&s>1.3){let[n,r]=i.path[i.target],a=n-i.x,o=r-i.z,s=Math.hypot(a,o);if(s<.05)i.wait-=e,i.wait<=0&&((i.target+i.dir>=i.path.length||i.target+i.dir<0)&&(i.dir=i.dir===1?-1:1),i.target+=i.dir,i.wait=2.5+Um(i.target*3,Math.floor(t))*2.5);else{u=i.def.kind===`mayor`?l0*.6:l0;let t=Math.min(s,u*e);i.x+=a/s*t,i.z+=o/s*t,i.yaw=fl(i.yaw+fl(Math.atan2(a,o)-i.yaw)*Math.min(1,e*6))}}l?i.yaw=fl(i.yaw+fl(Math.atan2(a,o)-i.yaw)*Math.min(1,e*5)):u===0&&i.counter&&(i.yaw=fl(i.yaw+fl(i.homeYaw-i.yaw)*Math.min(1,e*3))),s<4&&!i.waved?(i.waved=!0,i.waveT=1.6):s>7&&(i.waved=!1),i.waveT=Math.max(0,i.waveT-e);let d=s<5?ml(fl(Math.atan2(a,o)-i.yaw),-1.1,1.1):0,f=this.clock-i.born,p=f<i0?Math.max(1e-4,C0(f/i0)):1;i.model.root.scale.setScalar(p),i.model.root.position.set(i.x,0,i.z),i.model.root.rotation.y=i.yaw,i.model.update(e,t,{speed:u,wave:i.waveT>0,look:d,talking:l}),i.collider.x=i.x,i.collider.z=i.z}}updateSteam(e){if(this.onSteam&&(this.steamTimer+=e,!(this.steamTimer<this.steamInterval))){this.steamTimer=0;for(let e of this.pieces)if(!(e.vents.length===0||this.clock<e.born+i0)&&!(Math.abs(e.x-this.px)>40||Math.abs(e.z-this.pz)>40))for(let t of e.vents)Um(t[0]*3+this.clock,t[2])<.6&&this.onSteam(t[0],t[1],t[2])}}},T0={main:6271917,mainShade:4162944,edge:9821396,accent:V.cream,accentShade:V.creamShade,accentEdge:V.creamEdge,glow:V.glowCyan,glowSecondary:V.glowAmber},E0={main:0xd8a63c,mainShade:0xa67a22,edge:0xf1cc6c,accent:9080729,accentShade:6251372,accentEdge:0xb4b9c2,glow:V.glowGreen,glowSecondary:V.glowCyan},D0={main:0xc94a3c,mainShade:9712939,edge:0xe8735f,accent:V.cream,accentShade:V.creamShade,accentEdge:V.creamEdge,glow:V.glowAmber,glowSecondary:V.glowRed},O0={main:7110568,mainShade:4938364,edge:0x9fb0d4,accent:0xd8a63c,accentShade:0xa67a22,accentEdge:0xf1cc6c,glow:V.glowCyan,glowSecondary:V.glowAmber},k0=22;function A0(e,t,n,r){let i=new J(new U(r)),a=t*.45;i.add(W(n,a,n*1.1,.03),`paint`,Y(e),q(0,-a/2,0)),i.add(G(n*.42,n*.42,n*1.2,10),`joint`,V.joint,q(0,-a,0,0,0,Math.PI/2)),i.add(G(n*.18,n*.18,t*.45,8),`steel`,V.steel,q(0,-a-t*.22,0)),i.add(G(n*.3,n*.34,t*.16,8),`joint`,V.jointLight,q(0,-t*.86,0)),i.add(W(n*1.15,.07,n*1.6,.02),`rubber`,V.rubber,q(0,-t+.035,n*.15));let o=new R;return o.add(i.build()),o}function j0(){let e=new R,t=new J(new U(401));Mg(t,T0),e.add(t.build());let n=Ng();n.position.y=.02,e.add(n);let r=Pg(.15,.5);return r.position.y=-.22,e.add(r),{body:e,legs:[],legPhase:[],flames:[r],spinner:n,hover:.8,height:1.45,stride:1}}function M0(){let e=E0,t=new R,n=new J(new U(411));n.add(W(.5,.2,.32,.04),`joint`,V.joint,q(0,1.1500000000000001,0)),n.add(W(.56,.42,.4,.05),`paint`,Y(e),q(0,1.46,0)),n.add(W(.58,.08,.42,.02),`paint`,X(e),q(0,1.6,0)),n.add(G(.05,.06,.2,8),`steel`,V.steel,q(0,1.7600000000000002,0)),n.add(K(.27,1),`paint`,X(e,{chip:void 0}),q(0,2.02,0,0,0,0,1,.92,1)),n.add(Ed(.262,.022,4,20),`joint`,V.joint,q(0,2,0,Math.PI/2,0,0));for(let e of[-1,1])n.add(G(.06,.07,.06,8),`steel`,V.steelDark,q(e*.27,2.02,0,0,0,Math.PI/2));jg(n,0,2.04,.24,.13,e.glow),n.add(G(.012,.012,.35,5),`steel`,V.steelDark,q(.12,2.4000000000000004,-.05,0,0,-.25)),n.add(K(.04,0),`glow`,e.glowSecondary,q(.165,2.5700000000000003,-.05));for(let t of[-1,1])n.add(G(.05,.05,.08,8),`joint`,V.joint,q(t*.31,1.54,0,0,0,Math.PI/2)),n.add(W(.07,.36,.08,.02),`paint`,X(e),q(t*.35,1.34,.02));Bd(n,[[-.2,1.36,.205],[.2,1.36,.205]],`z`),t.add(n.build());let r=[],i=[];for(let n of[-1,1]){let a=A0(e,1.08,.13,412+n);a.position.set(n*.17,1.1,0),t.add(a),r.push(a);let o=Pg(.09,.45);o.position.set(n*.17,0,0),t.add(o),i.push(o)}return{body:t,legs:r,legPhase:[0,Math.PI],flames:i,spinner:null,hover:0,height:2.35,stride:3.2}}function N0(){let e=D0,t=new R,n=.62,r=new J(new U(421));r.add(W(.86,.5,1,.06),`paint`,Y(e),q(0,.8,0)),r.add(W(.9,.12,1.04,.04),`paint`,X(e),q(0,1.08,0)),r.add(W(.8,.14,.9,.03),`joint`,V.joint,q(0,.52,0));for(let e of[-.06,.3])r.add(W(.84,.012,.022,0),`joint`,V.jointDark,q(0,1.142,e));Bd(r,[[-.38,1.143,.44],[.38,1.143,.44],[-.38,1.143,-.44],[.38,1.143,-.44]],`y`,.018);for(let e=0;e<3;e++)r.add(W(.02,.04,.3,.008),`joint`,V.jointDark,q(.435,.72+e*.08,-.12));Bd(r,[[.44,.9199999999999999,.38],[.44,.9199999999999999,-.38]],`x`,.015),r.add(W(.7,.36,.04,.02),`joint`,V.jointDark,q(0,.8,.51));for(let e=0;e<4;e++)r.add(W(.34,.025,.03,.006),`steel`,V.steelDark,q(0,.7+e*.065,.53));for(let t of[-1,1])r.add(G(.085,.09,.05,12),`steel`,V.steel,q(t*.25,.8200000000000001,.53,Od,0,0)),r.add(G(.065,.065,.02,12),`glow`,e.glow,q(t*.25,.8200000000000001,.56,Od,0,0));r.add(G(.16,.16,.5,10),`steel`,V.steel,q(0,1.24,-.2,0,0,Math.PI/2)),r.add(G(.012,.012,.4,5),`steel`,V.steelDark,q(-.32,1.3399999999999999,-.35)),r.add(K(.04,0),`glow`,e.glowSecondary,q(-.32,1.55,-.35)),t.add(r.build());let i=[],a=[],o=0;for(let r of[-1,1])for(let a of[-1,1]){let s=A0(e,n,.12,422+o);s.position.set(r*.42,n,a*.36),t.add(s),i.push(s),o++}let s=Pg(.28,.6);return s.position.y=.47,t.add(s),a.push(s),{body:t,legs:i,legPhase:[0,Math.PI,Math.PI,0],flames:a,spinner:null,hover:0,height:1.6,stride:4.5}}function P0(){let e=O0,t=new R,n=new J(new U(431));n.add(W(1.25,.7,.85,.06),`paint`,Y(e),q(0,1.25,.05)),n.add(W(1.3,.14,.9,.04),`paint`,X(e),q(0,1.62,.05)),n.add(W(.8,.18,.05,.02),`joint`,V.jointDark,q(0,1.4,.49)),n.add(W(.68,.05,.02,.01),`glow`,e.glow,q(0,1.4,.52)),n.add(W(1.1,.08,.7,.02),`joint`,V.joint,q(0,1.7200000000000002,-.25));for(let t of[-1,1])n.add(W(.06,.26,.7,.02),`paint`,X(e),q(t*.53,1.85,-.25));n.add(W(1.1,.26,.06,.02),`paint`,X(e),q(0,1.85,-.58)),n.add(G(.06,.08,.5,8),`steel`,V.steel,q(.45,1.95,.25)),n.add(W(.08,.08,.7,.02),`paint`,X(e),q(.45,2.2,.05,-.3,0,0)),n.add(G(.01,.01,.35,4),`steel`,V.steelDark,q(.45,2.2,.38));for(let e of[-1,1])n.add(G(.11,.11,.12,10),`joint`,V.joint,q(e*.66,1.3,.05,0,0,Math.PI/2));Bd(n,[[-.5,1,.48],[.5,1,.48]],`z`),t.add(n.build());let r=[],i=[];for(let n of[-1,1]){let a=A0(e,.8200000000000001,.22,432+n);a.position.set(n*.36,.8,0),t.add(a),r.push(a);let o=Pg(.16,.55);o.position.set(n*.36,0,0),t.add(o),i.push(o)}return{body:t,legs:r,legPhase:[0,Math.PI],flames:i,spinner:null,hover:0,height:2.4,stride:2.6}}var F0=class{root=new R;rigs;rig;walkPhase=0;walkWeight=0;yaw=0;hop=-1;serial=-1;constructor(){this.rigs={pip:j0(),strider:M0(),crawler:N0(),hauler:P0()};for(let e of Object.keys(this.rigs))this.rigs[e].body.visible=!1,this.root.add(this.rigs[e].body);this.rig=this.rigs.pip,this.root.visible=!1}get height(){return this.rig.height}bump(){this.hop=0}update(e,t,n){if(!n.active){this.root.visible=!1;return}n.serial!==this.serial&&(this.serial=n.serial,this.rig.body.visible=!1,this.rig=this.rigs[n.kind],this.rig.body.visible=!0,this.yaw=n.yaw,this.walkWeight=0);let r=this.rig;this.root.visible=!0,this.root.position.set(n.x,0,n.z),this.yaw=pl(this.yaw,n.yaw,8,e),this.root.rotation.y=this.yaw;let i=0,a=0,o=1;if(n.state===`landing`){let e=ml(n.stateTime/Ul,0,1);i=k0*(1-e)**3,a=1-e*.6,e>.92&&(o=1-Math.sin((e-.92)/.08*Math.PI)*.14)}else if(n.state===`leaving`){let e=n.stateTime;if(e<.3)o=1-Math.sin(e/.3*Math.PI*.5)*.12,a=e/.3;else{let t=ml((e-.3)/(Wl-.3),0,1);i=k0*t**2.2,a=1,o=1+Math.min(.1,t*.4),n.happy&&(this.root.rotation.y=this.yaw+t*t*6)}}else if(this.hop>=0){this.hop+=e;let t=this.hop/.28;t>=1?this.hop=-1:i=Math.sin(t*Math.PI)*.18}this.walkWeight=dl(this.walkWeight,+!!n.moving,8,e),this.walkPhase+=e*r.stride*(.3+this.walkWeight);let s=this.walkWeight;for(let e=0;e<r.legs.length;e++)r.legs[e].rotation.x=Math.sin(this.walkPhase+r.legPhase[e])*.45*s;let c=r.hover>0?r.hover+Math.sin(t*2.6+n.serial)*.06:Math.abs(Math.cos(this.walkPhase))*.04*s+Math.sin(t*2+n.serial)*.012,l=n.state===`waiting`&&n.patience<n.patienceMax*.25?Math.sin(t*40)*.025:0;r.body.position.set(l,i+c,0),r.body.scale.set(2-o,o,2-o),r.body.rotation.x=n.moving?.06:0,r.spinner&&(r.spinner.rotation.y+=e*(8+a*14));let u=.8+Math.sin(t*47+n.serial)*.12+Math.sin(t*71)*.08;for(let e of r.flames){e.visible=a>.02||r.hover>0;let t=r.hover>0?.35+a*.9:a;e.scale.set(t*.9+.1,t*u,t*.9+.1)}}},I0=el,L0=(()=>{let e=[];for(let t=0;t<6;t++)e.push([1.55,1.07,-1.25+t*.5]);for(let t=0;t<6;t++)e.push([.72,1.38,-1.25+t*.5]);for(let t=0;t<6;t++)e.push([.72,1.86,-1.25+t*.5]);return e})(),R0=[.1,1.55,1.7],z0=[-.6,3.35,0];function B0(e){let t=new J(new U(300+e)),n=e>=2?.55:0;t.add(W(3.9,.2,3.9,.05),`joint`,{color:V.joint,top:V.jointLight,ao:.7},q(0,.1,0)),t.add(W(3.7,.06,3.7,.02),`paint`,Y(I0,{chip:void 0,jitter:.02}),q(0,.23,0));for(let e=-3;e<=3;e++)t.add(W(.04,.012,3.5,.004),`joint`,V.jointLight,q(e*.5,.265,0));let r=2.1+n;t.add(W(1.75,r,3.5,.06),`paint`,Y(I0),q(-.95,.26+r/2,0)),t.add(W(1.8,.28,3.56,.05),`paint`,X(I0),q(-.95,.26+r-.14,0)),t.add(W(1.95,.12,3.7,.04),`joint`,V.joint,q(-.95,.26+r+.06,0));for(let e=0;e<2;e++)t.add(W(.75,r-.6,.03,.015),`paint`,Y(I0,{chip:void 0}),q(-1.35+e*.82,.26+(r-.6)/2+.15,1.765));for(let e of[-1.35,-.55])t.add(G(.2,.2,.06,14),`joint`,V.jointDark,q(e,1.55+n,1.78,Od,0,0)),t.add(G(.15,.15,.04,14),`glow`,0xffc98a,q(e,1.55+n,1.8,Od,0,0));Bd(t,[[-1.78,.6,1.77],[-.14,.6,1.77],[-1.78,.6+r-.6,1.77],[-.14,.6+r-.6,1.77]],`z`);for(let e of[1.25,1.73])t.add(W(.55,.05,3.2,.015),`steel`,V.steel,q(.72,e,0));for(let e of[-1.55,1.55])t.add(G(.03,.03,1.7,6),`steel`,V.steelDark,q(.72,1.1,e));t.add(W(.62,.78,3.4,.05),`paint`,Y(I0),q(1.55,.65,0)),t.add(W(.72,.08,3.5,.03),`paint`,X(I0),q(1.55,1.02,0));for(let e=0;e<5;e++)t.add(W(.03,.04,3.1,.01),`joint`,V.jointDark,q(1.87,.42+e*.1,0));t.add(W(.36,.26,.4,.03),`joint`,V.joint,q(1.5,1.17,1.2)),t.add(W(.02,.14,.3,.01),`glow`,928290,q(1.69,1.22,1.2)),zd(t,`88`,q(1.7,1.22,1.2,0,Math.PI/2,0),.1,`glow`,0x9dff7a,.006);let i=.26+r;for(let e=0;e<8;e++){let n=-1.75+(e+.5)*.4375,r=e%2==0?X(I0,{chip:void 0}):Y(I0,{chip:void 0,ao:1});t.add(W(2.1,.05,.4375,.012),`paint`,r,q(.95,i-.35,n,0,0,-.32))}for(let e=0;e<8;e++){let n=-1.75+(e+.5)*.4375;t.add(W(.05,.16,.3775,.01),`paint`,e%2==0?X(I0):Y(I0),q(1.96,i-.75,n))}for(let e of[-1.65,1.65])t.add(G(.035,.035,i-.6,8),`steel`,V.steel,q(1.92,.26+(i-.6)/2,e));t.add(W(.7,1,.5,.04),`paint`,X(I0),q(.1,.76,1.95)),t.add(G(.38,.18,.4,10),`steel`,V.steel,q(R0[0],1.38,R0[2]+.25)),t.add(Ed(.38,.035,6,14),`joint`,V.joint,q(R0[0],1.58,R0[2]+.25,Math.PI/2,0,0));for(let e=0;e<3;e++)t.add(W(.5,.03,.02,.005),`joint`,V.jointDark,q(.1,.5+e*.12,2.205));let a=.26+r+.12;t.add(G(.035,.05,1.1,6),`steel`,V.steelDark,q(-1.55,a+.55,-1.3)),t.add(K(.07,1),`glow`,V.glowRed,q(-1.55,a+1.12,-1.3)),t.add(G(.3,.3,.22,12),`joint`,V.joint,q(-1.2,a+.11,.95)),t.add(G(.24,.24,.05,12),`steel`,V.steel,q(-1.2,a+.23,.95)),t.add(W(.5,.3,.5,.04),`joint`,V.joint,q(z0[0],a+.15,z0[2])),e>=1&&t.add(W(.06,.08,3.4,.01),`glow`,0xffb347,q(1.88,.3,0)),e>=3&&(t.add(G(.05,.05,.5,6),`steel`,V.steel,q(-.4,a+.25,-1.2)),t.add(G(.45,.08,.16,12),`paint`,Y(I0,{chip:void 0}),q(-.4,a+.55,-1.2,.6,0,.3))),e>=4&&(t.add(W(.6,1.2,.6,.05),`paint`,Y(I0),q(-1.4,a+.6,0)),t.add(W(.66,.16,.66,.04),`paint`,X(I0),q(-1.4,a+1.25,0)),t.add(K(.12,1),`glow`,9434111,q(-1.4,a+1.45,0)));let o=new J(new U(399));o.add(G(.55,.55,.12,20),`paint`,X(I0,{chip:void 0}),q(0,0,0,Od,0,0)),o.add(Ed(.55,.05,6,24),`glow`,0xffd27a,q(0,0,0)),o.add(G(.38,.38,.14,20),`paint`,Y(I0,{chip:void 0}),q(0,0,0,Od,0,0)),o.add(W(.06,.46,.16,.01),`joint`,V.jointDark,q(0,0,0)),o.add(Ed(.2,.045,5,12),`joint`,V.jointDark,q(0,0,0,0,0,0)),o.add(G(.04,.04,.4,6),`steel`,V.steelDark,q(0,-.75,0));let s=o.build();return s.position.set(z0[0],a+.3+.95,z0[2]),{body:t.build(),sign:s}}var V0=new L,H0=new z,U0=new z(0xff9a4a),W0=new z(0x9dff7a),G0={pip:.5,strider:.42,crawler:.62,hauler:.75},K0=class{game;farmView;world;root=new R;shopGroup=new R;body=null;sign=null;shownLevel=-1;crates;shelfVersion=-1;crateCrops=[];pad;padMat;padPulse=0;customers=[];colliders=[];wasLanding;onLanded=null;constructor(e,t,n){this.game=e,this.farmView=t,this.world=n;let r=e.layout.shop;this.shopGroup.position.set(r.x,0,r.z),this.root.add(this.shopGroup),n.boxes.push({x:r.x,z:r.z,hw:r.half-.05,hd:r.half-.05});let i=new J(new U(310));i.add(W(.36,.22,.4,.03),`paint`,{color:0xffffff,bevel:0xf4efe6,bottom:0xb9b2a6,jitter:.04});let a=i.build().children[0].geometry;this.crates=new ti(a,nl.paint,L0.length),this.crates.count=0,this.crates.castShadow=!0,this.crates.frustumCulled=!1,this.shopGroup.add(this.crates),this.padMat=new jr({color:0xffffff}),this.pad=new Ur(new vi(.85,1,40),this.padMat),this.pad.rotation.x=-Math.PI/2,this.pad.position.set(e.layout.deliveryPad.x,.03,e.layout.deliveryPad.z),this.root.add(this.pad);let o=new Ur(new vi(.3,.38,24),this.padMat);o.position.z=.001,this.pad.add(o);for(let e=0;e<10;e++){let e=new F0;this.customers.push(e),this.root.add(e.root),this.colliders.push({x:0,z:0,r:0})}this.wasLanding=new Uint8Array(10)}hopper(){let e=this.game.layout.shop;return[e.x+R0[0],R0[1],e.z+R0[2]]}onDelivered(e,t,n,r){let[i,a,o]=this.hopper();this.farmView.fly(e,t,n,r,i,a,o,0,.9,.5),this.padPulse=1}onServed(e,t){let n=this.game.layout.shop,r=this.crateCrops.indexOf(t);r<0&&(r=0);let[i,a,o]=L0[r],s=this.customers[this.game.customers.pool.indexOf(e)],c=s?s.height*.55:1;this.farmView.fly(t,n.x+i,a+.2,n.z+o,e.x,c,e.z,0,.7,.5),s?.bump()}syncShop(){let e=this.game.shop.level;if(e===this.shownLevel)return;this.shownLevel=e;for(let e of[this.body,this.sign])e&&(this.shopGroup.remove(e),e.traverse(e=>e.geometry?.dispose()));let t=B0(e);this.body=t.body,this.sign=t.sign,this.shopGroup.add(this.body,this.sign)}syncShelf(){let e=this.game.shop.shelf;if(e.version===this.shelfVersion)return;this.shelfVersion=e.version;let t=0;this.crateCrops.length=0;for(let n of e.slots){if(t>=L0.length)break;if(n.count===0||!n.crop)continue;let[r,i,a]=L0[t],o=.55+.45*(n.count/e.stack);V0.makeScale(1,o,1).setPosition(r,i+.11*o,a),this.crates.setMatrixAt(t,V0),this.crates.setColorAt(t,H0.setHex(_l[n.crop].color)),this.crateCrops.push(n.crop),t++}this.crates.count=t,this.crates.instanceMatrix.needsUpdate=!0,this.crates.instanceColor&&(this.crates.instanceColor.needsUpdate=!0)}update(e,t){this.syncShop(),this.syncShelf(),this.sign&&(this.sign.rotation.y=t*.6),this.padPulse=Math.max(0,this.padPulse-e*3);let n=this.game.onPad;H0.copy(n?W0:U0).multiplyScalar(tl*(.45+.15*Math.sin(t*3)+this.padPulse*.5)),this.padMat.color.copy(H0);let r=1+this.padPulse*.06;this.pad.scale.set(r,r,1);let i=this.game.customers.pool,a=this.world.dynamic;a.length=0;for(let n=0;n<i.length;n++){let r=i[n];this.customers[n].update(e,t,r);let o=r.active&&r.state===`landing`;if(this.wasLanding[n]&&r.active&&r.state===`waiting`&&this.onLanded?.(r.x,r.z,r.kind),this.wasLanding[n]=+!!o,r.active&&r.state===`waiting`){let e=this.colliders[n];e.x=r.x,e.z=r.z,e.r=G0[r.kind],a.push(e)}}}},q0=96,J0=.5,Y0=60,X0=.12,Z0=9.8,Q0=.9,$0=1.4,ev=1.7,tv=new z(7332863),nv=new z(3752026),rv=new z(7332863).multiplyScalar(.55),iv=new z(4877567).multiplyScalar(.28),av=new L,ov=new yt,sv=new Qt,cv=new I,lv=new I,uv=new z;function dv(e){let t=e-1;return 1+2.9*t*t*t+1.9*t*t}function fv(){let e=new J(new U(1704)),t=2.04,n=.05;for(let r of[-1,1])e.add(W(t,.03,n,.01),`glow`,0xffffff,q(0,.02,t/2*r)),e.add(W(n,.03,t,.01),`glow`,0xffffff,q(t/2*r,.02,0));return e.build(!1)}function pv(e,t,n,r){let i=new ti(e,kg(t,n),r);return i.instanceMatrix.setUsage(qe),i.instanceColor=new qr(new Float32Array(r*3),3),i.frustumCulled=!1,i.count=0,i.visible=!1,i}var mv=class{game;particles;root=new R;base;head;headLed;frames=new Xh(fv(),q0,!1).setDynamic();wet;soil;ring;cap;angle;spin;pop;acc;bedWet=new Float32Array(q0);shown=0;rng=new U(1705);hoverSpot=-1;previewSpot=-1;ringRadius=3;ringAlpha=0;ringX=0;ringZ=0;constructor(e,t){this.game=e,this.particles=t,this.cap=Math.max(1,e.layout.sprinklerSpots.length);let n=this.cap;this.base=new Xh(qh(),n).setDynamic();let r=Jh(),i=new R;for(let e of[...r.children])e.material===nl.glow&&i.add(e);this.head=new Xh(r,n).setDynamic(),this.headLed=new Xh(i,n,!1).setDynamic();for(let e=0;e<n;e++)this.headLed.writeColor(e,nv);for(let e=0;e<q0;e++)this.frames.writeColor(e,rv);this.wet=pv(Eg([[.001,1],[.5,.8],[.8,.35],[1,0]],32),V.wet,.42,n),this.soil=pv(Ag(1.62,1.62,.2),V.wet,.55,q0),this.ring=new Ur(Dg(.9,.975,1.02,96),kg(new z(7332863).multiplyScalar(1.6),.85)),this.ring.visible=!1,this.ring.renderOrder=2,this.wet.renderOrder=1,this.soil.renderOrder=1,this.base.addTo(this.root),this.head.addTo(this.root),this.headLed.addTo(this.root),this.frames.addTo(this.root),this.root.add(this.wet,this.soil,this.ring),this.angle=new Float32Array(n),this.spin=new Float32Array(n),this.pop=new Float32Array(n).fill(1),this.acc=new Float32Array(n);for(let e=0;e<n;e++)this.angle[e]=e*1.7;e.on(`sprinklersChanged`,()=>this.sync(!1)),this.sync(!0)}sync(e){let t=this.game.sprinklers;t.length<this.shown&&(this.shown=0);for(let n=this.shown;n<t.length&&n<this.cap;n++)if(this.pop[n]=+!!e,!e){let e=this.game.layout.sprinklerSpots[t[n]];this.particles.dust(e.x,e.z,.5,10)}this.shown=t.length}pick(e,t,n){let r=this.game,i=n?Q0:$0,a=-1,o=i*i;for(let n of r.sprinklers){let i=r.layout.sprinklerSpots[n],s=(i.x-e)**2+(i.z-t)**2;s<o&&(o=s,a=n)}this.hoverSpot=a}active(e,t){let n=this.game.farm;for(let r of this.game.layout.sprinklerSpots[e].beds){if(r.d>t)break;if(r.bed<n.owned&&n.beds[r.bed].state===`growing`)return!0}return!1}update(e,t){let n=this.game,r=n.layout.sprinklerSpots,i=n.sprinklerRange,a=n.sprinklers,o=Math.min(a.length,this.cap),s=this.wet.instanceMatrix.array,c=this.wet.instanceColor.array,l=Y0*this.particles.density;for(let n=0;n<o;n++){let o=r[a[n]],u=this.active(a[n],i);this.spin[n]+=(+!!u-this.spin[n])*Math.min(1,e*2.5),this.angle[n]-=e*1.6*this.spin[n],this.pop[n]<1&&(this.pop[n]=Math.min(1,this.pop[n]+e/J0));let d=.05+.95*dv(this.pop[n]);av.makeScale(d,d,d).setPosition(o.x,0,o.z),this.base.writeMatrix(n,av);let f=Math.sin(t*2.3+n)*.04*this.spin[n];if(ov.setFromEuler(sv.set(0,this.angle[n],f)),av.compose(cv.set(o.x,Hh*d,o.z),ov,lv.setScalar(d)),this.head.writeMatrix(n,av),this.headLed.writeMatrix(n,av),u?uv.copy(tv).multiplyScalar(.55+.45*Math.max(0,Math.sin(t*6+n*.9))):uv.copy(nv),this.headLed.writeColor(n,uv),av.makeScale(ev,1,ev).setPosition(o.x,.015,o.z),av.toArray(s,n*16),c[n*3]=this.spin[n]*d,this.spin[n]>.5&&this.pop[n]>=1){this.acc[n]+=l*e*this.spin[n];let r=this.rng;for(;this.acc[n]>=1;){--this.acc[n];let e=r.next()*3|0,a=Gh[e]-this.angle[n]+r.range(-.04,.04),s=Math.cos(a),c=Math.sin(a),l=.5+.5*Math.sin(t*.9+e*2.09+n*1.3),u=Math.max(.6,i*(.3+.7*l)+r.range(-.2,.2)),d=Hh+Wh+.02,f=.3+.11*u,p=(X0-d+.5*Z0*f*f)/f,m=(u-Uh)/f;this.particles.drop(o.x+s*Uh,d,o.z+c*Uh,s*m,p,c*m,f,r.range(1.5,2.1))}}else this.acc[n]=0}this.base.commit(o),this.head.commit(o),this.headLed.commit(o),this.wet.count=o,this.wet.visible=o>0,o>0&&(this.wet.instanceMatrix.needsUpdate=!0,this.wet.instanceColor.needsUpdate=!0);let u=n.farm,d=Math.min(u.owned,q0),f=this.soil.instanceMatrix.array,p=this.soil.instanceColor.array,m=0;for(let t=0;t<d;t++){let n=u.beds[t],r=n.sprinkled&&n.state===`growing`?1:0,i=this.bedWet[t];this.bedWet[t]=r>i?Math.min(1,i+e*1.2):Math.max(0,i-e*.12),this.bedWet[t]<.01||(av.makeTranslation(n.slot.x,qd+.006,n.slot.z),av.toArray(f,m*16),p[m*3]=this.bedWet[t],m++)}this.soil.count=m,this.soil.visible=m>0,m>0&&(this.soil.instanceMatrix.needsUpdate=!0,this.soil.instanceColor.needsUpdate=!0);let h=this.previewSpot>=0?this.previewSpot:this.hoverSpot,g=0;if(h>=0&&r[h]){let n=r[h];this.ringX=n.x,this.ringZ=n.z,this.ringRadius=i,this.ringAlpha=Math.min(1,this.ringAlpha+e*6);let a=this.previewSpot>=0;for(let e of n.beds){if(e.d>i)break;if(e.bed>=d)continue;let n=u.beds[e.bed];av.makeTranslation(n.slot.x,0,n.slot.z),this.frames.writeMatrix(g,av),this.frames.writeColor(g++,a&&n.sprinkled?iv:uv.copy(rv).multiplyScalar(.8+.2*Math.sin(t*5)))}}else this.ringAlpha=Math.max(0,this.ringAlpha-e*5);if(this.frames.commit(g),this.ring.visible=this.ringAlpha>.01,this.ring.visible){let e=this.ringRadius*(.97+.03*this.ringAlpha);this.ring.position.set(this.ringX,.05,this.ringZ),this.ring.scale.set(e,1,e),this.ring.material.opacity=.85*this.ringAlpha}}},hv=class{cell;cells=new Map;maxR=0;constructor(e=4){this.cell=e}key(e,t){return(e+1024)*2048+(t+1024)}clear(){for(let e of this.cells.values())e.length=0;this.maxR=0}add(e){let t=this.key(Math.floor(e.x/this.cell),Math.floor(e.z/this.cell)),n=this.cells.get(t);n||(n=[],this.cells.set(t,n)),n.push(e),e.r>this.maxR&&(this.maxR=e.r)}query(e,t,n,r){let i=n+this.maxR,a=Math.floor((e-i)/this.cell),o=Math.floor((e+i)/this.cell),s=Math.floor((t-i)/this.cell),c=Math.floor((t+i)/this.cell);for(let e=a;e<=o;e++)for(let t=s;t<=c;t++){let n=this.cells.get(this.key(e,t));if(n)for(let e=0;e<n.length;e++)r.push(n[e])}}},gv=7,_v={low:.35,medium:.66,high:1},vv={low:1,medium:2,high:2},yv=84,bv=3.6,xv=7.5,Sv=12,Cv=Math.PI*(3-Math.sqrt(5)),wv=16,Tv=260;function Ev(){let e=new U(777),t=[],n=[],r=(n,r,i,a,o,s,c,l)=>{let u=s*e.range(1.8,3);for(let d=0;d<c;d++){let c=e.range(-1,1),d=1-c*c,f=e.next()**1.4*d,p=s*e.range(.65,1.1)*(1-f*.4)*(.6+.4*d),m=o+f*s*1.9,h=m+p*.82;h>l&&(m-=h-l);let g=n===0?1.7:1;t.push({angle:i,tangent:c*u,radial:Math.max(0,a+e.range(-.6,.8)*s),y:m,r:p,phase:e.range(0,H),shade:ml((1-f)*.5+e.range(-.05,.1),0,1),layer:n,order:r,priority:p*g+e.range(0,.5)})}},i=Math.ceil(H*yv/bv);for(let t=0;t<i;t++)r(0,t,t*Cv%H,e.range(.3,2.5),e.range(-3.2,-2.2),e.range(1.5,2.4),e.int(8,12),.8);let a=Math.ceil(H*96/xv);for(let t=0;t<a;t++){let n=e.range(4,22);r(1,t,(t*Cv+1.1)%H,n,e.range(-7,-3)+n*.12,e.range(3,5.5),e.int(14,22),gv)}for(let t=0;t<520;t++){let t=e.range(5.5,11);n.push({angle:e.range(0,H),tangent:0,radial:Math.sqrt(e.next())*Tv,y:e.range(-18,-11),r:t,phase:e.range(0,H),shade:e.range(.2,.5),layer:2,order:0,priority:t*.9+e.range(0,.5)})}return{wall:t,sea:n}}function Dv(e){return e.layer===0?e.order*bv/H:e.order*xv/H-Sv}var Ov=`
  attribute vec4 aPuff;  // vinkel, radial, højde, radius
  attribute vec4 aMeta;  // fase, selvskygge, lag, tangent-forskydning (m)
  attribute float aOrder;
  uniform float uTime;
  uniform float uSpin;
  uniform float uIslandBase;
  uniform vec3 uPhases;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vShade;

  // Samme kantkurve som IslandShape.outlineRadius — banken følger øens bugtninger
  float outline(float a) {
    return uIslandBase + 0.9 * (0.5 * sin(3.0 * a + uPhases.x) + 0.3 * sin(5.0 * a + uPhases.y) + 0.2 * sin(9.0 * a + uPhases.z));
  }

  void main() {
    float layer = aMeta.z;
    float s = aPuff.w;
    float a;
    float r;
    if (layer > 1.5) {
      a = aPuff.x + uTime * uSpin * 0.5;
      r = aPuff.y;
    } else {
      float extra = layer > 0.5 ? 2.0 : 0.0;
      float a0 = aPuff.x + uTime * uSpin;
      a = a0 + aMeta.w / max(uIslandBase + aPuff.y + extra, 4.0);
      r = outline(a) + aPuff.y + extra;
      // Klynger glider ind i hullerne, når omkredsen vokser (gyldent-snit-rækkefølge)
      float n = layer > 0.5 ? ${H.toFixed(5)} * (uIslandBase + ${Sv.toFixed(1)}) / ${xv.toFixed(1)}
                            : ${H.toFixed(5)} * uIslandBase / ${bv.toFixed(1)};
      s *= clamp(n - aOrder, 0.0, 1.0);
    }
    float bob = sin(uTime * 0.4 + aMeta.x) * min(0.35, s * 0.06);
    vec3 center = vec3(cos(a) * r, aPuff.z + bob, sin(a) * r);
    vec3 p = position * vec3(s, s * 0.82, s) + center;
    vNormal = normalize(normal * vec3(1.0, 1.22, 1.0));
    vWorldPos = p;
    vShade = aMeta.y;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`,kv=`
  uniform vec3 uSunDir;
  uniform vec3 uLit;
  uniform vec3 uMid;
  uniform vec3 uShadow;
  uniform vec3 uWarm;
  uniform vec3 uFog;
  uniform vec3 uDeep;
  uniform float uFogNear;
  uniform float uFogFar;
  uniform float uSoft;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vShade;

  void main() {
    vec3 v = normalize(cameraPosition - vWorldPos);
    // Bløde facetter: blanding af flad (afledt) normal og glat normal, som den facetterede sky-reference
    vec3 fn = normalize(cross(dFdx(vWorldPos), dFdy(vWorldPos)));
    fn *= sign(dot(fn, v) + 1e-4);
    vec3 n = normalize(mix(normalize(vNormal), fn, 0.65));
    // Wrap-lys: blød overgang fra lys til lavendel skyggeside
    float wrap = clamp(dot(n, uSunDir) * 0.5 + 0.5, 0.0, 1.0);
    float occl = 1.0 - vShade * 0.6;
    // Tre toner: blå-lavendel skygge → lavendel krop → lys, varm top
    float body = smoothstep(0.15, 0.7, wrap) * occl;
    float top = smoothstep(0.72, 1.0, wrap) * occl;
    vec3 col = mix(mix(uShadow, uMid, body), uLit, top);
    // Varm lyserød kant mod solen (som i sky-referencen)
    col += uWarm * pow(wrap, 8.0) * 0.35 * occl;
    // Fresnel-sølvkant på lyssiden
    float fres = 1.0 - clamp(dot(n, v), 0.0, 1.0);
    col = mix(col, uLit, pow(fres, 3.0) * 0.18 * wrap);
    // Bunden flyder ud i dybet
    float h = smoothstep(-16.0, 2.0, vWorldPos.y);
    col = mix(uDeep, col, 0.4 + 0.6 * h);
    float dist = length(cameraPosition - vWorldPos);
    col = mix(col, uFog, smoothstep(uFogNear, uFogFar, dist));
    // Bløde kanter via alpha-to-coverage (kun med MSAA)
    float alpha = uSoft > 0.5 ? 1.0 - smoothstep(0.6, 0.97, fres) : 1.0;
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Av=class{root=new R;material;wall;seaPuffs;sectors=[];sea=null;islandBase;islandTarget;detail=2;constructor(e,t,n){let{wall:r,sea:i}=Ev();this.wall=r,this.seaPuffs=i,this.islandBase=n,this.islandTarget=n,this.material=new ki({vertexShader:Ov,fragmentShader:kv,uniforms:{uTime:{value:0},uSpin:{value:.004},uIslandBase:{value:n},uPhases:{value:t.slice()},uSunDir:{value:e.clone()},uLit:{value:new z(V.cloudLit)},uMid:{value:new z(V.cloudMid)},uShadow:{value:new z(V.cloudShadow)},uWarm:{value:new z(V.cloudWarm)},uFog:{value:new z(V.fog)},uDeep:{value:new z(V.skyDeep)},uFogNear:{value:30},uFogFar:{value:120},uSoft:{value:0}}}),this.root.matrixAutoUpdate=!1,this.build(1,2)}build(e,t){for(let e of this.sectors)e.mesh.geometry.dispose(),this.root.remove(e.mesh);this.sectors.length=0,this.sea&&(this.sea.geometry.dispose(),this.root.remove(this.sea)),this.detail=t;let n=new hi(1,t),r=t=>{let n=[...t].sort((e,t)=>t.priority-e.priority);return n.slice(0,Math.ceil(n.length*e))},i=Array.from({length:wv},()=>[]);for(let e of r(this.wall))i[Math.floor(e.angle/H*wv)%wv].push(e);i.forEach((e,t)=>{e.sort((e,t)=>Dv(e)-Dv(t));let r=this.geometry(n,e),i=new Ur(r,this.material);i.matrixAutoUpdate=!1;let a=new dr(new I,1);r.boundingSphere=a,this.sectors.push({mesh:i,appear:Float32Array.from(e,Dv),sphere:a,mid:(t+.5)/wv*H,a0:t/wv*H,a1:(t+1)/wv*H}),this.root.add(i)});let a=new hi(1,1),o=new Ur(this.geometry(a,r(this.seaPuffs)),this.material);o.frustumCulled=!1,o.matrixAutoUpdate=!1,this.sea=o,this.root.add(o),this.updateSectors(0,0,0,1e3)}geometry(e,t){let n=new Float32Array(t.length*4),r=new Float32Array(t.length*4),i=new Float32Array(t.length);t.forEach((e,t)=>{n.set([e.angle,e.radial,e.y,e.r],t*4),r.set([e.phase,e.shade,e.layer,e.tangent],t*4),i[t]=e.order});let a=new _a;return a.setAttribute(`position`,e.getAttribute(`position`)),a.setAttribute(`normal`,e.getAttribute(`normal`)),a.setAttribute(`aPuff`,new qr(n,4)),a.setAttribute(`aMeta`,new qr(r,4)),a.setAttribute(`aOrder`,new qr(i,1)),a.instanceCount=t.length,a}updateSectors(e,t,n,r){let i=this.islandBase,a=e*this.material.uniforms.uSpin.value,o=i+11;for(let e of this.sectors){let s=e.appear.length;for(;s>0&&e.appear[s-1]>=i;)s--;e.mesh.geometry.instanceCount=s;let c=1/0;for(let r=0;r<=2;r++){let o=e.a0+(e.a1-e.a0)*r/2+a;c=Math.min(c,Math.hypot(Math.cos(o)*(i-2)-t,Math.sin(o)*(i-2)-n))}let l=(i-2)*Math.sin(Math.PI/wv);e.mesh.visible=s>0&&c-l-18<r;let u=e.mid+a;e.sphere.center.set(Math.cos(u)*o,-2,Math.sin(u)*o),e.sphere.radius=o*Math.sin(Math.PI/wv)+40}}setQuality(e,t){this.build(_v[e],vv[e]),this.material.alphaToCoverage=t,this.material.uniforms.uSoft.value=+!!t,this.material.needsUpdate=!0}setIslandBase(e){this.islandTarget=e}get visibleCount(){let e=0;for(let t of this.sectors)t.mesh.visible&&(e+=t.mesh.geometry.instanceCount);return e}get facetDetail(){return this.detail}update(e,t,n,r,i,a){this.islandBase=dl(this.islandBase,this.islandTarget,2.2,e);let o=this.material.uniforms;o.uTime.value=t,o.uIslandBase.value=this.islandBase,o.uFogNear.value=n.near,o.uFogFar.value=n.far,this.updateSectors(t,r,i,a*1.3+10)}};function jv(e,t=1){let n=new hi(1,t),r=n.getAttribute(`position`);for(let t=0;t<r.count;t++){let n=r.getX(t),i=r.getY(t),a=r.getZ(t),o=.78+Wm(Math.round(n*1e3),Math.round(i*1e3),Math.round(a*1e3)+e)*.42;r.setXYZ(t,n*o,i*o*.72,a*o)}return n.computeVertexNormals(),n}function Mv(e){let t=new J(new U(e));return t.add(jv(e),`ground`,{color:V.rock,top:V.moss,bottom:V.rockDark,jitter:.09,ao:.65}),t.build()}function Nv(){let e=new U(61),t=new J(e);for(let n=0;n<6;n++){let r=n/6*H+e.range(-.3,.3),i=e.range(.22,.42),a=e.pick([V.grass,V.grassDark,V.grassLight]);t.add(G(0,.045,i,3),`ground`,{color:a,ao:.5,jitter:.06},q(Math.cos(r)*.06,i/2,Math.sin(r)*.06,Math.sin(r)*.35,0,-Math.cos(r)*.35))}return t.build(!1)}function Pv(e){let t=new U(e&65535),n=new J(t);for(let e=0;e<4;e++){let r=e/4*H+t.range(-.4,.4),i=t.range(.18,.3);n.add(G(0,.035,i,3),`ground`,{color:V.grassDark,ao:.5},q(Math.cos(r)*.05,i/2,Math.sin(r)*.05,Math.sin(r)*.3,0,-Math.cos(r)*.3))}for(let r=0;r<4;r++){let i=t.range(0,H),a=t.range(.03,.12),o=r===0?V.petalWhite:e;n.add(K(t.range(.045,.065),0),`ground`,{color:o,jitter:.05},q(Math.cos(i)*a,t.range(.24,.36),Math.sin(i)*a))}return n.build(!1)}function Fv(){let e=new J(new U(71)),t={color:V.rust,top:V.orangeShade,jitter:.08,ao:.7,chip:{chance:.2,color:V.steelDark}};return e.add(G(.22,.26,.1,10),`joint`,V.joint,q(0,.05,0)),e.add(G(.11,.11,.8,10),`paint`,t,q(0,.48,0)),e.add(G(.15,.15,.06,10),`joint`,V.jointLight,q(0,.55,0)),e.add(K(.13,1),`paint`,t,q(0,.88,0)),e.add(G(.1,.1,.36,10),`paint`,t,q(.2,.88,0,0,0,Dd)),e.add(G(.16,.16,.06,10),`joint`,V.joint,q(.38,.88,0,0,0,Dd)),e.add(Ed(.1,.022,4,10),`paint`,{color:V.glowRed,jitter:.04},q(0,1.05,0,Math.PI/2,0,0)),e.add(G(.015,.015,.12,4),`steel`,V.steel,q(0,.99,0)),Bd(e,[[.18,.1,0],[-.18,.1,0],[0,.1,.18],[0,.1,-.18]],`y`,.02),e.build()}function Iv(){let e=new J(new U(81));return e.add(W(.5,.2,.5,.05),`joint`,{color:V.joint,ao:.7},q(0,.1,0)),e.add(W(.3,.1,.3,.03),`paint`,X(el),q(0,.25,0)),e.add(G(.035,.05,1.7,6),`steel`,V.steel,q(0,1.15,0)),e.add(W(.5,.03,.03,.008),`steel`,V.steelDark,q(0,1.55,0)),e.add(W(.03,.03,.36,.008),`steel`,V.steelDark,q(0,1.75,0)),e.add(G(.05,.05,.08,8),`joint`,V.jointDark,q(0,2.02,0)),e.add(K(.06,1),`glow`,V.glowRed,q(0,2.1,0)),e.build()}function Lv(){let e=new J(new U(91));e.add(W(.78,.62,.78,.05),`paint`,Y(el),q(0,.31,0)),e.add(W(.8,.1,.8,.02),`paint`,X(el),q(0,.42,0));for(let[t,n]of[[-.37,-.37],[.37,-.37],[.37,.37],[-.37,.37]])e.add(W(.08,.66,.08,.015),`joint`,V.joint,q(t,.32,n));return e.build()}function Rv(){let e=new J(new U(101));e.add(G(.28,.28,.72,12),`paint`,X(el,{ao:.75}),q(0,.36,0));for(let t of[.16,.56])e.add(G(.295,.295,.05,12),`steel`,V.steelDark,q(0,t,0));return e.add(G(.25,.25,.02,12),`joint`,V.joint,q(0,.725,0)),e.add(G(.05,.05,.03,6),`steel`,V.steel,q(.12,.74,0)),e.build()}function zv(){let e=new J(new U(111));return e.add(G(.05,.012,1,4),`ground`,{color:V.root,jitter:.08},q(0,-.5,0)),e.build(!1)}var Bv=new L,Vv=new yt,Hv=new Qt,Uv=new I,Wv=new I;function Gv(e,t,n,r,i,a,o,s=o,c=o){return new L().compose(Uv.set(e,t,n),Vv.setFromEuler(Hv.set(r,i,a)),Wv.set(o,s,c))}var Kv=class{shape;isReserved;root=new R;colliders=[];rockA=new V1(Mv(5));rockB=new V1(Mv(9));tufts=new V1(Nv(),!1);flowersA=new V1(Pv(V.petalLavender),!1);flowersB=new V1(Pv(V.petalYellow),!1);pipes=new Xh(Fv(),90);masts=new Xh(Iv(),60);crates=new Xh(Lv(),110);barrels=new Xh(Rv(),80);roots=new V1(zv(),!1);floaters=new Xh(Mv(13),12);floaterData=[];interior=[];constructor(e,t=()=>!1){this.shape=e,this.isReserved=t;for(let e of[this.pipes,this.masts,this.crates,this.barrels,this.floaters])e.addTo(this.root);for(let e of[this.rockA,this.rockB,this.tufts,this.flowersA,this.flowersB,this.roots])this.root.add(e.root);for(let e of this.floaters.meshes)e.frustumCulled=!1;this.generateInterior()}generateInterior(){let e=new U(4242),t=this.shape.maxOutline(Pl)-1,n=(n,r,i,a,o)=>{for(let s=0;s<r;s++){let r=Math.sqrt(e.next())*t,s=e.range(0,H),c=Math.cos(s)*r,l=Math.sin(s)*r;if(Km(c*.14+(n===`tuft`?0:30),l*.14,2)<i)continue;let u=e.range(a,o);if(this.isReserved(c,l,!0))continue;let d=new z().setScalar(e.range(.88,1.08)),f=n===`pebble`?-.03:0,p=n===`pebble`?u*.8:u*e.range(.85,1.25);this.interior.push({x:c,z:l,kind:n,matrix:Gv(c,f,l,0,e.range(0,H),0,u,p,u),tint:d})}};n(`tuft`,12e3,.47,.8,1.5),n(`flowerA`,3600,.55,.8,1.2),n(`flowerB`,3600,.57,.8,1.2),n(`pebble`,2200,.4,.07,.17)}setLevel(e){let t=new U(9e3+e*31),n=this.shape;this.colliders.length=0;let r=[],i=[],a=[],o=[],s=(e,n=1)=>{let s=t.chance(.5);(s?r:i).push(e),(s?a:o).push(new z().setScalar(n))},c=[],l=[],u=[],d=[],f=[],p=Math.round(n.maxOutline(e)*1.7);for(let r=0;r<p;r++){let i=(r+t.range(-.35,.35))/p*H,a=n.outlineRadius(i,e)-t.range(.6,1.25),o=Math.cos(i)*a,f=Math.sin(i)*a,m=t.next();if(!this.isReserved(o,f,!1)){if(m<.56){let e=t.range(.3,.75);if(s(Gv(o,-.08*e,f,t.range(-.3,.3),t.range(0,H),t.range(-.3,.3),e),t.range(.85,1.1)),this.colliders.push({x:o,z:f,r:e*.8}),t.chance(.5)){let n=i+t.range(-.06,.06),r=a+t.range(-.4,.3);s(Gv(Math.cos(n)*r,-.03,Math.sin(n)*r,0,t.range(0,H),0,e*.45),.95)}}else if(m<.68)c.push(Gv(o,0,f,0,t.range(0,H),0,t.range(.85,1.15))),this.colliders.push({x:o,z:f,r:.32});else if(m<.76)l.push(Gv(o,0,f,0,t.range(0,H),0,t.range(.85,1.1))),this.colliders.push({x:o,z:f,r:.32});else if(m<.88){if(u.push(Gv(o,0,f,0,t.range(0,H),0,t.range(.85,1.1))),this.colliders.push({x:o,z:f,r:.55}),t.chance(.4)){let e=i+.06;u.push(Gv(Math.cos(e)*a,0,Math.sin(e)*a,0,t.range(0,H),0,.7))}}else d.push(Gv(o,0,f,t.range(-.05,.05),t.range(0,H),0,1)),this.colliders.push({x:o,z:f,r:.34})}}let m=Math.round(p*1.3);for(let r=0;r<m;r++){let r=t.range(0,H),i=n.outlineRadius(r,e),a=t.range(.28,.7),o=i-.25+a*.3;s(Gv(Math.cos(r)*o,t.range(-1.9,-.75),Math.sin(r)*o,t.range(0,H),t.range(0,H),t.range(0,H),a),t.range(.75,.95))}let h=Math.round(p*.7);for(let r=0;r<h;r++){let r=t.range(0,H),i=n.outlineRadius(r,e),a=t.range(.4,.82),o=t.range(.45,1.1)*(i/12),c=-3.2-(.84-a)*7.2-o*.3;s(Gv(Math.cos(r)*i*a,c,Math.sin(r)*i*a,t.range(0,H),t.range(0,H),t.range(0,H),o,o*1.3,o),t.range(.6,.8))}let g=Math.round(p*2.2);for(let r=0;r<g;r++){let r=t.range(0,H),i=n.outlineRadius(r,e)-t.range(.02,.25),a=t.range(.4,1.5);f.push(Gv(Math.cos(r)*i,t.range(-.5,-.3),Math.sin(r)*i,Math.sin(r)*.25,0,-Math.cos(r)*.25,t.range(.7,1.2),a,t.range(.7,1.2)))}this.rockA.set(r,a),this.pipes.set(c),this.masts.set(l),this.crates.set(u),this.barrels.set(d),this.roots.set(f);let _=t=>{let r=[],i=[];for(let a of this.interior){if(a.kind!==t)continue;let o=Math.hypot(a.x,a.z);o<1.8||o>n.walkRadius(Math.atan2(a.z,a.x),e)-.25||(r.push(a.matrix),i.push(a.tint))}return{m:r,c:i}},v=_(`tuft`);this.tufts.set(v.m,v.c);let y=_(`flowerA`);this.flowersA.set(y.m,y.c);let b=_(`flowerB`);this.flowersB.set(b.m,b.c);let x=_(`pebble`);this.rockB.set([...i,...x.m],[...o,...x.c]),this.floaterData.length=0;let S=[],C=(n.maxOutline(e)+n.minOutline(e))/2;for(let e=0;e<10;e++){let n=e/10*H+t.range(-.25,.25),r=C*t.range(.7,1.35)+1.5,i={x:Math.cos(n)*r,z:Math.sin(n)*r,y:t.range(-8,-3.5),s:t.range(.3,.85),rx:t.range(0,H),ry:t.range(0,H),phase:t.range(0,H)};this.floaterData.push(i),S.push(Gv(i.x,i.y,i.z,i.rx,i.ry,0,i.s))}this.floaters.set(S)}update(e){for(let t=0;t<this.floaterData.length;t++){let n=this.floaterData[t];Uv.set(n.x,n.y+Math.sin(e*.6+n.phase)*.35,n.z),Vv.setFromEuler(Hv.set(n.rx,n.ry+e*.08,0)),Wv.setScalar(n.s),Bv.compose(Uv,Vv,Wv),this.floaters.setMatrixAt(t,Bv)}}},qv=`
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = p.xyww; // altid på far-planet
  }
`,Jv=`
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uDeep;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    vec3 col = d.y > 0.0
      ? mix(uHorizon, uTop, pow(d.y, 0.7))
      : mix(uHorizon, uDeep, pow(-d.y, 0.55));
    // Svag varm dis omkring solen
    col += uSunColor * pow(max(dot(d, uSunDir), 0.0), 10.0) * 0.18;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Yv=class{mesh;constructor(e){let t=new ki({vertexShader:qv,fragmentShader:Jv,uniforms:{uTop:{value:new z(V.skyTop)},uHorizon:{value:new z(V.skyHorizon)},uDeep:{value:new z(V.skyDeep)},uSunDir:{value:e.clone()},uSunColor:{value:new z(V.sun)}},side:1,depthWrite:!1});this.mesh=new Ur(new yi(1,32,16),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.mesh.scale.setScalar(100)}update(e){this.mesh.position.copy(e.position)}},Xv=128,Zv=1.15,Qv=1.1,$v=.35,ey=[{r:e=>e-.1,y:-.1,color:`lip`,jitterR:0,jitterY:0},{r:e=>e+.02,y:-.36,color:`grassDark`,jitterR:.03,jitterY:.02},{r:e=>e-.04,y:-.62,color:`topsoil`,jitterR:.1,jitterY:.06},{r:e=>e-.12,y:-1.05,color:`band`,jitterR:.14,jitterY:.1},{r:e=>e-.08,y:-1.45,color:`dirt`,jitterR:.18,jitterY:.12},{r:e=>e-.32,y:-2.1,color:`rock`,jitterR:.25,jitterY:.2},{r:e=>e*.84,y:-3.2,color:`rock`,jitterR:.35,jitterY:.3},{r:e=>e*.64,y:-4.7,color:`rockDark`,jitterR:.45,jitterY:.4},{r:e=>e*.42,y:-6.4,color:`rockDark`,jitterR:.45,jitterY:.45},{r:e=>e*.2,y:-8.1,color:`deep`,jitterR:.35,jitterY:.4}],ty=-9.4,ny={lip:new z(V.grassLight),grassDark:new z(V.grassDark),topsoil:new z(V.dirtDark),band:new z(V.dirt),dirt:new z(V.dirtLight),rock:new z(V.rock),rockDark:new z(V.rockDark),deep:new z(V.rockDeep)},ry=new z(V.grass),iy=new z(V.grassDark),ay=new z(V.grassLight),oy=new z;function sy(e,t,n,r,i){let a=0,o=0;for(;a<n||o<i;)a<n&&(o>=i||(a+1)/n<=(o+1)/i)?(e.push(t+a%n,t+(a+1)%n,r+o%i),a++):(e.push(t+a%n,r+(o+1)%i,r+o%i),o++)}function cy(e,t){let n=e.maxOutline(t)-$v,r=Math.max(4,Math.ceil(n/Zv)),i=[],a=[];for(let e=1;e<=r;e++){let t=e/r;i.push(t),a.push(e===r?Xv:ml(Math.round(H*t*n/Qv),6,Xv))}let o=1+a.reduce((e,t)=>e+t,0)+ey.length*Xv+1,s=new Float32Array(o*3),c=new Float32Array(o*3),l=0,u=(e,t,n,r)=>{s[l*3]=e,s[l*3+1]=t,s[l*3+2]=n,c[l*3]=r.r,c[l*3+1]=r.g,c[l*3+2]=r.b,l++},d=(e,t)=>{let n=Km(e*.09+10,t*.09-4,3);return oy.copy(iy).lerp(ry,Math.min(1,n*1.6)),n>.62&&oy.lerp(ay,(n-.62)*2.2),Um(Math.floor(e*1.3),Math.floor(t*1.3))>.9&&oy.multiplyScalar(.93),oy};u(0,0,0,d(0,0));let f=[];for(let n=0;n<r;n++){f.push(l);let r=a[n];for(let a=0;a<r;a++){let o=a/r*H,s=(e.outlineRadius(o,t)-$v)*i[n],c=Math.cos(o)*s,l=Math.sin(o)*s;u(c,0,l,d(c,l))}}let p=l;for(let n=0;n<ey.length;n++){let r=ey[n];for(let i=0;i<Xv;i++){let a=i/Xv*H,o=e.outlineRadius(a,t),s=Math.sin(a*(7+n*3)+n*1.7)*.5+(Um(i,n+11)-.5),c=n>=6?r.jitterR*s*(o*.18):r.jitterR*s,l=Math.max(.1,r.r(o)+c),d=r.y+r.jitterY*(Um(i+7,n*3)-.5)*2,f=.9+Um(i,n)*.18;oy.copy(ny[r.color]).multiplyScalar(f),u(Math.cos(a)*l,d,Math.sin(a)*l,oy)}}oy.copy(ny.deep).multiplyScalar(.85),u(0,ty,0,oy);let m=[],h=a[0];for(let e=0;e<h;e++)m.push(0,f[0]+(e+1)%h,f[0]+e);for(let e=0;e<r-1;e++)sy(m,f[e],a[e],f[e+1],a[e+1]);sy(m,f[r-1],Xv,p,Xv);for(let e=0;e<ey.length-1;e++)sy(m,p+e*Xv,Xv,p+(e+1)*Xv,Xv);let g=p+(ey.length-1)*Xv,_=o-1;for(let e=0;e<Xv;e++)m.push(g+e,g+(e+1)%Xv,_);let v=new yr;return v.setAttribute(`position`,new ir(s,3)),v.setAttribute(`color`,new ir(c,3)),v.setIndex(m),v.computeVertexNormals(),v.computeBoundingSphere(),v}var ly=class{shape;mesh;constructor(e,t){this.shape=e,this.mesh=new Ur(cy(e,t),nl.ground),this.mesh.receiveShadow=!0,this.mesh.castShadow=!1,this.mesh.matrixAutoUpdate=!1}setLevel(e){let t=this.mesh.geometry;this.mesh.geometry=cy(this.shape,e),t.dispose()}},uy=class{shape;terrain;props;clouds;sky;bounds;boxes=[];dynamic=[];statics=[];settlement=[];village=[];grid=new hv(4);gridDirty=!0;nearOut=[];levelValue;constructor(e,t,n,r,i=0){this.shape=n,this.levelValue=i,this.terrain=new ly(this.shape,i),this.props=new Kv(this.shape,r),this.props.setLevel(i),this.clouds=new Av(t,this.shape.phasesForShader(),this.islandBase(i)),this.sky=new Yv(t),e.add(this.sky.mesh,this.terrain.mesh,this.props.root,this.clouds.root);let a=this;this.bounds={walkRadius:e=>a.shape.walkRadius(e,a.levelValue),near:(e,t)=>a.near(e,t),get boxes(){return a.boxes}}}collidersChanged(){this.gridDirty=!0}near(e,t){if(this.gridDirty){this.gridDirty=!1,this.grid.clear();for(let e of this.props.colliders)this.grid.add(e);for(let e of this.statics)this.grid.add(e);for(let e of this.village)this.grid.add(e)}let n=this.nearOut;n.length=0,this.grid.query(e,t,1.2,n);for(let e of this.dynamic)n.push(e);for(let r of this.settlement)Math.abs(r.x-e)<2&&Math.abs(r.z-t)<2&&n.push(r);return n}get level(){return this.levelValue}islandBase(e){return(this.shape.maxOutline(e)+this.shape.minOutline(e))/2}focusRadius(){return this.shape.minOutline(this.levelValue)-1.5}setLevel(e){let t=Math.max(0,Math.min(Pl,e));t!==this.levelValue&&(this.levelValue=t,this.terrain.setLevel(t),this.props.setLevel(t),this.gridDirty=!0,this.clouds.setIslandBase(this.islandBase(t)))}setCloudQuality(e,t){this.clouds.setQuality(e,t)}update(e,t,n,r,i,a,o){this.sky.update(n),this.clouds.update(e,t,r,i,a,o),this.props.update(t)}},dy=document.getElementById(`scene`),fy=document.getElementById(`ui`),py=!1,my=new $p,hy=tm(dy,my);my.hasSaved||my.applyPreset(em(hy.getContext()));var gy=new Tn,_y=new wn(V.fog,30,120);gy.fog=_y;var vy=new Af(window.innerWidth/window.innerHeight),yy=new Pf(gy,vy.yaw);gy.environment=jf(hy,yy.sunDir),gy.environmentIntensity=.6;var by=new np(hy,gy,vy.camera),$=new ed;$.apply();var xy=new nd;xy.x=$.layout.spawn.x,xy.z=$.layout.spawn.z;var Sy=yd();if(Sy){let[e,t]=bd($,Sy);xy.x=e,xy.z=t}var Cy=new uy(gy,yy.sunDir,$.shape,(e,t,n)=>$.layout.isReserved(e,t,.25,!n)||r0.onPath(e,t),$.islandLevel),wy=new r0($.layout,$.shape,Cy.village);wy.setLevel($.islandLevel);var Ty=()=>$.villages().filter(e=>$.settlementLevel(e.id)>0).map(e=>e.id);wy.setFounded(Ty()),Cy.collidersChanged(),gy.add(wy.root);var Ey=new w0($,Cy);gy.add(Ey.root);var Dy=new V_($);gy.add(Dy.root);var Oy=new K0($,Dy,Cy);gy.add(Oy.root);var ky=new Rf;ky.add(Oy.shopGroup,$.layout.shop.x,$.layout.shop.z,$.layout.shop.half,3.4);var Ay=new Tg($,Cy,ky);gy.add(Ay.root);var jy=new yp;gy.add(jy.root);var My=new C_($,Dy,jy);gy.add(My.root);var Ny=new mv($,jy);gy.add(Ny.root),Ay.onBuilt=(e,t,n)=>{jy.dust(e,t,n,n>1?16:8),vy.shake(n>1?.5:.3)},Ay.onSteam=(e,t,n)=>jy.steam(e,t,n),Ey.onBuilt=(e,t,n)=>{jy.dust(e,t,n,n>1.2?14:8),vy.shake(.3)},Ey.onPulse=(e,t,n,r,i,a)=>Ay.pulse(e,t,n,r,i,a),Ey.onSteam=(e,t,n)=>jy.steam(e,t,n),Oy.onLanded=(e,t,n)=>jy.dust(e,t,n===`hauler`?1.1:n===`crawler`?.9:.6,n===`pip`?5:9);var Py=new xf;gy.add(Py.root);var Fy=0,Iy=py;function Ly(){Iy||xd($,xy.x,xy.z)}window.addEventListener(`beforeunload`,Ly),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&Ly()});function Ry(){Iy=!0,Sd(),window.location.reload()}var zy=new cl(dy),By=new Fh(fy,dy,zy,()=>Ay.end()),Vy=new Bh(fy,$,()=>document.body.classList.contains(`touch-ui`),!0),Hy=new Hm(fy,my,hy,Ry),Uy=new Dh(fy);new om(fy,{unlockAll:()=>{id($),Uy.show(`Alt låst op, afsløret på kortet og landsbyerne grundlagt`,`DEBUG`)},coins:()=>{ad($,rd),Uy.show(`${rd.toLocaleString(`da-DK`)} mønter`,`DEBUG`)},overlay:()=>Hy.toggleDebug()}),hy.info.autoReset=!1;var Wy=new zm(fy,$),Gy=new yh(fy,$),Ky=new Th(fy,$,{place:e=>Ay.begin(e)}),qy=e=>e.length>1?`${e.slice(0,-1).join(`, `)} og ${e[e.length-1]}`:e[0],Jy=new uh(fy,$,()=>({list:wy.plants,version:wy.plantsVersion}),vy.screenRight,vy.screenUp,e=>Uy.show(`${e.length>1?`Nye lokationer`:`Ny lokation`} opdaget: ${qy(e)}`,`KORT`,3500));function Yy(){Jy.isOpen?Jy.close():(Ay.end(),Ky.close(),Xy.close(),Jy.open())}Jy.setButton(Ky.addBarButton(`M`,`Kort`,Yy));var Xy=new Fm(fy,$),Zy=-1;function Qy(e){Ay.end(),Ky.close(),Jy.close(),Xy.open(e.def),Ey.setTalking(e.id),Zy=vy.zoomStep,vy.zoomBy(-1)}Xy.onClose=()=>{Ey.setTalking(null),Zy>=0&&vy.zoomBy(Zy-vy.zoomStep),Zy=-1},Ky.onOpen=()=>{Jy.close(),Xy.close()};var $y=Oy.customers.map(e=>e.height),e2=0,t2=1.15,n2=0,r2=0;$.on(`harvested`,(e,t,n)=>{Dy.onHarvested(e,t,n);let r=$.farm.beds[e].slot;jy.harvest(r.x,qd+.1,r.z,_l[t].color),r2+=Math.min(n,6),Wy.onHarvested(t,n,xy.x,xy.z)}),$.on(`delivered`,e=>Oy.onDelivered(e,e2,t2,n2)),$.on(`droneHarvested`,(e,t,n,r)=>My.onHarvested(e,t,n,r)),$.on(`droneDelivered`,(e,t)=>My.onDelivered(e,t)),$.on(`served`,(e,t)=>Oy.onServed(e,t)),$.on(`paid`,(e,t)=>{let n=$.customers.pool.indexOf(e),r=Oy.customers[n]?.height??1.5;t>0?(Gy.onPaid(e,t,vy.camera,window.innerWidth,window.innerHeight,r*.7),Wy.floatText(`<span class="floater-icon">${fm}</span>+${t}`,e.x,r+.3,e.z,e.happy?`coin`:`coin sad`),jy.sale(e.x,r*.75,e.z)):Wy.floatText(`Gik videre`,e.x,r+.3,e.z,`bad`)}),$.on(`full`,()=>{Py.shake(),vy.shake(.35),Wy.onFull(xy.x,xy.z)}),$.on(`purchased`,e=>{Wy.floatText(e,xy.x,2.4,xy.z,`coin`),Ly()}),$.on(`stateChanged`,Ly),$.on(`settlementsChanged`,(e,t)=>{wy.setFounded(Ty()),Cy.collidersChanged();let n=$.district(e)?.name??``;t===1?Uy.show(`${n} er grundlagt! Gå derhen og mød beboerne.`,`LANDSBY`,4e3):Uy.show(`${n} er nu niveau ${t}: flere huse, en ny beboer og flere varer.`,`LANDSBY`,4e3)}),$.on(`islandExpanded`,e=>{Cy.setLevel(e),wy.setLevel(e),Cy.collidersChanged(),vy.maxFocusRadius=Cy.focusRadius();let t=$.layout.shop;Ay.pulse(t.x,t.z,2,Cy.focusRadius()+3,1.4,0x9dff7a),Wy.floatText(`Øen vokser!`,xy.x,2.8,xy.z,`coin`),vy.shake(.85)});var i2=[],a2=-1;function o2(){let e=$.inventory,t=Math.max(0,e.total-r2),n=e.version*1e3+t;if(n!==a2){a2=n,i2.length=0;for(let t of e.slots){if(!t.crop)continue;let e=_l[t.crop].color;for(let n=0;n<t.count;n++)i2.push(e)}if(i2.length=Math.min(i2.length,t),i2.length>12){let e=i2.length/12;for(let t=0;t<12;t++)i2[t]=i2[Math.floor(t*e)];i2.length=12}Py.setCargo(i2)}}function s2(){let e=window.innerWidth,t=window.innerHeight;hy.setSize(e,t,!1),vy.resize(e/t),by.resize()}function c2(){let e=my.settings;nm(hy,my),yy.applyQuality(e);let t=hy.getContextAttributes()?.antialias===!0;Cy.setCloudQuality(e.clouds,e.clouds===`high`&&t),by.configure(e.bloom,t),jy.setQuality(e.particles),Ay.steamInterval=.45/jy.density,Ey.steamInterval=.6/jy.density,s2(),Yp(hy,gy,vy.camera,by.sceneTarget)}my.onChange(c2),window.addEventListener(`resize`,s2),c2(),vy.maxFocusRadius=Cy.focusRadius(),vy.snapTo(xy.x,xy.z),rm&&(window.__cf={scene:gy,renderer:hy,iso:vy,player:xy,playerModel:Py,quality:my,input:zy,world:Cy,game:$,farmView:Dy,shopView:Oy,buildingsView:Ay,menus:Ky,save:Ly,resetGame:Ry,fader:ky,village:wy,post:by,particles:jy,dronesView:My,sprinklersView:Ny,map:Jy,settlementView:Ey,dialog:Xy,debug:{unlockAll:()=>id($),setCoins:e=>ad($,e)}});var l2=[`Digit1`,`Digit2`,`Digit3`,`Digit4`,`Digit5`,`Digit6`,`Digit7`],u2=[...l2,`Digit8`,`Digit9`];yl.island.values.length-1;var d2=2500,f2=new La,p2=new Cr(new I(0,1,0),0),m2=new F,h2=new I,g2=ll((e,t,n)=>{let r=zy.consumeZoom();r!==0&&vy.zoomBy(r);let i=Ay.placing!==null;if(zy.wasPressed(`Escape`)&&(Xy.isOpen?Xy.close():Jy.isOpen?Jy.close():i?Ay.end():Ky.close()),zy.wasPressed(`KeyM`)&&Yy(),zy.wasPressed(`KeyU`)&&(Ay.end(),Ky.toggle(`upgrade`)),zy.wasPressed(`KeyB`)&&(Ay.end(),Ky.toggle(`build`)),Xy.isOpen){for(let e=0;e<u2.length;e++)zy.wasPressed(u2[e])&&Xy.choose(e);zy.wasPressed(`KeyE`)&&Xy.advance()}else if(!i)for(let e=0;e<l2.length;e++)zy.wasPressed(l2[e])&&$.selectSeedIndex(e);let a=Jy.isOpen,o=Xy.isOpen,s=a||o?0:zy.axisX(),c=a||o?0:zy.axisY(),l=vy.screenRight.x*s+vy.screenUp.x*c,u=vy.screenRight.z*s+vy.screenUp.z*c,d=Math.hypot(l,u);d>1&&(l/=d,u/=d),xy.maxSpeed=$.walkSpeed,xy.update(e,l,u,Cy.bounds);let f=xy.x,p=xy.z,m=!1;zy.pointerInside&&performance.now()-zy.pointerMovedAt<d2&&(m2.set(zy.pointerX/window.innerWidth*2-1,-(zy.pointerY/window.innerHeight)*2+1),f2.setFromCamera(m2,vy.camera),f2.ray.intersectPlane(p2,h2)&&(f=h2.x,p=h2.z,m=!0)),Ay.placing&&(Ay.updatePlacement(f,p),(zy.wasClicked()||zy.wasPressed(`KeyE`))&&Ay.confirm());let h=Ay.placing!==null;By.setPlacing(h),By.setMenuOpen(Ky.isOpen||a||Xy.isOpen),Vy.setHidden(Ky.isOpen||a||h||Xy.isOpen);let g=!Xy.isOpen&&!a&&!Ky.isOpen&&!h?Ey.talkTarget(xy.x,xy.z):null;g&&!o&&zy.wasPressed(`KeyE`)&&Qy(g),Wy.setTalk(g&&!Xy.isOpen?{name:g.def.name,x:g.x,y:g.height+.35,z:g.z}:null),By.setTalk(g!==null),Vy.update(n),Ky.setPlacement(h?Ay.label:null,Ay.price,Ay.valid?`ok`:Ay.candidate>=0?`poor`:`none`);let _=!a&&!Xy.isOpen&&!g&&!h&&!i&&(zy.isDown(`KeyE`)||zy.isDown(`Space`));$.update(e,xy.x,xy.z,_);let v=$.targetBed>=0?$.farm.beds[$.targetBed]:null,y=v!==null&&v.state===`ready`&&!$.blockedByFull;v&&xy.speed<.6&&(y||v.state===`empty`)&&(xy.yaw=pl(xy.yaw,Math.atan2(v.slot.x-xy.x,v.slot.z-xy.z),8,e)),Py.root.position.set(xy.x,0,xy.z),Py.root.rotation.y=xy.yaw,Py.setWorking(y),Py.update(e,t,xy.speed,xy.turnRate),e2=xy.x-Math.sin(xy.yaw)*.43,n2=xy.z-Math.cos(xy.yaw)*.43,Dy.update(e,t,e2,t2,n2),Oy.update(e,t),Ay.update(e,t),My.update(e,t),Ey.update(e,t,xy.x,xy.z),Ny.previewSpot=Ay.placing?.kind===`sprinkler`?Ay.candidate:-1,Ny.pick(f,p,m),Ny.update(e,t),jy.update(e);let b=Dy.takeArrivals();b>0&&(r2=Math.max(0,r2-b),Py.bump()),o2();let x=Xy.npcId?Ey.npcPosition(Xy.npcId):null;if(x){let t=Math.max(0,(Xy.height+18-64)/2)*(2*vy.distance*Math.tan(vy.camera.fov*Math.PI/360)/Math.max(1,innerHeight))/Math.sin(vy.pitch);vy.update(e,(xy.x+x.x)/2+Math.sin(vy.yaw)*t,(xy.z+x.z)/2+Math.cos(vy.yaw)*t,0,0)}else vy.update(e,xy.x,xy.z,xy.vx,xy.vz);ky.update(e,xy.x,xy.z,Math.sin(vy.yaw),Math.cos(vy.yaw),Math.tan(vy.pitch)),yy.update(vy.focusX,vy.focusZ,vy.distance),_y.near=vy.distance*1.6,_y.far=vy.distance*5+30,Cy.update(e,t,vy.camera,_y,vy.focusX,vy.focusZ,vy.distance),al(.9+Math.sin(t*2.4)*.1),hy.info.reset(),by.render(),Wy.update(n,vy.camera,window.innerWidth,window.innerHeight);for(let e=0;e<$y.length;e++)$y[e]=Oy.customers[e].height;Gy.update(n,vy.camera,window.innerWidth,window.innerHeight,$y),Ky.update(n),Xy.update(n),Jy.update(n,xy),Hy.update(n),Fy+=n,Fy>10&&(Fy=0,Ly()),zy.endFrame()});rm&&(window.__cf.step=g2);