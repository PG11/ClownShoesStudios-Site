(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,N=33779,P=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,F=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,je=36286,Me=2300,Ne=2301,I=2302,Pe=2303,Fe=2400,Ie=2401,L=2402,Le=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=35048,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,R(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=1234567,at=Math.PI/180,ot=180/Math.PI;function st(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function dt(e,t,n){return e===t?0:(n-e)/(t-e)}function ft(e,t,n){return(1-n)*e+n*t}function pt(e,t,n,r){return ft(e,t,1-Math.exp(-n*r))}function mt(e,t=1){return t-Math.abs(lt(e,t*2)-t)}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function _t(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vt(e,t){return e+Math.random()*(t-e)}function yt(e){return e*(.5-Math.random())}function bt(e){e!==void 0&&(it=e);let t=it+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xt(e){return e*at}function St(e){return e*ot}function Ct(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function wt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Tt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Et(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Dt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ot(e,t){if(t.constructor===Float32Array)return e;let n=Dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function kt(e,t){if(t.constructor===Float32Array)return e;let n=Dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var At={DEG2RAD:at,RAD2DEG:ot,generateUUID:st,clamp:ct,euclideanModulo:lt,mapLinear:ut,inverseLerp:dt,lerp:ft,damp:pt,pingpong:mt,smoothstep:ht,smootherstep:gt,randInt:_t,randFloat:vt,randFloatSpread:yt,seededRandom:bt,degToRad:xt,radToDeg:St,isPowerOfTwo:Ct,ceilPowerOfTwo:wt,floorPowerOfTwo:Tt,setQuaternionFromProperEuler:Et,normalize:kt,denormalize:Ot},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mt.copy(this).projectOnVector(e),this.sub(Mt)}reflect(e){return this.sub(Mt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mt=new V,Nt=new jt,Pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ft.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ft.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ft.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ft=new Pt,It=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lt=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rt(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Vt(e.r),e.g=Vt(e.g),e.b=Vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:It,fromXYZ:Lt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var zt=Rt();function Bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ht,Ut=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ht===void 0&&(Ht=Je(`canvas`)),Ht.width=e.width,Ht.height=e.height;let t=Ht.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ht}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Bt(t[e]/255)*255):t[e]=Bt(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Wt=0,Gt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wt++}),this.uuid=st(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Kt(r[t].image)):e.push(Kt(r[t]))}else e=Kt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Kt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ut.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var qt=0,Jt=new V,Yt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=st(),this.name=``,this.source=new Gt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jt).x}get height(){return this.source.getSize(Jt).y}get depth(){return this.source.getSize(Jt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null,Yt.DEFAULT_MAPPING=300,Yt.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Yt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Gt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qt=class extends Zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},$t=class extends Yt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},en=class extends Yt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tn.setFromMatrixColumn(e,0).length(),i=1/tn.setFromMatrixColumn(e,1).length(),a=1/tn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rn,e,an)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),on.crossVectors(n,cn),on.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),on.crossVectors(n,cn)),on.normalize(),sn.crossVectors(cn,on),r[0]=on.x,r[4]=sn.x,r[8]=cn.x,r[1]=on.y,r[5]=sn.y,r[9]=cn.y,r[2]=on.z,r[6]=sn.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*N,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*N,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*N,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*N,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tn.set(r[0],r[1],r[2]).length(),o=tn.set(r[4],r[5],r[6]).length(),s=tn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nn.copy(this);let c=1/a,l=1/o,u=1/s;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=l,nn.elements[5]*=l,nn.elements[6]*=l,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tn=new V,nn=new H,rn=new V(0,0,0),an=new V(1,1,1),on=new V,sn=new V,cn=new V,ln=new H,un=new jt,dn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ln.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ln,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return un.setFromEuler(this),this.setFromQuaternion(un,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER=`XYZ`;var fn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pn=0,mn=new V,hn=new jt,gn=new H,_n=new V,vn=new V,yn=new V,bn=new jt,xn=new V(1,0,0),Sn=new V(0,1,0),Cn=new V(0,0,1),wn={type:`added`},Tn={type:`removed`},En={type:`childadded`,child:null},Dn={type:`childremoved`,child:null},On=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=st(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new dn,r=new jt,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new Pt}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.multiply(hn),this}rotateOnWorldAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.premultiply(hn),this}rotateX(e){return this.rotateOnAxis(xn,e)}rotateY(e){return this.rotateOnAxis(Sn,e)}rotateZ(e){return this.rotateOnAxis(Cn,e)}translateOnAxis(e,t){return mn.copy(e).applyQuaternion(this.quaternion),this.position.add(mn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xn,e)}translateY(e){return this.translateOnAxis(Sn,e)}translateZ(e){return this.translateOnAxis(Cn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_n.copy(e):_n.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(vn,_n,this.up):gn.lookAt(_n,vn,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),hn.setFromRotationMatrix(gn),this.quaternion.premultiply(hn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tn),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,e,yn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};On.DEFAULT_UP=new V(0,1,0),On.DEFAULT_MATRIX_AUTO_UPDATE=!0,On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=class extends On{constructor(){super(),this.isGroup=!0,this.type=`Group`}},An={type:`move`},jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(An)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Nn={h:0,s:0,l:0},Pn={h:0,s:0,l:0};function Fn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=zt.workingColorSpace){if(e=lt(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Fn(i,r,e+1/3),this.g=Fn(i,r,e),this.b=Fn(i,r,e-1/3)}return zt.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=Mn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}copyLinearToSRGB(e){return this.r=Vt(e.r),this.g=Vt(e.g),this.b=Vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return zt.workingToColorSpace(In.copy(this),e),Math.round(ct(In.r*255,0,255))*65536+Math.round(ct(In.g*255,0,255))*256+Math.round(ct(In.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(In.copy(this),t);let n=In.r,r=In.g,i=In.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Re){zt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,r=In.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Pn);let n=ft(Nn.h,Pn.h,t),r=ft(Nn.s,Pn.s,t),i=ft(Nn.l,Pn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new U;U.NAMES=Mn;var Ln=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rn=class extends On{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new V,Bn=new V,Vn=new V,Hn=new V,Un=new V,Wn=new V,Gn=new V,Kn=new V,qn=new V,Jn=new V,Yn=new Xt,Xn=new Xt,Zn=new Xt,Qn=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){zn.subVectors(r,t),Bn.subVectors(n,t),Vn.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(Bn),s=zn.dot(Vn),c=Bn.dot(Bn),l=Bn.dot(Vn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Hn)!==null&&Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Hn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Hn.x),s.addScaledVector(a,Hn.y),s.addScaledVector(o,Hn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Yn.setScalar(0),Xn.setScalar(0),Zn.setScalar(0),Yn.fromBufferAttribute(e,t),Xn.fromBufferAttribute(e,n),Zn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Yn,i.x),a.addScaledVector(Xn,i.y),a.addScaledVector(Zn,i.z),a}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),Bn.subVectors(e,t),zn.cross(Bn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),zn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Un.subVectors(r,n),Wn.subVectors(i,n),Kn.subVectors(e,n);let s=Un.dot(Kn),c=Wn.dot(Kn);if(s<=0&&c<=0)return t.copy(n);qn.subVectors(e,r);let l=Un.dot(qn),u=Wn.dot(qn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Un,a);Jn.subVectors(e,i);let f=Un.dot(Jn),p=Wn.dot(Jn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Wn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Gn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Gn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Un,a).addScaledVector(Wn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$n=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,tr):tr.fromBufferAttribute(r,t),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),nr.copy(e.boundingBox)),nr.applyMatrix4(e.matrixWorld),this.union(nr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),ur.subVectors(this.max,lr),rr.subVectors(e.a,lr),ir.subVectors(e.b,lr),ar.subVectors(e.c,lr),or.subVectors(ir,rr),sr.subVectors(ar,ir),cr.subVectors(rr,ar);let t=[0,-or.z,or.y,0,-sr.z,sr.y,0,-cr.z,cr.y,or.z,0,-or.x,sr.z,0,-sr.x,cr.z,0,-cr.x,-or.y,or.x,0,-sr.y,sr.x,0,-cr.y,cr.x,0];return!pr(t,rr,ir,ar,ur)||(t=[1,0,0,0,1,0,0,0,1],!pr(t,rr,ir,ar,ur))?!1:(dr.crossVectors(or,sr),t=[dr.x,dr.y,dr.z],pr(t,rr,ir,ar,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new V,new V,new V,new V,new V,new V,new V,new V],tr=new V,nr=new $n,rr=new V,ir=new V,ar=new V,or=new V,sr=new V,cr=new V,lr=new V,ur=new V,dr=new V,fr=new V;function pr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){fr.fromArray(e,a);let o=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),s=t.dot(fr),c=n.dot(fr),l=r.dot(fr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mr=new V,hr=new B,gr=0,_r=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:Dt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hr.fromBufferAttribute(this,t),hr.applyMatrix3(e),this.setXY(t,hr.x,hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix4(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyNormalMatrix(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.transformDirection(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?kt(e,this.array):Math.round(e*t)}},vr=class extends _r{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yr=class extends _r{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends _r{constructor(e,t,n){super(new Float32Array(e),t,n)}},br=new $n,xr=new V,Sr=new V,Cr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Sr)),this.expandByPoint(xr.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=0,Tr=new H,Er=new On,Dr=new V,Or=new $n,kr=new $n,Ar=new V,jr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=st(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?yr:vr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Pt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,n){return Tr.makeTranslation(e,t,n),this.applyMatrix4(Tr),this}scale(e,t,n){return Tr.makeScale(e,t,n),this.applyMatrix4(Tr),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,Or.min),this.boundingBox.expandByPoint(Ar),Ar.addVectors(this.boundingBox.max,Or.max),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(Or.min),this.boundingBox.expandByPoint(Or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(Or.min,kr.min),Or.expandByPoint(Ar),Ar.addVectors(Or.max,kr.max),Or.expandByPoint(Ar)):(Or.expandByPoint(kr.min),Or.expandByPoint(kr.max))}Or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ar));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ar.fromBufferAttribute(a,t),o&&(Dr.fromBufferAttribute(e,t),Ar.add(Dr)),r=Math.max(r,n.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _r(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _r(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _r(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mr=new V,Nr=new V,Pr=new Pt,Fr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Mr.subVectors(n,t).cross(Nr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Mr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Pr.getNormalMatrix(e),r=this.coplanarPoint(Mr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ir=0,Lr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ir++}),this.uuid=st(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Fr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Rr=new V,zr=new V,Br=new V,Vr=new V,Hr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rr.copy(this.origin).addScaledVector(this.direction,t),Rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){zr.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(zr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Br),o=Vr.dot(this.direction),s=-Vr.dot(Br),c=Vr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(zr).addScaledVector(Br,d),f}intersectSphere(e,t){if(e.radius<0)return null;Rr.subVectors(e.center,this.origin);let n=Rr.dot(this.direction),r=Rr.dot(Rr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Rr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,N=C/w,P=1/w,ne=T-M*D,re=E-N*D,ie=O-M*A,ae=k-N*A,oe=ee-M*te,se=j-N*te,ce=oe*ae-se*ie,F=ne*se-re*oe,le=ie*re-ae*ne;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=P*(ce*D+F*A+le*te);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ur=class extends Lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wr=new H,Gr=new Hr,Kr=new Cr,qr=new V,Jr=new V,Yr=new V,Xr=new V,Zr=new V,Qr=new V,$r=new V,ei=new V,ti=class extends On{constructor(e=new jr,t=new Ur){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Qr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Zr.fromBufferAttribute(s,e),a?Qr.addScaledVector(Zr,r):Qr.addScaledVector(Zr.sub(t),r))}t.add(Qr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Gr.copy(e.ray).recast(e.near),Kr.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Kr,qr)===null||Gr.origin.distanceToSquared(qr)>(e.far-e.near)**2)||(Wr.copy(i).invert(),Gr.copy(e.ray).applyMatrix4(Wr),(n.boundingBox===null||Gr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ri(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ri(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ri(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ri(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ni(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ei.copy(s),ei.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ei);return l<n.near||l>n.far?null:{distance:l,point:ei.clone(),object:e}}function ri(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Jr),e.getVertexPosition(c,Yr),e.getVertexPosition(l,Xr);let u=ni(e,t,n,r,Jr,Yr,Xr,$r);if(u){let e=new V;Qn.getBarycoord($r,Jr,Yr,Xr,e),i&&(u.uv=Qn.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=Qn.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=Qn.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};Qn.getNormal(Jr,Yr,Xr,t.normal),u.face=t,u.barycoord=e}return u}var ii=class extends Yt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ai=class extends _r{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oi=new H,si=new H,ci=[],li=new $n,ui=new H,di=new ti,fi=new Cr,pi=class extends ti{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ui)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oi),li.copy(e.boundingBox).applyMatrix4(oi),this.boundingBox.union(li)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oi),fi.copy(e.boundingSphere).applyMatrix4(oi),this.boundingSphere.union(fi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(di.geometry=this.geometry,di.material=this.material,di.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fi.copy(this.boundingSphere),fi.applyMatrix4(n),e.ray.intersectsSphere(fi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,oi),si.multiplyMatrices(n,oi),di.matrixWorld=si,di.raycast(e,ci);for(let e=0,n=ci.length;e<n;e++){let n=ci[e];n.instanceId=i,n.object=this,t.push(n)}ci.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mi=new Cr,hi=new B(.5,.5),gi=new V,_i=class{constructor(e=new Fr,t=new Fr,n=new Fr,r=new Fr,i=new Fr,a=new Fr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476+hi.distanceTo(e.center),mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(gi.x=r.normal.x>0?e.max.x:e.min.x,gi.y=r.normal.y>0?e.max.y:e.min.y,gi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vi=new H,yi=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];vi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new _i),n[e].setFromProjectionMatrix(vi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new _i),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},bi=class extends Lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xi=new V,Si=new V,Ci=new H,wi=new Hr,Ti=new Cr,Ei=new V,Di=new V,Oi=class extends On{constructor(e=new jr,t=new bi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)xi.fromBufferAttribute(t,e-1),Si.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=xi.distanceTo(Si);e.setAttribute(`lineDistance`,new W(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ti.copy(n.boundingSphere),Ti.applyMatrix4(r),Ti.radius+=i,e.ray.intersectsSphere(Ti)===!1)return;Ci.copy(r).invert(),wi.copy(e.ray).applyMatrix4(Ci);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ki(this,e,wi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ki(this,e,wi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ki(this,e,wi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ki(this,e,wi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ki(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(xi.fromBufferAttribute(s,i),Si.fromBufferAttribute(s,a),n.distanceSqToSegment(xi,Si,Ei,Di)>r)return;Ei.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ei);if(!(c<t.near||c>t.far))return{distance:c,point:Di.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ai=new V,ji=new V,Mi=class extends Oi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ai.fromBufferAttribute(t,e),ji.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ai.distanceTo(ji);e.setAttribute(`lineDistance`,new W(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ni=class extends Lr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pi=new H,Fi=new Hr,Ii=new Cr,Li=new V,Ri=class extends On{constructor(e=new jr,t=new Ni){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ii.copy(n.boundingSphere),Ii.applyMatrix4(r),Ii.radius+=i,e.ray.intersectsSphere(Ii)===!1)return;Pi.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(Pi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Li.fromBufferAttribute(l,n),zi(Li,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Li.fromBufferAttribute(l,a),zi(Li,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function zi(e,t,n,r,i,a,o){let s=Fi.distanceSqToPoint(e);if(s<n){let n=new V;Fi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bi=class extends Yt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends Yt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hi=class extends Yt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ui=class extends Hi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wi=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gi=class e extends jr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ki=class e extends jr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qi=class e extends jr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ji=class e extends jr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class e extends Ji{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class e extends jr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Zi=class e extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Qi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new B:new V);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},$i=class extends Qi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ea=class extends $i{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ta(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var na=new V,ra=new V,ia=new ta,aa=new ta,oa=new ta,sa=class extends Qi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ra.subVectors(r[0],r[1]).add(r[0]),c=ra);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(na.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=na),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ia.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),aa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),oa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ia.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),aa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),oa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ia.calc(s),aa.calc(s),oa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ca(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function la(e,t){let n=1-e;return n*n*t}function ua(e,t){return 2*(1-e)*e*t}function da(e,t){return e*e*t}function fa(e,t,n,r){return la(e,t)+ua(e,n)+da(e,r)}function pa(e,t){let n=1-e;return n*n*n*t}function ma(e,t){let n=1-e;return 3*n*n*e*t}function ha(e,t){return 3*(1-e)*e*e*t}function ga(e,t){return e*e*e*t}function _a(e,t,n,r,i){return pa(e,t)+ma(e,n)+ha(e,r)+ga(e,i)}var va=class extends Qi{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,r.x,i.x,a.x,o.x),_a(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Qi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,r.x,i.x,a.x,o.x),_a(e,r.y,i.y,a.y,o.y),_a(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Qi{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Qi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Qi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fa(e,r.x,i.x,a.x),fa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Qi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(fa(e,r.x,i.x,a.x),fa(e,r.y,i.y,a.y),fa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ca(o,s.x,c.x,l.x,u.x),ca(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}},Ta=Object.freeze({__proto__:null,ArcCurve:ea,CatmullRomCurve3:sa,CubicBezierCurve:va,CubicBezierCurve3:ya,EllipseCurve:$i,LineCurve:ba,LineCurve3:xa,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Ca,SplineCurve:wa}),Ea=class extends Qi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ta[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ta[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Da=class extends Ea{constructor(e){super(),this.type=`Path`,this.currentPoint=new B,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ba(this.currentPoint.clone(),new B(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Sa(this.currentPoint.clone(),new B(e,t),new B(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new va(this.currentPoint.clone(),new B(e,t),new B(n,r),new B(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new wa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new $i(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oa=class extends Da{constructor(e){super(e),this.uuid=st(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Da().fromJSON(n))}return this}};function ka(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Aa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=La(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Ma(a,o,n,s,c,l,0),o}function Aa(e,t,n,r,i){let a;if(i===so(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=io(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=io(i/r|0,e[i],e[i+1],a);return a&&Xa(a,a.next)&&(ao(a),a=a.next),a}function ja(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Xa(n,n.next)||Ya(n.prev,n,n.next)===0)){if(ao(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Ma(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ha(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Pa(e,r,i,a):Na(e))t.push(c.i,e.i,l.i),ao(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Fa(ja(e),t),Ma(e,t,n,r,i,a,2)):o===2&&Ia(e,t,n,r,i,a):Ma(ja(e),t,n,r,i,a,1);break}}}function Na(e){let t=e.prev,n=e,r=e.next;if(Ya(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&qa(i,s,a,c,o,l,m.x,m.y)&&Ya(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ya(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Wa(p,m,t,n,r),v=Wa(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&qa(s,u,c,d,l,f,y.x,y.y)&&Ya(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&qa(s,u,c,d,l,f,b.x,b.y)&&Ya(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&qa(s,u,c,d,l,f,y.x,y.y)&&Ya(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&qa(s,u,c,d,l,f,b.x,b.y)&&Ya(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Fa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Xa(r,i)&&Za(r,n,n.next,i)&&to(r,i)&&to(i,r)&&(t.push(r.i,n.i,i.i),ao(n),ao(n.next),n=e=i),n=n.next}while(n!==e);return ja(n)}function Ia(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ja(o,e)){let s=ro(o,e);o=ja(o,o.next),s=ja(s,s.next),Ma(o,t,n,r,i,a,0),Ma(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function La(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Aa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ga(o))}i.sort(Ra);for(let e=0;e<i.length;e++)n=za(i[e],n);return n}function Ra(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function za(e,t){let n=Ba(e,t);if(!n)return t;let r=ro(n,e);return ja(r,r.next),ja(n,n.next)}function Ba(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Xa(e,n))return n;do{if(Xa(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ka(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);to(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Va(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Va(e,t){return Ya(e.prev,e,t.prev)<0&&Ya(t.next,e,e.next)<0}function Ha(e,t,n,r){let i=e;do i.z===0&&(i.z=Wa(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ua(i)}function Ua(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Wa(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ga(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ka(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function qa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Ka(e,t,n,r,i,a,o,s)}function Ja(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!eo(e,t)&&(to(e,t)&&to(t,e)&&no(e,t)&&(Ya(e.prev,e,t.prev)||Ya(e,t.prev,t))||Xa(e,t)&&Ya(e.prev,e,e.next)>0&&Ya(t.prev,t,t.next)>0)}function Ya(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Xa(e,t){return e.x===t.x&&e.y===t.y}function Za(e,t,n,r){let i=$a(Ya(e,t,n)),a=$a(Ya(e,t,r)),o=$a(Ya(n,r,e)),s=$a(Ya(n,r,t));return!!(i!==a&&o!==s||i===0&&Qa(e,n,t)||a===0&&Qa(e,r,t)||o===0&&Qa(n,e,r)||s===0&&Qa(n,t,r))}function Qa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function $a(e){return e>0?1:e<0?-1:0}function eo(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Za(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function to(e,t){return Ya(e.prev,e,e.next)<0?Ya(e,t,e.next)>=0&&Ya(e,e.prev,t)>=0:Ya(e,t,e.prev)<0||Ya(e,e.next,t)<0}function no(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ro(e,t){let n=oo(e.i,e.x,e.y),r=oo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function io(e,t,n,r){let i=oo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ao(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function oo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function so(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var co=class{static triangulate(e,t,n=2){return ka(e,t,n)}},lo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];uo(e),fo(n,e);let a=e.length;t.forEach(uo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fo(n,t[e]);let o=co.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function uo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var po=class e extends jr{constructor(e=new Oa([new B(.5,.5),new B(-.5,.5),new B(-.5,-.5),new B(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?mo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new V,b=new V,x=new V}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!lo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];lo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new B(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new B(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],te,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];te=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),te[e]=A(t[e],t[r],t[i]);j.push(te),M=M.concat(te)}let N;if(p===0)N=lo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];te=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],te[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=lo.triangulateShape(e,t)}let P=N.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];te=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],te[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=N[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=N[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=N[e];se(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=N[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ho(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ta[i.type]().fromJSON(i)),new e(r,t.options)}},mo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new B(a,o),new B(s,c),new B(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new B(o,1-c),new B(l,1-d),new B(f,1-m),new B(h,1-_)]:[new B(s,1-c),new B(u,1-d),new B(p,1-m),new B(g,1-_)]}};function ho(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var go=class e extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_o=class e extends jr{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},vo=class e extends Xi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yo=class e extends jr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bo=class e extends jr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xo=class e extends jr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},So=class e extends jr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Co(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(To(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(To(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wo(e){let t={};for(let n=0;n<e.length;n++){let r=Co(e[n]);for(let e in r)t[e]=r[e]}return t}function To(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Do(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:zt.workingColorSpace}var Oo={clone:Co,merge:wo},ko=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ao=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jo=class extends Lr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ko,this.fragmentShader=Ao,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=Eo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Xt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Pt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends jo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},No=class extends Lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Po=class extends Lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Io(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Lo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ro=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},zo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ie:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ie:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Bo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Vo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Ro{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Go(n,t,g,y,r);i[p]=Uo(x,o,_,b,m)}return i}};function Uo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Wo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Go(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Uo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Wo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ko=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Lo(e.settings)&&(n.settings={inTangents:Io(e.settings.inTangents,Array),outTangents:Io(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case Ne:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return Ne;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Lo(this.settings)&&(qo(this.settings.inTangents,e),qo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Lo(this.settings)&&(Jo(this.settings.inTangents,e),Jo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Lo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function qo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Jo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ko.prototype.ValueTypeName=``,Ko.prototype.TimeBufferType=Float32Array,Ko.prototype.ValueBufferType=Float32Array,Ko.prototype.DefaultInterpolation=Ne;var Yo=class extends Ko{constructor(e,t,n){super(e,t,n)}};Yo.prototype.ValueTypeName=`bool`,Yo.prototype.ValueBufferType=Array,Yo.prototype.DefaultInterpolation=Me,Yo.prototype.InterpolantFactoryMethodLinear=void 0,Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`color`;var Zo=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};Zo.prototype.ValueTypeName=`number`;var Qo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)jt.slerpFlat(i,0,a,c-o,a,c,s);return i}},$o=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};$o.prototype.ValueTypeName=`quaternion`,$o.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Ko{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName=`string`,es.prototype.ValueBufferType=Array,es.prototype.DefaultInterpolation=Me,es.prototype.InterpolantFactoryMethodLinear=void 0,es.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};ts.prototype.ValueTypeName=`vector`;var ns=class extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rs=class extends ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},is=new H,as=new V,os=new V,ss=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;as.setFromMatrixPosition(e.matrixWorld),t.position.copy(as),os.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(os),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){is.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(is,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(is)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cs=new V,ls=new jt,us=new V,ds=class extends On{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cs,ls,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cs,ls,us.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(cs,ls,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cs,ls,us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fs=new V,ps=new B,ms=new B,hs=class extends ds{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ot*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(at*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ot*2*Math.atan(Math.tan(at*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,ps,ms),t.subVectors(ms,ps)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(at*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gs=class extends ss{constructor(){super(new hs(90,1,.5,500)),this.isPointLightShadow=!0}},_s=class extends ns{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gs}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vs=class extends ds{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ys=class extends ss{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new ys}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xs=-90,Ss=1,Cs=class extends On{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hs(xs,Ss,e,t);r.layers=this.layers,this.add(r);let i=new hs(xs,Ss,e,t);i.layers=this.layers,this.add(i);let a=new hs(xs,Ss,e,t);a.layers=this.layers,this.add(a);let o=new hs(xs,Ss,e,t);o.layers=this.layers,this.add(o);let s=new hs(xs,Ss,e,t);s.layers=this.layers,this.add(s);let c=new hs(xs,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ws=class extends hs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ts=`\\[\\]\\.:\\/`,Es=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ds=`[^\\[\\]\\.:\\/]`,Os=`[^`+Ts.replace(`\\.`,``)+`]`,ks=`((?:WC+[\\/:])*)`.replace(`WC`,Ds),As=`(WCOD+)?`.replace(`WCOD`,Os),js=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ds),Ms=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ds),Ns=RegExp(`^`+ks+As+js+Ms+`$`),Ps=[`material`,`materials`,`bones`,`map`],Fs=class{constructor(e,t,n){let r=n||Is.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Is=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Es,``)}static parseTrackName(e){let t=Ns.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ps.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Is.Composite=Fs,Is.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Is.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Is.prototype.GetterByBindingType=[Is.prototype._getValue_direct,Is.prototype._getValue_array,Is.prototype._getValue_arrayElement,Is.prototype._getValue_toArray],Is.prototype.SetterByBindingTypeAndVersioning=[[Is.prototype._setValue_direct,Is.prototype._setValue_direct_setNeedsUpdate,Is.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_array,Is.prototype._setValue_array_setNeedsUpdate,Is.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_arrayElement,Is.prototype._setValue_arrayElement_setNeedsUpdate,Is.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Is.prototype._setValue_fromArray,Is.prototype._setValue_fromArray_setNeedsUpdate,Is.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ls=new H,Rs=class{constructor(e,t,n=0,r=1/0){this.ray=new Hr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new fn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ls.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ls),this}intersectObject(e,t=!0,n=[]){return Bs(e,this,n,t),n.sort(zs),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Bs(e[r],this,n,t);return n.sort(zs),n}};function zs(e,t){return e.distance-t.distance}function Bs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Bs(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Vs(e,t,n,r){let i=Hs(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case le:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Hs(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Us(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ws(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Gs={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Ks={basic:{uniforms:wo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Gs.meshbasic_vert,fragmentShader:Gs.meshbasic_frag},lambert:{uniforms:wo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Gs.meshlambert_vert,fragmentShader:Gs.meshlambert_frag},phong:{uniforms:wo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gs.meshphong_vert,fragmentShader:Gs.meshphong_frag},standard:{uniforms:wo([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gs.meshphysical_vert,fragmentShader:Gs.meshphysical_frag},toon:{uniforms:wo([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:Gs.meshtoon_vert,fragmentShader:Gs.meshtoon_frag},matcap:{uniforms:wo([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Gs.meshmatcap_vert,fragmentShader:Gs.meshmatcap_frag},points:{uniforms:wo([G.points,G.fog]),vertexShader:Gs.points_vert,fragmentShader:Gs.points_frag},dashed:{uniforms:wo([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gs.linedashed_vert,fragmentShader:Gs.linedashed_frag},depth:{uniforms:wo([G.common,G.displacementmap]),vertexShader:Gs.depth_vert,fragmentShader:Gs.depth_frag},normal:{uniforms:wo([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Gs.meshnormal_vert,fragmentShader:Gs.meshnormal_frag},sprite:{uniforms:wo([G.sprite,G.fog]),vertexShader:Gs.sprite_vert,fragmentShader:Gs.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gs.background_vert,fragmentShader:Gs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Gs.backgroundCube_vert,fragmentShader:Gs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gs.cube_vert,fragmentShader:Gs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gs.equirect_vert,fragmentShader:Gs.equirect_frag},distance:{uniforms:wo([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gs.distance_vert,fragmentShader:Gs.distance_frag},shadow:{uniforms:wo([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Gs.shadow_vert,fragmentShader:Gs.shadow_frag}};Ks.physical={uniforms:wo([Ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Gs.meshphysical_vert,fragmentShader:Gs.meshphysical_frag};var qs={r:0,b:0,g:0},Js=new H,Ys=new Pt;Ys.set(-1,0,0,0,1,0,0,0,1);function Xs(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new ti(new Gi(1,1,1),new jo({name:`BackgroundCubeMaterial`,uniforms:Co(Ks.backgroundCube.uniforms),vertexShader:Ks.backgroundCube.vertexShader,fragmentShader:Ks.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Js.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ys),l.material.toneMapped=zt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ti(new yo(2,2),new jo({name:`BackgroundMaterial`,uniforms:Co(Ks.background.uniforms),vertexShader:Ks.background.vertexShader,fragmentShader:Ks.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=zt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(qs,Do(e)),n.buffers.color.setClear(qs.r,qs.g,qs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Zs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Qs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function $s(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ec(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Fr,s=new Pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tc=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Bi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gi(5,5,5),i=new jo({name:`CubemapFromEquirect`,uniforms:Co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ti(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Cs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},nc=256,rc=3,ic=20,ac=256,oc=16,sc=3,cc=new V,lc=new U,uc=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new ti(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cc}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lc));let h=new Cs(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nc,Tt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dc(e,!1,!1),n=Math.log2(e)-rc;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pc(),this._integrationMaterial=mc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/oc);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sc)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ac*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function dc(e,t,n){return new tc(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:ze,depthBuffer:n})}function fc(e,t,n){return new jo({name:e,uniforms:t,vertexShader:Gs.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pc(){return fc(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ac}u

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
	`)}function mc(){return fc(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oc}},`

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
	`)}function hc(){return fc(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ic}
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
	`)}function gc(){return fc(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _c(){return fc(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new tc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new uc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new uc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function yc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?yr:vr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function xc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Cc(e,t,n){let r=new WeakMap,i=new Xt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new $t(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function wc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Tc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ec(e,t,n,r,i,a){let o=new Qt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new jr;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ti(u,d),p=new vs(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Hi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},zt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Dc=new Yt,Oc=new Hi(1,1),kc=new Ui(1),Ac=new $t,jc=new en,Mc=new Bi,Nc=[],Pc=[],Fc=new Float32Array(16),Ic=new Float32Array(9),Lc=new Float32Array(4);function Rc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Nc[i];if(a===void 0&&(a=new Float32Array(i),Nc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function zc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Bc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Vc(e,t){let n=Pc[t];n===void 0&&(n=new Int32Array(t),Pc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Hc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2fv(this.addr,t),Bc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(zc(n,t))return;e.uniform3fv(this.addr,t),Bc(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4fv(this.addr,t),Bc(n,t)}}function Kc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Lc.set(r),e.uniformMatrix2fv(this.addr,!1,Lc),Bc(n,r)}}function qc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Ic.set(r),e.uniformMatrix3fv(this.addr,!1,Ic),Bc(n,r)}}function Jc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(zc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Bc(n,t)}else{if(zc(n,r))return;Fc.set(r),e.uniformMatrix4fv(this.addr,!1,Fc),Bc(n,r)}}function Yc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2iv(this.addr,t),Bc(n,t)}}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zc(n,t))return;e.uniform3iv(this.addr,t),Bc(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4iv(this.addr,t),Bc(n,t)}}function $c(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(zc(n,t))return;e.uniform2uiv(this.addr,t),Bc(n,t)}}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(zc(n,t))return;e.uniform3uiv(this.addr,t),Bc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(zc(n,t))return;e.uniform4uiv(this.addr,t),Bc(n,t)}}function rl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?rl(Oc):Dc,n.setTexture2D(t||a,i)}function al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||jc,i)}function ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?rl(kc):Mc,n.setTextureCube(t||a,i)}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ac,i)}function cl(e){switch(e){case 5126:return Hc;case 35664:return Uc;case 35665:return Wc;case 35666:return Gc;case 35674:return Kc;case 35675:return qc;case 35676:return Jc;case 5124:case 35670:return Yc;case 35667:case 35671:return Xc;case 35668:case 35672:return Zc;case 35669:case 35673:return Qc;case 5125:return $c;case 36294:return el;case 36295:return tl;case 36296:return nl;case 35678:case 36198:case 36298:case 36306:case 35682:return il;case 35679:case 36299:case 36307:return al;case 35680:case 36300:case 36308:case 36293:return ol;case 36289:case 36303:case 36311:case 36292:return sl}}function ll(e,t){e.uniform1fv(this.addr,t)}function ul(e,t){let n=Rc(t,this.size,2);e.uniform2fv(this.addr,n)}function dl(e,t){let n=Rc(t,this.size,3);e.uniform3fv(this.addr,n)}function fl(e,t){let n=Rc(t,this.size,4);e.uniform4fv(this.addr,n)}function pl(e,t){let n=Rc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ml(e,t){let n=Rc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hl(e,t){let n=Rc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gl(e,t){e.uniform1iv(this.addr,t)}function _l(e,t){e.uniform2iv(this.addr,t)}function vl(e,t){e.uniform3iv(this.addr,t)}function yl(e,t){e.uniform4iv(this.addr,t)}function bl(e,t){e.uniform1uiv(this.addr,t)}function xl(e,t){e.uniform2uiv(this.addr,t)}function Sl(e,t){e.uniform3uiv(this.addr,t)}function Cl(e,t){e.uniform4uiv(this.addr,t)}function wl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?rl(Oc):Dc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||jc,a[e])}function El(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?rl(kc):Mc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Dl(e,t,n){let r=this.cache,i=t.length,a=Vc(n,i);zc(r,a)||(e.uniform1iv(this.addr,a),Bc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ac,a[e])}function Ol(e){switch(e){case 5126:return ll;case 35664:return ul;case 35665:return dl;case 35666:return fl;case 35674:return pl;case 35675:return ml;case 35676:return hl;case 5124:case 35670:return gl;case 35667:case 35671:return _l;case 35668:case 35672:return vl;case 35669:case 35673:return yl;case 5125:return bl;case 36294:return xl;case 36295:return Sl;case 36296:return Cl;case 35678:case 36198:case 36298:case 36306:case 35682:return wl;case 35679:case 36299:case 36307:return Tl;case 35680:case 36300:case 36308:case 36293:return El;case 36289:case 36303:case 36311:case 36292:return Dl}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cl(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ol(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Nl(e,t){e.seq.push(t),e.map[t.id]=t}function Pl(e,t,n){let r=e.name,i=r.length;for(Ml.lastIndex=0;;){let a=Ml.exec(r),o=Ml.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Nl(n,l===void 0?new kl(s,e,t):new Al(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new jl(s),Nl(n,e)),n=e}}}var Fl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Pl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Il(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ll=37297,Rl=0;function zl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Bl=new Pt;function Vl(e){zt._getMatrix(Bl,zt.workingColorSpace,e);let t=`mat3( ${Bl.elements.map(e=>e.toFixed(4))} )`;switch(zt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zl(e.getShaderSource(t),r)}return i}function Ul(e,t){let n=Vl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Wl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gl(e,t){let n=Wl[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Kl=new V;function ql(){return zt.getLuminanceCoefficients(Kl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Kl.x.toFixed(4)}, ${Kl.y.toFixed(4)}, ${Kl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Jl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zl).join(`
`)}function Yl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zl(e){return e!==``}function Ql(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $l(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eu=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(e){return e.replace(eu,nu)}function nu(e,t){let n=Gs[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return tu(n)}var ru=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(e){return e.replace(ru,au)}function au(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ou(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var su={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function cu(e){return su[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var lu={302:`ENVMAP_MODE_REFRACTION`};function uu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:lu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var du={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:du[e.combine]||`ENVMAP_BLENDING_NONE`}function pu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=cu(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=uu(n),d=fu(n),f=Jl(n),p=Yl(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Zl).join(`
`),g.length>0&&(g+=`
`)):(h=[ou(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zl).join(`
`),g=[ou(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Gs.tonemapping_pars_fragment,n.toneMapping===0?``:Gl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Gs.colorspace_pars_fragment,Ul(`linearToOutputTexel`,n.outputColorSpace),ql(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zl).join(`
`)),o=tu(o),o=Ql(o,n),o=$l(o,n),s=tu(s),s=Ql(s,n),s=$l(s,n),o=iu(o),s=iu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Il(i,i.VERTEX_SHADER,v),x=Il(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Hl(i,b,`vertex`),n=Hl(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Fl(i,m),w=Xl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ll)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rl++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var mu=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gu(e),t.set(e,n)),n}},gu=class{constructor(e){this.id=mu++,this.code=e,this.usedTimes=0}};function _u(e){return e===1030||e===37490||e===36285}function vu(e,t,n,r,i,a){let o=new fn,s=new hu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ks[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?L.length-1:null,envMapSize:ne?L[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&_u(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&zt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&zt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ks[t];n=Oo.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new pu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function yu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Su(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||bu),r.length>1&&r.sort(t||xu),i.length>1&&i.sort(t||xu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Cu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Su,e.set(t,[i])):n>=r.length?(i=new Su,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function Tu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Eu=0;function Du(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ou(e){let t=new wu,n=Tu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new H,o=new H;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Du);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Eu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ku(e){let t=new Ou(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Au(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ku(e),t.set(n,[a])):r>=i.length?(a=new ku(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var ju=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mu=`uniform sampler2D shadow_pass;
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
}`,Nu=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Pu=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Fu=new H,Iu=new V,Lu=new V;function Ru(e,t,n){let i=new _i,a=new B,s=new B,c=new Xt,l=new Po,u=new Fo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new jo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:ju,fragmentShader:Mu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new jr;y.setAttribute(`position`,new _r(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ti(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Qt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Hi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new tc(a.x),p.map.depthTexture=new Ui(a.x,m)):(p.map=new Qt(a.x,a.y),p.map.depthTexture=new Hi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Iu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Iu),Lu.copy(e.position),Lu.add(Nu[t]),e.up.copy(Pu[t]),e.lookAt(Lu),e.updateMatrixWorld(),n.makeTranslation(-Iu.x,-Iu.y,-Iu.z),Fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Fu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Qt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function zu(e,t){function n(){let t=!1,n=new Xt,r=null,i=new Xt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),te=M>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Xt().fromArray(re),oe=new Xt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(te&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function Ce(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:ze}}function Bu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:zt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ce(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(e,t){let n=f.get(e);if(e.isVideoTexture&&Oe(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let fe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},pe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},me={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function he(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,fe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,fe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,fe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,pe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,pe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),N(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=le(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ye(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ge(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=zt.getPrimaries(zt.workingColorSpace),n=t.colorSpace===``?null:zt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=ke(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);he(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ve(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Vs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Vs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Ae(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Ae(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=zt.getPrimaries(zt.workingColorSpace),o=t.colorSpace===``?null:zt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=ke(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);he(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ae(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ee(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;De(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);De(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ee(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ee(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?de(t.depthTexture,0):ue(t.depthTexture,0);let o=i.__webglTexture,s=Ee(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)De(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function De(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Oe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(zt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?ye(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=de,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&we(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,re),N(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&De(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ee(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),he(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),he(o,r),xe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&we(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(De(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Te.length=0,Te.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Te.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Te))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function Vu(e,t){function n(n,r=``){let i,a=zt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Hu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uu=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jo({vertexShader:Hu,fragmentShader:Uu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ti(new yo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gu=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Wu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,k=null,A=null,ee=new hs;ee.viewport=new Xt;let j=new hs;j.viewport=new Xt;let te=[ee,j],M=new ws,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new jn,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Qt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Hi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Qt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ot*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new hs,o.layers.enable(n),o.viewport=new Xt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Wi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let F=new Us;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Ku=new H,qu=new Pt;qu.set(-1,0,0,0,1,0,0,0,1);function Ju(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Do(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ku.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(qu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Yu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Xu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zu=null;function Qu(){return Zu===null&&(Zu=new ii(Xu,16,16,k,g),Zu.name=`DFG_LUT`,Zu.minFilter=o,Zu.magFilter=o,Zu.wrapS=t,Zu.wrapT=t,Zu.generateMipmaps=!1,Zu.needsUpdate=!0),Zu}var $u=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=Re;let se=0,ce=0,F=null,le=-1,ue=null,de=new Xt,fe=new Xt,pe=null,me=new U(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Xt(0,0,ge,_e),Se=new Xt(0,0,ge,_e),Ce=!1,we=new _i,Te=new yi,Ee=!1,De=!1,Oe=new H,ke=new V,Ae=new Xt,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,ze,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),z(`WebGLRenderer: `+e.message),e}function ct(){Fe=new yc(I),Fe.init(),at=new Vu(I,Fe),Ie=new $s(I,Fe,e,at),L=new zu(I,Fe),Ie.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),ie=I.createFramebuffer(),ae=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new Sc(I),ze=new yu,Be=new Bu(I,Fe,L,ze,Ie,at,Le),Ve=new vc(P),He=new Ws(I),ot=new Zs(I,He),Ue=new bc(I,He,Le,ot),We=new wc(I,Ue,He,ot,Le),nt=new Cc(I,Ie,Be),Qe=new ec(ze),Ke=new vu(P,Ve,Fe,Ie,ot,Qe),qe=new Ju(P,ze),Je=new Cu,Xe=new Au(Fe),tt=new Xs(P,Ve,L,We,x,s),$e=new Ru(P,We,Ie),st=new Yu(I,Le,Ie,L),rt=new Qs(I,Fe,Le),it=new xc(I,Fe,Le),Le.programs=Ke.programs,P.capabilities=Ie,P.extensions=Fe,P.properties=ze,P.renderLists=Je,P.shadowMap=$e,P.state=L,P.info=Le}S!==1009&&(N=new Ec(S,t.width,t.height,o,r,i));let lt=new Gu(P,I);this.xr=lt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){lt.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),tt.dispose(),Je.dispose(),Xe.dispose(),Be.dispose(),ze.dispose(),Ve.dispose(),We.dispose(),Ue.dispose(),ot.dispose(),st.dispose(),Ke.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),ne=!0}function dt(){Ze(`WebGLRenderer: Context Restored.`),ne=!1;let e=Le.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;ct(),Le.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function ft(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),ze.remove(e)}function ht(e){let t=ze.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=He.get(c),g=it,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?He.get(c).bytesPerElement:1,o=ze.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Ee===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),j=Xe.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),re!==null&&re.updateLights(j.state.lightsArray),De=this.localClippingEnabled,Ee=Qe.init(this.clippingPlanes,De),Ee===!0&&Qe.setGlobalState(this.clippingPlanes,t),re!==null&&$e.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),j=M.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ze.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new Us;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=N!==null&&(F===null||n)&&N.begin(P,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,F),j=Xe.get(e,M.length),j.init(t),j.state.textureUnits=Be.getTextureUnits(),M.push(j),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,Ge,t.reversedDepth),De=this.localClippingEnabled,Ee=Qe.init(this.clippingPlanes,De),k=Je.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,P.sortObjects)}St(e,t,0,P.sortObjects),k.finish(),re!==null&&re.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(ye,be),Me=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Me&&tt.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Qe.beginShadows();let i=j.state.shadowsArray;if($e.render(i,e,t),Ee===!0&&Qe.endShadows(),(r&&N.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Me&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(k,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Me&&tt.render(e),Ct(k,e,t)}F!==null&&ce===0&&(Be.updateMultisampleRenderTarget(F),Be.updateRenderTargetMipmap(F)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),ot.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(j=M[M.length-1],Be.setTextureUnits(j.state.textureUnits),Ee===!0&&Qe.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,re!==null&&re.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=We.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=We.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&Qe.setGlobalState(P.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Qt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(me),he=P.getClearAlpha(),he<1&&P.setClearColor(0xffffff,.5),P.clear(),Me&&tt.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&Qe.setGlobalState(P.clippingPlanes,r),Tt(e,n,r),Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Be.updateMultisampleRenderTarget(a),Be.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(me,he),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=je);let r=ze.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return B(e,s),d}else s.uniforms=Ke.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),B(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=ze.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function B(e,t){let n=ze.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=je),Be.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:zt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ze.get(r),y=j.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,Be),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,Be),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,Be),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,Be)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,Be))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,Be),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,Be),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,Be));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&nt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Qu()),w){if(E.setValue(I,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&Mt(O,T),a&&r.fog===!0&&qe.refreshFogUniforms(O,a),qe.refreshMaterialUniforms(O,r,ve,_e,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Fl.upload(I,At(v),O,Be)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fl.upload(I,At(v),O,Be),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,S),st.bind(n,S)}}return S}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=ze.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ze.get(e.texture).__webglTexture=t,ze.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ze.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=ze.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)Be.setupRenderTarget(e);else if(o.__hasExternalTextures)Be.rebindTextures(e,ze.get(e.texture).__webglTexture,ze.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ze.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Be.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ze.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Be.useMultisampledRTT(e)===!1?ze.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ie),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=ze.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ze.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ze.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Pt(e){let t=ze.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=F===null?null:ze.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ze.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:ze.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await et(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Be.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(Be.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Be.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Be.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ze.get(e),r=ze.get(t),h=ze.get(n.__renderTarget),g=ze.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ze.has(e)){let n=ze.get(e),r=ze.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ae),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){ze.get(e).__webglFramebuffer===void 0&&Be.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Be.setTextureCube(e,0):e.isData3DTexture?Be.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Be.setTexture2DArray(e,0):Be.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}},ed={sugar:{name:`Sugar`,base:18},timber:{name:`Timber`,base:12},cloth:{name:`Cloth`,base:28},tobacco:{name:`Tobacco`,base:34},rum:{name:`Rum`,base:42},powder:{name:`Gunpowder`,base:55},spices:{name:`Spices`,base:75}},td=Math.PI*2,K=Math.PI/180;function q(e,t,n){return e<t?t:e>n?n:e}function nd(e,t,n){return e+(t-e)*n}function rd(e){return e=((e+Math.PI)%td+td)%td-Math.PI,e===-Math.PI?Math.PI:e}function id(e){return(e%td+td)%td}function ad(e,t,n,r){return n<=0?t:t+(e-t)*Math.exp(-r/n)}function od(e,t,n){let r=t-e;return Math.abs(r)<=n?t:e+Math.sign(r)*n}function sd(e,t){let n=e.length;if(n===0)return 0;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];for(let r=1;r<n;r++){let[n,i]=e[r];if(t<=n){let[a,o]=e[r-1];return nd(o,i,(t-a)/(n-a))}}return e[n-1][1]}function J(e){return{x:Math.sin(e),z:-Math.cos(e)}}function cd(e,t){return id(Math.atan2(e,-t))}function ld(e,t,n){let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)}function ud(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function dd(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function fd(e,t){return ud((e^dd(t))>>>0)}function Y(e,t,n){return t+(n-t)*e()}var pd=ed,md=Object.keys(ed),hd=()=>Object.fromEntries(md.map(e=>[e,0])),gd=e=>md.reduce((t,n)=>t+e[n],0),_d={produces:{normal:90,bias:.62},normal:{normal:40,bias:1},wants:{normal:14,bias:1.55}};function vd(e){return Object.fromEntries(md.map(t=>{let n=_d[e[t]];return[t,{stock:n.normal,normal:n.normal,bias:n.bias,attitude:e[t]}]}))}function yd(e){let t=fd(e,`markets`),n=[...md];for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}let r=Object.fromEntries(md.map(e=>[e,`normal`])),i={...r};return r[n[0]]=r[n[1]]=`produces`,i[n[0]]=i[n[1]]=`wants`,i[n[2]]=i[n[3]]=`produces`,r[n[2]]=r[n[3]]=`wants`,r[n[4]]=`produces`,i[n[5]]=`produces`,[vd(r),vd(i)]}function bd(e,t){let[n,r]=yd(e),i=[n,r].slice(0,t),a=fd(e,`markets-extra`);for(let e=2;e<t;e++){let e=[...md];for(let t=e.length-1;t>0;t--){let n=Math.floor(a()*(t+1));[e[t],e[n]]=[e[n],e[t]]}let t=Object.fromEntries(md.map(e=>[e,`normal`])),n=a()<.5?2:3;for(let r=0;r<n;r++)t[e[r]]=`produces`;t[e[n]]=t[e[n+1]]=`wants`,i.push(vd(t))}return i}function xd(){let e=vd(Object.fromEntries(md.map(e=>[e,`normal`])));for(let t of md)e[t].normal=e[t].stock=20;return e}function Sd(e,t){let n=e[t],r=Math.sqrt(n.normal/Math.max(n.stock,n.normal*.12));return q(pd[t].base*n.bias*r,pd[t].base*.25,pd[t].base*3.5)}var Cd=(e,t)=>Math.ceil(Sd(e,t)*1.08),wd=(e,t)=>Math.max(1,Math.floor(Sd(e,t)*.92));function Td(e,t){let n=1-Math.exp(-t/600);for(let t of md)e[t].stock+=(e[t].normal-e[t].stock)*n}var Ed=[`navy`,`azure`,`lion`,`brethren`],Dd={navy:{name:`Royal Navy`,short:`Navy`,kind:`navy`,colour:`#24406e`},azure:{name:`Azure Coast Company`,short:`Azure Co.`,kind:`company`,colour:`#2f78b8`},lion:{name:`Golden Lion Company`,short:`Lion Co.`,kind:`company`,colour:`#c9962a`},brethren:{name:`Brethren of the Red Hand`,short:`Red Hand`,kind:`pirates`,colour:`#9a1f16`}};function Od(){return{navy:0,azure:0,lion:0,brethren:-15}}function kd(e){return e<=-60?`Hated`:e<=-30?`Hostile`:e<-5?`Wary`:e<25?`Neutral`:e<60?`Friendly`:`Honoured`}function Ad(e){return e===`azure`?`lion`:e===`lion`?`azure`:null}function jd(e,t,n){let r=e.rep[t];e.rep[t]=q(r+n,-100,100);let i=kd(r),a=kd(e.rep[t]);if(i===a)return;let o=e.rep[t]>r,s=t===`brethren`?`The Red Hand`:t===`navy`?`The Royal Navy`:`The ${Dd[t].name}`,c=t===`brethren`,l=a===`Neutral`?`${s} no longer ${c?`have`:`has`} any quarrel with you.`:`${s} now count${c?``:`s`} you ${a.toLowerCase()}.`;e.events.push({type:`message`,text:l,tone:o?`good`:`bad`})}function Md(e,t){for(let n of Ed){let r=e.rep[n],i=t/120;e.rep[n]=r>0?Math.max(0,r-i):Math.min(0,r+i)}}var Nd={company:{attack:{self:-12,navy:-4,rival:3},raid:{self:-12,navy:-4,rival:4,brethren:3},capture:{self:-16,navy:-6,rival:5,brethren:4},sink:{self:-18,navy:-6,rival:4,brethren:2}},navy:{attack:{self:-10,brethren:4},raid:{self:-10,brethren:6},capture:{self:-15,brethren:10},sink:{self:-15,brethren:10}},pirates:{attack:{self:-12,navy:2},raid:{self:-10,navy:4,companies:2},capture:{self:-14,navy:8,companies:4},sink:{self:-12,navy:10,companies:4}}};function Pd(e,t,n,r=!1){if(!t)return;let i=Nd[Dd[t].kind][n];jd(e,t,i.self),i.navy&&t!==`navy`&&!(r&&i.navy<0)&&jd(e,`navy`,i.navy);let a=Ad(t);if(i.rival&&a&&jd(e,a,i.rival),i.companies)for(let t of Ed)Dd[t].kind===`company`&&jd(e,t,i.companies);i.brethren&&t!==`brethren`&&jd(e,`brethren`,i.brethren)}function Fd(e,t){return kd(e.rep.navy)!==`Friendly`&&kd(e.rep.navy)!==`Honoured`?0:Math.round((t.spec.id===`brig`?400:250)*(e.rep.navy>=60?1.5:1))}function Id(e,t){let n=e.ports.findIndex(e=>e.islandId===t);return n<0?null:n%2==0?`azure`:`lion`}function Ld(e,t){let n=Id(e,t);return n?{Hated:-.15,Hostile:-.1,Wary:-.05,Neutral:0,Friendly:.05,Honoured:.1}[kd(e.rep[n])]:0}function Rd(e){return e.rep.brethren<-5}var zd={round:{name:`Round shot`,description:`Holes the hull: flooding and structural damage.`,muzzleSpeed:70,defaultElevationDeg:7,maxRange:150,dispersionDeg:1.6,pellets:1,reloadMul:1,aimHeight:1.2,damage:{hull:.05,leak:.0025,sails:.01,crew:.8}},chain:{name:`Chain shot`,description:`Shreds sails and rigging: the enemy slows down.`,muzzleSpeed:62,defaultElevationDeg:9,maxRange:115,dispersionDeg:2.4,pellets:1,reloadMul:1.15,aimHeight:9,damage:{hull:.01,leak:0,sails:.075,crew:.4}},grape:{name:`Grapeshot`,description:`A spray of small balls at short range: kills crew.`,muzzleSpeed:58,defaultElevationDeg:5,maxRange:70,dispersionDeg:6,pellets:6,reloadMul:.9,aimHeight:2.4,damage:{hull:.003,leak:0,sails:.004,crew:.55}}},Bd=[`sailing`,`guns`,`repair`,`pumps`,`boarding`],Vd={balanced:{label:`Balanced`,weights:{sailing:12,guns:14,repair:6,pumps:5,boarding:3}},battle:{label:`Battle stations`,weights:{sailing:10,guns:22,repair:4,pumps:3,boarding:1}},damage:{label:`Damage control`,weights:{sailing:9,guns:7,repair:12,pumps:12,boarding:0}},boarding:{label:`Prepare to board`,weights:{sailing:9,guns:8,repair:3,pumps:3,boarding:17}},passage:{label:`Passage`,weights:{sailing:14,guns:5,repair:3,pumps:2,boarding:0}}},Hd=[`balanced`,`battle`,`damage`,`boarding`];function Ud(e,t){let n=Math.max(0,Math.floor(e+1e-9)),r={sailing:0,guns:0,repair:0,pumps:0,boarding:0},i=Bd.reduce((e,n)=>e+Math.max(0,t[n]),0);if(n===0||i<=0)return r;let a=[],o=0;for(let e of Bd){let s=n*Math.max(0,t[e])/i;r[e]=Math.floor(s),o+=r[e],a.push({r:e,frac:s-r[e]})}a.sort((e,t)=>t.frac-e.frac||Bd.indexOf(e.r)-Bd.indexOf(t.r));for(let e=0;e<n-o;e++)r[a[e%a.length].r]+=1;return r}function Wd(e,t,n){return{...e,[t]:Math.max(0,e[t]+n)}}var Gd=9.81;function Kd(e,t=1){if(e.length>8)throw Error(`At most 8 waves supported`);return e.map(e=>{let n=J(e.directionDeg*K),r=td/e.wavelength,i=e.steepness*t;return{dx:n.x,dz:n.z,k:r,c:Math.sqrt(Gd/r),a:i/r,steepness:i,phase0:e.phase??0}})}function qd(e,t,n=[]){n.length=e.length;for(let r=0;r<e.length;r++){let i=e[r],a=(i.k*i.c*t+i.phase0)%td;n[r]=a<0?a+td:a}return n}function Jd(e,t,n,r,i={x:0,y:0,z:0}){let a=0,o=0,s=0;for(let i=0;i<e.length;i++){let c=e[i],l=c.k*(c.dx*n+c.dz*r)-t[i],u=Math.cos(l);a+=c.dx*c.a*u,o+=c.a*Math.sin(l),s+=c.dz*c.a*u}return i.x=a,i.y=o,i.z=s,i}function Yd(e,t,n,r,i={x:0,y:1,z:0}){let a=1,o=0,s=0,c=0,l=0,u=1;for(let i=0;i<e.length;i++){let d=e[i],f=d.k*(d.dx*n+d.dz*r)-t[i],p=d.steepness*Math.sin(f),m=d.steepness*Math.cos(f);a-=d.dx*d.dx*p,o+=d.dx*m,s-=d.dx*d.dz*p,c-=d.dx*d.dz*p,l+=d.dz*m,u-=d.dz*d.dz*p}let d=l*s-u*o,f=u*a-c*s,p=c*o-l*a,m=Math.hypot(d,f,p)||1;return d/=m,f/=m,p/=m,i.x=d,i.y=f,i.z=p,i}var Xd={x:0,y:0,z:0};function Zd(e,t,n,r,i=4){let a=n,o=r;for(let s=0;s<i;s++)Jd(e,t,a,o,Xd),a=n-Xd.x,o=r-Xd.z;return Jd(e,t,a,o,Xd).y}function Qd(e,t,n,r,i,a=4){let o=n,s=r;for(let i=0;i<a;i++)Jd(e,t,o,s,Xd),o=n-Xd.x,s=r-Xd.z;return Yd(e,t,o,s,i),Jd(e,t,o,s,Xd).y}function $d(e){let t=new Float32Array(32);return e.forEach((e,n)=>{t[n*4+0]=e.dx,t[n*4+1]=e.dz,t[n*4+2]=e.k,t[n*4+3]=e.steepness}),{params:t,count:e.length}}function ef(e){return e.reduce((e,t)=>e+t.a,0)}function tf(){return{heave:0,pitch:0,roll:0,vHeave:0,vPitch:0,vRoll:0}}function nf(e,t,n,r,i,a,o,s={heave:0,pitch:0,roll:0}){let c=J(i),l={x:-c.z,z:c.x},u=a*.4,d=o*.5,f=Zd(e,t,n+c.x*u,r+c.z*u),p=Zd(e,t,n-c.x*u,r-c.z*u),m=Zd(e,t,n+l.x*d,r+l.z*d),h=Zd(e,t,n-l.x*d,r-l.z*d),g=Zd(e,t,n,r);return s.heave=(f+p+m+h+2*g)/6,s.pitch=Math.atan2(f-p,2*u),s.roll=Math.atan2(h-m,2*d),s}function rf(e,t,n,r,i){let a=n,o=r;e.vHeave+=(a*(t.heave-e.heave)-o*e.vHeave)*i,e.vPitch+=(a*(t.pitch-e.pitch)-o*e.vPitch)*i,e.vRoll+=(a*(t.roll-e.roll)-o*e.vRoll)*i,e.heave+=e.vHeave*i,e.pitch+=e.vPitch*i,e.roll+=e.vRoll*i}var af={propulsion:1,handling:1};function of(e,t){let n=t=>{throw Error(`ships.json "${e}": ${t}`)};t.length>0&&t.beam>0&&t.maxSpeed>0||n(`length, beam and maxSpeed must be positive`),(!Array.isArray(t.sailLevels)||t.sailLevels.length<2)&&n(`sailLevels needs at least two entries`),(!Array.isArray(t.polar)||t.polar.length<2)&&n(`polar needs at least two points`),t.polar.forEach((e,r)=>{Array.isArray(e)&&e.length===2||n(`polar[${r}] must be [angleDeg, efficiency]`),r>0&&e[0]<=t.polar[r-1][0]&&n(`polar angles must be strictly increasing`)}),t.crewMax>0&&t.sailingCrew>0&&t.crewPerGun>0||n(`crewMax, sailingCrew, crewPerGun must be positive`),(!Array.isArray(t.gunZ)||t.gunZ.length<1)&&n(`gunZ needs at least one gun position`),t.reloadTime>0||n(`reloadTime must be positive`),t.cargoCapacity>=0||n(`cargoCapacity must be zero or more`),[1,2,3].includes(t.masts)||n(`masts must be 1, 2 or 3`),t.hullStrength>0&&t.price>0||n(`hullStrength and price must be positive`);let{turnRate:r,maxHeelDeg:i,...a}=t;return{...a,id:e,shotWeight:1,turnRate:r*K,maxHeel:i*K}}function sf(e=0,t=0,n=0){return{x:e,z:t,heading:n,speed:0,yawRate:0,sailTarget:0,sail:0,heel:0,efficiency:0,angleOffWind:0}}function cf(e,t){return rd(t.fromHeading-e)}function lf(e,t){return sd(e.polar,Math.abs(t)/K)}function uf(e,t,n,r){let i=q(r/e.referenceWind,0,1.5);return e.maxSpeed*t*n*i}function df(e){let t=Math.abs(e)/K;return t<40?`In irons`:t<70?`Close-hauled`:t<110?`Beam reach`:t<155?`Broad reach`:`Running`}function ff(e,t,n,r,i,a=af){n.sailStep!==0&&a.handling>0&&(e.sailTarget=q(e.sailTarget+n.sailStep,0,t.sailLevels.length-1));let o=t.sailLevels[e.sailTarget],s=1/Math.max(1,t.sailLevels.length-1);e.sail=od(e.sail,o,s/t.sailStepTime*a.handling*i);let c=cf(e.heading,r);e.angleOffWind=Math.abs(c),e.efficiency=lf(t,c);let l=uf(t,e.sail,e.efficiency,r.speed)*q(a.propulsion,0,1);e.speed=ad(e.speed,l,l>e.speed?t.accelTau:t.decelTau,i);let u=q(t.minSteerage+(1-t.minSteerage)*(e.speed/(.5*t.maxSpeed)),0,1),d=q(n.rudder,-1,1);e.yawRate=ad(e.yawRate,d*t.turnRate*u*q(a.handling,0,1),t.yawTau,i),e.heading=((e.heading+e.yawRate*i)%(Math.PI*2)+Math.PI*2)%(Math.PI*2),e.speed=Math.max(0,e.speed-Math.abs(e.yawRate)*e.speed*t.turnSpeedLoss*i);let f=Math.sin(c),p=q(r.speed/t.referenceWind,0,1.5),m=-f*e.sail*p*t.maxHeel;e.heel=ad(e.heel,m,1.5,i);let h=J(e.heading),g={x:-h.z,z:h.x},_=-f*e.sail*r.speed*t.leeway;e.x+=(h.x*e.speed+g.x*_)*i,e.z+=(h.z*e.speed+g.z*_)*i}function pf(e=9,t=.2){return{points:[],sinceEmit:0,life:e,interval:t}}function mf(e,t,n,r,i,a,o,s){for(let t of e.points)t.age+=s;for(;e.points.length&&e.points[0].age>=e.life;)e.points.shift();e.sinceEmit+=s;let c=Math.min(1,i/(.6*a));if(e.sinceEmit>=e.interval&&(e.sinceEmit=0,c>.05)){let i=J(r);e.points.push({x:t-i.x*o,z:n-i.z*o,age:0,strength:c}),e.points.length>64&&e.points.shift()}}function hf(e){let t=[],n=e.points,r=0;for(let i=n.length-1;i>=0;i--){let a=n[i].age/e.life,o=a<.15?1:a<.4?2:3;r>0&&(r--,i!==0)||(t.push(n[i]),r=o-1)}return t}var gf=6,_f=5;function vf(e,t,n,r=0,i=0){t.fill(0),n?.fill(0);let a=e.filter(e=>e.points.length>0).map(e=>{let t=e.points[e.points.length-1];return{t:e,d:Math.hypot(t.x-r,t.z-i),samples:hf(e)}}).sort((e,t)=>e.d-t.d),o=0;for(let e=0;e<a.length&&o<64;e++){let{t:r,samples:i}=a[e],s=64-o;if(s<gf&&i.length>s)break;let c=Math.min(i.length,s),l=c<i.length;for(let e=0;e<c;e++){let a=i[e],s=i[e-1]??i[e+1],u=0,d=0;if(s){u=e>0?s.x-a.x:a.x-s.x,d=e>0?s.z-a.z:a.z-s.z;let t=Math.hypot(u,d)||1;u/=t,d/=t}let f=c-1-e,p=l&&f<_f?(f+1)/6:1;t[o*4]=a.x,t[o*4+1]=a.z,t[o*4+2]=a.age/r.life,t[o*4+3]=a.strength*p,n&&(n[o*2]=u,n[o*2+1]=d),o++}}return o}var yf=zd,bf=[`round`,`chain`,`grape`];function xf(e,t,n,r,i,a,o){return{id:e,name:t,team:n,spec:r,ship:sf(i,a,o),float:tf(),wake:pf(),hull:1,leak:0,water:0,sails:1,crew:r.crewMax,crewWeights:{...Vd.balanced.weights},preset:`balanced`,ammo:`round`,reload:{port:0,starboard:0},status:`active`,sinkTime:0,gold:0,grappledWith:null,aground:!1,cargo:hd(),order:null,hired:!1,alarmed:!1,carriesMap:!1,smuggler:null,kegs:0,escortOf:null,escortSide:1,upgrades:{},faction:null,insulted:!1,lastHitBy:null,patrol:!1}}function Sf(e){return Ud(e.crew,e.crewWeights)}function Cf(e){return Math.ceil(e.crew-1e-9)}function wf(e){return e.spec.gunZ.length}function Tf(e){let t=wf(e)*e.spec.crewPerGun;return q(Sf(e).guns/t,0,1)}function Ef(e,t){let n=Tf(e);return n<=0?1/0:e.spec.reloadTime*yf[t].reloadMul/(.25+.75*n)}function Df(e){if(e.status===`sinking`)return{propulsion:0,handling:0};if(e.grappledWith!==null)return{propulsion:0,handling:.15};let t=Sf(e).sailing,n=q(t/e.spec.sailingCrew,0,1),r=1-.55*e.water,i=.3+.7*e.sails;return{propulsion:t>0?(.2+.8*n)*i*r:0,handling:t>0?(.35+.65*n)*r:0}}function Of(e,t,n,r=1){let i=yf[t].damage,a=r/e.spec.hullStrength,o=r/Math.sqrt(e.spec.hullStrength),s;n===`hull`?(e.hull=Math.max(0,e.hull-i.hull*a),e.leak+=i.leak*a,e.sails=Math.max(0,e.sails-i.sails*o),s=i.crew):(e.sails=Math.max(0,e.sails-Math.max(i.sails,.03)*o),s=i.crew*.35);let c=e.crew;return e.crew=Math.max(0,e.crew-s),c-e.crew}function kf(e,t){if(e.status===`sinking`){e.sinkTime+=t;return}let n=Sf(e),r=n.repair*e.spec.repairRate*t,i=Math.min(e.leak,r);e.leak-=i,r-=i,r>0&&(e.sails=Math.min(1,e.sails+r*25),e.hull=Math.min(1,e.hull+r*6));let a=e.hull<=0?.02:0;e.water+=(e.leak+a)*t,e.water-=n.pumps*e.spec.pumpRate*t,e.water=q(e.water,0,1),e.water>=1&&(e.status=`sinking`,e.sinkTime=0,e.grappledWith=null)}function Af(e){let t=-1.1*e.water;if(e.status!==`sinking`)return t;let n=q(e.sinkTime/10,0,1);return t-n*n*(e.spec.draft+e.spec.rigHeight*.9)}var jf=2e3,Mf=-1.6,Nf=[`Calloway Bay`,`Port Saltmarsh`,`Fairhaven`,`Marrow Key`,`Santa Brisa`,`Port Elspeth`],Pf=[`Port Royal Bay`,`Tortuga Sound`,`San Ysidro`,`Driftwood Harbour`,`Cape Mercy`,`Saint Aubin`],Ff=[`Gull Rock`,`Crab Cay`,`Bonefish Key`,`Turtle Isle`,`Lantern Cay`,`Dead Palm`,`Saltpan Isle`,`Heron Key`,`Smugglers Cay`,`Coral Bank`,`Widow Rock`,`Parrot Isle`,`Sandspit`,`Mangrove Key`,`Blackrock`,`Goat Island`];function If(e,t,n){let r=Math.imul(e,668265261)^Math.imul(t,374761393)^n;return r=Math.imul(r^r>>>15,0x85ebca6b),r=Math.imul(r^r>>>13,0xc2b2ae35),((r^r>>>16)>>>0)/4294967296}function Lf(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=If(r,i,n),u=If(r+1,i,n),d=If(r,i+1,n),f=If(r+1,i+1,n);return(l+(u-l)*s+(d-l)*c+(l-u-d+f)*s*c)*2-1}function Rf(e,t,n){return Lf(e,t,n)*.6+Lf(e*2.1,t*2.1,n+1)*.28+Lf(e*4.3,t*4.3,n+2)*.12}function zf(e,t){let n=1;for(let r of e.lobes)n+=r.amp*Math.sin(r.k*t+r.phase);return e.radius*n}function Bf(e,t,n){let r=t-e.x,i=n-e.z,a=Math.hypot(r,i);if(a>e.radius*2.2)return-40;let o=zf(e,Math.atan2(i,r)),s=Rf(t/38,n/38,e.noiseSeed),c=a/(o*(1+.08*s)),l;if(c<1){let t=1-c*c;l=.8+e.peak*t**1.6*(.75+.25*(s+1)*.5)+2.2*t}else{let e=(c-1)*o;l=.8-e*.12-Math.max(0,e-12)*.35}if(e.dock){let r=Uf(t,n,e.dock.shoreX,e.dock.shoreZ,e.dock.x,e.dock.z);if(r<22){let i=1-r/22,a=q(Hf(t,n,e.dock.shoreX,e.dock.shoreZ,e.dock.x,e.dock.z),0,1);l=Math.min(l,l*(1-i)+i*(-.5-a*7))}}return Math.max(-40,l)}function Vf(e,t,n){let r=-40;for(let i of e.islands){let e=t-i.x,a=n-i.z;e*e+a*a>(i.radius*2.2)**2||(r=Math.max(r,Bf(i,t,n)))}return r}function Hf(e,t,n,r,i,a){let o=i-n,s=a-r;return((e-n)*o+(t-r)*s)/(o*o+s*s||1)}function Uf(e,t,n,r,i,a){let o=q(Hf(e,t,n,r,i,a),0,1);return Math.hypot(e-(n+(i-n)*o),t-(r+(a-r)*o))}function Wf(e,t,n,r,i,a,o){let s=[2,3,5].map(e=>({k:e,amp:Y(o,.03,e===2?.2:.11),phase:o()*Math.PI*2}));return{id:e,name:n,kind:t,x:r,z:i,radius:a,peak:t===`wild`?Y(o,4,8+a*.22):Y(o,10,8+a*.2),lobes:s,noiseSeed:Math.floor(o()*1e9)}}function Gf(e,t){let n=J(t),r=zf(e,Math.atan2(n.z,n.x))*.97,i=e.x+n.x*r,a=e.z+n.z*r;e.dock={shoreX:i,shoreZ:a,x:i+n.x*34,z:a+n.z*34,heading:t}}function Kf(e){let t=fd(e,`islands`),n=[],r=[...Ff],i=[...Nf],a=e=>e.splice(Math.floor(t()*e.length),1)[0],o=Wf(0,`base`,`Kestrel Cove`,0,170,72,t);o.name=`Kestrel Cove`,Gf(o,0),n.push(o);let s=t()*Math.PI*2,c=s+Y(t,100,160)*K;for(let e of[s,c]){let r=Y(t,750,1050),s=Math.sin(e)*r,c=o.z-Math.cos(e)*r,l=Wf(n.length,`port`,a(i),s,c,Y(t,95,130),t);Gf(l,cd(o.x-s,o.z-c)),n.push(l)}let l=0;for(;n.length<15&&l++<600;){let e=Y(t,28,110),i=Y(t,-1850,1850),o=Y(t,-1850,1850);Math.hypot(i,o)<260||n.every(t=>Math.hypot(t.x-i,t.z-o)>(t.radius+e)*1.3+140)&&n.push(Wf(n.length,`wild`,a(r)??`Isle ${n.length}`,i,o,e,t))}let u=fd(e,`islands-extra-ports`);l=0;let d=0,f=[...Pf,...i];for(;d<3&&l++<3e3;){let e=Y(u,85,115),t=u()*Math.PI*2,r=Y(u,1e3,1750),i=Math.sin(t)*r,a=o.z-Math.cos(t)*r;if(Math.abs(i)>1780||Math.abs(a)>1780||!n.every(t=>Math.hypot(t.x-i,t.z-a)>(t.radius+e)*1.3+(t.kind===`port`?600:160)))continue;let s=Wf(n.length,`port`,f.splice(Math.floor(u()*f.length),1)[0]??`Port ${n.length}`,i,a,e,u);Gf(s,cd(-i,o.z-a)),n.push(s),d++}let p=n.filter(e=>e.kind===`wild`),m=new Set([...p].sort((e,t)=>t.radius-e.radius).slice(0,6)),h=p.filter(e=>!m.has(e)&&e.radius>=38).sort((e,t)=>Math.hypot(t.x-o.x,t.z-o.z)-Math.hypot(e.x-o.x,e.z-o.z))[0];return h&&(h.kind=`lair`,h.name=`Bloodwater Cay`,Gf(h,cd(-h.x,o.z-h.z))),{islands:n,bounds:jf}}function qf(e){let t=e.islands.find(e=>e.kind===`base`),n=J(t.dock.heading);return{x:t.dock.x+n.x*40,z:t.dock.z+n.z*40,heading:id(t.dock.heading)}}var Jf=2.5;function Yf(e,t,n){let r=e.ship,i=J(r.heading),a=e.spec.length*.42,o=-1/0,s=0,c=0;for(let e of[1,0,-1]){let n=r.x+i.x*a*e,l=r.z+i.z*a*e,u=t(n,l);u>o&&(o=u,s=n,c=l)}let l=o-Mf;if(l<=0)return e.aground=!1,0;let u=t(s+2,c)-t(s-2,c),d=t(s,c+2)-t(s,c-2),f=Math.hypot(u,d);f<1e-6?(u=i.x,d=i.z):(u/=f,d/=f);let p=Math.min(.6,l*.5+.05)*Math.min(1,n*30);r.x-=u*p,r.z-=d*p;let m=i.x*u+i.z*d,h=Math.max(0,r.speed*m);m>0&&(r.speed*=Math.max(0,1-n*6));let g=!e.aground;if(e.aground=!0,g&&h>Jf){let t=h-Jf;e.hull=Math.max(0,e.hull-.02*t),e.leak+=5e-4*t}return g?h:0}function Xf(e,t,n){let r=e.ship,i=e=>{let n=J(r.heading+e),i=0;for(let e of[30,60,100,150])t(r.x+n.x*e,r.z+n.z*e)>-4.1&&(i+=160/e);return i},a=i(0);return a===0?n:q((i(-35*K)+i(-70*K)*.5<i(35*K)+i(70*K)*.5?-1:1)*Math.min(1,a/3),-1,1)}function Zf(e,t,n,r=60){if(e(t,n)>-8)return!1;for(let i=0;i<8;i++){let a=i/8*Math.PI*2;if(e(t+Math.cos(a)*r,n+Math.sin(a)*r)>-2.6)return!1}return!0}var Qf={sloop:{name:`Sloop`,length:20,beam:6,draft:2.2,maxSpeed:11,referenceWind:8,accelTau:4,decelTau:7,turnRate:22,minSteerage:.25,yawTau:.7,turnSpeedLoss:.12,sailStepTime:1.6,sailLevels:[0,.35,.7,1],maxHeelDeg:9,leeway:.06,polar:[[0,0],[35,0],[45,.56],[60,.82],[90,.95],[115,1],[140,.92],[165,.8],[180,.74]],floatStiffness:10,floatDamping:4.4,crewMax:40,sailingCrew:12,crewPerGun:3,gunZ:[-3,.2,3.4],gunHeight:1.75,reloadTime:7,rigHeight:20,pumpRate:.0011,repairRate:6e-5,cargoCapacity:30,masts:1,hullStrength:1,price:900},brig:{name:`Brig`,length:26,beam:7.6,draft:2.8,maxSpeed:10.4,referenceWind:8,accelTau:5,decelTau:8.5,turnRate:16,minSteerage:.22,yawTau:.9,turnSpeedLoss:.12,sailStepTime:2,sailLevels:[0,.35,.7,1],maxHeelDeg:8,leeway:.05,polar:[[0,0],[35,0],[45,.46],[60,.76],[90,.92],[115,1],[140,.97],[165,.9],[180,.85]],floatStiffness:9,floatDamping:4.4,crewMax:70,sailingCrew:18,crewPerGun:3,gunZ:[-6.6,-3.6,-.6,2.4,5.4],gunHeight:1.75,reloadTime:7.5,rigHeight:24,pumpRate:9e-4,repairRate:4e-5,cargoCapacity:55,masts:2,hullStrength:1.6,price:2600},frigate:{name:`Frigate`,length:34,beam:9.6,draft:3.4,maxSpeed:10,referenceWind:8,accelTau:6,decelTau:10,turnRate:12,minSteerage:.2,yawTau:1.1,turnSpeedLoss:.1,sailStepTime:2.4,sailLevels:[0,.35,.7,1],maxHeelDeg:7,leeway:.045,polar:[[0,0],[35,0],[45,.43],[60,.74],[90,.92],[115,1],[140,.98],[165,.92],[180,.87]],floatStiffness:8,floatDamping:4.2,crewMax:110,sailingCrew:28,crewPerGun:3,gunZ:[-10.2,-7.2,-4.2,-1.2,1.8,4.8,7.8],gunHeight:1.75,reloadTime:8,rigHeight:28,pumpRate:8e-4,repairRate:3e-5,cargoCapacity:75,masts:3,hullStrength:2.4,price:5800}},$f=[`sloop`,`brig`,`frigate`],ep=Object.fromEntries(Object.entries(Qf).map(([e,t])=>[e,of(e,t)])),tp=e=>typeof e==`string`&&$f.includes(e),np={copper:{name:`Copper-bottomed hull`,effect:`+8% speed: no weed or worm to slow her`,cost:[450],apply:e=>{e.maxSpeed*=1.08,e.accelTau*=.9}},planking:{name:`Reinforced planking`,effect:`shot does 20% less harm to the hull, and she leaks less`,cost:[350,600],apply:(e,t)=>{e.hullStrength*=1+.2*t}},guns:{name:`Heavy guns`,effect:`shot hits 30% harder; a little slower to load`,cost:[650],apply:e=>{e.shotWeight*=1.3,e.reloadTime*=1.1}},rigging:{name:`New rigging and canvas`,effect:`turns 15% faster and sets sail faster`,cost:[300],apply:e=>{e.turnRate*=1.15,e.sailStepTime*=.7}},pumps:{name:`Chain pumps`,effect:`pumps out water 60% faster`,cost:[250],apply:e=>{e.pumpRate*=1.6}},berths:{name:`Extra berths`,effect:`room for 25% more crew`,cost:[300],apply:e=>{e.crewMax=Math.round(e.crewMax*1.25)}},hold:{name:`Enlarged hold`,effect:`carries 35% more cargo`,cost:[250,450],apply:(e,t)=>{e.cargoCapacity=Math.round(e.cargoCapacity*(1+.35*t))}}},rp=Object.keys(np);function ip(e){return(ep[e].length/ep.sloop.length)**1.5}function ap(e,t,n){let r=np[t].cost[n];return r===void 0?null:Math.round(r*ip(e)/10)*10}function op(e,t){let n=0;for(let r of rp)for(let i=0;i<(t[r]??0);i++)n+=ap(e,r,i)??0;return n}function sp(e,t={}){let n={...ep[e]};for(let e of rp){let r=Math.min(t[e]??0,np[e].cost.length);r>0&&np[e].apply(n,r)}return n}function cp(e){let t={};if(!e||typeof e!=`object`)return t;for(let n of rp){let r=Math.floor(Number(e[n]));r>0&&(t[n]=Math.min(r,np[n].cost.length))}return t}var lp={astern:40,abeam:28},up=[`Sentinel`,`Warden`,`Steadfast`,`Guardian`,`Valiant`,`Bulwark`,`Watchful`,`Defender`,`Stalwart`,`Vigil`,`Rampart`,`Constant`];function dp(e,t){if(t.escortOf===null)return null;let n=e.vessels.find(e=>e.id===t.escortOf);return n&&n.team===`neutral`&&n.status!==`sinking`?n:null}function fp(e,t){let n=J(e.ship.heading);return{x:e.ship.x-n.x*lp.astern-n.z*t*lp.abeam,z:e.ship.z-n.z*lp.astern+n.x*t*lp.abeam}}function pp(e,t,n,r=!1){if(!r&&n()>=.35)return[];let i=t.spec.id===`brig`&&n()<.5?2:1,a=[];for(let r=0;r<i;r++){let i=r===0?n()<.5?-1:1:-a[0].escortSide,o=fp(t,i),s=new Set(e.vessels.map(e=>e.name)),c=`Escort ${up.find(e=>!s.has(`Escort ${e}`))??e.nextId}`,l=n()<.3,u=xf(e.nextId++,c,`neutral`,l?ep.brig:ep.sloop,o.x,o.z,t.ship.heading);u.escortOf=t.id,u.faction=t.faction,u.escortSide=i,u.gold=Math.round(Y(n,60,200)),u.ship.sailTarget=t.ship.sailTarget,u.ship.sail=t.ship.sail,u.ship.speed=t.ship.speed,e.vessels.push(u),a.push(u)}return a}function mp(e,t){let n=null,r=700;for(let i of e.vessels){if(i.team!==`player`||i.status!==`active`&&i.status!==`prize`)continue;let e=Math.hypot(i.ship.x-t.ship.x,i.ship.z-t.ship.z);e<r&&(r=e,n=i)}return n}function hp(e,t,n){let r=null,i=450;for(let a of e.vessels){if(a.team!==`pirate`||a.status!==`active`)continue;let e=Math.min(Math.hypot(a.ship.x-t.ship.x,a.ship.z-t.ship.z),n?Math.hypot(a.ship.x-n.ship.x,a.ship.z-n.ship.z):1/0);e<i&&(i=e,r=a)}return r}function gp(e,t,n,r){let i=dp(e,t),a=hp(e,t,i);if(a)return hm(t,n,a,e.wind,r);if(i?.alarmed&&(t.alarmed=!0),!t.alarmed&&t.faction&&e.rep[t.faction]<=-60&&mp(e,t)&&(t.alarmed=!0,e.events.push({type:`message`,text:`The ${t.name} runs out her guns: the ${Dd[t.faction].name} wants you dead!`,tone:`bad`})),t.alarmed){let i=mp(e,t);if(i)return hm(t,n,i,e.wind,r)}let o={controls:{rudder:0,sailStep:0},fire:null,ammo:t.ammo,preset:`balanced`};if(!i){n.gaveUp=!0;let r=e.vessels.find(t=>t.id===e.playerId);return o.controls.rudder=dm(t.ship.heading,um(cd(t.ship.x-r.ship.x,t.ship.z-r.ship.z),e.wind)),o.controls.sailStep=fm(t,t.spec.sailLevels.length-1),o}let s=fp(i,t.escortSide),c=Math.hypot(s.x-t.ship.x,s.z-t.ship.z),l=c>30?cd(s.x-t.ship.x,s.z-t.ship.z):i.ship.heading;o.controls.rudder=dm(t.ship.heading,um(l,e.wind));let u=t.spec.sailLevels.length-1,d=(s.x-t.ship.x)*Math.sin(t.ship.heading)+(s.z-t.ship.z)*-Math.cos(t.ship.heading),f=c>80||d>25?u:d<-15?Math.max(1,i.ship.sailTarget-1):i.ship.sailTarget;return o.controls.sailStep=fm(t,Math.max(1,Math.min(u,f))),o}function _p(e,t){let n=dp(e,t);if(!n)return!0;let r=fp(n,t.escortSide);return t.ship.x=r.x,t.ship.z=r.z,t.ship.heading=n.ship.heading,t.ship.speed=n.ship.speed,!1}var vp=50*K,yp=18*K,bp=110,xp=-4,Sp=70,Cp=new WeakMap;function wp(e,t,n,r,i,a=0){let o=Math.hypot(r-t,i-n),s=Math.ceil(o/15);for(let c=1;c<s;c++){let l=c/s;if((1-l)*o<a)break;if(e(t+(r-t)*l,n+(i-n)*l)>xp)return!1}return!0}function Tp(e,t,n,r,i,a,o){let s=Math.hypot(i-n,a-r),c=Math.ceil(s/15);for(let l=1;l<c;l++){let u=l/c;if((1-u)*s<o)break;let d=n+(i-n)*u,f=r+(a-r)*u;if(e(d,f)<=xp)continue;let p=null,m=1/0;for(let e of t){let t=Math.hypot(e.x-d,e.z-f)-e.radius;t<m&&(m=t,p=e)}return p}return null}function Ep(e,t,n,r,i,a,o=0,s=60){if(o>4||wp(e,n,r,i,a,s))return[{x:i,z:a}];let c=Tp(e,t,n,r,i,a,s);if(!c)return[{x:i,z:a}];let l=i-n,u=a-r,d=Math.hypot(l,u)||1,f=-u/d,p=l/d,m=(c.x-n)*f+(c.z-r)*p>0?-1:1,h=c.radius*1.35+90;for(let l of[m,-m]){let u=c.x+f*l*h,d=c.z+p*l*h;if(!(e(u,d)>xp))return[...Ep(e,t,n,r,u,d,o+1,0),...Ep(e,t,u,d,i,a,o+1,s)]}return[{x:i,z:a}]}function Dp(e,t,n,r,i,a){let o=Cp.get(e);for((!o||Math.hypot(o.tx-r,o.tz-i)>1||o.age>60)&&(o={tx:r,tz:i,pts:Ep(t,n,e.ship.x,e.ship.z,r,i),tack:o?.tack??0,tackTime:o?.tackTime??0,age:0},Cp.set(e,o)),o.age+=a;o.pts.length>1&&Math.hypot(o.pts[0].x-e.ship.x,o.pts[0].z-e.ship.z)<Sp;)o.pts.shift();return o}function Op(e,t,n,r,i,a,o){let s=Dp(e,t,n,i,a,o),c=s.pts[0],l=cd(c.x-e.ship.x,c.z-e.ship.z),u=rd(l-r.fromHeading);if(Math.abs(u)>=vp)return s.tack=0,s.tackTime=0,l;s.tackTime+=o;let d=u>=0?1:-1;return s.tack===0||d!==s.tack&&(Math.abs(u)>yp||s.tackTime>bp)?(s.tack=d,s.tackTime=0):s.tackTime>bp*1.6&&(s.tack=-s.tack,s.tackTime=0),id(r.fromHeading+s.tack*vp)}var kp=.33,Ap=[`Mary Rose`,`Silver Fern`,`Ardent`,`Prosperity`,`Gentle Annie`,`Hesper`,`Kittiwake`,`Golden Hind`,`Sabine`,`Tamarind`,`Rosalind`,`Zephyr`,`Bountiful`,`Charlotte`,`Fair Isle`,`Good Intent`,`Honest Jack`,`Juniper`,`Lady Grace`,`Nutmeg`,`Orchard`,`Peregrine`,`Saffron`,`Willow`];function jp(e,t){return e.team===t.team?!1:e.team===`neutral`?e.escortOf===null?!1:t.team===`pirate`||e.alarmed&&t.team===`player`:e.team===`enemy`?t.team!==`neutral`&&(t.team!==`player`||!e.patrol||e.alarmed):e.team!==`pirate`||t.team!==`player`||e.alarmed}function Mp(e,t){return e.arch.islands.find(e=>e.id===t).dock}function Np(e,t,n,r){t.cargo=hd();let i=e.ports.find(e=>e.islandId===n),a=i?md.filter(e=>i.market[e].attitude===`produces`):md,o=Math.round(Y(r,12,t.spec.cargoCapacity-2));for(;o>0;){let e=a[Math.floor(r()*a.length)],n=Math.min(o,2+Math.floor(r()*8));t.cargo[e]+=n,o-=n}}function Pp(e,t){let n=Mp(e,t),r=J(n.heading);return{x:n.x+r.x*90,z:n.z+r.z*90}}function Fp(e,t,n){return!e.vessels.some(e=>e.team===`player`&&e.status!==`sinking`&&Math.hypot(e.ship.x-t,e.ship.z-n)<600)}function Ip(e,t,n){return!e.vessels.some(e=>e.status!==`sinking`&&Math.hypot(e.ship.x-t,e.ship.z-n)<150)}function Lp(e,t,n){let r=Math.floor(t()*(e.ports.length-1));return r>=n?r+1:r}function Rp(e,t,n=!1,r={}){let i=e.ports.length;if(i<2)return null;let a=Math.floor(t()*i);if(r.from!==void 0&&(a=r.from%i),!n&&!r.underWay){let n=(r.from===void 0?e.ports.map((e,t)=>t):[a]).filter(t=>{let n=Pp(e,e.ports[t].islandId);return(r.to!==void 0||Ip(e,n.x,n.z))&&(r.setup||Fp(e,n.x,n.z))});if(!n.length)return null;n.includes(a)||(a=n[Math.floor(t()*n.length)])}let o=e.ports[a].islandId,s=r.to??e.ports[Lp(e,t,a)].islandId,c=Mp(e,o),l=J(c.heading),u=new Set(e.vessels.map(e=>e.name)),d=`Merchantman ${Ap.find(e=>!u.has(`Merchantman ${e}`))??e.nextId}`,f=c.x+l.x*90,p=c.z+l.z*90;if(r.underWay){let n=Mp(e,s),r=!1;for(let i=0;i<12&&!r;i++){let i=Y(t,.2,.8);f=c.x+(n.x-c.x)*i,p=c.z+(n.z-c.z)*i,r=e.heightAt(f,p)<-6&&Ip(e,f,p)}if(!r)return null}if(n){let n=Mp(e,s),r=Y(t,.3,.7);f=c.x+(n.x-c.x)*r,p=c.z+(n.z-c.z)*r}let m=Y(t,16,24),h=Y(t,80,360),g=t()<.35,_=t()<kp,v=xf(e.nextId++,d,`neutral`,_?ep.brig:ep.sloop,f,p,cd(Mp(e,s).x-f,Mp(e,s).z-p));return v.crew=Math.round(m*(_?1.5:1)),v.gold=Math.round(h*(_?1.6:1)),v.carriesMap=g,v.order={kind:`trade`,a:o,b:s,to:s},v.faction=Id(e,o),v.faction&&e.rep[v.faction]<=-60&&(v.alarmed=!0),v.ship.sailTarget=v.spec.sailLevels.length-1,v.ship.sail=v.spec.sailLevels[v.ship.sailTarget],v.ship.speed=4,Np(e,v,o,t),e.vessels.push(v),pp(e,v,t),v}function zp(e){return e.crew<8||e.water>.3||e.hull<.55}function Bp(e,t){return e.contracts.some(e=>e.shipId===t.id)||e.missions.some(e=>e.kind===`escort`&&e.shipId===t.id)}function Vp(e,t){let n=Bp(e,t)&&!t.alarmed,r=t.alarmed||e.notoriety>=35||!!t.faction&&e.rep[t.faction]<-5,i=null,a=1/0;for(let o of e.vessels){let e=0;if(o.team===`pirate`&&o.status===`active`?e=450:o.team===`player`&&(o.status===`active`||o.status===`prize`)&&r&&!n&&(e=t.alarmed?450:140),!e)continue;let s=Math.hypot(o.ship.x-t.ship.x,o.ship.z-t.ship.z);s<e&&s<a&&(a=s,i=o)}return i}function Hp(e,t){let n=Mp(e,t),r=J(n.heading);return{x:n.x+r.x*70,z:n.z+r.z*70}}function Up(e,t,n,r=1/60){let i=t.spec.sailLevels.length-1,a=t.order,o={controls:{rudder:0,sailStep:0},fire:null,ammo:t.ammo,preset:`passage`},s=Vp(e,t);if(s){let n=um(cd(t.ship.x-s.ship.x,t.ship.z-s.ship.z),e.wind);o.controls.rudder=dm(t.ship.heading,n),o.controls.sailStep=fm(t,i),o.preset=t.water>.1?`damage`:`passage`}else if(a?.kind===`trade`){let s=Mp(e,a.to);Math.hypot(s.x-t.ship.x,s.z-t.ship.z)<170&&Wp(e,t,n);let c=Hp(e,a.to),l=Op(t,e.heightAt,e.arch.islands,e.wind,c.x,c.z,r);o.controls.rudder=dm(t.ship.heading,l),o.controls.sailStep=fm(t,i)}return o.controls.rudder=Xf(t,e.heightAt,o.controls.rudder),o}function Wp(e,t,n){let r=t.order;if(r?.kind!==`trade`)return;let i=r.to,a=e.ports.findIndex(e=>e.islandId===i);r.a=i,r.b=r.to=a>=0&&e.ports.length>1?e.ports[Lp(e,n,a)].islandId:r.to===r.a?r.b:r.a,Np(e,t,i,n),t.gold=q(t.gold+Math.round(Y(n,20,120)),0,600),t.alarmed=!1,n()<.2&&(t.carriesMap=!0)}function Gp(e,t,n,r){let i=t.order;if(i?.kind!==`trade`)return;let a=Mp(e,i.to),o=a.x-t.ship.x,s=a.z-t.ship.z,c=Math.hypot(o,s),l=t.spec.maxSpeed*.55;if(c>1){let e=Math.min(c,l*n);t.ship.x+=o/c*e,t.ship.z+=s/c*e,t.ship.heading=cd(o,s),t.ship.speed=l}c<170&&Wp(e,t,r)}function Kp(e,t){let n=0;for(let r of md)for(;e.cargo[r]>0&&gd(t.cargo)<t.spec.cargoCapacity;)e.cargo[r]--,t.cargo[r]++,n++;return n}var qp=38*K,Jp=16*K,Yp=8;function Xp(e,t){let n=J(e),r=t===`starboard`?1:-1;return{x:-n.z*r,z:n.x*r}}function Zp(e){let t=J(e.ship.heading);return{x:t.x*e.ship.speed,z:t.z*e.ship.speed}}function Qp(e,t,n,r){let i=t.ship.x-e.ship.x,a=t.ship.z-e.ship.z,o=Math.hypot(i,a);if(o>r||o<1e-6)return!1;let s=Xp(e.ship.heading,n);return(i*s.x+a*s.z)/o>=Math.cos(qp)}function $p(e,t,n=0){let r=t*t,i=r*r-Gd*(Gd*e*e+2*n*r);return i<0||e<=0?null:Math.atan((r-Math.sqrt(i))/(Gd*e))}function em(e,t,n,r){let i=null,a=1/0;for(let o of t){if(o===e||!jp(e,o)||o.status===`sinking`||!Qp(e,o,n,r))continue;let t=Math.hypot(o.ship.x-e.ship.x,o.ship.z-e.ship.z);t<a&&(a=t,i=o)}return i}function tm(e,t){return(e.status===`active`||e.status===`prize`)&&e.reload[t]<=0&&e.grappledWith===null&&Number.isFinite(Ef(e,e.ammo))}function nm(e,t,n){let r=J(e.ship.heading),i=Xp(e.ship.heading,t),a=-e.spec.gunZ[n],o=e.spec.beam/2+.3;return{x:e.ship.x+r.x*a+i.x*o,y:e.float.heave+Af(e)+e.spec.gunHeight,z:e.ship.z+r.z*a+i.z*o}}function rm(e,t,n){if(!tm(t,n))return!1;let r=yf[t.ammo],i=Xp(t.ship.heading,n),a=em(t,e.vessels,n,r.maxRange*1.05),o=Zp(t),s=e.rng;for(let c=0;c<t.spec.gunZ.length;c++){let l=nm(t,n,c),u=i.x,d=i.z,f=r.defaultElevationDeg*K;if(a){let e=Zp(a),t=a.ship.x,n=a.ship.z;for(let i=0;i<3;i++){let i=Math.hypot(t-l.x,n-l.z),s=$p(i,r.muzzleSpeed)??45*K,c=i/(r.muzzleSpeed*Math.cos(s));t=a.ship.x+(e.x-o.x)*c,n=a.ship.z+(e.z-o.z)*c}let s=t-l.x,c=n-l.z,p=Math.hypot(s,c);(s*i.x+c*i.z)/p>=Math.cos(qp)&&(u=s/p,d=c/p);let m=a.float.heave+Af(a),h=Math.max(m+r.aimHeight,Math.min(.3,m+a.spec.gunHeight+1.2));f=q($p(p,r.muzzleSpeed,h-l.y)??Jp,-4*K,Jp)}let p=c*.09+s()*.05;for(let i=0;i<r.pellets;i++){let i=(s()*2-1)*r.dispersionDeg*K,a=(s()*2-1)*r.dispersionDeg*.4*K,c=Math.cos(i),m=Math.sin(i),h=u*c-d*m,g=u*m+d*c,_=q(f+a,-5*K,Jp+2*K),v=r.muzzleSpeed*(1+(s()*2-1)*.02);e.projectiles.push({ownerId:t.id,ammo:t.ammo,x:l.x,y:l.y,z:l.z,vx:h*v*Math.cos(_)+o.x,vy:v*Math.sin(_),vz:g*v*Math.cos(_)+o.z,delay:p,age:0,alive:!0,side:n})}}return t.reload[n]=Ef(t,t.ammo),!0}function im(e,t,n,r){if(e.status===`sinking`&&e.sinkTime>2)return null;let i=J(e.ship.heading),a=t-e.ship.x,o=r-e.ship.z,s=a*i.x+o*i.z,c=a*-i.z+o*i.x,l=s/(e.spec.length*.5),u=c/(e.spec.beam*.5+.4);if(l*l+u*u>1)return null;let d=e.float.heave+Af(e);return n<d-e.spec.draft||n>d+e.spec.rigHeight?null:n>d+e.spec.gunHeight+1.4?`rig`:`hull`}function am(e,t){for(let n of e.projectiles)if(n.alive){if(n.delay>0){if(n.delay-=t,n.delay<=0){let t=Math.hypot(n.vx,n.vz)||1;e.events.push({type:`muzzle`,x:n.x,y:n.y,z:n.z,dirX:n.vx/t,dirZ:n.vz/t,vesselId:n.ownerId,side:n.side})}}else{n.age+=t,n.vy-=Gd*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;for(let t of e.vessels){if(t.id===n.ownerId)continue;let r=im(t,n.x,n.y,n.z);if(r){Of(t,n.ammo,r,e.vessels.find(e=>e.id===n.ownerId)?.spec.shotWeight??1);let i=Math.hypot(n.vx,n.vz)||1;e.events.push({type:`hit`,x:n.x,y:n.y,z:n.z,zone:r,ammo:n.ammo,targetId:t.id,ownerId:n.ownerId,dirX:n.vx/i,dirZ:n.vz/i}),n.alive=!1;break}}if(n.alive){if(e.heightAt&&n.y<30){let t=e.heightAt(n.x,n.z);if(t>0&&n.y<=t){e.events.push({type:`splash`,x:n.x,y:t,z:n.z,ammo:n.ammo,land:!0}),n.alive=!1;continue}}if(n.y<0){let t=Zd(e.waves,e.phases,n.x,n.z,3);if(n.y<=t){e.events.push({type:`splash`,x:n.x,y:t,z:n.z,ammo:n.ammo}),n.alive=!1;continue}}n.age>Yp&&(n.alive=!1)}}}let n=0;for(let t of e.projectiles)t.alive&&(e.projectiles[n++]=t);e.projectiles.length=n}function om(e,t){e.reload.port=Math.max(0,e.reload.port-t),e.reload.starboard=Math.max(0,e.reload.starboard-t)}function sm(){return{mode:`hunt`,side:null,sideTimer:0,lastSeen:null,lostFor:0,gaveUp:!1,mined:!1}}var cm=150,lm=42*K;function um(e,t){let n=rd(e-t.fromHeading);return Math.abs(n)>=lm?e:id(t.fromHeading+(n>=0?1:-1)*(lm+8*K))}function dm(e,t){return q(rd(t-e)*1.8,-1,1)}function fm(e,t){let n=e.ship.sailTarget;return n<t?1:n>t?-1:0}function pm(e){return e.crew<e.spec.crewMax*.4||e.water>.4||e.hull<.3}function mm(e){return e.crew<e.spec.crewMax*.2||e.water>.65||e.hull<.12}function hm(e,t,n,r,i){let a={controls:{rudder:0,sailStep:0},fire:null,ammo:e.ammo,preset:e.water>.12||e.leak>.004?`damage`:`battle`};if(!n||n.status===`sinking`)return a.controls.sailStep=fm(e,1),a.preset=`balanced`,a;let o=n.ship.x-e.ship.x,s=n.ship.z-e.ship.z,c=Math.hypot(o,s),l=cd(o,s);t.mode=pm(e)?`flee`:c<cm?`engage`:`hunt`,t.sideTimer-=i;let u,d;switch(t.mode){case`hunt`:{let t=J(n.ship.heading),r=Math.min(c/12,8)*n.ship.speed;u=cd(o+t.x*r,s+t.z*r),d=e.spec.sailLevels.length-1;break}case`engage`:{let n=id(l-Math.PI/2),r=id(l+Math.PI/2);(!t.side||t.sideTimer<=0)&&(t.side=Math.abs(rd(n-e.ship.heading))<=Math.abs(rd(r-e.ship.heading))?`starboard`:`port`,t.sideTimer=8),u=t.side===`starboard`?n:r;let i=t.side===`starboard`?1:-1;c>95?u+=i*28*K:c<45&&(u-=i*28*K),d=Math.max(1,e.spec.sailLevels.length-2);break}default:u=id(l+Math.PI),d=e.spec.sailLevels.length-1,a.preset=`damage`}u=um(id(u),r),a.controls.rudder=dm(e.ship.heading,u),a.controls.sailStep=fm(e,d),a.ammo=c<55&&Sf(n).sailing+Sf(n).guns>4?`grape`:n.ship.speed>e.ship.speed+1.5&&n.sails>.45&&c<yf.chain.maxRange?`chain`:`round`;for(let t of[`port`,`starboard`])if(tm(e,t)&&Qp(e,n,t,yf[a.ammo].maxRange*.95)){a.fire=t;break}return a}var gm=2,_m=[`Red Revenge`,`Black Joke`,`Scarlet Widow`,`Hand of Glory`,`Crimson Gull`,`Devil's Due`,`Sea Wolf`,`Grinning Jack`,`Ruin`,`Bloody Bess`,`Night Heron`,`Cutlass`];function vm(e){return e.arch.islands.find(e=>e.kind===`lair`)}function ym(e,t){return e.pirateMinds[t.id]??={mode:`cruise`,raidT:0,tx:t.ship.x,tz:t.ship.z,t:999,targetId:null,look:0,plunder:0,loot:0,foeId:null,wronged:!1}}function bm(e,t){return Rd(e)||!!e.pirateMinds[t.id]?.wronged}function xm(e,t,n){let r=ym(e,t);r.foeId=n.id,n.team===`player`&&(r.wronged=!0)}function Sm(e,t,n={}){let r=vm(e);if(!r?.dock)return null;let i=J(r.dock.heading),a=90+(n.along??0),o=r.dock.x+i.x*a,s=r.dock.z+i.z*a;if(n.underWay){let n=Cm(e,t);if(!n)return null;o=n.x,s=n.z}if(e.vessels.some(e=>e.team===`player`&&e.status!==`sinking`&&Math.hypot(e.ship.x-o,e.ship.z-s)<600)&&!n.setup||e.vessels.some(e=>e.status!==`sinking`&&Math.hypot(e.ship.x-o,e.ship.z-s)<120))return null;let c=new Set(e.vessels.map(e=>e.name)),l=_m.find(e=>!c.has(e))??`Red Hand ${e.nextId}`,u=t()<.3,d=xf(e.nextId++,l,`pirate`,u?ep.brig:ep.sloop,o,s,r.dock.heading);d.faction=`brethren`,d.gold=Math.round(Y(t,120,420)*(u?1.6:1)),d.cargo=hd();for(let e=0;e<3;e++)d.cargo[md[Math.floor(t()*md.length)]]+=Math.floor(Y(t,1,6));d.carriesMap=t()<.3,d.ship.sailTarget=2,d.ship.sail=d.spec.sailLevels[2],d.ship.speed=3,e.vessels.push(d),e.ai[d.id]=sm();let f=ym(e,d);return f.t=999,d}function Cm(e,t){let n=e.arch.bounds-250;for(let r=0;r<20;r++){let r=Y(t,-n,n),i=Y(t,-n,n);if(Zf(e.heightAt,r,i,80)&&!e.arch.islands.some(e=>e.dock&&Math.hypot(e.x-r,e.z-i)<e.radius+250))return{x:r,z:i}}return null}function wm(e){return e.team===`neutral`&&e.escortOf===null&&!e.smuggler&&(e.status===`active`||e.status===`struck`&&(e.gold>0||gd(e.cargo)>0))}function Tm(e,t){return t.team===`enemy`&&t.status===`active`&&(t.spec.id===`frigate`||t.spec.id===`brig`&&e.spec.id===`sloop`)}function Em(e,t,n){let r=650*e.visibility,i=(e,n)=>Math.hypot(e.ship.x-t.ship.x,e.ship.z-t.ship.z)<n,a=n.foeId===null?void 0:e.vessels.find(e=>e.id===n.foeId&&e.status===`active`||e.id===n.foeId&&e.status===`prize`);if(a&&i(a,r*1.4))return a;n.foeId=null;let o=null,s=r,c=bm(e,t);for(let n of e.vessels){if(n===t||n.status===`sinking`||!(wm(n)||c&&n.team===`player`&&(n.status===`active`||n.status===`prize`)))continue;let r=Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z)*(n.team===`neutral`&&e.vessels.some(e=>e.escortOf===n.id&&e.status===`active`)?2.2:1);r<s&&(s=r,o=n)}return o}function Dm(e,t,n,r){let i=e.ai[t.id]??=sm(),a=ym(e,t);a.t+=n,a.look-=n,t.alarmed=bm(e,t);let o={controls:{rudder:0,sailStep:0},fire:null,ammo:t.ammo,preset:`balanced`},s=e.vessels.find(e=>Tm(t,e)&&e.id!==a.foeId&&Math.hypot(e.ship.x-t.ship.x,e.ship.z-t.ship.z)<450);if(s)return o.controls.rudder=dm(t.ship.heading,um(cd(t.ship.x-s.ship.x,t.ship.z-s.ship.z),e.wind)),o.controls.sailStep=fm(t,t.spec.sailLevels.length-1),o;if(a.mode===`raid`){let r=Em(e,t,a);return r&&r.team===`player`&&Math.hypot(r.ship.x-t.ship.x,r.ship.z-t.ship.z)<400?hm(t,i,r,e.wind,n):Am(e,t,a,o,n)}if(a.mode!==`home`&&(a.look<=0||a.targetId===null)){a.look=1;let n=Em(e,t,a);a.targetId=n?n.id:null,n||(a.plunder=0)}let c=a.targetId===null?void 0:e.vessels.find(e=>e.id===a.targetId);if(c&&c.status!==`sinking`){if(a.mode=`hunt`,c.status===`struck`&&c.team===`neutral`){let r=Math.hypot(c.ship.x-t.ship.x,c.ship.z-t.ship.z);return r<45?(a.plunder+=n,o.controls.sailStep=fm(t,0),a.plunder>=8&&km(e,t,c,a,!0)):(a.plunder=0,o.controls.rudder=dm(t.ship.heading,um(cd(c.ship.x-t.ship.x,c.ship.z-t.ship.z),e.wind)),o.controls.sailStep=fm(t,r<120?1:2)),o}return hm(t,i,c,e.wind,n)}return a.targetId=null,Om(e,t,a,o,r)}function Om(e,t,n,r,i){n.mode===`hunt`&&(n.mode=n.loot>=gm?`home`:`cruise`);let a=vm(e);if(n.mode===`home`&&a?.dock)n.tx=a.dock.x,n.tz=a.dock.z;else if(n.t>240||Math.hypot(n.tx-t.ship.x,n.tz-t.ship.z)<90){let t=Cm(e,i);t&&(n.tx=t.x,n.tz=t.z,n.t=0)}return r.controls.rudder=dm(t.ship.heading,um(cd(n.tx-t.ship.x,n.tz-t.ship.z),e.wind)),r.controls.sailStep=fm(t,2),r}function km(e,t,n,r,i){Kp(n,t),t.gold+=n.gold,n.gold=0,n.carriesMap=!1,n.cargo=hd(),r.loot++,r.plunder=0,r.targetId=null,r.look=3,i&&e.events.push({type:`message`,text:`The Red Hand's ${t.name} plunders the ${n.name}!`,tone:`info`})}function Am(e,t,n,r,i){let a=e.arch.islands.find(e=>e.kind===`base`).dock,o=Math.hypot(a.x-t.ship.x,a.z-t.ship.z);return o<170?(n.raidT+=i,r.controls.sailStep=fm(t,0),n.raidT>=25&&jm(e,t,n),r):(r.controls.rudder=dm(t.ship.heading,um(cd(a.x-t.ship.x,a.z-t.ship.z),e.wind)),r.controls.sailStep=fm(t,o<400?1:t.spec.sailLevels.length-1),r)}function jm(e,t,n){let r=0;for(let n of md){let i=Math.ceil(e.store[n]/2);e.store[n]-=i,r+=i,t.cargo[n]+=i,e.base.market&&(e.base.market[n].stock=Math.floor(e.base.market[n].stock/2))}e.raidState.sacked=!0,n.mode=`home`,n.raidT=0;for(let t of e.vessels)e.pirateMinds[t.id]?.mode===`raid`&&(e.pirateMinds[t.id].mode=`home`);let i=e.arch.islands.find(e=>e.kind===`base`);e.events.push({type:`message`,text:r?`The Red Hand have sacked ${i.name}! They carried off ${r} crates from the storehouse.`:`The Red Hand have ransacked ${i.name}, but the storehouse was bare.`,tone:`bad`})}function Mm(e,t){let n=e.arch.islands.find(e=>e.kind===`base`);if(!n?.dock)return;let r=e.vessels.filter(t=>t.team===`pirate`&&t.status===`active`&&e.pirateMinds[t.id]?.mode===`raid`);if(e.raidState.on&&!r.length&&(e.raidState.on=!1,e.raidState.sacked||e.events.push({type:`message`,text:`The raid on ${n.name} has been beaten off!`,tone:`good`})),e.piratesEnabled&&!e.raidState.on&&e.rep.brethren<=-60&&e.time>=e.raidState.nextCheck&&vm(e)&&(e.raidState.nextCheck=e.time+480,e.pirateRng()<.6&&Nm(e)),e.raidState.battery-=t,e.raidState.battery>0)return;let i=n.dock,a=e.vessels.find(e=>e.team===`pirate`&&e.status===`active`&&e.alarmed&&Math.hypot(e.ship.x-i.shoreX,e.ship.z-i.shoreZ)<240);if(!a){e.raidState.battery=.5;return}e.raidState.battery=4;let o=a.ship.x-i.shoreX,s=a.ship.z-i.shoreZ,c=Math.hypot(o,s)||1;if(e.events.push({type:`muzzle`,x:i.shoreX,y:3,z:i.shoreZ,dirX:o/c,dirZ:s/c,vesselId:-1,side:`port`}),e.pirateRng()<.7){let t=e.base.buildings.includes(`arsenal`);a.hull=Math.max(0,a.hull-(t?.09:.06)/a.spec.hullStrength),a.leak+=.003,a.crew=Math.max(0,a.crew-+(e.pirateRng()<.5)),e.events.push({type:`hit`,x:a.ship.x,y:1.5,z:a.ship.z,zone:`hull`,ammo:`round`,targetId:a.id,ownerId:-1,dirX:o/c,dirZ:s/c})}else e.events.push({type:`splash`,x:a.ship.x+(e.pirateRng()-.5)*30,y:0,z:a.ship.z+(e.pirateRng()-.5)*30,ammo:`round`})}function Nm(e){let t=e.arch.islands.find(e=>e.kind===`base`),n=[];for(let t=0;t<2;t++){let r=Sm(e,e.pirateRng,{setup:!0,along:t*150});if(!r)break;ym(e,r).mode=`raid`,n.push(r)}return n.length&&(e.raidState={...e.raidState,on:!0,sacked:!1},e.events.push({type:`message`,text:`Word from ${t.name}: Red Hand sails are making for your hideout! (${n.map(e=>e.name).join(` and `)})`,tone:`bad`})),n}function Pm(e,t){let n=e.pirateMinds[t.id],r=vm(e);return!n||n.mode!==`home`||!r?.dock||Math.hypot(r.dock.x-t.ship.x,r.dock.z-t.ship.z)>140?!1:!e.vessels.some(e=>e.team===`player`&&Math.hypot(e.ship.x-t.ship.x,e.ship.z-t.ship.z)<500)}function Fm(e,t,n,r){let i=ym(e,t);i.t+=n,t.alarmed=bm(e,t);let a=vm(e);if(i.mode===`raid`){let r=e.arch.islands.find(e=>e.kind===`base`).dock;if(i.tx=r.x,i.tz=r.z,Math.hypot(r.x-t.ship.x,r.z-t.ship.z)<170){i.raidT+=n,i.raidT>=25&&jm(e,t,i);return}}else i.mode===`hunt`&&(i.mode=`cruise`);if(i.mode!==`raid`){if(i.loot>=gm&&a?.dock)i.mode=`home`,i.tx=a.dock.x,i.tz=a.dock.z;else if(i.t>240||Math.hypot(i.tx-t.ship.x,i.tz-t.ship.z)<90){let t=Cm(e,r);t&&(i.tx=t.x,i.tz=t.z,i.t=0)}}let o=i.tx-t.ship.x,s=i.tz-t.ship.z,c=Math.hypot(o,s),l=t.spec.maxSpeed*.5;if(c>1){let e=Math.min(c,l*n);t.ship.x+=o/c*e,t.ship.z+=s/c*e,t.ship.heading=cd(o,s),t.ship.speed=l}if(i.mode!==`home`){for(let n of e.vessels)if(!(n.team!==`neutral`||n.escortOf!==null||n.smuggler||n.status!==`active`)&&!(Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z)>90)&&!e.vessels.some(e=>e.escortOf===n.id&&e.status===`active`)&&!e.vessels.some(e=>e.team===`player`&&Math.hypot(e.ship.x-n.ship.x,e.ship.z-n.ship.z)<1400)){if(n.status=`struck`,km(e,t,n,i,!1),e.time>=e.raidNewsAt){e.raidNewsAt=e.time+120;let t=n.faction===`azure`?`an Azure Company`:n.faction===`lion`?`a Lion Company`:`a`;e.events.push({type:`message`,text:`Word comes that the Red Hand have taken ${t} merchantman, the ${n.name.replace(/^Merchantman /,``)}.`,tone:`info`})}break}}}function Im(e,t=20){let n=Math.ceil(e*2/t);return{cell:t,size:n,origin:-e,cells:new Uint8Array(n*n),version:0}}function Lm(e,t,n,r=330){let i=e.cell,a=Math.max(0,Math.floor((t-r-e.origin)/i)),o=Math.min(e.size-1,Math.floor((t+r-e.origin)/i)),s=Math.max(0,Math.floor((n-r-e.origin)/i)),c=Math.min(e.size-1,Math.floor((n+r-e.origin)/i)),l=r*r,u=0;for(let r=s;r<=c;r++){let s=e.origin+(r+.5)*i-n;for(let n=a;n<=o;n++){let a=e.origin+(n+.5)*i-t;if(a*a+s*s>l)continue;let o=r*e.size+n;e.cells[o]||(e.cells[o]=1,u++)}}return u&&e.version++,u}function Rm(e){let t=0;for(let n of e.cells)t+=n;return t/e.cells.length}function zm(e){let t=new Uint8Array(Math.ceil(e.cells.length/8));for(let n=0;n<e.cells.length;n++)e.cells[n]&&(t[n>>3]|=1<<(n&7));let n=``;for(let e of t)n+=String.fromCharCode(e);return btoa(n)}function Bm(e,t){let n=atob(t);for(let t=0;t<e.cells.length;t++){let r=n.charCodeAt(t>>3)||0;e.cells[t]=r>>(t&7)&1}e.version++}function Vm(e){return e.arch.islands.filter(e=>e.dock)}function Hm(e,t,n){let r=null;for(let i of Vm(e)){let e=Math.hypot(i.dock.x-t,i.dock.z-n);(!r||e<r.dist)&&(r={island:i,dist:e})}return r}function Um(e,t,n,r=420){return Vm(e).some(e=>Math.hypot(e.x-t,e.z-n)<e.radius+r)}var Wm=e=>Math.round(200+e.notoriety*5),Gm=(e,t)=>Math.round(300+Math.abs(e.rep[t])*8);function Km(e,t){return t.status===`active`?t.team===`enemy`?!t.patrol||t.alarmed:t.team===`pirate`?bm(e,t):t.team===`neutral`&&t.escortOf!==null&&t.alarmed:!1}function qm(e,t){let n=Hm(e,t.ship.x,t.ship.z);if(!n||n.dist>50)return{ok:!1,reason:`No harbour close enough`};let r=n.island;if(t.grappledWith!==null)return{ok:!1,reason:`Cut the grapnels first`,island:r};if(t.ship.speed>3.2)return{ok:!1,reason:`Shorten sail and come in slowly`,island:r};if(e.vessels.some(n=>Km(e,n)&&Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z)<260))return{ok:!1,reason:`Enemy close by: no time to tie up`,island:r};if(r.kind===`lair`)return e.rep.brethren<10?{ok:!1,reason:`The Red Hand's guns cover the anchorage: they don't want you here`,island:r}:{ok:!0,island:r};if(r.kind===`port`&&e.notoriety>=60)return{ok:!1,reason:`Wanted! The harbourmaster won't let a known pirate tie up`,island:r,bribe:Wm(e),bribeTo:`harbourmaster`};let i=r.kind===`port`?Id(e,r.id):null;return i&&e.rep[i]<=-30?{ok:!1,reason:`The ${Dd[i].name} has closed its harbours to you`,island:r,bribe:Gm(e,i),bribeTo:i}:{ok:!0,island:r}}function Jm(e,t,n){let r=n.dock;t.ship.x=r.x,t.ship.z=r.z,t.ship.heading=r.heading,t.ship.speed=0,t.ship.yawRate=0,t.ship.sailTarget=0,t.ship.sail=0,e.docked=n.id,Ym(e,n.id)}function Ym(e,t){let n=Zm(e,t);n&&(e.knownPrices[t]={time:e.time,prices:Object.fromEntries(md.map(t=>[t,{buy:th(e,n,t),sell:nh(e,n,t)}]))})}function Xm(e){e.docked=null}function Zm(e,t){return t===null?void 0:e.ports.find(e=>e.islandId===t)}function Qm(e){let t=ip(e.spec.id);return Math.ceil(((1-e.hull)*420+(1-e.sails)*160+e.water*90+e.leak*2e4)*t)}function $m(e,t){let n=t?0:Qm(e);return n>e.gold?-1:(e.gold-=n,e.hull=1,e.sails=1,e.water=0,e.leak=0,n)}function eh(e,t){let n=Math.floor(e.spec.crewMax-e.crew+1e-9),r=q(Math.min(t,n,Math.floor(e.gold/12)),0,1/0);return e.crew+=r,e.gold-=r*12,r}function th(e,t,n){return Math.max(1,Math.round(Cd(t.market,n)*(1-Ld(e,t.islandId))))}function nh(e,t,n){return Math.max(1,Math.round(wd(t.market,n)*(1+Ld(e,t.islandId))))}var rh=.08,ih=40;function ah(e,t,n){let r=Id(e,t.islandId)??(e.arch.islands.find(e=>e.id===t.islandId)?.kind===`lair`?`brethren`:null);!r||n<=0||e.rep[r]>=ih||jd(e,r,Math.min(ih-e.rep[r],n*rh))}function oh(e,t,n,r,i){let a=0;for(;a<i&&t.market[r].stock>=1&&gd(n.cargo)<n.spec.cargoCapacity;){let i=th(e,t,r);if(n.gold<i)break;n.gold-=i,n.cargo[r]+=1,--t.market[r].stock,a++}return ah(e,t,a),a}function sh(e,t,n,r,i){let a=0;for(;a<i&&n.cargo[r]>=1;)n.gold+=nh(e,t,r),--n.cargo[r],t.market[r].stock+=1,a++;return ah(e,t,a),a}function ch(e,t,n,r){let i=Math.min(r,t.cargo[n]);return t.cargo[n]-=i,e[n]+=i,i}function lh(e,t,n,r){let i=Math.min(r,e[n],t.spec.cargoCapacity-gd(t.cargo));return e[n]-=i,t.cargo[n]+=i,Math.max(0,i)}function uh(e,t){let n=e.arch.islands.find(e=>e.id===t);if(!n)return null;let r=null,i=1/0;for(let t of Vm(e)){if(t.kind!==`port`||e.discovered.includes(t.id))continue;let a=Math.hypot(t.x-n.x,t.z-n.z);a<i&&(i=a,r=t)}return r}function dh(e,t,n){let r=uh(e,n);return!r||t.gold<150?null:(t.gold-=150,e.discovered.push(r.id),Lm(e.fog,r.x,r.z,r.radius+140),r)}var fh={comment:`Wave directions are relative to the prevailing wind's downwind heading (degrees). Sum of steepness must stay below 1.`,amplitudeScale:1,waves:[{directionDeg:0,wavelength:64,steepness:.16,phase:0},{directionDeg:28,wavelength:41,steepness:.14,phase:1.7},{directionDeg:-21,wavelength:27,steepness:.13,phase:4.1},{directionDeg:52,wavelength:17,steepness:.11,phase:2.6},{directionDeg:-44,wavelength:11,steepness:.1,phase:5.3},{directionDeg:13,wavelength:7.3,steepness:.08,phase:.9},{directionDeg:-67,wavelength:4.7,steepness:.06,phase:3.4},{directionDeg:81,wavelength:3.3,steepness:.05,phase:5.9}]},ph=.5,mh=.09,hh=1.15;function gh(e,t){let n={x:Math.sin(e.ship.heading)*e.ship.speed,z:-Math.cos(e.ship.heading)*e.ship.speed},r={x:Math.sin(t.ship.heading)*t.ship.speed,z:-Math.cos(t.ship.heading)*t.ship.speed};return Math.hypot(n.x-r.x,n.z-r.z)}function _h(e,t){return Math.hypot(e.ship.x-t.ship.x,e.ship.z-t.ship.z)}function vh(e,t){return t.team===e.team?{ok:!1,reason:`Friendly ship`}:e.status===`active`?t.status!==`active`&&t.status!==`struck`?{ok:!1,reason:`Nothing to board`}:e.grappledWith!==null||t.grappledWith!==null?{ok:!1,reason:`Already grappled`}:_h(e,t)>28?{ok:!1,reason:`Too far to throw grapnels`}:gh(e,t)>4.5?{ok:!1,reason:`Match their speed to grapple`}:Sf(e).boarding+Sf(e).guns<1?{ok:!1,reason:`No hands to board`}:{ok:!0}:{ok:!1,reason:`Not under command`}}function yh(e,t){return e.grappledWith=t.id,t.grappledWith=e.id,{attackerId:e.id,defenderId:t.id,phase:`choose`,order:null,tick:0,startAttacker:e.crew,startDefender:t.crew}}function bh(e,t,n){e.order=t,e.phase=`fight`,e.tick=0,e.startAttacker=n.crew}function xh(e,t){e.grappledWith=null,t.grappledWith=null}function Sh(e){return 1+1.5*q(Sf(e).boarding/Math.max(1,e.crew),0,1)}function Ch(e,t,n,r,i=1,a=1){if(n.status===`struck`)return`won`;for(e.tick+=r;e.tick>=ph;){e.tick-=ph;let r=t.crew*Sh(t)*i,o=n.crew*hh*a,s=mh*ph*o,c=mh*ph*r;if(t.crew=Math.max(0,t.crew-s),n.crew=Math.max(0,n.crew-c),n.crew<1||n.crew<=e.startDefender*.2)return`won`;if(t.crew<1||t.crew<=e.startAttacker*.35)return`repelled`}return`ongoing`}function wh(e,t,n,r,i=!1){let a=n.gold;if(t.gold+=a,n.gold=0,e.order===`capture`&&i)n.status=`struck`,r.push({type:`message`,text:`Took the ${n.name} and ${a} gold, but you've no hands to sail a fifth ship: she's stripped and set adrift.`,tone:`good`});else if(e.order===`capture`){let e=Math.min(6,Math.max(1,Math.floor(t.crew*.15)));t.crew-=e,n.team=t.team,n.status=`prize`,n.escortOf=null,n.crew=e,n.ship.sailTarget=0,r.push({type:`message`,text:`${n.name} captured! ${a} gold taken, ${e} hands put aboard: she joins your fleet (O for orders).`,tone:`good`})}else{n.status=`struck`;let e=Kp(n,t);r.push({type:`message`,text:`Raided ${n.name}: ${a} gold${e?` and ${e} cargo`:``} taken. They're left adrift.`,tone:`good`})}}function Th(e,t,n,r){return e.length>=12?!1:(e.push({x:q(t,-r+30,r-30),z:q(n,-r+30,r-30)}),!0)}function Eh(e,t,n,r){let i=-1,a=r;return e.forEach((e,r)=>{let o=Math.hypot(e.x-t,e.z-n);o<a&&(a=o,i=r)}),i<0?!1:(e.splice(i,1),!0)}function Dh(e,t,n){let r=e[0];return!r||Math.hypot(r.x-t,r.z-n)>45?null:(e.shift(),r)}function Oh(e,t,n){let r=e[0];return r?{bearing:cd(r.x-t,r.z-n),dist:Math.hypot(r.x-t,r.z-n)}:null}var kh=360,Ah={fair:{cloud:.1,rain:0,fog:0,storm:0},cloudy:{cloud:.7,rain:0,fog:0,storm:0},rain:{cloud:.9,rain:.8,fog:.1,storm:0},fog:{cloud:.5,rain:0,fog:1,storm:0},storm:{cloud:1,rain:1,fog:.15,storm:1}},jh={fair:{cloudy:5,fog:2,fair:1},cloudy:{fair:3,rain:3,storm:1.5,fog:1},rain:{cloudy:3,storm:2,fair:1.5},fog:{fair:3,cloudy:2},storm:{rain:3,cloudy:2}},Mh={fair:[240,540],cloudy:[150,330],rain:[120,300],fog:[120,240],storm:[120,240]},Nh={fair:`Fair`,cloudy:`Overcast`,rain:`Rain`,fog:`Fog`,storm:`Storm`};function Ph(e){let t=fd(e,`weather`);return{rng:t,spells:[{kind:`fair`,start:0,end:kh+Y(t,0,180)}],mix:{...Ah.fair},kind:`fair`}}function Fh(e,t){let n=Object.entries(t),r=e()*n.reduce((e,[,t])=>e+t,0);for(let[e,t]of n)if((r-=t)<=0)return e;return n[n.length-1][0]}function Ih(e,t){for(;e.spells[e.spells.length-1].end<=t+50;){let t=e.spells[e.spells.length-1],n=Fh(e.rng,jh[t.kind]),[r,i]=Mh[n];e.spells.push({kind:n,start:t.end,end:t.end+Y(e.rng,r,i)})}for(;e.spells.length>3&&e.spells[1].end<t-50;)e.spells.shift()}function Lh(e,t){for(let n=0;n<e.spells.length;n++)if(t<e.spells[n].end)return n;return e.spells.length-1}function Rh(e,t){Ih(e,t);let n=Lh(e,t),r=e.spells[n],i=n>0?e.spells[n-1]:r,a=ld(0,50,t-r.start),o=Ah[i.kind],s=Ah[r.kind];e.mix.cloud=o.cloud+(s.cloud-o.cloud)*a,e.mix.rain=o.rain+(s.rain-o.rain)*a,e.mix.fog=o.fog+(s.fog-o.fog)*a,e.mix.storm=o.storm+(s.storm-o.storm)*a;let c=r.kind===e.kind?null:r.kind;return e.kind=r.kind,c}function zh(e){return((8+e/960*24)%24+24)%24}function Bh(e){return Math.floor((8+e/960*24)/24)+1}function Vh(e){let t=zh(e),n=Math.floor(t),r=Math.floor((t-n)*60);return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function Hh(e){return Math.sin((zh(e)-6)/24*Math.PI*2)}function Uh(e){return ld(-.25,.35,Hh(e))}function Wh(e,t){let n=1+e.storm*.22*Math.sin(t*.9)*Math.sin(t*.37+1.1);return(1+.85*e.storm+.1*e.rain-.45*e.fog)*n}function Gh(e){return{swell:.85+.12*e.cloud+.15*e.rain+.5*e.storm-.3*e.fog,chop:1+.08*e.rain-.4*e.storm-.35*e.fog}}function Kh(e,t){return q((.5+.5*Uh(t))*((1-.72*e.fog)*(1-.25*e.rain)*(1-.15*e.storm)),.15,1)}var qh=.02,Jh=.006;function Yh(e,t){return e.storm>.45&&t>.72}function Xh(e,t,n){if(e.storm<=.01)return!1;let r=!1;Yh(e,t.ship.sail)&&(t.sails=Math.max(.05,t.sails-qh*e.storm*n),r=!0);let i=Math.max(0,.6-t.hull)/.6;return i>0&&(t.water=Math.min(1,t.water+Jh*e.storm*i*n)),r}var Zh=[`tavern`,`trader`,`smugglers`,`arsenal`],Qh={tavern:{name:`Tavern`,cost:800,requires:[],effect:`Sailors drink here between voyages. Tie up at the hideout and every ship of yours in the cove is crewed to full, free.`},trader:{name:`Trader`,cost:1500,requires:[],effect:`A trading post: buy and sell goods here, as at a port (a small stock, so prices move quickly).`},smugglers:{name:`Smugglers' Den`,cost:2500,requires:[`trader`],effect:`Smugglers put in every few minutes to trade on the quiet, and pay you a cut.`},arsenal:{name:`Arsenal`,cost:3e3,requires:[`tavern`],effect:`Cutlasses, pistols and muskets. Your boarders fight 30% harder, and two marksmen in every crow's nest pick off enemy crew within 180 m: hunters on sight, other ships once you've opened fire.`}};function $h(e){return{buildings:[],builtDay:null,market:null,smugglerTimer:0,smugglerTake:0,rng:fd(e,`hideout`),sniperCd:{}}}function eg(e,t){return e.base.buildings.includes(t)}function tg(e){return e.arch.islands.find(e=>e.kind===`base`)}function ng(e,t){let n=Qh[t];if(eg(e,t))return{ok:!1,reason:`Already built.`};let r=n.requires.filter(t=>!eg(e,t));return r.length?{ok:!1,reason:`Needs the ${r.map(e=>Qh[e].name).join(` and `)} first.`}:e.base.builtDay===Bh(e.time)?{ok:!1,reason:`The builders are busy until tomorrow.`}:e.vessels.find(t=>t.id===e.playerId).gold<n.cost?{ok:!1,reason:`Not enough gold (${n.cost}).`}:{ok:!0}}function rg(e,t){if(e.docked===null||e.arch.islands.find(t=>t.id===e.docked)?.kind!==`base`)return{ok:!1,text:`You must be at your hideout.`};let n=ng(e,t);if(!n.ok)return{ok:!1,text:n.reason};let r=e.vessels.find(t=>t.id===e.playerId);return r.gold-=Qh[t].cost,e.base.buildings.push(t),e.base.builtDay=Bh(e.time),t===`trader`&&(e.base.market=xd()),t===`smugglers`&&(e.base.smugglerTimer=60),{ok:!0,text:`The ${Qh[t].name} is built.`}}function ig(e){if(!eg(e,`tavern`))return 0;let t=tg(e),n=0;for(let r of e.vessels){if(r.team!==`player`||r.status===`sinking`||r.hired||r.id!==e.playerId&&Math.hypot(r.ship.x-t.dock.x,r.ship.z-t.dock.z)>320)continue;let i=Math.max(0,Math.floor(r.spec.crewMax-r.crew+1e-9));r.crew+=i,n+=i}return n}function ag(e,t){return t.team===`player`&&eg(e,`arsenal`)?1.3:1}var og=2.2;function sg(e,t){let n=null,r=180;for(let i of e.vessels){if(i.status!==`active`||i.crew<.5||!(i.team===`enemy`&&(!i.patrol||i.alarmed)||i.team===`neutral`&&i.alarmed&&!i.smuggler))continue;let e=Math.hypot(i.ship.x-t.ship.x,i.ship.z-t.ship.z);e<r&&(r=e,n=i)}return n}function cg(e,t,n){if(!eg(e,`arsenal`))return;let r=e.base.sniperCd;for(let i of e.vessels){if(i.team!==`player`||i.status!==`active`&&i.status!==`prize`||i.hired||i.crew<2||(r[i.id]=(r[i.id]??Y(e.base.rng,0,2.2))-t,r[i.id]>0))continue;let a=sg(e,i);if(!a){r[i.id]=.5;continue}r[i.id]=og*Y(e.base.rng,.8,1.25);let o=.6*(1-.55*(Math.hypot(a.ship.x-i.ship.x,a.ship.z-i.ship.z)/180))*(.5+.5*e.visibility),s=e.base.rng()<o;s&&(a.crew=Math.max(0,a.crew-1)),n.push({type:`snipe`,x:i.ship.x,y:i.float.heave+i.spec.rigHeight*.68,z:i.ship.z,tx:a.ship.x,ty:a.float.heave+2.4,tz:a.ship.z,targetId:a.id,hit:s})}}var lg=[`Night Jar`,`Quiet Tide`,`Fox`,`Moonraker`,`Grey Gull`,`Whisper`,`Lantern`,`Black Cat`],ug={min:150,max:260};function dg(e){let t=tg(e).dock,n=J(t.heading);return{x:t.x+n.x*40+n.z*45,z:t.z+n.z*40-n.x*45}}function fg(e){let t=e.base.rng,n=dg(e);for(let r=0;r<20;r++){let r=t()*Math.PI*2,i=n.x+Math.sin(r)*1300,a=n.z-Math.cos(r)*1300;if(Math.abs(i)>e.arch.bounds||Math.abs(a)>e.arch.bounds||!Zf(e.heightAt,i,a)||e.vessels.some(e=>e.team===`player`&&Math.hypot(e.ship.x-i,e.ship.z-a)<600))continue;let o=new Set(e.vessels.map(e=>e.name)),s=`Smuggler ${lg.find(e=>!o.has(`Smuggler ${e}`))??e.nextId}`,c=xf(e.nextId++,s,`neutral`,ep.sloop,i,a,cd(n.x-i,n.z-a));return c.crew=Math.round(Y(t,14,22)),c.gold=Math.round(Y(t,100,300)),c.smuggler={phase:`inbound`,t:0,homeX:i,homeZ:a},c.ship.sailTarget=c.spec.sailLevels.length-1,c.ship.sail=c.spec.sailLevels[c.ship.sailTarget],c.ship.speed=4,e.vessels.push(c),c}return null}function pg(e,t){eg(e,`smugglers`)&&(e.vessels.some(e=>e.smuggler)||(e.base.smugglerTimer-=t,e.base.smugglerTimer>0||(e.base.smugglerTimer=fg(e)?Y(e.base.rng,ug.min,ug.max):15)))}function mg(e,t){return Math.round(120+Y(e.base.rng,0,140)+gd(t.cargo)*2+e.notoriety*1.2)}function hg(e,t){let n=e.vessels.find(t=>t.id===e.playerId),r=mg(e,t);return n.gold+=r,e.base.smugglerTake+=r,`The ${t.name} has traded at ${tg(e).name}: your cut is ${r} gold.`}function gg(e,t,n,r){let i=t.smuggler,a=dg(e),o=i.phase===`outbound`?{x:i.homeX,z:i.homeZ}:a,s=Math.hypot(o.x-t.ship.x,o.z-t.ship.z),c=null;if(t.alarmed&&i.phase!==`outbound`&&(i.phase=`outbound`,c=`The ${t.name} turns tail: the smugglers won't trade where they're fired on.`),i.phase===`inbound`&&s<30&&(i.phase=`trading`,i.t=0),i.phase===`trading`)return i.t+=n,t.ship.speed=Math.max(0,t.ship.speed-n*2),i.t>=30&&(i.phase=`outbound`,c=hg(e,t)),r?{dec:null,message:c,gone:!1}:{dec:{controls:{rudder:0,sailStep:fm(t,0)},fire:null,ammo:t.ammo,preset:`passage`},message:c,gone:!1};if(i.phase===`outbound`&&s<40)return{dec:null,message:c,gone:!0};if(r){let e=t.spec.maxSpeed*.55,r=Math.min(s,e*n);return t.ship.x+=(o.x-t.ship.x)/Math.max(s,1e-6)*r,t.ship.z+=(o.z-t.ship.z)/Math.max(s,1e-6)*r,t.ship.heading=cd(o.x-t.ship.x,o.z-t.ship.z),t.ship.speed=e,{dec:null,message:c,gone:!1}}let l=um(cd(o.x-t.ship.x,o.z-t.ship.z),e.wind),u={controls:{rudder:dm(t.ship.heading,l),sailStep:fm(t,s<160?1:t.spec.sailLevels.length-1)},fire:null,ammo:t.ammo,preset:`passage`};return u.controls.rudder=Xf(t,e.heightAt,u.controls.rudder),{dec:u,message:c,gone:!1}}function _g(e,t){e.base.market&&Td(e.base.market,t)}function vg(e){let t=e.smuggler;return t.phase===`trading`?`Trading at your hideout`:t.phase===`inbound`?`Smuggler · ${Cf(e)} hands`:`Smuggler, outbound`}var yg={follow:`Following`,escort:`Escorting`,guard:`Guarding the hideout`,hold:`Holding position`,trade:`Trading`,repair:`Putting in for repairs`},bg=1400,xg=[`Good Hope`,`Patience`,`Fair Wind`,`Thrift`,`Bounty`,`Merry Lass`,`Providence`,`Endeavour`,`Plenty`,`Sea Lark`];function Sg(e){return e.vessels.filter(t=>t.team===`player`&&t.id!==e.playerId&&t.status!==`sinking`)}function Cg(e,t={kind:`follow`}){e.team=`player`,e.status=`prize`,e.order=t}function wg(e){return e.ports.filter(t=>e.discovered.includes(t.islandId))}function Tg(e,t){let n=0,r=0;for(let i of md)n=Math.max(n,wd(t.market,i)-Cd(e.market,i)),r=Math.max(r,wd(e.market,i)-Cd(t.market,i));return n+r}function Eg(e,t,n){let r=wg(e),i=r.length>=2?r:e.ports;if(i.length<2)return null;let a=t=>Mg(e,t.islandId).dock,o=t===void 0?void 0:e.ports.find(e=>e.islandId===t);if(!o){let e=n??a(i[0]);o=[...i].sort((t,n)=>Math.hypot(a(t).x-e.x,a(t).z-e.z)-Math.hypot(a(n).x-e.x,a(n).z-e.z))[0]}let s=a(o),c=null,l=-1/0;for(let e of i){if(e===o)continue;let t=a(e),n=Tg(o,e)/(Math.hypot(t.x-s.x,t.z-s.z)+300);n>l&&(l=n,c=e)}return c?{kind:`trade`,a:o.islandId,b:c.islandId,to:t===o.islandId?c.islandId:o.islandId}:null}function Dg(e,t){let n=t.order,r=e.vessels.find(t=>t.id===e.playerId);if(n?.kind!==`escort`||n.target===void 0||n.target===e.playerId||n.target===t.id)return r;let i=e.vessels.find(e=>e.id===n.target);return i&&i.team===`player`&&i.status===`prize`?i:r}function Og(e,t){return[e.vessels.find(t=>t.id===e.playerId),...Sg(e).filter(e=>e.id!==t.id)]}function kg(e,t){let n=null,r=1/0;for(let i of e.arch.islands){if(!i.dock||i.kind!==`base`&&i.kind!==`port`)continue;let e=Math.hypot(i.dock.x-t.ship.x,i.dock.z-t.ship.z);e<r&&(r=e,n=i)}return n}function Ag(e){return e.hull<.995||e.sails<.995||e.leak>0||e.water>.02}function jg(e,t,n,r){if(n===`repair`){let n=kg(e,t);if(!n)return!1;let r=t.order&&t.order.kind!==`repair`?t.order:t.order?.kind===`repair`?t.order.then:{kind:`follow`};return t.order={kind:`repair`,at:n.id,then:r},!0}if(n===`escort`)return r===void 0||r===e.playerId||Og(e,t).some(e=>e.id===r)?(t.order=r===void 0||r===e.playerId?{kind:`escort`}:{kind:`escort`,target:r},!0):!1;if(n===`trade`){let n=Eg(e,void 0,t.ship);if(!n)return!1;let r=e.arch.islands.find(e=>e.id===n.a).dock,i=e.arch.islands.find(e=>e.id===n.b).dock;n.to=Math.hypot(r.x-t.ship.x,r.z-t.ship.z)<Math.hypot(i.x-t.ship.x,i.z-t.ship.z)?n.a:n.b,t.order=n}else t.order={kind:n};return!0}function Mg(e,t){return e.arch.islands.find(e=>e.id===t)}function Ng(e,t){let n=J(e.ship.heading),r=42+34*t,i=(t%2?1:-1)*(16+6*t);return{x:e.ship.x-n.x*r-n.z*i,z:e.ship.z-n.z*r+n.x*i}}function Pg(e,t,n,r){let i=null,a=r;for(let r of e.vessels){if(!Km(e,r))continue;let o=Math.hypot(r.ship.x-t,r.ship.z-n);o<a&&(a=o,i=r)}return i}function Fg(e,t,n,r,i,a,o){let s=Math.hypot(n-t.ship.x,r-t.ship.z),c=um(cd(n-t.ship.x,r-t.ship.z),e.wind),l=s<12?0:s<o?a:i;return{controls:{rudder:s<12?0:dm(t.ship.heading,c),sailStep:fm(t,l)},fire:null,ammo:t.ammo,preset:`passage`}}function Ig(e,t,n,r,i){let a=e.vessels.find(t=>t.id===e.playerId),o=t.order??{kind:`follow`},s=t.spec.sailLevels.length-1,c=e.arch.islands.find(e=>e.kind===`base`),l=o.kind===`escort`?Dg(e,t):a,u=null;if(o.kind===`escort`&&(u=Pg(e,l.ship.x,l.ship.z,300)),o.kind===`guard`&&(u=Pg(e,c.dock.x,c.dock.z,450)),u??=Pg(e,t.ship.x,t.ship.z,170),u){let n=Number.isFinite(t.reload.port)&&t.crew>=6;if(o.kind===`trade`||o.kind===`repair`||!n){let n=cd(t.ship.x-u.ship.x,t.ship.z-u.ship.z);return Lg(e,t,Fg(e,t,t.ship.x+Math.sin(n)*300,t.ship.z-Math.cos(n)*300,s,s,0))}return Lg(e,t,hm(t,r,u,e.wind,i))}let d;switch(o.kind){case`follow`:case`escort`:{if(e.docked!==null&&l===a){let r=Mg(e,e.docked).dock,i=J(r.heading);d=Fg(e,t,r.x+i.x*(70+n*35)-i.z*30,r.z+i.z*(70+n*35)+i.x*30,1,0,40);break}let r=l,i=Ng(r,l===a?n:0),o=Math.hypot(i.x-t.ship.x,i.z-t.ship.z);if(Math.hypot(r.ship.x-t.ship.x,r.ship.z-t.ship.z)<40){let n=J(r.ship.heading),i=(t.ship.x-r.ship.x)*-n.z+(t.ship.z-r.ship.z)*n.x>=0?1:-1,a=um(r.ship.heading+i*.5,e.wind);d={controls:{rudder:dm(t.ship.heading,a),sailStep:fm(t,0)},fire:null,ammo:t.ammo,preset:`passage`};break}let c=r.ship.sailTarget,u=o>120?s:o>45?Math.min(s,c+1):Math.max(0,c-+(o<20)),f=o>30?um(cd(i.x-t.ship.x,i.z-t.ship.z),e.wind):r.ship.heading;d={controls:{rudder:dm(t.ship.heading,f),sailStep:fm(t,u)},fire:null,ammo:t.ammo,preset:`passage`};break}case`guard`:{let r=e.time*.012+n*1.6,i=c.radius+150;d=Fg(e,t,c.x+Math.cos(r)*i,c.z+Math.sin(r)*i,2,1,60);break}case`trade`:{let n=Mg(e,o.to).dock;d=Fg(e,t,n.x,n.z,s,1,220);break}case`repair`:{let n=Mg(e,o.at).dock;d=Fg(e,t,n.x,n.z,s,1,220);break}default:d={controls:{rudder:0,sailStep:fm(t,0)},fire:null,ammo:t.ammo,preset:`passage`}}return Lg(e,t,d)}function Lg(e,t,n){return n.controls.rudder=Xf(t,e.heightAt,n.controls.rudder),n}function Rg(e,t){let n=t.order;if(!n||n.kind!==`trade`)return null;let r=Zm(e,n.to),i=n.to===n.a?n.b:n.a,a=Zm(e,i);if(n.to=i,!r||!a)return null;let o=0;for(let e of md)for(;t.cargo[e]>0;)t.gold+=wd(r.market,e),r.market[e].stock+=1,--t.cargo[e],o++;let s=e.vessels.find(t=>t.id===e.playerId),c=Math.max(0,Math.floor(t.gold-300));t.gold-=c,s.gold+=c;let l=null,u=4;for(let e of md){let t=wd(a.market,e)-Cd(r.market,e);t>u&&(u=t,l=e)}let d=0;if(l)for(;gd(t.cargo)<t.spec.cargoCapacity&&r.market[l].stock>=1;){let e=Cd(r.market,l);if(t.gold<e||wd(a.market,l)-e<2)break;t.gold-=e,t.cargo[l]+=1,--r.market[l].stock,d++}let f=l&&d?`, loaded ${d} ${l}`:``;return`${t.name} at ${r.name}: sold ${o}${f}${c?`, sent you ${c} gold`:``}.`}function zg(e,t){let n=t.order;if(n?.kind!==`repair`)return null;let r=Mg(e,n.at);if(!r.dock||Math.hypot(r.dock.x-t.ship.x,r.dock.z-t.ship.z)>60)return null;let i=e.vessels.find(t=>t.id===e.playerId),a=r.kind===`base`,o=a?0:Qm(t);if(o>i.gold)return t.order={kind:`hold`},`${t.name} lies at ${r.name}: the yard wants ${o} gold for repairs and you can't pay.`;i.gold-=o,t.hull=1,t.sails=1,t.water=0,t.leak=0;let s=Math.max(0,Math.floor(t.spec.crewMax-t.crew+1e-9)),c=a&&eg(e,`tavern`),l=c?s:Math.min(s,Math.floor(i.gold/12)),u=c?0:l*12;t.crew+=l,i.gold-=u,t.order=n.then;let d=o+u,f=l?`, ${l} hand${l>1?`s`:``} signed on`:``;return`${t.name} repaired at ${r.name}${f}${d?` for ${d} gold`:``}; back to ${yg[n.then.kind].toLowerCase()}.`}function Bg(e,t,n,r){let i=t.order??{kind:`follow`},a=e.vessels.find(t=>t.id===e.playerId),o=null;if(i.kind===`trade`)o=Mg(e,i.to).dock;else if(i.kind===`repair`)o=Mg(e,i.at).dock;else if(i.kind===`escort`){let n=Dg(e,t);o={x:n.ship.x,z:n.ship.z}}else if(i.kind===`follow`)o={x:a.ship.x,z:a.ship.z};else if(i.kind===`guard`){let t=e.arch.islands.find(e=>e.kind===`base`);o={x:t.x,z:t.z-t.radius-150}}let s=null;if(o){let r=o.x-t.ship.x,a=o.z-t.ship.z,c=Math.hypot(r,a),l=t.spec.maxSpeed*.55*q(t.crew/t.spec.sailingCrew,.3,1),u=Math.min(c,l*n);c>1&&(t.ship.x+=r/c*u,t.ship.z+=a/c*u,t.ship.heading=cd(r,a),t.ship.speed=l),i.kind===`trade`&&c<50&&(s=Rg(e,t)),i.kind===`repair`&&(s=zg(e,t))}if(i.kind!==`guard`&&i.kind!==`hold`){let i=Sg(e).some(n=>n.id!==t.id&&n.order?.kind===`escort`&&Dg(e,n)===t&&n.crew>=6&&Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z)<400);if(r()<n*6e-4*(i?.25:1)){let e=Math.floor(gd(t.cargo)*.4);for(let e of md)t.cargo[e]=Math.floor(t.cargo[e]*.6);t.hull=Math.max(.2,t.hull-.15-r()*.15),t.crew=Math.max(1,t.crew-1-Math.floor(r()*4)),s=`${t.name} was chased by a hunter and escaped${e?` after jettisoning ${e} cargo`:``}, with damage.`}}return s}function Vg(e,t){let n=Mg(e,t);return Sg(e).filter(e=>Math.hypot(e.ship.x-n.dock.x,e.ship.z-n.dock.z)<320)}function Hg(e,t,n){return Math.hypot(t.ship.x-n.ship.x,t.ship.z-n.ship.z)<80||e.docked!==null&&[t,n].every(t=>t.id===e.playerId||Vg(e,e.docked).includes(t))}function Ug(e,t,n){let r=Math.max(0,Math.min(n,Math.floor(e.crew-1+1e-9),Math.floor(t.spec.crewMax-t.crew+1e-9)));return e.crew-=r,t.crew+=r,r}function Wg(e,t,n){let r=Math.floor(t.spec.crewMax-t.crew+1e-9),i=Math.max(0,Math.min(n,r,Math.floor(e.gold/12)));return e.gold-=i*12,t.crew+=i,i}function Gg(e){let t=e.spec.id,n=ep[t].price*.46+op(t,e.upgrades)*.35;return Math.round(n*(.35+.65*e.hull)*(.6+.4*e.sails))}function Kg(e,t,n){let r=Zm(e,n),i=e.vessels.find(t=>t.id===e.playerId),a=Gg(t)+Math.max(0,Math.floor(t.gold));if(r)for(let e of md)for(;t.cargo[e]>0;t.cargo[e]--)a+=wd(r.market,e);return i.gold+=a,e.vessels=e.vessels.filter(e=>e!==t),a}function qg(e,t){let n=e.vessels.find(t=>t.id===e.playerId);if(n.gold<900||Sg(e).length>=4)return null;let r=Mg(e,t).dock,i=J(r.heading),a=new Set(e.vessels.map(e=>e.name)),o=xg.find(e=>!a.has(e))??`Trader ${e.nextId}`,s=xf(e.nextId++,o,`player`,ep.sloop,r.x+i.x*60-i.z*30,r.z+i.z*60+i.x*30,r.heading);s.crew=26,s.gold=300,s.hired=!0,n.gold-=900;let c=Eg(e,t);return Cg(s,c),c.to=t,Rg(e,s),e.vessels.push(s),s}var Jg=6,Yg=[`Ten paces inland from the cairn, where the sand turns to grass.`,`Under the stones, facing the rising sun.`,`By the cairn of three stones. Dig deep.`,`Where the gulls nest, a heap of stones keeps it.`,`Beware the reef; the cairn marks the spot.`,`Old Mattock buried it by the stones and never came back.`];function Xg(e,t){let n=fd(t,`treasure`),r=e.islands.filter(e=>e.kind===`wild`).sort((e,t)=>t.radius-e.radius).slice(0,Jg),i=[];for(let e of r)for(let t=0;t<80;t++){let t=n()*Math.PI*2,r=e.radius*Y(n,.6,.92),a=e.x+Math.cos(t)*r,o=e.z+Math.sin(t)*r,s=Bf(e,a,o);if(!(s<1.1||s>5)){i.push({id:i.length,islandId:e.id,x:a,z:o,y:s,gold:Math.round(Y(n,250,650)/10)*10,good:md[Math.floor(n()*md.length)],units:Math.round(Y(n,4,12)),found:!1});break}}return i}function Zg(e,t){let n=new Set(e.maps.map(e=>e.cacheId)),r=e.caches.filter(e=>!e.found&&!n.has(e.id));if(!r.length)return null;let i=r[Math.floor(t()*r.length)],a=t()*95*.6,o=t()*Math.PI*2,s={cacheId:i.id,cx:i.x+Math.cos(o)*a,cz:i.z+Math.sin(o)*a,r:95,hint:Yg[i.id%Yg.length]};e.maps.push(s);let c=e.arch.islands.find(e=>e.id===i.islandId);return Lm(e.fog,c.x,c.z,c.radius+120),e.discovered.includes(c.id)||e.discovered.push(c.id),s}function Qg(e,t){let n,r=1/0;for(let i of e.maps){let a=e.caches.find(e=>e.id===i.cacheId);if(!a||a.found)continue;let o=Math.hypot(a.x-t.ship.x,a.z-t.ship.z);o<r&&(r=o,n=a)}return!n||r>140?{ok:!1,reason:`No treasure site close by`}:e.dig?{ok:!1,reason:`The landing party is already digging`,cache:n}:t.ship.speed>2.5?{ok:!1,reason:`Heave to before sending a boat ashore`,cache:n}:e.vessels.some(n=>Km(e,n)&&Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z)<350)?{ok:!1,reason:`Enemy sail in sight: not now`,cache:n}:{ok:!0,cache:n}}function $g(e,t,n,r){let i=e.dig;if(!i)return null;let a=e.caches.find(e=>e.id===i.cacheId);if(!a||a.found)return e.dig=null,null;if(Math.hypot(a.x-t.ship.x,a.z-t.ship.z)>190)return e.dig=null,`You sailed off: the landing party rows back empty-handed.`;if(i.t+=n,i.t<20)return null;e.dig=null,a.found=!0,e.maps=e.maps.filter(e=>e.cacheId!==a.id),t.gold+=a.gold;let o=Math.max(0,t.spec.cargoCapacity-gd(t.cargo)),s=Math.min(o,a.units);t.cargo[a.good]+=s,e.tally.treasure=(e.tally.treasure??0)+1;let c=`Treasure! ${a.gold} gold${s?` and ${s} ${a.good}`:``} dug up${s<a.units?` (no room for ${a.units-s} more)`:``}.`;return r()<.3&&Zg(e,r)&&(c+=` There was another map in the chest!`),c}function e_(e,t={}){let n=fd(e,`wind`),r={baseFromDeg:Y(n,0,360),baseSpeed:Y(n,7,10),directionWanderDeg:25,speedWander:2,shiftChance:.65,shiftMinDeg:50,shiftMaxDeg:140,...t},i=e=>Array.from({length:e},(e,t)=>({freq:Math.PI*2/Y(n,90+t*60,180+t*90),phase:Y(n,0,Math.PI*2),weight:1/(t+1)}));return{spec:r,dirOsc:i(3),spdOsc:i(2),seed:e,bases:[r.baseFromDeg]}}function t_(e,t){let{spec:n,bases:r}=e;for(;r.length<=t;){let t=r.length,i=fd(e.seed,`wind-shift-${t}`),a=i()<n.shiftChance,o=Y(i,n.shiftMinDeg,n.shiftMaxDeg)*(i()<.5?-1:1);r.push(r[t-1]+(a?o:0))}return r[t]}function n_(e,t){let n=Math.max(0,Math.floor(t/360)),r=t_(e,n);if(n===0)return r;let i=t_(e,n-1);return i+(r-i)*ld(0,80,t-n*360)}function r_(e,t,n){let r=Math.floor(t/360);if(r<1||Math.floor((t-n)/360)===r)return null;let i=t_(e,r)-t_(e,r-1);return i===0?null:{toHeading:id(t_(e,r)*K),veering:i>0}}var i_=[`north`,`north-north-east`,`north-east`,`east-north-east`,`east`,`east-south-east`,`south-east`,`south-south-east`,`south`,`south-south-west`,`south-west`,`west-south-west`,`west`,`west-north-west`,`north-west`,`north-north-west`];function a_(e){return i_[Math.round(id(e)/(Math.PI/8))%16]}function o_(e,t){let n=0,r=0;for(let i of e)n+=Math.sin(i.freq*t+i.phase)*i.weight,r+=i.weight;return r>0?n/r:0}function s_(e,t,n={fromHeading:0,speed:0}){let{spec:r}=e;return n.fromHeading=id((n_(e,t)+o_(e.dirOsc,t)*r.directionWanderDeg)*K),n.speed=Math.max(.5,r.baseSpeed+o_(e.spdOsc,t)*r.speedWander),n}var c_={min:450,max:900},l_=3.4,u_=1.15,d_={min:70,max:170};function f_(e){let t=fd(e,`wildlife`);return{rng:t,whales:[],whaleTimer:Y(t,20,45),pod:null,podTimer:Y(t,40,90),nextId:1}}function p_(e,t,n){if(e(t,n)>-18)return!1;for(let r=0;r<8;r++){let i=r/8*Math.PI*2;if(e(t+Math.cos(i)*140,n+Math.sin(i)*140)>-14)return!1}return!0}function m_(e,t,n,r){let i=e.rng,a={id:e.nextId++,x:t,z:n,heading:r,speed:Y(i,1.5,2.4),length:Y(i,11,16),phase:`dive`,timer:Y(i,10,40),rise:-12,pitch:0,breachT:0,spoutIn:1,songIn:Y(i,5,25),wander:i()*100};return e.whales.push(a),a}function h_(e,t,n,r,i){g_(e,t,n,r,i),__(e,t,r,i)}function g_(e,t,n,r,i){let a=e.rng,o=t.player;if(e.whaleTimer-=r,e.whaleTimer<=0&&(e.whaleTimer=Y(a,25,60),e.whales.length<3))for(let n=0;n<10;n++){let n=a()*Math.PI*2,r=Y(a,c_.min,c_.max),i=o.x+Math.sin(n)*r,s=o.z-Math.cos(n)*r;if(p_(t.heightAt,i,s)){m_(e,i,s,a()*Math.PI*2);break}}for(let n of e.whales){n.wander+=r;let e=Math.sin(n.wander*.05)*.04+Math.sin(n.wander*.013+2)*.03,s=J(n.heading);if(t.heightAt(n.x+s.x*120,n.z+s.z*120)>-16){let r=J(n.heading-.6),i=J(n.heading+.6);e=t.heightAt(n.x+r.x*120,n.z+r.z*120)<t.heightAt(n.x+i.x*120,n.z+i.z*120)?-.25:.25}n.heading=id(n.heading+e*r);let c=n.phase===`breach`?n.speed*1.6:n.speed;if(n.x+=s.x*c*r,n.z+=s.z*c*r,n.phase===`surface`&&t.ships.some(e=>Math.hypot(e.x-n.x,e.z-n.z)<28+n.length*.5)&&(n.phase=`dive`,n.timer=Y(a,50,90)),n.timer-=r,n.phase===`breach`){n.breachT+=r;let e=n.breachT/l_;n.rise=-7+13*Math.sin(Math.PI*q(e,0,1))-4*e,n.pitch=1.15-1.9*e,n.breachT>=l_*.62&&n.breachT-r<l_*.62&&i.push({type:`wildlife`,kind:`breach`,x:n.x,z:n.z,size:n.length/14}),n.breachT>=l_&&(n.phase=`dive`,n.timer=Y(a,60,120));continue}n.timer<=0&&(n.phase===`dive`?(n.phase=`surface`,n.timer=Y(a,35,70),n.spoutIn=1.5):a()<.25?(n.phase=`breach`,n.breachT=0):(n.phase=`dive`,n.timer=Y(a,60,120)));let l=n.phase===`surface`?.45:-14,u=n.phase===`surface`?1.1:1.6,d=n.rise;n.rise+=q(l-n.rise,-u*r,u*r);let f=(n.rise-d)/Math.max(r,1e-6);n.pitch+=(q(f*.5,-.75,.35)-n.pitch)*Math.min(1,r*1.5),n.phase===`surface`&&n.rise>-1&&(n.spoutIn-=r,n.spoutIn<=0&&(n.spoutIn=Y(a,6,11),i.push({type:`wildlife`,kind:`spout`,x:n.x+s.x*n.length*.3,z:n.z+s.z*n.length*.3,size:n.length/14}))),n.songIn-=r,n.songIn<=0&&(n.songIn=Y(a,18,40),Math.hypot(n.x-o.x,n.z-o.z)<700&&i.push({type:`wildlife`,kind:`song`,x:n.x,z:n.z,size:n.length/14}))}e.whales=e.whales.filter(e=>Math.hypot(e.x-o.x,e.z-o.z)<1600||e.rise>-5)}function __(e,t,n,r){let i=e.rng,a=t.player,o=!t.inHarbour&&t.heightAt(a.x,a.z)<-10;if(!e.pod){e.podTimer-=n,e.podTimer<=0&&(e.podTimer=Y(i,d_.min,d_.max),o&&a.speed>2.5&&(e.pod=y_(e,a)));return}let s=e.pod;s.stay-=n,!s.leaving&&(s.stay<=0||!o)&&(s.leaving=!0);let c=J(a.heading),l={x:-c.z,z:c.x},u=a.length/2,d=0;for(let e of s.members){e.weave+=n;let t,o,f;if(s.leaving){let n=e.slotAcross>=0?1:-1;t=e.x+(l.x*n*.7+c.x*.3)*50,o=e.z+(l.z*n*.7+c.z*.3)*50,f=9}else{let n=e.slotAlong+Math.sin(e.weave*.7)*2.5+(e.slotAlong>0?u:e.slotAlong<-6?-u:0),r=e.slotAcross+Math.sin(e.weave*1.1+e.slotAlong)*1.5;t=a.x+c.x*n+l.x*r,o=a.z+c.z*n+l.z*r;let i=Math.hypot(t-e.x,o-e.z);f=Math.max(2.5,a.speed)+q(i*.5,-2,12)}let p=cd(t-e.x,o-e.z);e.heading=id(e.heading+q(rd(p-e.heading),-2.2*n,2.2*n)),e.speed+=q(f-e.speed,-6*n,6*n);let m=J(e.heading);if(e.x+=m.x*e.speed*n,e.z+=m.z*e.speed*n,e.leapT>=0){e.leapT+=n;let t=e.leapT/u_;e.rise=-.4+2.1*Math.sin(Math.PI*q(t,0,1)),e.pitch=.9-1.8*t,t>=1&&(e.leapT=-1,r.push({type:`wildlife`,kind:`splash`,x:e.x,z:e.z,size:.5}))}else e.rise=.15+Math.sin(e.weave*2.2)*.1,e.pitch=Math.cos(e.weave*2.2)*.12,e.leapIn-=n,e.leapIn<=0&&e.speed>2&&(e.leapIn=Y(i,2.5,7),e.leapT=0,r.push({type:`wildlife`,kind:`leap`,x:e.x,z:e.z,size:.5}));Math.hypot(e.x-a.x,e.z-a.z)<260&&d++}s.leaving&&d===0&&(e.pod=null)}var v_=[[4,-2.5],[5,2.5],[7,0],[-2,-9],[-2,9],[-14,-5],[-18,5],[-24,0]];function y_(e,t){let n=e.rng,r=Math.floor(Y(n,4,8)),i=n()<.5?-1:1,a=J(t.heading),o={x:-a.z,z:a.x},s=[];for(let e=0;e<r;e++){let[r,c]=v_[e%v_.length],l=t.x+o.x*i*(75+e*5)+a.x*(30+e*4),u=t.z+o.z*i*(75+e*5)+a.z*(30+e*4);s.push({x:l,z:u,heading:cd(t.x-l,t.z-u),speed:12,slotAlong:r+Y(n,-1,1),slotAcross:c+Y(n,-1,1),rise:-.3,pitch:0,leapT:-1,leapIn:Y(n,1,5),weave:n()*10})}return{members:s,stay:Y(n,50,100),leaving:!1}}function b_(){return{stage:`none`,t:0,grab:0,nextStir:0}}function x_(e,t,n){return Math.max(Math.abs(t),Math.abs(n))-e}function S_(e,t,n,r,i){let a={events:[],messages:[],sink:!1},o=e=>a.events.push({type:`dragon`,kind:e,x:n.x,z:n.z});return i?e.stage===`attack`?(e.grab+=r,n.speed*=Math.max(0,1-r*1.5),e.grab>=2.2&&e.grab-r<2.2&&o(`crush`),e.grab>=5&&(a.sink=!0,a.messages.push({text:`The monster drags your ship beneath the waves!`,tone:`bad`})),a):x_(t,n.x,n.z)<=0?(e.stage!==`none`&&(a.messages.push({text:`Back on the chart. The crew breathe again.`,tone:`good`}),o(`safe`)),e.stage=`none`,e.t=0,a):(e.t+=r,e.stage===`none`&&(e.stage=`warned`,e.nextStir=8,a.messages.push({text:`Here be dragons! The crew mutter: "We're off the chart, Captain. Turn her about!"`,tone:`bad`}),o(`warn`)),e.stage===`warned`&&e.t>=20?(e.stage=`stirring`,e.nextStir=e.t+5,n.speed*=.6,a.messages.push({text:`Something huge moves under the hull! Turn back, NOW!`,tone:`bad`}),o(`lurch`)):e.t>=e.nextStir&&e.t<35&&(e.nextStir=e.t+(e.stage===`stirring`?5:7),o(`stir`)),e.t>=35&&(e.stage=`attack`,e.grab=0,a.messages.push({text:`Tentacles! A monster of the deep has the ship!`,tone:`bad`}),o(`grab`)),a):a}function C_(e,t,n,r){let i=q(x_(t,n,r)/160,0,1);return e.stage===`attack`?1:q(i*.55+e.t/35*.45,0,1)}function w_(e){return e.stage===`none`||e.stage===`attack`?null:Math.max(0,35-e.t)}function T_(e,t,n,r,i,a=90){let o=t+Math.sin(r)*140,s=n-Math.cos(r)*140;if(x_(e-a,o,s)<=0)return i;let c=cd(-t,-n),l=rd(c-r);return Math.abs(l)<.05?i:dm(r,c)}var E_=[`Vigilant`,`Steadfast`,`Diligent`,`Sentry`,`Intrepid`,`Gallant`,`Swiftsure`,`Defiance`,`Endeavour`,`Prudence`];function D_(e,t){return e.patrolMinds[t.id]??={to:e.ports[0]?.islandId??0,lostFor:0,lastSeen:null}}function O_(e){return e.notoriety>=60||kd(e.rep.navy)===`Hostile`||kd(e.rep.navy)===`Hated`}function k_(e,t){return e.arch.islands.find(e=>e.id===t)?.dock??null}function A_(e,t,n){let r=e.ports.filter(e=>e.islandId!==n);return(r[Math.floor(t()*r.length)]??e.ports[0]).islandId}function j_(e,t,n={}){if(e.ports.length<2)return null;let r=[...e.ports].sort(()=>t()-.5);for(let i of r){let r=k_(e,i.islandId);if(!r)continue;let a=J(r.heading),o=r.x+a.x*100,s=r.z+a.z*100,c=A_(e,t,i.islandId);if(n.underWay){let n=k_(e,c),i=Y(t,.25,.75);if(o=r.x+(n.x-r.x)*i,s=r.z+(n.z-r.z)*i,e.heightAt(o,s)>-6)continue}if(!n.setup&&e.vessels.some(e=>e.team===`player`&&Math.hypot(e.ship.x-o,e.ship.z-s)<650)||e.vessels.some(e=>e.status!==`sinking`&&Math.hypot(e.ship.x-o,e.ship.z-s)<120))continue;let l=t()<.5,u=new Set(e.vessels.map(e=>e.name)),d=E_.find(e=>![...u].some(t=>t.endsWith(` `+e)))??String(e.nextId),f=k_(e,c),p=xf(e.nextId++,`Navy ${l?`brig`:`sloop`} ${d}`,`enemy`,l?ep.brig:ep.sloop,o,s,cd(f.x-o,f.z-s));return p.faction=`navy`,p.patrol=!0,p.gold=Math.round(Y(t,100,300)*(l?1.5:1)),p.ship.sailTarget=2,p.ship.sail=p.spec.sailLevels[2],p.ship.speed=3,e.vessels.push(p),e.ai[p.id]=sm(),D_(e,p).to=c,p}return null}function M_(e,t){let n=null,r=650*e.visibility;for(let i of e.vessels){if(i.team!==`pirate`||i.status!==`active`)continue;let e=Math.hypot(i.ship.x-t.ship.x,i.ship.z-t.ship.z);e<r&&(r=e,n=i)}return n}function N_(e,t,n){let r=null,i=n;for(let n of e.vessels){if(n.team!==`player`||n.status!==`active`&&n.status!==`prize`||Um(e,n.ship.x,n.ship.z,300))continue;let a=Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z);a<i&&(i=a,r=n)}return r}function P_(e,t,n){if(t.alarmed)return;t.alarmed=!0;let r=D_(e,t);r.lostFor=0,r.lastSeen=null,e.events.push({type:`message`,text:`The ${t.name} ${n}: she's coming about to chase you!`,tone:`bad`})}function F_(e,t,n){for(let r of e.vessels)r.patrol&&r.status===`active`&&!r.alarmed&&Math.hypot(r.ship.x-t,r.ship.z-n)<750*e.visibility&&P_(e,r,`saw that`)}function I_(e,t,n,r){let i=e.ai[t.id]??=sm(),a=D_(e,t),o=650*e.visibility;if(!t.alarmed&&O_(e)&&N_(e,t,o)&&P_(e,t,`knows your colours`),t.alarmed){let r=N_(e,t,o*(a.lostFor===0?1.15:1));if(r)return a.lastSeen={x:r.ship.x,z:r.ship.z},a.lostFor=0,hm(t,i,r,e.wind,n);if(a.lostFor+=n,a.lostFor>60&&!O_(e))t.alarmed=!1,e.events.push({type:`message`,text:`The ${t.name} gives up the chase and goes back to her patrol.`,tone:`good`});else if(a.lastSeen&&Math.hypot(a.lastSeen.x-t.ship.x,a.lastSeen.z-t.ship.z)>40){let r=hm(t,i,null,e.wind,n);return r.controls.rudder=dm(t.ship.heading,um(cd(a.lastSeen.x-t.ship.x,a.lastSeen.z-t.ship.z),e.wind)),r.controls.sailStep=fm(t,t.spec.sailLevels.length-1),r}}let s=M_(e,t);if(s)return hm(t,i,s,e.wind,n);let c=hm(t,i,null,e.wind,n),l=k_(e,a.to);return l&&(Math.hypot(l.x-t.ship.x,l.z-t.ship.z)<220&&(a.to=A_(e,r,a.to)),c.controls.rudder=dm(t.ship.heading,um(cd(l.x-t.ship.x,l.z-t.ship.z),e.wind)),c.controls.sailStep=fm(t,2)),c.preset=`balanced`,c}function L_(e,t,n,r){let i=D_(e,t);t.alarmed&&!O_(e)&&(t.alarmed=!1);let a=k_(e,i.to);if(!a)return;let o=a.x-t.ship.x,s=a.z-t.ship.z,c=Math.hypot(o,s);c<220&&(i.to=A_(e,r,i.to));let l=t.spec.maxSpeed*.5;if(c>1){let e=Math.min(c,l*n);t.ship.x+=o/c*e,t.ship.z+=s/c*e,t.ship.heading=cd(o,s),t.ship.speed=l}}function R_(e){return e.team===`enemy`&&!e.patrol}var z_={raid:100,capture:200,sink:80};function B_(e,t){return t?e.letters.find(n=>n.against===t&&n.until>e.time)??null:null}function V_(e,t,n){if(Dd[t].kind!==`company`)return{ok:!1,reason:`Only the companies issue letters`};let r=kd(e.rep[t]);return r!==`Friendly`&&r!==`Honoured`?{ok:!1,reason:`The ${Dd[t].short} agent only commissions captains it counts as friends`}:e.letters.some(n=>n.giver===t&&n.until>e.time)?{ok:!1,reason:`You already hold their letter`}:n<600?{ok:!1,reason:`Not enough gold`}:{ok:!0}}function H_(e,t,n){let r=V_(e,n,t.gold);if(!r.ok)return r.reason+`.`;let i=Ad(n);return t.gold-=600,e.letters=e.letters.filter(t=>t.until>e.time),e.letters.push({giver:n,against:i,until:e.time+1920}),`A letter of marque from the ${Dd[n].name}: for two days, ${Dd[i].name} shipping is fair game, and they'll pay prize money.`}function U_(e,t){let n=e.letters.find(n=>n.giver===t&&n.until>e.time);n&&(e.letters=e.letters.filter(e=>e!==n),e.events.push({type:`message`,text:`You've fired on the ${Dd[n.giver].short}'s own ships: they tear up your letter of marque.`,tone:`bad`}))}function W_(e,t,n){let r=B_(e,t.faction);if(!r)return;let i=z_[n];e.vessels.find(t=>t.id===e.playerId).gold+=i,e.events.push({type:`message`,text:`The ${Dd[r.giver].short} pays ${i} gold prize money for the ${t.name}.`,tone:`good`})}function G_(e,t){return e.arch.islands.find(e=>e.id===t)?.dock??null}function K_(e,t){return e.arch.islands.find(e=>e.id===t)?.name??`port`}function q_(e,t){let n=Bh(e.time),r=e.missionBoard[t];if(r&&r.day===n)return r.offers;let i=fd(e.seed^t*7919,`missions-${n}`),a=[];for(let n=0;n<2&&a.length<2;n++){let n=J_(e,t,i);n&&!a.some(e=>e.kind===n.kind)&&a.push(n)}return e.missionBoard[t]={day:n,offers:a},a}function J_(e,t,n){let r=vm(e)?.id===t,i=r?`brethren`:Id(e,t);if(!i)return null;let a=e.nextMissionId++,o=r?[`hunt`,`privateer`]:[`deliver`,`escort`,`hunt`,`privateer`];for(let s=0;s<6;s++){let s=o[Math.floor(n()*o.length)],c={id:a,kind:s,giver:i,from:t,deadline:0};if(s===`deliver`||s===`escort`){let r=e.ports.filter(e=>e.islandId!==t),a=r[Math.floor(n()*r.length)],o=G_(e,t),l=G_(e,a.islandId);if(!o||!l)continue;let u=Math.hypot(o.x-l.x,o.z-l.z),d=Math.round(u/3.2+240);if(s===`deliver`){let r=e.ports.find(e=>e.islandId===t),i=md.filter(e=>r.market[e].attitude===`produces`),o=(i.length?i:md)[Math.floor(n()*(i.length||md.length))],s=Math.round(Y(n,6,12));return{...c,title:`Carry ${s} ${pd[o].name.toLowerCase()} to ${a.name}`,reward:Math.round(80+u*.12),rep:6,time:d,good:o,qty:s,to:a.islandId}}return{...c,title:`See a ${Dd[i].short} merchantman safely to ${a.name}`,reward:Math.round(120+u*.15),rep:8,time:d+120,to:a.islandId}}if(s===`hunt`){let t=e.vessels.filter(e=>e.status===`active`&&(r?e.team===`enemy`&&e.faction===`navy`:e.team===`pirate`));if(!t.length)continue;let i=t[Math.floor(n()*t.length)];return{...c,title:`Sink or take the ${i.name}${r?``:` (Red Hand)`}`,reward:r?380:320,rep:10,time:960,shipId:i.id}}let l=r?n()<.5?`azure`:`lion`:Ad(i);if(l)return{...c,title:`Take a ${Dd[l].short} merchantman (raid or capture)`,reward:r?220:260,rep:r?10:6,time:960,against:l}}return null}function Y_(e,t,n,r){let i=q_(e,n),a=i.find(e=>e.id===r);if(!a)return`That job has gone.`;if(e.missions.length>=3)return`You already have 3 jobs on hand.`;if(a.kind===`deliver`){if(gd(t.cargo)+a.qty>t.spec.cargoCapacity)return`Not enough room in your hold.`;t.cargo[a.good]+=a.qty}if(a.kind===`escort`){let t=e.ports.findIndex(e=>e.islandId===n),r=Rp(e,e.merchantRng,!1,{from:t,setup:!0,to:a.to});if(!r)return`The merchantman isn't ready to sail. Try again shortly.`;r.faction=a.giver,a.shipId=r.id}return a.deadline=e.time+a.time,e.missions.push(a),e.missionBoard[n].offers=i.filter(e=>e!==a),a.to!==void 0&&!e.discovered.includes(a.to)&&e.discovered.push(a.to),`Agreed: ${a.title}. ${a.kind===`deliver`?`The cargo is in your hold. `:a.kind===`escort`?`She sails now: stay close. `:``}`}function X_(e,t,n,r){e.missions=e.missions.filter(e=>e!==t),n?(e.vessels.find(t=>t.id===e.playerId).gold+=t.reward,jd(e,t.giver,t.rep),e.events.push({type:`message`,text:`Job done: ${t.title}. ${r} ${t.reward} gold.`,tone:`good`})):(jd(e,t.giver,-4),e.events.push({type:`message`,text:`Job failed: ${t.title}. ${r}`,tone:`bad`}))}function Z_(e,t,n){for(let r of[...e.missions])r.kind===`deliver`&&r.to===n&&(t.cargo[r.good]>=r.qty?(t.cargo[r.good]-=r.qty,X_(e,r,!0,`The company factor signs for the cargo:`)):X_(e,r,!1,`You haven't the ${r.qty} ${pd[r.good].name.toLowerCase()} they're expecting.`))}function Q_(e,t,n){for(let r of[...e.missions])r.kind===`hunt`&&r.shipId===t.id?X_(e,r,!0,`The ${t.name} is ${n===`sink`?`sunk`:`taken`}:`):r.kind===`privateer`&&n!==`sink`&&t.team===`neutral`&&t.escortOf===null&&t.faction===r.against&&X_(e,r,!0,`The ${t.name} is taken:`);(n===`sink`||n===`raid`||n===`capture`)&&W_(e,t,n)}function $_(e){for(let t of[...e.missions]){if(t.kind===`escort`){let n=e.vessels.find(e=>e.id===t.shipId);if(!n||n.status===`sinking`||n.team!==`neutral`){X_(e,t,!1,`The merchantman was lost.`);continue}if(n.status===`struck`){X_(e,t,!1,`She struck her colours.`);continue}let r=G_(e,t.to);if(r&&Math.hypot(r.x-n.ship.x,r.z-n.ship.z)<190){X_(e,t,!0,`The ${n.name} is safe in ${K_(e,t.to)}:`);continue}}t.kind===`hunt`&&!e.vessels.some(e=>e.id===t.shipId)?X_(e,t,!1,`She got away.`):e.time>t.deadline&&X_(e,t,!1,`Out of time.`)}}function e1(e,t){if(t.to!==void 0){let n=G_(e,t.to);if(n)return{x:n.x,z:n.z,label:t.kind===`escort`?`Escort to`:`Deliver to`}}if(t.shipId!==void 0){let n=e.vessels.find(e=>e.id===t.shipId);if(n)return{x:n.ship.x,z:n.ship.z,label:t.kind===`escort`?`Escort`:`Quarry`}}return null}function t1(e,t){let n=Math.max(0,t.deadline-e.time);return`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,`0`)}`}var n1={sloop:3,brig:5,frigate:8},r1=e=>n1[e.spec.id]??3,i1=.25,a1={hull:.16,leak:.009,sails:.08,crew:3};function o1(){return{kegs:[],nextId:1,lastDrop:{}}}function s1(e,t,n,r=1.2){let i=J(e.ship.heading),a=t-e.ship.x,o=n-e.ship.z,s=a*i.x+o*i.z,c=-a*i.z+o*i.x,l=e.spec.length/2+r,u=e.spec.beam/2+r;return s*s/(l*l)+c*c/(u*u)<=1}function c1(e,t,n){if(t.kegs<=0)return`No powder kegs left: restock when you tie up.`;if(t.status===`sinking`)return`She is going down.`;let r=e.kegState.lastDrop[t.id];if(r!==void 0&&e.time-r<1.2)return null;let i=J(t.ship.heading),a=t.spec.length/2+2.5,o={id:e.kegState.nextId++,x:t.ship.x-i.x*a,z:t.ship.z-i.z*a,age:0,ownerId:t.id};return e.kegState.kegs.push(o),e.kegState.lastDrop[t.id]=e.time,t.kegs--,n.push({type:`keg`,kind:`drop`,x:o.x,z:o.z,id:o.id}),null}function l1(e,t,n,r){let i=[];for(let a of e.vessels){if(a.status===`sinking`)continue;let o=Math.hypot(a.ship.x-t,a.ship.z-n)-a.spec.beam/2,s=a===r?1:q(1-o/9,0,1);if(s<=0)continue;let c=a.spec.hullStrength;a.hull=Math.max(0,a.hull-a1.hull*s/c),a.leak+=a1.leak*s/c,a.sails=Math.max(0,a.sails-a1.sails*s/Math.sqrt(c)),a.crew=Math.max(0,a.crew-a1.crew*s),a.ship.speed*=1-.45*s,a.ship.yawRate+=(e.combatRng()<.5?-1:1)*.25*s,i.push(a)}return i}function u1(e,t,n){let r=e.kegState;if(!r.kegs.length)return;let i=J(e.wind.fromHeading+Math.PI),a=[];for(let o of r.kegs){o.age+=t,o.x+=i.x*i1*t,o.z+=i.z*i1*t;let r=null;if(o.age>=1.6){for(let t of e.vessels)if(t.status!==`sinking`&&s1(t,o.x,o.z)){r=t;break}}if(!r&&o.age<30){a.push(o);continue}let s=l1(e,o.x,o.z,r);n.push({type:`keg`,kind:`blast`,x:o.x,z:o.z,id:o.id,hitId:r?.id??null});for(let t of s){let n=e.ai[t.id];n&&(n.mined=!0)}if(r){let e=r.team===`player`;n.push({type:`message`,text:e?`A powder keg blows up under the ${r.name}!`:`The keg goes off under the ${r.name}'s bow!`,tone:e?`bad`:`good`})}}r.kegs=a}function d1(e,t,n){let r=Math.max(0,r1(t)-t.kegs);if(!r)return{kegs:0,cost:0};let i=n&&eg(e,`arsenal`),a=i?r:Math.min(r,Math.floor(t.gold/25));t.kegs+=a;let o=i?0:a*25;return t.gold-=o,{kegs:a,cost:o}}var f1=1/60;function p1(){return{rudder:0,sailStep:0,fire:null,cycleAmmo:!1,setAmmo:null,preset:null,crewAdjust:null,grapple:!1,dropKeg:!1,boardOrder:null,cancelBoarding:!1,dock:!1}}var m1=`Majestic`,h1=`Mad Dog Thatcher`;function g1(e,t){return String(e??``).replace(/[<>&"\u0000-\u001f]/g,``).replace(/\s+/g,` `).trim().slice(0,28).trim()||t}function _1(e,t,n){D1(e).name=g1(t,m1),e.captain=g1(n,h1)}var v1={fair:{text:`The weather clears.`,tone:`good`},cloudy:{text:`The sky clouds over.`,tone:`info`},rain:{text:`Rain squalls sweep in. Harder to see, and to be seen.`,tone:`info`},fog:{text:`Fog rolls in. Hunters will lose sight of you, but you won’t see far either.`,tone:`info`},storm:{text:`The glass is falling fast: a storm is upon us! Shorten sail, or lose canvas.`,tone:`bad`}},y1=[`Swift`,`Marigold`,`Vigilant`,`Lark`,`Resolute`,`Hawthorn`,`Kingfisher`,`Dauntless`,`Sparrowhawk`,`Constance`],b1={sloop:[`Revenue cutter`,`Privateer`,`Navy sloop`,`Pirate hunter`],brig:[`Navy brig`,`Privateer`,`Pirate hunter`],frigate:[`Navy frigate`]};function x1(e,t){let n=e>=40?.08+(e-40)/250:0,r=.18+e/220;return t<n?`frigate`:t<n+r?`brig`:`sloop`}function S1(e){if(e<10)return null;let t=Math.min(1,(e-10)/90);return{max:e>=85?3:e>=60?2:1,interval:300-240*t}}var C1=60;function w1(e,t={}){let n=e_(e),r=s_(n,0),i=(n.spec.baseFromDeg+180)%360,a=Kd(fh.waves.map(e=>({...e,directionDeg:i+e.directionDeg})),fh.amplitudeScale),o=Kf(e),s=(e,t)=>Vf(o,e,t),c=qf(o),l=[id(r.fromHeading+100*K),id(r.fromHeading-100*K)],u=Math.abs(rd(l[0]-c.heading))<Math.abs(rd(l[1]-c.heading))?l[0]:l[1],d=[];for(let e of o.islands){if(!e.dock)continue;let t=J(e.dock.heading);for(let n of[-1,1])d.push({x:e.dock.x+t.x*30-t.z*n*22,z:e.dock.z+t.z*30+t.x*n*22})}let f=o.islands.filter(e=>e.kind===`port`),p=bd(e,f.length),m=f.map((e,t)=>({islandId:e.id,name:e.name,market:p[t]})),h=xf(1,m1,`player`,ep.sloop,c.x,c.z,u);h.gold=300,h.kegs=r1(h);let g=Im(o.bounds);Lm(g,c.x,c.z,330);let _=o.islands.find(e=>e.kind===`base`),v=o.islands.filter(e=>e.kind===`port`).sort((e,t)=>Math.hypot(e.x-_.x,e.z-_.z)-Math.hypot(t.x-_.x,t.z-_.z))[0];v&&Lm(g,v.x,v.z,v.radius+140);let y={seed:e,time:0,windField:n,wind:r,waves:a,phases:qd(a,0),vessels:[h],playerId:h.id,projectiles:[],events:[],ai:{},boarding:null,combatRng:fd(e,`combat`),fleetRng:fd(e,`fleet`),spawnRng:fd(e,`spawn`),nextId:2,spawnTimer:C1,enemiesEnabled:t.enemies??!0,gameOver:null,tally:{sunk:0,captured:0,raided:0,treasure:0},buoys:d,arch:o,heightAt:s,ports:m,store:hd(),fog:g,discovered:o.islands.filter(e=>e.kind===`base`||e===v).map(e=>e.id),docked:null,fogTimer:0,knownPrices:{},waypoints:[],notoriety:0,caches:Xg(o,e),maps:[],dig:null,trafficEnabled:t.merchants??t.enemies??!0,merchantTimer:40,merchantRng:fd(e,`merchants`),treasureRng:fd(e,`treasure-finds`),mapSales:{},weather:Ph(e),wildlife:f_(e),base:$h(e),kegState:o1(),dragons:b_(),rep:Od(),piratesEnabled:t.pirates??t.enemies??!0,pirateMinds:{},pirateTimer:150,pirateRng:fd(e,`pirates`),raidNewsAt:0,lairMarket:T1(),patrolsEnabled:t.patrols??t.enemies??!0,patrolMinds:{},patrolTimer:120,patrolRng:fd(e,`patrols`),missions:[],missionBoard:{},nextMissionId:1,letters:[],raidState:{on:!1,sacked:!1,nextCheck:240,battery:0},contracts:[],aid:{},captain:h1,visibility:1,baseSteepness:a.map(e=>e.steepness),night:!1,sailWarnAt:0};if(H1(y,0),y.trafficEnabled)for(let e=0;e<8;e++)e<y.ports.length?Rp(y,y.merchantRng,!1,{from:e,setup:!0}):Rp(y,y.merchantRng,!1,{setup:!0,underWay:!0});if(y.piratesEnabled)for(let e=0;e<2;e++)Sm(y,y.pirateRng,{setup:!0,underWay:!0});if(y.patrolsEnabled)for(let e=0;e<2;e++)j_(y,y.patrolRng,{setup:!0,underWay:!0});return y}function T1(){let e=xd();for(let t of Object.keys(e))e[t].normal=e[t].stock=35;return e}function E1(e,t){return t===null?void 0:e.vessels.find(e=>e.id===t)}function D1(e){return e.vessels.find(t=>t.id===e.playerId)}function O1(e,t,n,r){let i=D1(e),a=e.spawnRng,o=t??Y(a,260,340),s=n??a()*Math.PI*2;for(let n=0;n<16&&t===void 0;n++){let t=i.ship.x+Math.sin(s)*o,n=i.ship.z-Math.cos(s)*o;if(Zf(e.heightAt,t,n)&&!Um(e,t,n,250))break;s=a()*Math.PI*2,o=Y(a,260,380)}let c=i.ship.x+Math.sin(s)*o,l=i.ship.z-Math.cos(s)*o,u=id(s+Math.PI+Y(a,-.4,.4)),d=a(),f=a(),p=r??x1(e.notoriety,a()),m=b1[p],h=`${m[Math.floor(d*m.length)]} ${y1[Math.floor(f*y1.length)]}`,g=xf(e.nextId++,h,`enemy`,ep[p],c,l,u);return g.faction=`navy`,g.gold=Math.round(Y(a,150,600)*(p===`frigate`?2.2:p===`brig`?1.5:1)),g.ship.sailTarget=g.spec.sailLevels.length-1,g.ship.sail=g.spec.sailLevels[g.ship.sailTarget],g.ship.speed=4,e.vessels.push(g),e.ai[g.id]=sm(),e.ai[g.id].lastSeen={x:i.ship.x,z:i.ship.z},e.ai[g.id].lostFor=.001,e.events.push({type:`message`,text:`Sail ho! The ${h} is hunting you.`,tone:`bad`}),g}function k1(e,t,n,r){if(n.preset&&(t.crewWeights={...Vd[n.preset].weights},t.preset=n.preset),n.crewAdjust&&(t.crewWeights=Wd(t.crewWeights,n.crewAdjust.role,n.crewAdjust.delta),t.preset=`custom`),n.cycleAmmo&&(t.ammo=bf[(bf.indexOf(t.ammo)+1)%bf.length]),n.setAmmo&&(t.ammo=n.setAmmo),n.fire&&rm(r,t,n.fire),n.dropKeg){let n=c1(e,t,e.events);n&&e.events.push({type:`message`,text:n,tone:`info`})}if(n.dock&&!e.boarding){let n=Qg(e,t);if(n.ok)e.dig={cacheId:n.cache.id,t:0},e.events.push({type:`message`,text:`A boat pulls for the shore with picks and shovels…`,tone:`info`});else if(n.cache&&!e.dig)e.events.push({type:`message`,text:n.reason+`.`,tone:`info`});else if(!e.dig){let n=qm(e,t);if(n.ok){Jm(e,t,n.island),e.events.push({type:`message`,text:`Tied up at ${n.island.name}.`,tone:`good`});let r=n.island.kind===`base`?ig(e):0;r&&e.events.push({type:`message`,text:`${r} hand${r>1?`s`:``} from the tavern sign on.`,tone:`good`}),V1(e,t,n.island.kind===`base`),Z_(e,t,n.island.id)}else n.bribe!==void 0&&n.island&&t.gold>=n.bribe?(t.gold-=n.bribe,n.bribeTo&&n.bribeTo!==`harbourmaster`?(e.rep[n.bribeTo]=Math.min(-18,e.rep[n.bribeTo]+12),e.events.push({type:`message`,text:`${n.bribe} gold to the ${Dd[n.bribeTo].short} agent smooths things over, for now.`,tone:`info`})):(e.notoriety=Math.max(0,e.notoriety-30),e.events.push({type:`message`,text:`${n.bribe} gold changes hands. The harbourmaster looks the other way.`,tone:`info`})),Jm(e,t,n.island),V1(e,t,!1),Z_(e,t,n.island.id)):e.events.push({type:`message`,text:n.reason+(n.bribe===void 0?`.`:` (a bribe of ${n.bribe} gold would help).`),tone:`info`})}}let i=e.boarding;if(n.grapple&&!i){let n=A1(e,t);if(!n)e.events.push({type:`message`,text:`No ship close enough to grapple.`,tone:`info`});else{let r=vh(t,n);r.ok?(e.boarding=yh(t,n),e.events.push({type:`message`,text:`Grapnels away! Alongside the ${n.name}. Raid or capture?`,tone:`info`})):e.events.push({type:`message`,text:r.reason+`.`,tone:`info`})}}if(i&&i.attackerId===t.id&&i.phase===`choose`){let r=E1(e,i.defenderId);n.cancelBoarding&&r?(xh(t,r),e.boarding=null,e.events.push({type:`message`,text:`Grapnels cut. We stand off.`,tone:`info`})):n.boardOrder&&(bh(i,n.boardOrder,t),e.events.push({type:`message`,text:n.boardOrder===`raid`?`Boarders away — RAID!`:`Boarders away — take the ship!`,tone:`info`}))}}function A1(e,t){let n=null,r=1/0;for(let i of e.vessels){if(i.team===t.team||i.status!==`active`&&i.status!==`struck`)continue;let e=Math.hypot(i.ship.x-t.ship.x,i.ship.z-t.ship.z);e<r&&(r=e,n=i)}return n&&r<60?n:null}var j1={heave:0,pitch:0,roll:0};function M1(e,t,n=f1){if(e.docked!==null){e.time+=n,H1(e,n),qd(e.waves,e.time,e.phases);for(let t of e.vessels)nf(e.waves,e.phases,t.ship.x,t.ship.z,t.ship.heading,t.spec.length,t.spec.beam,j1),rf(t.float,j1,t.spec.floatStiffness,t.spec.floatDamping,n);return}e.time+=n,H1(e,n),qd(e.waves,e.time,e.phases);let r={vessels:e.vessels,projectiles:e.projectiles,events:e.events,rng:e.combatRng,waves:e.waves,phases:e.phases,heightAt:e.heightAt},i=D1(e),a=e.gameOver?p1():t;k1(e,i,a,r);let o=0,s=new Set;for(let t of e.vessels){let c={rudder:0,sailStep:0},l=t.team===`player`&&t.id!==e.playerId&&t.status===`prize`;if(t.smuggler&&t.status===`active`&&t.grappledWith===null){let r=Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z)>bg,a=gg(e,t,n,r);if(a.message&&e.events.push({type:`message`,text:a.message,tone:/cut/.test(a.message)?`good`:`info`}),a.gone){s.add(t.id);continue}if(r||!a.dec)continue;ff(t.ship,t.spec,a.dec.controls,e.wind,n,Df(t)),nf(e.waves,e.phases,t.ship.x,t.ship.z,t.ship.heading,t.spec.length,t.spec.beam,j1),rf(t.float,j1,t.spec.floatStiffness,t.spec.floatDamping,n),mf(t.wake,t.ship.x,t.ship.z,t.ship.heading,t.ship.speed,t.spec.maxSpeed,t.spec.length*.45,n),Yf(t,e.heightAt,n),kf(t,n),t.status===`sinking`?G1(e,t):zp(t)&&(t.status=`struck`,e.events.push({type:`message`,text:`The ${t.name} strikes her colours!`,tone:`good`}));continue}let u=t.escortOf!==null&&t.team===`neutral`&&t.status===`active`;if(u&&t.grappledWith===null&&Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z)>1400){_p(e,t)&&s.add(t.id);continue}let d=t.patrol&&t.status===`active`;if(d&&t.grappledWith===null&&Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z)>1400){L_(e,t,n,e.patrolRng);continue}let f=t.team===`pirate`&&t.status===`active`;if(f&&t.grappledWith===null&&Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z)>1400){Fm(e,t,n,e.pirateRng),Pm(e,t)&&s.add(t.id);continue}let p=t.team===`neutral`&&t.status===`active`&&!t.smuggler&&t.escortOf===null;if(p&&t.grappledWith===null&&Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z)>1400){Gp(e,t,n,e.merchantRng);continue}if(l&&t.grappledWith===null&&Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z)>1400){let r=Bg(e,t,n,e.fleetRng);r&&e.events.push({type:`message`,text:r,tone:/chased/.test(r)?`bad`:`info`}),o++,kf(t,n),t.status===`sinking`&&G1(e,t);continue}if(p){let r=Up(e,t,e.merchantRng,n);c=r.controls,t.preset!==r.preset&&(t.preset=r.preset,t.crewWeights={...Vd[r.preset].weights})}else if(t.id===e.playerId)c={rudder:a.rudder,sailStep:a.sailStep};else if(t.status===`active`&&t.team===`enemy`||l||u||f){let a=e.ai[t.id]??=sm(),p;if(l?p=Ig(e,t,o++,a,n):u?(p=gp(e,t,a,n),p.controls.rudder=Xf(t,e.heightAt,p.controls.rudder)):d?(p=I_(e,t,n,e.patrolRng),p.controls.rudder=Xf(t,e.heightAt,p.controls.rudder)):f?(p=Dm(e,t,n,e.pirateRng),p.controls.rudder=Xf(t,e.heightAt,p.controls.rudder),Pm(e,t)&&s.add(t.id)):(p=z1(e,t,a,i,n),p.controls.rudder=Xf(t,e.heightAt,p.controls.rudder)),c=p.controls,t.preset!==p.preset&&(t.preset=p.preset,t.crewWeights={...Vd[p.preset].weights}),t.ammo=p.ammo,p.fire&&t.grappledWith===null&&rm(r,t,p.fire),l&&t.order?.kind===`trade`){let n=e.arch.islands.find(e=>e.id===t.order.to)?.dock;if(n&&Math.hypot(n.x-t.ship.x,n.z-t.ship.z)<60){let n=Rg(e,t);n&&e.events.push({type:`message`,text:n,tone:`info`})}}if(l&&t.order?.kind===`repair`){let n=zg(e,t);n&&e.events.push({type:`message`,text:n,tone:/can't pay/.test(n)?`bad`:`good`})}}else t.status===`struck`&&(c={rudder:0,sailStep:t.ship.sailTarget>0?-1:0});if(t.id!==e.playerId&&t.status!==`sinking`&&!(t.team===`enemy`&&e.ai[t.id]?.gaveUp)&&(c.rudder=T_(e.arch.bounds,t.ship.x,t.ship.z,t.ship.heading,c.rudder)),t.id!==e.playerId&&e.weather.mix.storm>.45&&t.ship.sailTarget>=t.spec.sailLevels.length-1&&c.sailStep>=0&&(c.sailStep=-1),ff(t.ship,t.spec,c,e.wind,n,Df(t)),t.grappledWith!==null&&(t.ship.speed=ad(t.ship.speed,0,.8,n)),t.status!==`sinking`){let r=Yf(t,e.heightAt,n);if(r>.6&&t.id===e.playerId){let t=r>2.5;e.events.push({type:`message`,text:t?`Aground! The hull scrapes on the rocks.`:`Touching bottom: bear away into deeper water.`,tone:t?`bad`:`info`})}}nf(e.waves,e.phases,t.ship.x,t.ship.z,t.ship.heading,t.spec.length,t.spec.beam,j1),rf(t.float,j1,t.spec.floatStiffness,t.spec.floatDamping,n),mf(t.wake,t.ship.x,t.ship.z,t.ship.heading,t.ship.speed,t.spec.maxSpeed,t.spec.length*.45,n),om(t,n);let m=t.status===`sinking`;t.status!==`sinking`&&Xh(e.weather.mix,t,n)&&t.id===e.playerId&&e.time>=e.sailWarnAt&&(e.sailWarnAt=e.time+10,e.events.push({type:`message`,text:`The gale is tearing your canvas! Shorten sail (S).`,tone:`bad`})),kf(t,n),!m&&t.status===`sinking`&&G1(e,t),t.team===`neutral`&&t.status===`active`&&(t.escortOf===null?zp(t):mm(t))&&(t.status=`struck`,e.events.push({type:`message`,text:`The ${t.name} strikes her colours! Board her to plunder the hold.`,tone:`good`})),(t.team===`enemy`||t.team===`pirate`)&&t.status===`active`&&mm(t)&&(t.status=`struck`,e.events.push({type:`message`,text:`The ${t.name} strikes her colours! Board her to claim the prize.`,tone:`good`}))}s.size&&(e.vessels=e.vessels.filter(e=>!s.has(e.id))),I1(e),cg(e,n,e.events),u1(e,n,e.events);let c=e.events.length;am(r,n),N1(e,e.events.slice(c)),q1(e,n);for(let t of e.ports)Td(t.market,n);W1(e,i,n),h_(e.wildlife,{heightAt:e.heightAt,player:{x:i.ship.x,z:i.ship.z,heading:i.ship.heading,speed:i.ship.speed,length:i.spec.length},ships:e.vessels.map(e=>e.ship),inHarbour:Um(e,i.ship.x,i.ship.z,150)},e.time,n,e.events);let l=$g(e,i,n,e.treasureRng);if(l&&e.events.push({type:`message`,text:l,tone:/Treasure/.test(l)?`good`:`bad`}),Dh(e.waypoints,i.ship.x,i.ship.z)){let t=e.waypoints.length;e.events.push({type:`message`,text:t?`Waypoint reached. ${t} more to go.`:`Final waypoint reached.`,tone:`info`})}{let t=S_(e.dragons,e.arch.bounds,i.ship,n,i.status!==`sinking`&&!e.gameOver);for(let n of t.messages)e.events.push({type:`message`,text:n.text,tone:n.tone});e.events.push(...t.events),t.sink&&(e.gameOver={reason:`Dragged under by a monster of the deep, beyond the edge of the chart.`,time:e.time},i.status=`sinking`,i.sinkTime=0,i.grappledWith=null,G1(e,i))}let u=e.arch.bounds+800;i.ship.x=q(i.ship.x,-u,u),i.ship.z=q(i.ship.z,-u,u),!e.gameOver&&i.crew<.5&&(i.crew=0,e.gameOver={reason:`Your whole crew has been lost.`,time:e.time}),e.vessels=e.vessels.filter(t=>{if(t.id===e.playerId)return!0;if(t.status===`sinking`&&t.sinkTime>10)return!1;if(t.team===`enemy`&&t.status===`active`&&e.ai[t.id]?.gaveUp){let n=Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z),r=Math.max(Math.abs(t.ship.x),Math.abs(t.ship.z))>e.arch.bounds+150;if(n>Math.max(500,900*e.visibility*1.3)||r&&n>300)return!1}return!(t.escortOf!==null&&t.team===`neutral`&&t.status===`active`&&e.ai[t.id]?.gaveUp&&Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z)>900||t.team!==`player`&&t.status===`struck`&&t.grappledWith===null&&Math.hypot(t.ship.x-i.ship.x,t.ship.z-i.ship.z)>700)}),r.vessels=e.vessels;let d=S1(e.notoriety);if(e.enemiesEnabled&&!e.gameOver&&d){let t=e.vessels.filter(e=>R_(e)&&e.status===`active`).length;if(t<d.max&&!Um(e,i.ship.x,i.ship.z)&&(e.spawnTimer-=n*(.55+.45*Uh(e.time)),e.spawnTimer<=0)){let n=O1(e);for(let r=t+1;r<d.max;r++)O1(e,Math.hypot(n.ship.x-i.ship.x,n.ship.z-i.ship.z)+60*r,cd(n.ship.x-i.ship.x,n.ship.z-i.ship.z)+.25*r);e.spawnTimer=d.interval}}else d||(e.spawnTimer=Math.max(e.spawnTimer,C1));e.trafficEnabled&&e.vessels.filter(e=>e.team===`neutral`&&e.status!==`sinking`&&!e.smuggler&&e.escortOf===null).length<8&&(e.merchantTimer-=n,e.merchantTimer<=0&&(e.merchantTimer=Rp(e,e.merchantRng)?40:10)),e.piratesEnabled&&vm(e)&&e.vessels.filter(e=>e.team===`pirate`&&e.status!==`sinking`).length<2&&(e.pirateTimer-=n,e.pirateTimer<=0&&(e.pirateTimer=Sm(e,e.pirateRng)?150:20)),e.patrolsEnabled&&e.vessels.filter(e=>e.patrol&&e.status!==`sinking`).length<2&&(e.patrolTimer-=n,e.patrolTimer<=0&&(e.patrolTimer=j_(e,e.patrolRng)?120:20)),Md(e,n),$_(e),l0(e,n),p0(e,n),Mm(e,n),pg(e,n),_g(e,n),e.notoriety=Math.max(0,e.notoriety-n/30)}function N1(e,t){for(let n of t){if(n.type!==`hit`)continue;let t=E1(e,n.targetId),r=E1(e,n.ownerId);t&&r&&(t.lastHitBy=r.id,t.team===`pirate`&&xm(e,t,r),r.team===`player`&&(t.team===`pirate`&&f0(e,t),P1(e,t,r)))}}function P1(e,t,n){if(t.team===`player`)return;let r=!t.insulted,i=!!B_(e,t.faction);if(r&&(t.insulted=!0,U_(e,t.faction),Pd(e,t.faction,`attack`,i),i||t.team!==`neutral`&&t.team!==`enemy`||F_(e,t.ship.x,t.ship.z)),t.team===`pirate`&&xm(e,t,n),t.patrol&&t.status===`active`&&P_(e,t,`has been fired on`),t.team===`enemy`){let r=e.ai[t.id];r?.gaveUp&&t.status===`active`&&(r.gaveUp=!1,r.lastSeen={x:n.ship.x,z:n.ship.z},r.lostFor=0,e.events.push({type:`message`,text:`The ${t.name} turns back to fight!`,tone:`bad`}))}else t.team===`neutral`&&(r&&!i&&(e.notoriety=Math.min(100,e.notoriety+F1.attack)),t.alarmed=!0)}var F1={attack:6,raid:8,capture:12,sink:15};function I1(e){let t=e.vessels.filter(e=>!(e.status===`sinking`&&e.sinkTime>3)),n=e=>{let t=J(e.ship.heading),n=e.spec.length*.33;return[-1,0,1].map(r=>({x:e.ship.x+t.x*n*r,z:e.ship.z+t.z*n*r}))};for(let r=0;r<t.length;r++)for(let i=r+1;i<t.length;i++){let a=t[r],o=t[i];if(a.grappledWith===o.id||Math.hypot(a.ship.x-o.ship.x,a.ship.z-o.ship.z)>(a.spec.length+o.spec.length)*.6)continue;let s=(a.spec.beam+o.spec.beam)*.5+1.5,c=0,l=0;for(let e of n(a))for(let t of n(o)){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r);i<s&&i>1e-6&&(c+=n/i*(s-i),l+=r/i*(s-i))}if(!c&&!l&&Math.hypot(a.ship.x-o.ship.x,a.ship.z-o.ship.z)<.001){let e=J(a.ship.heading);c=-e.z*s,l=e.x*s}if(!c&&!l)continue;let u=.25,d=a.id===e.playerId?.25:o.id===e.playerId?.75:.5;a.ship.x+=c*u*d,a.ship.z+=l*u*d,o.ship.x-=c*u*(1-d),o.ship.z-=l*u*(1-d)}}function L1(e,t,n,r){if(e.gameOver)return null;let i=null,a=Math.min(700,r);for(let n of e.vessels){if(n.team!==`player`||n.status!==`active`&&n.status!==`prize`||Um(e,n.ship.x,n.ship.z,300))continue;let r=Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z);r<a&&(a=r,i=n)}if(i)return i;let o=Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z);return n.status!==`sinking`&&o<r&&!Um(e,n.ship.x,n.ship.z,300)?n:null}function R1(e,t,n){let r=null,i=n;for(let n of e.vessels){if(n.team!==`pirate`||n.status!==`active`)continue;let e=Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z);e<i&&(i=e,r=n)}return r}function z1(e,t,n,r,i){let a=900*e.visibility,o=n.gaveUp?null:L1(e,t,r,n.lastSeen&&n.lostFor===0?a*1.15:a);if(o){n.lastSeen={x:o.ship.x,z:o.ship.z},n.lostFor=0;let r=o,a=Math.hypot(o.ship.x-t.ship.x,o.ship.z-t.ship.z);if(n.mined&&a>150){let e=J(o.ship.heading),n=(t.ship.x-o.ship.x)*-e.z+(t.ship.z-o.ship.z)*e.x>=0?1:-1;r={...o,ship:{...o.ship,x:o.ship.x-e.z*n*55,z:o.ship.z+e.x*n*55}}}let s=hm(t,n,r,e.wind,i);return B1(e,t,s),s}if(!n.gaveUp){let r=R1(e,t,450*e.visibility);if(r)return hm(t,n,r,e.wind,i)}let s=hm(t,n,null,e.wind,i);if(n.gaveUp){let n=cd(t.ship.x-r.ship.x,t.ship.z-r.ship.z);return s.controls.rudder=dm(t.ship.heading,um(n,e.wind)),s.controls.sailStep=fm(t,t.spec.sailLevels.length-1),s.preset=`balanced`,s}if(!n.lastSeen)return s;let c=n.lostFor===0;if(n.lostFor+=i,c&&r.status!==`sinking`&&!Um(e,r.ship.x,r.ship.z,300)){let n=e.weather.mix.fog>.5?`in the fog`:Uh(e.time)<.4?`in the dark`:e.weather.mix.rain>.5?`in the rain`:`astern`;e.events.push({type:`message`,text:`You've lost the ${t.name} ${n}. She'll search for you a while.`,tone:`good`})}let l=Math.hypot(n.lastSeen.x-t.ship.x,n.lastSeen.z-t.ship.z);return n.lostFor>90?(n.gaveUp=!0,e.events.push({type:`message`,text:`The ${t.name} has given up the search.`,tone:`good`})):l>40?(s.controls.rudder=dm(t.ship.heading,um(cd(n.lastSeen.x-t.ship.x,n.lastSeen.z-t.ship.z),e.wind)),s.controls.sailStep=fm(t,t.spec.sailLevels.length-1)):(s.controls.rudder=.5,s.controls.sailStep=fm(t,2)),s}function B1(e,t,n){let r=J(t.ship.heading),i=25+55*e.visibility;for(let a of e.kegState.kegs){if(a.ownerId===t.id)continue;let e=a.x-t.ship.x,o=a.z-t.ship.z,s=e*r.x+o*r.z-t.spec.length/2,c=-e*r.z+o*r.x;if(!(s<18||s>i||Math.abs(c)>t.spec.beam/2+6)){n.controls.rudder=c>=0?-1:1;return}}}function V1(e,t,n){let r=d1(e,t,n);r.kegs&&e.events.push({type:`message`,text:`${r.kegs} powder keg${r.kegs>1?`s`:``} taken aboard${r.cost?` (${r.cost} gold)`:``}.`,tone:`info`})}function H1(e,t){let n=Rh(e.weather,e.time),r=e.weather.mix;s_(e.windField,e.time,e.wind);let i=r_(e.windField,e.time,t);i&&e.events.push({type:`message`,text:`The wind is ${i.veering?`veering`:`backing`} round. It'll blow from the ${a_(i.toHeading)}.`,tone:`info`}),e.wind.speed*=Wh(r,e.time);let a=Gh(r);for(let t=0;t<e.waves.length;t++){let n=e.waves[t],r=n.k<=Math.PI*2/25;n.steepness=e.baseSteepness[t]*(r?a.swell:a.chop),n.a=n.steepness/n.k}e.visibility=Kh(r,e.time);let o=Uh(e.time)<.3;e.time>.5&&(n&&e.events.push({type:`message`,...v1[n]}),o&&!e.night&&e.events.push({type:`message`,text:`Night falls. Lanterns are lit; lookouts see less, and so do the hunters.`,tone:`info`}),!o&&e.night&&e.events.push({type:`message`,text:`Dawn breaks.`,tone:`info`})),e.night=o}function U1(e,t){return Yh(e.weather.mix,t.ship.sail)}function W1(e,t,n){if(e.fogTimer-=n,e.fogTimer>0)return;e.fogTimer=.25;let r=330*(.4+.6*e.visibility),i=e.vessels.filter(e=>e.team===`player`&&e.status!==`sinking`&&(e.id===t.id||e.status===`prize`));for(let t of i)Lm(e.fog,t.ship.x,t.ship.z,r);for(let n of e.arch.islands){if(e.discovered.includes(n.id))continue;let a=i.find(e=>Math.hypot(n.x-e.ship.x,n.z-e.ship.z)<r+n.radius*.6);if(!a)continue;e.discovered.push(n.id);let o=n.kind===`port`,s=o?`${n.name}: a port town`:n.kind===`lair`?`${n.name}: the Red Hand's lair`:`${n.name}`,c=a.id===t.id?o||n.kind===`lair`?`Land ho! ${s}.`:`Land ho! ${n.name} sighted.`:`The ${a.name} sights ${s}.`;e.events.push({type:`message`,text:c,tone:o?`good`:`info`})}}function G1(e,t){if(t.id===e.playerId)e.events.push({type:`message`,text:`The ${t.name} is going down!`,tone:`bad`}),e.gameOver||={reason:`Your ship has sunk.`,time:e.time};else{let n=t.lastHitBy===null?null:E1(e,t.lastHitBy);if((t.lastHitBy===null||n?.team===`player`)&&t.team!==`player`){(t.team===`enemy`||t.team===`pirate`)&&e.tally.sunk++;let n=!!B_(e,t.faction);t.team===`neutral`&&!n&&(e.notoriety=Math.min(100,e.notoriety+F1.sink)),Pd(e,t.faction,`sink`,n),t.team===`pirate`&&K1(e,t),Q_(e,t,`sink`)}let r=t.team===`enemy`||t.team===`pirate`;e.events.push({type:`message`,text:`The ${t.name} is sinking!`,tone:r?`good`:t.team===`player`?`bad`:`info`})}if(e.boarding&&(e.boarding.attackerId===t.id||e.boarding.defenderId===t.id)){let n=E1(e,e.boarding.attackerId===t.id?e.boarding.defenderId:e.boarding.attackerId);n&&(n.grappledWith=null),e.boarding=null}}function K1(e,t){let n=Fd(e,t);n&&(D1(e).gold+=n,e.events.push({type:`message`,text:`The Navy pays a bounty of ${n} gold for the ${t.name}.`,tone:`good`}))}function q1(e,t){let n=e.boarding;if(!n)return;let r=E1(e,n.attackerId),i=E1(e,n.defenderId);if(!r||!i){r&&(r.grappledWith=null),i&&(i.grappledWith=null),e.boarding=null;return}let a=(r.ship.x+i.ship.x)/2,o=(r.ship.z+i.ship.z)/2,s=Math.min(1,t*.6),c=(r.spec.beam+i.spec.beam)/2+1.5,l=i.ship.x-r.ship.x,u=i.ship.z-r.ship.z,d=Math.hypot(l,u)||1,f=Math.max(c,d-d*s);if(r.ship.x=a-l/d*f*.5,r.ship.z=o-u/d*f*.5,i.ship.x=a+l/d*f*.5,i.ship.z=o+u/d*f*.5,n.phase!==`fight`)return;let p=Ch(n,r,i,t,ag(e,r),ag(e,i));if(p!==`ongoing`){if(xh(r,i),e.boarding=null,p===`won`){n.order===`capture`?e.tally.captured++:e.tally.raided++;let t=r.id===e.playerId&&Sg(e).filter(e=>e!==i).length>=4,a=i.team===`neutral`,o=i.team===`pirate`,s=i.faction,c={...i},l=!!B_(e,s);if(wh(n,r,i,e.events,t),r.team===`player`&&(Pd(e,s,n.order===`capture`?`capture`:`raid`,l),o&&n.order===`capture`&&K1(e,i),Q_(e,c,n.order===`capture`?`capture`:`raid`)),i.team===`player`&&i.status===`prize`&&(Cg(i),i.faction=null),a&&r.team===`player`&&!l&&(e.notoriety=Math.min(100,e.notoriety+(n.order===`capture`?F1.capture:F1.raid))),i.carriesMap&&r.id===e.playerId){i.carriesMap=!1;let t=Zg(e,e.treasureRng);if(t){let n=e.arch.islands.find(n=>n.id===e.caches.find(e=>e.id===t.cacheId).islandId);e.events.push({type:`message`,text:`In the captain's chest: a treasure map! It shows ${n.name}. (Tab to see it.)`,tone:`good`})}}}else e.events.push({type:`message`,text:`Boarders repelled! ${Cf(r)} hands left aboard.`,tone:`bad`})}}function J1(e){let t=D1(e),n=null,r=1/0;for(let i of e.vessels){if(i.team===`player`||i.status!==`active`)continue;let e=i.ship.x-t.ship.x,a=i.ship.z-t.ship.z,o=Math.hypot(e,a);if(o>350)continue;let s=o*(1.3-.3*((e*Math.sin(t.ship.heading)-a*Math.cos(t.ship.heading))/(o||1)));s<r&&(r=s,n=i)}return n}function Y1(e){return e.team===`neutral`&&e.escortOf===null&&!e.smuggler}function X1(e,t){return Km(e,t)||t.team===`pirate`&&bm(e,t)}function Z1(e){return e.faction?`${Dd[e.faction].short}`:e.smuggler?`smuggler`:`free trader`}function Q1(e,t){let n=D1(e);if(X1(e,t))return{ship:t,greeting:`The ${t.name} answers your hail with her guns run out.`,options:[{id:`leave`,label:`Leave it`}]};let r=t.faction?kd(e.rep[t.faction]):`Neutral`,i=r===`Friendly`||r===`Honoured`,a=r===`Hostile`||r===`Hated`||r===`Wary`,o=`The ${t.name} (${Z1(t)}) answers your hail${i?` warmly`:a?`, guardedly`:``}.`,s=[{id:`bound`,label:`Where are you bound?`}];if(s.push({id:`surrender`,label:`Strike your colours!`}),Y1(t)){let n=o0(e,t),r=s0(e,t);s.push({id:`escort`,label:`Offer to see her safely to port (${n} gold)`,disabled:r??void 0})}return t.team===`pirate`&&s.push({id:`tribute`,label:`Pay the Red Hand tribute (200 gold)`,disabled:n.gold<200?`Not enough gold`:void 0}),s.push({id:`leave`,label:`Fair winds (leave her be)`}),{ship:t,greeting:o,options:s}}function $1(e,t){return t===void 0?`somewhere`:e.arch.islands.find(e=>e.id===t)?.name??`somewhere`}function e0(e){let t=[...md].sort((t,n)=>e.cargo[n]-e.cargo[t])[0];return e.cargo[t]>0?pd[t].name.toLowerCase():`ballast`}function t0(e,t){let n=t.faction?kd(e.rep[t.faction]):`Neutral`,r=t.order&&`to`in t.order?t.order.to:void 0;if(t.team===`pirate`){let n=e.pirateMinds[t.id];return n?.mode===`home`?`"Home to Bloodwater Cay, with our holds full. Don't get in our way."`:n?.mode===`raid`?`"Never you mind, friend."`:`"Looking for fat merchantmen, same as you. Keep off our prizes."`}if(t.patrol){let r=e.patrolMinds[t.id];return n===`Hostile`||n===`Hated`?`"On the King's business. Mind yourself."`:`"On patrol, bound for ${$1(e,r?.to)}. Fair winds, captain."`}return t.team===`enemy`?`"We're hunting pirates. Have you seen any?"`:t.smuggler?`"Here and there. You know how it is."`:t.escortOf===null?n===`Hostile`||n===`Hated`?`"None of your business, pirate!"`:n===`Wary`?`"Bound for ${$1(e,r)}. Now stand off, if you please."`:`"Bound for ${$1(e,r)} with ${e0(t)}, captain."`:`"We go where our charge goes."`}function n0(e){return e.spec.gunZ.length*2*Math.sqrt(Math.max(1,e.crew))*(.4+.6*e.hull)*(1-.5*e.water)}function r0(e,t){return e.spec.maxSpeed*(.4+.6*e.sails)*(1-.6*e.water)>t.spec.maxSpeed*(.4+.6*t.sails)*(1-.6*t.water)*1.05&&Math.hypot(e.ship.x-t.ship.x,e.ship.z-t.ship.z)>120}function i0(e,t){let n=D1(e),r=(e,n)=>Math.hypot(e.ship.x-t.ship.x,e.ship.z-t.ship.z)<n,i=Y1(t)?n0(t)*.35:n0(t);for(let n of e.vessels)n!==t&&n.status===`active`&&r(n,600)&&(n.escortOf===t.id||t.team!==`neutral`&&n.team===t.team)&&(i+=n0(n));let a=n0(n);for(let t of e.vessels)t!==n&&t.team===`player`&&t.status===`prize`&&r(t,500)&&(a+=n0(t)*.8);let o=e.notoriety/100,s=r0(t,n)?.6:0;return i/Math.max(1,a)-.35*o+s}function a0(e,t){let n=D1(e),r=Y1(t)?1:.6,i=i0(e,t)<r;if(P1(e,t,n),i)return t.status=`struck`,t.alarmed=!0,e.events.push({type:`message`,text:`The ${t.name} strikes her colours without a fight!`,tone:`good`}),`"Don't shoot! We strike!"`;for(let n of e.vessels)n.escortOf===t.id&&(n.alarmed=!0);return r0(t,n)?`"Catch us first!" She crowds on sail.`:Y1(t)?`"Come and take her, then!"`:`"Strike to you? We'll see you hanged first!"`}function o0(e,t){let n=md.reduce((e,n)=>e+t.cargo[n]*pd[n].base,0),r=e.vessels.filter(e=>e.team===`pirate`&&e.status===`active`).length;return Math.round((60+n*.04+r*30)/10)*10}function s0(e,t){return Y1(t)?t.alarmed?`She trusts no pirate now`:e.vessels.some(e=>e.escortOf===t.id&&e.status===`active`)?`She has an escort already`:e.contracts.some(e=>e.shipId===t.id)||e.missions.some(e=>e.shipId===t.id)?`You are already seeing her home`:e.notoriety>=60?`Not with your reputation`:t.faction&&e.rep[t.faction]<-5?`The ${Dd[t.faction].short} would sooner trust the sharks`:!t.order||!(`to`in t.order)?`She is going nowhere in particular`:null:`Only merchantmen hire escorts`}function c0(e,t){let n=s0(e,t);if(n)return`"No thank you." (${n}.)`;let r=t.order.to,i=o0(e,t);return e.contracts.push({shipId:t.id,to:r,fee:i,faction:t.faction,away:0}),`"Agreed: ${i} gold when we make ${$1(e,r)}. Stay close, captain."`}function l0(e,t){let n=D1(e);for(let r of[...e.contracts]){let i=e.vessels.find(e=>e.id===r.shipId),a=(t,n)=>{e.contracts=e.contracts.filter(e=>e!==r),r.faction&&n&&jd(e,r.faction,n),e.events.push({type:`message`,text:t,tone:n>0?`good`:`bad`})};if(!i||i.status!==`active`||i.team!==`neutral`){a(`The ship you were escorting was lost. No fee.`,-2);continue}let o=e.arch.islands.find(e=>e.id===r.to)?.dock;o&&Math.hypot(o.x-i.ship.x,o.z-i.ship.z)<190?(n.gold+=r.fee,a(`The ${i.name} makes ${$1(e,r.to)} safely. Her master pays you ${r.fee} gold.`,4)):(r.away=Math.hypot(i.ship.x-n.ship.x,i.ship.z-n.ship.z)>1500?r.away+t:0,r.away>60&&a(`The ${i.name}'s master gives up on you as an escort.`,-2))}}function u0(e,t){let n=D1(e);return n.gold<200?`You haven't the gold.`:(n.gold-=200,jd(e,`brethren`,12),`"Wise, captain. Very wise." They take your gold.`)}function d0(e,t){let n=e.pirateMinds[t.id]?.targetId,r=n==null?null:e.vessels.find(e=>e.id===n)??null;return r&&r.team!==`player`&&r.team!==`pirate`?r:null}function f0(e,t){let n=d0(e,t);n&&n.status!==`sinking`&&(e.aid[n.id]||(e.aid[n.id]={faction:n.faction,clear:0,thanked:!0},n.faction&&jd(e,n.faction,3),e.events.push({type:`message`,text:`The crew of the ${n.name} cheer as you come to their aid!`,tone:`good`})))}function p0(e,t){let n=D1(e);for(let r of Object.keys(e.aid)){let i=Number(r),a=e.aid[i],o=e.vessels.find(e=>e.id===i);if(!o||o.status===`sinking`||o.status===`struck`||o.team===`player`){delete e.aid[i];continue}if(a.clear=e.vessels.some(e=>e.team===`pirate`&&e.status===`active`&&Math.hypot(e.ship.x-o.ship.x,e.ship.z-o.ship.z)<600)?0:a.clear+t,a.clear<15)continue;delete e.aid[i];let s=o.team===`enemy`?200:Y1(o)?150+Math.min(150,gd(o.cargo)*3):100;n.gold+=s,a.faction&&jd(e,a.faction,8);let c=a.faction?` and the ${Dd[a.faction].short}'s gratitude`:``;e.events.push({type:`message`,text:`The ${o.name} is safe! Her captain sends ${s} gold${c}.`,tone:`good`})}}var m0=class{getWorld;onSay;el;shipId=null;reply=``;constructor(e,t,n){this.getWorld=t,this.onSay=n,this.el=document.createElement(`div`),this.el.className=`modal panel hail`,this.el.hidden=!0,e.appendChild(this.el),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.dataset.say&&this.say(t.dataset.say)})}get open(){return!this.el.hidden}show(){let e=J1(this.getWorld());return e?(this.shipId=e.id,this.reply=``,this.el.hidden=!1,this.render(),!0):!1}hide(){this.el.hidden=!0,this.shipId=null}choose(e){let t=this.getWorld(),n=t.vessels.find(e=>e.id===this.shipId);if(!n)return;let r=Q1(t,n).options[e];r&&!r.disabled&&this.say(r.id)}say(e){let t=this.getWorld(),n=t.vessels.find(e=>e.id===this.shipId);this.onSay?.(),!n||e===`leave`?this.hide():(e===`bound`?this.reply=t0(t,n):e===`surrender`?this.reply=a0(t,n):e===`escort`?this.reply=c0(t,n):e===`tribute`&&(this.reply=u0(t,n)),this.render())}update(){if(this.el.hidden)return;let e=this.getWorld(),t=e.vessels.find(e=>e.id===this.shipId),n=D1(e);(!t||t.status===`sinking`||Math.hypot(t.ship.x-n.ship.x,t.ship.z-n.ship.z)>560)&&this.hide()}render(){let e=this.getWorld(),t=e.vessels.find(e=>e.id===this.shipId);if(!t)return this.hide();let n=t.status===`active`?Q1(e,t):{ship:t,greeting:`The ${t.name} has struck her colours.`,options:[{id:`leave`,label:`Leave it`,disabled:void 0}]};this.el.innerHTML=`
      <h2>Hailing the ${t.name}</h2>
      <p>${n.greeting}</p>
      ${this.reply?`<p class="reply">${this.reply}</p>`:``}
      <div class="buttons say">${n.options.map((e,t)=>`<button data-say="${e.id}" ${e.disabled?`disabled title="${e.disabled}"`:``}><kbd>${t+1}</kbd> ${e.label}${e.disabled?`<small>${e.disabled}</small>`:``}</button>`).join(``)}</div>
      <p class="hint"><kbd>Esc</kbd> to close · the game doesn't stop while you talk</p>`}};function h0(e,t){switch(e.type){case`muzzle`:return[{name:`cannon`,x:e.x,z:e.z,gain:e.vesselId===t?1:.9}];case`splash`:return[{name:e.ammo===`grape`?`splashSmall`:`splash`,x:e.x,z:e.z}];case`hit`:{let n=e.targetId===t,r=(e.ammo===`grape`?.55:1)*(n?1.3:1),i=[{name:e.zone===`rig`?`rigHit`:`woodHit`,x:e.x,z:e.z,gain:r}],a=e.ammo===`grape`?1:e.zone===`hull`?.8:.5;return i.push({name:`scream`,x:e.x,z:e.z,gain:a*(n?1.15:1)}),i}case`wildlife`:switch(e.kind){case`spout`:return[{name:`blow`,x:e.x,z:e.z,gain:e.size}];case`song`:return[{name:`whaleSong`,x:e.x,z:e.z,gain:e.size}];case`breach`:return[{name:`breach`,x:e.x,z:e.z,gain:e.size}];case`leap`:return Math.abs(e.x*7.3+e.z*3.1)%3<1?[{name:`dolphin`,x:e.x,z:e.z}]:[];case`splash`:return[{name:`splashSmall`,x:e.x,z:e.z,gain:.35}]}return[];case`keg`:return e.kind===`drop`?[{name:`clunk`,gain:.7},{name:`splashSmall`,x:e.x,z:e.z,gain:.6}]:[{name:`cannon`,x:e.x,z:e.z,gain:1.5},{name:`splash`,x:e.x,z:e.z,gain:1.2},...e.hitId===null?[]:[{name:`woodHit`,x:e.x,z:e.z,gain:1.3},{name:`scream`,x:e.x,z:e.z,gain:.8}]];case`dragon`:switch(e.kind){case`warn`:return[{name:`toll`,gain:.6},{name:`monster`,gain:.35}];case`stir`:return[{name:`monster`,gain:.6}];case`lurch`:return[{name:`monster`,gain:1},{name:`woodHit`,gain:.6},{name:`splash`,gain:.8}];case`grab`:return[{name:`monster`,gain:1.3},{name:`splash`,gain:1.2},{name:`scream`,gain:.8}];case`crush`:return[{name:`crush`,gain:1.2},{name:`groan`,gain:1},{name:`scream`,gain:.9}];case`safe`:return[]}return[];case`snipe`:{let t=[{name:`pistol`,x:e.x,z:e.z,gain:.7}];return e.hit&&t.push({name:`scream`,x:e.tx,z:e.tz,gain:.55}),t}case`message`:return e.tone===`good`?[{name:`bells`}]:e.tone===`bad`?[{name:`bell`,gain:.8}]:[]}}var g0=class{prev=null;update(e,t){let n=e.vessels.find(t=>t.id===e.playerId);if(!n)return;let r={ammo:n.ammo,preset:n.preset,water:n.water,hull:n.hull,struck:new Set(e.vessels.filter(e=>e.team!==`player`&&e.status===`struck`).map(e=>e.id)),wins:e.tally.captured+e.tally.raided+e.tally.treasure,ready:{port:n.reload.port<=0,starboard:n.reload.starboard<=0},sailTarget:n.ship.sailTarget,boarding:e.boarding?e.boarding.phase:`none`,gameOver:!!e.gameOver,sinking:new Set(e.vessels.filter(e=>e.status===`sinking`).map(e=>e.id))},i=this.prev;if(this.prev=r,i){if(r.ammo!==i.ammo&&t.push({name:`clunk`},{name:`ack`,gain:.8}),r.preset!==i.preset&&t.push({name:`ack`}),r.sailTarget!==i.sailTarget&&t.push({name:`ack`,gain:.7}),r.boarding===`fight`&&i.boarding!==`fight`&&e.boarding){let n=e.vessels.find(t=>t.id===e.boarding.defenderId);t.push({name:`charge`,x:n?.ship.x,z:n?.ship.z})}if(([...r.struck].some(e=>!i.struck.has(e))||r.wins>i.wins)&&t.push({name:`cheer`}),(r.water>=.35&&i.water<.35||r.hull<=.25&&i.hull>.25)&&t.push({name:`alarm`}),(r.ready.port&&!i.ready.port||r.ready.starboard&&!i.ready.starboard)&&t.push({name:`ready`}),r.sailTarget!==i.sailTarget&&t.push({name:`canvas`,gain:r.sailTarget>i.sailTarget?1:.7}),r.boarding===`choose`&&i.boarding===`none`&&e.boarding){let n=e.vessels.find(t=>t.id===e.boarding.defenderId);t.push({name:`grapple`,x:n?.ship.x,z:n?.ship.z})}r.gameOver&&!i.gameOver&&t.push({name:`toll`});for(let n of r.sinking)if(!i.sinking.has(n)){let r=e.vessels.find(e=>e.id===n);t.push({name:`groan`,x:r.ship.x,z:r.ship.z},{name:`death`,x:r.ship.x,z:r.ship.z,gain:.8})}}}},_0=55;function v0(e,t,n){let r=e-n.x,i=t-n.z,a=Math.hypot(r,i);return{gain:1/(1+(a/_0)**1.4),pan:q((r*n.rightX+i*n.rightZ)/(a+25),-.85,.85),cutoff:q(18e3/(1+a/60),400,18e3),delay:a/343,reverb:q(.12+a/400,.12,.6)}}var y0=`fathom.sound`,b0=`fathom.muted`,x0={all:`effects`,effects:`off`,off:`all`},S0={cannon:[`cannon_fire.ogg`],crash:[`cannon_hit_ship.ogg`,`cannon_hit.ogg`],splash:[`cannon_miss.ogg`],wreck:[`ship_destroyed.ogg`],wood:[`wood_crunch_01.flac`,`wood_crunch_02.flac`,`wood_crunch_03.flac`,`wood_crunch_04.flac`,`wood_crunch_05.flac`],ack:[`voice/ack_arr.wav`],scream:[...C0(10).map(e=>`voice/hurt_${e}.wav`),...C0(13).map(e=>`voice/scream_${e}.wav`)],cheer:[`voice/cheer_1.wav`,`voice/cheer_2.wav`],charge:C0(8).map(e=>`voice/charge_${e}.wav`),crowd:[`voice/crowd_shouting.ogg`],death:[`voice/death_1.wav`,`voice/death_2.wav`]};function C0(e){return Array.from({length:e},(e,t)=>t+1)}var w0=[{file:`music_sailors_chant.ogg`,gain:.2},{file:`music_pirate_tune.ogg`,gain:.75},{file:`music_spanish_ladies.mp3`,gain:.11},{file:`music_wellermans_apple.mp3`,gain:.1},{file:`music_ghost_of_gallows_reef.mp3`,gain:.11},{file:`music_celtic_winds.mp3`,gain:.18},{file:`music_winding_way.mp3`,gain:.18}],T0=40,E0={cannon:{window:.05,max:2},splash:{window:.08,max:3},splashSmall:{window:.08,max:3},woodHit:{window:.06,max:3},rigHit:{window:.06,max:2},blow:{window:1.5,max:1},whaleSong:{window:12,max:1},dolphin:{window:1.2,max:1},gull:{window:.9,max:1},ack:{window:6,max:1},scream:{window:.35,max:1},cheer:{window:3,max:1},charge:{window:3,max:1},alarm:{window:5,max:1},death:{window:1.5,max:1}},D0=class{storage;baseUrl;ctx=null;master;sfx;reverb;white;brown;amb=null;voices=0;recent=new Map;nextCreak=0;nextClash=0;time=0;_mode;samples=new Map;music=null;duckUntil=0;lastCrash=-10;stats={played:0,skipped:0,samples:0};constructor(e=typeof localStorage<`u`?localStorage:null,t=`/audio/`){this.storage=e,this.baseUrl=t;let n=this.storage?.getItem(y0);this._mode=n===`all`||n===`effects`||n===`off`?n:this.storage?.getItem(b0)===`1`?`off`:`all`}get state(){return this.ctx?this.ctx.state:`locked`}get muted(){return this._mode===`off`}get mode(){return this._mode}cycleMode(){return this.setMode(x0[this._mode])}setMode(e){return this._mode=e,this.storage?.setItem(y0,this._mode),this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:.8,this.ctx.currentTime,.05),this.syncMusic(),this._mode}get loadedSamples(){return[...this.samples.keys()]}get musicTrack(){return this.music&&!this.music.el.paused?w0[this.music.track].file:null}unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;this.ctx=new e({latencyHint:`interactive`}),this.build()}this.ctx.state===`suspended`&&this.ctx.resume()}setHidden(e){this.ctx&&(e?(this.ctx.suspend(),this.music?.el.pause()):(this.ctx.resume(),this.syncMusic()))}build(){let e=this.ctx;this.master=e.createGain(),this.master.gain.value=this.muted?0:.8;let t=e.createDynamicsCompressor();t.threshold.value=-16,t.knee.value=10,t.ratio.value=5,t.attack.value=.003,t.release.value=.25,this.master.connect(t).connect(e.destination),this.sfx=e.createGain(),this.sfx.connect(this.master),this.reverb=e.createConvolver(),this.reverb.buffer=this.impulse(2.4);let n=e.createGain();n.gain.value=.55,this.reverb.connect(n).connect(this.master),this.white=this.noise(2,`white`),this.brown=this.noise(4,`brown`),this.buildAmbience(),this.loadSamples(),this.buildMusic()}async loadSamples(){let e=this.ctx;await Promise.all(Object.entries(S0).map(async([t,n])=>{let r=[];for(let t of n)try{let n=await fetch(this.baseUrl+t);if(!n.ok)continue;r.push(await e.decodeAudioData(await n.arrayBuffer()))}catch{}r.length&&this.samples.set(t,r)}))}playlist=[];nextTrack(){if(!this.playlist.length){let e=this.music?.track??-1,t=w0.map((e,t)=>t);for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}t.length>1&&t[0]===e&&t.push(t.shift()),this.playlist=t}return this.playlist.shift()}buildMusic(){if(typeof Audio>`u`)return;let e=this.ctx,t=new Audio;t.crossOrigin=`anonymous`,t.preload=`auto`;let n=this.gainNode(0);e.createMediaElementSource(t).connect(n).connect(this.master);let r=this.nextTrack();this.music={el:t,gain:n,track:r,level:w0[r].gain},t.src=this.baseUrl+w0[r].file,t.addEventListener(`ended`,()=>{setTimeout(()=>{this.music&&(this.music.track=this.nextTrack(),this.music.level=w0[this.music.track].gain,t.src=this.baseUrl+w0[this.music.track].file,this.syncMusic())},4e3)}),t.addEventListener(`error`,()=>{this.music&&(this.music.level=0)}),this.syncMusic()}syncMusic(){let e=this.music;e&&this.ctx&&(this._mode===`all`&&this.ctx.state===`running`?e.el.paused&&e.level>0&&e.el.play().catch(()=>{}):(e.gain.gain.setTargetAtTime(0,this.ctx.currentTime,.3),setTimeout(()=>{this._mode!==`all`&&e.el.pause()},1200)))}noise(e,t){let n=this.ctx,r=n.createBuffer(1,Math.floor(n.sampleRate*e),n.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<i.length;e++){let n=Math.random()*2-1;t===`white`?i[e]=n:(a=(a+.02*n)/1.02,i[e]=a*3.5)}return r}impulse(e){let t=this.ctx,n=Math.floor(t.sampleRate*e),r=t.createBuffer(2,n,t.sampleRate);for(let e=0;e<2;e++){let i=r.getChannelData(e),a=0;for(let e=0;e<n;e++){let r=e/n;a=a*.6+(Math.random()*2-1)*.4,i[e]=a*(1-r)**3.2*(e<t.sampleRate*.012?0:1)}}return r}loop(e){let t=this.ctx.createBufferSource();return t.buffer=e,t.loop=!0,t.loopStart=0,t.start(0,Math.random()*e.duration),t}filter(e,t,n=.7){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r}gainNode(e){let t=this.ctx.createGain();return t.gain.value=e,t}buildAmbience(){let e=this.gainNode(.9);e.connect(this.master);let t=this.gainNode(0);this.loop(this.brown).connect(this.filter(`lowpass`,380)).connect(t).connect(e);let n=this.filter(`bandpass`,900,.6),r=this.gainNode(0);this.loop(this.white).connect(n).connect(r).connect(e);let i=this.filter(`bandpass`,500,.9),a=this.gainNode(0);this.loop(this.white).connect(i).connect(a).connect(e);let o=this.filter(`bandpass`,1300,22),s=this.gainNode(0);this.loop(this.white).connect(o).connect(s).connect(e);let c=this.gainNode(0),l=this.gainNode(.5),u=this.ctx.createOscillator();u.frequency.value=7;let d=this.gainNode(.5);u.connect(d).connect(l.gain),u.start(),this.loop(this.white).connect(this.filter(`bandpass`,1400,.6)).connect(l).connect(c).connect(e);let f=this.gainNode(0);this.loop(this.white).connect(this.filter(`highpass`,2600,.5)).connect(f).connect(e);let p=this.gainNode(0);this.loop(this.white).connect(this.filter(`bandpass`,1100,.8)).connect(p).connect(e);let m=this.gainNode(0),h=this.filter(`lowpass`,220,2);h.connect(m).connect(e);for(let[e,t]of[[41,`sawtooth`],[43.3,`sawtooth`],[61.7,`triangle`],[82.4,`sine`]]){let n=this.ctx.createOscillator();n.type=t,n.frequency.value=e,n.connect(h),n.start()}let g=this.ctx.createOscillator();g.frequency.value=.13;let _=this.gainNode(90);g.connect(_).connect(h.frequency),g.start(),this.loop(this.brown).connect(this.filter(`lowpass`,90,1)).connect(h),this.amb={sea:t,wash:r,washF:n,wind:a,windF:i,whistle:s,whistleF:o,luff:c,rain:f,patter:p,drone:m,droneF:h}}update(e,t,n){if(this.time+=e,!this.ctx||!this.amb||this.ctx.state!==`running`)return;let r=this.ctx.currentTime,i=this.time,a=(e,t,n=.25)=>e.setTargetAtTime(t,r,n),o=.5+.5*Math.sin(i*.45)*Math.sin(i*.21+1.3);a(this.amb.sea.gain,.16+.12*o,.5);let s=q(t.speed01,0,1);a(this.amb.wash.gain,(.015+.16*s**1.4)*(.75+.25*Math.sin(i*1.7))),a(this.amb.washF.frequency,700+s*900);let c=q(t.windSpeed/14,0,1.4),l=.72+.28*Math.sin(i*.37)*Math.sin(i*.91+2);a(this.amb.wind.gain,(.02+.11*c**1.5)*l,.4),a(this.amb.windF.frequency,320+c*380*l,.4),a(this.amb.whistle.gain,Math.max(0,c-.55)*.05*l,.5),a(this.amb.whistleF.frequency,1100+c*500+l*150,.5),a(this.amb.luff.gain,q(t.luff01,0,1)*.09,.3);let u=q(t.rain01??0,0,1);a(this.amb.rain.gain,u*.07,1.2),a(this.amb.patter.gain,u*.035*(.8+.2*Math.sin(i*3.1)),1.2);let d=q(t.dread01??0,0,1);if(a(this.amb.drone.gain,d*.16,2),this.music){this._mode===`all`&&this.music.el.paused&&this.music.level>0&&this.music.el.readyState>0&&!this.music.el.ended&&this.syncMusic();let e=i<this.duckUntil?.35:1;this._mode===`all`&&a(this.music.gain.gain,this.music.level*e*(1-.92*d),e<1?.15:2.5)}i>=this.nextCreak&&(this.nextCreak>0&&this.creak(.6+.6*t.motion01),this.nextCreak=i+(1.5+Math.random()*4)/(.5+t.motion01)),t.melee&&i>=this.nextClash&&(this.nextClash=i+.12+Math.random()*.45,this.play({name:Math.random()<.15?`pistol`:`clash`,x:t.melee.x,z:t.melee.z,gain:.35},n))}play(e,t){if(!this.ctx||this.ctx.state!==`running`||this.muted)return;(e.name===`cannon`||e.name===`woodHit`)&&(this.duckUntil=this.time+7);let n=E0[e.name];if(n){let t=(this.recent.get(e.name)??[]).filter(e=>this.time-e<n.window);if(t.length>=n.max){this.stats.skipped++,this.recent.set(e.name,t);return}t.push(this.time),this.recent.set(e.name,t)}if(this.voices>=T0){this.stats.skipped++;return}let r=this.route(e,t,e.name===`groan`?13:e.name===`charge`||e.name===`whaleSong`||e.name===`monster`?9:5);if(!r)this.stats.skipped++;else switch(this.stats.played++,e.name){case`cannon`:return this.cannon(r);case`splash`:return this.splash(r,1);case`splashSmall`:return this.splash(r,.45);case`woodHit`:return this.woodHit(r);case`rigHit`:return this.rigHit(r);case`bells`:return this.bell(r,1,.5),this.bell({...r,t0:r.t0+.55},1,.5);case`bell`:return this.bell(r,.84,.45);case`toll`:return this.bell(r,.5,.8),this.bell({...r,t0:r.t0+2.4},.5,.6);case`grapple`:return this.grapple(r);case`clunk`:return this.clunk(r);case`ready`:return this.knock(r);case`canvas`:return this.canvas(r);case`groan`:return this.groan(r);case`clash`:return this.clash(r);case`pistol`:return this.pistol(r);case`thunder`:return this.thunder(r);case`blow`:return this.blow(r);case`whaleSong`:return this.whaleSong(r);case`breach`:return this.splash({...r,gain:r.gain*1.4},2.4);case`dolphin`:return this.dolphin(r);case`gull`:return this.gull(r);case`monster`:return this.monster(r);case`crush`:return this.woodHit(r),this.woodHit({...r,t0:r.t0+.35}),this.woodHit({...r,t0:r.t0+.8});case`ack`:this.sample(r,`ack`,.7,.94+Math.random()*.12);return;case`scream`:this.sample(r,`scream`,.75,.9+Math.random()*.2);return;case`death`:this.sample(r,`death`,.8,.9+Math.random()*.15);return;case`cheer`:return this.cheer(r);case`charge`:return this.charge(r);case`alarm`:return this.alarm(r)}}route(e,t,n=5){let r=this.ctx,i=e.gain??1,a=0,o=18e3,s=0,c=.15;if(e.x!==void 0&&e.z!==void 0){let n=v0(e.x,e.z,t);i*=n.gain,a=n.pan,o=n.cutoff,s=n.delay,c=n.reverb}if(i<.015&&e.name!==`toll`)return null;let l=this.filter(`lowpass`,o,.5),u=r.createStereoPanner();u.pan.value=a;let d=this.gainNode(1);l.connect(u).connect(d).connect(this.sfx);let f=this.gainNode(c);return d.connect(f).connect(this.reverb),this.voices++,setTimeout(()=>{this.voices--,l.disconnect(),d.disconnect()},(s+n)*1e3),{input:l,t0:r.currentTime+.01+s,gain:i}}sample(e,t,n,r=1,i,a=0){let o=this.samples.get(t);if(!o?.length)return!1;let s=o[Math.floor(Math.random()*o.length)],c=this.ctx.createBufferSource();c.buffer=s,c.playbackRate.value=r;let l=this.gainNode(n*e.gain),u=e.t0+a;return i===void 0?c.start(u):(l.gain.setValueAtTime(n*e.gain,u+i*.6),l.gain.linearRampToValueAtTime(0,u+i),c.start(u,0,i+.05)),c.connect(l).connect(e.input),this.stats.samples++,!0}env(e,t,n,r,i=0){let a=this.gainNode(0),o=e.t0+i;return a.gain.setValueAtTime(0,o),a.gain.linearRampToValueAtTime(t*e.gain,o+n),a.gain.exponentialRampToValueAtTime(1e-4,o+n+r),a.connect(e.input),a}noiseSrc(e,t,n=0,r=this.white){let i=this.ctx.createBufferSource();i.buffer=r,i.loop=!0;let a=e.t0+n;return i.start(a,Math.random()*(r.duration-.5)),i.stop(a+t),i}osc(e,t,n,r,i,a,o=0){let s=this.ctx.createOscillator();s.type=t;let c=e.t0+o;return s.frequency.setValueAtTime(n,c),s.frequency.exponentialRampToValueAtTime(r,c+i),s.start(c),s.stop(c+a),s}cannon(e){let t=.92+Math.random()*.16;if(this.sample(e,`cannon`,1,.86+Math.random()*.2)){this.osc(e,`sine`,70*t,30*t,.6,1.6).connect(this.env(e,.9,.004,1.3)),this.noiseSrc(e,3.5,.05,this.brown).connect(this.filter(`lowpass`,220)).connect(this.env(e,.55,.06,2.9,.05));return}this.osc(e,`sine`,78*t,32*t,.5,1.4).connect(this.env(e,1,.004,1.1));let n=this.filter(`lowpass`,1600*t,.6);n.frequency.setValueAtTime(1600*t,e.t0),n.frequency.exponentialRampToValueAtTime(160,e.t0+1.3),this.noiseSrc(e,1.8).connect(n).connect(this.env(e,.95,.003,1.5)),this.noiseSrc(e,.12).connect(this.filter(`highpass`,1400)).connect(this.env(e,.55,.001,.08)),this.noiseSrc(e,3,.05,this.brown).connect(this.filter(`lowpass`,260)).connect(this.env(e,.5,.05,2.4,.05))}cheer(e){this.sample(e,`cheer`,.75,1),this.sample(e,`cheer`,.55,.88,void 0,.12),this.sample(e,`ack`,.5,.9+Math.random()*.1,void 0,.3),this.sample(e,`cheer`,.4,1.12,void 0,.22)}charge(e){this.sample(e,`crowd`,.55,1,6);for(let[t,n]of[[0,.7],[.35,.6],[.8,.55],[1.4,.5]])this.sample(e,`charge`,n,.9+Math.random()*.2,void 0,t)}alarm(e){this.sample(e,`charge`,.8,.95+Math.random()*.1);for(let t=0;t<6;t++)this.bell({...e,t0:e.t0+.35+t*.32,gain:e.gain*.8},.9,.35)}blow(e){this.noiseSrc(e,1.6,0,this.brown).connect(this.filter(`lowpass`,420,.6)).connect(this.env(e,.9,.06,1.1)),this.noiseSrc(e,1.4).connect(this.filter(`bandpass`,1500,.5)).connect(this.env(e,.35,.1,.9)),this.osc(e,`sine`,70,52,.8,1.2).connect(this.env(e,.25,.08,.9))}whaleSong(e){let t=2+Math.floor(Math.random()*3),n=0;for(let r=0;r<t;r++){let t=90+Math.random()*160,r=t*(.6+Math.random()*.9),i=1.2+Math.random()*1.6,a=this.osc(e,`sine`,t,r,i*.9,i+.2,n),o=this.ctx.createOscillator();o.frequency.value=4+Math.random()*2;let s=this.gainNode(t*.02);o.connect(s).connect(a.frequency),o.start(e.t0+n),o.stop(e.t0+n+i+.2),this.osc(e,`triangle`,t*2,r*2,i*.9,i+.2,n).connect(this.env(e,.05,i*.4,i*.6,n)),a.connect(this.env(e,.32,i*.35,i*.65,n)),n+=i*(.7+Math.random()*.5)}}monster(e){let t=3.2;for(let[n,r,i]of[[62,34,.7],[64.5,33,.5],[124,70,.18]]){let a=this.osc(e,`sawtooth`,n,r,t*.9,t),o=this.ctx.createOscillator();o.frequency.value=23;let s=this.gainNode(n*.12);o.connect(s).connect(a.frequency),o.start(e.t0),o.stop(e.t0+t),a.connect(this.filter(`lowpass`,320,3)).connect(this.env(e,i,.6,2.6))}this.noiseSrc(e,3.5,0,this.brown).connect(this.filter(`lowpass`,160)).connect(this.env(e,.9,.5,2.8));for(let t=0;t<14;t++){let t=.8+Math.random()*2.4,n=180+Math.random()*260;this.osc(e,`sine`,n,n*2.2,.06,.09,t).connect(this.env(e,.12,.005,.07,t))}}dolphin(e){let t=1+Math.floor(Math.random()*2);for(let n=0;n<t;n++){let t=n*.22,r=5200+Math.random()*2500;this.osc(e,`sine`,r,r*(1.25+Math.random()*.4),.16,.2,t).connect(this.env(e,.12,.01,.17,t))}for(let t=0;t<9;t++){let n=.4+t*.022;this.noiseSrc(e,.01,n).connect(this.filter(`bandpass`,3800,3)).connect(this.env(e,.18,.001,.008,n))}}gull(e){let t=1+Math.floor(Math.random()*3),n=1250+Math.random()*400;for(let r=0;r<t;r++){let t=r*(.26+Math.random()*.08);this.osc(e,`sawtooth`,n*1.15,n*.62,.22,.26,t).connect(this.filter(`bandpass`,2300,1.6)).connect(this.env(e,.16,.02,.22,t))}}thunder(e){let t=e.gain;t>.75&&this.noiseSrc(e,.4).connect(this.filter(`bandpass`,1800,.7)).connect(this.env(e,.5,.002,.3)),this.noiseSrc(e,5,0,this.brown).connect(this.filter(`lowpass`,160+t*140,.8)).connect(this.env(e,1.4,.08,3.2));for(let t=0;t<4;t++){let n=.3+t*(.4+Math.random()*.5);this.noiseSrc(e,2,n,this.brown).connect(this.filter(`lowpass`,220,.7)).connect(this.env(e,.9*(1-t*.18),.12,1.3,n))}}pistol(e){this.noiseSrc(e,.2).connect(this.filter(`highpass`,700)).connect(this.env(e,.5,.001,.13)),this.osc(e,`sine`,160,60,.1,.2).connect(this.env(e,.35,.002,.12))}splash(e,t){if(this.sample(e,`splash`,.75*t+.15,t<1?1.35+Math.random()*.2:.88+Math.random()*.24)){this.osc(e,`sine`,200/t,60,.12,.25).connect(this.env(e,.25*t,.003,.16));return}let n=650+Math.random()*500;this.noiseSrc(e,1).connect(this.filter(`bandpass`,n/Math.sqrt(t),.9)).connect(this.env(e,.55*t,.012,.65*t+.1)),this.noiseSrc(e,.5,.02).connect(this.filter(`highpass`,2600)).connect(this.env(e,.2*t,.01,.35,.02)),this.osc(e,`sine`,240/t,70,.12,.25).connect(this.env(e,.3*t,.003,.16))}woodHit(e){if(this.sample(e,`wood`,1.1,.8+Math.random()*.35)){this.osc(e,`sine`,115,40,.25,.4).connect(this.env(e,1,.002,.32)),this.noiseSrc(e,.5).connect(this.filter(`lowpass`,600)).connect(this.env(e,.6,.002,.3));for(let t=0;t<6;t++){let t=.02+Math.random()*.3;this.noiseSrc(e,.05,t).connect(this.filter(`bandpass`,2600+Math.random()*3e3,4)).connect(this.env(e,.45,.001,.03,t))}e.gain>.3&&this.time-this.lastCrash>.7&&(this.lastCrash=this.time,this.sample(e,`crash`,.55,.92+Math.random()*.16,1.7))}else{this.noiseSrc(e,.15).connect(this.filter(`bandpass`,2100,1.3)).connect(this.env(e,1,.001,.07)),this.noiseSrc(e,.6).connect(this.filter(`lowpass`,750)).connect(this.env(e,.8,.002,.4)),this.osc(e,`sine`,125,45,.25,.35).connect(this.env(e,.9,.002,.28));for(let t=0;t<4;t++){let t=.02+Math.random()*.14;this.noiseSrc(e,.05,t).connect(this.filter(`bandpass`,2800+Math.random()*2500,4)).connect(this.env(e,.5,.001,.03,t))}}}rigHit(e){this.noiseSrc(e,.1).connect(this.filter(`highpass`,1500)).connect(this.env(e,.4,.001,.05));let t=this.filter(`bandpass`,3200,.8);t.frequency.setValueAtTime(4200,e.t0),t.frequency.exponentialRampToValueAtTime(1800,e.t0+.3),this.noiseSrc(e,.4).connect(t).connect(this.env(e,.35,.01,.28)),this.creakAt(e,.05,.3)}bell(e,t,n){let r=620*t;for(let[i,a,o]of[[.5,.35,3.2],[1,1,2.6],[1.19,.45,2],[1.56,.35,1.5],[2,.4,1.2],[2.74,.2,.8],[3.76,.12,.5]])this.osc(e,`sine`,r*i,r*i*.999,o,o+.1).connect(this.env(e,a*n*.5,.002,o*(t<.7?1.8:1)));this.noiseSrc(e,.05).connect(this.filter(`bandpass`,r*3,2)).connect(this.env(e,.15*n,.001,.03))}grapple(e){let t=this.filter(`bandpass`,300,1.5);t.frequency.setValueAtTime(300,e.t0),t.frequency.exponentialRampToValueAtTime(2400,e.t0+.35),this.noiseSrc(e,.45).connect(t).connect(this.env(e,.35,.15,.25)),this.osc(e,`sine`,150,55,.2,.3,.42).connect(this.env(e,.8,.002,.25,.42)),this.noiseSrc(e,.15,.42).connect(this.filter(`lowpass`,900)).connect(this.env(e,.6,.002,.1,.42)),this.clash({...e,t0:e.t0+.44,gain:e.gain*.5}),this.creakAt(e,.6,.7)}clunk(e){for(let[t,n,r]of[[380,.5,.18],[1020,.3,.12],[1710,.2,.08]])this.osc(e,`triangle`,t,t*.98,r,r+.05).connect(this.env(e,n*.6,.001,r));this.noiseSrc(e,.06).connect(this.filter(`lowpass`,1200)).connect(this.env(e,.4,.001,.04))}clash(e){let t=.9+Math.random()*.2;for(let[n,r,i]of[[1930,.5,.3],[3170,.35,.22],[4730,.25,.14],[6110,.15,.08]])this.osc(e,`sine`,n*t,n*t,i,i+.05).connect(this.env(e,r*.5,.001,i));this.noiseSrc(e,.05).connect(this.filter(`highpass`,3e3)).connect(this.env(e,.4,.001,.025))}knock(e){for(let t of[0,.13])this.noiseSrc(e,.08,t).connect(this.filter(`bandpass`,950,7)).connect(this.env(e,.9,.001,.06,t)),this.osc(e,`sine`,210,150,.05,.1,t).connect(this.env(e,.25,.001,.06,t))}canvas(e){let t=this.filter(`bandpass`,700,.8);t.frequency.setValueAtTime(700,e.t0),t.frequency.exponentialRampToValueAtTime(1900,e.t0+.5);let n=this.gainNode(.5),r=this.ctx.createOscillator();r.frequency.value=9+Math.random()*3;let i=this.gainNode(.5);r.connect(i).connect(n.gain),r.start(e.t0),r.stop(e.t0+1),this.noiseSrc(e,1).connect(t).connect(n).connect(this.env(e,.3,.12,.7)),this.osc(e,`sine`,90,50,.2,.4,.45).connect(this.env(e,.35,.03,.3,.45)),this.creakAt(e,.2,.5)}groan(e){if(this.sample(e,`wreck`,.9,.95+Math.random()*.1))this.osc(e,`sawtooth`,36,22,3,3.6,1).connect(this.filter(`bandpass`,240,5)).connect(this.env(e,.5,.4,3,1));else{this.osc(e,`sawtooth`,38,22,3,3.6).connect(this.filter(`bandpass`,260,5)).connect(this.env(e,.9,.4,3)),this.noiseSrc(e,3.5,.3,this.brown).connect(this.filter(`lowpass`,500)).connect(this.env(e,.6,.6,2.6,.3));for(let t=0;t<10;t++){let t=.5+Math.random()*2.8;this.osc(e,`sine`,300+Math.random()*400,700+Math.random()*600,.05,.08,t).connect(this.env(e,.15,.005,.05,t))}}}creak(e){if(this.muted||this.voices>=T0)return;let t=this.ctx,n=t.createStereoPanner();n.pan.value=Math.random()*.8-.4;let r=this.gainNode(1);n.connect(r).connect(this.sfx);let i={input:n,t0:t.currentTime+.01,gain:.12*e};this.creakAt(i,0,.4+Math.random()*.6,1),this.voices++,setTimeout(()=>{this.voices--,n.disconnect()},2e3)}creakAt(e,t,n,r=.25){let i=18+Math.random()*20,a=this.osc(e,`sawtooth`,i,i*(1.3+Math.random()*.8),n,n+.05,t),o=this.filter(`bandpass`,450+Math.random()*500,9),s=this.env(e,r,n*.3,n*.7,t);a.connect(o).connect(s)}},O0=.18;function k0(e,t=O0){let n=Math.abs(e);return n<t?0:Math.sign(e)*((n-t)/(1-t))}var A0=0,j0=1,M0=2,N0=3,P0=4,F0=5,I0=6,L0=7,R0=8,z0=9,B0=11,V0=12,H0=13,U0=14,W0=15;function G0(e,t={boardingChoice:!1}){let n=e.keys,r=t=>e.pressed.includes(t),i=0;(n.has(`KeyA`)||n.has(`ArrowLeft`))&&--i,(n.has(`KeyD`)||n.has(`ArrowRight`))&&(i+=1);let a=0;for(let t of e.pressed)(t===`KeyW`||t===`ArrowUp`)&&(a+=1),(t===`KeyS`||t===`ArrowDown`)&&--a;let o=0;n.has(`KeyZ`)&&--o,n.has(`KeyC`)&&(o+=1);let s=q(e.wheel/400,-1,1);(n.has(`Equal`)||n.has(`NumpadAdd`))&&(s-=.03),(n.has(`Minus`)||n.has(`NumpadSubtract`))&&(s+=.03);let c=[];r(`KeyQ`)&&c.push(`port`),r(`KeyE`)&&c.push(`starboard`);let l=r(`KeyR`),u=null,d=null,f=r(`Escape`),p=r(`KeyG`),m=r(`KeyX`),h=0,g=r(`Enter`)||r(`NumpadEnter`),_=r(`KeyH`),v=r(`KeyM`),y=r(`KeyF`),b=r(`Tab`),x=r(`KeyO`),S=r(`KeyT`),C=r(`KeyN`),w=[`Digit1`,`Digit2`,`Digit3`,`Digit4`].findIndex(e=>r(e));t.boardingChoice?(w===0&&(d=`raid`),w===1&&(d=`capture`)):w>=0&&(u=w);let T=e.gamepad;if(T){let e=k0(T.axes[0]??0);e!==0&&(i=e),(T.pressed[F0]||T.pressed[V0])&&(a+=1),(T.pressed[P0]||T.pressed[H0])&&--a;let n=k0(T.axes[2]??0);n!==0&&(o=n);let r=k0(T.axes[3]??0);r!==0&&(s+=r*.03),T.pressed[I0]&&!c.includes(`port`)&&c.push(`port`),T.pressed[L0]&&!c.includes(`starboard`)&&c.push(`starboard`),T.pressed[U0]&&--h,T.pressed[W0]&&(h+=1),t.boardingChoice?(T.pressed[M0]&&(d=`raid`),T.pressed[N0]&&(d=`capture`),T.pressed[j0]&&(f=!0)):(T.pressed[M0]&&(l=!0),T.pressed[N0]&&(p=!0),T.pressed[j0]&&(m=!0)),(T.pressed[A0]||T.pressed[z0])&&(g=!0),T.pressed[R0]&&(v=!0),T.pressed[A0]&&(y=!0),T.pressed[B0]&&(b=!0)}return{rudder:q(i,-1,1),sailSteps:a,cameraYaw:q(o,-1,1),zoom:s,lookYaw:(e.drag?.x??0)*.006,lookPitch:(e.drag?.y??0)*.004,fire:c,cycleAmmo:l,preset:u,presetCycle:h,grapple:p,dropKeg:m,boardOrder:d,cancel:f,confirm:g,toggleHelp:_,toggleMute:v,dock:y,toggleChart:b,toggleFleet:x,hail:S,newGame:C}}var K0=new Set(`KeyW.KeyA.KeyS.KeyD.KeyQ.KeyE.KeyZ.KeyC.KeyR.KeyG.KeyH.KeyF.KeyM.Tab.KeyO.KeyX.KeyT.Digit1.Digit2.Digit3.Digit4.ArrowUp.ArrowDown.ArrowLeft.ArrowRight.Space`.split(`.`)),q0=class{held=new Set;pressed=[];wheel=0;prevButtons=[];dragX=0;dragY=0;dragging=!1;constructor(e=window,t=window){let n=e=>{let t=e.target;return!!t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.isContentEditable)};e.addEventListener(`keydown`,e=>{n(e)||(K0.has(e.code)&&e.preventDefault(),e.repeat||this.pressed.push(e.code),this.held.add(e.code))}),e.addEventListener(`keyup`,e=>this.held.delete(e.code)),e.addEventListener(`blur`,()=>this.held.clear());let r=t;if(r&&`addEventListener`in r&&r!==window){r.addEventListener(`contextmenu`,e=>e.preventDefault()),r.addEventListener(`pointerdown`,e=>{e.button===2&&(this.dragging=!0,r.setPointerCapture?.(e.pointerId),e.preventDefault())}),r.addEventListener(`pointermove`,e=>{this.dragging&&(this.dragX+=e.movementX,this.dragY+=e.movementY)});let t=e=>{(e.button===2||e.type!==`pointerup`)&&(this.dragging=!1,r.releasePointerCapture?.(e.pointerId))};r.addEventListener(`pointerup`,t),r.addEventListener(`pointercancel`,t),e.addEventListener(`blur`,()=>this.dragging=!1)}t.addEventListener(`wheel`,e=>{this.wheel+=e.deltaY,e.preventDefault()},{passive:!1})}pollGamepad(){let e=typeof navigator.getGamepads==`function`?navigator.getGamepads():[],t=Array.from(e).find(e=>!!e&&e.connected);if(!t)return this.prevButtons=[],null;let n=t.buttons.map(e=>e.pressed),r=n.map((e,t)=>e&&!this.prevButtons[t]);return this.prevButtons=n,{axes:t.axes.slice(),buttons:n,pressed:r}}consume(){let e={keys:new Set(this.held),pressed:this.pressed,gamepad:this.pollGamepad(),wheel:this.wheel,drag:{x:this.dragX,y:this.dragY}};return this.pressed=[],this.wheel=0,this.dragX=this.dragY=0,e}},X={sun:new U(`#fff3d6`),deepWater:new U(`#0a3a5a`),scatterWater:new U(`#1aa6a6`),foam:new U(`#f2fbff`),horizon:new U(`#a9d8e6`),zenith:new U(`#4f9fd4`),hullDark:new U(`#4a2e1c`),hullMid:new U(`#7a4a2a`),deck:new U(`#c08a55`),trim:new U(`#d9a630`),sailcloth:new U(`#f1e6cc`),rope:new U(`#3b2a1a`),flag:new U(`#1a1a1a`),buoyRed:new U(`#d23b2a`),buoyWhite:new U(`#f4efe6`)};function J0(){let e=new kn,t=new No({color:X.buoyRed,flatShading:!0,roughness:.7}),n=new No({color:X.buoyWhite,flatShading:!0,roughness:.7}),r=new ti(new Ji(.9,1.1,1.4,8),t);r.position.y=.2;let i=new ti(new Ji(.62,.9,.8,8),n);i.position.y=1.3;let a=new ti(new Yi(.62,1.1,8),t);a.position.y=2.25;for(let t of[r,i,a])t.castShadow=!0,e.add(t);return e.scale.setScalar(1.5),e}var Y0=class{camera;pitch=55*K;yaw=0;distance=85;minDistance=40;maxDistance=520;tilt=0;target=new V;initialised=!1;constructor(e){this.camera=new hs(42,e,1,3e3)}frameDist=0;frameOffset={x:0,z:0};update(e,t,n,r,i,a,o,s=null,c={yaw:0,pitch:0}){this.yaw+=i*1.6*o+c.yaw,this.tilt=q(this.tilt+c.pitch,-22*K,28*K),this.distance=q(this.distance*Math.exp(a*.9),this.minDistance,this.maxDistance);let l=0,u=0,d=0;if(s){let i=Math.hypot(s.x-e,s.z-t);l=Math.min(this.maxDistance,i*1.45+20),u=(s.x-e)*.4-n*.6,d=(s.z-t)*.4-r*.6}this.frameDist=ad(this.frameDist,l,1.2,o),this.frameOffset.x=ad(this.frameOffset.x,u,1,o),this.frameOffset.z=ad(this.frameOffset.z,d,1,o);let f=Math.max(this.distance,this.frameDist),p=(f-this.minDistance)/(this.maxDistance-this.minDistance);this.pitch=q((50+p*18)*K+this.tilt,26*K,86*K),n+=this.frameOffset.x,r+=this.frameOffset.z;let m=e+n,h=t+r;this.initialised?(this.target.x=ad(this.target.x,m,.35,o),this.target.z=ad(this.target.z,h,.35,o)):(this.target.set(m,0,h),this.initialised=!0);let g=Math.cos(this.pitch)*f,_={x:-Math.sin(this.yaw),z:Math.cos(this.yaw)};this.camera.position.set(this.target.x+_.x*g,Math.sin(this.pitch)*f,this.target.z+_.z*g),this.camera.lookAt(this.target)}get focus(){return this.target}resize(e){this.camera.aspect=e,this.camera.updateProjectionMatrix()}},X0=600,Z0=class{mesh;pieces=[];colors=[];m=new H;q=new jt;e=new dn;p=new V;s=new V;c=new U;surface=()=>0;onSplash=()=>{};constructor(){this.mesh=new pi(new Gi(1,1,1),new No({color:`#ffffff`,flatShading:!0,roughness:.9}),X0),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.instanceColor=new ai(new Float32Array(X0*3),3)}get count(){return this.pieces.length}spawn(e,t){let n=e.spin??8,r={x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,rx:t()*6.28,ry:t()*6.28,rz:t()*6.28,wx:(t()-.5)*n,wy:(t()-.5)*n,wz:(t()-.5)*n,sx:e.sx,sy:e.sy,sz:e.sz,age:0,float:e.float??4+t()*6,afloat:0,landed:!!e.afloat};e.afloat&&(r.rx=0,r.rz=0,r.wx=r.wz=0,r.wy*=.05);let i=new U(e.color);this.pieces.length>=X0&&(this.pieces.shift(),this.colors.shift()),this.pieces.push(r),this.colors.push(i)}update(e){let t=0;for(let n=0;n<this.pieces.length;n++){let r=this.pieces[n];if(r.age+=e,r.landed){if(r.afloat+=e,r.afloat>r.float+3)continue;let t=this.surface(r.x,r.z),n=Math.max(0,r.afloat-r.float);r.y=t-r.sy*.3-n*.6,r.x+=r.vx*e,r.z+=r.vz*e,r.vx*=Math.exp(-.6*e),r.vz*=Math.exp(-.6*e);let i=1-Math.exp(-2.5*e);r.rx+=(Math.round(r.rx/Math.PI)*Math.PI-r.rx)*i,r.rz+=(Math.round(r.rz/Math.PI)*Math.PI-r.rz)*i,r.ry+=r.wy*e}else{let t=Math.exp(-.25*e);r.vx*=t,r.vz*=t,r.vy=r.vy*t-9.81*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.rx+=r.wx*e,r.ry+=r.wy*e,r.rz+=r.wz*e;let n=this.surface(r.x,r.z);if(r.y<=n&&r.vy<0){r.landed=!0;let e=Math.max(r.sx,r.sy,r.sz);r.vy<-4&&e>.35&&this.onSplash(r.x,n,r.z,e),r.vx*=.25,r.vz*=.25,r.vy=0,r.wx*=.1,r.wy*=.15,r.wz*=.1}if(r.age>12)continue}t!==n&&(this.pieces[t]=r,this.colors[t]=this.colors[n]),t++}this.pieces.length=t,this.colors.length=t;for(let e=0;e<t;e++){let t=this.pieces[e];this.p.set(t.x,t.y,t.z),this.q.setFromEuler(this.e.set(t.rx,t.ry,t.rz)),this.s.set(t.sx,t.sy,t.sz),this.m.compose(this.p,this.q,this.s),this.mesh.setMatrixAt(e,this.m);let n=t.landed?Math.min(1,t.afloat/(t.float+3)):0;this.c.copy(this.colors[e]).multiplyScalar(1-.45*n),this.mesh.setColorAt(e,this.c)}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},Q0=[`#7a4f2a`,`#8a5a34`,`#6b4428`,`#9a6a3c`,`#5a3a22`],$0=[`#2f5d8c`,`#a3261b`,`#c7a24a`,`#e8dcc0`],ev=3e3,tv={smoke:{color:`#e8e4dc`,size0:2.2,size1:10,alpha:.55,gravity:-.03,drag:1.4,hard:0},darkSmoke:{color:`#5a5550`,size0:1.6,size1:7,alpha:.55,gravity:-.05,drag:1.2,hard:0},flash:{color:`#ffd27a`,size0:3.2,size1:1.2,alpha:1,gravity:0,drag:0,hard:0},spray:{color:`#f4fbff`,size0:1.1,size1:2.2,alpha:.9,gravity:1,drag:.4,hard:0},mist:{color:`#eaf6fb`,size0:2,size1:6,alpha:.35,gravity:0,drag:2,hard:0},splinter:{color:`#7a4f2a`,size0:.4,size1:.32,alpha:1,gravity:1,drag:.3,hard:1},canvas:{color:`#efe4c8`,size0:.7,size1:.6,alpha:1,gravity:.12,drag:1.5,hard:1},fireball:{color:`#ff9a3c`,size0:2.6,size1:6.5,alpha:.95,gravity:-.08,drag:3,hard:0},dust:{color:`#b89870`,size0:1.4,size1:5.5,alpha:.5,gravity:.02,drag:2.2,hard:0},ember:{color:`#ffc45a`,size0:.28,size1:.12,alpha:1,gravity:.6,drag:.6,hard:1},fire:{color:`#ff7a24`,size0:1.4,size1:.5,alpha:.9,gravity:-.25,drag:1.5,hard:0},soot:{color:`#2c2826`,size0:1.8,size1:9,alpha:.5,gravity:-.06,drag:.9,hard:0}},nv=`
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
attribute float aHard;
uniform float uScale;
varying float vAlpha;
varying vec3 vColor;
varying float vHard;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(-mv.z, 0.1);
  vAlpha = aAlpha;
  vColor = aColor;
  vHard = aHard;
}`,rv=`
varying float vAlpha;
varying vec3 vColor;
varying float vHard;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r = dot(p, p);
  if (r > 1.0) discard;
  float soft = (1.0 - r) * (1.0 - r);
  float a = mix(soft, step(r, 0.55), vHard) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
  #include <colorspace_fragment>
}`,iv=class{group=new kn;pos=new Float32Array(ev*3);vel=new Float32Array(ev*3);life=new Float32Array(ev);age=new Float32Array(ev);kind=Array(ev).fill(`smoke`);sizeAttr;alphaAttr;colorAttr;hardAttr;posAttr;count=0;material;rng=ud(99);balls;tmp=new H;kindColor;debris=new Z0;smolderAcc=new Map;constructor(){let e=new jr;this.posAttr=new _r(this.pos,3).setUsage(We),this.sizeAttr=new _r(new Float32Array(ev),1).setUsage(We),this.alphaAttr=new _r(new Float32Array(ev),1).setUsage(We),this.colorAttr=new _r(new Float32Array(ev*3),3).setUsage(We),this.hardAttr=new _r(new Float32Array(ev),1).setUsage(We),e.setAttribute(`position`,this.posAttr),e.setAttribute(`aSize`,this.sizeAttr),e.setAttribute(`aAlpha`,this.alphaAttr),e.setAttribute(`aColor`,this.colorAttr),e.setAttribute(`aHard`,this.hardAttr),e.setDrawRange(0,0),this.material=new jo({vertexShader:nv,fragmentShader:rv,uniforms:{uScale:{value:800}},transparent:!0,depthWrite:!1});let t=new Ri(e,this.material);t.frustumCulled=!1,t.renderOrder=2,this.group.add(t),this.balls=new pi(new go(.32,1),new No({color:`#1d1d1f`,roughness:.4,metalness:.4}),1024),this.balls.count=0,this.balls.frustumCulled=!1,this.group.add(this.balls),this.group.add(this.debris.mesh),this.debris.onSplash=(e,t,n,r)=>{for(let i=0;i<4;i++)this.emit(`spray`,e,t,n,this.r(-1,1),this.r(2,4)*r,this.r(-1,1),this.r(.5,.9))},this.kindColor=Object.fromEntries(Object.entries(tv).map(([e,t])=>[e,new U(t.color)]))}setViewport(e,t){this.material.uniforms.uScale.value=e/(2*Math.tan(t*Math.PI/360))}setSurface(e){this.debris.surface=e}pick(e){return e[Math.floor(this.rng()*e.length)]}r(e,t){return e+(t-e)*this.rng()}emit(e,t,n,r,i,a,o,s){let c;c=this.count<ev?this.count++:Math.floor(this.rng()*ev),this.pos[c*3]=t,this.pos[c*3+1]=n,this.pos[c*3+2]=r,this.vel[c*3]=i,this.vel[c*3+1]=a,this.vel[c*3+2]=o,this.life[c]=s,this.age[c]=0,this.kind[c]=e}handle(e){switch(e.type){case`keg`:{let t=this.debris.surface(e.x,e.z);if(e.kind===`drop`){for(let n=0;n<6;n++)this.emit(`spray`,e.x+this.r(-.4,.4),t+.2,e.z+this.r(-.4,.4),this.r(-1.5,1.5),this.r(1,3),this.r(-1.5,1.5),.6);break}this.emit(`flash`,e.x,t+1,e.z,0,0,0,.2);for(let n=0;n<5;n++)this.emit(`fireball`,e.x+this.r(-1.5,1.5),t+this.r(.5,2.5),e.z+this.r(-1.5,1.5),this.r(-2,2),this.r(2,5),this.r(-2,2),this.r(.4,.7));for(let n=0;n<70;n++){let n=this.rng()*Math.PI*2,r=this.r(.5,4);this.emit(`spray`,e.x+Math.cos(n)*this.r(0,2),t+.5,e.z+Math.sin(n)*this.r(0,2),Math.cos(n)*r,this.r(8,18),Math.sin(n)*r,this.r(1.2,2.2))}for(let n=0;n<14;n++)this.emit(`mist`,e.x+this.r(-3,3),t+this.r(1,6),e.z+this.r(-3,3),this.r(-1,1),this.r(1,3),this.r(-1,1),this.r(2,3.5));for(let n=0;n<10;n++)this.emit(`darkSmoke`,e.x+this.r(-1,1),t+this.r(1,3),e.z+this.r(-1,1),this.r(-1.5,1.5),this.r(1.5,3),this.r(-1.5,1.5),this.r(3,5));for(let n=0;n<26;n++)this.emit(`splinter`,e.x,t+1,e.z,this.r(-8,8),this.r(4,14),this.r(-8,8),this.r(1,2));break}case`snipe`:{let t=e.tx-e.x,n=e.tz-e.z,r=Math.hypot(t,n)||1;this.emit(`flash`,e.x+t/r*1.2,e.y,e.z+n/r*1.2,0,0,0,.08);for(let i=0;i<4;i++)this.emit(`smoke`,e.x+t/r*1.5,e.y+this.r(-.2,.2),e.z+n/r*1.5,t/r*this.r(1,3),this.r(0,.6),n/r*this.r(1,3),this.r(1.2,2));if(!e.hit)for(let t=0;t<3;t++)this.emit(`spray`,e.tx+this.r(-3,3),this.debris.surface?this.debris.surface(e.tx,e.tz):0,e.tz+this.r(-3,3),0,this.r(1,2),0,.5);break}case`muzzle`:{let t=2.5,n=e.x+e.dirX*t,r=e.z+e.dirZ*t;this.emit(`flash`,n,e.y,r,e.dirX*4,0,e.dirZ*4,.14);for(let t=0;t<9;t++){let t=this.r(2,9);this.emit(`smoke`,n+this.r(-.6,.6),e.y+this.r(-.3,.5),r+this.r(-.6,.6),e.dirX*t+this.r(-1,1),this.r(.2,1.4),e.dirZ*t+this.r(-1,1),this.r(2.2,4))}break}case`splash`:{let t=e.ammo===`grape`?.45:1;for(let n=0;n<14*t;n++)this.emit(`spray`,e.x+this.r(-.4,.4),e.y,e.z+this.r(-.4,.4),this.r(-2,2)*t,this.r(5,11)*t,this.r(-2,2)*t,this.r(.8,1.4));this.emit(`mist`,e.x,e.y+.5,e.z,0,1,0,1.4*t);break}case`hit`:{let t=e.ammo===`grape`?.35:e.ammo===`chain`?.6:1,n=e.dirX??0,r=e.dirZ??0;if(e.zone===`hull`){this.emit(`flash`,e.x,e.y,e.z,0,0,0,.12),t>.5&&(this.emit(`fireball`,e.x,e.y,e.z,n*2,.6,r*2,.35),this.emit(`fireball`,e.x-n,e.y+.4,e.z-r,-n*3,1,-r*3,.28));for(let i=0;i<24*t+4;i++){let t=this.rng()<.4?-.7:1,i=this.r(3,11)*t;this.emit(`splinter`,e.x,e.y,e.z,n*i+this.r(-4,4),this.r(2,10),r*i+this.r(-4,4),this.r(.9,1.8))}for(let i=0;i<10*t;i++)this.emit(`ember`,e.x,e.y,e.z,this.r(-5,5)+n*3,this.r(2,7),this.r(-5,5)+r*3,this.r(.4,1.1));for(let t=0;t<5;t++)this.emit(`dust`,e.x+this.r(-.5,.5),e.y+this.r(-.3,.5),e.z+this.r(-.5,.5),this.r(-1.5,1.5)-n*1.5,this.r(.3,1.6),this.r(-1.5,1.5)-r*1.5,this.r(1.2,2.4));for(let t=0;t<4;t++)this.emit(`darkSmoke`,e.x,e.y,e.z,this.r(-1,1),this.r(.5,2),this.r(-1,1),this.r(2,3.5));let i=Math.round(7*t+this.rng()*2);for(let t=0;t<i;t++){let t=this.rng()<.45?-.6:1,i=this.r(3,9)*t,a=this.rng()<.5;this.debris.spawn({x:e.x,y:e.y,z:e.z,vx:n*i+this.r(-3.5,3.5),vy:this.r(3,10),vz:r*i+this.r(-3.5,3.5),sx:this.r(.12,.28),sy:this.r(.05,.1),sz:a?this.r(.8,1.6):this.r(.3,.7),color:this.rng()<.2?this.pick($0):this.pick(Q0),spin:14},this.rng)}}else{for(let t=0;t<14;t++)this.emit(`canvas`,e.x,e.y,e.z,this.r(-3,3)+n*2,this.r(-1,2.5),this.r(-3,3)+r*2,this.r(1.8,3.5));for(let n=0;n<6*t;n++)this.emit(`splinter`,e.x,e.y,e.z,this.r(-4,4),this.r(0,4),this.r(-4,4),this.r(.8,1.4));this.emit(`dust`,e.x,e.y,e.z,n,.2,r,1.2),this.rng()<.55*t+(e.ammo===`chain`?.4:0)&&this.debris.spawn({x:e.x,y:e.y,z:e.z,vx:n*2+this.r(-2,2),vy:this.r(0,3),vz:r*2+this.r(-2,2),sx:this.r(.12,.2),sy:this.r(.12,.2),sz:this.r(.8,2.2),color:`#8a5a34`,spin:6},this.rng)}break}}}smolder(e,t,n,r,i,a){if(i<=0){this.smolderAcc.delete(e);return}let o=(this.smolderAcc.get(e)??0)+a*(2+i*14);for(;o>=1;){--o;let e=this.r(-1.5,1.5),a=this.r(-2.5,2.5);this.emit(i>.5?`soot`:`darkSmoke`,t+e,n,r+a,this.r(-.4,.4),this.r(1.2,2.6),this.r(-.4,.4),this.r(3,6)),i>.55&&this.rng()<i&&(this.emit(`fire`,t+e*.5,n-.3,r+a*.5,this.r(-.3,.3),this.r(1,2.4),this.r(-.3,.3),this.r(.4,.8)),this.rng()<.3&&this.emit(`ember`,t+e*.5,n,r+a*.5,this.r(-1,1),this.r(2,5),this.r(-1,1),this.r(.6,1.4)))}this.smolderAcc.set(e,o)}wreck(e,t,n){for(let r=0;r<22;r++){let r=this.r(0,Math.PI*2),i=this.r(0,n*.6),a=this.rng(),o=a<.15,s=a>.9;this.debris.spawn({x:e+Math.cos(r)*i,y:0,z:t+Math.sin(r)*i,vx:Math.cos(r)*this.r(.2,1.2),vy:0,vz:Math.sin(r)*this.r(.2,1.2),sx:o?.55:s?.9:this.r(.15,.4),sy:o?.55:s?.8:this.r(.08,.15),sz:o?.6:s?.9:this.r(.8,3),color:s?`#a07a4c`:o?`#6b4428`:this.pick(Q0),float:this.r(20,40),afloat:!0,spin:1},this.rng)}for(let n=0;n<6;n++)this.emit(`soot`,e+this.r(-3,3),.5,t+this.r(-3,3),this.r(-.5,.5),this.r(1,2),this.r(-.5,.5),this.r(4,7))}update(e,t){this.debris.update(e);let n=0;for(let t=0;t<this.count;t++){if(this.age[t]+=e,this.age[t]>=this.life[t])continue;let r=tv[this.kind[t]],i=Math.exp(-r.drag*e);this.vel[t*3]*=i,this.vel[t*3+1]=this.vel[t*3+1]*i-9.81*r.gravity*e,this.vel[t*3+2]*=i,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e,n!==t&&(this.pos.copyWithin(n*3,t*3,t*3+3),this.vel.copyWithin(n*3,t*3,t*3+3),this.age[n]=this.age[t],this.life[n]=this.life[t],this.kind[n]=this.kind[t]);let a=this.age[n]/this.life[n],o=tv[this.kind[n]];this.sizeAttr.array[n]=o.size0+(o.size1-o.size0)*Math.sqrt(a),this.alphaAttr.array[n]=o.alpha*(1-a)*Math.min(1,(1-a)*3);let s=this.kindColor[this.kind[n]];this.colorAttr.array.set([s.r,s.g,s.b],n*3),this.hardAttr.array[n]=o.hard,n++}this.count=n,this.group.children[0].geometry.setDrawRange(0,n);for(let e of[this.posAttr,this.sizeAttr,this.alphaAttr,this.colorAttr,this.hardAttr])e.clearUpdateRanges(),e.addUpdateRange(0,n*e.itemSize),e.needsUpdate=!0;let r=0;for(let e of t)e.delay>0||r>=1024||(this.tmp.makeTranslation(e.x,e.y,e.z),this.balls.setMatrixAt(r++,this.tmp));this.balls.count=r,this.balls.instanceMatrix.needsUpdate=!0}};function av(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new jr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ov(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ov(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ov(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new _r(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var sv=class{list=[];add(e,t,n,r=0,i){let a=e.index?e.toNonIndexed():e;a!==e&&e.dispose(),n&&a.applyMatrix4(n);for(let e of Object.keys(a.attributes))e!==`position`&&a.deleteAttribute(e);let o=new U(t),s=a.attributes.position.count,c=new Float32Array(s*3);for(let e=0;e<s;e+=3){let t=1+(r&&i?(i()*2-1)*r:0);for(let n=0;n<3&&e+n<s;n++)c.set([o.r*t,o.g*t,o.b*t],(e+n)*3)}a.setAttribute(`color`,new _r(c,3)),this.list.push(a)}box(e,t,n,r,i,a,o,s=0){this.add(new Gi(e,t,n),r,Z(i,a,o,s))}push(e){this.list.push(e)}build(){if(!this.list.length)return null;let e=av(this.list);return e.computeVertexNormals(),e}};function Z(e,t,n,r=0,i=1){let a=typeof i==`number`?new V(i,i,i):i;return new H().compose(new V(e,t,n),new jt().setFromAxisAngle(new V(0,1,0),r),a)}function cv(e,t,n){let r=new po(new Oa([new B(-e/2,0),new B(e/2,0),new B(0,n)]),{depth:t,bevelEnabled:!1});return r.translate(0,0,-t/2),r}var lv=class e{parts;m;constructor(e,t,n,r,i){this.parts=e,this.m=Z(t,n,r,i)}add(e,t,n=new H,r=0,i){this.parts.add(e,t,this.m.clone().multiply(n),r,i)}box(e,t,n,r,i,a,o,s=0){this.add(new Gi(e,t,n),r,Z(i,a,o,s))}cyl(e,t,n,r,i,a,o,s){this.add(new Ji(e,t,n,r),i,Z(a,o,s))}on(t){let n=new e(t,0,0,0,0);return n.m.copy(this.m),n}},uv=[`#f1ead8`,`#e8d6b0`,`#f3e2c4`,`#dfe6e2`,`#f0d3b2`,`#e7c9a0`,`#d9e4ea`,`#f2dcc8`],dv=[`#b5532f`,`#a3462a`,`#c0663b`,`#8f3f2a`,`#6b5a48`,`#7a4a33`],fv=[`#2f5d8c`,`#3e6b3a`,`#8f3f2a`,`#5b4a7a`,`#2a6b6b`],pv=`#4a3020`,mv=`#b9b0a0`,hv=`#8e877a`,gv=`#c9b27a`,_v=`#8a6440`,vv=`#5a3a22`,yv=`#3a4a5a`,bv=`#ffd27a`,xv=0;function Sv(e,t,n,r,i,a,o){e.box(.08,.95,.8,`#efe8da`,n,r,i),e.box(.06,.78,.64,yv,n+.03,r,i);for(let t of[-1,1])e.box(.05,.86,.36,a,n+.08,r,i+t*.6);if(o){e.box(.26,.18,.8,vv,n+.14,r-.58,i),e.box(.22,.14,.7,`#4f8631`,n+.16,r-.44,i);for(let t of[-.25,0,.25])e.box(.12,.1,.12,t?`#d2453a`:`#f2c84b`,n+.2,r-.34,i+t)}t&&xv++*7%10<7&&t.box(.04,.62,.52,bv,n+.07,r,i)}function Cv(e,t,n,r,i,a,o,s=Y(o,3.6,5.5),c=Y(o,4.5,7),l=o()<.3?2:1){let u=new lv(e,n,r,i,a),d=t?u.on(t):null,f=2.8*l,p=uv[Math.floor(o()*uv.length)],m=dv[Math.floor(o()*dv.length)],h=fv[Math.floor(o()*fv.length)],g=o()<.35;if(u.box(s+.3,1.6,c+.3,hv,0,-.55,0),u.add(new Gi(s,f,c),p,Z(0,f/2+.2,0),.02,o),g){for(let e of[-1,1])u.box(s+.04,.16,.16,pv,0,.3,e*(c/2+.02)),u.box(.16,f,.16,pv,s/2+.02,f/2+.2,e*(c/2-.08)),u.box(.16,f,.16,pv,-s/2-.02,f/2+.2,e*(c/2-.08));u.box(.06,.16,c,pv,s/2+.03,1.6,0),l>1&&u.box(.06,.18,c,pv,s/2+.03,3,0)}let _=s*.45;u.add(cv(s+.7,c+.6,_),m,Z(0,f+.2,0),.04,o),u.box(.2,.2,c+.7,`#5a3426`,0,f+.2+_,0);let v=(o()<.5?-1:1)*c*.3;u.box(.7,_+1.2,.7,mv,-s*.18,f+_*.5+.6,v),u.box(.85,.15,.85,hv,-s*.18,f+_+1.25,v);let y=s/2;u.box(.1,1.95,1.1,`#efe8da`,y+.02,1.15,0),u.box(.08,1.75,.9,vv,y+.05,1.07,0),u.box(.5,.2,1.3,mv,y+.25,.1,0),d&&d.add(new vo(.42,0),bv,Z(y+.7,2.1,.8));let b=o()<.5;for(let e of[-1,1]){Sv(u,d,y,1.5,e*c*.3,h,b);for(let t=1;t<l;t++)Sv(u,d,y,1.5+2.8*t,e*c*.3,h,b);l>1&&Sv(u,d,y,4.3,0,h,!1)}for(let n of[-1,1]){let r=new lv(e,0,0,0,0);r.m.copy(u.m).multiply(Z(0,0,c/2*n,n*-Math.PI/2)),Sv(r,d?r.on(t):null,0,1.5,0,h,!1)}let x=o();if(x<.3){u.box(1.6,.12,c*.7,m,y+.8,2.45,0);for(let e of[-1,1])u.box(.14,2.3,.14,pv,y+1.5,1.2,e*c*.32)}else if(x<.55){let e=c/2+1.6;for(let t=-2;t<=2;t++)u.box(.1,.9,.1,`#e8e0cc`,y-1+t*.9,.45,e+1.4);u.box(4.2,.08,.06,`#e8e0cc`,y-1,.75,e+1.4),u.box(1.2,.5,1.2,`#4f8631`,y-1.6,.25,e+.4)}else for(let e of[0,1])u.cyl(.32,.32,.8,8,`#8b5e36`,y+.9,.4,c*.4-e*.7)}function wv(e,t,n,r,i,a){let o=new lv(e,t,n,r,i),s=Y(a,3,4.2),c=s*1.25;for(let e of[-1,1])for(let t of[-1,1])o.box(.22,1.4,.22,pv,e*(s/2-.2),.1,t*(c/2-.2));o.box(s+.4,.15,c+.4,_v,0,.6,0),o.add(new Gi(s,2.2,c),`#8a6440`,Z(0,1.75,0),.05,a);for(let e=-2;e<=2;e++)o.box(.04,2.1,.06,`#6a4a2e`,s/2+.01,1.75,e*c*.2);o.add(cv(s+1.4,c+1.2,2.3),gv,Z(0,2.85,0),.06,a),o.box(.18,.18,c+1.3,`#7a5a3a`,0,5.15,0),o.box(.06,1.5,.9,`#2a1a10`,s/2+.03,1.5,0),o.box(.8,.12,1.2,_v,s/2+.45,.62,0)}function Tv(e,t,n,r,i){let a=new lv(e,n,r,i,0);a.cyl(.09,.12,3.2,6,`#2b2b2e`,0,1.6,0),a.box(.5,.08,.5,`#2b2b2e`,0,3.25,0),a.add(new Yi(.38,.35,4),`#2b2b2e`,Z(0,3.75,0,Math.PI/4)),t&&a.on(t).box(.36,.42,.36,bv,0,3.45,0)}function Ev(e,t,n,r,i,a){let o=new lv(e,t,n,r,i),s=[`#c0392b`,`#2f5d8c`,`#3e6b3a`,`#d9a630`][Math.floor(a()*4)];o.box(1.2,.9,2.6,_v,0,.45,0);for(let e of[-1,1])for(let t of[-1,1])o.box(.1,2.4,.1,pv,e*.7,1.2,t*1.3);for(let e=0;e<5;e++)o.box(1.7,.08,.56,e%2?`#f1ead8`:s,.1,2.45-e%2*.02,-1.12+e*.56,0);let c=[`#d2453a`,`#f2c84b`,`#6f9d3b`,`#c08a55`,`#e6dcc2`];for(let e=0;e<4;e++)o.box(.35,.3,.45,c[Math.floor(a()*c.length)],0,1.05,-.9+e*.6)}function Dv(e,t,n,r){let i=new lv(e,t,n,r,0);i.add(new Ji(1,1.1,1,10),mv,Z(0,.5,0)),i.add(new Ji(.8,.8,.1,10),`#1f2a33`,Z(0,1,0));for(let e of[-1,1])i.box(.14,2.2,.14,pv,e*.9,1.6,0);i.add(cv(2.4,1.6,.8).rotateY(Math.PI/2),dv[0],Z(0,2.7,0)),i.box(.3,.3,.3,`#6a4428`,0,1.6,0)}function Ov(e,t,n,r,i,a){let o=new lv(e,t,n,r,i);o.box(7.3,1.4,11.3,hv,0,-.5,0),o.add(new Gi(7,5,11),`#b9a27e`,Z(0,2.6,0),.03,a),o.add(cv(7.8,11.6,3),`#7a4a33`,Z(0,5.1,0),.04,a),o.box(.1,3.2,3.2,vv,3.55,1.7,0),o.box(.12,3.3,.12,`#3b2616`,3.6,1.7,0),o.box(.1,1.2,1.4,yv,3.55,4.1,0),o.box(1.8,.25,.25,pv,4.3,5.3,0),o.box(.04,2,.04,`#3b2a1a`,5.1,4.2,0);for(let e=0;e<3;e++)o.box(1,.9,1,e%2?`#a57d50`:`#9c7447`,4.6,.45+(e===2?.9:0),-2.5+e%2*1.1)}function kv(e,t,n,r,i){let a=new lv(e,t,n,r,i);a.cyl(.35,.45,5,8,pv,0,2.5,0),a.box(.3,.3,6,`#5a3a22`,0,4.9,2),a.box(.04,3,.04,`#3b2a1a`,0,3.4,4.8),a.box(.8,.6,.8,`#9c7447`,0,1.6,4.8)}function Av(e,t,n,r,i,a=12){for(let o=0;o<a;o++){let s=o/a*Math.PI*2;e.add(new Gi(1.1,.9,.6),mv,Z(t+Math.cos(s)*i,n,r+Math.sin(s)*i,-s+Math.PI/2))}}function jv(e,t,n,r){let i=new lv(e,t,n,r,0);i.box(3,11,3,`#f1ead8`,0,5,0),i.box(3.3,.35,3.3,hv,0,8.4,0);for(let[e,t]of[[1.52,0],[-1.52,0],[0,1.52],[0,-1.52]])i.box(e?.06:1,1.6,t?.06:1,`#2a2a2e`,e,9.6,t),i.add(new Ji(.55,.55,.08,12).rotateZ(e?Math.PI/2:0).rotateX(t?Math.PI/2:0),`#f4f1ea`,Z(e*1.02,7.2,t*1.02));i.add(new Yi(2.4,4,4),`#8f3f2a`,Z(0,12.5,0,Math.PI/4)),i.box(.12,1.4,.12,`#d9a630`,0,15.1,0),i.box(.12,.12,.7,`#d9a630`,0,15.3,0)}function Mv(e,t,n,r,i,a){let o=new lv(e,t,n,r,i),s=[`#e6dcc2`,`#d8cdb0`,`#c9b98f`][Math.floor(a()*3)];o.add(cv(3.2,3.6,2.2),s,Z(0,0,0),.04,a);for(let e of[-1,1])o.box(.1,2.4,.1,pv,0,1.1,e*1.85);o.box(.05,1.6,1.1,`#5a4a36`,1,.75,0)}function Nv(e,t,n,r,i){let a=new lv(e,n,r,i,0);for(let e=0;e<8;e++){let t=e/8*Math.PI*2;a.add(new Zi(.32,0),`#8d857a`,Z(+Math.cos(t),.15,+Math.sin(t)))}for(let e=0;e<3;e++)a.add(new Ji(.12,.12,1.4,5).rotateZ(Math.PI/2),`#4a3020`,Z(0,.25,0,e*1.05));for(let e of[-1,1])a.box(.1,1.6,.1,pv,e*1.3,.8,0);a.box(2.8,.08,.08,pv,0,1.6,0),t&&a.on(t).add(new vo(.55,0),`#ff9a3c`,Z(0,.45,0))}function Pv(e,t,n,r,i,a){let o=Math.max(2,Math.round(Math.hypot(r-t,i-n)/.55));for(let s=0;s<=o;s++){let c=t+(r-t)*s/o,l=n+(i-n)*s/o,u=2.4+s*37%5*.12;e.add(new Ji(.16,.22,u,5),`#6a4a2e`,Z(c,a(c,l)+u/2-.3,l)),e.add(new Yi(.16,.5,5),`#5a3a22`,Z(c,a(c,l)+u-.05,l))}}function Fv(e,t,n,r,i){let a=new lv(e,t,n,r,i),o=new xo(1,12,6,0,Math.PI*2,0,Math.PI/2);a.add(o,X.hullMid,new H().compose(new V(0,.8,0),new jt().setFromEuler(new dn(0,0,1.25)),new V(2.2,1.6,7))),a.box(.3,.3,13,X.hullDark,-1.3,2.6,0);for(let e=-2;e<=2;e++)a.box(.16,3,.16,`#6a4428`,1.6,1.4,e*2.6);a.box(.2,.1,11,`#8a6440`,1.6,2.4,0)}function Iv(e,t,n,r,i){let a=new lv(e,t,n,r,i);a.box(1.4,.4,.9,`#5a3a22`,0,.45,0);for(let e of[-1,1])a.add(new Ji(.4,.4,.12,8).rotateX(Math.PI/2),`#3b2616`,Z(-.2,.4,e*.55));a.add(new Ji(.17,.24,2.1,10).rotateZ(-Math.PI/2),`#2a2a2e`,Z(.5,.8,0))}function Lv(e,t,n,r){for(let i=0;i<3;i++){let a=3-i;for(let o=0;o<a;o++)for(let s=0;s<a;s++)e.add(new xo(.17,6,4),`#1d1d20`,Z(t+(o-(a-1)/2)*.33,n+.17+i*.27,r+(s-(a-1)/2)*.33))}}function Rv(e,t,n,r,i){e.box(1.1,.1,.1,pv,t+.55,n+.5,r),e.box(.08,.7,.9,i,t+.95,n,r)}function zv(e,t,n){e.box(8.3,1.6,12.3,hv,0,-.55,0),e.add(new Gi(8,3,12),`#f3e2c4`,Z(0,1.7,0),.02,n),e.add(new Gi(8.6,3,12.6),`#e8d6b0`,Z(.3,4.7,0),.02,n);for(let t=-3;t<=3;t++)e.box(.16,6,.16,pv,4.62,3.2,t*2);e.box(.12,.2,12.6,pv,4.62,3.2,0),e.add(cv(9.6,13.4,4),`#8f3f2a`,Z(.3,6.2,0),.04,n),e.box(.22,.22,13.5,`#5a3426`,.3,10.2,0);for(let t of[-4,4])e.box(1,5.5,1,mv,-2.2,7.8,t),e.box(1.2,.2,1.2,hv,-2.2,10.6,t);e.box(.12,2.3,1.6,vv,4.1,1.35,0);for(let n of[-4,-2,2,4])Sv(e,t,4,1.8,n,`#3e6b3a`,!1),Sv(e,t,4.6,4.8,n,`#3e6b3a`,n===2||n===-2);if(Rv(e,4.7,3,1.4,`#c0392b`),t)for(let e of[-1.2,1.2])t.add(new vo(.45,0),bv,Z(5,2.4,e));for(let t of[-4,4]){e.box(1.2,.8,2.4,_v,7,.4,t);for(let n of[-1,1])e.box(.4,.45,2.4,vv,7+n*1.1,.22,t)}for(let t=0;t<4;t++)e.cyl(.4,.4,1,8,`#8b5e36`,5.2,.5,-6+t*.85)}function Bv(e,t,n){e.box(7.3,1.4,13.3,hv,-1,-.5,0),e.add(new Gi(7,4.6,13),`#d9c3a0`,Z(-1,2.4,0),.03,n),e.add(cv(7.8,13.6,3),`#6b5a48`,Z(-1,4.7,0),.04,n),e.box(.1,3.2,3.6,vv,2.55,1.7,-3),e.box(.12,3.3,.12,`#3b2616`,2.6,1.7,-3),Sv(e,t,2.5,2.2,3,`#2f5d8c`,!1);for(let t=0;t<6;t++)e.box(3,.08,.6,t%2?`#f1ead8`:`#2f5d8c`,4.1,3-t%2*.03,.4+t*.6-.3+1.5,0);for(let t of[1.7,5.3])e.box(.12,3,.12,pv,5.5,1.5,t);e.box(1,1,3.6,_v,4.8,.5,3.5),e.box(.05,.5,.05,`#3b2a1a`,4.8,2.4,3.5),e.box(.5,.06,.5,`#c9a54a`,4.8,2.1,3.5);let r=[`#d2453a`,`#f2c84b`,`#6f9d3b`,`#c08a55`];for(let t=0;t<5;t++)e.box(.4,.35,.5,r[t%4],4.8,1.18,2+t*.65);for(let t=0;t<5;t++)e.add(new xo(.42,6,4),`#d8c79a`,Z(3.4,.35,-6+t*.7,0,new V(1,.75,1)));for(let t=0;t<4;t++)e.box(1,.9,1,t%2?`#a57d50`:`#9c7447`,3.6+(t>1?1.05:0),.45,-1.4+t%2*1.05);t&&t.add(new vo(.42,0),bv,Z(5.5,2.9,1.7))}function Vv(e,t,n){e.add(new Gi(6,3,8),`#8e877a`,Z(-1,1.2,0),.06,n),e.add(new xo(1,8,5,0,Math.PI*2,0,Math.PI/2),`#6f9d3b`,Z(-2.5,2.4,0,0,new V(4,2,5.5)),.08,n),e.box(.1,2,1.4,`#1d1510`,2.02,1,0),e.box(.3,.3,2,pv,2.1,2.1,0);for(let t of[-3.5,-.5])e.box(.14,2.4,.14,pv,4.4,1.2,t);e.add(new Gi(2.8,.1,3.6),`#6a4a2e`,new H().compose(new V(3.2,2.3,-2),new jt().setFromEuler(new dn(0,0,-.25)),new V(1,1,1)));for(let t=0;t<6;t++)e.box(.9,.8,.9,t%2?`#7a5a3a`:`#6a4a2e`,3.2+t%3*.3,.4+(t>2?.8:0),-3+t%3);for(let t=0;t<5;t++)e.cyl(.38,.38,.95,8,`#5a3a22`,4.6+t%2*.8,.47,1.5+t*.6);for(let t=0;t<3;t++)e.add(new Ji(.45,.45,1.1,8).rotateX(Math.PI/2),`#8b5e36`,Z(2.8,.45,2.4+t*1.1));t&&(t.add(new vo(.45,0),bv,Z(2.4,2.2,1.2)),t.add(new vo(.35,0),bv,Z(4.4,2,-2)))}function Hv(e,t,n){e.add(new Gi(7,4.2,7),`#a39a8a`,Z(-1,1.9,0),.05,n),e.box(7.6,.4,7.6,hv,-1,4.1,0);for(let t=-3;t<=3;t+=2)for(let n of[-1,1])e.box(.8,.8,.6,mv,-1+t,4.7,n*3.5),e.box(.6,.8,.8,mv,-1+n*3.5,4.7,t);e.box(.12,2.4,1.8,`#3b2616`,2.52,1.2,0);for(let t=0;t<6;t++)e.box(.05,2.3,.05,`#2a2a2e`,2.56,1.2,-.8+t*.32);for(let t of[-2.4,2.4])e.box(.1,.8,.25,`#1d1d20`,2.52,2.6,t);e.cyl(.1,.1,6,5,`#3b2a1a`,-1,7.4,0),e.box(.08,1.3,2.2,X.flag,-1,9.6,1.1);let r=e.parts,i=(t,n)=>new V(t,0,n).applyMatrix4(e.m),a=Math.atan2(-e.m.elements[2],e.m.elements[0]);for(let e of[-2.5,2.5]){let t=i(4.8,e);Iv(r,t.x,t.y,t.z,a)}for(let e of[-4.3,4.3]){let t=i(3.4,e);Lv(r,t.x,t.y,t.z)}e.box(.2,1.6,2.4,`#5a3a22`,3,.8,-5.2);for(let t=0;t<7;t++)e.add(new Ji(.04,.05,1.7,4),`#3b2a1a`,new H().compose(new V(3.15,.9,-6.2+t*.33),new jt().setFromEuler(new dn(0,0,.15)),new V(1,1,1)));t&&t.add(new vo(.4,0),bv,Z(2.9,2.8,1.4))}var Uv={tavern:zv,trader:Bv,smugglers:Vv,arsenal:Hv};function Wv(e,t,n,r,i,a,o,s){let c=new lv(e,r,i,a,o);Uv[n](c,c.on(t),s)}var Gv=new U(`#e9d6a0`),Kv=new U(`#cdb27e`),qv=new U(`#6f9d3b`),Jv=new U(`#4f8631`),Yv=new U(`#8b9a4a`),Xv=new U(`#8d857a`),Zv=new U(`#6a645c`),Qv=new U(`#8a6440`),$v=new U(`#4a3020`),ey=2.7;function ty(e,n=8){let r=Math.ceil((e.bounds*2+800)/n),i=-e.bounds-400,a=new Uint8Array(r*r);for(let t=0;t<r;t++){let o=i+(t+.5)*n;for(let s=0;s<r;s++){let c=Vf(e,i+(s+.5)*n,o);a[t*r+s]=Math.round(At.clamp((c- -24)/28,0,1)*255)}}let s=new ii(a,r,r,D,l);return s.magFilter=o,s.minFilter=o,s.wrapS=s.wrapT=t,s.needsUpdate=!0,{texture:s,origin:i,size:r*n,data:a,n:r,texel:n}}function ny(e){let t=e.radius*1.5,n=At.clamp(e.radius/26,2.6,4.6),r=Math.ceil(t*2/n),i=new Float32Array((r+1)*(r+1)),a=r=>e.x-t+r*n;for(let t=0;t<=r;t++)for(let n=0;n<=r;n++)i[t*(r+1)+n]=Bf(e,a(n),a(t)-e.x+e.z);let o=[],s=[],c=fd(e.noiseSeed,`terrain`),l=new V,u=new V,d=new V,f=new V,p=new V,m=new V,h=(t,n,r)=>{if(Math.max(t.y,n.y,r.y)<-2.5)return;p.subVectors(n,t),m.subVectors(r,t),f.crossVectors(m,p).normalize(),f.y<0&&f.negate();let i=(t.y+n.y+r.y)/3,a=(t.x+n.x+r.x)/3,l=(t.z+n.z+r.z)/3,u=Lf(a/14,l/14,e.noiseSeed+5),d;d=i<.5?Kv:i<2+u*.6?Gv:f.y<.72?f.y<.55?Zv:Xv:i>e.peak*.8+2?Yv:u>.1?Jv:u>-.4?qv:Yv;let h=1+(c()*2-1)*.05;o.push(t.x,t.y,t.z,n.x,n.y,n.z,r.x,r.y,r.z);for(let e=0;e<3;e++)s.push(d.r*h,d.g*h,d.b*h)};for(let o=0;o<r;o++)for(let s=0;s<r;s++){let c=e.z-t+o*n,f=c+n,p=a(s),m=p+n;l.set(p,i[o*(r+1)+s],c),u.set(m,i[o*(r+1)+s+1],c),d.set(p,i[(o+1)*(r+1)+s],f);let g=new V(m,i[(o+1)*(r+1)+s+1],f);(s+o)%2?(h(l.clone(),d.clone(),u.clone()),h(u.clone(),d.clone(),g)):(h(l.clone(),d.clone(),g.clone()),h(l.clone(),g,u.clone()))}let g=new jr;return g.setAttribute(`position`,new W(o,3)),g.setAttribute(`color`,new W(s,3)),g}var ry=null,iy=[];function ay(e,t){let n=t.dock,r=J(n.heading),i=Math.atan2(r.x,r.z),a=n.shoreX+r.x*15,o=n.shoreZ+r.z*15;e.add(new Gi(4.6,.45,42),Qv,Z(a,ey,o,i));for(let t of[-1,1])e.add(new Gi(.3,.3,42),$v,Z(a+r.z*t*2.2,2.35,o-r.x*t*2.2,i));for(let t=0;t<=42;t+=4)for(let i of[-1,1]){let a=n.shoreX+r.x*(t-6)+r.z*i*1.9,o=n.shoreZ+r.z*(t-6)-r.x*i*1.9;e.add(new Ji(.24,.28,8,6),$v,Z(a,-1.0999999999999996,o))}for(let t of[-1,1])e.add(new Ji(.25,.3,.7,6),`#2b2b2e`,Z(n.x-r.x*3+r.z*t*1.6,3.2,n.z-r.z*3-r.x*t*1.6));e.box(1,.9,1,`#9c7447`,n.x-r.x*9+r.z*1.1,3.35,n.z-r.z*9-r.x*1.1,i+.3),e.box(1.2,1,1.2,`#a57d50`,n.x-r.x*11-r.z,3.4000000000000004,n.z-r.z*11+r.x*1,i-.2)}function oy(e,t,n,r,i=1.6,a=1.4,o=[],s=8.5,c=.6){let l=e.dock,u=[],d=J(l.heading+Math.PI);for(let f=0;f<t*25&&u.length<t;f++){let t=J(l.heading+Math.PI+Y(n,-r,r)),f=Y(n,10,e.radius*c),p=l.shoreX+t.x*f+d.x*4,m=l.shoreZ+t.z*f+d.z*4,h=Bf(e,p,m);h<i||Math.abs(Bf(e,p+3,m)-Bf(e,p-3,m))+Math.abs(Bf(e,p,m+3)-Bf(e,p,m-3))>a*3||u.some(e=>Math.hypot(e.x-p,e.z-m)<s)||o.some(e=>Math.hypot(e.x-p,e.z-m)<(e.r??s))||u.push({x:p,y:h,z:m,ry:Math.atan2(l.shoreX-p,l.shoreZ-m)-Math.PI/2})}return u}function sy(e,t,n){ay(e,t);let r=t.dock,i=J(r.heading),a=J(r.heading+Math.PI/2),o=(e,n)=>Math.max(.9,Bf(t,e,n)),s=(e,t)=>Math.atan2(r.shoreX-e,r.shoreZ-t)-Math.PI/2,c=r.shoreX-i.x*9-a.x*14,l=r.shoreZ-i.z*9-a.z*14;Ov(e,c,o(c,l),l,s(c,l),n),kv(e,r.x-i.x*6+a.x*2.6,2.95,r.z-i.z*6+a.z*2.6,Math.atan2(i.x,i.z)+Math.PI/2);let u=r.shoreX-i.x*20+a.x*4,d=r.shoreZ-i.z*20+a.z*4,f=o(u,d);e.add(new Ji(9,9.5,.6,14),`#cdbf9e`,Z(u,f-.15,d),.03,n),Dv(e,u,f,d);for(let t=0;t<4;t++){let i=J(r.heading+Math.PI/2+(t-1.5)*.75),a=u+i.x*6,s=d+i.z*6;Ev(e,a,o(a,s),s,Math.atan2(u-a,d-s)-Math.PI/2,n)}let p=[{x:u,z:d,r:13},{x:c,z:l,r:11}];iy=p;for(let r of oy(t,16,n,1.2,1.6,1.4,p))Cv(e,ry,r.x,r.y,r.z,r.ry,n),p.push({x:r.x,z:r.z,r:8.5});for(let n=0;n<6;n++){let i=J(r.heading+Math.PI+(n-2.5)*.32),a=r.shoreX+i.x*(12+n%2*14),s=r.shoreZ+i.z*(12+n%2*14);Bf(t,a,s)>1.2&&!p.some(e=>Math.hypot(e.x-a,e.z-s)<4)&&Tv(e,ry,a,o(a,s),s)}let[m]=oy(t,1,n,.6,3,1.4,p);m&&(p.push({x:m.x,z:m.z,r:9}),Cv(e,ry,m.x,m.y,m.z,m.ry,n,6,10,2),jv(e,m.x,m.y,m.z));let h=r.shoreX+a.x*26,g=r.shoreZ+a.z*26,_=Math.max(1,Bf(t,h,g));e.add(new Ji(7,8,5,10),`#b9b0a0`,Z(h,_+1.5,g),.04,n),e.add(new Ji(7.4,7.4,.8,10),`#a39a8a`,Z(h,_+4.3,g)),Av(e,h,_+5.1,g,7.1,14),e.add(new Ji(1.6,1.6,1.4,8),`#a39a8a`,Z(h,_+5.2,g)),e.add(new Ji(.12,.12,9,5),`#3b2a1a`,Z(h,_+8.5,g)),e.box(.08,1.4,2.4,`#f4f1ea`,h,_+12.2,g+1.2);for(let t=0;t<4;t++){let n=J(r.heading+(t-1.5)*.35);e.add(new Ji(.22,.3,2.2,6).rotateX(Math.PI/2),`#2a2a2e`,Z(h+n.x*7.2,_+4.6,g+n.z*7.2,Math.atan2(n.x,n.z)))}}function cy(e,t,n,r){ay(e,t);let i=t.dock,a=J(i.heading),o=J(i.heading-Math.PI/2),s=(e,n)=>Math.max(.9,Bf(t,e,n)),c=[{x:i.shoreX,z:i.shoreZ,r:20},{x:i.shoreX-a.x*16,z:i.shoreZ-a.z*16,r:9}],l=oy(t,4,fd(r^t.noiseSeed,`hideout-sites`),1.25,1.5,1.6,c,15,.75),u=[...c,...l.map(e=>({x:e.x,z:e.z,r:11}))];iy=u;for(let r of oy(t,6,n,1,1.4,1.4,u))wv(e,r.x,r.y,r.z,r.ry,n),u.push({x:r.x,z:r.z,r:7});for(let r of oy(t,4,n,1.3,1.4,1.4,u,6))Mv(e,r.x,r.y,r.z,r.ry,n),u.push({x:r.x,z:r.z,r:5});let d=i.shoreX-a.x*16,f=i.shoreZ-a.z*16;Nv(e,ry,d,s(d,f),f);let p=J(i.heading+Math.PI),m=i.shoreX+p.x*t.radius*.62,h=i.shoreZ+p.z*t.radius*.62,g=J(i.heading+Math.PI/2);Pv(e,m-g.x*26,h-g.z*26,m+g.x*26,h+g.z*26,s);let[_]=oy(t,1,n,.5,3,1.4,u);if(_){for(let[t,n]of[[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])e.add(new Ji(.2,.25,9,5),`#6a4428`,Z(_.x+t,_.y+4.5,_.z+n));for(let t of[3,6])e.box(3.2,.12,.12,`#6a4428`,_.x,_.y+t,_.z-1.4),e.box(3.2,.12,.12,`#6a4428`,_.x,_.y+t,_.z+1.4);e.box(4.2,.4,4.2,`#8a6440`,_.x,_.y+9,_.z);for(let t of[-1,1])e.box(4.2,.9,.12,`#7a5a3a`,_.x,_.y+9.6,_.z+t*2.05),e.box(.12,.9,4.2,`#7a5a3a`,_.x+t*2.05,_.y+9.6,_.z);e.add(cv(4.8,4.8,1.8),`#c9b27a`,Z(_.x,_.y+10.6,_.z)),e.add(new Ji(.1,.1,6,5),`#3b2a1a`,Z(_.x,_.y+14,_.z)),e.box(.08,1.3,2.2,X.flag,_.x,_.y+16.3,_.z+1.1)}let v=i.shoreX+o.x*22,y=i.shoreZ+o.z*22;Fv(e,v,Math.max(.9,Bf(t,v,y)),y,Math.atan2(o.x,o.z));let b=i.shoreX+o.x*11-a.x*3,x=i.shoreZ+o.z*11-a.z*3;e.add(new xo(1,8,5,0,Math.PI*2,0,Math.PI/2),`#e6dcc2`,Z(b,s(b,x),x,.7,new V(1.1,.6,2.6)));for(let t=0;t<4;t++)e.add(new Ji(.4,.4,1,8),`#8b5e36`,Z(b+3+t*.9,s(b,x)+.5,x-2+t%2*.8));let S=i.shoreX-o.x*16,C=i.shoreZ-o.z*16;for(let t of[-1,1]){let n=S+o.x*t*2.2,r=C+o.z*t*2.2;Iv(e,n,s(n,r),r,Math.atan2(-a.z,a.x))}return Lv(e,S-a.x*2.5,s(S,C),C-a.z*2.5),l}function ly(e,t,n){ay(e,t);let r=t.dock,i=J(r.heading),a=J(r.heading-Math.PI/2),o=(e,n)=>Math.max(.9,Bf(t,e,n)),s=[{x:r.shoreX,z:r.shoreZ,r:18},{x:r.shoreX-i.x*14,z:r.shoreZ-i.z*14,r:8}];iy=s;for(let r of oy(t,7,n,1.1,1.4,1.5,s))wv(e,r.x,r.y,r.z,r.ry,n),s.push({x:r.x,z:r.z,r:7});for(let r of oy(t,5,n,1.3,1.4,1.5,s,6))Mv(e,r.x,r.y,r.z,r.ry,n),s.push({x:r.x,z:r.z,r:5});let c=r.shoreX-i.x*14,l=r.shoreZ-i.z*14;Nv(e,ry,c,o(c,l),l);let[u]=oy(t,1,n,.5,3,1.5,s);u&&(e.add(new Ji(.16,.22,14,6),`#3b2a1a`,Z(u.x,u.y+7,u.z)),e.box(.08,1.6,2.6,`#141212`,u.x,u.y+13.1,u.z+1.3),e.box(.1,.6,.6,`#b3261e`,u.x,u.y+13.1,u.z+1.3),e.box(1.6,.12,.12,`#3b2a1a`,u.x,u.y+10,u.z));let d=r.shoreX+a.x*20,f=r.shoreZ+a.z*20;Fv(e,d,Math.max(.9,Bf(t,d,f)),f,Math.atan2(a.x,a.z));let p=r.shoreX-a.x*15,m=r.shoreZ-a.z*15;for(let t of[-1,0,1]){let n=p+a.x*t*2.4,r=m+a.z*t*2.4;Iv(e,n,o(n,r),r,Math.atan2(-i.z,i.x))}Lv(e,p-i.x*2.5,o(p,m),m-i.z*2.5);for(let t=0;t<6;t++)e.add(new Ji(.4,.4,1,8),`#6b4a2e`,Z(c+4+t%3*.9,o(c,l)+.5,l+3+Math.floor(t/3)*.9))}function uy(){let e=new sv,t=0,n=0;for(let r=0;r<4;r++){let i=new Ji(.22-r*.03,.28-r*.03,2.2,6).translate(0,1.1,0);e.add(i,r%2?`#7a5a3a`:`#8a6a48`,new H().makeRotationZ(-.08*r).setPosition(t,n,0)),t+=Math.sin(.08*r)*2.2,n+=Math.cos(.08*r)*2.1}for(let r=0;r<7;r++){let i=r/7*Math.PI*2,a=new Yi(.7,4.2,3).rotateZ(-Math.PI/2-.5).translate(2,-.6,0).scale(1,.35,1);e.add(a,r%2?`#3f7d2c`:`#4e9434`,new H().makeRotationY(i).setPosition(t,n,0))}return e.add(new xo(.35,5,4),`#5a3a22`,new H().makeTranslation(t,n-.2,0)),e.build()}var dy=class{group=new kn;sites=[];built=new Map;buildMat;seed=0;setBuildings(e){for(let t of e){if(this.built.has(t))continue;let e=this.sites[Zh.indexOf(t)];if(!e)continue;let n=new sv,r=new sv;Wv(n,r,t,e.x,e.y,e.z,e.ry,fd(this.seed,`building-${t}`));let i=[],a=n.build();if(a){let e=new ti(a,this.buildMat);e.castShadow=e.receiveShadow=!0,i.push(e)}let o=r.build();o&&i.push(new ti(o,this.windowMat));for(let e of i)this.group.add(e);this.built.set(t,i)}}site(e){return this.sites[Zh.indexOf(e)]}windowMat=new No({vertexColors:!0,emissive:`#ffb347`,emissiveIntensity:0,roughness:.6});setNight(e){this.windowMat.emissiveIntensity=3*e,this.windowMat.color.setScalar(.25+.75*e)}constructor(e,t){let n=new No({vertexColors:!0,flatShading:!0,roughness:.95}),r=new No({vertexColors:!0,flatShading:!0,roughness:.85});this.buildMat=r,this.seed=t;let i=[],a=[],o=[];for(let s of e.islands){let e=fd(t^s.noiseSeed,`island-props`),c=new ti(ny(s),n);c.receiveShadow=!0,c.name=`island:${s.name}`,this.group.add(c);let l=new sv,u=new sv;ry=u,iy=[],s.kind===`port`&&sy(l,s,e),s.kind===`lair`&&ly(l,s,e),s.kind===`base`&&(this.sites=cy(l,s,e,t)),ry=null;let d=u.build();d&&this.group.add(new ti(d,this.windowMat));let f=l.build();if(f){let e=new ti(f,r);e.castShadow=e.receiveShadow=!0,this.group.add(e)}let p=Math.round(s.radius*(s.kind===`wild`?.55:.4));for(let t=0,n=0;t<p*12&&n<p;t++){let t=e()*Math.PI*2,r=Math.sqrt(e())*s.radius*1.05,a=s.x+Math.cos(t)*r,o=s.z+Math.sin(t)*r,c=Bf(s,a,o);if(c<1.3||c>s.peak*.75+2||s.dock&&Math.hypot(a-s.dock.shoreX,o-s.dock.shoreZ)<(s.kind===`port`?s.radius*.6:22)||iy.some(e=>Math.hypot(e.x-a,e.z-o)<(e.r??8)))continue;let l=Y(e,.8,1.3);i.push(Z(a,c-.2,o,e()*Math.PI*2,l)),n++}for(let t=0;t<s.radius*.5;t++){let t=e()*Math.PI*2,n=Math.sqrt(e())*s.radius*1.1,r=s.x+Math.cos(t)*n,i=s.z+Math.sin(t)*n,c=Bf(s,r,i);c<-.8||iy.some(e=>Math.hypot(e.x-r,e.z-i)<(e.r??8)-1)||s.dock&&Math.hypot(r-s.dock.x,i-s.dock.z)<46||(c<1.5||e()<.35?a.push(Z(r,c-.3,i,e()*6,new V(Y(e,.8,2.4),Y(e,.6,1.6),Y(e,.8,2.2)))):o.push(Z(r,c,i,e()*6,Y(e,.9,1.8))))}}let s=(e,t,n,r)=>{let i=new pi(e,t,Math.max(1,n.length));n.forEach((e,t)=>i.setMatrixAt(t,e)),i.count=n.length,i.castShadow=r,i.receiveShadow=!0,i.computeBoundingSphere(),this.group.add(i)};s(uy(),r,i,!0),s(new Zi(1,0),new No({color:`#8d857a`,flatShading:!0,roughness:1}),a,!1),s(new go(1,0).translate(0,.6,0),new No({color:`#4c7f2e`,flatShading:!0,roughness:1}),o,!1)}},fy=`
#define MAX_WAVES 8
uniform vec4 uWaves[MAX_WAVES];   // dir.x, dir.z, k, steepness
uniform float uPhases[MAX_WAVES]; // wrapped k*c*t + phase0
uniform int uWaveCount;

// Hull water exclusion: inside each hull's footprint the water may not rise above that ship's
// own waterline plane, so short waves never poke through the deck.
#define MAX_HULLS 4
uniform vec4 uHullA[MAX_HULLS]; // pos.x, pos.z, fwd.x, fwd.z
uniform vec4 uHullB[MAX_HULLS]; // heave, tan(pitch) (+ = bow up), tan(roll) (+ = starboard down), speed01
uniform vec2 uHullC[MAX_HULLS]; // half length, half beam
uniform int uHullCount;

varying vec3 vWorldPos;
varying vec2 vGrid;      // undisplaced world xz (foam / wake / ripples are anchored here)
varying vec3 vNormal;
varying float vJacobian; // < 1 where the surface is compressed (crests) -> foam
varying float vHeight;
varying float vHullEdge; // ~1 in a band just outside the hull (bow wave / hull foam)

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec2 p = wp.xz;
  vec3 disp = vec3(0.0);
  vec3 T = vec3(1.0, 0.0, 0.0);
  vec3 B = vec3(0.0, 0.0, 1.0);
  float jxx = 0.0, jzz = 0.0, jxz = 0.0;

  for (int i = 0; i < MAX_WAVES; i++) {
    if (i >= uWaveCount) break;
    vec4 w = uWaves[i];
    vec2 d = w.xy;
    float k = w.z;
    float s = w.w;
    float a = s / k;
    float f = k * dot(d, p) - uPhases[i];
    float sf = sin(f);
    float cf = cos(f);
    disp += vec3(d.x * a * cf, a * sf, d.y * a * cf);
    T += vec3(-d.x * d.x * s * sf, d.x * s * cf, -d.x * d.y * s * sf);
    B += vec3(-d.x * d.y * s * sf, d.y * s * cf, -d.y * d.y * s * sf);
    jxx += d.x * d.x * s * sf;
    jzz += d.y * d.y * s * sf;
    jxz += d.x * d.y * s * sf;
  }

  vec3 world = vec3(p.x + disp.x, disp.y, p.y + disp.z);
  vec3 n = normalize(cross(B, T));

  // --- Hull masks (superellipse footprint, power 4 so the transom corners are covered) ---
  vHullEdge = 0.0;
  for (int h = 0; h < MAX_HULLS; h++) {
    if (h >= uHullCount) break;
    vec4 A = uHullA[h];
    vec4 Bh = uHullB[h];
    vec2 half_ = uHullC[h];
    vec2 fwd = A.zw;
    vec2 rel = world.xz - A.xy;
    vec2 right = vec2(-fwd.y, fwd.x); // starboard
    float along = dot(rel, fwd);
    float across = dot(rel, right);
    vec2 q = abs(vec2(along / half_.x, across / half_.y));
    if (q.x > 1.6 || q.y > 1.6) continue;
    float e = pow(pow(q.x, 4.0) + pow(q.y, 4.0), 0.25);
    float mask = 1.0 - smoothstep(1.0, 1.45, e);
    float limit = Bh.x + along * Bh.y - across * Bh.z + 0.15;
    float over = max(world.y - limit, 0.0);
    world.y -= over * mask;
    n = normalize(mix(n, vec3(0.0, 1.0, 0.0), mask * clamp(over, 0.0, 1.0)));
    float edge = exp(-pow((e - 1.04) / 0.09, 2.0)) * (0.35 + 0.65 * smoothstep(-0.2, 0.9, along / half_.x));
    vHullEdge = max(vHullEdge, edge * (0.1 + 0.55 * Bh.w));
  }

  vWorldPos = world;
  vGrid = p;
  vNormal = n;
  vJacobian = (1.0 - jxx) * (1.0 - jzz) - jxz * jxz;
  vHeight = disp.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.0);
}
`,py=`
#define MAX_WAKE 64
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uDeepColor;
uniform vec3 uScatterColor;
uniform vec3 uFoamColor;
uniform vec3 uHorizonColor;
uniform vec3 uZenithColor;
uniform float uTime;       // wrapped, for detail scrolling / foam drift only
uniform float uMaxHeight;
uniform vec2 uWindDir;     // downwind unit vector (xz)
uniform vec4 uWake[MAX_WAKE]; // x, z, age01, strength
uniform vec2 uWakeDir[MAX_WAKE]; // direction of travel at each point
uniform float uFogNear;
uniform float uFogFar;
uniform sampler2D uDetail;  // RG slope, A height (tileable, see detailNormals.ts)
uniform float uDetailStrength;
uniform sampler2D uBed;     // sea-bed height, R = (h - BED_MIN) / BED_RANGE (see render/islands.ts)
uniform vec4 uBedMap;       // origin.x, origin.z, size, 0
uniform vec2 uBedRange;     // BED_MIN, BED_RANGE
uniform vec3 uShallowColor;
uniform vec3 uSandColor;

varying vec3 vWorldPos;
varying vec2 vGrid;
varying vec3 vNormal;
varying float vJacobian;
varying float vHeight;
varying float vHullEdge;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; }
  return s;
}

mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

void main() {
  vec3 toCam = cameraPosition - vWorldPos;
  float dist = length(toCam);
  vec3 V = toCam / dist;

  // Three scrolling layers of the detail texture at different scales and headings: small chop
  // riding on the swell. Different tile sizes and rotations hide the repeat.
  vec2 wd = uWindDir;
  vec2 uv1 = vGrid / 23.0 + wd * uTime * 0.045;
  vec2 uv2 = rot(1.1) * vGrid / 9.7 + rot(0.5) * wd * uTime * 0.09;
  vec2 uv3 = rot(-0.7) * vGrid / 4.1 + rot(-0.4) * wd * uTime * 0.16;
  vec4 d1 = texture2D(uDetail, uv1);
  vec4 d2 = texture2D(uDetail, uv2);
  vec4 d3 = texture2D(uDetail, uv3);
  vec2 slope = (d1.rg - 0.5) * 1.0 + rot(-1.1) * (d2.rg - 0.5) * 0.8 + rot(0.7) * (d3.rg - 0.5) * 0.6;
  float detailFade = 1.0 - smoothstep(150.0, 420.0, dist) * 0.7;
  vec3 N = normalize(normalize(vNormal) + vec3(-slope.x, 0.0, -slope.y) * uDetailStrength * detailFade);
  float detailH = d1.a * 0.5 + d2.a * 0.3 + d3.a * 0.2; // 0..1

  vec3 L = normalize(uSunDir);
  float NdotV = max(dot(N, V), 0.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);

  vec3 R = reflect(-V, N);
  vec3 sky = mix(uHorizonColor, uZenithColor, pow(clamp(R.y, 0.0, 1.0), 0.6));

  // Body colour: deep blue in troughs, bright teal where light scatters through crests.
  float crest = clamp(vHeight / max(uMaxHeight, 0.001) * 0.5 + 0.5, 0.0, 1.0);
  float wrap = dot(N, L) * 0.5 + 0.5;
  float backLit = pow(max(dot(V, -L + vec3(0.0, 0.6, 0.0)), 0.0), 3.0) * 0.4;
  vec3 body = mix(uDeepColor, uScatterColor, clamp(pow(crest, 1.6) * 0.9 + backLit, 0.0, 1.0));
  body *= 0.55 + 0.6 * wrap;

  // Shallows: the sea bed shows through as turquoise over sand near the islands.
  vec2 bedUv = (vGrid - uBedMap.xy) / uBedMap.z;
  float bedH = texture2D(uBed, bedUv).r * uBedRange.y + uBedRange.x;
  float depth = max(-bedH, 0.0);
  float shallow = smoothstep(16.0, 1.0, depth);
  body = mix(body, uShallowColor * (0.75 + 0.35 * wrap), shallow * 0.85);
  body = mix(body, uSandColor * (0.8 + 0.3 * wrap), smoothstep(3.5, 0.2, depth) * 0.7);

  vec3 col = mix(body, sky, fresnel * (1.0 - shallow * 0.45));

  // Sun glint: tight core + soft sheen.
  float rl = max(dot(R, L), 0.0);
  col += uSunColor * (pow(rl, 720.0) * 4.0 + pow(rl, 64.0) * 0.1);

  // --- Foam ---
  vec2 drift = uWindDir * uTime * 0.6;
  float n = fbm(vGrid * 0.22 - drift * 0.15);
  // Breakup pattern: large-scale noise for patchiness, detail height for crisp, wave-shaped edges.
  float n2 = n * 0.45 + detailH * 0.75 - 0.1;

  // Whitecaps only where the surface is strongly compressed at the crests.
  float crestFoam = smoothstep(0.42, 0.12, vJacobian);
  crestFoam += smoothstep(0.78, 1.0, crest) * 0.3;
  crestFoam *= smoothstep(0.52, 0.72, n * 0.55 + detailH * 0.6);

  // Water pushed aside by the hull: a foam collar, strongest at the bow, growing with speed.
  float hullFoam = vHullEdge * smoothstep(0.45, 0.62, n2 + vHullEdge * 0.15);

  // Wake: each trail point is a disc that grows with age. The boundary of the UNION of discs
  // (min signed distance) traces the two arms of the V; a narrow core marks the prop-wash line.
  // Each disc only counts ahead of a line across its back, so the oldest disc leaves the V open
  // instead of closing it with a round cap.
  float sdf = 1e5;
  float edgeFade = 0.0;
  float core = 0.0;
  for (int i = 0; i < MAX_WAKE; i++) {
    vec4 w = uWake[i];
    if (w.w <= 0.0) break; // points are packed from slot 0; the rest are empty
    float age = w.z;
    vec2 rel = vGrid - w.xy;
    float d = length(rel);
    float r = mix(2.4, 16.0, sqrt(age));
    float s = d - r;
    // Behind the disc (against the direction of travel): not part of this disc's outline.
    float along = dot(rel, uWakeDir[i]);
    if (dot(uWakeDir[i], uWakeDir[i]) > 0.5 && along < -0.45 * r) s = 1e5;
    if (s < sdf) {
      sdf = s;
      edgeFade = pow(1.0 - age, 1.3) * w.w;
    }
    float coreR = 1.6 + age * 3.0;
    core = max(core, exp(-(d * d) / (coreR * coreR)) * pow(1.0 - age, 2.5) * w.w);
  }
  float edgeWidth = 1.4;
  float edge = exp(-(sdf * sdf) / (edgeWidth * edgeWidth)) * edgeFade;
  // Faint lacy foam inside the V, thinning out toward the edges' interior.
  float inner = smoothstep(0.0, -6.0, sdf) * edgeFade * 0.25;
  float wake = max(edge, core * 0.9) + inner;
  wake *= smoothstep(0.3, 0.7, n2 + wake * 0.35);

  // Surf: bands of foam that run up the beach, plus a broken fringe on the reef edge.
  float surfBand = smoothstep(1.6, 0.2, depth) * 0.8;
  float surge = 0.5 + 0.5 * sin(uTime * 1.3 - depth * 2.6 + n * 5.0);
  float surf = surfBand * smoothstep(0.35, 0.75, surge * 0.7 + n2 * 0.6);
  surf += smoothstep(0.3, 0.0, depth) * 0.45;
  float foam = clamp(crestFoam * (1.0 - shallow * 0.5) + wake + hullFoam + surf, 0.0, 1.0);
  vec3 foamLit = uFoamColor * (0.7 + 0.35 * wrap);
  col = mix(col, foamLit, foam * 0.92);

  // Distance haze into the horizon colour.
  float fog = smoothstep(uFogNear, uFogFar, dist);
  col = mix(col, uHorizonColor, fog);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function my(t=256,n=1337,r=64){let i=ud(n),a=Array.from({length:r},()=>{let e=2+Math.floor(i()**1.6*26),t=i()*Math.PI*2,n=Math.round(Math.cos(t)*e),r=Math.round(Math.sin(t)*e);return{kx:n,ky:r,amp:1/(Math.hypot(n,r)||1)**1.35,phase:i()*Math.PI*2}}).filter(e=>e.kx!==0||e.ky!==0),s=t*t,l=new Float32Array(s),u=new Float32Array(s),d=new Float32Array(s),f=Math.PI*2;for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=n/t,i=e/t,o=0,s=0,c=0;for(let e of a){let t=f*(e.kx*r+e.ky*i)+e.phase,n=Math.sin(t),a=Math.cos(t);o+=e.amp*n,s+=e.amp*f*e.kx*a,c+=e.amp*f*e.ky*a}let p=e*t+n;l[p]=o,u[p]=s,d[p]=c}let p=1/0,m=-1/0,h=0;for(let e=0;e<s;e++)p=Math.min(p,l[e]),m=Math.max(m,l[e]),h=Math.max(h,Math.abs(u[e]),Math.abs(d[e]));let g=new Uint8Array(s*4);for(let e=0;e<s;e++)g[e*4]=Math.round(u[e]/h*127.5+127.5),g[e*4+1]=Math.round(d[e]/h*127.5+127.5),g[e*4+2]=255,g[e*4+3]=Math.round((l[e]-p)/(m-p)*255);let _=new ii(g,t,t,w);return _.wrapS=_.wrapT=e,_.magFilter=o,_.minFilter=c,_.generateMipmaps=!0,_.colorSpace=``,_.needsUpdate=!0,_}function hy(e,t,n,r){let i=[0],a=0;for(let n=0;n<t;n++)i.push(a+=e);let o=e;for(let e=0;e<n;e++)i.push(a+=o*=r);return[...i.slice(1).reverse().map(e=>-e),...i]}function gy(e){let t=e.length,n=new Float32Array(t*t*3);for(let r=0;r<t;r++)for(let i=0;i<t;i++){let a=(r*t+i)*3;n[a]=e[i],n[a+1]=0,n[a+2]=e[r]}let r=e[t-1],i=[];for(let e=0;e<t-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n,a=r+1,o=r+t,s=o+1;i.push(r,o,a,a,o,s)}let a=new jr;return a.setAttribute(`position`,new _r(n,3)),a.setIndex(i),a.boundingSphere=new Cr(new V,r*1.5),a}var _y=class e{static CORE_SPACING=.6;mesh;material;phases=new Float32Array(8);constructor(t,n){let r=$d(t),i=Array.from({length:8},(e,t)=>new Xt(r.params[t*4],r.params[t*4+1],r.params[t*4+2]||1,r.params[t*4+3]));this.material=new jo({vertexShader:fy,fragmentShader:py,uniforms:{uWaves:{value:i},uPhases:{value:Array.from(this.phases)},uWaveCount:{value:r.count},uSunDir:{value:n.clone().normalize()},uSunColor:{value:X.sun.clone()},uDeepColor:{value:X.deepWater.clone()},uScatterColor:{value:X.scatterWater.clone()},uFoamColor:{value:X.foam.clone()},uHorizonColor:{value:X.horizon.clone()},uZenithColor:{value:X.zenith.clone()},uTime:{value:0},uMaxHeight:{value:ef(t)},uWindDir:{value:new B(0,-1)},uWake:{value:Array.from({length:64},()=>new Xt)},uWakeDir:{value:Array.from({length:64},()=>new B)},uHullA:{value:Array.from({length:4},()=>new Xt)},uHullB:{value:Array.from({length:4},()=>new Xt)},uHullC:{value:Array.from({length:4},()=>new B(1,1))},uHullCount:{value:0},uDetail:{value:my()},uDetailStrength:{value:.55},uFogNear:{value:260},uFogFar:{value:900},uBed:{value:vy()},uBedMap:{value:new Xt(-1e5,-1e5,2e5,0)},uBedRange:{value:new B(-24,28)},uShallowColor:{value:new U(`#2fc4bd`)},uSandColor:{value:new U(`#d9cf9e`)}}}),this.mesh=new ti(gy(hy(e.CORE_SPACING,200,72,1.065)),this.material),this.mesh.frustumCulled=!1,this.mesh.name=`ocean`}setWaves(e){let t=this.material.uniforms,n=t.uWaves.value;for(let t=0;t<e.length&&t<8;t++)n[t].w=e[t].steepness;t.uMaxHeight.value=ef(e)}setSeabed(e,t,n,r,i){let a=this.material.uniforms;a.uBed.value=e,a.uBedMap.value.set(t,t,n,0),a.uBedRange.value.set(r,i)}setAnisotropy(e){let t=this.material.uniforms.uDetail.value;t.anisotropy=e,t.needsUpdate=!0}setHulls(e){let t=this.material.uniforms,n=t.uHullA.value,r=t.uHullB.value,i=t.uHullC.value,a=Math.min(e.length,4);for(let t=0;t<a;t++){let a=e[t];n[t].set(a.x,a.z,Math.sin(a.heading),-Math.cos(a.heading)),r[t].set(a.heave,Math.tan(a.pitch),Math.tan(a.roll),a.speed01),i[t].set(a.halfLength,a.halfBeam)}t.uHullCount.value=a}update(t,n,r,i,a,o,s){let c=e.CORE_SPACING;this.mesh.position.set(Math.round(t/c)*c,0,Math.round(n/c)*c);let l=this.material.uniforms,u=l.uPhases.value;for(let e=0;e<r.length;e++)u[e]=r[e];l.uTime.value=i%1e3,l.uWindDir.value.set(a.x,a.z);let d=l.uWake.value;for(let e=0;e<64;e++)d[e].fromArray(o,e*4);let f=l.uWakeDir.value;for(let e=0;e<64;e++)f[e].set(s?s[e*2]:0,s?s[e*2+1]:0)}};function vy(){let e=new ii(new Uint8Array([0]),1,1,D,l);return e.needsUpdate=!0,e}function yy(e,t){return Math.atan2(-e,-t)}var by=e=>yy(e,0);function xy(e){let t={sailing:[],guns:[],repair:[],pumps:[],boarding:[]};t.sailing.push({id:`helm`,role:`sailing`,activity:`steer`,x:0,z:e.wheelZ+.6,facing:0});let n=e.mastZ;t.sailing.push({id:`haul:0`,role:`sailing`,activity:`haul`,x:-.55,z:n-1.15,facing:Math.PI}),t.sailing.push({id:`aloft:0`,role:`sailing`,activity:`aloft`,x:0,y:e.topY,z:n-.55,facing:0,aloft:!0}),t.sailing.push({id:`sheet:0`,role:`sailing`,activity:`sheet`,x:1.25,z:e.sternZ-1.6,facing:yy(-1,0)}),t.sailing.push({id:`jib:0`,role:`sailing`,activity:`sheet`,x:1.2,z:e.bowZ+3.3,facing:Math.PI,side:`starboard`}),t.sailing.push({id:`jib:1`,role:`sailing`,activity:`sheet`,x:-1.2,z:e.bowZ+3.3,facing:Math.PI,side:`port`}),t.sailing.push({id:`haul:1`,role:`sailing`,activity:`haul`,x:.55,z:n-1.15,facing:Math.PI}),t.sailing.push({id:`aloft:1`,role:`sailing`,activity:`aloft`,x:.8,y:e.topY,z:n+.3,facing:by(1),aloft:!0}),t.sailing.push({id:`sheet:1`,role:`sailing`,activity:`sheet`,x:-1.25,z:e.sternZ-1.6,facing:yy(1,0)}),t.sailing.push({id:`haul:2`,role:`sailing`,activity:`haul`,x:-1.2,z:n-.95,facing:yy(1,1)}),t.sailing.push({id:`aloft:2`,role:`sailing`,activity:`aloft`,x:-.8,y:e.topY,z:n+.3,facing:by(-1),aloft:!0}),t.sailing.push({id:`haul:3`,role:`sailing`,activity:`haul`,x:1.2,z:n-.95,facing:yy(-1,1)});for(let n=0;n<3;n++)for(let r=0;r<e.gunZ.length;r++)for(let i of[`starboard`,`port`]){let a=i===`starboard`?1:-1,o=e.gunZ[r],s=e.outerHalfWidth(o),c=n===0?a*(s-1.85):a*(s-1.05),l=n===0?.35:n===1?-.75:.75;t.guns.push({id:`gun:${r}:${i}:${n}`,role:`guns`,activity:`gun`,x:c,z:o+l,facing:by(a),side:i,slot:n})}for(let n of[-1.4,1.9,-5.8,6.2])for(let r of[1,-1])t.repair.push({id:`repair:${n}:${r}`,role:`repair`,activity:`repair`,x:r*(e.innerHalfWidth(n)-.35),z:n,facing:by(r)});e.pumps.forEach((e,n)=>{let r=Math.sign(e.x)||1;t.pumps.push({id:`pump:${n}:0`,role:`pumps`,activity:`pump`,x:e.x+r*.5,z:e.z,facing:by(-r),slot:0})}),e.pumps.forEach((e,n)=>{t.pumps.push({id:`pump:${n}:1`,role:`pumps`,activity:`pump`,x:e.x,z:e.z+.45,facing:0,slot:1})});for(let n=0;n<4;n++){let r=n%2?-1:1,i=e.hatch.z-.4+Math.floor(n/2)*.8;t.pumps.push({id:`bail:${n}`,role:`pumps`,activity:`pump`,x:r*1.2,z:i,facing:by(-r),slot:n%2})}for(let n=0;n<8;n++){let r=-6.4+n*1.35;for(let i of[`starboard`,`port`]){let a=i===`starboard`?1:-1;t.boarding.push({id:`board:${n}:${i}`,role:`boarding`,activity:`board`,x:a*(e.innerHalfWidth(r)-.4),z:r,facing:by(a),side:i})}}return t}function Sy(e,t){let n=[];for(let r of Bd){let i=e[r];if((r===`guns`||r===`boarding`)&&t.engaged){let e=t.engaged;i=[...i.filter(t=>t.side===e),...i.filter(t=>t.side!==e)]}let a=t.counts[r];for(let e=0;e<a;e++)if(e<i.length)n.push(i[e]);else{let t=i[e%i.length],a=e*2.399,o=.6+e%3*.15;n.push({...t,id:`spare:${r}:${e}`,activity:t.aloft?`haul`:`idle`,aloft:!1,y:void 0,x:q(t.x*.7+Math.cos(a)*o,-1.6,1.6),z:t.z+Math.sin(a)*o*1.5,slot:void 0})}}return n}var Cy=1.7,wy=.9;function Ty(e,t,n){let r=[],i={x:e.x,z:e.z},a=e=>e>n.qdZ;if(a(i.z)!==a(t.z)){let e=(Math.sign(i.x)||1)*n.ladderX,t={x:e,z:n.qdZ+(a(i.z)?.5:-1)},o={x:e,z:n.qdZ+(a(i.z)?-1:.5)};r.push(t,o),i=o}let o=1.15;if(Math.abs(i.x)>.3&&Math.abs(t.x)>.3&&Math.sign(i.x)!==Math.sign(t.x)&&!a(t.z)){let e=(i.z+t.z)/2,a=n.crossings[0];for(let t of n.crossings)Math.abs(t-e)<Math.abs(a-e)&&(a=t);r.push({x:Math.sign(i.x)*o,z:a},{x:Math.sign(t.x)*o,z:a})}return r.push({x:t.x,z:t.z}),r}function Ey(e,t,n){let r=Math.sign(t.aloft?t.x||1:e.x||1)||1,i=n.shroudFoot(r),a=n.shroudHead(r),o={x:r*(n.innerHalfWidth(i.z)-.2),z:i.z};if(t.aloft&&!e.aloft)return[...Ty(e,o,n),{...i},{...a},{x:t.x,y:t.y,z:t.z}];if(!t.aloft&&e.aloft){let r=Math.sign(e.x)||1,i=n.shroudFoot(r),a=n.shroudHead(r),o={x:r*(n.innerHalfWidth(i.z)-.2),z:i.z};return[{...a},{...i},o,...Ty(o,t,n)]}return t.aloft?[{x:t.x,y:t.y,z:t.z}]:Ty(e,t,n)}var Dy=class{g;figures=[];fallen=[];stations;key=``;nextId=0;time=0;constructor(e,t=1){this.g=e,this.stations=xy(e),this.nextId=t*1e3}settle(e){this.update(0,e);for(let e of this.figures){let t=e.station;t&&(e.path=[],e.x=t.x,e.z=t.z,e.aloft=!!t.aloft,e.y=t.y??this.g.deckAt(t.z),e.facing=t.facing,e.mode=`work`)}}update(e,t){this.time+=e;let n=Bd.reduce((e,n)=>e+t.counts[n],0);for(;this.figures.length>n;){let e=this.pickLoss(),n=this.figures.splice(e,1)[0];t.casualties&&(n.mode=`down`,n.downT=0,n.path=[],this.fallen.push(n))}for(;this.figures.length<n;){let e=this.nextId++,t=this.g.hatch;this.figures.push({id:e,x:t.x,z:t.z,y:this.g.deckAt(t.z),facing:0,aloft:!1,station:null,path:[],mode:`work`,downT:0,phase:e*.6180339%1*20,variant:e%97}),this.key=``}let r=Bd.map(e=>t.counts[e]).join(`,`)+`|`+(t.engaged??`-`);r!==this.key&&(this.key=r,this.assign(Sy(this.stations,t)));for(let t of this.figures)this.move(t,e);for(let t=this.fallen.length-1;t>=0;t--)this.fallen[t].downT+=e,this.fallen[t].downT>5&&this.fallen.splice(t,1)}pickLoss(){for(let e=this.figures.length-1;e>=0;e--){let t=this.figures[e].station?.role;if(t===`guns`||t===`boarding`)return e}return this.figures.length-1}assign(e){let t=new Map(e.map(e=>[e.id,e])),n=[];for(let e of this.figures){let r=e.station&&t.get(e.station.id);r?(e.station=r,t.delete(r.id)):n.push(e)}let r=[...t.values()];for(let e of n){if(!r.length)break;let t=0,n=1/0;for(let i=0;i<r.length;i++){let a=r[i],o=Math.hypot(a.x-e.x,a.z-e.z)+(!!a.aloft===e.aloft?0:8);o<n&&(n=o,t=i)}let i=r.splice(t,1)[0];e.station=i,e.path=Ey(e,i,this.g),e.mode=`walk`}}move(e,t){if(!e.path.length){e.station&&(e.mode=`work`,e.facing=Oy(e.facing,e.station.facing,t*5),e.aloft||(e.y=this.g.deckAt(e.z)));return}let n=t;for(;n>0&&e.path.length;){let r=e.path[0],i=r.y??this.g.deckAt(r.z),a=r.x-e.x,o=r.z-e.z,s=i-e.y,c=Math.hypot(a,o),l=r.y!==void 0&&Math.abs(s)>c*.8;e.mode=l?`climb`:`walk`;let u=l?wy:Cy,d=Math.hypot(c,s),f=u*n;if(c>.05){let n=l?yy(-Math.sign(e.x||1),0):yy(a,o);e.facing=Oy(e.facing,n,t*8)}if(f>=d)e.x=r.x,e.z=r.z,e.y=i,n-=d/u,e.path.shift(),e.aloft=r.y!==void 0&&r.y>this.g.deckAt(r.z)+2;else{let t=f/d;e.x+=a*t,e.z+=o*t,e.y+=s*t,n=0}}}};function Oy(e,t,n){let r=t-e;return r=((r+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI,e+q(r,-n,n)}var ky=(e,t=.08)=>({pitch:e,spread:t});function Ay(e,t,n){let r=n+e.phase,i={crouch:0,lean:0,twist:0,armL:ky(.12),armR:ky(.12),legL:0,legR:0,lying:0};if(e.mode===`down`){let t=q(e.downT/.7,0,1);return{...i,lying:t*t,crouch:.3*(1-t),armL:ky(.4+t,.5),armR:ky(2.2*t,.3)}}if(e.mode===`walk`){let e=Math.sin(r*9);return{...i,lean:.12,legL:.5*e,legR:-.5*e,armL:ky(.15-.45*e),armR:ky(.15+.45*e)}}if(e.mode===`climb`){let e=Math.sin(r*6);return{...i,legL:.5+.4*e,legR:.5-.4*e,armL:ky(2.5+.35*e,.2),armR:ky(2.5-.35*e,.2)}}let a=e.station;if(!a||t.standDown)return t.standDown?{...i,armL:ky(2.9,.35),armR:ky(2.9,.35)}:{...i,twist:.4*Math.sin(r*.31),lean:.03*Math.sin(r*1.3)};switch(a.activity){case`steer`:return{...i,twist:q(-t.yawRate*3,-.5,.5),armL:ky(1.35,-.05),armR:ky(1.35+.15*Math.sin(r*.7),-.05)};case`haul`:case`sheet`:{if(!t.sailWork)return jy(i,r,a.activity===`sheet`);let e=Math.sin(r*4.5);return{...i,crouch:.25,lean:-.35+.15*e,armL:ky(1.1+.4*e),armR:ky(1.1+.4*e),legL:.35,legR:-.25}}case`aloft`:{if(!t.sailWork)return{...i,armR:ky(2.7+.05*Math.sin(r),.6),twist:.6*Math.sin(r*.25)};let e=Math.sin(r*5);return{...i,lean:.5,crouch:.15,armL:ky(1.9+.5*e),armR:ky(1.9-.5*e)}}case`gun`:return My(i,a,t,r);case`repair`:{if(!t.repairWork)return{...i,crouch:.55,lean:.2,armL:ky(.8),armR:ky(.9+.1*Math.sin(r*2))};let e=Math.max(0,Math.sin(r*8));return{...i,crouch:.75,lean:.55,armL:ky(1),armR:ky(1.1+1.3*e*e)}}case`pump`:{if(!t.pumpWork)return jy(i,r,!1);let e=Math.sin(r*3.6+(a.slot??0)*Math.PI);return{...i,crouch:.25+.2*e,lean:.35+.25*e,armL:ky(1.3+.35*e),armR:ky(1.3+.35*e)}}case`board`:if(t.melee){let e=Math.sin(r*11);return{...i,lean:.35,crouch:.2,armR:ky(2+.9*e,.2),armL:ky(1.2-.4*e,.3),legL:.4,legR:-.3}}if(t.alert){let e=Math.sin(r*6);return{...i,crouch:.08*Math.abs(e),armR:ky(2.6+.35*e,.15),armL:ky(.35,.2)}}return jy(i,r,!1);default:return{...i,twist:.4*Math.sin(r*.31),lean:.03*Math.sin(r*1.3)}}}function jy(e,t,n){if(n){let n=Math.sin(t*3);return{...e,lean:.25,armL:ky(.9+.3*n),armR:ky(.9-.3*n)}}return{...e,twist:.35*Math.sin(t*.27),armL:ky(.1),armR:ky(.15+.05*Math.sin(t))}}function My(e,t,n,r){let i=n.reload01[t.side??`port`],a=t.slot??0;if(i>.88)return{...e,lean:-.35,crouch:.2,armL:ky(.8,.3),armR:ky(.8,.3),legL:-.3,legR:.2};if(i>.35){if(a===0)return{...e,crouch:.35,lean:.25,armL:ky(1),armR:ky(.5)};let t=Math.sin(r*7+a);return{...e,lean:.35+.2*t,armL:ky(1.5+.35*t),armR:ky(1.5+.35*t),legL:.3,legR:-.2}}if(i>.04){let t=Math.sin(r*5+a);return{...e,crouch:.3,lean:-.4+.12*t,armL:ky(1+.25*t),armR:ky(1+.25*t),legL:.45,legR:-.3}}return a===0?{...e,crouch:.6,lean:.35,armL:ky(1.2),armR:ky(1.3)}:{...e,crouch:.15,armL:ky(.3,.15),armR:ky(.3,.15),twist:.2*Math.sin(r*.5)}}var Ny=.8,Py=[`#e8b48a`,`#c98b5e`,`#8d5a3b`,`#f1c9a5`,`#6b4027`],Fy=[`#3b3a36`,`#5a4a36`,`#d8cfb8`,`#2f3e52`,`#6b5a44`],Iy=[`#1d1b19`,`#a3261b`,`#2a2622`,`#7a2f8c`,`#d9c38a`,`#2f5d8c`],Ly=class{look;group=new kn;sim;meshes;capacity;colored=new Map;settled=!1;constructor(e,t,n,r){this.look=n,this.sim=new Dy(e,r),this.capacity=t;let i=new No({flatShading:!0,roughness:.9}),a={leg:new Gi(.17,.78,.19).translate(0,-.39,0),torso:new Ji(.23,.18,.64,6).translate(0,.32,0),arm:new Gi(.12,.6,.12).translate(0,-.3,0),head:new go(.16,0),hat:new Ji(.12,.21,.13,6)},o={leg:2,torso:1,arm:2,head:1,hat:1};this.meshes={};for(let e of Object.keys(a)){let n=new pi(a[e],i,t*o[e]);n.instanceMatrix.setUsage(We),n.frustumCulled=!1,n.castShadow=!0,n.count=0,n.setColorAt(0,new U(`#ffffff`)),this.meshes[e]=n,this.group.add(n)}}update(e,t){this.settled?this.sim.update(e,t):(this.sim.settle(t),this.settled=!0);let n=[...this.sim.figures,...this.sim.fallen],r=Math.min(n.length,this.capacity);for(let e=0;e<r;e++){let r=n[e];this.writeFigure(e,r,Ay(r,t,this.sim.time)),this.colored.get(e)!==r.id&&(this.colorFigure(e,r),this.colored.set(e,r.id))}for(let e of Object.keys(this.meshes)){let t=this.meshes[e];t.count=r*(e===`leg`||e===`arm`?2:1),t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}colorFigure(e,t){let n=t.variant,r=Uy.set(this.look.shirts[n%this.look.shirts.length]),i=Wy.set(Py[n*7%Py.length]),a=Gy.set(Fy[n*3%Fy.length]);this.meshes.torso.setColorAt(e,r),this.meshes.head.setColorAt(e,i),this.meshes.hat.setColorAt(e,Ky.set(Iy[n*5%Iy.length]));let o=n%2?r:i;this.meshes.arm.setColorAt(e*2,o),this.meshes.arm.setColorAt(e*2+1,o),this.meshes.leg.setColorAt(e*2,a),this.meshes.leg.setColorAt(e*2+1,a)}writeFigure(e,t,n){let r=n.crouch*.42,i=Math.acos(Math.min(1,(Ny-r)/Ny));Ry.makeTranslation(t.x,t.y+.14*n.lying,t.z),Ry.multiply(Vy.makeRotationY(t.facing)).multiply(Vy.makeRotationX(n.lying*Math.PI*.5)),zy.copy(Ry).multiply(Vy.makeTranslation(0,Ny-r,0)).multiply(Vy.makeRotationY(n.twist)).multiply(Vy.makeRotationX(-n.lean)),this.meshes.torso.setMatrixAt(e,zy),By.copy(zy).multiply(Vy.makeTranslation(0,.82,0)),this.meshes.head.setMatrixAt(e,By);let a=t.variant*13%100/100<this.look.hats;By.multiply(Vy.makeTranslation(0,.15,0)),a||By.scale(Hy),this.meshes.hat.setMatrixAt(e,By);for(let[t,r,i]of[[0,-1,n.armL],[1,1,n.armR]])By.copy(zy).multiply(Vy.makeTranslation(r*.27,.58,0)).multiply(Vy.makeRotationZ(r*i.spread)).multiply(Vy.makeRotationX(i.pitch)),this.meshes.arm.setMatrixAt(e*2+t,By);for(let[t,a,o]of[[0,-1,n.legL+i],[1,1,n.legR-i*.6]])By.copy(Ry).multiply(Vy.makeTranslation(a*.1,Ny-r,0)).multiply(Vy.makeRotationX(o)),this.meshes.leg.setMatrixAt(e*2+t,By)}dispose(){for(let e of Object.values(this.meshes))e.geometry.dispose(),e.dispose();this.meshes.torso.material.dispose()}},Ry=new H,zy=new H,By=new H,Vy=new H,Hy=new V(1e-4,1e-4,1e-4),Uy=new U,Wy=new U,Gy=new U,Ky=new U,qy=28,Jy=24,Yy=18,Xy=6;function Zy(){let e=ud(5),t=[0,0,0],n=[.01,.01,.01,1],r=[[.24,[.015,.012,.01],1,.55],[.29,[.22,.11,.04],1,.75],[.42,[.02,.015,.012],.92,.45],[.9,[.03,.025,.02],0,.3]],i=Array.from({length:14},()=>e());for(let[a,o,s,c]of r)for(let r=0;r<14;r++){let l=r/14*Math.PI*2,u=a*(1-c/2+c*(.6*i[r]+.4*e()));t.push(0,Math.sin(l)*u*.85,Math.cos(l)*u*1.15),n.push(o[0],o[1],o[2],s)}let a=[];for(let e=0;e<14;e++)a.push(0,1+e,1+(e+1)%14);for(let e=0;e<r.length-1;e++){let t=1+e*14,n=1+(e+1)*14;for(let e=0;e<14;e++){let r=(e+1)%14;a.push(t+e,n+e,n+r,t+e,n+r,t+r)}}let o=new jr;return o.setAttribute(`position`,new W(t,3)),o.setAttribute(`color`,new W(n,4)),o.setAttribute(`normal`,new W(Array(t.length/3*3).fill(0).map((e,t)=>+(t%3==0)),3)),o.setIndex(a),o}var Qy=null;function $y(e){let t=e.clone(),n=Array.from({length:Xy},()=>new Xt),r={value:0};return t.onBeforeCompile=e=>{e.uniforms.uHoles={value:n},e.uniforms.uHoleCount=r,e.vertexShader=e.vertexShader.replace(`#include <common>`,`attribute vec2 sailUv;
varying vec2 vSailUv;
#include <common>`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSailUv = sailUv;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vSailUv;
uniform vec4 uHoles[${Xy}];
uniform int uHoleCount;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance *= sailScorch;`).replace(`#include <map_fragment>`,`#include <map_fragment>
float sailScorch = 1.0;
for (int i = 0; i < ${Xy}; i++) {
  if (i >= uHoleCount) break;
  vec4 h = uHoles[i];
  vec2 d = vSailUv - h.xy;
  float ang = atan(d.y, d.x);
  float rj = h.z * (0.8 + 0.09 * sin(ang * 3.0 + h.w) + 0.07 * sin(ang * 7.0 + h.w * 2.3) + 0.04 * sin(ang * 17.0 + h.w * 4.1));
  float l = length(d);
  if (l < rj) discard;
  sailScorch = min(sailScorch, mix(0.2, 1.0, smoothstep(rj, rj * 1.7, l)));
}
diffuseColor.rgb *= sailScorch;`)},t.customProgramCacheKey=()=>`sail-holes`,{material:t,holes:n,count:r}}var e2=class{root;hull;dims;sails;mesh;holes=[];rnd;ray=new Rs;hits=[];lastHull=1;lastSails=1;sailPlan=[];baseSail=new U;constructor(e,t,n,r,i){this.root=e,this.hull=t,this.dims=n,this.sails=r,Qy??=Zy(),this.mesh=new pi(Qy,new No({vertexColors:!0,transparent:!0,depthWrite:!1,roughness:1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),qy),this.mesh.userData.shared=!0,this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,this.rnd=ud(i*7919+13);let a=r.length-4,o=a>0?[.21,.11,.1,.08,...Array(a).fill(.5/a)]:[.42,.22,.2,.16];for(let e=0;e<Yy;e++){let e=this.rnd(),t=0;for(;t<o.length-1&&e>o[t];)e-=o[t++];this.sailPlan.push({sail:t,h:new Xt(.15+this.rnd()*.7,.12+this.rnd()*.7,.035+this.rnd()*.05,this.rnd()*6.28)})}r[0]&&this.baseSail.copy(r[0].material.color)}get holeCount(){return this.holes.length}hitAt(e,t,n){this.root.updateMatrixWorld();let r=this.root.worldToLocal(new V(e,t,n));this.place(r.y,r.z,r.x>=0?1:-1)}place(e,t,n){this.holes.length>=qy&&this.holes.shift();let r=new V(n*this.dims.beam*1.5,At.clamp(e,.5,2.4),At.clamp(t,-this.dims.length*.44,this.dims.length*.44)),i=new V(-n,0,0);this.root.updateMatrixWorld();let a=this.root.localToWorld(r.clone()),o=i.clone().transformDirection(this.root.matrixWorld);if(this.ray.set(a,o),this.hits.length=0,this.hull.raycast(this.ray,this.hits),!this.hits.length)return!1;this.hits.sort((e,t)=>e.distance-t.distance);let s=this.hits[0],c=this.root.worldToLocal(s.point.clone()),l=s.face?s.face.normal.clone():new V(n,0,0);Math.sign(l.x)!==n&&l.negate(),l.y=At.clamp(l.y,-.4,.4),l.normalize(),c.addScaledVector(l,.02);let u=new jt().setFromUnitVectors(new V(1,0,0),l);u.multiply(new jt().setFromAxisAngle(new V(1,0,0),this.rnd()*Math.PI*2));let d=.75+this.rnd()*.6;return this.holes.push(new H().compose(c,u,new V(d,d,d))),!0}update(e,t,n){let r=Math.round((1-e)*Jy),i=0;for(;this.holes.length<r&&i++<40;)this.place(.7+this.rnd()*1.5,(this.rnd()-.5)*this.dims.length*.8,this.rnd()<.5?-1:1);for(;this.holes.length>r;)this.holes.shift();if(e!==this.lastHull||this.mesh.count!==this.holes.length){for(let e=0;e<this.holes.length;e++)this.mesh.setMatrixAt(e,this.holes[e]);this.mesh.count=this.holes.length,this.mesh.instanceMatrix.needsUpdate=!0,n.color.setScalar(1-.38*(1-e)),this.lastHull=e}if(t!==this.lastSails){this.lastSails=t;let e=Math.round((1-t)*Yy);for(let e of this.sails)e.count.value=0;for(let t=0;t<e;t++){let{sail:e,h:n}=this.sailPlan[t],r=this.sails[e];!r||r.count.value>=Xy||r.holes[r.count.value++].copy(n)}for(let e of this.sails)e.material.color.copy(this.baseSail).multiplyScalar(1-.22*(1-t))}}},t2=null,n2=0;function r2(){if(t2)return t2;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=256,e.height=160;let t=e.getContext(`2d`);return t?(a2(t),t2=new Vi(e),t2.colorSpace=Re,t2.anisotropy=4,t2):null}function i2(e){let t=r2();if(!t)return;let n=++n2,r=t.image.getContext(`2d`);if(!e){a2(r),t.needsUpdate=!0;return}let i=new Image;i.onload=()=>{n===n2&&(r.drawImage(i,0,0,256,160),t.needsUpdate=!0)},i.src=e}function a2(e){e.fillStyle=`#141212`,e.fillRect(0,0,256,160);for(let t=0;t<40;t++)e.fillStyle=`rgba(60, 55, 50, ${.05+.08*(t*37%10)/10})`,e.fillRect(t*53%256,t*29%160,18,6);let t=70.4,n=`#ece6d6`;e.strokeStyle=n,e.lineCap=`round`,e.lineWidth=11;for(let r of[1,-1]){let i=t+52*r*-1+20,a=t+52*r+20;e.beginPath(),e.moveTo(66,i),e.lineTo(190,a),e.stroke(),e.fillStyle=n;for(let[t,n]of[[66,i],[190,a]]){let r=124/Math.hypot(124,a-i),o=(a-i)/Math.hypot(124,a-i);for(let i of[1,-1])e.beginPath(),e.arc(t-o*7*i,n+r*7*i,8,0,Math.PI*2),e.fill()}}e.fillStyle=n,e.beginPath(),e.ellipse(128,62.400000000000006,36,34,0,0,Math.PI*2),e.fill(),e.beginPath(),e.roundRect(107,80.4,42,28,6),e.fill(),e.fillStyle=`#141212`;for(let t of[-1,1])e.beginPath(),e.ellipse(128+t*14,64.4,10,11,t*.25,0,Math.PI*2),e.fill();e.beginPath(),e.moveTo(128,76.4),e.lineTo(122,87.4),e.lineTo(134,87.4),e.closePath(),e.fill(),e.fillRect(110,95.4,36,3);for(let t=-2;t<=2;t++)e.fillRect(128+t*7-1,92.4,2,14)}var o2=new Map;function s2(e){if(e===`jolly`)return r2();let t=o2.get(e);if(t)return t;if(typeof document>`u`)return null;let n=document.createElement(`canvas`);n.width=256,n.height=160;let r=n.getContext(`2d`);if(!r)return null;if(e===`navy`)r.fillStyle=`#f2efe6`,r.fillRect(0,0,256,160),r.fillStyle=`#b3261e`,r.fillRect(140.8,0,26,160),r.fillRect(0,67,256,26),r.fillStyle=`#1f3766`,r.fillRect(0,0,107.52,67.2),c2(r,53.76,33.6,26,`#e3b94a`);else if(e===`azure`){for(let e=0;e<7;e++)r.fillStyle=e%2?`#f2efe6`:`#2f78b8`,r.fillRect(0,160/7*e,256,23.857142857142858);r.fillStyle=`#1d4f86`,r.fillRect(0,0,87.04,160),l2(r,43.52,80,30,`#f2efe6`)}else e===`lion`?(r.fillStyle=`#d9a632`,r.fillRect(0,0,256,160),r.strokeStyle=`#9c2a1c`,r.lineWidth=14,r.strokeRect(7,7,242,146),r.fillStyle=`#9c2a1c`,r.beginPath(),r.arc(128,80,44,0,Math.PI*2),r.fill(),u2(r,128,83.2,30,`#e8c15a`)):(r.fillStyle=`#141212`,r.fillRect(0,0,256,160),d2(r,128,160*.56,`#b3261e`));let i=new Vi(n);return i.colorSpace=Re,i.anisotropy=4,o2.set(e,i),i}function c2(e,t,n,r,i){e.strokeStyle=i,e.lineWidth=r*.16,e.lineCap=`round`,e.beginPath(),e.moveTo(t,n-r),e.lineTo(t,n+r*.8),e.moveTo(t-r*.45,n-r*.55),e.lineTo(t+r*.45,n-r*.55),e.stroke(),e.beginPath(),e.arc(t,n+r*.15,r*.7,Math.PI*.15,Math.PI*.85),e.stroke(),e.beginPath(),e.arc(t,n-r*1.1,r*.16,0,Math.PI*2),e.stroke()}function l2(e,t,n,r,i){e.fillStyle=i,e.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,o=i%2?r*.42:r;e.lineTo(t+Math.cos(a)*o,n+Math.sin(a)*o)}e.closePath(),e.fill()}function u2(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.moveTo(t-r,n+r*.5),e.lineTo(t-r,n-r*.4),e.lineTo(t-r*.5,n+r*.05),e.lineTo(t,n-r*.65),e.lineTo(t+r*.5,n+r*.05),e.lineTo(t+r,n-r*.4),e.lineTo(t+r,n+r*.5),e.closePath(),e.fill()}function d2(e,t,n,r){e.fillStyle=r,e.beginPath(),e.roundRect(t-24,n-14,48,46,12),e.fill();for(let[r,i]of[[-18,34],[-6,42],[6,44],[18,36]])e.beginPath(),e.roundRect(t+r-5.5,n-14-i,11,i+6,5.5),e.fill();e.save(),e.translate(t-24,n+6),e.rotate(-.8),e.beginPath(),e.roundRect(-6,-30,12,32,6),e.fill(),e.restore();for(let r of[-14,2,16])e.beginPath(),e.roundRect(t+r-2.5,n+28,5,10+Math.abs(r)*.6,2.5),e.fill()}var f2=[{id:`skull`,name:`Skull`},{id:`bones`,name:`Bones`},{id:`swords`,name:`Swords`},{id:`anchor`,name:`Anchor`},{id:`star`,name:`Star`},{id:`crown`,name:`Crown`},{id:`hand`,name:`Hand`},{id:`hourglass`,name:`Hourglass`}];function p2(e,t,n,r,i,a){let o=document.createElement(`canvas`);o.width=o.height=256;let s=o.getContext(`2d`);switch(s.translate(128,128),s.fillStyle=s.strokeStyle=a,s.lineCap=`round`,t){case`skull`:s.beginPath(),s.ellipse(0,-22,88,84,0,0,Math.PI*2),s.fill(),s.beginPath(),s.roundRect(-50,30,100,74,14),s.fill(),s.globalCompositeOperation=`destination-out`;for(let e of[-1,1])s.beginPath(),s.ellipse(e*35,-14,24,27,e*.25,0,Math.PI*2),s.fill();s.beginPath(),s.moveTo(0,16),s.lineTo(-14,42),s.lineTo(14,42),s.closePath(),s.fill();for(let e=-2;e<=2;e++)s.fillRect(e*17-2,62,4,42);break;case`bones`:s.lineWidth=24;for(let e of[1,-1]){s.beginPath(),s.moveTo(-84,-60*e),s.lineTo(84,60*e),s.stroke();for(let t of[1,-1])for(let[n,r]of[[8,-16],[-12,14]])s.beginPath(),s.arc(84*t+n*t*.9,60*e*t+r*e*t,19,0,Math.PI*2),s.fill()}break;case`swords`:for(let e of[1,-1])s.save(),s.scale(e,1),s.rotate(.72),s.beginPath(),s.moveTo(-9,48),s.quadraticCurveTo(-22,-40,4,-118),s.quadraticCurveTo(14,-30,9,48),s.closePath(),s.fill(),s.beginPath(),s.roundRect(-34,46,68,12,6),s.fill(),s.fillRect(-7,56,14,40),s.beginPath(),s.arc(0,102,12,0,Math.PI*2),s.fill(),s.restore();break;case`anchor`:c2(s,0,8,92,a);break;case`star`:l2(s,0,8,118,a);break;case`crown`:u2(s,0,8,104,a);break;case`hand`:s.scale(1.9,1.9),d2(s,4,12,a);break;case`hourglass`:for(let e of[1,-1])s.beginPath(),s.roundRect(-72,e>0?96:-116,144,20,8),s.fill(),s.beginPath(),s.moveTo(-58,96*e),s.quadraticCurveTo(-56,40*e,-6,0),s.lineTo(6,0),s.quadraticCurveTo(56,40*e,58,96*e),s.closePath(),s.fill();s.globalCompositeOperation=`destination-out`,s.beginPath(),s.moveTo(-38,-86),s.lineTo(38,-86),s.lineTo(30,-60),s.lineTo(-30,-60),s.closePath(),s.fill()}e.drawImage(o,n-i/2,r-i/2,i,i)}var m2={shirts:[`#e9e1cf`,`#a3261b`,`#d9c38a`,`#3b2a1a`,`#e9e1cf`,`#5b7a3a`,`#c86a2a`],hats:.7},h2={shirts:[`#d8cfb8`,`#8a6a48`,`#5b7a3a`,`#c9b27a`,`#6b5a44`],hats:.5},g2={shirts:[`#e9e6dc`,`#2f4f7a`,`#e9e6dc`,`#2f4f7a`,`#24344f`],hats:.85},_2={pirate:{sail:`#7a2a22`,flag:`#141212`,art:`brethren`,trim:`#9a1f16`,hull:`#2a2420`,bulwark:`#5a1a14`,crew:m2},player:{sail:X.sailcloth,flag:X.flag,jolly:!0,trim:X.trim,hull:X.hullMid,bulwark:`#9a3a26`,crew:m2},enemy:{sail:`#e9ddd0`,flag:`#b0262a`,trim:`#2f5d8c`,hull:`#6b4a33`,bulwark:`#2f5d8c`,crew:g2},prize:{sail:`#ece2c8`,flag:`#1a1a1a`,jolly:!0,trim:`#2f5d8c`,hull:`#6b4a33`,bulwark:`#2f5d8c`,crew:m2},merchant:{sail:`#dccaa2`,flag:`#2f7a46`,trim:`#c7a24a`,hull:`#8a6440`,bulwark:`#6b4a2e`,crew:h2},company:{sail:`#e6dcc4`,flag:`#2f7a46`,trim:`#d9a630`,hull:`#3a3330`,bulwark:`#8a2a1a`,crew:g2}},v2=[[0,.03],[.06,.36],[.16,.68],[.3,.92],[.45,1],[.65,.98],[.82,.9],[.94,.8],[1,.74]],y2=[[0,.25],[.1,.75],[.3,.97],[.55,1],[.85,.92],[1,.62]],b2=2.1,x2=.85,S2=.735;function C2(e,t){t=q(t,e[0][0],e[e.length-1][0]);let n=1;for(;n<e.length-1&&t>e[n][0];)n++;let[r,i]=e[n-1],[a,o]=e[n],s=a-r,c=t=>{let n=e[Math.max(0,t-1)],r=e[Math.min(e.length-1,t+1)];return(r[1]-n[1])/(r[0]-n[0])},l=c(n-1)*s,u=c(n)*s,d=(t-r)/s,f=d*d,p=f*d;return(2*p-3*f+1)*i+(p-2*f+d)*l+(-2*p+3*f)*o+(p-f)*u}var w2=(e,t,n)=>{let r=q((n-e)/(t-e),0,1);return r*r*(3-2*r)};function T2(e){let t=.5*Math.max(0,1-e/.32)**2,n=.12*Math.max(0,(e-.5)/.5)**2,r=.32*w2(S2,.755,e);return b2*(1+t+n+r)}var E2=e=>T2(e)-x2,D2=[[.93,1,`cap`],[.935,.97,`bulwark`],[.955,.66,`trim`],[.96,.6,`wale`],[.995,.585,`wale`],[.997,.5,`plankA`],[.97,.49,`plankA`],[.985,.36,`plankB`],[.995,.24,`plankA`],[1,.12,`plankB`],[1,0,`boot`],[.985,-.12,`bottom`],[.95,-.3,`bottom`],[.86,-.5,`bottom`],[.7,-.68,`bottom`],[.48,-.84,`bottom`],[.24,-.95,`bottom`],[0,-1,`bottom`]];function O2(e,t){return C2(v2,t)*e.beam/2}var k2=class{pos=[];col=[];parts=[];tri(e,t,n,r){this.pos.push(e.x,e.y,e.z,t.x,t.y,t.z,n.x,n.y,n.z);for(let e=0;e<3;e++)this.col.push(r.r,r.g,r.b)}quad(e,t,n,r,i){this.tri(e,t,n,i),this.tri(e,n,r,i)}add(e,t,n){let r=e.index?e.toNonIndexed():e;r!==e&&e.dispose(),r.applyMatrix4(n);let i=r.attributes.position.count,a=new U(t),o=new Float32Array(i*3);for(let e=0;e<i;e++)o.set([a.r,a.g,a.b],e*3);for(let e of Object.keys(r.attributes))e!==`position`&&r.deleteAttribute(e);r.setAttribute(`color`,new _r(o,3)),this.parts.push(r)}box(e,t,n,r,i,a,o,s=0,c=0,l=0){this.add(new Gi(e,t,n),r,A2(i,a,o,s,c,l))}cyl(e,t,n,r,i,a){this.add(new Ji(e,t,n,r),i,a)}spar(e,t,n,r,i,a){let o=t.clone().sub(e),s=o.length(),c=new Ji(r,n,s,i);c.translate(0,s/2,0);let l=new jt().setFromUnitVectors(new V(0,1,0),o.normalize());this.add(c,a,new H().compose(e,l,new V(1,1,1)))}build(){let e=new jr;e.setAttribute(`position`,new W(this.pos,3)),e.setAttribute(`color`,new W(this.col,3));let t=av([e,...this.parts]);return t.computeVertexNormals(),t}};function A2(e,t,n,r=0,i=0,a=0,o=1){return new H().compose(new V(e,t,n),new jt().setFromEuler(new dn(r,i,a)),new V(o,o,o))}var Q=(e,t,n)=>new V(e,t,n),j2={mastZ:-3.4,mastTop:15.2,topmastTop:22.2,boomY:4.5,boomLen:14.2,gaffThroatY:13.6,gaffPeak:{z:8.6,y:17.6},topsailFootY:15.6,topsailHeadY:20.2,topsailFootW:10.4,topsailHeadW:7.4,sprit:{len:9.5,angle:13*K}},M2=new Map;function N2(e,t=1){let n=`${e.length}|${t}`,r=M2.get(n);if(r)return r;let i=j2,a=e.length,o=a/2,s=a/20,c=1+(s-1)*.6,l;if(t<=1)l={...i,gaffPeak:{...i.gaffPeak},sprit:{...i.sprit},mastZ:i.mastZ*s,squares:[],fore:{z:i.mastZ*s,top:i.mastTop,topmastTop:i.topmastTop},main:{z:i.mastZ*s,top:i.mastTop},deck:{windlass:-7.6*s,foreHatch:-6.3*s,stores:-5.3*s,boat:-.1*s,hatch:2.4*s,capstan:3.95*s,wheel:o-3.4,skylight:8.3*s,pumps:i.mastZ*s+1.15}};else{let e=t===2,n=e?[-.17*a]:[-.25*a,-.06*a],r=e?.16*a:.29*a,u=c*(e?.95:.85),d=o+1.5-r,f=d/i.boomLen,p=n.map((t,r)=>{let a=r===n.length-1&&!e?1.06:1;return{z:t,top:i.mastTop*c*a,topmastTop:i.topmastTop*c*a,courseY:(i.mastTop-3.6)*c*a,courseW:12.6*s,topsailFootY:i.topsailFootY*c*a,topsailHeadY:i.topsailHeadY*c*a,topsailFootW:i.topsailFootW*s*.95,topsailHeadW:i.topsailHeadW*s*.95}}),m=p[p.length-1];l={mastZ:r,mastTop:i.mastTop*u,topmastTop:i.topmastTop*u,boomY:i.boomY,boomLen:d,gaffThroatY:i.gaffThroatY*u,gaffPeak:{z:i.gaffPeak.z*f,y:i.gaffPeak.y*u},topsailFootY:i.topsailFootY*u,topsailHeadY:i.topsailHeadY*u,topsailFootW:i.topsailFootW*Math.max(.8,f),topsailHeadW:i.topsailHeadW*Math.max(.8,f),sprit:{len:i.sprit.len*s,angle:i.sprit.angle},squares:p,fore:{z:p[0].z,top:p[0].top,topmastTop:p[0].topmastTop},main:{z:m.z,top:m.top},deck:e?{windlass:-10,foreHatch:-8.2,stores:-6.5,boat:0,hatch:2.6,capstan:5.6,wheel:o-3.9,skylight:o-2,pumps:m.z+1.15}:{windlass:-13,foreHatch:-11,stores:-6.5,boat:2,hatch:5,capstan:6.7,wheel:o-4.25,skylight:o-2,pumps:m.z+1.15}}}return M2.set(n,l),l}function P2(e,t){return Q(0,T2(0)-.4,-e.length/2+.4).clone().add(Q(0,Math.sin(t.sprit.angle)*t.sprit.len,-Math.cos(t.sprit.angle)*t.sprit.len))}function F2(e,t,n,r,i){let a=new k2,o=N2(e,i),s=o.deck,c=e.length/2,l=new U(t.trim),u=new U(t.hull),d={cap:X.hullDark.clone().multiplyScalar(.85),bulwark:u.clone().multiplyScalar(.92),trim:l,wale:X.hullDark.clone(),plankA:u.clone(),plankB:u.clone().multiplyScalar(.88),boot:new U(`#e9e1cf`),bottom:new U(`#6b2f22`)},f=[];for(let e=0;e<=40;e++){let t=e/40;f.push(t<.5?.5*(t/.5)**1.25:t)}f.push(.736,.756),f.sort((e,t)=>e-t);let p=[];for(let t of f){let n=-c+t*e.length,r=O2(e,t),i=T2(t),a=C2(y2,t)*e.draft,o=[];for(let[e,t]of D2)o.push(Q(-r*e,t>=0?t*i:t*a,n));for(let e=D2.length-2;e>=0;e--){let[t,s]=D2[e];o.push(Q(r*t,s>=0?s*i:s*a,n))}p.push(o)}let m=D2.length-1;for(let e=0;e<p.length-1;e++){let t=p[e],n=p[e+1];for(let e=0;e<t.length-1;e++){let r=D2[e<m?e:t.length-2-e][2];a.quad(t[e],n[e],n[e+1],t[e+1],d[r])}}let h=p[p.length-1],g=h[0].z,_=Q(0,T2(1)*.3,g+.001);for(let e=0;e<h.length-1;e++){let t=(h[e].y+h[e+1].y)/2,n=t>T2(1)-.35?l:t>0?u.clone().multiplyScalar(.8):d.bottom;a.tri(h[e+1],h[e],_,n)}a.box(e.beam*.62,.16,.12,l,0,E2(1)+.1,g+.05);let v=[];for(let e=0;e<f.length;e++){let t=f[e],n=p[e][0],r=Math.max(0,-n.x-.14);v.push({l:Q(-r,n.y,n.z),r:Q(r,n.y,n.z),li:Q(-r,E2(t),n.z),ri:Q(r,E2(t),n.z)})}let y=new U(t.bulwark),b=d.cap,x=X.deck.clone(),S=X.deck.clone().multiplyScalar(.9),C=X.hullMid.clone().multiplyScalar(.9);for(let e=0;e<f.length-1;e++){let t=v[e],n=v[e+1],r=p[e],i=p[e+1];a.quad(t.l,t.li,n.li,n.l,y),a.quad(t.r,n.r,n.ri,t.ri,y),a.quad(r[0],t.l,n.l,i[0],b),a.quad(r[r.length-1],i[i.length-1],n.r,t.r,b);let o=Math.abs(n.li.y-t.li.y)/Math.max(.001,n.li.z-t.li.z)>1.5;for(let e=0;e<10;e++){let r=e/10,i=(e+1)/10,s=(e,t)=>e.li.clone().lerp(e.ri,t);a.quad(s(t,r),s(n,r),s(n,i),s(t,i),o?C:e%2?x:S)}}let w=-c+.755*e.length,T=X.hullDark,E=O2(e,.755)*.93-.14;a.box(E*2,.1,.1,T,0,E2(.765)+.95,w+.05);for(let e=0;e<=6;e++){let t=-E+e/6*E*2;Math.abs(t)<.9||a.box(.08,.95,.08,T,t,E2(.765)+.47,w+.05)}for(let e=-1;e<=1;e+=2)a.box(.7,.08,1,X.deck.clone().multiplyScalar(.8),e*.45,(E2(S2)+E2(.765))/2,w-.4,-.55,0,0);for(let t=-1;t<=1;t+=2){let n=w,r=c-.1,i=O2(e,.755)*.93,o=O2(e,1)*.93,s=e=>T2(e)+.55;for(let n=0;n<=6;n++){let r=.755+n/6*(.265-.02),i=-c+r*e.length,o=t*O2(e,r)*.92;a.box(.08,.55,.08,T,o,T2(r)+.27,i)}a.spar(Q(t*i,s(.755),n),Q(t*o,s(1),r),.06,.06,4,T)}a.spar(Q(-O2(e,1)*.93,T2(1)+.55,c-.1),Q(O2(e,1)*.93,T2(1)+.55,c-.1),.06,.06,4,T);let D=new k2;for(let t=-1;t<=1;t+=2){let n=t*O2(e,1)*.8,r=T2(1)+.9,i=c+.05;a.box(.1,.8,.1,X.hullDark,n,r-.5,i),a.cyl(.05,.22,.2,6,`#1d1d20`,A2(n,r+.42,i)),D.cyl(.16,.13,.42,6,`#ffcf73`,A2(n,r+.12,i))}for(let e=-2;e<=2;e++){let t=e*.62,n=E2(1)-.55;a.box(.5,.48,.06,`#2a1a10`,t,n,g+.04),D.box(.34,.32,.06,`#ffd88a`,t,n,g+.07)}let O=T2(0);a.spar(Q(0,-e.draft*.25,-c+.1),Q(0,O+.15,-c-.35),.14,.12,5,X.hullDark),a.add(new xo(.28,6,4),l,A2(0,O-.35,-c-.55,0,0,0)),a.add(new Yi(.22,.9,5),l,A2(0,O-.75,-c-.4,-.5,0,0));for(let t=-1;t<=1;t+=2){let n=.07,r=-c+n*e.length,i=t*O2(e,n);a.box(1.1,.22,.22,X.hullDark,i,T2(n)-.05,r,0,t*.5,0);let o=i+t*.25,s=T2(n)-1.4;a.box(.12,1.6,.12,`#26262a`,o,s,r+.3),a.add(new So(.45,.07,4,8,Math.PI),`#26262a`,A2(o,s-.75,r+.3,0,Math.PI/2,Math.PI)),a.box(.1,.1,1.2,X.hullDark,o,s+.65,r+.3)}a.box(.18,e.draft+T2(1)*.7,1,X.hullDark,0,(T2(1)*.7-e.draft)/2,c+.5),a.box(.22,.5,.22,X.hullDark,0,T2(1)*.7+.1,c+.15);let k=t=>{let n=t+.3,r=(n+c)/e.length,i=O2(e,r),o=T2(r)-.45;for(let e=-1;e<=1;e+=2){a.box(.5,.12,2.6,X.hullDark,e*(i+.15),o,n);for(let t=0;t<3;t++)a.cyl(.13,.13,.12,6,`#2b1d10`,A2(e*(i+.3),o+.12,n-.9+t*.9,0,0,Math.PI/2))}return{z:n,hw:i,y:o}},{z:A,hw:ee,y:j}=k(o.mastZ),te=o.squares.map(e=>k(e.z)),M=`#2a2a2e`;for(let i of n){let n=(i+c)/e.length,o=O2(e,n),s=E2(n);for(let e=-1;e<=1;e+=2){let n=e*(o*.955+.02);a.box(.04,.55,.68,`#1a110b`,n,r,i),a.box(.06,.6,.74,t.bulwark,n+e*.22,r+.44,i,0,0,e*-1);let c=e*(o-1.05);a.box(.9,.34,.7,`#5a3a22`,c,s+.25,i);for(let e of[-.32,.32])for(let t of[-.3,.3])a.cyl(.14,.14,.08,7,`#3b2616`,A2(c+t,s+.14,i+e,Math.PI/2,0,0));let l=Q(e*(o-1.55),r-.04,i),u=Q(e*(o+.28),r,i);a.spar(l,u,.25,.17,10,M),a.cyl(.2,.2,.12,10,M,A2(u.x-e*.06,u.y,i,0,0,Math.PI/2)),a.add(new xo(.11,6,4),M,A2(l.x-e*.08,l.y,i));for(let t=0;t<3;t++)a.add(new xo(.09,5,3),`#151517`,A2(c+e*.25,s+.1,i+.55+t*.2))}}for(let t of[.17,.9]){let n=-c+t*e.length;for(let r=-1;r<=1;r+=2){let i=r*O2(e,t)*.93,o=T2(t)+(t>S2?.55:0);a.box(.08,.35,.08,M,i,o+.15,n),a.spar(Q(i-r*.25,o+.35,n),Q(i+r*.45,o+.38,n),.08,.06,6,M)}}let N=t=>E2((t+c)/e.length),P=`#4a3020`,ne=s.hatch;a.box(1.9,.3,1.5,X.hullDark,0,N(ne)+.15,ne);for(let e=-2;e<=2;e++)a.box(1.7,.06,.07,P,0,N(ne)+.32,ne+e*.27);for(let e=-2;e<=2;e++)a.box(.07,.06,1.3,P,e*.36,N(ne)+.33,ne);a.box(1.2,.26,1.2,X.hullDark,0,N(s.foreHatch)+.13,s.foreHatch),a.box(1,.05,1,P,0,N(s.foreHatch)+.28,s.foreHatch);for(let e of[-1,1]){let t=s.pumps,n=e*.55,r=N(t);a.box(.26,.95,.26,`#6a4428`,n,r+.47,t),a.spar(Q(n,r+.95,t),Q(n+e*.6,r+1,t),.04,.04,4,X.hullDark)}let re=s.capstan;a.cyl(.32,.42,.9,8,`#6a4428`,A2(0,N(re)+.45,re)),a.cyl(.5,.5,.12,8,X.hullDark,A2(0,N(re)+.85,re));for(let e=0;e<4;e++)a.box(1.4,.07,.07,`#8a6a44`,0,N(re)+.88,re,0,e*Math.PI/4,0);let ie=s.windlass;a.spar(Q(-1.1,N(ie)+.45,ie),Q(1.1,N(ie)+.45,ie),.2,.2,8,`#6a4428`);for(let e=-1;e<=1;e+=2)a.box(.18,.7,.5,X.hullDark,e*1.15,N(ie)+.35,ie);{let e=s.boat,t=N(e)+.4,n=new xo(1,10,6,0,Math.PI*2,0,Math.PI/2);a.add(n,`#e6dcc2`,new H().compose(Q(0,t,e),new jt,Q(.85,.42,1.75))),a.box(.08,.06,3.5,l,0,t+.42,e);for(let t of[-1,1])a.box(1.9,.4,.18,X.hullDark,0,N(e+t*1)+.2,e+t*1)}let ae=(e,t,n=N(t))=>{a.cyl(.3,.3,.75,8,`#8b5e36`,A2(e,n+.37,t)),a.cyl(.32,.32,.06,8,`#2f2f33`,A2(e,n+.62,t)),a.cyl(.32,.32,.06,8,`#2f2f33`,A2(e,n+.12,t))},oe=s.stores;ae(-1.5,oe),ae(-.95,oe+.25),ae(1.5,oe-.3),a.box(.8,.6,.8,`#9c7447`,1.45,N(oe+.7)+.3,oe+.7,0,.3,0),a.box(.6,.45,.6,`#a57d50`,1.4,N(oe+.7)+.82,oe+.65,0,-.2,0);for(let e of[-1,1])a.add(new So(.32,.09,4,10),X.rope.clone().multiplyScalar(1.4),A2(e*.9,N(o.main.z)+.08,o.main.z+.8,Math.PI/2,0,0));{let e=s.wheel,t=N(e)+1.05;a.box(.25,1,.25,X.hullDark,0,N(e)+.5,e+.25),a.add(new So(.62,.05,4,14),`#6a4428`,A2(0,t,e,0,0,0));for(let n=0;n<8;n++){let r=n*Math.PI/4;a.box(.05,1.5,.05,`#6a4428`,0,t,e,0,0,r)}a.cyl(.12,.12,.3,6,`#3b2616`,A2(0,t,e+.05,Math.PI/2,0,0)),a.box(.4,.8,.4,`#6a4428`,0,N(e-1.1)+.4,e-1.1),a.cyl(.2,.2,.12,8,`#c9a54a`,A2(0,N(e-1.1)+.85,e-1.1))}a.box(1.4,.55,1.3,X.hullMid,0,N(s.skylight)+.27,s.skylight),a.box(1.2,.08,1.1,`#cfe3e6`,0,N(s.skylight)+.58,s.skylight);let se=X.hullDark,ce=`#8a5a34`,F=o.mastZ,le=N(F);a.spar(Q(0,le-.2,F),Q(0,o.mastTop+.6,F),.36,.26,10,ce),a.spar(Q(0,o.mastTop-1,F+.45),Q(0,o.topmastTop,F+.45),.18,.1,8,ce),a.add(new xo(.2,6,4),se,A2(0,o.topmastTop+.1,F+.45));for(let e=o.boomY+.6;e<o.gaffThroatY;e+=1.15)a.add(new So(.36,.05,3,10),`#a07a4c`,A2(0,e,F,Math.PI/2,0,0));a.box(2.6,.16,1.9,se,0,o.mastTop-.4,F+.15),a.box(.7,.4,1.3,se,0,o.mastTop+.6,F+.22),a.box(2.2,.1,.18,se,0,o.topmastTop-1.6,F+.45);let ue=P2(e,o),de=Q(0,T2(0)-.6,-c+2.2);a.spar(de,ue,.26,.12,8,ce),a.box(.5,.5,.5,se,0,T2(0)-.2,-c+.2),a.box(2,.1,.12,se,0,le+.8,F+.75),a.box(2,.1,.12,se,0,le+.8,F-.75);for(let e of[-1,1])for(let t of[-.75,.75])a.box(.12,.8,.12,se,e*.9,le+.4,F+t);let fe=[],pe=(e,t)=>fe.push(e.x,e.y,e.z,t.x,t.y,t.z),me=Q(0,o.mastTop-.3,F),he=Q(0,o.topmastTop-1.6,F+.45);for(let t=-1;t<=1;t+=2){let n=[];for(let e=0;e<3;e++){let r=Q(t*(ee+.3),j+.15,A-.9+e*.9),i=me.clone().add(Q(t*.35,0,0));pe(r,i),n.push([r,i])}for(let e=.08;e<.85;e+=.06)for(let t=0;t<n.length-1;t++)pe(n[t][0].clone().lerp(n[t][1],e),n[t+1][0].clone().lerp(n[t+1][1],e));pe(Q(t*1.25,o.mastTop-.35,F+.15),he.clone().add(Q(t*.15,0,0)));let r=.62;pe(Q(t*O2(e,r)*.95,T2(r)-.2,-c+r*e.length),Q(t*.12,o.topmastTop-1.4,F+.45)),pe(Q(t*O2(e,.08)*.95,T2(.08)-.6,-c+.08*e.length),de.clone().lerp(ue,.6))}if(o.squares.forEach((e,t)=>{let n=N(e.z);a.spar(Q(0,n-.2,e.z),Q(0,e.top+.6,e.z),.42,.3,10,ce),a.spar(Q(0,e.top-1,e.z+.45),Q(0,e.topmastTop,e.z+.45),.22,.12,8,ce),a.add(new xo(.22,6,4),se,A2(0,e.topmastTop+.1,e.z+.45)),a.box(3,.16,2.1,se,0,e.top-.4,e.z+.15),a.box(.8,.45,1.4,se,0,e.top+.6,e.z+.22),a.box(2.5,.1,.2,se,0,e.topmastTop-1.8,e.z+.45),a.box(2,.1,.12,se,0,n+.8,e.z+.75),a.box(2,.1,.12,se,0,n+.8,e.z-.75);let r=te[t],i=Q(0,e.top-.3,e.z),s=Q(0,e.topmastTop-1.8,e.z+.45);for(let t=-1;t<=1;t+=2){let n=[];for(let e=0;e<3;e++){let a=Q(t*(r.hw+.3),r.y+.15,r.z-.9+e*.9),o=i.clone().add(Q(t*.4,0,0));pe(a,o),n.push([a,o])}for(let e=.08;e<.85;e+=.06)for(let t=0;t<n.length-1;t++)pe(n[t][0].clone().lerp(n[t][1],e),n[t+1][0].clone().lerp(n[t+1][1],e));pe(Q(t*1.4,e.top-.35,e.z+.15),s.clone().add(Q(t*.15,0,0)))}let l=t===0?Q(0,T2(0)-.1,-c-.2):Q(0,N(o.squares[t-1].z)+1.2,o.squares[t-1].z);pe(Q(0,e.top-.4,e.z-.2),l);let u=t===0?ue:Q(0,o.squares[t-1].top-.2,o.squares[t-1].z);pe(Q(0,e.topmastTop-.8,e.z+.4),u)}),o.squares.length){let e=o.squares[o.squares.length-1];pe(Q(0,o.mastTop-.4,F-.2),Q(0,N(e.z)+1.2,e.z)),pe(Q(0,o.topmastTop-.8,F+.4),Q(0,e.top-.2,e.z))}else pe(Q(0,o.mastTop-.4,F-.2),Q(0,T2(0)-.1,-c-.2)),pe(Q(0,o.topmastTop-.8,F+.4),ue);pe(ue,Q(0,.3,-c-.1));let ge=new jr;return ge.setAttribute(`position`,new W(fe,3)),{hull:a.build(),glow:D.build(),rigging:ge}}function I2(e,t){let n=new jr;n.setAttribute(`position`,new _r(new Float32Array((e+1)*(t+1)*3),3));let r=[];for(let n=0;n<t;n++)for(let t=0;t<e;t++){let i=n*(e+1)+t,a=i+1,o=i+e+1,s=o+1;r.push(i,a,s,i,s,o)}n.setIndex(r);let i=new Float32Array((e+1)*(t+1)*2);for(let n=0;n<=t;n++)for(let r=0;r<=e;r++)i.set([r/e,n/t],(n*(e+1)+r)*2);return n.setAttribute(`sailUv`,new _r(i,2)),n}var L2=new V,R2=new V,z2=new V,B2=new V,V2=new V,H2=new V,U2=new V,W2=new V(0,1,0);function G2(e,t,n,r,i,a,o,s,c){let l=e.mesh.geometry.attributes.position,{nu:u,nv:d}=e;for(let e=0;e<=d;e++){let f=e/d;for(let d=0;d<=u;d++){let p=d/u;R2.copy(t).lerp(n,p),z2.copy(i).lerp(r,p),R2.lerp(z2,f);let m=Math.sin(Math.PI*p**.75)*(.35+.65*Math.sin(Math.PI*q(f*.9+.08,0,1))),h=s*Math.sin(c*13+p*6+f*3)*p;R2.addScaledVector(a,m*o+h*.4),l.setXYZ(e*(u+1)+d,R2.x,R2.y,R2.z)}}l.needsUpdate=!0,e.mesh.geometry.computeVertexNormals(),e.mesh.geometry.computeBoundingSphere()}var K2=new Map;function q2(e,t,n=1){let r=e.length/2,i=N2(e,n),a=t=>q((t+r)/e.length,0,1),o=i.main.z+.3,s=i.main.top-.32,c=e.length/20;return{deckAt:e=>E2(a(e)),innerHalfWidth:t=>Math.max(.3,O2(e,a(t))*.93-.14),outerHalfWidth:t=>O2(e,a(t)),bowZ:-r,sternZ:r,gunZ:t,mastZ:i.main.z,topY:s,wheelZ:i.deck.wheel,qdZ:-r+.745*e.length,ladderX:.45,crossings:[-4.5*c,3.5*c],shroudFoot:t=>({x:t*(O2(e,a(o))+.1),y:T2(a(o))+.05,z:o}),shroudHead:e=>({x:e*1.15,y:s-.25,z:i.main.z}),pumps:[{x:.55,z:i.deck.pumps},{x:-.55,z:i.deck.pumps}],hatch:{x:0,z:i.deck.hatch}}}var J2=1,Y2=class{root=new kn;hullGroup=new kn;boomGroup=new kn;gaff;topsailYard=new kn;footYard=new kn;main;topsail;jib;staysail;flag;flagPivot=new kn;flagMat;crew;boomAngle=0;lastTime=null;dims;hullMat;damage;rig;glowMat;sailMats=[];squareRig=[];constructor(e,t=_2.player){this.dims=e;let n=e.masts??1;this.rig=N2(e,n),this.root.name=`ship`,this.root.rotation.order=`YXZ`,this.root.add(this.hullGroup);let r=e.gunZ??[-3,.2,3.4],i=e.gunHeight??1.75,{crew:a,flag:o,jolly:s,art:c,...l}=t,u=`${e.length}|${e.beam}|${e.draft}|${n}|${r.join(`,`)}|${i}|${JSON.stringify(l)}`,d=K2.get(u);d||(d=F2(e,t,r,i,n),K2.set(u,d));let f=new No({vertexColors:!0,flatShading:!0,roughness:.82,side:2});this.hullMat=f;let p=new ti(d.hull,f);p.castShadow=p.receiveShadow=!0,p.userData.shared=!0,this.hullGroup.add(p),this.glowMat=new No({vertexColors:!0,emissive:`#ffb347`,emissiveIntensity:.9,roughness:.4});let m=new ti(d.glow,this.glowMat);m.userData.shared=!0,this.hullGroup.add(m);let h=new Mi(d.rigging,new bi({color:X.rope,transparent:!0,opacity:.85}));h.userData.shared=!0,this.hullGroup.add(h);let g=new No({color:t.sail,emissive:t.sail,emissiveIntensity:.26,flatShading:!0,roughness:1,side:2}),_=new No({color:`#8a5a34`,flatShading:!0,roughness:.85}),v=[],y=(e,t)=>{let n=$y(g);v.push(n),this.sailMats.push(n.material);let r=new ti(I2(e,t),n.material);return r.castShadow=!0,r.frustumCulled=!1,{mesh:r,nu:e,nv:t}};this.boomGroup.position.set(0,0,this.rig.mastZ),this.hullGroup.add(this.boomGroup);let b=new ti(X2(Q(0,this.rig.boomY,.35),Q(0,this.rig.boomY+.35,this.rig.boomLen),.17,.12),_);this.gaff=new ti(new Ji(.09,.14,1,7).translate(0,.5,0),_),b.castShadow=this.gaff.castShadow=!0,this.boomGroup.add(b,this.gaff),this.main=y(10,9),this.boomGroup.add(this.main.mesh);let x=new jr().setFromPoints([Q(0,this.rig.mastTop-.6,.3),Q(0,this.rig.gaffThroatY+(this.rig.gaffPeak.y-this.rig.gaffThroatY)*.5,this.rig.gaffPeak.z*.5),Q(0,this.rig.mastTop-.2,.3),Q(0,this.rig.gaffPeak.y-.1,this.rig.gaffPeak.z-.4),Q(0,this.rig.mastTop-.9,.3),Q(0,this.rig.boomY+.33,this.rig.boomLen-.3)]);this.boomGroup.add(new Mi(x,new bi({color:X.rope,transparent:!0,opacity:.85})));for(let[e,t,n]of[[this.footYard,this.rig.topsailFootY,this.rig.topsailFootW],[this.topsailYard,this.rig.topsailHeadY,this.rig.topsailHeadW]]){e.position.set(0,t,this.rig.mastZ+.45);let r=new ti(X2(Q(-n/2-.4,0,0),Q(n/2+.4,0,0),.13,.13),_);r.castShadow=!0,e.add(r),this.hullGroup.add(e)}this.topsail=y(8,5),this.hullGroup.add(this.topsail.mesh),this.jib=y(8,7),this.staysail=y(6,6),this.hullGroup.add(this.jib.mesh,this.staysail.mesh);for(let e of this.rig.squares){let t=[[e.courseY,e.courseW],[e.topsailFootY,e.topsailFootW],[e.topsailHeadY,e.topsailHeadW]].map(([t,n])=>{let r=new kn;r.position.set(0,t,e.z+.5);let i=new ti(X2(Q(-n/2-.4,0,0),Q(n/2+.4,0,0),.16,.16),_);return i.castShadow=!0,r.add(i),this.hullGroup.add(r),r}),n=y(9,6),r=y(8,5);this.hullGroup.add(n.mesh,r.mesh),this.squareRig.push({m:e,yards:t,course:n,topsail:r})}this.flagPivot.position.set(0,this.rig.topmastTop+.6,this.rig.mastZ+.45);let S=new yo(2.8,1.7,10,2);S.translate(1.4,0,0),S.userData.base=Float32Array.from(S.attributes.position.array),this.flagMat=new No({color:t.flag,side:2,roughness:1}),this.flag=new ti(S,this.flagMat),this.setFlag(t.flag,!1,t.art??(t.jolly?`jolly`:null)),this.flagPivot.add(this.flag),this.hullGroup.add(this.flagPivot),this.crew=new Ly(q2(e,r,n),Math.min(90,(e.crewMax??40)+24),t.crew,J2++),this.hullGroup.add(this.crew.group),g.dispose(),this.damage=new e2(this.root,p,e,v,J2),this.hullGroup.add(this.damage.mesh)}setLight(e,t){this.glowMat.emissiveIntensity=.9+3.2*t;for(let t of this.sailMats)t.emissiveIntensity=.26*e}shotHole(e,t,n){this.damage.hitAt(e,t,n)}setDamage(e,t){this.damage.update(e,t,this.hullMat)}get shotHoles(){return this.damage.holeCount}get crewSim(){return this.crew.sim}updateCrew(e,t){this.crew.update(e,t)}updateRig(e,t,n,r,i){let a=this.lastTime===null?1:q(i-this.lastTime,0,.1);this.lastTime=i;let o=Math.abs(e),s=e>=0?-1:1,c=o<40*K,l=(c?.6:.04)*t,u=t>.01,d=c?.05:.3+n*.7,f=s*q(10*K+(o-35*K)*.62,10*K,78*K),p=70*K*a;this.boomAngle+=q(f-this.boomAngle,-p,p),this.boomGroup.rotation.y=this.boomAngle;let m=Math.max(.12,q(t,0,1)),h=this.rig.boomY+.4+(this.rig.gaffThroatY-this.rig.boomY-.4)*m,g=h+(this.rig.gaffPeak.y-this.rig.gaffThroatY)*(.5+.5*m),_=this.rig.gaffPeak.z*(.55+.45*m);U2.set(0,h,.35),H2.set(0,g,_),this.gaff.position.copy(U2),this.gaff.quaternion.setFromUnitVectors(W2,L2.subVectors(H2,U2).normalize()),this.gaff.scale.set(1,H2.distanceTo(U2),1),this.main.mesh.visible=u,u&&(B2.set(0,this.rig.boomY+.2,.4),V2.set(0,this.rig.boomY+.5,this.rig.boomLen-.4),H2.y-=.15,U2.z=.4,L2.set(Math.sign(this.boomAngle||s),0,0),G2(this.main,B2,V2,H2,U2,L2,.55+d*1,l,i));let v=-Math.sign(e)*Math.min(32*K,(Math.PI-o)*.45);if(this.footYard.rotation.y=this.topsailYard.rotation.y=v,this.topsail.mesh.visible=t>.3,this.topsail.mesh.visible){let e=this.rig.topsailHeadY-.15,n=q((t-.3)/.7+.15,.15,1),r=e-(this.rig.topsailHeadY-this.rig.topsailFootY-.3)*n,a=this.rig.mastZ+.25,o=Math.cos(v),s=Math.sin(v),c=(e,t,n)=>n.set(e*o,t,a-e*s),u=this.rig.topsailHeadW/2,f=u+(this.rig.topsailFootW/2-u)*n;G2(this.topsail,c(-f,r,B2),c(f,r,V2),c(u,e,H2),c(-u,e,U2),L2.set(-s,0,-o),.4+d*.9,l,i+1)}for(let e of this.squareRig){for(let t of e.yards)t.rotation.y=v;let n=Math.cos(v),r=Math.sin(v),a=e.m.z+.3,o=(e,t,i)=>i.set(e*n,t,a-e*r);if(e.topsail.mesh.visible=t>.3,e.topsail.mesh.visible){let a=e.m.topsailHeadY-.15,s=q((t-.3)/.4+.2,.2,1),c=a-(e.m.topsailHeadY-e.m.topsailFootY-.3)*s,u=e.m.topsailHeadW/2,f=u+(e.m.topsailFootW/2-u)*s;G2(e.topsail,o(-f,c,B2),o(f,c,V2),o(u,a,H2),o(-u,a,U2),L2.set(-r,0,-n),.45+d*1,l,i+4+e.m.z)}if(e.course.mesh.visible=t>.6,e.course.mesh.visible){let a=e.m.courseY-.15,s=q((t-.6)/.4+.25,.25,1),c=a-(a-(T2((e.m.z+this.dims.length/2)/this.dims.length)+1.6))*s,u=e.m.courseW/2,f=u*(1+.08*s);G2(e.course,o(-f,c,B2),o(f,c,V2),o(u,a,H2),o(-u,a,U2),L2.set(-r,0,-n),.6+d*1.3,l,i+5+e.m.z)}}let y=this.dims,b=P2(y,this.rig),x=this.rig.fore,S=y.length/20,C=t>.01;if(this.jib.mesh.visible=this.staysail.mesh.visible=C,C){let e=Q(0,x.topmastTop-1.8,x.z+.3),t=b.clone().lerp(e,.04),n=1.2+o/Math.PI*2.6,r=Q(s*n*S,this.rig.boomY-.3,x.z-3.4*S),a=t.clone().lerp(e,Math.max(.25,m));G2(this.jib,t,r,a,a,this.headNormal(t,r,a,s),.3+d*.8,l,i+2);let c=Q(0,x.top-.6,x.z-.2),u=Q(0,T2(0)-.05,-y.length/2-.1),f=Q(s*(.8+n*.6)*S,T2(.25)-.1,x.z-1.3*S),p=u.clone().lerp(c,Math.max(.3,m));G2(this.staysail,u,f,p,p,this.headNormal(u,f,p,s),.25+d*.6,l,i+3)}let w=rd(e+Math.PI);this.flagPivot.rotation.y=-w+Math.PI/2;let T=this.flag.geometry.userData.base,E=this.flag.geometry.attributes.position,D=.15+q(r/12,0,1)*.35;for(let e=0;e<E.count;e++){let t=T[e*3];E.setZ(e,Math.sin(i*9-t*2.2)*D*(t/2.8))}E.needsUpdate=!0}headNormal(e,t,n,r){let i=new V().subVectors(t,e).cross(new V().subVectors(n,e)).normalize();return Math.sign(i.x)!==Math.sign(r)&&i.negate(),i}setFlag(e,t,n=null){let r=n===!0?s2(`jolly`):n?s2(n):null;this.flagMat.map=r,this.flagMat.color.set(r?`#ffffff`:e),this.flagMat.needsUpdate=!0,this.flagPivot.position.y=t?6.5:this.rig.topmastTop+.6}dispose(){this.crew.dispose(),this.crew.group.removeFromParent(),this.root.traverse(e=>{let t=e;(t.isMesh||e.isLineSegments)&&(e.userData.shared||t.geometry.dispose(),(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose()))}),this.root.removeFromParent()}setPose(e,t,n,r,i,a){this.root.position.set(e,t,n),this.root.rotation.set(i,-r,-a,`YXZ`)}};function X2(e,t,n,r){let i=t.clone().sub(e),a=i.length(),o=new Ji(r,n,a,7);return o.translate(0,a/2,0),o.applyQuaternion(new jt().setFromUnitVectors(new V(0,1,0),i.normalize())),o.translate(e.x,e.y,e.z),o}var Z2=e=>new U(e),Q2=new U(`#2fc4bd`),$2=new U(`#d9cf9e`),e4={dayHorizon:X.horizon.clone(),dayZenith:X.zenith.clone(),duskHorizon:Z2(`#e9a77e`),duskZenith:Z2(`#5b6fa8`),nightHorizon:Z2(`#0e1a2e`),nightZenith:Z2(`#081226`),overcast:Z2(`#9aa6ad`),storm:Z2(`#4f5a63`),fog:Z2(`#c3cdd1`),sunNoon:X.sun.clone(),sunLow:Z2(`#ffb27a`),moon:Z2(`#a9bde6`),flash:Z2(`#e8eeff`)};function t4(e,t=new V){let n=e>=5.5&&e<18.5,r=((n?e:(e+12)%24)-6)/12*Math.PI,i=Math.max(.12,Math.sin(r)*.85);return t.set(Math.cos(r),i,-.35).normalize(),{dir:t,moon:!n}}var n4=class{p;onLightning;lanterns=0;brightness=1;dread=0;flash=0;nextFlash=6;bg=new U;tmp=new U;tmp2=new U;dreadCol=new U;dir=new V;constructor(e,t){this.p=e,this.onLightning=t}update(e,t,n,r=0){let i=zh(e),a=Uh(e),o=q(1-Math.abs(a-.5)*2,0,1)*ld(.02,.2,a)*(1-t.cloud*.7),s=q(t.cloud*.75+t.storm*.25,0,1);if(this.flash=Math.max(0,this.flash-n*6),t.storm>.6&&(this.nextFlash-=n,this.nextFlash<=0)){this.nextFlash=4+Math.random()*10;let e=Math.random();this.flash=1-e*.6,this.onLightning?.(e)}let c=this.bg.copy(e4.nightHorizon).lerp(e4.dayHorizon,a).lerp(e4.duskHorizon,o*.8),l=this.tmp.copy(e4.nightZenith).lerp(e4.dayZenith,a).lerp(e4.duskZenith,o*.6),u=this.tmp2.copy(e4.overcast).lerp(e4.storm,t.storm).multiplyScalar(.12+.88*a);c.lerp(u,s),l.lerp(u,s);let d=e4.fog.clone().multiplyScalar(.12+.88*a);c.lerp(d,t.fog*.85),this.flash>0&&(c.lerp(e4.flash,this.flash*.5),l.lerp(e4.flash,this.flash*.5));let f=q(this.dread,0,1);f>0&&(this.dreadCol.setRGB(.1,.12,.11).multiplyScalar(.35+.65*a),c.lerp(this.dreadCol,f*.8),l.lerp(this.dreadCol,f*.7));let{scene:p,sun:m,hemi:h,bounce:g,ocean:_}=this.p;p.background.copy(c);let v=p.fog;v.color.copy(c);let y=Math.max(t.fog,t.rain*.55,t.storm*.6),b=1-a;v.near=r+60+220*(1-.97*t.fog)*(1-.35*y)*(1-.35*b),v.far=r+210+840*(1-.95*t.fog)*(1-.35*y)*(1-.35*b),v.near*=1-.6*f,v.far*=1-.55*f;let{dir:x,moon:S}=t4(i,this.dir),C=ld(0,.5,x.y),w=S?e4.moon:this.tmp2.copy(e4.sunLow).lerp(e4.sunNoon,C);m.color.copy(w);let T=Math.max(.12,1-.6*t.cloud-.25*t.storm-.2*t.fog);m.intensity=(S?.35:.4+2.2*a)*T*(1-.6*f),m.castShadow=!S&&a>.2,h.color.copy(l).lerp(e4.dayZenith,.25*a),h.groundColor.copy(X.deepWater).multiplyScalar(.25+.75*a),h.intensity=(.35+.75*a+.2*t.cloud*a)*(1-.4*t.storm)+this.flash*2.5,g.intensity=(.25+.85*a)*(1-.3*t.cloud),g.position.set(-x.x,.35,-x.z),this.brightness=q(.2+.8*a*(1-.35*t.cloud),0,1),this.lanterns=ld(.65,.05,a)+.35*t.fog*(1-a)+.25*t.storm,this.lanterns=q(this.lanterns,0,1);let E=_.material.uniforms;E.uSunDir.value.copy(x),E.uSunColor.value.copy(w).multiplyScalar((S?.45:1)*T),E.uHorizonColor.value.copy(c),E.uZenithColor.value.copy(l);let D=(.18+.82*a)*(1-.3*s-.25*t.storm)*(1-.6*f);E.uDeepColor.value.copy(X.deepWater).multiplyScalar(D),E.uScatterColor.value.copy(X.scatterWater).multiplyScalar(D*(1-.45*s)),E.uFoamColor.value.copy(X.foam).multiplyScalar(.12+.88*a),E.uShallowColor.value.copy(Q2).multiplyScalar(D*(1-.3*s)),E.uSandColor.value.copy($2).multiplyScalar(.1+.9*a*(1-.35*s)),E.uFogNear.value=v.near*.93,E.uFogFar.value=v.far*.86}strike(){this.nextFlash=0}get flashing(){return this.flash}},r4=class e{mesh;pos;drops;mat;static COUNT=2200;static SIZE=110;static HEIGHT=60;constructor(){let t=e.COUNT;this.drops=new Float32Array(t*3);for(let n=0;n<t;n++)this.drops[n*3]=(Math.random()-.5)*e.SIZE,this.drops[n*3+1]=Math.random()*e.HEIGHT,this.drops[n*3+2]=(Math.random()-.5)*e.SIZE;this.pos=new Float32Array(t*6);let n=new jr;n.setAttribute(`position`,new _r(this.pos,3)),this.mat=new bi({color:`#cfdbe6`,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),this.mesh=new Mi(n,this.mat),this.mesh.frustumCulled=!1,this.mesh.visible=!1}update(t,n,r,i,a,o,s,c=85){if(this.mesh.visible=n>.02,!this.mesh.visible)return;let l=Math.max(1,c/85);this.mesh.position.set(r,0,i),this.mesh.scale.setScalar(l),r=0,i=0;let u=Math.floor(e.COUNT*q(n,0,1)),d=o*.9,f=a.x*d,p=a.z*d,m=.06,h=e.SIZE/2;for(let n=0;n<u;n++){let a=this.drops[n*3]+f*t,o=this.drops[n*3+1]-22*t,s=this.drops[n*3+2]+p*t;o<0&&(o+=e.HEIGHT,a=(Math.random()-.5)*e.SIZE,s=(Math.random()-.5)*e.SIZE),a>h?a-=e.SIZE:a<-h&&(a+=e.SIZE),s>h?s-=e.SIZE:s<-h&&(s+=e.SIZE),this.drops[n*3]=a,this.drops[n*3+1]=o,this.drops[n*3+2]=s;let c=n*6;this.pos[c]=r+a,this.pos[c+1]=o,this.pos[c+2]=i+s,this.pos[c+3]=r+a-f*m,this.pos[c+4]=o+22*m,this.pos[c+5]=i+s-p*m}let g=this.mesh.geometry;g.setDrawRange(0,u*2),g.attributes.position.needsUpdate=!0,this.mat.opacity=(.18+.27*q(n,0,1))*(.4+.6*s)}};function i4(e,t){let n=e.index?e.toNonIndexed():e;n.deleteAttribute(`uv`);let r=n.attributes.position,i=new Float32Array(r.count*3),a=typeof t==`function`?null:new U(t);for(let e=0;e<r.count;e++){let n=a??t(r.getY(e));i.set([n.r,n.g,n.b],e*3)}return n.setAttribute(`color`,new _r(i,3)),n.computeVertexNormals(),n}function a4(e,t,n){let r=new jr,i=[0,0,n,-e,0,n+t,-e*.35,0,n+t*.55,0,0,n,e*.35,0,n+t*.55,e,0,n+t];return r.setAttribute(`position`,new W(i,3)),r}function o4(e,t,n,r=.85){let i=new _o(n.map((r,i)=>new B(Math.max(.001,r*t),(i/(n.length-1)-.5)*e)),10);return i.rotateX(-Math.PI/2),i.scale(1.1,r,1),i}function s4(){let e=1.55,t=new U(`#38434d`),n=new U(`#a9b3b8`),r=i4(o4(14,e,[.05,.25,.5,.78,.95,1,.97,.85,.62,.3]),r=>t.clone().lerp(n,At.smoothstep(-r,-.2,e*.9))),i=i4(a4(2.4,1.6,6.6),`#2f3940`),a=[-1,1].map(e=>{let t=new Gi(.25,.08,1).scale(1,1,1);t.translate(e*2.1,0,0),t.scale(1,1,1);let n=new H().makeRotationY(e*.9).premultiply(new H().makeRotationZ(-e*.35));return t.applyMatrix4(n),t.translate(e*.9,-.6,-2.2),i4(t,`#46525c`)}),o=i4(new Yi(.28,.6,4).translate(0,1.4674999999999998,2.6),`#2f3940`),s=av([r,i,...a,o]);return s.translate(0,-1.3175,0),s}function c4(){let e=2.4,t=.24,n=new U(`#2e3840`),r=new U(`#e3e8ea`),i=i4(o4(e,t,[.1,.22,.45,.7,.9,1,1,.96,.85,.66,.38],.9),e=>n.clone().lerp(r,At.smoothstep(-e,-.03,t*.8))),a=i4(new Ji(.05,.075,.16,6).rotateX(-Math.PI/2).translate(0,-.06,-1.26),`#3a4650`),o=new jr;o.setAttribute(`position`,new W([0,t*.85,-.1,0,t*.85,.35,0,.524,.38],3));let s=i4(a4(.36,.25,e/2-.05),`#4f5c66`),c=av([i,a,i4(o,`#283037`),s]);return c.translate(0,-.204,0),c}function l4(){let e=av([i4(new Ki(.09,.32,2,6).rotateX(Math.PI/2),`#f3f1ea`),i4(new Yi(.03,.09,4).rotateX(-Math.PI/2).translate(0,0,-.27),`#e0a630`)]),t=new jr;return t.setAttribute(`position`,new W([0,0,-.1,.62,0,.02,0,0,.1,.62,0,.02,.62,0,.1,0,0,.1],3)),t.setAttribute(`color`,new W([.8,.82,.84,.15,.15,.16,.8,.82,.84,.15,.15,.16,.6,.62,.64,.8,.82,.84],3)),t.computeVertexNormals(),{body:e,wing:t}}var u4=class{arch;effects;group=new kn;mat=new No({vertexColors:!0,flatShading:!0,roughness:.55,side:2});whaleGeo=s4();dolphinGeo=c4();whales=new Map;dolphins=[];gulls=[];gullFlock=new Map;gullGeo=l4();cryIn=2;constructor(e,t){this.arch=e,this.effects=t}handle(e,t){if(e.type!==`wildlife`)return;let n=t(e.x,e.z),r=this.effects,i=e=>(Math.random()-.5)*e;if(e.kind===`spout`){for(let t=0;t<18;t++)r.emit(`mist`,e.x+i(.6),n+1+t*.25,e.z+i(.6),i(1),5+Math.random()*4*e.size,i(1),2.2);for(let t=0;t<10;t++)r.emit(`spray`,e.x+i(.4),n+1.2,e.z+i(.4),i(2),6+Math.random()*5,i(2),1.4)}else if(e.kind===`breach`){for(let t=0;t<70;t++){let t=Math.random()*Math.PI*2,i=3+Math.random()*7;r.emit(`spray`,e.x+Math.cos(t)*3,n+.5,e.z+Math.sin(t)*3,Math.cos(t)*i,5+Math.random()*9,Math.sin(t)*i,1.8)}for(let t=0;t<16;t++)r.emit(`mist`,e.x+i(8),n+1,e.z+i(8),i(2),1+Math.random()*2,i(2),2.5)}else if(e.kind===`splash`||e.kind===`leap`){let t=e.kind===`splash`?9:5;for(let a=0;a<t;a++)r.emit(`spray`,e.x+i(.5),n+.1,e.z+i(.5),i(2.5),1.5+Math.random()*2.5,i(2.5),.9)}}update(e,t,n,r,i,a,o){let s=new Set;for(let n of e.whales){s.add(n.id);let e=this.whales.get(n.id);e||(e=new ti(this.whaleGeo,this.mat),e.rotation.order=`YXZ`,e.castShadow=!0,this.whales.set(n.id,e),this.group.add(e)),e.visible=n.rise>-9,e.scale.setScalar(n.length/14);let r=Math.sin(n.heading)*n.length*.35,i=-Math.cos(n.heading)*n.length*.35,a=Math.max(t(n.x,n.z),t(n.x+r,n.z+i),t(n.x-r,n.z-i))-.2;if(e.position.set(n.x,a+n.rise,n.z),e.rotation.set(n.pitch,-n.heading,n.phase===`breach`?Math.min(1,n.breachT)*.9:0),n.rise>-1.5&&n.phase!==`breach`&&Math.random()<o*5){let e=t(n.x,n.z),r=(Math.random()-.5)*n.length*.8,i=Math.sin(n.heading),a=-Math.cos(n.heading);this.effects.emit(`mist`,n.x+i*r,e+.3,n.z+a*r,0,.3,0,1.6)}}for(let[e,t]of this.whales)s.has(e)||(t.removeFromParent(),this.whales.delete(e));let c=e.pod?.members??[];for(;this.dolphins.length<c.length;){let e=new ti(this.dolphinGeo,this.mat);e.scale.setScalar(1.5),e.rotation.order=`YXZ`,e.castShadow=!0,this.dolphins.push(e),this.group.add(e)}return this.dolphins.forEach((e,n)=>{let r=c[n];if(e.visible=!!r,r&&(e.position.set(r.x,t(r.x,r.z)+r.rise,r.z),e.rotation.set(r.pitch,-r.heading,Math.sin(r.weave*1.3)*.15),r.leapT<0&&r.speed>2&&Math.random()<o*4)){let e=t(r.x,r.z);this.effects.emit(`spray`,r.x,e+.2,r.z,(Math.random()-.5)*1.5,.8+Math.random(),(Math.random()-.5)*1.5,.7)}}),this.updateGulls(n,r,i,a,o)}makeGull(e){let t=new kn;t.rotation.order=`YXZ`,t.add(new ti(this.gullGeo.body,this.mat));let n=[-1,1].map(e=>{let n=new ti(this.gullGeo.wing,this.mat);return n.scale.x=e,t.add(n),n});return t.scale.setScalar(1.6),this.group.add(t),{group:t,wings:n,cx:0,cz:0,r:20,h:15,w:.3,a:Math.random()*6.28,flap:Math.random()*6.28,follower:e}}updateGulls(e,t,n,r,i){let a=1/0;for(let r of this.arch.islands){let i=Math.hypot(r.x-e,r.z-t)-r.radius;a=Math.min(a,Math.hypot(r.x-n.x,r.z-n.z)-r.radius);let o=i<450,s=this.gullFlock.get(r.id);if(o&&!s){s=[];let e=Math.round(6+Math.min(10,r.radius/10));for(let t=0;t<e;t++){let e=this.makeGull(!1);e.cx=r.x+(Math.random()-.5)*r.radius*.6,e.cz=r.z+(Math.random()-.5)*r.radius*.6,e.r=r.radius*(.7+Math.random()*.7),e.h=10+Math.random()*16,e.w=(Math.random()<.5?-1:1)*(.12+Math.random()*.12),s.push(e)}this.gullFlock.set(r.id,s)}if(s)for(let e of s)e.group.visible=o}let o=this.gulls,s=a<220?3:0;for(;o.length<s;){let e=this.makeGull(!0);e.a=Math.random()*6.28,e.group.position.set(n.x+(Math.random()-.5)*60,30,n.z+(Math.random()-.5)*60),o.push(e)}o.forEach((e,t)=>{let r=t>=s;e.a+=i*(.5+t*.15);let a={x:-Math.sin(n.heading),z:Math.cos(n.heading)},o=r?e.group.position.x+a.x*40:n.x+a.x*(14+t*4)+Math.cos(e.a)*5,c=r?e.group.position.z+a.z*40:n.z+a.z*(14+t*4)+Math.sin(e.a)*5,l=r?40:13+t*2+Math.sin(e.a*1.3),u=e.group.position,d=Math.min(1,i*1.2),f=u.x,p=u.z;u.set(u.x+(o-u.x)*d,u.y+(l-u.y)*d,u.z+(c-u.z)*d),Math.hypot(u.x-f,u.z-p)>.001&&(e.group.rotation.y=Math.atan2(-(u.x-f),-(u.z-p))),this.flap(e,i,1)}),this.gulls=o.filter((e,t)=>{let r=t>=s&&Math.hypot(e.group.position.x-n.x,e.group.position.z-n.z)>150;return r&&e.group.removeFromParent(),!r});let c=null,l=null,u=260;for(let n of this.gullFlock.values())for(let a of n){if(!a.group.visible)continue;a.a+=a.w*i;let n=a.cx+Math.cos(a.a)*a.r,o=a.cz+Math.sin(a.a)*a.r;a.group.position.set(n,a.h+Math.sin(r*.6+a.flap)*1.5,o),a.group.rotation.set(0,-a.a-(a.w>0?0:Math.PI),(a.w>0?-1:1)*.35),this.flap(a,i,.6);let s=Math.hypot(n-e,o-t);s<u&&(u=s,l=a)}return!l&&this.gulls.length&&(l=this.gulls[0]),this.cryIn-=i,l&&this.cryIn<=0&&(this.cryIn=2+Math.random()*5,c={x:l.group.position.x,z:l.group.position.z}),c}flap(e,t,n){e.flap+=t*9;let r=Math.sin(e.flap*.11)>.3/n-.6?.08:Math.sin(e.flap)*.6;e.wings[0].rotation.z=r,e.wings[1].rotation.z=-r}},d4=class{effects;group=new kn;barrelGeo;barrelMat=new No({color:`#8b5e36`,roughness:.8,flatShading:!0});hoopMat=new No({color:`#2f2f33`,roughness:.6});sparkMat=new Ur({color:`#ffd27a`});meshes=new Map;constructor(e){this.effects=e,this.barrelGeo=new Ji(.55,.55,1.2,10)}update(e,t,n,r){let i=new Set;for(let a of e){i.add(a.id);let e=this.meshes.get(a.id);if(!e){e=new kn;let t=new ti(this.barrelGeo,this.barrelMat);t.castShadow=!0,e.add(t);for(let t of[-.38,.38]){let n=new ti(new So(.57,.05,4,12),this.hoopMat);n.rotation.x=Math.PI/2,n.position.y=t,e.add(n)}let n=new ti(new xo(.16,6,4),this.sparkMat);n.position.set(0,.75,0),n.name=`spark`,e.add(n),e.scale.setScalar(1.4),this.meshes.set(a.id,e),this.group.add(e)}let o=t(a.x,a.z);e.position.set(a.x,o+.15,a.z),e.rotation.set(Math.sin(n*1.7+a.id)*.25,a.id,Math.cos(n*1.3+a.id)*.25);let s=Math.max(0,1-a.age/30);e.getObjectByName(`spark`).scale.setScalar(.7+.6*Math.abs(Math.sin(n*(14+(1-s)*30)+a.id))),Math.random()<r*(6+(1-s)*18)&&this.effects.emit(`ember`,a.x,o+1.3,a.z,(Math.random()-.5)*1.5,1.5+Math.random()*2,(Math.random()-.5)*1.5,.5)}for(let[e,t]of this.meshes)i.has(e)||(t.removeFromParent(),t.traverse(e=>{e.isMesh&&e.geometry!==this.barrelGeo&&e.geometry.dispose()}),this.meshes.delete(e))}},f4=class{cb;el;note=``;arming=null;constructor(e,t){this.cb=t,this.el=document.createElement(`div`),this.el.className=`pause-wrap`,this.el.hidden=!0,e.appendChild(this.el),this.el.addEventListener(`click`,e=>{if(e.target===this.el)return this.close();let t=e.target.closest(`button`);t&&(this.cb.click?.(),this.act(t.dataset.act??``))})}get open(){return!this.el.hidden}toggle(){this.open?this.close():this.show()}show(){this.note=``,this.arming=null,this.el.hidden=!1,this.render()}close(){this.open&&(this.el.hidden=!0,this.cb.resume())}refresh(){this.open&&this.render()}act(e){let t=this.cb.soundMode(),n=this.arming;switch(this.arming=null,this.note=``,e){case`resume`:return this.close();case`save`:{let e=this.cb.save();this.note=e??`Voyage saved.`;break}case`load`:if(n===`load`)return this.cb.load?.();this.arming=`load`,this.note=`Anything since the last save will be lost. Click again to load.`;break;case`new`:if(n===`new`)return this.cb.newVoyage();this.arming=`new`,this.note=`This voyage will be left behind (your save is kept until you next save). Click again to start afresh.`;break;case`music`:this.cb.setSoundMode(t===`all`?`effects`:`all`);break;case`sound`:this.cb.setSoundMode(t===`off`?`all`:`off`);break;case`fullscreen`:this.cb.toggleFullscreen();break;case`flag`:return this.cb.designFlag();case`controls`:this.close(),this.cb.showControls();return}this.render()}render(){let e=this.cb.soundMode(),t=e===`all`,n=e!==`off`,r=this.cb.fullscreen(),i=this.cb.lastSaved(),a=e=>`<span class="sw ${e?`on`:``}">${e?`On`:`Off`}</span>`;this.el.innerHTML=`
      <div class="pause panel" role="dialog" aria-label="Paused">
        <h2>Paused</h2>
        <div class="who">${this.cb.who()}</div>
        <button data-act="resume" class="primary"><kbd>Esc</kbd> Resume</button>
        <div class="group">
          <button data-act="save">Save voyage</button>
          <div class="sub">${i?`Last saved ${i}`:`Not saved yet`}</div>
          <button data-act="load" ${this.cb.load?``:`disabled`} class="${this.arming===`load`?`arming`:``}">${this.arming===`load`?`Click again to load`:`Load last save`}</button>
        </div>
        <div class="group">
          <button data-act="music" class="toggle"><span>Music</span>${a(t)}</button>
          <button data-act="sound" class="toggle"><span>Sound</span>${a(n)}</button>
          <button data-act="fullscreen" class="toggle"><span>Full screen</span>${a(r)}</button>
          <button data-act="flag">Design your flag</button>
          <button data-act="controls">Controls <kbd>H</kbd></button>
        </div>
        <button data-act="new" class="${this.arming===`new`?`arming`:``}">${this.arming===`new`?`Click again for a new voyage`:`New voyage`}</button>
        <div class="note">${this.note}</div>
      </div>`}},p4=class{onDone;el;done=!1;constructor(e,t,n){this.onDone=t,this.el=document.createElement(`div`),this.el.className=`pause-wrap naming-wrap`,this.el.innerHTML=`
      <form class="pause naming panel" autocomplete="off">
        <h2>A new voyage</h2>
        <p class="lead">Every pirate needs a name, and so does her ship.</p>
        <label>Your ship<input name="ship" maxlength="28" value="${m1}" spellcheck="false" /></label>
        <label>Her captain<input name="captain" maxlength="28" value="${h1}" spellcheck="false" /></label>
        <button type="button" data-flag>Design your flag</button>
        <button type="submit" class="primary"><kbd>Enter</kbd> Set sail</button>
      </form>`,e.appendChild(this.el);let r=this.el.querySelector(`form`);r.addEventListener(`submit`,e=>{e.preventDefault(),this.finish()}),r.querySelector(`[data-flag]`).addEventListener(`click`,()=>n?.());let i=r.elements.namedItem(`ship`);setTimeout(()=>{i.focus(),i.select()},0)}get open(){return!this.done}finish(){if(this.done)return;this.done=!0;let e=this.el.querySelector(`form`),t=e.elements.namedItem(`ship`).value,n=e.elements.namedItem(`captain`).value;this.el.remove(),this.onDone(t,n)}},m4=`fathom.flag`,h4=4e5,g4=()=>{try{return typeof localStorage>`u`?null:localStorage}catch{return null}};function _4(e){return typeof e==`string`&&e.length<=h4&&/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(e)}function v4(e=g4()){try{let t=e?.getItem(m4);return _4(t)?t:null}catch{return null}}function y4(e,t=g4()){try{if(!t)return!1;if(e===null)t.removeItem(m4);else if(_4(e))t.setItem(m4,e);else return!1;return!0}catch{return!1}}function b4(e,t,n,r,i){let a=i?Math.max(n/e,r/t):Math.min(n/e,r/t);return{x:(n-e*a)/2,y:(r-t*a)/2,w:e*a,h:t*a}}function x4(e,t,n,r,i,a,o=60){if(r=Math.floor(r),i=Math.floor(i),r<0||i<0||r>=t||i>=n)return;let s=(i*t+r)*4,c=e[s],l=e[s+1],u=e[s+2],d=new Uint8Array(t*n),f=[i*t+r];for(d[f[0]]=1;f.length;){let r=f.pop(),i=r*4;if(Math.abs(e[i]-c)+Math.abs(e[i+1]-l)+Math.abs(e[i+2]-u)>o)continue;e[i]=a[0],e[i+1]=a[1],e[i+2]=a[2],e[i+3]=255;let s=r%t;for(let e of[s>0?r-1:-1,s<t-1?r+1:-1,r-t,r+t])e<0||e>=t*n||d[e]||(d[e]=1,f.push(e))}}var S4=[[`brush`,`Brush`],[`line`,`Line`],[`rect`,`Box`],[`disc`,`Disc`],[`fill`,`Fill`],[`emblem`,`Emblem`]],C4=[`#141212`,`#ece6d6`,`#b3261e`,`#d9a632`,`#1f3766`,`#2f78b8`,`#2f7a46`,`#6b3a78`,`#c86a2a`,`#6b4a2e`,`#8c8c88`,`#e48aa0`],w4=30,T4=26214400,E4=class{root;cb;el;cv;g;file;tool=`brush`;colour=C4[1];size=12;mirror=!1;emblem=`skull`;undoStack=[];redoStack=[];stroke=null;picture=null;plain=!1;note=``;constructor(e,t){this.root=e,this.cb=t,this.el=document.createElement(`div`),this.el.className=`pause-wrap flag-wrap`,this.el.hidden=!0,this.el.innerHTML=`
      <div class="pause flagger panel" role="dialog" aria-label="Design your flag">
        <h2>Your flag</h2>
        <div class="cols">
          <div class="cloth"><canvas width="256" height="160" data-flag></canvas>
            <div class="sub">The left edge is at the mast. Drop an image here to use it.</div></div>
          <div class="tools">
            <div class="row" data-tools>${S4.map(([e,t])=>`<button type="button" data-tool="${e}">${t}</button>`).join(``)}</div>
            <div class="row" data-emblems>${f2.map(e=>`<button type="button" data-emblem="${e.id}">${e.name}</button>`).join(``)}</div>
            <div class="row swatches">${C4.map(e=>`<button type="button" data-colour="${e}" style="background:${e}" title="${e}" aria-label="Colour ${e}"></button>`).join(``)}<input type="color" data-custom title="Any colour" aria-label="Any colour" /></div>
            <label class="slider">Size <input type="range" min="2" max="120" data-size /></label>
            <label class="tick"><input type="checkbox" data-mirror /> Mirror left and right</label>
            <div class="row"><button type="button" data-act="undo">Undo</button><button type="button" data-act="redo">Redo</button><button type="button" data-act="clear" title="One plain colour">Clear to colour</button></div>
            <div class="row"><button type="button" data-act="image">Use an image…</button><button type="button" data-act="fit">Fit whole</button><button type="button" data-act="jolly">Jolly Roger</button></div>
          </div>
        </div>
        <input type="file" accept="image/*" hidden data-file />
        <div class="note" data-note></div>
        <div class="row ends"><button type="button" data-act="cancel"><kbd>Esc</kbd> Cancel</button><button type="button" data-act="save" class="primary">Fly this flag</button></div>
      </div>`,this.cv=this.el.querySelector(`canvas`),this.g=this.cv.getContext(`2d`,{willReadFrequently:!0}),this.file=this.el.querySelector(`[data-file]`),this.wire()}get open(){return!this.el.hidden}show(){this.root.appendChild(this.el),this.undoStack=[],this.redoStack=[],this.stroke=null,this.picture=null,this.note=``,this.el.hidden=!1,a2(this.g),this.plain=!0;let e=this.cb.current();if(e){let t=new Image;t.onload=()=>{this.open&&!this.undoStack.length&&(this.g.drawImage(t,0,0,256,160),this.plain=!1)},t.src=e}this.sync()}close(){this.open&&(this.el.hidden=!0,this.el.remove(),this.stroke=null,this.cb.closed())}wire(){this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;this.cb.click?.();let n=t.dataset;this.note=``,n.tool?this.tool=n.tool:n.emblem?(this.emblem=n.emblem,this.tool=`emblem`,this.size<40&&(this.size=90)):n.colour?this.colour=n.colour:n.act&&this.act(n.act),this.open&&this.sync()}),this.el.querySelector(`[data-custom]`).addEventListener(`input`,e=>{this.colour=e.target.value,this.sync()}),this.el.querySelector(`[data-size]`).addEventListener(`input`,e=>this.size=Number(e.target.value)),this.el.querySelector(`[data-mirror]`).addEventListener(`change`,e=>this.mirror=e.target.checked),this.file.addEventListener(`change`,()=>{let e=this.file.files?.[0];this.file.value=``,e&&this.load(e)}),this.el.addEventListener(`dragover`,e=>e.preventDefault()),this.el.addEventListener(`drop`,e=>{e.preventDefault();let t=e.dataTransfer?.files[0];t&&this.load(t)}),this.cv.addEventListener(`pointerdown`,e=>{if(e.button!==0)return;e.preventDefault(),this.cv.setPointerCapture(e.pointerId);let t=this.at(e);this.remember(),this.stroke={x0:t.x,y0:t.y,...t,before:this.grab()},this.draw(t.x,t.y),(this.tool===`fill`||this.tool===`emblem`)&&(this.stroke=null)}),this.cv.addEventListener(`pointermove`,e=>{if(!this.stroke)return;let t=this.at(e);this.draw(t.x,t.y)});let e=()=>{this.stroke=null};this.cv.addEventListener(`pointerup`,e),this.cv.addEventListener(`pointercancel`,e),window.addEventListener(`keydown`,e=>{this.open&&(e.stopPropagation(),e.code===`Escape`?(e.preventDefault(),this.close()):(e.ctrlKey||e.metaKey)&&(e.code===`KeyZ`||e.code===`KeyY`)&&(e.preventDefault(),this.act(e.code===`KeyY`||e.shiftKey?`redo`:`undo`),this.sync()))},!0)}at(e){let t=this.cv.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width*256,y:(e.clientY-t.top)/t.height*160}}grab(){return this.g.getImageData(0,0,256,160)}remember(){this.undoStack.push(this.grab()),this.undoStack.length>w4&&this.undoStack.shift(),this.redoStack=[],this.picture=null,this.plain=!1,this.sync()}draw(e,t){let n=this.stroke,r=this.g;r.fillStyle=r.strokeStyle=this.colour,r.lineCap=r.lineJoin=`round`,r.lineWidth=this.size,(this.tool===`line`||this.tool===`rect`||this.tool===`disc`)&&r.putImageData(n.before,0,0);let i=this.mirror?[e=>e,e=>256-e]:[e=>e];for(let a of i)switch(this.tool){case`brush`:case`line`:{let i=this.tool===`brush`?n.x:n.x0,o=this.tool===`brush`?n.y:n.y0;r.beginPath(),r.moveTo(a(i),o),r.lineTo(a(e)+.01,t),r.stroke();break}case`rect`:r.fillRect(Math.min(a(n.x0),a(e)),Math.min(n.y0,t),Math.abs(e-n.x0),Math.abs(t-n.y0));break;case`disc`:r.beginPath(),r.arc(a(n.x0),n.y0,Math.hypot(e-n.x0,t-n.y0),0,Math.PI*2),r.fill();break;case`fill`:{let n=this.grab(),i=parseInt(this.colour.slice(1),16);x4(n.data,256,160,a(e),t,[i>>16&255,i>>8&255,i&255]),r.putImageData(n,0,0);break}case`emblem`:p2(r,this.emblem,a(e),t,this.size,this.colour)}n.x=e,n.y=t}act(e){switch(e){case`undo`:case`redo`:{let t=e===`undo`?this.undoStack:this.redoStack,n=e===`undo`?this.redoStack:this.undoStack,r=t.pop();if(!r)return;n.push(this.grab()),this.g.putImageData(r,0,0),this.picture=null,this.plain=!1,this.stroke=null;return}case`clear`:this.remember(),this.g.fillStyle=this.colour,this.g.fillRect(0,0,256,160);return;case`jolly`:this.remember(),a2(this.g),this.plain=!0;return;case`image`:this.file.click();return;case`fit`:this.picture&&(this.picture.fill=!this.picture.fill,this.place());return;case`cancel`:return this.close();case`save`:this.cb.save(this.plain?null:this.cv.toDataURL(`image/png`))?this.close():this.note=`She's flying it, but the browser wouldn't keep it: it'll be gone next time.`;return}}load(e){let t=e=>{this.note=e,this.sync()};if(!e.type.startsWith(`image/`))return t(`That isn't an image file.`);if(e.size>T4)return t(`That image is too big (25 MB at most).`);let n=URL.createObjectURL(e),r=new Image;r.onload=()=>{if(URL.revokeObjectURL(n),this.open){if(!r.naturalWidth||!r.naturalHeight)return t(`That image can't be used.`);this.remember(),this.picture={img:r,under:this.grab(),fill:!0},this.place(),this.note=`Draw over it if you like, or switch between filling the flag and fitting the whole picture.`,this.sync()}},r.onerror=()=>{URL.revokeObjectURL(n),t(`That image couldn't be read.`)},r.src=n}place(){let e=this.picture;this.g.putImageData(e.under,0,0);let t=b4(e.img.naturalWidth,e.img.naturalHeight,256,160,e.fill);this.g.fillStyle=this.colour,this.g.fillRect(0,0,256,160),this.g.imageSmoothingQuality=`high`,this.g.drawImage(e.img,t.x,t.y,t.w,t.h)}sync(){let e=e=>this.el.querySelector(e);this.el.querySelectorAll(`[data-tool]`).forEach(e=>e.classList.toggle(`on`,e.dataset.tool===this.tool)),this.el.querySelectorAll(`[data-emblem]`).forEach(e=>e.classList.toggle(`on`,this.tool===`emblem`&&e.dataset.emblem===this.emblem)),this.el.querySelectorAll(`[data-colour]`).forEach(e=>e.classList.toggle(`on`,e.dataset.colour===this.colour)),e(`[data-emblems]`).hidden=this.tool!==`emblem`,e(`[data-custom]`).value=this.colour,e(`[data-size]`).value=String(this.size),e(`[data-act="undo"]`).disabled=!this.undoStack.length,e(`[data-act="redo"]`).disabled=!this.redoStack.length;let t=e(`[data-act="fit"]`);t.disabled=!this.picture,t.textContent=this.picture&&!this.picture.fill?`Fill the flag`:`Fit whole`,e(`[data-note]`).textContent=this.note}},D4=[`Revenge`,`Sea Wolf`,`Black Gull`,`Fortune`,`Raven`,`Corsair`,`Wanderer`,`Scourge`,`Night Heron`,`Defiance`],O4=e=>e.spec.id;function k4(e,t,n){let r=t.upgrades[n]??0,i=ap(O4(t),n,r);return i===null?{ok:!1,text:`The ${t.name} already has the best ${np[n].name.toLowerCase()}.`}:e.gold<i?{ok:!1,text:`Not enough gold for the shipwright.`}:(e.gold-=i,t.upgrades={...t.upgrades,[n]:r+1},t.spec=sp(O4(t),t.upgrades),{ok:!0,text:`${np[n].name} fitted to the ${t.name} for ${i} gold.`})}function A4(e,t,n){let r=e.vessels.find(t=>t.id===e.playerId);return ep[t].price-(n?0:Gg(r))}function j4(e,t,n){if(e.docked===null)return{ok:!1,text:`You must be in port.`};let r=e.arch.islands.find(t=>t.id===e.docked);if(r.kind!==`port`)return{ok:!1,text:`Only a port shipyard builds ships.`};let i=e.vessels.find(t=>t.id===e.playerId),a=ep[t],o=A4(e,t,n);if(i.gold<o)return{ok:!1,text:`Not enough gold.`};if(n&&Sg(e).length>=4)return{ok:!1,text:`Your fleet is full: sell the old ship instead.`};if(!n&&gd(i.cargo)>a.cargoCapacity)return{ok:!1,text:`Her hold is too small for your cargo: sell some first.`};let s=new Set(e.vessels.map(e=>e.name)),c=n?D4.find(e=>!s.has(e))??`Prize ${e.nextId}`:i.name,l=xf(e.nextId++,c,`player`,a,i.ship.x,i.ship.z,i.ship.heading);l.gold=i.gold-o,i.gold=0;let u=Math.min(a.crewMax,n?Math.max(0,Math.floor(i.crew+1e-9)-1):i.crew);if(l.crew=u,i.crew-=u,l.crewWeights={...i.crewWeights},l.preset=i.preset,l.ammo=i.ammo,l.kegs=Math.min(r1(l),i.kegs),i.kegs-=l.kegs,e.vessels.push(l),e.playerId=l.id,Jm(e,l,r),n){Cg(i,{kind:`hold`}),M4(e,i,r.id);let t=Math.ceil(i.crew-1e-9);return{ok:!0,text:`The ${c} (${a.name.toLowerCase()}) is yours for ${o} gold. The ${i.name} rides at anchor with ${t} hand${t===1?``:`s`}: hire her more in the tavern.`}}return l.cargo={...i.cargo},e.vessels=e.vessels.filter(e=>e!==i),{ok:!0,text:`The new ${a.name.toLowerCase()} is yours, and takes the name ${c}: ${o>=0?`${o} gold after the old ship`:`the shipyard pays you ${-o} gold over`}.`}}function M4(e,t,n){let r=e.arch.islands.find(e=>e.id===n).dock,i=Math.sin(r.heading),a=-Math.cos(r.heading);t.ship.x=r.x+i*45-a*40,t.ship.z=r.z+a*45+i*40,t.ship.heading=r.heading,t.ship.speed=0,t.ship.sail=0,t.ship.sailTarget=0}function N4(e,t){return e.docked!==null&&!t.hired&&t.id!==e.playerId&&Vg(e,e.docked).includes(t)}function P4(e,t){if(!N4(e,t))return{ok:!1,text:`She isn't here, or she's on charter.`};let n=e.vessels.find(t=>t.id===e.playerId),r=e.arch.islands.find(t=>t.id===e.docked);t.gold+=n.gold,n.gold=0;let i=Math.max(0,Math.min(Math.floor(n.crew+1e-9)-1,Math.floor(t.spec.crewMax-t.crew+1e-9)));n.crew-=i,t.crew+=i,t.crewWeights={...n.crewWeights},t.preset=n.preset,t.ammo=n.ammo,t.team=`player`,t.status=`active`,t.order=null,t.grappledWith=null,delete e.ai[t.id],e.playerId=t.id;for(let n of Sg(e))n.order?.kind===`escort`&&n.order.target===t.id&&(n.order={kind:`escort`});Cg(n,{kind:`hold`}),Jm(e,t,r),M4(e,n,r.id);let a=Math.ceil(n.crew-1e-9);return{ok:!0,text:`You hoist your flag in the ${t.name}, and ${i} hands come across. The ${n.name} rides at anchor with ${a} hand${a===1?``:`s`}, awaiting orders.`}}function F4(e,t){let n=e=>{if(e.kind===`escort`&&e.target!==void 0){let n=t.findIndex(t=>t.id===e.target);return n>=0?{kind:`escort`,escortIndex:n}:{kind:`escort`}}return e.kind===`repair`?{...e,then:n(e.then)}:{...e}};return{name:e.name,x:e.ship.x,z:e.ship.z,heading:e.ship.heading,hull:e.hull,leak:e.leak,water:e.water,sails:e.sails,crew:e.crew,ammo:e.ammo,gold:e.gold,cargo:{...e.cargo},order:e.order?n(e.order):null,hired:e.hired,type:e.spec.id,upgrades:{...e.upgrades}}}function I4(e,t){let n=e?.kind;if(n===`repair`){let n=e,r=t.arch.islands.find(e=>e.id===n.at&&e.dock&&(e.kind===`base`||e.kind===`port`)),i=I4(n.then,t);return r?{kind:`repair`,at:r.id,then:i.kind===`repair`?{kind:`follow`}:i}:i.kind===`repair`?{kind:`follow`}:i}if(n===`escort`)return{kind:`escort`};if(n===`trade`){let n=e,r=t.ports.map(e=>e.islandId);return r.includes(n.a)&&r.includes(n.b)&&r.includes(n.to)?{kind:`trade`,a:n.a,b:n.b,to:n.to}:{kind:`hold`}}return n===`follow`||n===`guard`||n===`hold`?{kind:n}:{kind:`follow`}}function L4(e,t=new Date){let n=D1(e);return{version:1,seed:e.seed,time:e.time,savedAt:t.toISOString(),player:{x:n.ship.x,z:n.ship.z,heading:n.ship.heading,hull:n.hull,leak:n.leak,water:n.water,sails:n.sails,crew:n.crew,crewWeights:{...n.crewWeights},preset:n.preset,ammo:n.ammo,gold:n.gold,cargo:{...n.cargo},name:n.name,type:n.spec.id,upgrades:{...n.upgrades},kegs:n.kegs},ports:e.ports.map(e=>({islandId:e.islandId,stocks:Object.fromEntries(md.map(t=>[t,e.market[t].stock]))})),store:{...e.store},fog:zm(e.fog),discovered:[...e.discovered],tally:{...e.tally},knownPrices:JSON.parse(JSON.stringify(e.knownPrices)),waypoints:e.waypoints.map(e=>({...e})),docked:e.docked,notoriety:e.notoriety,rep:{...e.rep},missions:e.missions.filter(e=>e.kind===`deliver`||e.kind===`privateer`).map(e=>({...e})),letters:e.letters.map(e=>({...e})),maps:e.maps.map(e=>({...e})),cachesFound:e.caches.filter(e=>e.found).map(e=>e.id),captain:e.captain,base:{buildings:[...e.base.buildings],builtDay:e.base.builtDay,stocks:e.base.market?Object.fromEntries(md.map(t=>[t,e.base.market[t].stock])):void 0,take:e.base.smugglerTake},fleet:(e=>e.map(t=>F4(t,e)))(e.vessels.filter(t=>t.team===`player`&&t.id!==e.playerId&&t.status===`prize`))}}var R4=(e,t)=>typeof e==`number`&&Number.isFinite(e)?e:t;function z4(e){let t=hd();if(e&&typeof e==`object`)for(let n of md)t[n]=Math.max(0,Math.floor(R4(e[n],0)));return t}function B4(e,t={}){if(!e||typeof e!=`object`||e.version!==1||typeof e.seed!=`number`)throw Error(`Not a compatible save`);let n=w1(e.seed>>>0,t);n.time=R4(e.time,0);let r=D1(n),i=e.player;typeof i.name==`string`&&i.name.trim()&&(r.name=g1(i.name,r.name)),n.captain=g1(e.captain,h1),r.upgrades=cp(i.upgrades),r.spec=sp(tp(i.type)?i.type:`sloop`,r.upgrades),r.ship.x=R4(i.x,r.ship.x),r.ship.z=R4(i.z,r.ship.z),r.ship.heading=R4(i.heading,r.ship.heading),r.hull=R4(i.hull,1),r.leak=R4(i.leak,0),r.water=R4(i.water,0),r.sails=R4(i.sails,1),r.crew=Math.min(r.spec.crewMax,R4(i.crew,r.spec.crewMax)),i.crewWeights&&(r.crewWeights={...r.crewWeights,...i.crewWeights}),r.preset=i.preset===`custom`||Hd.includes(i.preset)?i.preset:`balanced`,r.ammo=bf.includes(i.ammo)?i.ammo:`round`,r.gold=Math.max(0,Math.floor(R4(i.gold,0))),r.kegs=Math.max(0,Math.min(r1(r),Math.floor(R4(i.kegs,r1(r))))),r.cargo=z4(i.cargo);for(let t of e.ports??[]){let e=n.ports.find(e=>e.islandId===t.islandId);if(e)for(let n of md)e.market[n].stock=Math.max(0,R4(t.stocks?.[n],e.market[n].stock))}n.store=z4(e.store),typeof e.fog==`string`&&Bm(n.fog,e.fog),n.discovered=Array.from(new Set([...n.discovered,...(e.discovered??[]).filter(e=>n.arch.islands.some(t=>t.id===e))])),n.tally={sunk:R4(e.tally?.sunk,0),captured:R4(e.tally?.captured,0),raided:R4(e.tally?.raided,0),treasure:R4(e.tally?.treasure,0)},n.notoriety=Math.min(100,Math.max(0,R4(e.notoriety,0)));for(let t of Ed)n.rep[t]=Math.min(100,Math.max(-100,R4(e.rep?.[t],n.rep[t])));n.missions=(Array.isArray(e.missions)?e.missions:[]).filter(e=>e&&(e.kind===`deliver`||e.kind===`privateer`)&&Ed.includes(e.giver)),n.nextMissionId=Math.max(1,...n.missions.map(e=>e.id+1)),n.letters=(Array.isArray(e.letters)?e.letters:[]).filter(e=>e&&Ed.includes(e.giver)&&Ed.includes(e.against));let a=new Set(Array.isArray(e.cachesFound)?e.cachesFound:[]);for(let e of n.caches)e.found=a.has(e.id);n.maps=(Array.isArray(e.maps)?e.maps:[]).filter(e=>n.caches.some(t=>t.id===e?.cacheId&&!t.found)&&Number.isFinite(e.cx)&&Number.isFinite(e.cz)).map(e=>({cacheId:e.cacheId,cx:e.cx,cz:e.cz,r:R4(e.r,95),hint:String(e.hint??``)})),n.knownPrices=e.knownPrices&&typeof e.knownPrices==`object`?e.knownPrices:{},n.waypoints=Array.isArray(e.waypoints)?e.waypoints.filter(e=>Number.isFinite(e?.x)&&Number.isFinite(e?.z)).slice(0,12).map(e=>({x:e.x,z:e.z})):[];let o=[];for(let t of(Array.isArray(e.fleet)?e.fleet:[]).slice(0,4)){if(typeof t?.name!=`string`)continue;let e=cp(t.upgrades),r=xf(n.nextId++,t.name,`player`,sp(tp(t.type)?t.type:`sloop`,e),R4(t.x,0),R4(t.z,0),R4(t.heading,0));r.upgrades=e,r.hull=R4(t.hull,1),r.leak=R4(t.leak,0),r.water=R4(t.water,0),r.sails=R4(t.sails,1),r.crew=Math.min(r.spec.crewMax,Math.max(1,R4(t.crew,6))),r.ammo=bf.includes(t.ammo)?t.ammo:`round`,r.gold=Math.max(0,R4(t.gold,0)),r.cargo=z4(t.cargo),r.hired=!!t.hired,Cg(r,I4(t.order,n)),n.vessels.push(r),o.push({v:r,save:t})}let s=(e.fleet??[]).slice(0,4),c=(e,t)=>{let n=e;if(n&&t){if(t.kind===`escort`&&typeof n.escortIndex==`number`){let e=o.find(e=>e.save===s[n.escortIndex]);e&&(t.target=e.v.id)}t.kind===`repair`&&n.kind===`repair`&&c(n.then,t.then)}};for(let e of o)c(e.save.order,e.v.order),e.v.order?.kind===`escort`&&e.v.order.target===e.v.id&&(e.v.order={kind:`escort`});if(e.base&&Array.isArray(e.base.buildings)){if(n.base.buildings=Zh.filter(t=>e.base.buildings.includes(t)),n.base.builtDay=typeof e.base.builtDay==`number`?e.base.builtDay:null,n.base.smugglerTake=Math.max(0,R4(e.base.take,0)),n.base.buildings.includes(`trader`)){n.base.market=xd();for(let t of md)n.base.market[t].stock=Math.max(0,R4(e.base.stocks?.[t],n.base.market[t].stock))}n.base.buildings.includes(`smugglers`)&&(n.base.smugglerTimer=60)}return n.docked=e.docked!==null&&n.arch.islands.some(t=>t.id===e.docked&&t.dock)?e.docked:null,n}var V4=`
float fhash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float fnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(fhash(i), fhash(i + vec2(1, 0)), u.x), mix(fhash(i + vec2(0, 1)), fhash(i + vec2(1, 1)), u.x), u.y);
}
float ffbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * fnoise(p); p = p * 2.07 + 13.7; a *= 0.5; } return s; }
`,H4=`
varying vec2 vXZ;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vXZ = wp.xz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,U4=`
uniform sampler2D uFog;
uniform vec3 uMap; // origin, size (world)
varying vec2 vXZ;
${V4}
void main() {
  vec2 uv = (vXZ - uMap.xx) / uMap.y;
  float e = texture2D(uFog, uv).r;
  // Beyond the edge of the chart there's nothing to explore: open (dark) sea.
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) e = 1.0;
  // Torn edge: noise pushes the cut in and out.
  float rag = e + (ffbm(vXZ / 38.0) - 0.5) * 0.4 + (fnoise(vXZ / 6.0) - 0.5) * 0.06;
  if (rag > 0.6) discard;

  // Aged paper: broad blotches, fibres, foxing spots.
  float blot = ffbm(vXZ / 150.0);
  float fibre = fnoise(vXZ * vec2(0.9, 0.22)) * 0.5 + fnoise(vXZ * vec2(0.2, 1.1)) * 0.5;
  float fox = max(0.0, ffbm(vXZ / 26.0 + 7.0) - 0.56) * 2.6;
  vec3 paper = vec3(0.89, 0.78, 0.53) * (1.0 + (blot - 0.5) * 0.22 + (fibre - 0.5) * 0.06);
  paper -= vec3(0.03, 0.07, 0.11) * fox;

  // Rhumb lines every 250 m.
  vec2 g = abs(fract(vXZ / 250.0 + 0.5) - 0.5) * 250.0;
  float line = 1.0 - smoothstep(0.3, 1.2, min(g.x, g.y));
  paper = mix(paper, vec3(0.50, 0.37, 0.22), line * 0.3);

  // Scorched rim toward the explored waters.
  float burn = smoothstep(0.28, 0.58, rag);
  paper = mix(paper, vec3(0.40, 0.24, 0.10), burn * 0.9);
  paper *= 1.0 - smoothstep(0.52, 0.6, rag) * 0.5;

  // Colours above are authored in sRGB; the pipeline works in linear.
  gl_FragColor = vec4(pow(max(paper, 0.0), vec3(2.2)) * 1.08, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,W4=4.5,G4=class{fog;mesh;texture;data;version=-1;mapUniform;constructor(e){this.fog=e,this.data=new Uint8Array(e.size*e.size),this.texture=new ii(this.data,e.size,e.size,D,l),this.texture.magFilter=this.texture.minFilter=o,this.texture.wrapS=this.texture.wrapT=t,this.mapUniform={value:new V(e.origin,e.size*e.cell,0)};let n=new jo({vertexShader:H4,fragmentShader:U4,uniforms:{uFog:{value:this.texture},uMap:this.mapUniform}});this.mesh=new ti(new yo(4e3,4e3).rotateX(-Math.PI/2),n),this.mesh.position.y=W4,this.mesh.frustumCulled=!1,this.mesh.name=`unexplored-parchment`}update(e,t){if(this.mesh.position.x=e,this.mesh.position.z=t,this.fog.version!==this.version){this.version=this.fog.version;let e=this.fog.cells;for(let t=0;t<e.length;t++)this.data[t]=e[t]?255:0;this.texture.needsUpdate=!0}}patch(e){if(e.userData.fogMasked)return;e.userData.fogMasked=!0;let t=e.onBeforeCompile;e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uFogMask={value:this.texture},n.uniforms.uFogMap=this.mapUniform,n.vertexShader=n.vertexShader.replace(`void main() {`,`varying vec2 vFogXZ;
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
  vec4 fogWp = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    fogWp = instanceMatrix * fogWp;
  #endif
  vFogXZ = (modelMatrix * fogWp).xz;`),n.fragmentShader=n.fragmentShader.replace(`void main() {`,`uniform sampler2D uFogMask;\nuniform vec3 uFogMap;\nvarying vec2 vFogXZ;\n${V4}\nvoid main() {`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
  vec2 fogUv = (vFogXZ - uFogMap.xx) / uFogMap.y;
  float fogE = texture2D(uFogMask, fogUv).r + (ffbm(vFogXZ / 38.0) - 0.5) * 0.4;
  if (fogUv.x < 0.0 || fogUv.y < 0.0 || fogUv.x > 1.0 || fogUv.y > 1.0) fogE = 1.0;
  if (fogE < 0.55) discard;`)};let n=e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>n()+`|fogmask`,e.needsUpdate=!0}patchAll(e){e.traverse(e=>{let t=e.material;if(t)for(let e of Array.isArray(t)?t:[t])this.patch(e)})}},K4=8,q4=44,J4=1056,Y4=new U(`#6b2230`),X4=new U(`#b2626a`),Z4=class{onSplash;group=new kn;arms;mantle;shadow;glimpses=[];rise=0;shadowA=0;time=0;m=new H;q=new jt;s=new V;p=new V;constructor(e){this.onSplash=e,this.group.name=`kraken`;let t=new No({color:0xffffff,roughness:.42,metalness:.05});this.arms=new pi(new xo(1,9,7),t,J4),this.arms.instanceMatrix.setUsage(We),this.arms.frustumCulled=!1,this.arms.count=0;for(let e=0;e<J4;e++)this.arms.setColorAt(e,Y4);this.group.add(this.arms),this.mantle=new kn;let n=new ti(new xo(1,20,14),new No({color:Y4,roughness:.4}));n.scale.set(4.2,3,10),n.position.z=6;let r=new ti(new Yi(4.5,5,3),new No({color:Y4.clone().multiplyScalar(.8),roughness:.5}));r.rotation.x=Math.PI/2,r.scale.set(1.6,1,.25),r.position.set(0,.3,15.5);let i=new No({color:0xc9a032,emissive:3811332,roughness:.15}),a=new Ur({color:328965});for(let e of[-1,1]){let t=new ti(new xo(.95,16,12),i);t.position.set(e*3.5,1.6,-.6);let n=new ti(new xo(.6,12,8),a);n.scale.set(.5,1.2,.5),n.position.set(e*.95,0,0),t.add(n),this.mantle.add(t)}this.mantle.add(n,r),this.mantle.visible=!1,this.group.add(this.mantle);let o=new qi(1,40).rotateX(-Math.PI/2),s=Q4();this.shadow=new ti(o,new Ur({map:s,transparent:!0,depthWrite:!1,opacity:0,color:0})),this.shadow.scale.set(9,1,20),this.shadow.renderOrder=2,this.group.add(this.shadow)}handle(e){if(e.kind===`stir`||e.kind===`lurch`){let t=e.kind===`lurch`?2:+(Math.random()<.5);for(let n=0;n<t;n++)this.glimpses.push({side:Math.random()<.5?-1:1,along:Math.random()*1.6-.8,age:0,life:3.2+Math.random(),height:e.kind===`lurch`?11:7})}}update(e,t,n,r){this.time+=r;let i=this.time,a=e.stage===`attack`,o=e.stage===`stirring`||e.stage===`warned`;if(e.stage===`none`&&!this.glimpses.length&&this.rise<=0&&this.shadowA<=.01){this.group.visible=!1,this.rise=0;return}this.group.visible=!0;let s=this.rise;this.rise=a?Math.min(1,this.rise+r/1.8):Math.max(0,this.rise-r/1.5);let c={x:Math.sin(t.heading),z:-Math.cos(t.heading)},l={x:Math.cos(t.heading),z:Math.sin(t.heading)},u=Math.max(1,t.beam/6),d=(e,n,r,i)=>i.set(t.x+l.x*e+c.x*r,n,t.z+l.z*e+c.z*r),f=n(t.x,t.z),p=a?.65:e.stage===`stirring`?.5:o?.22:0;this.shadowA+=(p-this.shadowA)*Math.min(1,r*.8);let m=i*.25;if(d(Math.sin(m)*t.beam*(a?.3:2.2),0,Math.cos(m)*t.length*(a?.1:.6),this.p),this.shadow.position.set(this.p.x,f+.35,this.p.z),this.shadow.rotation.y=-t.heading+Math.sin(m)*.6,this.shadow.scale.set(9*u,1,22*u),this.shadow.material.opacity=this.shadowA,this.mantle.visible=this.rise>.05,this.mantle.visible){d(t.beam*.5+6*u,0,0,this.p);let e=Math.sin(i*.9)*.4;this.mantle.position.set(this.p.x,Math.min(f,t.y+2)-6+this.rise*4.4+e,this.p.z),this.mantle.rotation.set(-.18,-t.heading-Math.PI/2,0),this.mantle.scale.setScalar(u)}this.rise>0&&s===0&&this.onSplash?.(this.p.x,f,this.p.z,!0);let h=0,g=(e,t,n,r,i)=>{h>=J4||(this.s.setScalar(r),this.m.compose(this.p.set(e,t,n),this.q,this.s),this.arms.setMatrixAt(h,this.m),this.arms.setColorAt(h,i?X4:Y4),h++)},_=(e,t,n,r,a,o,s,c,l,f)=>{for(let p=0;p<q4;p++){let m=p/43,h=m*Math.min(1,f*1.15),_=Math.sin(i*3.1+l+m*7)*.7*m+Math.sin(i*1.7+l*2+m*3)*.4,v=e+(n-e)*h+_*.6,y=t+(r-t)*h+Math.cos(i*2.3+l+m*5)*.5*m,b=Math.sin(Math.PI*Math.min(1,h*1.1))*s*f,x=a+(o-a)*h*h+b;d(v,x,y,this.p);let S=c*(1-m*.82)*u;g(this.p.x,this.p.y,this.p.z,S,!1),m>.4&&p%3==0&&g(this.p.x,this.p.y-S*.55,this.p.z,S*.45,!0)}},v=t.beam*.5,y=t.length*.5;if(this.rise>0)for(let e=0;e<K4;e++){let n=e<5?1:-1,r=e%5/4-.5+(e>=5?.15:0),i=Math.max(0,Math.min(1,this.rise*1.6-e*.08));if(i<=0)continue;let a=n*(v+4.5*u),o=r*t.length*.9;_(a,o,-n*v*(.2+.5*(e*37%5)/5),o*.8+Math.sin(e)*2,Math.min(f,t.y+1)-2,t.y+2.2,6.5*u,1.05,e*1.3,i)}for(let e of this.glimpses){e.age+=r;let t=Math.sin(Math.PI*Math.min(1,e.age/e.life));e.age<r*1.5&&(d(e.side*(v+5*u),0,e.along*y,this.p),this.onSplash?.(this.p.x,f,this.p.z,!1));let n=e.side*(v+5*u),i=e.along*y;_(n,i,e.side*(v+1.2),i+3,f-2,f+3,e.height,.9,e.along*9,t)}this.glimpses=this.glimpses.filter(e=>e.age<e.life),this.arms.count=h,this.arms.instanceMatrix.needsUpdate=!0,this.arms.instanceColor&&(this.arms.instanceColor.needsUpdate=!0)}get showing(){return{arms:this.arms.count,mantle:this.mantle.visible,shadow:this.shadowA}}};function Q4(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,4,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.55,`rgba(255,255,255,0.7)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Vi(e);return r.colorSpace=Re,r}var $4=class{group=new kn;gem;beam;ring;constructor(){let e=new Ur({color:`#ff5a3c`,transparent:!0,opacity:.28,depthWrite:!1,fog:!1});this.beam=new ti(new Ji(.9,1.6,70,10,1,!0).translate(0,35,0),e),this.gem=new ti(new vo(2.2,0),new No({color:`#c0281c`,emissive:`#7a1008`,flatShading:!0})),this.ring=new ti(new bo(43.8,45,64).rotateX(-Math.PI/2),new Ur({color:`#ffd9a0`,transparent:!0,opacity:.45,depthWrite:!1,side:2})),this.ring.position.y=2.2,this.group.add(this.beam,this.gem,this.ring),this.group.visible=!1,this.group.name=`waypoint`}update(e,t,n){this.group.visible=!!e,e&&(this.group.position.set(e.x,0,e.z),this.gem.position.y=9+Math.sin(t*2)*.8,this.gem.rotation.y=t*1.2,this.beam.material.opacity=At.clamp(n/400,.08,.3),this.ring.material.opacity=.3+.15*Math.sin(t*3))}};function e3(e,t,n){let r=e.index?e.toNonIndexed():e;r.applyMatrix4(n);for(let e of Object.keys(r.attributes))e!==`position`&&r.deleteAttribute(e);let i=new U(t),a=r.attributes.position.count,o=new Float32Array(a*3);for(let e=0;e<a;e++)o.set([i.r,i.g,i.b],e*3);return r.setAttribute(`color`,new _r(o,3)),r}var t3=(e,t,n,r=1,i=0)=>new H().compose(new V(e,t,n),new jt().setFromAxisAngle(new V(0,1,0),i),new V(r,r,r));function n3(){let e=av([e3(new Zi(1.1,0),`#8d857a`,t3(0,.6,0)),e3(new Zi(.85,0),`#9a9184`,t3(.2,1.75,.1,1,.7)),e3(new Zi(.6,0),`#a39a8a`,t3(-.1,2.6,0,1,1.4)),e3(new Zi(.4,0),`#b0a796`,t3(.05,3.2,.05,1,2.1)),e3(new Ji(.06,.08,2.4,5),`#6a5236`,t3(.5,3.4,.3)),e3(new Gi(.05,.4,.6),`#a3261b`,t3(.5,4.3,.6))]);return e.computeVertexNormals(),e}function r3(){let e=av([e3(new Ji(1.6,1.2,.3,10),`#5a4128`,t3(0,.05,0)),e3(new So(1.8,.35,4,10).rotateX(Math.PI/2),`#b89a6a`,t3(0,.15,0)),e3(new Gi(1.2,.7,.8),`#6b4428`,t3(0,.45,0,1,.4)),e3(new Gi(1.2,.12,.8),`#6b4428`,t3(-.15,1.05,-.32,1,.4).multiply(new H().makeRotationX(-1.1))),e3(new Gi(1,.1,.6),`#e0b43a`,t3(0,.82,0,1,.4)),e3(new Ji(.05,.05,1.8,4),`#6a5236`,t3(1.6,.8,.4).multiply(new H().makeRotationZ(.5)))]);return e.computeVertexNormals(),e}function i3(){let e=av([e3(new xo(1,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),`#7a5a3a`,new H().compose(new V(0,.55,0),new jt,new V(.9,.5,2.1))),e3(new Gi(1.5,.08,.3),`#a07a4c`,t3(0,.55,.5)),e3(new Gi(1.5,.08,.3),`#a07a4c`,t3(0,.55,-.6)),e3(new Ji(.04,.04,2.6,4).rotateZ(1.3),`#c9a66b`,t3(.2,.7,0))]);return e.computeVertexNormals(),e}var a3=class{group=new kn;cairns=new Map;chests=new Map;boat;material=new No({vertexColors:!0,flatShading:!0,roughness:.9});constructor(e){let t=n3(),n=r3();for(let r of e){let e=new ti(t,this.material);e.position.set(r.x,r.y-.2,r.z),e.castShadow=!0,this.cairns.set(r.id,e);let i=new ti(n,this.material);i.position.set(r.x,r.y-.1,r.z),i.visible=!1,this.chests.set(r.id,i),this.group.add(e,i)}this.boat=new ti(i3(),this.material),this.boat.visible=!1,this.group.add(this.boat),this.group.name=`treasure`}get materials(){return[this.material]}update(e){for(let t of e.caches)this.cairns.get(t.id).visible=!t.found,this.chests.get(t.id).visible=t.found;let t=e.dig;if(this.boat.visible=!!t,!t)return;let n=e.caches.find(e=>e.id===t.cacheId),r=e.vessels.find(t=>t.id===e.playerId);if(!n||!r)return;let i=r.ship.x-n.x,a=r.ship.z-n.z,o=Math.hypot(i,a)||1,s=n.x,c=n.z;for(let t=0;t<o&&(s=n.x+i/o*t,c=n.z+a/o*t,!(e.heightAt(s,c)<.4));t+=2);this.boat.position.set(s,Math.max(.3,e.heightAt(s,c)),c),this.boat.rotation.y=Math.atan2(i,a)}},o3=class{arrow;pin;constructor(e){this.arrow=document.createElement(`div`),this.arrow.className=`wp-arrow`,this.arrow.innerHTML=`<div class="wp-tip"></div><div class="wp-label"></div>`,this.pin=document.createElement(`div`),this.pin.className=`wp-pin`,e.append(this.arrow,this.pin),this.arrow.hidden=this.pin.hidden=!0}update(e,t,n,r){let i=e.vessels.find(t=>t.id===e.playerId),a=Oh(e.waypoints,i.ship.x,i.ship.z);if(!a||r||e.docked!==null){this.arrow.hidden=this.pin.hidden=!0;return}let o=e.waypoints[0],s=`${e.waypoints.length>1?`1/${e.waypoints.length} · `:``}${a.dist<1e3?`${Math.round(a.dist/10)*10} m`:`${(a.dist/1e3).toFixed(1)} km`} · ${Math.round(id(a.bearing)/K).toString().padStart(3,`0`)}°`,c=n(o.x,4,o.z);if(c.visible&&c.x>40&&c.y>40&&c.x<innerWidth-40&&c.y<innerHeight-40){this.pin.hidden=!1,this.arrow.hidden=!0,this.pin.style.transform=`translate(${c.x}px, ${c.y}px)`,this.pin.textContent=s;return}this.pin.hidden=!0,this.arrow.hidden=!1;let l=n(i.ship.x,2,i.ship.z),u=a.bearing-t,d=Math.min(innerWidth,innerHeight)*.16,f=l.x+Math.sin(u)*d,p=l.y-Math.cos(u)*d;this.arrow.style.transform=`translate(${f}px, ${p}px)`,this.arrow.firstElementChild.style.transform=`translate(-50%, -50%) rotate(${u/K}deg)`,this.arrow.lastElementChild.textContent=s}},s3=[[`follow`,`Follow`,`Keep station astern of your flagship`],[`escort`,`Escort`,`Keep station on a ship you choose and engage enemies that come near her`],[`guard`,`Guard`,`Patrol off the hideout and drive off hunters`],[`trade`,`Trade`,`Run cargo on the best route between ports you know, and send you the profit`],[`hold`,`Hold`,`Furl sails and wait here`],[`repair`,`Repair`,`Put into the nearest friendly harbour for repairs (free at the hideout, paid at a port), then carry on`]],c3=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`],l3=class{getWorld;onClick;el;shown=!0;last=0;suppressed=!1;constructor(e,t,n){this.getWorld=t,this.onClick=n,this.el=document.createElement(`div`),this.el.className=`fleet panel`,e.appendChild(this.el),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let n=this.getWorld(),r=n.vessels.find(e=>e.id===Number(t.dataset.ship)),i=D1(n);if(t.dataset.order&&r){let e=t.dataset.order===`escort`&&r.order?.kind===`escort`?r.order.target:void 0;jg(n,r,t.dataset.order,e)}if(t.dataset.escort&&r&&jg(n,r,`escort`,Number(t.dataset.escort)),t.dataset.crew&&r){let e=Number(t.dataset.crew);e>0?Ug(i,r,e):Ug(r,i,-e)}t.dataset.hide!==void 0&&this.toggle(!1),this.onClick?.(),this.render()})}toggle(e){this.shown=e??!this.shown,this.render()}update(e,t=!1){t!==this.suppressed&&(this.suppressed=t,this.last=0),e-this.last<250||(this.last=e,this.render())}render(){let e=this.getWorld(),t=Sg(e);if(this.el.hidden=!this.shown||this.suppressed||t.length===0||e.docked!==null,this.el.hidden)return;let n=D1(e),r=t.map(t=>{let r=Math.hypot(t.ship.x-n.ship.x,t.ship.z-n.ship.z),i=cd(t.ship.x-n.ship.x,t.ship.z-n.ship.z),a=r<60?`alongside`:`${r<1e3?`${Math.round(r/10)*10} m`:`${(r/1e3).toFixed(1)} km`} ${c3[Math.round(i/K/45)%8]}`,o=t.order?.kind??`follow`,s=yg[o];t.order?.kind===`trade`&&(s+=` → ${e.arch.islands.find(e=>e.id===t.order.to)?.name??``}`),t.order?.kind===`repair`&&(s+=` at ${e.arch.islands.find(e=>e.id===t.order.at)?.name??``}`);let c=o===`escort`?Dg(e,t):null;c&&(s+=` the ${c.name}`);let l=o===`escort`?Og(e,t):[],u=e.vessels.some(n=>Km(e,n)&&Math.hypot(n.ship.x-t.ship.x,n.ship.z-t.ship.z)<200),d=Hg(e,n,t);return`<div class="fleet-ship">
        <div class="fs-head"><b>${t.name}</b> <span class="type">${t.spec.name.toLowerCase()}</span>${t.hired?` <span class="tag">chartered</span>`:``} <span class="where">${a}</span></div>
        <div class="fs-doing ${u?`bad`:``}">${u?`Under fire! `:``}${s}</div>
        <div class="fs-stats">crew ${Cf(t)}/${t.spec.crewMax}${t.crew<t.spec.sailingCrew?` <span class="bad">short-handed</span>`:``} · hull ${Math.round(t.hull*100)}% · hold ${gd(t.cargo)}/${t.spec.cargoCapacity}</div>
        <div class="fs-orders">${s3.map(([e,n,r])=>`<button data-ship="${t.id}" data-order="${e}" title="${r}" class="${e===o?`on`:``}${e===`repair`&&Ag(t)&&o!==`repair`?` attn`:``}">${n}</button>`).join(``)}</div>
        ${l.length>1?`<div class="fs-escort">Protect: ${l.map(e=>`<button data-ship="${t.id}" data-escort="${e.id}" class="${e===c?`on`:``}" title="Keep station on the ${e.name} and fight off anyone who comes near her">${e.name}</button>`).join(``)}</div>`:``}
        <div class="fs-crew">Hands: <button data-ship="${t.id}" data-crew="-2" ${d?``:`disabled`} title="Two hands back to the ${n.name}">← 2</button><button data-ship="${t.id}" data-crew="2" ${d?``:`disabled`} title="Send two hands across">2 →</button>${d?``:`<span class="hint">come alongside to swap hands</span>`}</div>
      </div>`});this.el.innerHTML=`<div class="fleet-title">Your fleet <span>${t.length}/4</span><button data-hide title="Hide (O)">×</button></div>${r.join(``)}`}},u3=[196,214,208],d3=[168,214,204],f3=[214,190,136],p3=[170,168,108],m3=[70,50,28];function h3(e,t){let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`),i=r.createImageData(e,e),a=(e,t)=>[e*.8+t*.6,t*.8-e*.6],o=(e,t)=>[e*.5-t*.87,t*.5+e*.87],s=e/1024;for(let n=0;n<e;n++)for(let r=0;r<e;r++){let[c,l]=a(r/s,n/s),[u,d]=o(r/s,n/s),f=Lf(c/140,l/140,t)*.5+Lf(u/61,d/61,t+1)*.3+Lf(c/23,l/23,t+5)*.2,p=Lf(u/3.1,d/3.1,t+2)*.5+Lf(c/1.7,l/1.7,t+3)*.5,m=Lf(u/17,d/17,t+4),h=Lf(c/9,l/9,t+6),g=Math.max(0,m*.7+h*.3-.62)*3,_=1+f*.08+p*.02-g*.14,v=(n*e+r)*4;i.data[v]=q(233*_,0,255),i.data[v+1]=q(212*_-g*10,0,255),i.data[v+2]=q(160*_-f*14-g*18,0,255),i.data[v+3]=255}return r.putImageData(i,0,0),n}var g3=class{bed;getWorld;land;paper;explored;fogVersion=-1;lastExploredBuild=0;mini;full;fullWrap;lastMini=0;dirty=!0;view={x:0,z:0,span:4e3};drag=null;constructor(e,t,n){this.bed=t,this.getWorld=n;let{data:r,n:i,min:a,range:o}=t;this.land=new Uint8ClampedArray(i*i*4);let s=(e,t)=>r[q(t,0,i-1)*i+q(e,0,i-1)]/255*o+a;for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=s(t,e),r;if(n>0)r=s(t+1,e)<=0||s(t-1,e)<=0||s(t,e+1)<=0||s(t,e-1)<=0?m3:n>9?p3:f3;else{let e=Math.min(1,-n/14);r=d3.map((t,n)=>t+(u3[n]-t)*e)}let a=(e*i+t)*4;this.land[a]=r[0],this.land[a+1]=r[1],this.land[a+2]=r[2]}this.paper=h3(1024,7),this.explored=document.createElement(`canvas`),this.explored.width=this.explored.height=i,this.mini=document.createElement(`canvas`),this.mini.className=`minimap`,this.mini.width=this.mini.height=200,e.appendChild(this.mini),this.mini.title=`Open the chart (Tab)`,this.mini.addEventListener(`click`,()=>this.toggle(!0)),this.fullWrap=document.createElement(`div`),this.fullWrap.className=`chart-wrap`,this.fullWrap.hidden=!0,this.fullWrap.innerHTML=`
      <div class="chart panel">
        <div class="chart-title">
          <span class="name">Chart of the Islands</span>
          <button data-chart="centre">Centre on ship</button>
          <button data-chart="clear">Clear course</button>
          <button data-chart="close"><kbd>Tab</kbd> Close</button>
        </div>
        <div class="chart-maps" data-maps></div>
        <div class="chart-hint">Click to add a waypoint · right-click to remove one · wheel to zoom · drag to pan</div>
      </div>`,this.full=document.createElement(`canvas`),this.full.width=this.full.height=1e3,this.fullWrap.querySelector(`.chart`).insertBefore(this.full,this.fullWrap.querySelector(`.chart-hint`)),e.appendChild(this.fullWrap),this.view.span=t.origin*-2-800||4e3,this.fullWrap.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.dataset.chart===`close`?this.toggle(!1):t?.dataset.chart===`clear`?this.getWorld().waypoints.length=0:t?.dataset.chart===`centre`?this.centreOnShip():e.target===this.fullWrap&&this.toggle(!1),this.dirty=!0}),this.full.addEventListener(`contextmenu`,e=>{e.preventDefault();let t=this.toWorld(e);Eh(this.getWorld().waypoints,t.x,t.z,this.view.span/this.full.width*18),this.dirty=!0}),this.full.addEventListener(`wheel`,e=>{e.preventDefault();let t=this.toWorld(e),n=Math.exp(e.deltaY*.0015),r=this.getWorld();this.view.span=q(this.view.span*n,350,r.arch.bounds*2.4);let i=this.toWorld(e);this.view.x+=t.x-i.x,this.view.z+=t.z-i.z,this.dirty=!0},{passive:!1}),this.full.addEventListener(`pointerdown`,e=>{e.button===0&&(this.full.setPointerCapture(e.pointerId),this.drag={px:e.clientX,py:e.clientY,x:this.view.x,z:this.view.z,moved:!1})}),this.full.addEventListener(`pointermove`,e=>{if(!this.drag)return;let t=this.full.getBoundingClientRect(),n=e.clientX-this.drag.px,r=e.clientY-this.drag.py;if(Math.hypot(n,r)>4&&(this.drag.moved=!0),!this.drag.moved)return;let i=this.view.span/t.width;this.view.x=this.drag.x-n*i,this.view.z=this.drag.z-r*i,this.dirty=!0}),this.full.addEventListener(`pointerup`,e=>{if(this.drag&&!this.drag.moved&&e.button===0){let t=this.toWorld(e),n=this.getWorld();Eh(n.waypoints,t.x,t.z,e.shiftKey?this.view.span/this.full.width*18:0)||Th(n.waypoints,t.x,t.z,n.arch.bounds)}this.drag=null,this.dirty=!0})}get open(){return!this.fullWrap.hidden}toggle(e){let t=e??this.fullWrap.hidden;t&&this.fullWrap.hidden&&this.centreOnShip(!1),this.fullWrap.hidden=!t,this.dirty=!0}centreOnShip(e=!0){let t=this.getWorld(),n=t.vessels.find(e=>e.id===t.playerId);this.view.x=n.ship.x,this.view.z=n.ship.z,e||(this.view.span=Math.min(this.view.span,t.arch.bounds*1.6)),this.dirty=!0}toWorld(e){let t=this.full.getBoundingClientRect(),n=(e.clientX-t.left)/t.width-.5,r=(e.clientY-t.top)/t.height-.5;return{x:this.view.x+n*this.view.span,z:this.view.z+r*this.view.span}}syncExplored(e,t){if(e.fog.version===this.fogVersion||t-this.lastExploredBuild<400)return;this.fogVersion=e.fog.version,this.lastExploredBuild=t;let{n,texel:r,origin:i}=this.bed,a=e.fog,o=this.explored.getContext(`2d`),s=o.createImageData(n,n),c=s.data;c.set(this.land);let l=(e,t)=>e<0||t<0||e>=a.size||t>=a.size?0:a.cells[t*a.size+e];for(let e=0;e<n;e++){let t=i+(e+.5)*r,o=(t-a.origin)/a.cell-.5,s=Math.floor(o),u=o-s;for(let o=0;o<n;o++){let d=i+(o+.5)*r,f=(d-a.origin)/a.cell-.5,p=Math.floor(f),m=f-p,h=(l(p,s)*(1-m)+l(p+1,s)*m)*(1-u)+(l(p,s+1)*(1-m)+l(p+1,s+1)*m)*u,g=(e*n+o)*4;if(h<=.02){c[g+3]=0;continue}let _=h+Lf(d/40,t/40,11)*.22,v=q((_-.35)/.3,0,1),y=q(1-Math.abs(_-.45)/.14,0,1);c[g]=c[g]*(1-y)+m3[0]*y,c[g+1]=c[g+1]*(1-y)+m3[1]*y,c[g+2]=c[g+2]*(1-y)+m3[2]*y,c[g+3]=Math.max(v,y*.85)*255}}o.putImageData(s,0,0),this.dirty=!0}drawWorld(e,t,n,r,i){let a=this.bed,o=e=>(e-a.origin)/a.texel,s=o(t-r/2),c=o(n-r/2),l=r/a.texel;e.fillStyle=`#d9c08a`,e.fillRect(0,0,i,i),e.imageSmoothingEnabled=!0;let u=this.paper.width/a.n;e.drawImage(this.paper,s*u,c*u,l*u,l*u,0,0,i,i),e.drawImage(this.explored,s,c,l,l,0,0,i,i)}marks(e,t,n,r,i,a){let o=new Set(t.discovered);e.textAlign=`center`;for(let s of t.arch.islands)if(o.has(s.id)){if(s.dock){let i=s.kind===`port`?Id(t,s.id):null;e.fillStyle=s.kind===`base`?`#1a1a1a`:s.kind===`lair`?`#9a1f16`:i?Dd[i].colour:`#a3261b`,e.beginPath(),e.arc(n(s.dock.x),r(s.dock.z),a?6:4,0,Math.PI*2),e.fill(),e.strokeStyle=`#f3e7cc`,e.lineWidth=1.5,e.stroke()}if(a){e.font=s.kind===`wild`?`italic 15px Georgia, serif`:`bold 17px Georgia, serif`,e.fillStyle=s.kind===`wild`?`rgba(60,40,20,0.85)`:`#2b1d10`;let a=r(s.z)-Math.max(10,s.radius*i*.75)-6;e.fillText(s.kind===`base`?`${s.name} (hideout)`:s.kind===`lair`?`${s.name} (Red Hand)`:s.name,n(s.x),a);let o=s.kind===`port`?Id(t,s.id):null;o&&(e.font=`italic 12px Georgia, serif`,e.fillStyle=Dd[o].colour,e.fillText(Dd[o].name,n(s.x),a+14))}}for(let i of t.missions){let o=e1(t,i);if(!o)continue;let s=n(o.x),c=r(o.z),l=a?8:5;e.save(),e.fillStyle=`#d9a632`,e.strokeStyle=`#5a3a10`,e.lineWidth=1.5,e.beginPath(),e.moveTo(s,c-l),e.lineTo(s+l,c),e.lineTo(s,c+l),e.lineTo(s-l,c),e.closePath(),e.fill(),e.stroke(),a&&(e.font=`italic bold 12px Georgia, serif`,e.fillStyle=`#5a3a10`,e.textAlign=`center`,e.fillText(o.label,s,c+l+13)),e.restore()}e.save();for(let o of t.maps){let t=n(o.cx),s=r(o.cz),c=Math.max(a?10:6,o.r*i);e.strokeStyle=`rgba(150, 25, 15, 0.9)`,e.fillStyle=`rgba(190, 60, 30, 0.12)`,e.lineWidth=a?2:1.5,e.setLineDash([5,4]),e.beginPath(),e.arc(t,s,c,0,Math.PI*2),e.fill(),e.stroke(),e.setLineDash([]),e.lineWidth=a?3:2;let l=a?7:4;e.beginPath(),e.moveTo(t-l,s-l),e.lineTo(t+l,s+l),e.moveTo(t+l,s-l),e.lineTo(t-l,s+l),e.stroke(),a&&(e.font=`italic bold 13px Georgia, serif`,e.fillStyle=`#7a1a10`,e.fillText(`Treasure`,t,s+c+15))}for(let i of t.caches){if(!i.found||!o.has(i.islandId))continue;e.strokeStyle=`rgba(90, 60, 30, 0.7)`,e.lineWidth=1.5;let t=n(i.x),s=r(i.z),c=a?5:3;e.beginPath(),e.moveTo(t-c,s-c),e.lineTo(t+c,s+c),e.moveTo(t+c,s-c),e.lineTo(t-c,s+c),e.stroke()}e.restore();let s=t.vessels.find(e=>e.id===t.playerId);if(t.waypoints.length){e.save(),e.strokeStyle=`rgba(140, 30, 20, 0.85)`,e.lineWidth=a?2.5:1.8,e.setLineDash(a?[10,7]:[6,5]),e.beginPath(),e.moveTo(n(s.ship.x),r(s.ship.z));for(let i of t.waypoints)e.lineTo(n(i.x),r(i.z));e.stroke(),e.setLineDash([]),t.waypoints.forEach((t,i)=>{let o=n(t.x),s=r(t.z);e.fillStyle=i===0?`#a3261b`:`#f3e7cc`,e.strokeStyle=`#5a1a10`,e.lineWidth=2,e.beginPath(),e.arc(o,s,a?9:5,0,Math.PI*2),e.fill(),e.stroke(),a&&(e.fillStyle=i===0?`#fff`:`#5a1a10`,e.font=`bold 11px Georgia, serif`,e.fillText(String(i+1),o,s+4))}),e.restore()}for(let i of t.vessels){if(i.id===t.playerId||i.status===`sinking`)continue;let o=i.team===`player`;if(!o&&Math.hypot(i.ship.x-s.ship.x,i.ship.z-s.ship.z)>420)continue;let c=n(i.ship.x),l=r(i.ship.z);e.fillStyle=o?`#1f4f86`:i.status===`active`?`#c0281c`:`#7a6a5a`,e.beginPath(),e.arc(c,l,a?5.5:3.5,0,Math.PI*2),e.fill(),o&&(e.strokeStyle=`#f3e7cc`,e.lineWidth=1.5,e.stroke(),a&&(e.font=`italic 12px Georgia, serif`,e.fillStyle=`#1f3f66`,e.fillText(i.name,c,l+17)))}e.save(),e.translate(n(s.ship.x),r(s.ship.z)),e.rotate(s.ship.heading),e.scale(a?1.4:1,a?1.4:1);let c=Math.max(Math.abs(s.ship.x),Math.abs(s.ship.z))>t.arch.bounds;e.fillStyle=c?`#a3261b`:`#7a4a2a`,e.strokeStyle=c?`#f3e7cc`:`#2b1d10`,e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-9),e.lineTo(5.5,6),e.lineTo(0,3),e.lineTo(-5.5,6),e.closePath(),e.fill(),e.stroke(),e.restore()}dragonWaters(e,t,n,r,i,a){let o=t.arch.bounds,s=n(-o),c=n(o),l=r(-o),u=r(o);if(e.save(),e.beginPath(),e.rect(0,0,i,i),e.rect(s,l,c-s,u-l),e.fillStyle=`rgba(58, 32, 14, 0.52)`,e.fill(`evenodd`),e.strokeStyle=`rgba(60, 32, 14, 0.95)`,e.lineWidth=a?3:2,e.strokeRect(s,l,c-s,u-l),a){e.lineWidth=1,e.strokeRect(s-7,l-7,c-s+14,u-l+14);let t=(n(1e3)-n(0))/1e3,a=Math.max(26,130*t),d=q(this.view.x,-o+300,o-300),f=q(this.view.z,-o+300,o-300),p=[{x:n(d)-i*.22,y:l-a},{x:n(d)-i*.22,y:u+a},{x:s-Math.max(a,115),y:r(f)-i*.2},{x:c+Math.max(a,115),y:r(f)-i*.2}];e.textAlign=`center`;for(let t of p)t.x<60||t.x>i-60||t.y<30||t.y>i-30||(_3(e,t.x,t.y-26,1.6),e.font=`italic bold 22px Georgia, serif`,e.fillStyle=`#f0d9a8`,e.fillText(`Here be dragons`,t.x,t.y+22))}e.restore()}oldMapDressing(e,t,n,r){e.save(),e.strokeStyle=`rgba(110, 80, 40, 0.18)`,e.lineWidth=1;let i=this.view.x-this.view.span/2,a=this.view.z-this.view.span/2;for(let r=Math.ceil(i/500)*500;r<i+this.view.span;r+=500)e.beginPath(),e.moveTo(n(r),0),e.lineTo(n(r),t),e.stroke();for(let n=Math.ceil(a/500)*500;n<a+this.view.span;n+=500)e.beginPath(),e.moveTo(0,r(n)),e.lineTo(t,r(n)),e.stroke();e.translate(t-70,t-70),e.strokeStyle=`#6b4a2a`,e.fillStyle=`#6b4a2a`,e.lineWidth=1.5;for(let t=0;t<360;t+=45)e.save(),e.rotate(t*K),e.beginPath(),e.moveTo(0,0),e.lineTo(0,t%90?-24:-44),e.stroke(),e.restore();e.beginPath(),e.arc(0,0,14,0,Math.PI*2),e.stroke(),e.font=`bold 16px Georgia, serif`,e.textAlign=`center`,e.fillText(`N`,0,-48),e.restore(),e.save();let o=250/this.view.span*t;e.strokeStyle=`#4a3220`,e.fillStyle=`#4a3220`,e.lineWidth=2,e.beginPath(),e.moveTo(24,t-26),e.lineTo(24+o,t-26),e.stroke(),e.font=`12px Georgia, serif`,e.fillText(`250 m`,24,t-34),e.restore()}update(e,t){this.syncExplored(e,t);let n=e.vessels.find(t=>t.id===e.playerId);if(t-this.lastMini>100){this.lastMini=t;let r=this.mini.width,i=1100,a=this.mini.getContext(`2d`);a.save(),a.beginPath(),a.arc(r/2,r/2,r/2-2,0,Math.PI*2),a.clip(),this.drawWorld(a,n.ship.x,n.ship.z,i,r);let o=r/i;this.dragonWaters(a,e,e=>(e-n.ship.x)*o+r/2,e=>(e-n.ship.z)*o+r/2,r,!1),this.marks(a,e,e=>(e-n.ship.x)*o+r/2,e=>(e-n.ship.z)*o+r/2,o,!1),a.restore(),a.strokeStyle=`#8a6a3a`,a.lineWidth=2,a.beginPath(),a.arc(r/2,r/2,r/2-1,0,Math.PI*2),a.stroke()}if(this.open&&(this.dirty||t%250<20)){this.dirty=!1;let t=this.full.width,n=this.full.getContext(`2d`),{x:r,z:i,span:a}=this.view;this.drawWorld(n,r,i,a,t);let o=t/a,s=e=>(e-r)*o+t/2,c=e=>(e-i)*o+t/2;this.oldMapDressing(n,t,s,c),this.dragonWaters(n,e,s,c,t,!0),this.marks(n,e,s,c,o,!0);let l=this.fullWrap.querySelector(`[data-maps]`),u=e.maps.map(t=>{let n=e.caches.find(e=>e.id===t.cacheId);return`<div><b>Treasure map — ${(n&&e.arch.islands.find(e=>e.id===n.islandId))?.name??`an island`}:</b> <i>“${t.hint}”</i></div>`}).join(``)+e.missions.map(e=>`<div><b>Job (${Dd[e.giver].short}):</b> ${e.title}</div>`).join(``);l.innerHTML!==u&&(l.innerHTML=u)}}};function _3(e,t,n,r){e.save(),e.translate(t,n),e.scale(r,r),e.strokeStyle=`#f0d9a8`,e.fillStyle=`rgba(240, 217, 168, 0.25)`,e.lineWidth=2,e.beginPath();for(let t=-3;t<=3;t++)e.moveTo(t*14-6,10),e.quadraticCurveTo(t*14,5,t*14+6,10);e.stroke();for(let t of[-26,-8,10])e.beginPath(),e.arc(t,8,7,Math.PI,0),e.fill(),e.stroke();e.beginPath(),e.moveTo(22,8),e.quadraticCurveTo(24,-10,34,-12),e.lineTo(44,-16),e.moveTo(34,-12),e.lineTo(44,-6),e.stroke(),e.beginPath(),e.arc(34,-14,1.4,0,Math.PI*2),e.fillStyle=`#f0d9a8`,e.fill(),e.beginPath(),e.moveTo(-33,8),e.quadraticCurveTo(-42,-4,-36,-8),e.stroke(),e.restore()}var v3={produces:`<span class="tag cheap">made here</span>`,wants:`<span class="tag dear">in demand</span>`,normal:``},y3=class{getWorld;cb;el;tab=`market`;islandId=null;note=``;sel=null;constructor(e,t,n){this.getWorld=t,this.cb=n,this.el=document.createElement(`div`),this.el.className=`harbour panel`,this.el.hidden=!0,e.appendChild(this.el),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(this.cb.click?.(),this.act(t.dataset),this.render())})}get open(){return!this.el.hidden}show(e){let t=this.getWorld(),n=!!Zm(t,e)||this.isLair(t,e);this.islandId!==e&&(this.tab=n?`market`:`repairs`),this.islandId=e,this.note=``,this.sel=null,this.el.hidden=!1,this.render()}hide(){this.el.hidden=!0,this.islandId=null}isLair(e,t){return t!==null&&e.arch.islands.find(e=>e.id===t)?.kind===`lair`}atBase(e){return this.islandId!==null&&e.arch.islands.find(e=>e.id===this.islandId)?.kind===`base`}marketHere(e){let t=Zm(e,this.islandId);if(t)return t;if(this.isLair(e,this.islandId))return{islandId:this.islandId,name:`The fence`,market:e.lairMarket};if(this.islandId!==null&&e.base.market)return{islandId:this.islandId,name:`Trading post`,market:e.base.market}}act(e){let t=this.getWorld(),n=D1(t),r=this.marketHere(t),i=e.good,a=e.ship?t.vessels.find(t=>t.id===Number(e.ship)):void 0,o=e.n===`all`?1/0:Number(e.n??1);if(this.note=``,e.tab)this.tab=e.tab;else if(e.act===`castoff`)this.cb.castOff();else if(e.act===`save`)this.cb.save(),this.note=`Voyage saved.`;else if(e.act===`buy`&&r&&i)oh(t,r,n,i,o)||(this.note=gd(n.cargo)>=n.spec.cargoCapacity?`The hold is full.`:n.gold<th(t,r,i)?`You can't afford it.`:`Sold out.`);else if(e.act===`sell`&&r&&i)sh(t,r,n,i,o);else if(e.act===`job`&&e.job&&this.islandId!==null)this.note=Y_(t,n,this.islandId,Number(e.job));else if(e.act===`letter`&&this.islandId!==null){let e=Id(t,this.islandId);e&&(this.note=H_(t,n,e))}else if(e.act===`build`&&e.building)this.note=rg(t,e.building).text;else if(e.act===`buy-chart`&&this.islandId!==null){let e=dh(t,n,this.islandId);this.note=e?`A sailor sells you a chart to ${e.name}. It's marked on your map (Tab).`:`Not enough gold.`}else if(e.act===`repair`){let e=this.atBase(t),r=$m(n,e);this.note=r<0?`Not enough gold for the shipwright.`:r===0&&e?`The hands patch her up.`:`Repaired for ${r} gold.`}else if(e.act===`hire`){let e=eh(n,o);this.note=e?`${e} hand${e>1?`s`:``} signed on.`:n.crew>=n.spec.crewMax-.5?`No more berths aboard.`:`Not enough gold.`}else if(e.act===`fleet-repair`&&a){let e=this.atBase(t)?0:Qm(a);n.gold<e?this.note=`Not enough gold for the shipwright.`:(n.gold-=e,$m(a,!0),this.note=`${a.name} repaired${e?` for ${e} gold`:``}.`)}else if(e.act===`sell-ship`&&a&&this.islandId!==null){let e=a.name;this.note=`Sold the ${e} for ${Kg(t,a,this.islandId)} gold.`}else if(e.act===`hire-for`&&a){let e=Wg(n,a,o);this.note=e?`${e} hand${e>1?`s`:``} signed on to the ${a.name}.`:`No berths or no gold.`}else if(e.act===`buy-map`&&this.islandId!==null){if(n.gold<150)this.note=`Not enough gold.`;else{let e=Zg(t,t.treasureRng);if(e){n.gold-=150,t.mapSales[this.islandId]=t.time;let r=t.arch.islands.find(n=>n.id===t.caches.find(t=>t.id===e.cacheId).islandId);this.note=`The old sailor's map shows ${r.name}: "${e.hint}" (see the map, Tab)`}else this.note=`He has nothing new to sell you.`}}else if(e.act===`charter`&&this.islandId!==null){let e=qg(t,this.islandId);this.note=e?`The ${e.name} is chartered and loading cargo. Find her under O (fleet).`:Sg(t).length>=4?`Your fleet is full.`:`Not enough gold.`}else if(e.act===`sel`&&a)this.sel=a.id;else if(e.act===`upgrade`&&e.up){let r=t.vessels.find(e=>e.id===this.sel)??n;this.note=k4(n,r,e.up).text}else e.act===`buy-ship`&&e.type?(this.note=j4(t,e.type,e.keep===`1`).text,this.sel=null):e.act===`command`&&a?(this.note=P4(t,a).text,this.sel=null):e.act===`deposit`&&i?ch(t.store,n,i,o):e.act===`withdraw`&&i&&!lh(t.store,n,i,o)&&t.store[i]>0&&(this.note=`The hold is full.`)}render(){if(this.islandId===null)return;let e=this.getWorld(),t=D1(e),n=e.arch.islands.find(e=>e.id===this.islandId),r=Zm(e,this.islandId),i=this.marketHere(e),a=n.kind===`lair`?[[`market`,`Fence`],[`agent`,`The Red Hand`],[`shipyard`,`Careening`],[`tavern`,`Tavern`]]:r?[[`market`,`Market`],[`agent`,`Company agent`],[`shipyard`,`Shipyard`],[`shipwright`,`Shipwright`],[`tavern`,`Tavern`],[`shipping`,`Shipping office`]]:[[`repairs`,`Repairs`],[`build`,`Buildings`],...i?[[`market`,`Trader`]]:[],[`shipwright`,`Shipwright`],[`store`,`Storehouse`]],o=`${gd(t.cargo)} / ${t.spec.cargoCapacity}`,s=``;s=this.tab===`agent`?this.agent(e):this.tab===`market`&&i?this.market(e,i):this.tab===`build`?this.buildings(e):this.tab===`shipyard`?this.shipyard(e):this.tab===`shipwright`?this.shipwright(e,!!r):this.tab===`tavern`?this.tavern(e):this.tab===`shipping`?this.shipping(e):this.tab===`store`?this.store(e):this.repairs(e);let c=this.cb.lastSaved();this.el.innerHTML=`
      <header>
        <h2>${n.name}</h2>
        <div class="sub">${this.where(e)} · the ${t.name} (${t.spec.name.toLowerCase()}) · <b data-gold>${t.gold}</b> gold · hold <b data-hold>${o}</b> · crew ${Cf(t)}/${t.spec.crewMax}</div>
      </header>
      <nav>${a.map(([e,t])=>`<button data-tab="${e}" class="${e===this.tab?`on`:``}">${t}</button>`).join(``)}</nav>
      <section>${s}</section>
      <div class="note" data-note>${this.note}</div>
      <footer>
        ${this.atBase(e)?`<button data-act="save">Save voyage</button><span class="saved">${c?`Last saved ${c}`:`Not saved yet`}</span>`:``}
        <button data-act="castoff" class="castoff"><kbd>Esc</kbd> Cast off</button>
      </footer>`}agent(e){if(this.islandId===null)return``;let t=D1(e),n=this.isLair(e,this.islandId),r=n?`brethren`:Id(e,this.islandId);if(!r)return``;let i=n?`The Red Hand's quartermaster`:`The `+Dd[r].name+` agent`,a=e.missions.length>=3,o=q_(e,this.islandId),s=o.length?o.map(e=>`<div class="fleet-row"><div><b>`+e.title+`</b><div class="fx">`+e.reward+` gold, and their goodwill · `+Math.round(e.time/60)+` minutes</div></div><span class="acts"><button data-act="job" data-job="`+e.id+`" `+(a?`disabled title="You have enough on your plate"`:``)+`>Take it</button></span></div>`).join(``):`<p class="hint">Nothing more today. Come back tomorrow.</p>`,c=e.missions.length?`<h3>Your jobs</h3>`+e.missions.map(t=>`<div class="fleet-row"><div><b>`+t.title+`</b><div class="fx">for the `+Dd[t.giver].short+` · `+t1(e,t)+` left · `+t.reward+` gold</div></div></div>`).join(``):``,l=``;if(!n){let n=Ad(r),i=B_(e,n),a=V_(e,r,t.gold);l=`<h3>Letter of marque</h3><p>A commission to prey on <b style="color:`+Dd[n].colour+`">`+Dd[n].name+`</b> shipping for two days: no notoriety for it, the Navy won't mind, and prize money for every ship you take or sink. Fire on the `+Dd[r].short+`'s own ships and it's torn up.</p>`+(i&&i.giver===r?`<p class="ok">You hold their letter: `+Math.ceil((i.until-e.time)/60)+` minutes left.</p>`:`<button data-act="letter" `+(a.ok?``:`disabled title="`+a.reason+`"`)+`>Buy a letter of marque: 600 gold</button>`+(a.ok?``:` <span class="hint">`+a.reason+`.</span>`))}return`<p>`+i+` has work for a captain who can be trusted.</p>`+s+c+l}where(e){let t=e.arch.islands.find(e=>e.id===this.islandId);if(t?.kind===`lair`)return`The Red Hand's lair <span class="standing ${kd(e.rep.brethren).toLowerCase()}">(you're ${kd(e.rep.brethren).toLowerCase()})</span>`;if(t?.kind===`base`)return`Your hideout`;let n=this.islandId===null?null:Id(e,this.islandId);if(!n)return`Port town`;let r=kd(e.rep[n]),i=r===`Friendly`||r===`Honoured`?`, better prices`:r===`Wary`||r===`Hostile`||r===`Hated`?`, worse prices`:``;return`Port town · <span style="color:${Dd[n].colour}">${Dd[n].name}</span> <span class="standing ${r.toLowerCase()}">(you're ${r.toLowerCase()}${i})</span>`}market(e,t){let n=D1(e),r=e.ports.filter(n=>n.islandId!==t.islandId&&e.knownPrices[n.islandId]),i=t=>{let n=null;for(let i of r){let r=e.knownPrices[i.islandId].prices[t];r&&(!n||r.sell>n.sell)&&(n={sell:r.sell,where:i.name})}return n};return`<table class="market">
      <thead><tr><th>Goods</th><th>Stock</th><th>Buy</th><th>Sell</th><th>Hold</th><th title="The best sell price you know of at another port, from your last call there">Best elsewhere</th><th></th></tr></thead>
      <tbody>${md.map(r=>{let a=t.market[r],o=i(r),s=nh(e,t,r),c=th(e,t,r),l=o?o.sell>c*1.15?`up`:o.sell<c*.85?`down`:``:``;return`<tr>
        <td class="good">${pd[r].name} ${v3[a.attitude]}</td>
        <td class="num">${Math.floor(a.stock)}</td>
        <td class="num price">${c}</td>
        <td class="num price">${s}</td>
        <td class="num">${n.cargo[r]}</td>
        <td class="num elsewhere ${l}" title="${o?`at ${o.where}`:``}">${o?`${o.sell} <span class="where">${o.where}</span>`:`—`}</td>
        <td class="acts">
          <button data-act="buy" data-good="${r}" data-n="1">Buy</button><button data-act="buy" data-good="${r}" data-n="5">×5</button>
          <button data-act="sell" data-good="${r}" data-n="1" ${n.cargo[r]?``:`disabled`}>Sell</button><button data-act="sell" data-good="${r}" data-n="all" ${n.cargo[r]?``:`disabled`}>All</button>
        </td></tr>`}).join(``)}</tbody></table>
      <p class="hint">Prices rise as you buy and fall as you sell; stocks recover over time. ${r.length?`Prices known for ${r.length} other port${r.length>1?`s`:``}.`:`Call at other ports to learn their prices.`}</p>`}shipyard(e){let t=D1(e),n=Qm(t),r=e=>`${Math.round(e*100)}%`;return`<div class="yard">
      <div>Hull <b>${r(t.hull)}</b> · Sails <b>${r(t.sails)}</b> · Water <b>${r(t.water)}</b>${t.leak>0?` · <b class="bad">leaking</b>`:``}</div>
      ${n>0?`<button data-act="repair">Repair everything: ${n} gold</button>`:`<p>She is in fine shape, captain.</p>`}
    </div>${this.fleetInHarbour(e,e=>{let t=Qm(e);return`${t>0?`<button data-act="fleet-repair" data-ship="${e.id}">Repair: ${t} gold</button>`:`<span class="ok">sound</span>`}
        <button data-act="sell-ship" data-ship="${e.id}" title="Her hold is sold at market prices too">Sell: ${Gg(e)} gold</button>`})}`}tavern(e){let t=D1(e),n=Math.floor(t.spec.crewMax-t.crew+1e-9),r=Math.min(n,Math.floor(t.gold/12));return`<div class="yard">
      <div>Crew <b>${Cf(t)} / ${t.spec.crewMax}</b> · Sailors for hire at <b>12</b> gold a head</div>
      ${n>0?`<button data-act="hire" data-n="1">Hire one</button> <button data-act="hire" data-n="${Math.max(1,r)}">Hire ${Math.max(1,r)} (${Math.max(1,r)*12} gold)</button>`:`<p>Every berth is taken.</p>`}
    </div>${this.fleetInHarbour(e,e=>{let n=Math.floor(e.spec.crewMax-e.crew+1e-9),r=Math.max(1,Math.min(n,e.spec.sailingCrew+6-Math.floor(e.crew),Math.floor(t.gold/12)));return n>0?`<button data-act="hire-for" data-ship="${e.id}" data-n="1">Hire one</button><button data-act="hire-for" data-ship="${e.id}" data-n="${r}">Hire ${r} (${r*12} gold)</button>`:`<span class="ok">full</span>`})}${this.mapSeller(e)}${this.chartSeller(e)}`}chartSeller(e){if(this.islandId===null||!Zm(e,this.islandId))return``;let t=uh(e,this.islandId),n=D1(e);return t?`<div class="yard"><div>A sailor with a tarred pigtail spreads a chart: "There's a port you've not seen, captain. I'll mark the way."</div><button data-act="buy-chart" ${n.gold>=150?``:`disabled`}>Buy a chart to a new port: 150 gold</button></div>`:`<p class="hint">A sailor offers charts, but you know every port he does.</p>`}buildings(e){let t=Bh(e.time),n=e.base.builtDay===t,r=Zh.map(t=>{let n=Qh[t],r=eg(e,t),i=ng(e,t),a=n.requires.length?`<div class="fx">Needs: ${n.requires.map(t=>Qh[t].name+(eg(e,t)?` ✓`:``)).join(`, `)}</div>`:``,o=r?`<span class="ok">built</span>`:`<button data-act="build" data-building="${t}" ${i.ok?``:`disabled title="${i.reason}"`}>Build: ${n.cost} gold</button>`;return`<div class="fleet-row bld ${r?`built`:``}"><div><b>${n.name}</b><div class="fx">${n.effect}</div>${r?``:a}</div><span class="acts">${o}</span></div>`}).join(``),i=e.base.smugglerTake?`<p class="hint">The smugglers have paid you ${e.base.smugglerTake} gold so far.</p>`:``;return`<p>Build up your hideout. Your builders can put up ${n?`<b>nothing more today</b> (one building a day)`:`<b>one building today</b>`}.</p>${r}${i}`}mapSeller(e){if(this.islandId===null)return``;let t=new Set(e.maps.map(e=>e.cacheId)),n=e.caches.some(e=>!e.found&&!t.has(e.id)),r=e.mapSales[this.islandId],i=r===void 0||e.time-r>600,a=D1(e);return n?i?`<div class="yard"><div>A one-eyed old sailor leans over: "I know where something's buried, captain…"</div><button data-act="buy-map" ${a.gold>=150?``:`disabled`}>Buy his treasure map: 150 gold</button></div>`:`<p class="hint">The old sailor has sold you all he remembers for now. Come back later.</p>`:`<p class="hint">An old sailor mutters that every treasure he knows of is found or mapped already.</p>`}shipping(e){let t=D1(e);return`<div class="yard">
      <div>Charter a trading sloop with <b>26 hands</b>. She runs cargo on the best route between the ports you know, on her own, and sends you the profit (she keeps 300 gold of working capital).</div>
      ${Sg(e).length>=4?`<p>Your fleet is full (4 ships).</p>`:`<button data-act="charter" ${t.gold>=900?``:`disabled`}>Charter a trader: 900 gold</button>`}
      <p class="hint">Fleet ships far from you sail on in a simplified way, and a lone trader can be chased by hunters. Give orders with O.</p>
    </div>`}fleetInHarbour(e,t){if(this.islandId===null)return``;let n=Vg(e,this.islandId);return n.length?`<h3 class="fleet-h">Your ships in harbour</h3>${n.map(e=>`<div class="fleet-row"><b>${e.name}</b> <span>crew ${Cf(e)}/${e.spec.crewMax} · hull ${Math.round(e.hull*100)}% · sails ${Math.round(e.sails*100)}%</span><span class="acts">${t(e)}</span></div>`).join(``)}`:``}shipwright(e,t){let n=D1(e),r=[n,...this.islandId===null?[]:Vg(e,this.islandId)],i=r.find(e=>e.id===this.sel)??n,a=i.spec.id,o=r.length>1?`<div class="sw-pick">${r.map(e=>`<button data-act="sel" data-ship="${e.id}" class="${e===i?`on`:``}">${e.name}${e===n?` ⚑`:``}</button>`).join(``)}</div>`:``,s=rp.map(e=>{let t=np[e],r=i.upgrades[e]??0,o=ap(a,e,r),s=t.cost.length>1?`<span class="pips">${r} of ${t.cost.length} fitted</span>`:``,c=o===null?`<span class="ok">fitted</span>`:`<button data-act="upgrade" data-up="${e}" ${n.gold>=o?``:`disabled`}>${r?`Improve`:`Fit`}: ${o} gold</button>`;return`<tr class="${o===null?`done`:``}"><td class="good"><b>${t.name}</b> ${s}<div class="fx">${t.effect}</div></td><td class="acts">${c}</td></tr>`}).join(``),c=i===n?``:N4(e,i)?`<button data-act="command" data-ship="${i.id}">Take command of the ${i.name}</button>`:`<span class="hint">She is on charter: her owners won’t let you take her.</span>`,l=`<h3 class="fleet-h">${r.length>1?`Your ships here`:`Your ship`}</h3>${o}
      <div class="sw-ship"><b>The ${i.name}</b>, ${i.spec.name.toLowerCase()} · ${x3(i.spec)} ${c}</div>
      <table class="market sw-up"><tbody>${s}</tbody></table>`;if(!t)return l+`<p class="hint">New ships are built at the port shipyards.</p>`;let u=Sg(e).length>=4;return`${l}<h3 class="fleet-h">Ships for sale</h3>${$f.map(t=>{let r=ep[t],i=A4(e,t,!1),a=A4(e,t,!0);return`<div class="fleet-row sw-sale"><div><b>${r.name}</b> <span>${x3(r)}</span><div class="fx">${b3[t]}</div></div><span class="acts">
        <button data-act="buy-ship" data-type="${t}" data-keep="0" ${n.gold>=i?``:`disabled`} title="The shipyard takes the ${n.name} for ${Gg(n)} gold">Part-exchange: ${i>=0?`${i} gold`:`you get ${-i} gold`}</button>
        <button data-act="buy-ship" data-type="${t}" data-keep="1" ${n.gold>=a&&!u?``:`disabled`} title="${u?`Your fleet is full`:`The ${n.name} joins your fleet`}">Keep the ${n.name}: ${a} gold</button>
      </span></div>`}).join(``)}
      <p class="hint">Your gold, gunnery orders and as many hands as she berths go with you to a new ship. A prize you’ve taken can be your flagship too: choose her above and take command.</p>`}repairs(e){let t=D1(e),n=t.hull<1||t.sails<1||t.water>0||t.leak>0;return`<div class="yard">
      <div>Hull <b>${Math.round(t.hull*100)}%</b> · Sails <b>${Math.round(t.sails*100)}%</b> · Water <b>${Math.round(t.water*100)}%</b></div>
      ${n?`<button data-act="repair">Careen and repair (free)</button>`:`<p>The ${t.name} is shipshape.</p>`}
      <p class="hint">Your hideout: free repairs, a storehouse for cargo, and a safe anchorage. Hunters won't follow you in.</p>
    </div>${this.fleetInHarbour(e,e=>e.hull<1||e.sails<1||e.water>0||e.leak>0?`<button data-act="fleet-repair" data-ship="${e.id}">Repair (free)</button>`:`<span class="ok">shipshape</span>`)}`}store(e){let t=D1(e),n=md.filter(n=>t.cargo[n]||e.store[n]).map(n=>`<tr><td class="good">${pd[n].name}</td><td class="num">${t.cargo[n]}</td><td class="num">${e.store[n]}</td>
        <td class="acts"><button data-act="deposit" data-good="${n}" data-n="1" ${t.cargo[n]?``:`disabled`}>Store</button><button data-act="deposit" data-good="${n}" data-n="all" ${t.cargo[n]?``:`disabled`}>All</button>
        <button data-act="withdraw" data-good="${n}" data-n="1" ${e.store[n]?``:`disabled`}>Load</button><button data-act="withdraw" data-good="${n}" data-n="all" ${e.store[n]?``:`disabled`}>All</button></td></tr>`);return n.length?`<table class="market"><thead><tr><th>Goods</th><th>In hold</th><th>In store</th><th></th></tr></thead><tbody>${n.join(``)}</tbody></table>`:`<p>The storehouse and the hold are both empty.</p>`}},b3={sloop:`Quick and handy: outruns and outturns anything bigger.`,brig:`Two masts and a heavier broadside; tougher timbers and a deeper hold.`,frigate:`A man-of-war: a long broadside, a big crew and a hull that shrugs off shot. Slow to turn.`};function x3(e){return`${e.gunZ.length*2} guns · ${e.crewMax} crew · hold ${e.cargoCapacity} · ${(e.maxSpeed*1.944).toFixed(1)} kn · turns ${Math.round(e.turnRate/K)}°/s · timbers ×${e.hullStrength.toFixed(1)}`}var S3=1.943844,C3={sailing:`Sailing`,guns:`Guns`,repair:`Repair`,pumps:`Pumps`,boarding:`Boarding`},w3=[`Balanced`,`Battle`,`Damage`,`Board`],T3={round:`Round`,chain:`Chain`,grape:`Grape`};function E3(e){let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild}function D3(e,t){return`<div class="stat st-${e}"><span class="label">${t}</span><div class="bar"><i></i></div><span class="val"></span></div>`}var O3=class{root;send;onRestart;q=e=>this.root.querySelector(e);sailCount;labels=new Map;toasts;shownGameOver=!1;constructor(e,t,n,r,i){this.root=e,this.send=r,this.onRestart=i,this.sailCount=n,e.innerHTML=`
      <div class="title">FATHOM<small>Voyage · seed ${t}</small></div>
      <div class="topbar">
        <div class="clock"><span data-day>Day 1</span> <b data-clock>08:00</b> <span class="wx" data-weather>Fair</span></div>
        <button class="iconbtn sound" data-sound title="Sound and music (M)" aria-label="Sound and music">♪</button>
        <button class="iconbtn full" data-fullscreen title="Full screen" aria-label="Full screen">⛶</button>
        <button class="iconbtn" data-helpbtn title="Controls (H)" aria-label="Controls">?</button>
        <span class="fps" data-fps></span>
      </div>
      <div class="toasts" data-toasts></div>
      <div class="labels" data-labels></div>

      <div class="card panel">
        <div class="card-head"><span class="shipname" data-shipname>Majestic</span><span class="gold" data-gold title="Gold"></span></div>
        <div class="captain" data-captain></div>
        ${D3(`hull`,`Hull`)}
        ${D3(`water`,`Water`)}
        ${D3(`sails`,`Sails`)}
        <div class="facts"><span>Crew <b data-crew></b></span><span>Hold <b data-hold></b></span></div>
        ${D3(`noto`,`Notoriety`)}
        <div class="jobs" data-jobs hidden></div>
        <div class="factions" data-factions>${Ed.map(e=>`<span class="fc" data-f="${e}"><i style="background:${Dd[e].colour}"></i>${Dd[e].short}<b></b></span>`).join(``)}</div>
        <div class="presets">
          ${Hd.map((e,t)=>`<button data-preset="${e}" title="${Vd[e].label}"><kbd>${t+1}</kbd>${w3[t]??Vd[e].label}</button>`).join(``)}
        </div>
        <button class="drawer" data-crewtoggle title="Show or hide the crew stations (opens by itself in battle)"><span>Crew stations</span><i data-crewarrow>▸</i></button>
        <div class="roles" data-roles hidden>
          ${Bd.map(e=>`<div class="role" data-role="${e}"><span>${C3[e]}</span><button data-dec="${e}" aria-label="fewer on ${e}">−</button><b></b><button data-inc="${e}" aria-label="more on ${e}">+</button><em></em></div>`).join(``)}
        </div>
      </div>

      <div class="gunnery panel">
        <div class="battery" data-side="port"><div class="side"><kbd>Q</kbd> Port</div><div class="bar"><i></i></div><div class="tgt"></div></div>
        <div class="ammo">
          <div class="shots">${bf.map(e=>`<button data-ammo="${e}" title="${yf[e].name}: ${yf[e].description} (R cycles)">${T3[e]}</button>`).join(``)}</div>
          <div class="kegs" data-kegs title="Roll a powder keg off the stern: it goes off under a chaser. Restocked when you tie up."><kbd>X</kbd> Kegs <b></b></div>
        </div>
        <div class="battery" data-side="starboard"><div class="side">Starboard <kbd>E</kbd></div><div class="bar"><i></i></div><div class="tgt"></div></div>
      </div>
      <div class="prompt" data-prompt></div>
      <div class="dragons" data-dragons hidden></div>

      <div class="help panel" data-help hidden>
        <h3>Controls <small>H to close</small></h3>
        <div class="keys">
          <span><kbd>A</kbd><kbd>D</kbd></span><span>steer</span>
          <span><kbd>W</kbd><kbd>S</kbd></span><span>more / less sail</span>
          <span><kbd>Q</kbd><kbd>E</kbd></span><span>fire port / starboard</span>
          <span><kbd>R</kbd></span><span>change shot</span>
          <span><kbd>X</kbd></span><span>drop a powder keg</span>
          <span><kbd>1</kbd>–<kbd>4</kbd></span><span>crew orders</span>
          <span><kbd>G</kbd></span><span>grapple and board</span>
          <span><kbd>T</kbd></span><span>hail a ship</span>
          <span><kbd>F</kbd></span><span>tie up / dig for treasure</span>
          <span><kbd>Tab</kbd></span><span>chart</span>
          <span><kbd>O</kbd></span><span>fleet orders</span>
          <span><kbd>Z</kbd><kbd>C</kbd></span><span>turn the view (or right-drag)</span>
          <span>wheel</span><span>zoom</span>
          <span><kbd>M</kbd></span><span>music / sound / off</span>
          <span><kbd>Esc</kbd></span><span>menu: save, music, full screen</span>
        </div>
        <p class="pad">Pad: left stick steer · RB/LB sails · LT/RT fire · X shot · B keg · Y board · d-pad crew · A dock · R3 chart</p>
      </div>

      <svg class="ring" viewBox="-100 -100 200 200" aria-label="Compass and wind">
        <circle r="96" fill="none" stroke="rgba(248,238,215,0.92)" stroke-width="9"/>
        <circle r="91" fill="none" stroke="#8a6a3a" stroke-width="1"/>
        <circle r="100" fill="none" stroke="#8a6a3a" stroke-width="1"/>
        ${Array.from({length:32},(e,t)=>{let n=t%8==0?0:t%4==0?7:t%2==0?5:3;return n?`<line x1="0" y1="-99" x2="0" y2="${-99+n}" stroke="#2b1d10" stroke-width="1" transform="rotate(${t*11.25})"/>`:``}).join(``)}
        <text y="-92.5" text-anchor="middle" dominant-baseline="middle" font-size="10" font-weight="bold" fill="#a3261b">N</text>
        <text y="-92.5" text-anchor="middle" dominant-baseline="middle" font-size="9" fill="#2b1d10" transform="rotate(90)">E</text>
        <text y="-92.5" text-anchor="middle" dominant-baseline="middle" font-size="9" fill="#2b1d10" transform="rotate(180)">S</text>
        <text y="-92.5" text-anchor="middle" dominant-baseline="middle" font-size="9" fill="#2b1d10" transform="rotate(270)">W</text>
        <g data-wind><path d="M0,-106 L-7,-122 L7,-122 Z" fill="#2c6e9a" stroke="#f8eed7" stroke-width="1.5"/></g>
        <g data-view><path d="M0,-88 L-4,-80 L4,-80 Z" fill="#2b1d10" opacity="0.55"/></g>
      </svg>
      <div class="nav panel">
        <div class="speedline"><b data-speed>0.0</b><small>kn</small> <span class="pos" data-pos>In irons</span></div>
        <div class="navline"><span title="Heading"><i>Hdg</i> <span data-heading>000°</span></span><span title="Wind"><i>Wind</i> <span data-wind-text></span></span></div>
        <div class="navline"><i>Sails</i><div class="sails" data-sails></div></div>
      </div>

      <div class="modal panel" data-boarding hidden>
        <h2 data-b-title>Alongside!</h2>
        <p data-b-text></p>
        <div class="versus"><div><b data-b-us></b><span>our crew</span></div><div class="vs">vs</div><div><b data-b-them></b><span>their crew</span></div></div>
        <div class="fight" data-b-fight><div class="bar"><i></i></div></div>
        <div class="buttons" data-b-buttons>
          <button data-order="raid"><kbd>1</kbd> Raid<small>Take their gold, leave them adrift</small></button>
          <button data-order="capture"><kbd>2</kbd> Capture<small>Put a prize crew aboard</small></button>
          <button data-order="cancel"><kbd>Esc</kbd> Cut loose</button>
        </div>
      </div>

      <div class="gameover" data-gameover hidden>
        <div class="panel">
          <h1>Game over</h1>
          <p data-go-reason></p>
          <p data-go-tally></p>
          <button data-load hidden>Load last save</button>
          <button data-restart><kbd>Enter</kbd> New game</button>
        </div>
      </div>`,this.toasts=this.q(`[data-toasts]`),setTimeout(()=>this.toast(`Press H (or ?) for the controls.`,`info`),2500),this.q(`[data-sails]`).innerHTML=Array.from({length:n-1},()=>`<span></span>`).join(``),e.addEventListener(`click`,e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset;n.inc?this.send({crewAdjust:{role:n.inc,delta:2}}):n.dec?this.send({crewAdjust:{role:n.dec,delta:-2}}):n.preset?this.send({preset:n.preset}):n.ammo?this.send({setAmmo:n.ammo}):n.order===`cancel`?this.send({cancelBoarding:!0}):n.order?this.send({boardOrder:n.order}):`restart`in n?this.onRestart():`load`in n?this.onLoadSave?.():`sound`in n?this.onToggleSound?.():`helpbtn`in n?this.toggleHelp():`fullscreen`in n?this.onToggleFullscreen?.():`crewtoggle`in n&&(this.crewPinned=!this.rolesOpen),document.getElementById(`game`)?.focus()})}crewPinned=null;rolesOpen=!1;onLoadSave=null;onToggleSound=null;onToggleFullscreen=null;setFullscreen(e){let t=this.q(`[data-fullscreen]`);t.classList.toggle(`on`,e),t.title=e?`Leave full screen`:`Full screen`}setSoundMode(e){let t=this.q(`[data-sound]`);t.classList.toggle(`muted`,e===`off`),t.classList.toggle(`nomusic`,e===`effects`),t.title=e===`all`?`Sound and music (M: music off)`:e===`effects`?`Sound, no music (M: all off)`:`Sound off (M: sound and music)`}toggleHelp(e){let t=this.q(`[data-help]`);t.hidden=e===void 0?!t.hidden:!e}toast(e,t){let n=E3(`<div class="toast ${t}"></div>`);for(n.textContent=e,this.toasts.prepend(n);this.toasts.children.length>5;)this.toasts.lastElementChild.remove();setTimeout(()=>n.classList.add(`fade`),5e3),setTimeout(()=>n.remove(),6e3)}update(e,t,n,r){let i=D1(e),a=i.ship,o=this.q(`[data-shipname]`),s=`${i.name} · ${i.spec.name.toLowerCase()}`;o.textContent!==s&&(o.textContent=s);let c=this.q(`[data-captain]`),l=`Captain ${e.captain}`;c.textContent!==l&&(c.textContent=l),this.q(`[data-speed]`).textContent=(a.speed*S3).toFixed(1);let u=df(a.angleOffWind),d=this.q(`[data-pos]`);d.textContent=u,d.className=`pos `+(u===`In irons`?`irons`:a.efficiency>.9?`good`:``),this.q(`[data-heading]`).textContent=`${Math.round(id(a.heading)/K).toString().padStart(3,`0`)}°`,this.q(`[data-wind]`).setAttribute(`transform`,`rotate(${e.wind.fromHeading/K})`),this.q(`[data-view]`).setAttribute(`transform`,`rotate(${t/K})`);let f=this.q(`[data-sails]`).children,p=Math.round(a.sail*(this.sailCount-1));for(let e=0;e<f.length;e++){let t=e<p;f[e].className=t?`on`:!t&&e<a.sailTarget?`pending`:``}this.q(`[data-day]`).textContent=`Day ${Bh(e.time)}`,this.q(`[data-wind-text]`).textContent=`${(e.wind.speed*S3).toFixed(0)} kn ${j3(e.wind.fromHeading)}`,this.q(`[data-clock]`).textContent=Vh(e.time);let m=this.q(`[data-weather]`),h=U1(e,i);m.textContent=h?`Shorten sail!`:Nh[e.weather.kind],m.className=`wx `+e.weather.kind+(h?` warn`:``);let g=this.q(`[data-kegs]`),_=`${i.kegs} / ${r1(i)}`;g.querySelector(`b`).textContent!==_&&(g.querySelector(`b`).textContent=_),g.classList.toggle(`empty`,i.kegs<=0),this.q(`[data-fps]`).textContent=`${n.toFixed(0)} fps`,this.setBar(`.st-hull`,i.hull,`${Math.round(i.hull*100)}%`,i.hull<.35),this.setBar(`.st-water`,i.water,i.leak>0?`${Math.round(i.water*100)}% · leaking`:`${Math.round(i.water*100)}%`,i.water>.4),this.setBar(`.st-sails`,i.sails,`${Math.round(i.sails*100)}%`,i.sails<.4),this.q(`[data-crew]`).textContent=`${Cf(i)} / ${i.spec.crewMax}`;let v=e.notoriety;this.setBar(`.st-noto`,v/100,v>=60?`Wanted!`:v>=35?`Notorious`:v>=10?`Rumoured`:`Unknown`,v>=60);let y=this.q(`[data-jobs]`),b=e.letters.filter(t=>t.until>e.time),x=[];if(e.missions.length){let t=[...e.missions].sort((e,t)=>e.deadline-t.deadline)[0];x.push(`Jobs `+e.missions.length+` · next `+t1(e,t))}for(let t of b)x.push(`Marque vs `+Dd[t.against].short+` · `+Math.ceil((t.until-e.time)/60)+`m`);let S=x.join(`  ·  `);y.hidden=!S,y.textContent!==S&&(y.textContent=S),y.title=e.missions.map(t=>t.title+` (`+t1(e,t)+` left)`).join(`
`);for(let t of Ed){let n=this.q(`.fc[data-f="${t}"]`),r=kd(e.rep[t]),i=n.querySelector(`b`);i.textContent!==r&&(i.textContent=r,n.className=`fc ${r.toLowerCase()}`);let a=`${Dd[t].name}: ${r} (${Math.round(e.rep[t])})`;n.title!==a&&(n.title=a)}this.q(`[data-hold]`).textContent=`${gd(i.cargo)} / ${i.spec.cargoCapacity}`,this.q(`[data-gold]`).textContent=`⛁ ${i.gold}`;let C=!!e.boarding||e.vessels.some(t=>Km(e,t)&&Math.hypot(t.ship.x-a.x,t.ship.z-a.z)<450);this.q(`.card`).classList.toggle(`battle`,C);let w=this.crewPinned??C;w!==this.rolesOpen&&(this.rolesOpen=w,this.q(`[data-roles]`).hidden=!w,this.q(`[data-crewarrow]`).textContent=w?`▾`:`▸`);let T=Sf(i),E=T.sailing===0||T.guns===0;this.q(`[data-crewtoggle]`).classList.toggle(`warn`,E&&!w);for(let e of Bd){let t=this.q(`[data-role="${e}"]`);t.querySelector(`b`).textContent=String(T[e]),t.querySelector(`em`).textContent=k3(i,e,T[e]),t.classList.toggle(`zero`,T[e]===0&&(e===`sailing`||e===`guns`))}this.root.querySelectorAll(`[data-preset]`).forEach(e=>e.classList.toggle(`on`,e.dataset.preset===i.preset)),this.root.querySelectorAll(`[data-ammo]`).forEach(e=>e.classList.toggle(`on`,e.dataset.ammo===i.ammo));let D=Ef(i,i.ammo);for(let t of[`port`,`starboard`]){let n=this.q(`.battery[data-side="${t}"]`),r=i.reload[t]<=0&&Number.isFinite(D),a=Number.isFinite(D)?1-i.reload[t]/D:0;n.querySelector(`.bar i`).style.width=`${Math.max(0,Math.min(1,a))*100}%`;let o=em(i,e.vessels,t,yf[i.ammo].maxRange);n.classList.toggle(`ready`,r),n.classList.toggle(`bears`,!!o),n.querySelector(`.tgt`).textContent=Number.isFinite(D)?o?`${r?`FIRE!`:`Reloading`} · ${o.name.split(` `).pop()} bears`:r?`Ready`:`Reloading…`:`No gun crew!`}let O=this.q(`[data-dragons]`),k=e.dragons,A=w_(k),ee=k.stage===`attack`?`The monster has you!`:A===null?``:k.stage===`stirring`?`Something stirs below! Turn back NOW · ${Math.ceil(A)} s`:`Here be dragons: you're off the chart. Turn back · ${Math.ceil(A)} s`;O.hidden=!ee||!!e.gameOver,O.textContent!==ee&&(O.textContent=ee),O.classList.toggle(`urgent`,k.stage===`stirring`||k.stage===`attack`);let j=this.q(`[data-prompt]`),te=e.boarding?null:A1(e,i),M=e.dig?null:Qg(e,i);if(e.dig)j.hidden=!1,j.innerHTML=`Landing party digging… ${Math.min(99,Math.round(e.dig.t/20*100))}% <small>(stay close)</small>`,j.classList.add(`ok`);else if(M&&(M.ok||M.cache)&&i.status===`active`&&!te)j.hidden=!1,j.innerHTML=M.ok?`<kbd>F</kbd> Send a landing party to dig for treasure`:`Treasure site: ${M.reason.toLowerCase()}`,j.classList.toggle(`ok`,M.ok);else if(te&&i.status===`active`){let e=vh(i,te);j.hidden=!1,j.innerHTML=e.ok?`<kbd>G</kbd> Grapple the ${te.name}`:`${te.name}: ${e.reason.toLowerCase()}`,j.classList.toggle(`ok`,e.ok)}else if(e.docked===null&&i.status===`active`&&!e.gameOver){let t=Hm(e,a.x,a.z);if(t&&t.dist<120){let n=qm(e,i);j.hidden=!1;let r=!n.ok&&n.bribe!==void 0;j.innerHTML=n.ok?`<kbd>F</kbd> Tie up at ${t.island.name}`:r?n.bribeTo===`harbourmaster`?`Wanted at ${t.island.name}! <kbd>F</kbd> Bribe the harbourmaster (${n.bribe} gold)`:`${t.island.name} is closed to you. <kbd>F</kbd> Bribe the company agent (${n.bribe} gold)`:`${t.island.name}: ${n.reason.toLowerCase()}`,j.classList.toggle(`ok`,n.ok||r&&i.gold>=(n.bribe??0))}else{let t=J1(e);j.hidden=!t,t&&(j.innerHTML=`<kbd>T</kbd> Hail the ${t.name}`,j.classList.remove(`ok`))}}else j.hidden=!0;this.updateBoarding(e,i),this.updateLabels(e,r),this.updateGameOver(e)}setBar(e,t,n,r){let i=this.q(e);i.querySelector(`i`).style.width=`${Math.max(0,Math.min(1,t))*100}%`,i.querySelector(`.val`).textContent=n,i.classList.toggle(`warn`,r)}updateBoarding(e,t){let n=this.q(`[data-boarding]`),r=e.boarding;if(!r||r.attackerId!==t.id){n.hidden=!0;return}let i=E1(e,r.defenderId);if(!i)return;n.hidden=!1,this.q(`[data-b-us]`).textContent=String(Cf(t)),this.q(`[data-b-them]`).textContent=String(Cf(i));let a=r.phase===`choose`;if(this.q(`[data-b-buttons]`).hidden=!a,this.q(`[data-b-fight]`).hidden=a,this.q(`[data-b-title]`).textContent=a?`Alongside the ${i.name}`:r.order===`capture`?`Taking the ship…`:`Raiding…`,this.q(`[data-b-text]`).textContent=a?i.status===`struck`?`She has struck her colours — no resistance expected.`:`${Sf(t).boarding} dedicated boarders ready. Give the order.`:`Steel on steel across the rails!`,!a){let e=t.crew/Math.max(1,t.crew+i.crew);this.q(`[data-b-fight] i`).style.width=`${e*100}%`}}updateLabels(e,t){let n=this.q(`[data-labels]`),r=new Set;for(let i of e.vessels){if(i.id===e.playerId)continue;r.add(i.id);let a=this.labels.get(i.id);a||(a=E3(`<div class="shiplabel"><div class="n"></div><div class="mini"><i class="h"></i></div><div class="mini"><i class="c"></i></div><div class="st"></div></div>`),n.appendChild(a),this.labels.set(i.id,a));let o=t(i.ship.x,i.float.heave,i.ship.z),s=i.escortOf!==null&&i.alarmed||i.team===`pirate`&&i.alarmed||i.patrol&&i.alarmed;if(a.className=`shiplabel ${s?`enemy`:i.patrol?`patrol`:i.team}`,a.hidden=!o.visible||i.status===`sinking`,a.hidden)continue;a.style.transform=`translate(${o.x}px, ${o.y}px) translate(-50%, 34px)`,a.querySelector(`.n`).textContent=i.name,a.querySelector(`.h`).style.width=`${i.hull*100}%`,a.querySelector(`.c`).style.width=`${i.crew/i.spec.crewMax*100}%`;let c=i.status===`struck`?`Colours struck`:i.smuggler&&i.status===`active`?vg(i):i.escortOf!==null&&i.status===`active`?`${s?`Hostile escort`:`Escort`} · ${Cf(i)} crew`:i.team===`neutral`&&i.status===`active`?i.alarmed?`Fleeing!`:`Merchantman · ${Cf(i)} hands`:i.status===`prize`?`${yg[i.order?.kind??`follow`]} · ${Cf(i)} hands`:i.water>.3?`Listing`:`${Cf(i)} crew`,l=i.faction&&i.team!==`player`&&i.status===`active`?`${Dd[i.faction].short} · `:``,u=i.team===`pirate`&&i.status===`active`?`${i.alarmed?`Hostile`:`Keeping off`} · ${Cf(i)} crew`:i.patrol&&i.status===`active`?`${i.alarmed?`Chasing you!`:`On patrol`} · ${Cf(i)} crew`:null;a.querySelector(`.st`).textContent=l+(u??c)}for(let[e,t]of this.labels)r.has(e)||(t.remove(),this.labels.delete(e))}updateGameOver(e){let t=this.q(`[data-gameover]`),n=!!e.gameOver&&e.time-e.gameOver.time>2.5;if(n&&!this.shownGameOver){this.q(`[data-go-reason]`).textContent=`${e.gameOver.reason} Captain ${e.captain}'s voyage in the ${D1(e).name} is over.`;let t=e.tally;this.q(`[data-go-tally]`).textContent=`Ships sunk: ${t.sunk} · captured: ${t.captured} · raided: ${t.raided} · treasure found: ${t.treasure} · gold: ${D1(e).gold}`}this.q(`[data-load]`).hidden=!this.onLoadSave,t.hidden=!n,this.shownGameOver=n}get gameOverShown(){return this.shownGameOver}};function k3(e,t,n){switch(t){case`sailing`:return n===0?`dead in the water!`:n<e.spec.sailingCrew?`short-handed`:``;case`guns`:{let t=e.spec.gunZ.length*e.spec.crewPerGun;return n===0?`guns silent!`:n<t?`slow reload`:``}case`pumps`:return e.water>.05?`pumping`:``;case`repair`:return e.leak>0?`plugging holes`:e.sails<1||e.hull<1?`mending`:``;default:return``}}var A3=[`N`,`NNE`,`NE`,`ENE`,`E`,`ESE`,`SE`,`SSE`,`S`,`SSW`,`SW`,`WSW`,`W`,`WNW`,`NW`,`NNW`];function j3(e){return A3[Math.round(id(e)/(Math.PI/8))%16]}var M3=`fathom.save.v1`;function N3(){try{let e=localStorage.getItem(M3);return e?JSON.parse(e):null}catch{return null}}function P3(e){if(e.gameOver)return!1;try{return localStorage.setItem(M3,JSON.stringify(L4(e))),!0}catch{return!1}}function F3(e){if(!e)return null;let t=new Date(e.savedAt);if(Number.isNaN(t.getTime()))return null;let n=new Date().toDateString()===t.toDateString(),r=t.toLocaleTimeString(void 0,{hour:`2-digit`,minute:`2-digit`});return n?`today ${r}`:`${t.toLocaleDateString(void 0,{day:`numeric`,month:`short`})} ${r}`}var I3=class{el;constructor(e,t,n,r,i){this.el=document.createElement(`div`),this.el.className=`title-screen`;let a=md.reduce((e,n)=>e+(t.player.cargo?.[n]??0),0),o=Math.floor(t.time/60);this.el.innerHTML=`
      <div class="panel">
        <h1>FATHOM</h1>
        <p class="tag">A voyage among the islands</p>
        <div class="voyage">
          <div class="who">Captain ${L3(t.captain??`Mad Dog Thatcher`)} · the ${L3(t.player.name??`Kestrel`)}</div>
          <div><b>${t.player.gold}</b> gold · <b>${Math.ceil(t.player.crew)}</b> crew · <b>${a}</b> cargo</div>
          <div>${o} min at sea · ${Math.round(n*100)}% of the chart explored</div>
          <div class="when">Saved ${F3(t)??``}</div>
        </div>
        <div class="buttons">
          <button data-go="continue"><kbd>Enter</kbd> Continue voyage</button>
          <button data-go="new"><kbd>N</kbd> New voyage</button>
        </div>
        <p class="warn">A new voyage replaces this save the next time the game saves.</p>
      </div>`,e.appendChild(this.el),this.el.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t?.dataset.go===`continue`&&r(),t?.dataset.go===`new`&&i()})}get open(){return!this.el.hidden}close(){this.el.hidden=!0}};function L3(e){return e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e])}var R3=new URLSearchParams(location.search),z3={enemies:R3.get(`enemies`)!==`off`,merchants:R3.has(`merchants`)?R3.get(`merchants`)!==`off`:void 0},B3=R3.has(`seed`)||R3.has(`new`)?null:N3(),V3=!R3.has(`seed`),$,H3,U3=!1,W3=B3?G3(B3):null;W3?($=W3,H3=String($.seed),U3=!R3.has(`continue`)):(H3=R3.get(`seed`)??Math.floor(Math.random()*1e9).toString(36),$=w1(/^\d+$/.test(H3)?Number(H3)>>>0:dd(H3),z3)),(R3.has(`new`)||R3.has(`continue`))&&(R3.delete(`new`),R3.delete(`continue`),history.replaceState(null,``,`${location.pathname}${R3.size?`?${R3}`:``}`));function G3(e){try{return B4(e,z3)}catch{return null}}var K3=document.getElementById(`game`),q3=new $u({canvas:K3,antialias:!0,powerPreference:`high-performance`});q3.setPixelRatio(Math.min(window.devicePixelRatio,2)),q3.setSize(window.innerWidth,window.innerHeight,!1),q3.toneMapping=4,q3.toneMappingExposure=1.05,q3.shadowMap.enabled=!0,q3.shadowMap.type=1;var J3=new Rn;J3.background=X.horizon.clone(),J3.fog=new Ln(X.horizon,280,1050);var Y3=new V(-.45,.75,-.35).normalize(),X3=new bs(X.sun,2.6);X3.castShadow=!0,X3.shadow.mapSize.set(2048,2048),X3.shadow.camera.left=X3.shadow.camera.bottom=-18,X3.shadow.camera.right=X3.shadow.camera.top=18,X3.shadow.camera.near=1,X3.shadow.camera.far=120,X3.shadow.bias=-5e-4,J3.add(X3,X3.target);var Z3=new bs(`#9fd8e0`,1.1);Z3.position.set(-Y3.x,.35,-Y3.z),J3.add(Z3);var Q3=new rs(X.zenith,X.deepWater,1.1);J3.add(Q3);var $3=new _y($.waves,Y3);$3.setAnisotropy(q3.capabilities.getMaxAnisotropy()),J3.add($3.mesh);var e6=new dy($.arch,$.seed);J3.add(e6.group);var t6=ty($.arch);$3.setSeabed(t6.texture,t6.origin,t6.size,-24,28);var n6=new n4({scene:J3,sun:X3,hemi:Q3,bounce:Z3,ocean:$3},e=>{setTimeout(()=>S6.play({name:`thunder`,gain:1-e*.6},T6),300+e*2600)}),r6=new r4;J3.add(r6.mesh);var i6=new _s(`#ffb35c`,0,34,1.6);J3.add(i6);var a6=new iv;J3.add(a6.group);var o6={x:0,y:1,z:0},s6=(e,t)=>Qd($.waves,$.phases,e,t,o6),c6=new u4($.arch,a6);J3.add(c6.group);var l6=new d4(a6);J3.add(l6.group);var u6=new Z4((e,t,n,r)=>{for(let i=0;i<(r?4:1);i++)a6.handle({type:`splash`,x:e+(Math.random()-.5)*6,y:t,z:n+(Math.random()-.5)*6,ammo:`round`})});J3.add(u6.group);var d6=0;a6.setSurface((e,t)=>Qd($.waves,$.phases,e,t,o6));var f6=$.buoys.map(e=>{let t=J0();return t.position.set(e.x,0,e.z),J3.add(t),t}),p6=new G4($.fog);J3.add(p6.mesh),p6.patchAll(e6.group);var m6=new a3($.caches);J3.add(m6.group),p6.patchAll(m6.group);for(let e of f6)p6.patchAll(e);var h6=new $4;J3.add(h6.group);var g6=new Map;function _6(){let e=new Set;for(let t of $.vessels){e.add(t.id);let n=g6.get(t.id);if(!n){let e=t.id===$.playerId?_2.player:t.team===`enemy`?_2.enemy:t.team===`pirate`?_2.pirate:t.team===`neutral`?t.escortOf===null?_2.merchant:_2.company:_2.prize,r=t.faction&&t.team!==`player`?{...e,art:t.faction}:e,i=new Y2(t.spec,r);J3.add(i.root),t.id!==$.playerId&&p6.patchAll(i.root),n={view:i,team:t.team,status:t.status,prev:{x:t.ship.x,z:t.ship.z,heading:t.ship.heading},wasGrappled:!1},g6.set(t.id,n)}t.status===`sinking`&&n.status!==`sinking`&&a6.wreck(t.ship.x,t.ship.z,t.spec.length),(n.status!==t.status||n.team!==t.team)&&(n.status=t.status,n.team=t.team,t.status===`struck`&&n.view.setFlag(`#f4f1ea`,!0),t.status===`prize`&&n.view.setFlag(_2.player.flag,!1,!0))}for(let[t,n]of g6)e.has(t)||(n.view.dispose(),g6.delete(t))}_6();var v6=new Y0(window.innerWidth/window.innerHeight),y6=new q0(window,K3),b6={},x6=new O3(document.getElementById(`hud`),H3,$.vessels[0].spec.sailLevels.length,e=>{b6={...b6,...e}},()=>D6()),S6=new D0(void 0,`./audio/`),C6=new g0,w6=[],T6={x:0,z:0,rightX:1,rightZ:0},E6=()=>S6.unlock();S6.unlock(),window.addEventListener(`keydown`,E6,{capture:!0}),window.addEventListener(`pointerdown`,E6,{capture:!0}),document.addEventListener(`visibilitychange`,()=>S6.setHidden(document.hidden)),x6.onToggleSound=()=>x6.setSoundMode(S6.cycleMode()),x6.setSoundMode(S6.mode);function D6(){let e=new URL(location.href);e.searchParams.delete(`seed`),e.searchParams.set(`new`,`1`),location.href=e.toString()}function O6(){let e=new URL(location.href);e.searchParams.delete(`seed`),e.searchParams.delete(`new`),e.searchParams.set(`continue`,`1`),location.href=e.toString()}var k6=B3,A6=120;function j6(){P3($)&&(k6=N3())}x6.onLoadSave=k6?O6:null;var M6=document.getElementById(`hud`),N6=new y3(M6,()=>$,{castOff:()=>P6(),save:j6,lastSaved:()=>F3(k6),click:()=>S6.play({name:`ready`,gain:.5},T6)});function P6(){Xm($),N6.hide(),j6(),K3.focus()}var F6=()=>!!document.fullscreenElement||window.innerHeight>=screen.height-1&&window.innerWidth>=screen.width-1;function I6(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):F6()?x6.toast(`The window itself is full screen: press F11 to leave it.`,`info`):document.documentElement.requestFullscreen?.().catch(()=>x6.toast(`This browser won't go full screen from here: try F11.`,`info`))}var L6=()=>{x6.setFullscreen(F6()),B6.refresh()};document.addEventListener(`fullscreenchange`,()=>{L6(),K3.focus()}),window.addEventListener(`resize`,L6),x6.onToggleFullscreen=I6,setTimeout(L6,0),i2(v4());var R6=v4(),z6=new E4(M6,{current:()=>R6,save:e=>{R6=e,i2(e);let t=y4(e);return t&&x6.toast(e?`Your new colours are hoisted.`:`The Jolly Roger is hoisted.`,`good`),t},closed:()=>{!V6&&!B6.open&&K3.focus()},click:()=>S6.play({name:`ready`,gain:.5},T6)}),B6=new f4(M6,{resume:()=>K3.focus(),save:()=>{let e=D1($);return $.gameOver||e.status===`sinking`?`She's going down: there's no saving this voyage.`:$.boarding?`Not while boarding: finish the fight first.`:(j6(),k6&&k6.time===$.time?null:`Couldn't save: the browser's storage is full or blocked.`)},lastSaved:()=>F3(k6),get load(){return k6?O6:null},newVoyage:()=>D6(),soundMode:()=>S6.mode,setSoundMode:e=>x6.setSoundMode(S6.setMode(e)),fullscreen:F6,toggleFullscreen:I6,showControls:()=>x6.toggleHelp(!0),designFlag:()=>z6.show(),who:()=>`Captain ${$.captain} of the ${D1($).name}`,click:()=>S6.play({name:`ready`,gain:.5},T6)}),V6=null;!W3&&V3&&(V6=new p4(M6,(e,t)=>{_1($,e,t),V6=null,x6.toast(`Captain ${$.captain} takes command of the ${D1($).name}.`,`good`),j6(),K3.focus()},()=>z6.show()));var H6=new g3(M6,{data:t6.data,n:t6.n,texel:t6.texel,origin:t6.origin,min:-24,range:28},()=>$),U6=new o3(M6),W6=new l3(M6,()=>$,()=>{S6.play({name:`ready`,gain:.4},T6),S6.play({name:`ack`,gain:.8},T6)}),G6=new m0(M6,()=>$,()=>S6.play({name:`ready`,gain:.4},T6)),K6=null;U3&&B3&&(K6=new I3(M6,B3,Rm($.fog),()=>q6(),()=>D6()));function q6(){K6?.close(),K6=null,K3.focus()}function J6(){q3.setSize(window.innerWidth,window.innerHeight,!1),v6.resize(window.innerWidth/window.innerHeight),a6.setViewport(window.innerHeight*q3.getPixelRatio(),v6.camera.fov)}window.addEventListener(`resize`,J6),J6(),window.focus(),K3.focus(),window.addEventListener(`focus`,()=>{document.activeElement===document.body&&K3.focus()});var Y6=new V;function X6(e,t,n){return Y6.set(e,t,n).project(v6.camera),{x:(Y6.x*.5+.5)*window.innerWidth,y:(-Y6.y*.5+.5)*window.innerHeight,visible:Y6.z<1&&Math.abs(Y6.x)<1.1&&Math.abs(Y6.y)<1.1}}function Z6(e,t){let n=null,r=160;for(let t of $.vessels){if(!(jp(t,e)||jp(e,t))||t.status===`sinking`||t.status!==`active`&&e.status!==`active`)continue;let i=Math.hypot(t.ship.x-e.ship.x,t.ship.z-e.ship.z);i<r&&(r=i,n=t)}let i=null;if(n){let t=J(e.ship.heading);i=t.x*(n.ship.z-e.ship.z)-t.z*(n.ship.x-e.ship.x)>0?`starboard`:`port`}let a=t=>{let n=Ef(e,e.ammo);return Number.isFinite(n)&&n>0?q(e.reload[t]/n,0,1):0},o=$.boarding,s=e.grappledWith!==null,c=!(t.wasGrappled&&!s);return t.wasGrappled=s,{counts:Sf(e),reload01:{port:a(`port`),starboard:a(`starboard`)},sailWork:Math.abs(e.ship.sail-e.spec.sailLevels[e.ship.sailTarget])>.02,yawRate:e.ship.yawRate,repairWork:e.leak>0||e.hull<.999||e.sails<.999,pumpWork:e.water>.001,engaged:i,alert:r<120,melee:!!o&&o.phase===`fight`&&(o.attackerId===e.id||o.defenderId===e.id),standDown:e.status===`struck`||e.status===`sinking`,casualties:c}}var Q6=new Float32Array(256),$6=new Float32Array(128),eb={x:0,y:1,z:0},tb=new V(0,1,0),nb=new V,rb=0,ib=performance.now(),ab=60,ob=0,sb=0;function cb(e){let t=Math.min(.1,(e-ib)/1e3);ib=e,ab=nd(ab,1/Math.max(t,.001),.05);let n=D1($),r=!!$.boarding&&$.boarding.attackerId===n.id&&$.boarding.phase===`choose`,i=G0(y6.consume(),{boardingChoice:r});if(i.toggleHelp&&x6.toggleHelp(),i.toggleMute){let e=S6.cycleMode();x6.setSoundMode(e),x6.toast(e===`all`?`Sound and music on`:e===`effects`?`Music off`:`Sound off`,`info`)}i.confirm&&x6.gameOverShown&&D6(),K6&&(i.confirm?q6():i.newGame&&D6()),i.toggleFleet&&W6.toggle(),!i.hail||K6||V6||N6.open||$.boarding||$.gameOver||(G6.open?G6.hide():G6.show()||x6.toast(`No ship close enough to hail.`,`info`)),G6.open&&(i.cancel&&=(G6.hide(),!1),i.preset!==null&&(G6.choose(i.preset),i.preset=null)),G6.update(),i.toggleChart&&!K6&&!V6?H6.toggle():H6.open&&i.cancel&&(H6.toggle(!1),i.cancel=!1),H6.open&&(i.zoom=0),N6.open&&(i.cancel||i.dock)&&(P6(),i.cancel=i.dock=!1);let a=!!$.boarding&&$.boarding.attackerId===n.id;!i.cancel||K6||V6||x6.gameOverShown||a||(B6.toggle(),i.cancel=!1);let o=!!K6||!!V6||H6.open||B6.open||z6.open;(B6.open||z6.open)&&(i.fire=[],i.sailSteps=0,i.cycleAmmo=i.grapple=i.dropKeg=i.dock=!1,i.preset=null,i.presetCycle=0,i.boardOrder=null,i.rudder=0);let s={...b6};b6={},i.fire.length&&(s.fire=i.fire[0]);let c=i.fire[1]??null;i.cycleAmmo&&(s.cycleAmmo=!0),i.preset!==null&&(s.preset=Hd[i.preset]),i.presetCycle!==0&&(s.preset=Hd[((n.preset===`custom`?0:Hd.indexOf(n.preset))+i.presetCycle+Hd.length)%Hd.length]),i.grapple&&(s.grapple=!0),i.dropKeg&&(s.dropKeg=!0),i.boardOrder&&(s.boardOrder=i.boardOrder),i.cancel&&(s.cancelBoarding=!0),i.dock&&$.docked===null&&(s.dock=!0),ob+=i.sailSteps,rb=o?0:rb+t;let l=0;for(;rb>=f1;){for(let e of $.vessels){let t=g6.get(e.id);t&&(t.prev.x=e.ship.x,t.prev.z=e.ship.z,t.prev.heading=e.ship.heading)}let e={...p1(),...l===0?s:{},rudder:i.rudder};l===1&&c&&(e.fire=c),e.sailStep=ob>0?1:ob<0?-1:0,ob-=e.sailStep,M1($,e,f1),rb-=f1,l++}l===0&&(b6={...s,...b6});let u=rb/f1;w6.length=0;for(let e of $.events)e.type===`message`?x6.toast(e.text,e.tone):e.type===`wildlife`?c6.handle(e,s6):e.type===`dragon`?(u6.handle(e),(e.kind===`lurch`||e.kind===`grab`||e.kind===`crush`)&&(sb=Math.min(1,sb+(e.kind===`lurch`?.5:.8)))):a6.handle(e),e.type===`hit`&&e.zone===`hull`&&e.ammo!==`grape`&&g6.get(e.targetId)?.view.shotHole(e.x,e.y,e.z),e.type===`hit`&&e.targetId===$.playerId&&(sb=Math.min(1,sb+(e.zone===`hull`?.35:.12))),w6.push(...h0(e,$.playerId));if($.events.length=0,$.docked!==null&&!N6.open&&(N6.show($.docked),j6()),!o&&$.docked===null&&!$.gameOver&&(A6-=t,A6<=0)){let e=$.boarding||$.vessels.some(e=>Km($,e)&&Math.hypot(e.ship.x-n.ship.x,e.ship.z-n.ship.z)<450);e||j6(),A6=e?15:120}C6.update($,w6);for(let e of w6)S6.play(e,T6);_6();let d=[],f=0,p=0,m=0;for(let e of $.vessels){let n=g6.get(e.id),r=e.ship,i=e.id!==$.playerId&&Math.hypot(r.x-v6.focus.x,r.z-v6.focus.z)>1100;if(n.view.root.visible=!i,i)continue;let a=nd(n.prev.x,r.x,u),o=nd(n.prev.z,r.z,u),s=n.prev.heading+rd(r.heading-n.prev.heading)*u,c=e.float,l=c.heave+Af(e),h=c.pitch,g=c.roll+e.ship.heel+e.water*.12;if(e.status===`sinking`){let t=Math.min(1,e.sinkTime/10);h+=t*.5,g+=t*.35}n.view.setPose(a,l,o,s,h,g),n.view.updateRig(cf(r.heading,$.wind),r.sail*(.35+.65*e.sails),r.efficiency,$.wind.speed,$.time+e.id*1.7),n.view.updateCrew(t,Z6(e,n)),n.view.setDamage(e.hull,e.sails);let _=e.status===`sinking`?1:q((.6-e.hull)/.6,0,1),v=J(s);a6.smolder(e.id,a+v.x*1.5,l+2.6,o+v.z*1.5,_,t),e.id===$.playerId&&(f=a,p=o,m=s),e.status!==`sinking`&&d.push({x:a,z:o,heading:s,halfLength:e.spec.length*.53,halfBeam:e.spec.beam*.55,heave:l,pitch:h,roll:g,speed01:Math.min(1,r.speed/e.spec.maxSpeed),d:Math.hypot(a-v6.focus.x,o-v6.focus.z)})}d.sort((e,t)=>e.d-t.d),$3.setHulls(d);for(let e of f6)e.position.y=Qd($.waves,$.phases,e.position.x,e.position.z,eb)-.3,nb.set(eb.x,eb.y,eb.z),e.quaternion.setFromUnitVectors(tb,nb);let h=J(m),g=n.ship.speed*1.2,_=null,v=220;for(let e of $.vessels){if(!Km($,e))continue;let t=Math.hypot(e.ship.x-f,e.ship.z-p);t<v&&(v=t,_={x:e.ship.x,z:e.ship.z})}v6.update(f,p,h.x*g,h.z*g,i.cameraYaw,i.zoom,t,_,{yaw:o?0:i.lookYaw,pitch:o?0:i.lookPitch}),sb>0&&(v6.camera.position.x+=(Math.random()-.5)*sb*1.2,v6.camera.position.y+=(Math.random()-.5)*sb*1.2,sb=Math.max(0,sb-t*2.5));let y=J($.wind.fromHeading+Math.PI);d6+=(C_($.dragons,$.arch.bounds,f,p)-d6)*Math.min(1,t*.7),n6.dread=d6;{let e=g6.get($.playerId)?.view;u6.update($.dragons,{x:f,z:p,heading:m,y:e?e.root.position.y:0,length:n.spec.length,beam:n.spec.beam},s6,t)}n6.update($.time,$.weather.mix,t,Math.max(0,v6.camera.position.distanceTo(v6.focus)-85));let b=$3.material.uniforms.uSunDir.value;X3.position.set(f+b.x*60,b.y*60,p+b.z*60),X3.target.position.set(f,0,p),$3.setWaves($.waves),l6.update($.kegState.kegs,s6,$.time,t);let x=c6.update($.wildlife,s6,v6.focus.x,v6.focus.z,{x:f,z:p,heading:m},$.time,t);x&&S6.play({name:`gull`,x:x.x,z:x.z,gain:.8},T6),r6.update(t,$.weather.mix.rain,v6.focus.x,v6.focus.z,y,$.wind.speed,n6.brightness,v6.camera.position.distanceTo(v6.focus)),e6.setNight(n6.lanterns),e6.setBuildings($.base.buildings);for(let e of g6.values())e.view.setLight(n6.brightness,n6.lanterns);let S=J(m);i6.position.set(f-S.x*5,6,p-S.z*5),i6.intensity=22*n6.lanterns,vf($.vessels.map(e=>e.wake),Q6,$6,v6.focus.x,v6.focus.z),$3.update(v6.focus.x,v6.focus.z,$.phases,$.time,y,Q6,$6),a6.update(t,$.projectiles);let C=v6.camera.matrixWorld.elements,w=Math.hypot(C[0],C[2])||1;T6.x=v6.focus.x,T6.z=v6.focus.z,T6.rightX=C[0]/w,T6.rightZ=C[2]/w;let T=Math.abs(cf(n.ship.heading,$.wind)),E=$.boarding,D=E&&E.phase===`fight`?[$.vessels.find(e=>e.id===E.attackerId),$.vessels.find(e=>e.id===E.defenderId)]:null;S6.update(t,{windSpeed:$.wind.speed,speed01:n.status===`sinking`?0:n.ship.speed/n.spec.maxSpeed,motion01:q((Math.abs(n.float.roll)+Math.abs(n.float.pitch))*6+Math.abs(i.rudder)*.2,0,1),luff01:T<40*K?n.ship.sail:0,rain01:$.weather.mix.rain,dread01:d6,melee:D&&D[0]&&D[1]?{x:(D[0].ship.x+D[1].ship.x)/2,z:(D[0].ship.z+D[1].ship.z)/2}:null},T6),p6.update(v6.focus.x,v6.focus.z),m6.update($);let O=$.waypoints[0];h6.update(O,e/1e3,O?Math.hypot(O.x-n.ship.x,O.z-n.ship.z):0),U6.update($,v6.yaw,X6,!!K6||H6.open||x6.gameOverShown),H6.update($,e),W6.update(e,H6.open||!!K6),x6.update($,v6.yaw,ab,X6),q3.render(J3,v6.camera),requestAnimationFrame(cb)}requestAnimationFrame(cb);
//# sourceMappingURL=index-vykBcckv.js.map