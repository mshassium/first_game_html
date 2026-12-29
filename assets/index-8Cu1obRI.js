(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var ii=1e3,gf=1001,im=1002,am=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,M=33779,re=35840,N=35841,P=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,et=37814,tt=37815,nt=37816,rt=37817,it=37818,at=37819,ot=37820,st=37821,ct=36492,lt=36494,ut=36495,dt=36283,ft=36284,pt=36285,mt=36286,ht=2300,gt=2301,_t=2302,en=2303,F=2400,tn=2401,nn=2402,I=3200,L=`srgb`,R=`srgb-linear`,rn=`linear`,z=`srgb`,B=7680,an=35044,on=2e3;function sn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var cn={};function ln(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function un(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function U(...e){let t=e.join(` `);t in cn||(cn[t]=!0,V(...e))}var dn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mn=Math.PI/180,hn=180/Math.PI;function gn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pn[e&255]+pn[e>>8&255]+pn[e>>16&255]+pn[e>>24&255]+`-`+pn[t&255]+pn[t>>8&255]+`-`+pn[t>>16&15|64]+pn[t>>24&255]+`-`+pn[n&63|128]+pn[n>>8&255]+`-`+pn[n>>16&255]+pn[n>>24&255]+pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t,n){return(1-n)*e+n*t}function er(e){return 2**Math.floor(Math.log2(e))}function tr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ir.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ir.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rr.copy(this).projectOnVector(e),this.sub(rr)}reflect(e){return this.sub(rr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rr=new K,ir=new nr,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return U(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ar.makeScale(e,t)),this}rotate(e){return U(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ar.makeRotation(-e)),this}translate(e,t){return U(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ar.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ar=new q,or=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sr=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),J=function(){let e={enabled:!0,workingColorSpace:R,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=lr(e.r),e.g=lr(e.g),e.b=lr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?rn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[R]:{primaries:t,whitePoint:r,transfer:rn,toXYZ:or,fromXYZ:sr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:L},outputColorSpaceConfig:{drawingBufferColorSpace:L}},[L]:{primaries:t,whitePoint:r,transfer:z,toXYZ:or,fromXYZ:sr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:L}}}),e}();function cr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function lr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ur,dr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ur===void 0&&(ur=sn(`canvas`)),ur.width=e.width,ur.height=e.height;let t=ur.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ur}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=sn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=cr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(cr(t[e]/255)*255):t[e]=cr(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},fr=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fr++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(mr(r[t].image)):e.push(mr(r[t]))}else e=mr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function mr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?dr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var hr=0,gr=new K,_r=class e extends fn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=gf,i=gf,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=gn(),this.name=``,this.source=new pr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gr).x}get height(){return this.source.getSize(gr).y}get depth(){return this.source.getSize(gr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ii:e.x-=Math.floor(e.x);break;case gf:e.x=e.x<0?0:1;break;case im:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ii:e.y-=Math.floor(e.y);break;case gf:e.y=e.y<0?0:1;break;case im:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_r.DEFAULT_IMAGE=null,_r.DEFAULT_MAPPING=300,_r.DEFAULT_ANISOTROPY=1;var ei=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ti=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ei(0,0,e,t),this.scissorTest=!1,this.viewport=new ei(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new _r({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ni=class extends ti{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ri=class extends _r{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=am,this.minFilter=am,this.wrapR=gf,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends _r{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=am,this.minFilter=am,this.wrapR=gf,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ai=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/oi.setFromMatrixColumn(e,0).length(),i=1/oi.setFromMatrixColumn(e,1).length(),a=1/oi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ci,e,li)}lookAt(e,t,n){let r=this.elements;return fi.subVectors(e,t),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),ui.crossVectors(n,fi),ui.lengthSq()===0&&(Math.abs(n.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),ui.crossVectors(n,fi)),ui.normalize(),di.crossVectors(fi,ui),r[0]=ui.x,r[4]=di.x,r[8]=fi.x,r[1]=ui.y,r[5]=di.y,r[9]=fi.y,r[2]=ui.z,r[6]=di.z,r[10]=fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],M=r[11],re=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*M,i[12]=a*w+o*O+s*ne+c*re,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*M,i[13]=l*w+u*O+d*ne+f*re,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*M,i[14]=p*w+m*O+h*ne+g*re,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*M,i[15]=_*w+v*O+y*ne+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=oi.set(r[0],r[1],r[2]).length(),o=oi.set(r[4],r[5],r[6]).length(),s=oi.set(r[8],r[9],r[10]).length();i<0&&(a=-a),si.copy(this);let c=1/a,l=1/o,u=1/s;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=l,si.elements[5]*=l,si.elements[6]*=l,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oi=new K,si=new ai,ci=new K(0,0,0),li=new K(1,1,1),ui=new K,di=new K,fi=new K,pi=new ai,mi=new nr,hi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mi.setFromEuler(this),this.setFromQuaternion(mi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER=`XYZ`;var gi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_i=0,ea=new K,ta=new nr,na=new ai,ra=new K,ia=new K,aa=new K,oa=new nr,sa=new K(1,0,0),ca=new K(0,1,0),la=new K(0,0,1),ua={type:`added`},da={type:`removed`},fa={type:`childadded`,child:null},pa={type:`childremoved`,child:null},ma=!0,ha=!0,ga=class e extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_i++}),this.uuid=gn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new hi,r=new nr,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ai},normalMatrix:{value:new q}}),this.matrix=new ai,this.matrixWorld=new ai,this.matrixAutoUpdate=ma,this.matrixWorldAutoUpdate=ha,this.matrixWorldNeedsUpdate=!1,this.layers=new gi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.multiply(ta),this}rotateOnWorldAxis(e,t){return ta.setFromAxisAngle(e,t),this.quaternion.premultiply(ta),this}rotateX(e){return this.rotateOnAxis(sa,e)}rotateY(e){return this.rotateOnAxis(ca,e)}rotateZ(e){return this.rotateOnAxis(la,e)}translateOnAxis(e,t){return ea.copy(e).applyQuaternion(this.quaternion),this.position.add(ea.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sa,e)}translateY(e){return this.translateOnAxis(ca,e)}translateZ(e){return this.translateOnAxis(la,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(na.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?na.lookAt(ia,ra,this.up):na.lookAt(ra,ia,this.up),this.quaternion.setFromRotationMatrix(na),r&&(na.extractRotation(r.matrixWorld),ta.setFromRotationMatrix(na),this.quaternion.premultiply(ta.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ua),fa.child=e,this.dispatchEvent(fa),fa.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(da),pa.child=e,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),na.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),na.multiply(e.parent.matrixWorld)),e.applyMatrix4(na),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ua),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,aa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,oa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return U(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ma}static set DEFAULT_MATRIX_AUTO_UPDATE(e){U(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ma=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return U(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ha}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){U(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ha=e}};ga.DEFAULT_UP=new K(0,1,0);var _a=class extends ga{constructor(){super(),this.isGroup=!0,this.type=`Group`}},eo={type:`move`},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _a,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _a,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _a,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _a;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},no={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ro={h:0,s:0,l:0},io={h:0,s:0,l:0};function ao(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var oo=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=L){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,J.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=J.workingColorSpace){return this.r=e,this.g=t,this.b=n,J.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=J.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ao(i,r,e+1/3),this.g=ao(i,r,e),this.b=ao(i,r,e-1/3)}return J.colorSpaceToWorking(this,r),this}setStyle(e,t=L){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=L){let n=no[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=L){return J.workingToColorSpace(so.copy(this),e),Math.round(W(so.r*255,0,255))*65536+Math.round(W(so.g*255,0,255))*256+Math.round(W(so.b*255,0,255))}getHexString(e=L){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=J.workingColorSpace){J.workingToColorSpace(so.copy(this),t);let n=so.r,r=so.g,i=so.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=J.workingColorSpace){return J.workingToColorSpace(so.copy(this),t),e.r=so.r,e.g=so.g,e.b=so.b,e}getStyle(e=L){J.workingToColorSpace(so.copy(this),e);let t=so.r,n=so.g,r=so.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ro),this.setHSL(ro.h+e,ro.s+t,ro.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ro),e.getHSL(io),ro.s===0&&(ro.h=io.h),io.s===0&&(io.h=ro.h);let n=_n(ro.h,io.h,t),r=_n(ro.s,io.s,t),i=_n(ro.l,io.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},so=new oo;oo.NAMES=no;var co=class extends ga{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lo=new K,uo=new K,fo=new K,po=new K,mo=new K,ho=new K,go=new K,_o=new K,es=new K,ts=new K,ns=new ei,rs=new ei,is=new ei,as=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),lo.subVectors(e,t),r.cross(lo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){lo.subVectors(r,t),uo.subVectors(n,t),fo.subVectors(e,t);let a=lo.dot(lo),o=lo.dot(uo),s=lo.dot(fo),c=uo.dot(uo),l=uo.dot(fo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,po)!==null&&po.x>=0&&po.y>=0&&po.x+po.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,po)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,po.x),s.addScaledVector(a,po.y),s.addScaledVector(o,po.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ns.setScalar(0),rs.setScalar(0),is.setScalar(0),ns.fromBufferAttribute(e,t),rs.fromBufferAttribute(e,n),is.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ns,i.x),a.addScaledVector(rs,i.y),a.addScaledVector(is,i.z),a}static isFrontFacing(e,t,n,r){return lo.subVectors(n,t),uo.subVectors(e,t),lo.cross(uo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lo.subVectors(this.c,this.b),uo.subVectors(this.a,this.b),lo.cross(uo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;mo.subVectors(r,n),ho.subVectors(i,n),_o.subVectors(e,n);let s=mo.dot(_o),c=ho.dot(_o);if(s<=0&&c<=0)return t.copy(n);es.subVectors(e,r);let l=mo.dot(es),u=ho.dot(es);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(mo,a);ts.subVectors(e,i);let f=mo.dot(ts),p=ho.dot(ts);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ho,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return go.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(go,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(mo,a).addScaledVector(ho,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},os=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cs.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cs.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=cs.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,cs):cs.fromBufferAttribute(r,t),cs.applyMatrix4(e.matrixWorld),this.expandByPoint(cs);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ls.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ls.copy(e.boundingBox)),ls.applyMatrix4(e.matrixWorld),this.union(ls)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,cs),cs.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gs),_s.subVectors(this.max,gs),us.subVectors(e.a,gs),ds.subVectors(e.b,gs),fs.subVectors(e.c,gs),!rc(nc,us,ds,fs,_s)))return!1;ps.subVectors(ds,us),ms.subVectors(fs,ds),hs.subVectors(us,fs);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-hs.z,hs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,hs.z,0,-hs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-hs.y,hs.x,0];return rc(t,us,ds,fs,_s)?(ec.crossVectors(ps,ms),t=[ec.x,ec.y,ec.z],rc(t,us,ds,fs,_s)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cs).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cs).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new K,new K,new K,new K,new K,new K,new K,new K],cs=new K,ls=new os,us=new K,ds=new K,fs=new K,ps=new K,ms=new K,hs=new K,gs=new K,_s=new K,ec=new K,tc=new K,nc=[1,0,0,0,1,0,0,0,1];function rc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){tc.fromArray(e,a);let o=i.x*Math.abs(tc.x)+i.y*Math.abs(tc.y)+i.z*Math.abs(tc.z),s=t.dot(tc),c=n.dot(tc),l=r.dot(tc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ic=new K,ac=new G,oc=0,sc=class extends fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=an,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:tr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix3(e),this.setXYZ(t,ic.x,ic.y,ic.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyMatrix4(e),this.setXYZ(t,ic.x,ic.y,ic.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.applyNormalMatrix(e),this.setXYZ(t,ic.x,ic.y,ic.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ic.fromBufferAttribute(this,t),ic.transformDirection(e),this.setXYZ(t,ic.x,ic.y,ic.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},cc=class extends sc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lc=class extends sc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},uc=class extends sc{constructor(e,t,n){super(new Float32Array(e),t,n)}},dc=new os,fc=new K,pc=new K,mc=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?dc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fc.subVectors(e,this.center);let t=fc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fc.copy(e.center).add(pc)),this.expandByPoint(fc.copy(e.center).sub(pc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hc=0,gc=new ai,_c=new ga,el=new K,tl=new os,nl=new os,rl=new K,il=new K,al=new K,ol=class e extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hc++}),this.uuid=gn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?lc:cc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gc.makeRotationFromQuaternion(e),this.applyMatrix4(gc),this}rotateX(e){return gc.makeRotationX(e),this.applyMatrix4(gc),this}rotateY(e){return gc.makeRotationY(e),this.applyMatrix4(gc),this}rotateZ(e){return gc.makeRotationZ(e),this.applyMatrix4(gc),this}translate(e,t,n){return gc.makeTranslation(e,t,n),this.applyMatrix4(gc),this}scale(e,t,n){return gc.makeScale(e,t,n),this.applyMatrix4(gc),this}lookAt(e){return _c.lookAt(e),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(el).negate(),this.translate(el.x,el.y,el.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new uc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tl.setFromBufferAttribute(n),this.morphTargetsRelative?(il.addVectors(this.boundingBox.min,tl.min),al.addVectors(this.boundingBox.max,tl.max),this.boundingBox.expandByPoint(il),this.boundingBox.expandByPoint(al)):(this.boundingBox.expandByPoint(tl.min),this.boundingBox.expandByPoint(tl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(tl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nl.setFromBufferAttribute(n),this.morphTargetsRelative?(il.addVectors(tl.min,nl.min),al.addVectors(tl.max,nl.max),tl.expandByPoint(il),tl.expandByPoint(al)):(tl.expandByPoint(nl.min),tl.expandByPoint(nl.max))}tl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rl.fromBufferAttribute(a,t),o&&(el.fromBufferAttribute(e,t),rl.add(el)),r=Math.max(r,n.distanceToSquared(rl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new sc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new sc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rl.fromBufferAttribute(e,t),rl.normalize(),e.setXYZ(t,rl.x,rl.y,rl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new sc(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},sl=new K,cl=new K,ll=new q,ul=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=sl.subVectors(n,t).cross(cl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(sl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ll.getNormalMatrix(e),r=this.coplanarPoint(sl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dl=0,fl=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dl++}),this.uuid=gn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oo(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=B,this.stencilZFail=B,this.stencilZPass=B,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new oo().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ul().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pl=new K,ml=new K,hl=new K,gl=new K,_l=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pl.copy(this.origin).addScaledVector(this.direction,t),pl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ml.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),gl.copy(this.origin).sub(ml);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hl),o=gl.dot(this.direction),s=-gl.dot(hl),c=gl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ml).addScaledVector(hl,d),f}intersectSphere(e,t){if(e.radius<0)return null;pl.subVectors(e.center,this.origin);let n=pl.dot(this.direction),r=pl.dot(pl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,M=C/w,re=1/w,N=T-j*D,P=E-M*D,ie=O-j*k,ae=ee-M*k,oe=te-j*A,se=ne-M*A,ce=oe*ae-se*ie,le=N*se-P*oe,ue=ie*P-ae*N;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=re*(ce*D+le*k+ue*A);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},eu=class extends fl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new oo(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tu=new ai,nu=new _l,ru=new mc,iu=new K,au=new K,ou=new K,su=new K,cu=new K,lu=new K,uu=new K,du=new G,fu=new G,pu=new G,mu=new ei,hu=new ei,gu=new K,_u=new K,ed=class extends ga{constructor(e=new ol,t=new eu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(mu.fromBufferAttribute(a[e],t),o?hu.addScaledVector(mu,r):hu.addScaledVector(mu.sub(n),r))}n.add(hu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ru.copy(n.boundingSphere),ru.applyMatrix4(i),nu.copy(e.ray).recast(e.near),ru.containsPoint(nu.origin)===!1&&(nu.intersectSphere(ru,iu)===null||nu.origin.distanceToSquared(iu)>(e.far-e.near)**2)||(tu.copy(i).invert(),nu.copy(e.ray).applyMatrix4(tu),(n.boundingBox===null||nu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,nu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=td(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=td(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=td(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=td(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function td(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,au),e.getVertexAttribute(`position`,c,ou),e.getVertexAttribute(`position`,l,su);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_u.copy(s),_u.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_u);return c<n.near||c>n.far?null:{distance:c,point:_u.clone(),object:e}}(e,t,n,r,au,ou,su,gu);if(u){let t=new K;as.getBarycoord(gu,au,ou,su,t),i&&(e.getVertexAttribute(`uv`,s,du),e.getVertexAttribute(`uv`,c,fu),e.getVertexAttribute(`uv`,l,pu),u.uv=new G().addScaledVector(du,t.x).addScaledVector(fu,t.y).addScaledVector(pu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,du),e.getVertexAttribute(`uv1`,c,fu),e.getVertexAttribute(`uv1`,l,pu),u.uv1=new G().addScaledVector(du,t.x).addScaledVector(fu,t.y).addScaledVector(pu,t.z)),o&&(e.getVertexAttribute(`normal`,s,cu),e.getVertexAttribute(`normal`,c,lu),e.getVertexAttribute(`normal`,l,uu),u.normal=new K().addScaledVector(cu,t.x).addScaledVector(lu,t.y).addScaledVector(uu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};as.getNormal(au,ou,su,n.normal),u.face=n,u.barycoord=t}return u}var nd=class extends _r{constructor(e=null,t=1,n=1,r,i,a,o,s,c=am,l=am,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rd=class extends sc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},id=new ai,ad=new ai,od=[],sd=new os,cd=new ai,ld=new ed,ud=new mc,dd=class extends ed{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,cd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,id),sd.copy(e.boundingBox).applyMatrix4(id),this.boundingBox.union(sd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,id),ud.copy(e.boundingSphere).applyMatrix4(id),this.boundingSphere.union(ud)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ld.geometry=this.geometry,ld.material=this.material,ld.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ud.copy(this.boundingSphere),ud.applyMatrix4(n),e.ray.intersectsSphere(ud)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,id),ad.multiplyMatrices(n,id),ld.matrixWorld=ad,ld.raycast(e,od);for(let e=0,n=od.length;e<n;e++){let n=od[e];n.instanceId=i,n.object=this,t.push(n)}od.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new rd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new nd(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fd=new mc,pd=new G(.5,.5),md=new K,hd=class{constructor(e=new ul,t=new ul,n=new ul,r=new ul,i=new ul,a=new ul){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fd)}intersectsSprite(e){return fd.center.set(0,0,0),fd.radius=.7071067811865476+pd.distanceTo(e.center),fd.applyMatrix4(e.matrixWorld),this.intersectsSphere(fd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(md.x=r.normal.x>0?e.max.x:e.min.x,md.y=r.normal.y>0?e.max.y:e.min.y,md.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(md)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gd=new ai,_d=class e{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new hd),n[e].setFromProjectionMatrix(gd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new hd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ef=class extends fl{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new oo(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf=new ai,nf=new _l,rf=new mc,af=new K,of=class extends ga{constructor(e=new ol,t=new ef){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rf.copy(n.boundingSphere),rf.applyMatrix4(r),rf.radius+=i,e.ray.intersectsSphere(rf)===!1)return;tf.copy(r).invert(),nf.copy(e.ray).applyMatrix4(tf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);af.fromBufferAttribute(l,n),sf(af,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)af.fromBufferAttribute(l,a),sf(af,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function sf(e,t,n,r,i,a,o){let s=nf.distanceSqToPoint(e);if(s<n){let n=new K;nf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var cf=class extends _r{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lf=class extends _r{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},uf=class extends _r{constructor(e,t,n=m,r,i,a,o=am,s=am,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},df=class extends uf{constructor(e,t=m,n=301,r,i,a=am,o=am,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ff=class extends _r{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pf=class e extends ol{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new uc(c,3)),this.setAttribute(`normal`,new uc(l,3)),this.setAttribute(`uv`,new uc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mf=class e extends ol{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new uc(p,3)),this.setAttribute(`normal`,new uc(m,3)),this.setAttribute(`uv`,new uc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function hf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_f(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_f(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function t(e){let t={};for(let n=0;n<e.length;n++){let r=hf(e[n]);for(let e in r)t[e]=r[e]}return t}function _f(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ep(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:J.workingColorSpace}var tp={clone:hf,merge:t},np=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ip=class extends fl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=np,this.fragmentShader=rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new oo().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ei().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ai().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ap=class extends ip{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},op=class extends fl{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new oo(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oo(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sp=class extends fl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=I,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cp=class extends fl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function up(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var dp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},fp=class extends dp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case tn:i=e,o=2*t-n;break;case nn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case tn:a=e,s=2*n-t;break;case nn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},pp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},mp=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hp=class extends dp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=em(n,t,g,y,r);i[p]=gp(x,o,_,b,m)}return i}};function gp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function _p(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function em(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=gp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=_p(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var tm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lp(t,this.TimeBufferType),this.values=lp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lp(e.times,Array),values:lp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),up(e.settings)&&(n.settings={inTangents:lp(e.settings.inTangents,Array),outTangents:lp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ht:t=this.InterpolantFactoryMethodDiscrete;break;case gt:t=this.InterpolantFactoryMethodLinear;break;case _t:t=this.InterpolantFactoryMethodSmooth;break;case en:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ht;case this.InterpolantFactoryMethodLinear:return gt;case this.InterpolantFactoryMethodSmooth:return _t;case this.InterpolantFactoryMethodBezier:return en}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;up(this.settings)&&(nm(this.settings.inTangents,e),nm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;up(this.settings)&&(rm(this.settings.inTangents,e),rm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===_t,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,up(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function nm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function rm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}tm.prototype.ValueTypeName=``,tm.prototype.TimeBufferType=Float32Array,tm.prototype.ValueBufferType=Float32Array,tm.prototype.DefaultInterpolation=gt;var n=class extends tm{constructor(e,t,n){super(e,t,n)}};n.prototype.ValueTypeName=`bool`,n.prototype.ValueBufferType=Array,n.prototype.DefaultInterpolation=ht,n.prototype.InterpolantFactoryMethodLinear=void 0,n.prototype.InterpolantFactoryMethodSmooth=void 0;var r=class extends tm{constructor(e,t,n,r){super(e,t,n,r)}};r.prototype.ValueTypeName=`color`;var om=class extends tm{constructor(e,t,n,r){super(e,t,n,r)}};om.prototype.ValueTypeName=`number`;var sm=class extends dp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)nr.slerpFlat(i,0,a,c-o,a,c,s);return i}},cm=class extends tm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new sm(this.times,this.values,this.getValueSize(),e)}};cm.prototype.ValueTypeName=`quaternion`,cm.prototype.InterpolantFactoryMethodSmooth=void 0;var lm=class extends tm{constructor(e,t,n){super(e,t,n)}};lm.prototype.ValueTypeName=`string`,lm.prototype.ValueBufferType=Array,lm.prototype.DefaultInterpolation=ht,lm.prototype.InterpolantFactoryMethodLinear=void 0,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends tm{constructor(e,t,n,r){super(e,t,n,r)}};um.prototype.ValueTypeName=`vector`;var dm={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(fm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!fm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function fm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var pm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},mm=class{constructor(e){this.manager=e===void 0?pm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var hm=new WeakMap,gm=class extends mm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=dm.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=hm.get(a);e===void 0&&(e=[],hm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=sn(`img`);function s(){l(),t&&t(this);let n=hm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}hm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),dm.remove(`image:${e}`);let n=hm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}hm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),dm.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},_m=class extends mm{constructor(e){super(e)}load(e,t,n,r){let i=new _r,a=new gm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},eh=class extends ga{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new oo(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},th=new ai,nh=new K,rh=new K,ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ai,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hd,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new ei(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=new K,oh=new nr,sh=new K,ch=class extends ga{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ai,this.projectionMatrix=new ai,this.projectionMatrixInverse=new ai,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lh=new K,uh=new G,dh=new G,fh=class extends ch{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lh.x,lh.y).multiplyScalar(-e/lh.z),lh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lh.x,lh.y).multiplyScalar(-e/lh.z)}getViewSize(e,t){return this.getViewBounds(e,uh,dh),t.subVectors(dh,uh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ph=class extends ih{constructor(){super(new fh(90,1,.5,500)),this.isPointLightShadow=!0}},mh=class extends eh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hh=class extends ch{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends eh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},_h=-90,eg=1,tg=class extends ga{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fh(_h,eg,e,t);r.layers=this.layers,this.add(r);let i=new fh(_h,eg,e,t);i.layers=this.layers,this.add(i);let a=new fh(_h,eg,e,t);a.layers=this.layers,this.add(a);let o=new fh(_h,eg,e,t);o.layers=this.layers,this.add(o);let s=new fh(_h,eg,e,t);s.layers=this.layers,this.add(s);let c=new fh(_h,eg,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ng=class extends fh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},rg=RegExp(`[\\[\\]\\.:\\/]`,`g`),ig=`[^\\[\\]\\.:\\/]`,ag=`((?:WC+[\\/:])*)`.replace(`WC`,ig),og=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ig),sg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ig),cg=RegExp(`^`+ag+`([^\\[\\]:\\/]+)?`+og+sg+`$`),lg=[`material`,`materials`,`bones`,`map`],ug=[`__proto__`,`constructor`,`prototype`],dg=class{constructor(e,t,n){let r=n||fg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rg,``)}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ug.includes(r)||ug.includes(n.objectIndex)||ug.includes(i)||ug.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fg.Composite=dg,fg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},fg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},fg.prototype.GetterByBindingType=[fg.prototype._getValue_direct,fg.prototype._getValue_array,fg.prototype._getValue_arrayElement,fg.prototype._getValue_toArray],fg.prototype.SetterByBindingTypeAndVersioning=[[fg.prototype._setValue_direct,fg.prototype._setValue_direct_setNeedsUpdate,fg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_array,fg.prototype._setValue_array_setNeedsUpdate,fg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_arrayElement,fg.prototype._setValue_arrayElement_setNeedsUpdate,fg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fg.prototype._setValue_fromArray,fg.prototype._setValue_fromArray_setNeedsUpdate,fg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pg=new ai,mg=class{constructor(e,t,n=0,r=1/0){this.ray=new _l(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new gi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return pg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pg),this}intersectObject(e,t=!0,n=[]){return gg(e,this,n,t),n.sort(hg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)gg(e[r],this,n,t);return n.sort(hg),n}};function hg(e,t){return e.distance-t.distance}function gg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)gg(r[e],t,n,!0)}}function _g(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case N:case ie:return Math.max(e,16)*Math.max(t,8)/4;case re:case P:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case at:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case st:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ct:case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16;case dt:case ft:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pt:case mt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function e_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function t_(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var n_={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},r_=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new cf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pf(5,5,5),i=new ip({name:`CubemapFromEquirect`,uniforms:hf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ed(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new tg(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},i_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tg(1,10,null),this._boxMesh=new ed(new pf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=c_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=s_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function a_(e,t,n){return new r_(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:R,depthBuffer:n})}function o_(e,t,n){return new ip({name:e,uniforms:t,vertexShader:n_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function s_(e){return o_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function c_(e){return o_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var l_=256,u_=256,d_=512,f_=class{constructor(e){this._cubeMapGenerator=new i_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(er(6/i),16),l_),s=Math.min(2*a,u_),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=a_(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(er(n),u_),d_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=a_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new oo(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oo(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oo(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new oo(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},p_={basic:{uniforms:t([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:n_.meshbasic_vert,fragmentShader:n_.meshbasic_frag},lambert:{uniforms:t([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new oo(0)},envMapIntensity:{value:1}}]),vertexShader:n_.meshlambert_vert,fragmentShader:n_.meshlambert_frag},phong:{uniforms:t([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new oo(0)},specular:{value:new oo(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:n_.meshphong_vert,fragmentShader:n_.meshphong_frag},standard:{uniforms:t([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new oo(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:n_.meshphysical_vert,fragmentShader:n_.meshphysical_frag},toon:{uniforms:t([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new oo(0)}}]),vertexShader:n_.meshtoon_vert,fragmentShader:n_.meshtoon_frag},matcap:{uniforms:t([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:n_.meshmatcap_vert,fragmentShader:n_.meshmatcap_frag},points:{uniforms:t([Y.points,Y.fog]),vertexShader:n_.points_vert,fragmentShader:n_.points_frag},dashed:{uniforms:t([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:n_.linedashed_vert,fragmentShader:n_.linedashed_frag},depth:{uniforms:t([Y.common,Y.displacementmap]),vertexShader:n_.depth_vert,fragmentShader:n_.depth_frag},normal:{uniforms:t([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:n_.meshnormal_vert,fragmentShader:n_.meshnormal_frag},sprite:{uniforms:t([Y.sprite,Y.fog]),vertexShader:n_.sprite_vert,fragmentShader:n_.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:n_.background_vert,fragmentShader:n_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:n_.backgroundCube_vert,fragmentShader:n_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:n_.cube_vert,fragmentShader:n_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:n_.equirect_vert,fragmentShader:n_.equirect_frag},distance:{uniforms:t([Y.common,Y.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:n_.distance_vert,fragmentShader:n_.distance_frag},shadow:{uniforms:t([Y.lights,Y.fog,{color:{value:new oo(0)},opacity:{value:1}}]),vertexShader:n_.shadow_vert,fragmentShader:n_.shadow_frag}};p_.physical={uniforms:t([p_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new oo(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new oo(0)},specularColor:{value:new oo(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:n_.meshphysical_vert,fragmentShader:n_.meshphysical_frag};var m_={r:0,b:0,g:0},h_=new ai,g_=new q;g_.set(-1,0,0,0,1,0,0,0,1);function __(e,t,n,r,i,a){let o=new oo(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new f_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(m_,ep(e)),n.buffers.color.setClear(m_.r,m_.g,m_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ed(new pf(1,1,1),new ip({name:`BackgroundCubeMaterial`,uniforms:hf(p_.backgroundCube.uniforms),vertexShader:p_.backgroundCube.vertexShader,fragmentShader:p_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(g_),l.material.toneMapped=J.getTransfer(i.colorSpace)!==z,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ed(new mf(2,2),new ip({name:`BackgroundMaterial`,uniforms:hf(p_.background.uniforms),vertexShader:p_.background.vertexShader,fragmentShader:p_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=J.getTransfer(i.colorSpace)!==z,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function e1(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function t1(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function n1(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function r1(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ul,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var i1=256,a1=3,o1=20,s1=256,c1=16,l1=3,u1=new K,d1=new oo,f1=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new i_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=u1}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(d1));let h=new tg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(i1,er(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?i1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=a_(e,!1,!1),n=Math.log2(e)-a1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=a_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${s1}u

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
	`),this._integrationMaterial=o_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c1}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/c1);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-l1)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(s1*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o1}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function p1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new f1(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new f1(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new r_(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function m1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&U(`WebGLRenderer: `+e+` extension not supported.`),t}}}function h1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lc:cc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function g1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function e0(e,t,n){let r=new WeakMap,i=new ei;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ri(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function t0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var n0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function r0(e,t,n,r,i,a){let o=new ni(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ol;u.setAttribute(`position`,new uc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new uc([0,2,0,0,2,0],2));let d=new ap({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ed(u,d),p=new hh(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ni(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ni(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new uf(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},J.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=n0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var i0=new _r,a0=new uf(1,1),o0=new df(1),s0=new ri,c0=new e,l0=new cf,u0=[],d0=[],f0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function h0(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=u0[i];if(a===void 0&&(a=new Float32Array(i),u0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function g0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function _0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ev(e,t){let n=d0[t];n===void 0&&(n=new Int32Array(t),d0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function tv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2fv(this.addr,t),_0(n,t)}}function rv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g0(n,t))return;e.uniform3fv(this.addr,t),_0(n,t)}}function iv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4fv(this.addr,t),_0(n,t)}}function av(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;m0.set(r),e.uniformMatrix2fv(this.addr,!1,m0),_0(n,r)}}function ov(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;p0.set(r),e.uniformMatrix3fv(this.addr,!1,p0),_0(n,r)}}function sv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),_0(n,t)}else{if(g0(n,r))return;f0.set(r),e.uniformMatrix4fv(this.addr,!1,f0),_0(n,r)}}function cv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function lv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2iv(this.addr,t),_0(n,t)}}function uv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g0(n,t))return;e.uniform3iv(this.addr,t),_0(n,t)}}function dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4iv(this.addr,t),_0(n,t)}}function fv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g0(n,t))return;e.uniform2uiv(this.addr,t),_0(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g0(n,t))return;e.uniform3uiv(this.addr,t),_0(n,t)}}function hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g0(n,t))return;e.uniform4uiv(this.addr,t),_0(n,t)}}function gv(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _v(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?gv(a0):i0,n.setTexture2D(t||a,i)}function ey(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||c0,i)}function ty(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?gv(o0):l0,n.setTextureCube(t||a,i)}function ny(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||s0,i)}function ry(e,t){e.uniform1fv(this.addr,t)}function iy(e,t){let n=h0(t,this.size,2);e.uniform2fv(this.addr,n)}function ay(e,t){let n=h0(t,this.size,3);e.uniform3fv(this.addr,n)}function oy(e,t){let n=h0(t,this.size,4);e.uniform4fv(this.addr,n)}function sy(e,t){let n=h0(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cy(e,t){let n=h0(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ly(e,t){let n=h0(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uy(e,t){e.uniform1iv(this.addr,t)}function dy(e,t){e.uniform2iv(this.addr,t)}function fy(e,t){e.uniform3iv(this.addr,t)}function py(e,t){e.uniform4iv(this.addr,t)}function my(e,t){e.uniform1uiv(this.addr,t)}function hy(e,t){e.uniform2uiv(this.addr,t)}function gy(e,t){e.uniform3uiv(this.addr,t)}function _y(e,t){e.uniform4uiv(this.addr,t)}function e2(e,t,n){let r=this.cache,i=t.length,a=ev(n,i),o;g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?gv(a0):i0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function t2(e,t,n){let r=this.cache,i=t.length,a=ev(n,i);g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||c0,a[e])}function n2(e,t,n){let r=this.cache,i=t.length,a=ev(n,i),o;g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?gv(o0):l0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function r2(e,t,n){let r=this.cache,i=t.length,a=ev(n,i);g0(r,a)||(e.uniform1iv(this.addr,a),_0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||s0,a[e])}var i2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return tv;case 35664:return nv;case 35665:return rv;case 35666:return iv;case 35674:return av;case 35675:return ov;case 35676:return sv;case 5124:case 35670:return cv;case 35667:case 35671:return lv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}(t.type)}},a2=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ry;case 35664:return iy;case 35665:return ay;case 35666:return oy;case 35674:return sy;case 35675:return cy;case 35676:return ly;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return hy;case 36295:return gy;case 36296:return _y;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return r2}}(t.type)}},o2=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s2=/(\w+)(\])?(\[|\.)?/g;function c2(e,t){e.seq.push(t),e.map[t.id]=t}function l2(e,t,n){let r=e.name,i=r.length;for(s2.lastIndex=0;;){let a=s2.exec(r),o=s2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c2(n,l===void 0?new i2(s,e,t):new a2(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o2(s),c2(n,e)),n=e}}}var u2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f2=37297,p2=0,m2=new q;function h2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var g2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},_2=new K;function e4(e){return e!==``}function t4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function n4(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r4=/^[ \t]*#include +<([\w\d./]+)>/gm;function i4(e){return e.replace(r4,a4)}function a4(e,t){let n=n_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return i4(n)}var o4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s4(e){return e.replace(o4,c4)}function c4(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function l4(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var u4={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},d4={302:`ENVMAP_MODE_REFRACTION`},f4={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function p4(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return u4[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:d4[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:f4[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(e4).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(e4).join(`
`)).length>0&&(g+=`
`)):(h=[l4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(e4).join(`
`),g=[l4(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:n_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=g2[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,n_.colorspace_pars_fragment,function(e,t){let n=function(e){J._getMatrix(m2,J.workingColorSpace,e);let t=`mat3( ${m2.elements.map(e=>e.toFixed(4))} )`;switch(J.getTransfer(e)){case rn:return[t,`LinearTransferOETF`];case z:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(J.getLuminanceCoefficients(_2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${_2.x.toFixed(4)}, ${_2.y.toFixed(4)}, ${_2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(e4).join(`
`)),o=i4(o),o=t4(o,n),o=n4(o,n),s=i4(s),s=t4(s,n),s=n4(s,n),o=s4(o),s=s4(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d2(i,i.VERTEX_SHADER,v),x=d2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=h2(i,b,`vertex`),n=h2(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u2(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var m4=0,h4=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new g4(e),t.set(e,n)),n}},g4=class{constructor(e){this.id=m4++,this.code=e,this.usedTimes=0}};function _4(e,t,n,r,i,a){let o=new gi,s=new h4,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=p_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,M=!!i.map,re=!!i.matcap,N=!!x,P=N&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,et=i.sheen>0,tt=i.transmission>0,nt=fe&&!!i.anisotropyMap,rt=pe&&!!i.clearcoatMap,it=pe&&!!i.clearcoatNormalMap,at=pe&&!!i.clearcoatRoughnessMap,ot=me&&!!i.diffuseRoughnessMap,st=_e&&!!i.iridescenceMap,ct=_e&&!!i.iridescenceThicknessMap,lt=et&&!!i.sheenColorMap,ut=et&&!!i.sheenRoughnessMap,dt=!!i.specularMap,ft=!!i.specularColorMap,pt=!!i.specularIntensityMap,mt=tt&&!!i.transmissionMap,ht=tt&&!!i.thicknessMap,gt=!!i.gradientMap,_t=!!i.alphaMap,en=i.alphaTest>0,F=!!i.alphaHash,tn=!!i.extensions,nn=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(nn=e.toneMapping);let I=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,L={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:J.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:P,envMapMaxLod:P?I.length-1:null,envMapSize:P?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:nt,clearcoat:pe,clearcoatMap:rt,clearcoatNormalMap:it,clearcoatRoughnessMap:at,diffuseRoughness:me,diffuseRoughnessMap:ot,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:st,iridescenceThicknessMap:ct,sheen:et,sheenColorMap:lt,sheenRoughnessMap:ut,specularMap:dt,specularColorMap:ft,specularIntensityMap:pt,transmission:tt,transmissionMap:mt,thicknessMap:ht,gradientMap:gt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:_t,alphaTest:en,alphaHash:F,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:nt&&p(i.anisotropyMap.channel),clearcoatMapUv:rt&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:it&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(i.sheenRoughnessMap.channel),specularMapUv:dt&&p(i.specularMap.channel),specularColorMapUv:ft&&p(i.specularColorMap.channel),specularIntensityMapUv:pt&&p(i.specularIntensityMap.channel),transmissionMapUv:mt&&p(i.transmissionMap.channel),thicknessMapUv:ht&&p(i.thicknessMap.channel),alphaMapUv:_t&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(M||_t),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nn,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&J.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&J.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tn&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tn&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=p_[t];n=tp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new p4(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function e3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t3),r.length>1&&r.sort(t||n3),i.length>1&&i.sort(t||n3)}}}function i3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r3,e.set(t,[i])):n>=r.length?(i=new r3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new oo};break;case`SpotLight`:n={position:new K,direction:new K,color:new oo,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new oo,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new oo,groundColor:new oo};break;case`RectAreaLight`:n={color:new oo,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var o3=0;function s3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c3(e){let t=new a3,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new ai,o=new ai;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l3(e){let t=new c3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u3(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l3(e),t.set(n,[a])):r>=i.length?(a=new l3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f3=`uniform sampler2D shadow_pass;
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
}`,p3=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],m3=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],h3=new ai,g3=new K,_3=new K;function e6(e,t,n){let r=new hd,i=new G,a=new G,s=new ei,c=new sp,l=new cp,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new ip({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:d3,fragmentShader:f3}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new ol;v.setAttribute(`position`,new sc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ed(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){V(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ni(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new uf(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=am,f.map.depthTexture.magFilter=am}else u.isPointLight?(f.map=new r_(i.x),f.map.depthTexture=new df(i.x,m)):(f.map=new ni(i.x,i.y),f.map.depthTexture=new uf(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=am,f.map.depthTexture.magFilter=am);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g3.setFromMatrixPosition(u.matrixWorld),e.position.copy(g3),_3.copy(e.position),_3.add(p3[t]),e.up.copy(m3[t]),e.lookAt(_3),e.updateMatrixWorld(),n.makeTranslation(-g3.x,-g3.y,-g3.z),h3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(h3,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new ni(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function t6(e,t){let n=new function(){let t=!1,n=new ei,r=null,i=new ei(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new oo(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},M=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new ei().fromArray(M),P=new ei().fromArray(re);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new oo(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,N.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function n6(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new G,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):sn(`canvas`)}function C(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?rn:J.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){M(e.target)}function j(e){re(e.target)}function M(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&N(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function re(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&M(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function N(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let P=0;function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ae(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ue(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=J.getPrimaries(J.workingColorSpace),r=i.colorSpace===``?null:J.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=nt(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(le(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=rt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[ii]:e.REPEAT,[gf]:e.CLAMP_TO_EDGE,[im]:e.MIRRORED_REPEAT},se={[am]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=am,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:am),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ue(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=J.getPrimaries(J.workingColorSpace),r=i.colorSpace===``?null:J.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=nt(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);le(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=_g(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=_g(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=rt(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=rt(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),tt(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,et(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;tt(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);tt(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?ae(i.depthTexture,0):ie(i.depthTexture,0);let l=s.__webglTexture,u=et(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)tt(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)tt(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function et(e){return Math.min(l.maxSamples,e.samples)}function tt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(J.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=P;return e>=l.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ae,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&tt(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=et(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),le(l,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(tt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):M(t))}y.clear(),g.clear()}}function r6(e,t){return{convert:function(n,r=``){let i,a=J.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var i6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a6=`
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

}`,o6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ff(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ip({vertexShader:i6,fragmentShader:a6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ed(new mf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s6=class extends fn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new o6,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new G,ee=null,k=null,te=new fh;te.viewport=new ei;let ne=new fh;ne.viewport=new ei;let A=[te,ne],j=new ng,M=null,re=null;function N(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}M=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new to,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new to,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new to,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ni(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new uf(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ni(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(M!==j.near||re!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,re=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ae(j,i);for(let e=0;e<a.length;e++)ae(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new e_;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new fh,o.layers.enable(n),o.viewport=new ei,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ff,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},c6=new ai,l6=new q;l6.set(-1,0,0,0,1,0,0,0,1);function u6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(c6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(l6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ep(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function d6(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var f6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),p6=null,m6=class{constructor(e={}){let{canvas:t=function(){let e=sn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,M=[],re=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=L;let le=0,ue=0,de=null,fe=-1,pe=null,me=new ei,he=new ei,ge=null,_e=new oo(0),et=0,tt=t.width,nt=t.height,rt=1,it=null,at=null,ot=new ei(0,0,tt,nt),st=new ei(0,0,tt,nt),ct=!1,lt=new hd,ut=new _d,dt=!1,ft=!1,pt=new ai,mt=new K,ht=new ei,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function en(){return de===null?rt:1}let F=n;function tn(e,n){return t.getContext(e,n)}let nn,I,R,rn,z,B,an,cn,un,U,dn,fn,pn,mn,hn,gn,W,_n,er,tr,G,nr,rr;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ar,!1),t.addEventListener(`webglcontextrestored`,or,!1),t.addEventListener(`webglcontextcreationerror`,sr,!1),F===null){let t=`webgl2`;if((F=tn(t,e))===null)throw tn(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ir()}catch(e){throw t.removeEventListener(`webglcontextlost`,ar,!1),t.removeEventListener(`webglcontextrestored`,or,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),H(`WebGLRenderer: `+e.message),e}function ir(){nn=new m1(F),nn.init(),G=new r6(F,nn),I=new n1(F,nn,e,G),R=new t6(F,nn),I.reversedDepthBuffer&&b&&R.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),rn=new _1(F),z=new e3,B=new n6(F,nn,R,z,I,G,rn),an=new p1(P),cn=new t_(F),nr=new e1(F,cn),un=new h1(F,cn,rn,nr),U=new t0(F,un,cn,nr,rn),_n=new e0(F,I,B),hn=new r1(z),dn=new _4(P,an,nn,I,nr,hn),fn=new u6(P,z),pn=new i3,mn=new u3(nn),W=new __(P,an,R,U,S,u),gn=new e6(P,U,I),rr=new d6(F,rn,I,R),er=new t1(F,nn,rn),tr=new g1(F,nn,rn),rn.programs=dn.programs,P.capabilities=I,P.extensions=nn,P.properties=z,P.renderLists=pn,P.shadowMap=gn,P.state=R,P.info=rn}C!==1009&&(N=new r0(C,t.width,t.height,s,r,i));let q=new s6(P,F);function ar(e){e.preventDefault(),ln(`WebGLRenderer: Context Lost.`),ie=!0}function or(){ln(`WebGLRenderer: Context Restored.`),ie=!1;let e=rn.autoReset,t=gn.enabled,n=gn.autoUpdate,r=gn.needsUpdate,i=gn.type;ir(),rn.autoReset=e,gn.enabled=t,gn.autoUpdate=n,gn.needsUpdate=r,gn.type=i}function sr(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cr(e){let t=e.target;t.removeEventListener(`dispose`,cr),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){dn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&dn.releaseShaderCache(e)})(e),z.remove(e)}(t)}function lr(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),dt===!0&&hn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ii(e,t,r),e.side=0,e.needsUpdate=!0,ii(e,t,r),e.side=2):ii(e,t,r)}this.xr=q,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=nn.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=nn.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(e){e!==void 0&&e!==rt&&(rt=e,this.setSize(tt,nt,!1))},this.getSize=function(e){return e.set(tt,nt)},this.setSize=function(e,n,r=!0){q.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(tt=e,nt=n,t.width=Math.floor(e*rt),t.height=Math.floor(n*rt),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(tt*rt,nt*rt).floor()},this.setDrawingBufferSize=function(e,n,r){tt=e,nt=n,rt=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(ot)},this.setViewport=function(e,t,n,r){e.isVector4?ot.set(e.x,e.y,e.z,e.w):ot.set(e,t,n,r),R.viewport(me.copy(ot).multiplyScalar(en()).round())},this.getScissor=function(e){return e.copy(st)},this.setScissor=function(e,t,n,r){e.isVector4?st.set(e.x,e.y,e.z,e.w):st.set(e,t,n,r),R.scissor(he.copy(st).multiplyScalar(en()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(e){R.setScissorTest(ct=e)},this.setOpaqueSort=function(e){it=e},this.setTransparentSort=function(e){at=e},this.getClearColor=function(e){return e.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=W.getClearColor(),r=W.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ar,!1),t.removeEventListener(`webglcontextrestored`,or,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),N!==null&&N.dispose(),W.dispose(),pn.dispose(),mn.dispose(),B.dispose(),z.dispose(),an.dispose(),U.dispose(),un.dispose(),nr.dispose(),rr.dispose(),dn.dispose(),q.dispose(),q.removeEventListener(`sessionstart`,dr),q.removeEventListener(`sessionend`,fr),pr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=gt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=gt),B.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:J.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=an.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=z.get(r),x=j.state.lights;if(dt===!0&&(ft===!0||e!==pe)){let t=e===pe&&r.id===fe;hn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==hn.numPlanes||b.numIntersection!==hn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ri(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ii(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):ii(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(R.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,mt.setFromMatrixPosition(e.matrixWorld)),I.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,B),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,B),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,B),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,B)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,B),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,B),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,B));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&_n.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(p6===null&&(p6=new nd(f6,16,16,ee,g),p6.name=`DFG_LUT`,p6.minFilter=o,p6.magFilter=o,p6.wrapS=gf,p6.wrapT=gf,p6.generateMipmaps=!1,p6.needsUpdate=!0),p6)),E){if(O.setValue(F,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&fn.refreshFogUniforms(k,a),fn.refreshMaterialUniforms(k,r,rt,nt,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}u2.upload(F,oi(b),k,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u2.upload(F,oi(b),k,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rr.update(n,w),rr.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=un.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;nr.setup(i,r,c,n,l);let _,v=er;if(l!==null&&(_=cn.get(l),(v=tr).setIndex(_)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*en()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*en()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(nn.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?cn.get(l).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),j=mn.get(n),j.init(t),re.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ae!==null&&ae.updateLights(j.state.lightsArray),ft=this.localClippingEnabled,(dt=hn.init(this.clippingPlanes,ft))===!0&&hn.setGlobalState(this.clippingPlanes,t),ae!==null&&gn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lr(o,n,t,e),r.add(o)}else lr(i,n,t,e),r.add(i)}}),j=re.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}nn.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ur=null;function dr(){pr.stop()}function fr(){pr.start()}let pr=new e_;function mr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ut:lt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ht.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pt);let i=U.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ht.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ut:lt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=U.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ht.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ht.copy(e.boundingSphere.center)),ht.applyMatrix4(e.matrixWorld).applyMatrix4(pt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ht.z,s,t)}}else a.visible&&A.push(e,i,a,n,ht.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mr(i[e],t,n,r)}function hr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),dt===!0&&hn.setGlobalState(P.clippingPlanes,n),r&&R.viewport(me.copy(r)),i.length>0&&_r(i,t,n),a.length>0&&_r(a,t,n),o.length>0&&_r(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function gr(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=nn.has(`EXT_color_buffer_half_float`)||nn.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ni(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,I.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:J.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(_e),(et=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),_t&&W.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),dt===!0&&hn.setGlobalState(P.clippingPlanes,r),_r(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),nn.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ti(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(_e,et),p!==void 0&&(r.viewport=p),P.toneMapping=f}function _r(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ti(o,t,n,s,l,c)}}function ti(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function ri(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ii(e,t,n){t.isScene!==!0&&(t=gt);let r=z.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=dn.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=dn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=an.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return si(e,s),d}else s.uniforms=dn.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,P),d=dn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=hn.uniform),si(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ri(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function oi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function si(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ci(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=I.textureFormatReadable(e.format),t.__typeReadable=I.textureTypeReadable(e.type)),t}pr.setAnimationLoop(function(e){ur&&ur(e)}),typeof self<`u`&&pr.setContext(self),this.setAnimationLoop=function(e){ur=e,q.setAnimationLoop(e),e===null?pr.stop():pr.start()},q.addEventListener(`sessionstart`,dr),q.addEventListener(`sessionend`,fr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=q.enabled===!0&&q.isPresenting===!0,r=N!==null&&(de===null||n)&&N.begin(P,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(t),t=q.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,de),j=mn.get(e,re.length),j.init(t),j.state.textureUnits=B.getTextureUnits(),re.push(j),pt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ut.setFromArrayCamera(t):lt.setFromProjectionMatrix(pt,on,t.reversedDepth),ft=this.localClippingEnabled,dt=hn.init(this.clippingPlanes,ft),A=pn.get(e,M.length),A.init(),M.push(A),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&mr(e,t,-1/0,P.sortObjects)}mr(e,t,0,P.sortObjects),A.finish(),ae!==null&&ae.updateLights(j.state.lightsArray),P.sortObjects===!0&&A.sort(it,at),(_t=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1)&&W.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),dt===!0&&hn.beginShadows();let i=j.state.shadowsArray;if(gn.render(i,e,t),dt===!0&&hn.endShadows(),(r&&N.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gr(n,r,e,i[t]);_t&&W.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hr(A,e,n,n.viewport)}}else r.length>0&&gr(n,r,e,t),_t&&W.render(e),hr(A,e,t)}de!==null&&ue===0&&(B.updateMultisampleRenderTarget(de),B.updateRenderTargetMipmap(de)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),nr.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(j=re[re.length-1],B.setTextureUnits(j.state.textureUnits),dt===!0&&hn.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,ae!==null&&ae.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,R.viewport(me),R.scissor(he),R.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(ot).multiplyScalar(rt).round(),he.copy(st).multiplyScalar(rt).round(),ge=ct;if(n!==0&&(r=oe),R.bindFramebuffer(F.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(me),R.scissor(he),R.setScissorTest(ge),i){let r=z.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(F.READ_FRAMEBUFFER);R.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=ci(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,G.convert(c),G.convert(l),a)}finally{R.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(F.READ_FRAMEBUFFER);R.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=ci(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,G.convert(u),G.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=G.convert(t.format),_=G.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=F.TEXTURE_2D),R.activeTexture(F.TEXTURE0),R.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(F.UNPACK_ROW_LENGTH),b=R.getParameter(F.UNPACK_IMAGE_HEIGHT),x=R.getParameter(F.UNPACK_SKIP_PIXELS),S=R.getParameter(F.UNPACK_SKIP_ROWS),C=R.getParameter(F.UNPACK_SKIP_IMAGES);R.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(F.UNPACK_SKIP_PIXELS,l),R.pixelStorei(F.UNPACK_SKIP_ROWS,u),R.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);R.bindFramebuffer(F.READ_FRAMEBUFFER,null),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(F.READ_FRAMEBUFFER,se),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);R.bindFramebuffer(F.READ_FRAMEBUFFER,null),R.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(F.UNPACK_ROW_LENGTH,y),R.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(F.UNPACK_SKIP_PIXELS,x),R.pixelStorei(F.UNPACK_SKIP_ROWS,S),R.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,R.reset(),nr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=J._getDrawingBufferColorSpace(e),t.unpackColorSpace=J._getUnpackColorSpace()}},h6=[`F`,`I`,`R`,`S`,`T`],X={F:7915775,I:0xffc846,R:0xff6e1e,S:0xaa50ff,T:3991150},g6=0xffd070,_6=0xff4a1a,eb={w:1080,h:1890,board:{art:`board`,w:1080,h:2360},slotGap:204,slot:[204,300],cardH:266,step:[0,46],row:{me:1005,foe:505},bowl:{me:[128,1325],foe:[128,205]},altar:{me:[950,1312],foe:[945,193]},deckH:{me:196,foe:184},dial:[540,752],gear:[1010,752],turnGlow:{y:752,shift:62,w:760,h:420,power:1},props:[[`bowl_foe`,128,205,215],[`altar_foe`,945,205,226],[`bowl_me`,128,1325,225],[`altar_me`,950,1325,240],[`sundial`,540,752,200]],threat:{me:1372,foe:752},sealX:330,trapX:750,trapStep:38,threatH:134,sealH:92,captiveH:178,hud:{name:[540,300],face:[70,752],mask:{me:[190,1290],foe:[190,250]},maskSize:270},hand:{me:{y:1634,sizes:[414,370,335,310],gap:186,max:1056,reach:300,arc:9,tilt:4.5,rest:12},foe:{y:78,h:240,gap:96,max:470}},show:{fx:1,raise:{me:1130,foe:600},overflow:{me:1180,foe:420},forbid:{me:720,foe:900},recover:{me:1e3,foe:600},steal:{me:940,foe:640},beastX:130,trap:{me:1252,foe:692},trapHit:{me:1150,foe:470},snake:[1180,130],burst:{me:950,foe:500},ban:1015,revive:1080,fanStep:200,finale:{me:880,foe:640},finaleStep:172}},tb={w:1780,h:1e3,board:{art:`board_wide`,w:2640,h:1474},slotGap:240,slot:[180,264],cardH:238,step:[24,10],row:{me:490,foe:205},bowl:{me:[96,660],foe:[96,112]},altar:{me:[1690,658],foe:[1690,80]},deckH:{me:180,foe:140},dial:[100,348],gear:[1692,348],turnGlow:{y:348,shift:142,w:2e3,h:560,power:.5},props:[[`bowl_foe`,96,112,190],[`altar_foe`,1690,89,170],[`bowl_me`,96,660,200],[`altar_me`,1690,670,220],[`sundial`,100,348,176]],threat:{me:490,foe:240},sealX:252,trapX:1592,trapStep:30,threatH:124,sealH:84,captiveH:164,hud:{name:[96,230],face:[1692,472],mask:{me:[150,640],foe:[150,140]},maskSize:210},hand:{me:{y:818,sizes:[284,274,264,254],gap:196,max:1240,reach:150,arc:5,tilt:3,rest:10},foe:{y:-22,h:196,gap:88,max:470}},show:{fx:.8,raise:{me:540,foe:440},overflow:{me:540,foe:440},forbid:{me:500,foe:500},recover:{me:540,foe:480},steal:{me:540,foe:480},beastX:420,trap:{me:520,foe:470},trapHit:{me:560,foe:560},snake:[800,72],burst:{me:312,foe:300},ban:510,revive:510,fanStep:226,finale:{me:470,foe:470},finaleStep:230}},Z={...eb},nb=(e,t,n=0)=>[Z.w/2+(t-2)*Z.slotGap+n*Z.step[0],Z.row[e]+n*Z.step[1]*(e===`me`?1:-1)],rb={k:250,c:22},ib={rest:.35,wake:1.35},ab=.36,ob={raise:480,land:230,settle:260,dimIn:160,draw:420,between:200,turn:420,think:330,reveal:620},sb=[`board`,`board_wide`,`board_far`,`menu_wide`,`back`,`seal`,`trap`,`sundial`,`menu`,`altar_me`,`altar_foe`,`bowl_me`,`bowl_foe`,`slash`,`ring`,`phoenix`,`burst`,`jaws`,`sun`,`dragon`,`frost`,`chain`,`stag`,`panther`,`viper`,`jaw`,...h6.flatMap(e=>[`card_${e}`,`card_${e}_g`])],cb=[`board_n`,`board_wide_n`,...h6.map(e=>`card_${e}_n`)],lb=new Map,ub=e=>{let t=lb.get(e);if(!t)throw Error(`нет картинки ${e}`);return t};function db(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`),a=i.createImageData(e,t);for(let r=0;r<t;r++)for(let t=0;t<e;t++){let i=(r*e+t)*4;a.data[i]=a.data[i+1]=a.data[i+2]=255*n(t+.5,r+.5),a.data[i+3]=255}i.putImageData(a,0,0);let o=new lf(r);return o.colorSpace=L,o}var fb=0,pb=[],mb=[],Q=e=>new Promise(t=>pb.push({at:fb+e,done:t})),hb=(e,t)=>new Promise(n=>mb.push({from:fb,ms:e,run:t,done:n}));function gb(){pb.length=0,mb.length=0}var _b=class{k;c;v;t;d=0;soft;constructor(e,t=rb.k,n=rb.c){this.k=t,this.c=n,this.v=this.t=e,this.soft=n}step(e){this.d+=((this.t-this.v)*this.k-this.d*this.c)*e,this.v+=this.d*e}set(e){this.v=this.t=e,this.d=0}},e8={slash:X.S,ring:X.F,phoenix:X.R,burst:X.I,sun:0xffc060,dragon:X.F,frost:X.F,chain:X.F,stag:X.I,panther:X.S,viper:X.T,jaw:X.T},t8=new mf(1,1),n8=new mf(1,1,40,1),r8=`float hs(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
  float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y); }`,i8={blending:5,blendSrc:201,blendDst:205,transparent:!0,depthTest:!1,side:2},a8={center:0,slash:1,up:2,inward:3},o8=class e{static live=new Set;static clear(){for(let t of e.live)t.end()}static keep(t){e.live.add(t)}static forget(t){e.live.delete(t)}end(){this.mesh.removeFromParent(),this.mesh.material.dispose(),e.forget(this)}mesh;constructor(t,n,r,i,a,o,{reveal:s=`center`,heat:c=0,solid:l=0,dissolve:u=!1}={}){this.mesh=new ed(t8,new ip({uniforms:{tint:{value:new oo(e8[n])},map:{value:ub(n)},a:{value:1},open:{value:0},t:{value:0},heat:{value:c},mode:{value:a8[s]},solid:{value:l},burn:{value:+!!u},pad:{value:u?1.3:1},flap:{value:0},fold:{value:0},power:{value:1}},vertexShader:`uniform float pad; varying vec2 v; void main(){ v=(uv-.5)*pad+.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position*pad,1.); }`,fragmentShader:`uniform sampler2D map; uniform float a,open,t,heat,mode,solid,burn,flap,fold,power; uniform vec3 tint; varying vec2 v; ${r8}
        void main(){ float w=abs(v.x-.5)*2.;
          vec2 q=vec2(.5+(v.x-.5)*(1.+fold*w),v.y+flap*.2*w*w)+heat*vec2(sin(v.y*22.-t*9.),cos(v.x*18.+t*7.))*(1.-v.y*.6);
          float d=mode<.5?length(v-.5)*1.42:mode<1.5?(v.x+v.y)*.5:mode<2.5?v.y:1.-max(w,abs(v.y-.5)*2.);
          float m=1.-smoothstep(open*1.25-.22,open*1.25,d);
          float inside=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);
          vec4 px=texture2D(map,q)*inside; vec3 c=px.rgb; c=mix(c*mix(vec3(1.),tint*1.4,.45),c,smoothstep(.25,.9,a));
          float e=ns(v*13.+vec2(0.,-t*1.5))*.7+ns(v*31.)*.3, left=mix(1.,smoothstep(e-.12,e+.12,a*1.24-.12),burn);
          float edge=burn*left*(1.-left)*4.*step(a,.995);
          float body=px.a*solid*m*left*min(1.,a*2.);
          c=pow(c,vec3(1.+(1.-a)*1.6*(1.-burn)))*mix(a,left,burn)*m*mix(1.25,1.08,min(1.,solid))*power+c*tint*edge*2.5*m;
          gl_FragColor=vec4(c,body);
          #include <colorspace_fragment>
        }`,...i8})),this.mesh.position.set(r,i,240),this.mesh.scale.setScalar(a),this.mesh.renderOrder=o,t.add(this.mesh),e.keep(this)}async play(e,t,n,r){let i=this.mesh.material.uniforms,a=e+t+n,o={flap:0,fold:0,power:1};await hb(a,s=>{let c=s*a;i.t.value=c/1e3,i.open.value=1-(1-Math.min(1,c/e))**3,i.a.value=c<e+t?1:(1-(c-e-t)/n)**(i.burn.value?1:2),r?.(this.mesh,s,c,o),i.flap.value=o.flap,i.fold.value=o.fold,i.power.value=o.power}),this.end()}},s8=class{from;to;wide;mesh;len;constructor(e,t,n,r,i=74){this.from=t,this.to=n,this.wide=i,this.len=Math.hypot(n[0]-t[0],n[1]-t[1]);let a=ub(`chain`).image;this.mesh=new ed(n8,new ip({uniforms:{map:{value:ub(`chain`)},head:{value:0},a:{value:1},t:{value:0},ring:{value:0},turns:{value:this.len/(i*a.width/a.height)}},vertexShader:`uniform float ring,t,head; varying vec2 v; void main(){ v=uv; vec3 p=position; p.y+=sin(uv.x*3.1416)*sin(uv.x*19.+t*70.)*ring*.5+sin(uv.x*3.1416/max(head,.05))*(1.-head)*.9; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform sampler2D map; uniform float head,a,turns; varying vec2 v; ${r8}
        void main(){ if(v.x>head) discard; vec4 px=texture2D(map,vec2(fract((v.x-head)*turns),v.y)); vec3 c=px.rgb;
          float n=ns(vec2(v.x*turns*9.,v.y*3.)), left=smoothstep(n-.1,n+.1,a*1.2-.1);
          c+=c*smoothstep(.12,0.,head-v.x)*2.;
          gl_FragColor=vec4(c*1.25*left,px.a*left);
          #include <colorspace_fragment>
        }`,...i8})),this.mesh.position.set((t[0]+n[0])/2,(t[1]+n[1])/2,250),this.mesh.scale.set(this.len,i,1),this.mesh.rotation.z=Math.atan2(n[1]-t[1],n[0]-t[0]),this.mesh.renderOrder=r,e.add(this.mesh),o8.keep(this)}end(){this.mesh.removeFromParent(),this.mesh.material.dispose(),o8.forget(this)}points(e){return Array.from({length:e},(t,n)=>{let r=(n+.5)/e;return[this.from[0]+(this.to[0]-this.from[0])*r,this.from[1]+(this.to[1]-this.from[1])*r]})}async play(e,t,n){let r=this.mesh.material.uniforms,i=e+t+n;await hb(i,a=>{let o=a*i;r.t.value=o/1e3,r.head.value=Math.min(1,o/e)**1.6,r.ring.value=o<e?0:Math.exp(-(o-e)/130)*(40/this.wide),r.a.value=o<e+t?1:1-(o-e-t)/n}),this.end()}};async function c8(e,t,n,r,i,a,o=520){let s=new ed(t8,new ip({uniforms:{k:{value:0},tint:{value:new oo(r)}},blending:2,transparent:!0,depthTest:!1,vertexShader:`varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float k; uniform vec3 tint; varying vec2 v; ${r8}
      void main(){ float r=length(v)*2., g=atan(v.y,v.x), e=1.-pow(1.-k,3.), n=ns(vec2(g*7.,k*3.))*.09+ns(vec2(g*23.,1.))*.04;
        float d=(r+n-e*.92)/mix(.07,.035,k), l=(d>0.?exp(-d*d*6.):exp(-d*d*.35))*(1.-k)*(1.-k);
        gl_FragColor=vec4(mix(tint,vec3(1.),l*.4)*l,1.);
        #include <colorspace_fragment>
      }`}));s.position.set(t,n,238),s.scale.setScalar(i),s.renderOrder=a,e.add(s);let c={end(){s.removeFromParent(),s.material.dispose(),o8.forget(c)}};o8.keep(c),await hb(o,e=>{s.material.uniforms.k.value=e}),c.end()}var l8=260,u8=class{list=[];mesh;m=new ai;q=new nr;c=new oo;constructor(e){let t=new ol;t.setAttribute(`position`,new uc([-.5,-.32,0,.12,-.5,0,.5,.22,0,-.1,.5,0],3)),t.setIndex([0,1,2,0,2,3]),this.mesh=new dd(t,new eu({side:2,transparent:!0,depthTest:!1}),l8),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=3e3,this.mesh.setColorAt(0,this.c),e.add(this.mesh)}add(e,t,n,r,i,a,o={}){this.list.length>=l8||this.list.push({x:e,y:t,z:230+Math.random()*60,vx:r,vy:i,g:o.g??-900,life:(o.life??.9)*(.7+Math.random()*.6),age:0,size:a,long:o.long??1.6,turn:new hi(Math.random()*6,Math.random()*6,Math.random()*6),spin:4+Math.random()*9,c:new oo(n)})}burst(e,t,n,r,i,a=26,o=[150,210]){for(let s=0;s<r;s++){let r=(Math.random()-.5)*o[0],c=(Math.random()-.5)*o[1],l=Math.atan2(c,r)+(Math.random()-.5)*.7,u=i*(.35+Math.random()*.9);this.add(e+r,t+c,n[s%n.length],Math.cos(l)*u,Math.sin(l)*u+i*.3,a*(.4+Math.random()))}}clear(){this.list=[],this.mesh.count=0}step(e){this.list=this.list.filter(t=>(t.age+=e)<t.life);let t=0;for(let n of this.list){n.vy+=n.g*e,n.vx*=1-e*1.2,n.vy*=1-e*.6,n.x+=n.vx*e,n.y+=n.vy*e,n.turn.x+=n.spin*e,n.turn.y+=n.spin*.7*e;let r=n.size*Math.min(1,(1-n.age/n.life)*3);this.q.setFromEuler(n.turn),this.m.compose(new K(n.x,n.y,n.z),this.q,new K(r*n.long,r,r)),this.mesh.setMatrixAt(t,this.m);let i=Math.abs(Math.cos(n.turn.x)*Math.cos(n.turn.y));this.mesh.setColorAt(t++,this.c.copy(n.c).multiplyScalar(.35+.8*i+1.6*i**12))}this.mesh.count=t,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},d8=700,f8=class{bits=[];pos=new Float32Array(d8*3);col=new Float32Array(d8*3);size=new Float32Array(d8);geo=new ol;mat;ambientIn=0;constructor(e){this.geo.setAttribute(`position`,new sc(this.pos,3)),this.geo.setAttribute(`tint`,new sc(this.col,3)),this.geo.setAttribute(`size`,new sc(this.size,1)),this.mat=new ip({uniforms:{k:{value:1}},blending:2,transparent:!0,depthTest:!1,vertexShader:`attribute vec3 tint; attribute float size; uniform float k; varying vec3 c; void main(){ c=tint; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=size*k/-p.z; gl_Position=projectionMatrix*p; }`,fragmentShader:`varying vec3 c; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=max(0.,1.-d); gl_FragColor=vec4(c*(a*a*.9+smoothstep(.72,1.,a)),1.);
#include <colorspace_fragment>
}`});let t=new of(this.geo,this.mat);t.frustumCulled=!1,t.renderOrder=4e3,e.add(t)}resize(e,t){this.mat.uniforms.k.value=e/(2*Math.tan(t*Math.PI/360))}add(e,t){this.bits.length<d8&&this.bits.push({z:60,vx:0,vy:0,g:0,life:1,age:0,size:12,...e,c:new oo(t)})}burst(e,t,n,r,i,a=15){for(let o=0;o<r;o++){let r=Math.random()*6.283,s=i*(.25+Math.random()*.9);this.add({x:e,y:t,z:200,vx:Math.cos(r)*s,vy:Math.sin(r)*s+i*.25,g:-i*1.1,life:.5+Math.random()*.8,size:a*(.4+Math.random())},o%4?n:0xffffff)}}step(e,t){if(e===0)return;if(this.ambientIn-=e,this.ambientIn<0){if(this.ambientIn=.13,Math.random()<.6)this.add({x:(Math.random()-.5)*Z.w*1.1,y:Z.h*(.3+Math.random()*.2),vx:10-Math.random()*20,vy:25+Math.random()*45,life:2.5+Math.random()*2,size:5+Math.random()*7},0xff6a20);else{let e=Math.random()<.5?-1:1;this.add({x:e*Z.w*(.3+Math.random()*.2),y:-Z.h*(.04+Math.random()*.43),vx:12-Math.random()*24,vy:8+Math.random()*14,life:4+Math.random()*3,size:8+Math.random()*9},0xffd98a)}}let n=0;this.bits=this.bits.filter(t=>(t.age+=e)<t.life);for(let r of this.bits){r.vy+=r.g*e,r.vx*=1-e*.9,r.x+=(r.vx+Math.sin(t*1.3+r.life*9)*9)*e,r.y+=r.vy*e;let i=r.age/r.life,a=Math.min(1,i*6)*(1-i);this.pos.set([r.x,r.y,r.z],n*3),this.col.set([r.c.r*a,r.c.g*a,r.c.b*a],n*3),this.size[n++]=r.size*2}this.geo.setDrawRange(0,n);for(let e of[`position`,`tint`,`size`])this.geo.attributes[e].needsUpdate=!0}},p8=class{phase;mesh=new ed(t8,new eu({map:ub(`aura`),blending:2,transparent:!0,depthTest:!1}));power=new _b(0,90,18);color=new oo(0xffffff);constructor(e,t=0){this.phase=t,e.add(this.mesh),this.mesh.visible=!1}at(e,t,n,r,i=0){this.mesh.position.set(e,t,14),this.mesh.scale.set(n*1.02,n*1.335,1),this.mesh.rotation.z=i,this.mesh.renderOrder=r}step(e,t){this.power.step(e);let n=this.power.v;this.mesh.visible=n>.01,this.mesh.material.color.copy(this.color).multiplyScalar(Math.max(0,n)*(.78+.22*Math.sin(t*3.4+this.phase)))}},m8=[{from:.5109,to:.8832,points:[.3408,.0193,.0459,.5856,.3391,.0196,.3903,.0048,.3368,.0199,.6755,.9234,.3346,.0202,.8701,.8599,.3323,.0205,1.1831,7e-4,.3301,.0208,1.4586,.913,.3278,.021,1.6402,.9996,.3255,.0162,1.8521,.8062,.3239,.0083,2.4572,.0841,.323,.0076,3.1333,.8773,.3215,.0106,3.5625,.9646,.3207,.0132,4.0391,3e-4,.3204,.0139,4.5436,.0294,.3148,.0173,4.8749,.9906,.3033,.0235,5.0584,.9779,.2987,.024,5.2179,.9471,.2973,.0227,5.43,.1359,.2967,.023,5.7325,.0023,.2962,.0233,5.9887,.7556,.2949,.0235,6.1547,1,.2902,.0269,6.3358,.2421,.2868,.0285,6.5792,1e-4,.285,.0267,6.8293,.0601,.2811,.0233,7.0292,.9792,.275,.024,7.1948,.9959,.2715,.0286,7.3971,.0046,.2707,.029,7.6329,.0452,.2703,.0263,7.8171,.984,.2678,.0227,7.9764,.9992,.2636,.0254,8.1459,.6865,.2611,.0301,8.3803,5e-4,.2588,.0319,8.6011,1e-4,.2577,.0316,8.8183,.0025,.2591,.0289,8.9998,.9484,.2632,.0231,9.1499,.9998,.265,.0194,9.3351,.9926,.2659,.0185,9.544,.9442,.2695,.0222,9.7381,.9966,.274,.0267,9.9306,.1563,.2746,.0314,10.1643,.073,.2699,.0365,10.3498,.0349,.2652,.0406,10.5258,.0372,.2604,.0448,10.6842,.0363,.2564,.0477,10.8315,.0016,.2532,.0462,10.9774,.0503,.2512,.0419,11.1012,.8894,.2516,.038,11.1993,.9979,.2476,.0379,11.3,.9999,.2442,.0386,11.3995,.9996,.2451,.0413,11.516,.2066,.2437,.0429,11.6784,.0232,.2416,.0446,11.8343,.0108,.2395,.0459,11.9865,.0012,.2384,.0462,12.1364,.0022,.2389,.0446,12.269,.7337,.248,.0341,12.3684,.9993,.2577,.0236,12.5121,1,.25,.031,12.6554,.9923,.2388,.0412,12.8047,.0073,.2292,.0478,12.9568,.006,.2218,.0496,13.0972,.0102,.2161,.05,13.2336,.0202,.2105,.0525,13.3552,.2398,.2057,.0539,13.481,.0273,.2024,.0528,13.6094,.0577,.2027,.0488,13.7219,.6682,.214,.0361,13.8183,.998,.2226,.0272,13.9467,.9997,.2196,.0295,14.0831,.9998,.2148,.034,14.2077,.7315,.2121,.0359,14.3912,.0223,.1992,.0454,14.5598,.0101,.1826,.0553,14.6922,.0097,.1778,.0563,14.8146,.025,.1769,.0543,14.9387,.0032,.1798,.0483,15.0685,.1474,.1826,.0432,15.1817,.9756,.1806,.046,15.2685,.9985,.1739,.0558,15.3424,.9996,.1675,.0533,15.4103,.9978,.1595,.0383,15.5041,.7272,.1561,.0336,15.6894,.018,.1523,.0334,15.8941,.0548,.1459,.0355,16.09,.0146,.1423,.0381,16.2746,.0264,.1407,.0381,16.4521,.089,.1438,.0317,16.5869,.9397,.1475,.0249,16.7488,.6464,.1407,.0306,16.9516,.5739,.1367,.0334,17.1071,.7177,.1334,.031,17.2749,.5567,.1314,.0374,17.444,.2284,.1208,.0397,17.5517,.9843,.0961,.0178,17.7189,.7277,.0965,.0193,18.0533,.1622,.1178,.0438,18.2646,.2702]}],h8=[{from:.5385,to:.9952,points:[.4272,.0098,.0678,.0472,.4265,.0102,.2649,.9432,.4253,.0109,.4073,.9196,.4241,.0116,.6149,.0164,.4229,.0123,.7929,.8512,.4217,.0131,.9103,.9993,.4204,.0138,1.0222,.9273,.4192,.0145,1.1863,.0135,.418,.0152,1.346,.6428,.4167,.0159,1.4441,.9909,.4155,.0164,1.5735,.1,.4143,.017,1.7328,.0922,.4131,.0175,1.8512,.6928,.4119,.0181,1.9859,.2032,.4106,.0186,2.0826,.9768,.4094,.0191,2.1844,.2682,.408,.0187,2.3248,.007,.4061,.015,2.4669,.6108,.4044,.0104,2.6007,.8829,.4038,.0084,2.8675,.0245,.4034,.0084,3.1901,.0137,.4011,.0095,3.4303,.8427,.3974,.0114,3.5718,.9965,.3953,.0125,3.7394,.1413,.395,.0126,3.952,.0693,.3947,.012,4.1223,.84,.393,.0106,4.2578,.9998,.3904,.0095,4.4197,.7416,.3894,.0097,4.6828,.002,.39,.0102,4.9534,4e-4,.3906,.0101,5.2188,.0051,.3913,.0105,5.4388,.7699,.3921,.0143,5.56,.9999,.3923,.0195,5.645,.9999,.3918,.022,5.7148,.9983,.3911,.0225,5.7818,.9956,.3907,.0217,5.86,.4956,.3908,.0189,5.9916,.0091,.3905,.0166,6.1467,.0221,.389,.0173,6.3078,.0038,.3869,.0193,6.4538,.0034,.3855,.0206,6.5879,6e-4,.3847,.0208,6.7179,.0034,.3841,.0202,6.8419,.326,.3836,.0185,6.9334,.953,.3826,.0157,7.023,.9998,.3816,.0155,7.121,1,.3811,.0191,7.2056,.9998,.3786,.0195,7.2988,.3556,.3745,.0156,7.4543,.0281,.373,.0143,7.6414,.0036,.3743,.0159,7.8192,.001,.3753,.0169,7.9819,.0018,.3764,.0163,8.1402,.1493,.3788,.0146,8.2622,.9646,.3785,.0167,8.358,1,.3747,.0185,8.4403,1,.372,.0161,8.5342,.7135,.3703,.0148,8.7033,.0061,.367,.0174,8.8695,.003,.363,.02,9.0112,.0117,.3596,.0216,9.1398,3e-4,.3573,.0224,9.2619,.0047,.3561,.0224,9.38,.1226,.3557,.0234,9.4747,.7084,.3563,.0281,9.5347,.9957,.3565,.0333,9.5821,.9998,.3554,.0349,9.6253,.9999,.3531,.0341,9.6685,.9943,.3464,.0289,9.7271,.4261,.3364,.0198,9.8393,.0767,.3309,.0135,10.0145,.0202,.3314,.0122,10.2313,.0084,.3326,.012,10.4566,.0029,.3333,.0118,10.6831,.0387,.3338,.0113,10.9014,.3126,.3337,.0109,11.0616,.922,.3328,.0109,11.2288,.5497,.3309,.0127,11.3973,.7877,.3256,.0223,11.5026,.54,.318,.0358,11.5629,.9028,.3129,.0428,11.6007,.9738,.3107,.0437,11.6381,.7358,.3089,.0442,11.6871,.3734,.307,.0447,11.7418,.1381,.3051,.0451,11.8003,.0235,.3033,.0456,11.8588,.0927,.3014,.0461,11.91,.3709,.2995,.0466,11.9643,.0527,.2976,.047,12.0164,.4192,.2958,.0475,12.0553,.8231,.2939,.048,12.0892,.9413,.292,.0484,12.1211,.9572,.2902,.0489,12.1537,.9208,.2884,.0493,12.1883,.6624,.2871,.0497,12.2327,.3241]},{from:.6418,to:.9952,points:[.1507,.0267,.0165,.782,.1444,.0195,.0742,.8722,.1384,.0132,.1761,.5282,.1358,.0109,.3276,.3344,.1369,.0123,.4874,.1808,.1393,.0146,.6331,.1073,.142,.0164,.7579,.0896,.1445,.0165,.8794,.1181,.1479,.0156,1.0003,.2085,.153,.0149,1.1277,.1421,.1594,.0145,1.2631,.1343,.1653,.0144,1.4029,.0422,.1694,.0143,1.5397,.2405,.1715,.0141,1.652,.6055,.1728,.0133,1.764,.6685,.1744,.0128,1.8616,.9673,.1783,.0157,1.9426,.9969,.1847,.0225,2.0007,.9988,.1903,.027,2.0456,.976,.1917,.0241,2.0978,.7103,.1898,.017,2.1805,.4314,.1881,.0124,2.3239,.0832,.1881,.012,2.4966,.0308,.1893,.0134,2.6587,.0086,.1915,.0154,2.8017,6e-4,.1937,.0174,2.9268,.006,.1955,.0183,3.0392,.1269,.1967,.0181,3.1367,.4183,.1981,.017,3.2268,.6502,.1991,.0152,3.3192,.6433,.1981,.012,3.4212,.8923,.1953,.0081,3.5613,.8156,.1926,.0049,3.7803,.932,.1916,.0035,4.0645,.9829,.1922,.0036,4.3507,.985,.1964,.0075,4.5616,.99,.2053,.0159,4.6566,.9599,.2151,.025,4.7188,.6524,.2214,.0299,4.7756,.4478,.2233,.0303,4.8327,.3143,.224,.0296,4.899,.047,.2245,.0289,4.9707,.0094,.2247,.0283,5.0435,.024,.2249,.0278,5.1175,.0359,.225,.0274,5.1915,.0626,.2248,.0268,5.2681,.0235,.2244,.0259,5.3406,.3569,.2231,.0243,5.3996,.791,.2213,.0221,5.4541,.9133,.2196,.02,5.5145,.9068,.2176,.0189,5.5787,.8999,.212,.0186,5.6488,.7952,.203,.0179,5.7378,.3337,.1947,.0168,5.8411,.4511,.1908,.0159,5.925,.9045,.1904,.0158,6.0022,.9254,.1905,.0159,6.0784,.9531,.1913,.0156,6.1535,.9654,.1943,.0131,6.2378,.9704,.1996,.009,6.3528,.97,.2058,.0066,6.5161,.9886,.2105,.0076,6.6843,.9694,.2124,.0106,6.8254,.6151,.2123,.0131,6.9774,.178,.2116,.0148,7.0955,.529,.2117,.0172,7.2072,.1773,.2124,.021,7.3077,.1041,.2132,.0251,7.3947,.009,.2136,.0278,7.4713,.0551,.213,.0303,7.5335,.4387,.2109,.0351,7.5862,.2636,.208,.0409,7.6297,.5883,.2076,.041,7.6649,.6521,.2111,.0334,7.7097,.3932,.2163,.0242,7.7817,.1339,.22,.0197,7.8668,.5068,.221,.02,7.9339,.9189,.2202,.0214,8.0035,.4424,.2188,.0226,8.0938,.0296,.2169,.0233,8.1757,.3808,.214,.0229,8.2378,.8087,.2097,.0226,8.2972,.7211,.2044,.0241,8.3703,.2887,.1996,.0275,8.4393,.2728,.1959,.031,8.5047,.1342,.1935,.0329,8.56,.4579,.1921,.0336,8.6091,.3905,.1909,.0334,8.6641,.2723,.1896,.033,8.7191,.3062,.1878,.0329,8.7667,.7088,.1847,.0344,8.8061,.8428,.1806,.0372,8.8406,.9249,.1767,.04,8.8745,.6912,.1745,.0416,8.9152,.3972,.1741,.0422,8.9542,.5027,.1743,.0425,8.9934,.4322]}],g8={top:.68,seam:.9004,ratio:.4576,points:[.7409,.0407,.1234,.2917,.7423,.0407,.2489,.3516,.7443,.0407,.3776,.4266,.7464,.0407,.508,.46,.7487,.0407,.6409,.5104,.7513,.0407,.7749,.5292,.7538,.0407,.9104,.556,.7567,.0407,1.0481,.5934,.7595,.0407,1.1871,.6142,.7626,.0407,1.3312,.6933,.7662,.0407,1.4783,.7364,.7697,.0407,1.6253,.7359,.7733,.0407,1.776,.7873,.7773,.0407,1.9272,.7934,.781,.0407,2.0782,.7915,.7849,.0407,2.2285,.7817,.7885,.0407,2.375,.7277,.7919,.0407,2.5215,.7288,.7955,.0407,2.6655,.6917,.7986,.0407,2.805,.6237,.8015,.0407,2.9443,.6183,.8046,.0407,3.0821,.5955,.8073,.0407,3.2177,.5574,.8099,.0407,3.3545,.578,.8128,.0407,3.4909,.5726,.8154,.0407,3.6264,.5554,.8182,.0407,3.7601,.5244,.8205,.0407,3.8903,.4567,.8226,.0407,4.0188,.4214,.8246,.0407,4.145,.3682,.8261,.0407,4.2689,.3075,.8275,.0407,4.3922,.2904,.8289,.0407,4.515,.2752,.8302,.0407,4.6377,.2701,.8315,.0407,4.7602,.2672,.8327,.0407,4.8821,.244,.8339,.0407,5.0035,.2239,.8349,.0407,5.1237,.1745,.8356,.0407,5.2427,.1019,.8359,.0407,5.3612,.0317,.8359,.0407,5.4797,-.0343,.8356,.0407,5.5985,-.0837,.8351,.0407,5.7178,-.119,.8344,.0407,5.8372,-.1318,.8338,.0407,5.9567,-.1353,.8331,.0407,6.0763,-.1405,.8324,.0407,6.1961,-.1513,.8316,.0407,6.3168,-.1953,.8305,.0407,6.4388,-.2479,.8293,.0407,6.5624,-.3007,.8277,.0407,6.6892,-.3818,.8256,.0407,6.8184,-.4369,.8234,.0407,6.9497,-.4785,.821,.0407,7.082,-.4979,.8186,.0407,7.2134,-.4817,.8163,.0407,7.3459,-.5014,.8138,.0407,7.4781,-.4966,.8115,.0407,7.6089,-.4688,.8093,.0407,7.7404,-.4829,.8069,.0407,7.8716,-.4766,.8047,.0407,8.0015,-.4509,.8025,.0407,8.1323,-.4684,.8002,.0407,8.2629,-.4666,.798,.0407,8.3934,-.4629,.7957,.0407,8.5235,-.4544,.7937,.0407,8.6519,-.4199,.7917,.0407,8.7803,-.4176,.7896,.0407,8.9076,-.3947,.7879,.0407,9.0333,-.3558,.7862,.0407,9.1589,-.3543,.7845,.0407,9.2841,-.3436,.7829,.0407,9.4091,-.3384,.7812,.0407,9.5341,-.3375,.7797,.0407,9.6587,-.3257,.7781,.0407,9.7842,-.3528,.7763,.0407,9.9108,-.3777,.7744,.0407,10.0384,-.3997,.7724,.0407,10.1691,-.4683,.7699,.0407,10.3025,-.5185,.7674,.0407,10.4371,-.54,.7647,.0407,10.575,-.5973,.7617,.0407,10.7141,-.6148,.7588,.0407,10.8535,-.6219,.7557,.0407,10.9931,-.6242,.7528,.0407,11.1312,-.6,.7499,.0407,11.2713,-.6325,.7467,.0407,11.4118,-.6388,.7437,.0407,11.551,-.6178,.7407,.0407,11.6924,-.6521,.7374,.0407,11.8341,-.6566,.7344,.0407,11.9759,-.6581,.7311,.0407,12.117,-.6487,.7282,.0407,12.2544,-.588,.7254,.0407,12.3893,-.5456,.7229,.0407,12.5191,-.4497,.7211,.0407,12.6455,-.3731]},_8={top:.55,seam:.9213,ratio:1.791,points:[.675,.0678,.2779,-.0039,.675,.0678,.5559,-.0317,.6738,.0678,.8358,-.118,.6705,.0678,1.1208,-.2282,.6652,.0678,1.4102,-.2911,.6595,.0678,1.7005,-.3021,.6538,.0678,1.9898,-.2885,.6487,.0678,2.2726,-.1895,.6467,.0678,2.5505,.0209,.6494,.0678,2.8349,.2164,.6549,.0678,3.1246,.2946,.6606,.0678,3.4145,.2971,.6661,.0678,3.7053,.3086,.6722,.0678,4.0012,.3654,.6798,.0678,4.3058,.4489,.6891,.0678,4.6174,.5075,.699,.0678,4.9299,.514,.7085,.0678,5.2423,.5139,.7184,.0678,5.5548,.5141,.7279,.0678,5.8638,.4865,.7367,.0678,6.1689,.4533,.745,.0678,6.4713,.4284,.7529,.0678,6.7733,.4255,.761,.0678,7.0759,.4313,.7691,.0678,7.3771,.4177,.7768,.0678,7.6752,.3889,.7838,.0678,7.9703,.3568,.7902,.0678,8.2645,.3472,.7969,.0678,8.5591,.3524,.8035,.0678,8.8529,.3436,.8098,.0678,9.1433,.3023,.8149,.0678,9.4294,.246,.8191,.0678,9.7135,.2122,.8229,.0678,9.997,.2019,.8267,.0678,10.2804,.2005,.8305,.0678,10.563,.1842,.8337,.0678,10.8439,.1472,.836,.0678,11.1234,.1066,.8377,.0678,11.4023,.0843,.8392,.0678,11.6811,.0806,.8407,.0678,11.9598,.0781,.8421,.0678,12.2384,.0712,.8434,.0678,12.5168,.0581,.8443,.0678,12.7949,.0453,.8451,.0678,13.0731,.0407,.8459,.0678,13.3512,.0394,.8466,.0678,13.6292,.0345,.8472,.0678,13.9072,.0152,.8472,.0678,14.1851,-.0152,.8466,.0678,14.4631,-.0345,.8459,.0678,14.7413,-.0394,.8451,.0678,15.0194,-.0416,.8443,.0678,15.2978,-.0579,.8429,.0678,15.5771,-.1027,.8404,.0678,15.8581,-.1501,.8373,.0678,16.1402,-.1745,.8338,.0678,16.4226,-.1814,.8304,.0678,16.7051,-.182,.827,.0678,16.9877,-.1857,.8234,.0678,17.2706,-.1895,.8198,.0678,17.5537,-.1956,.816,.0678,17.8372,-.2013,.8123,.0678,18.1207,-.202,.8084,.0678,18.405,-.2158,.8041,.0678,18.6923,-.262,.7986,.0678,18.9855,-.3371,.7914,.0678,19.2839,-.3909,.7838,.0678,19.5835,-.4027,.7762,.0678,19.8825,-.3969,.7689,.0678,20.1827,-.4089,.7608,.0678,20.4873,-.4484,.7519,.0678,20.796,-.4843,.7425,.0678,21.1069,-.5013,.733,.0678,21.417,-.4948,.7239,.0678,21.7268,-.4932,.7144,.0678,22.0366,-.4926,.7053,.0678,22.3441,-.4742,.6966,.0678,22.6499,-.4589,.688,.0678,22.9541,-.4457,.6798,.0678,23.2583,-.445,.6712,.0678,23.5626,-.446,.6629,.0678,23.8639,-.4193,.6554,.0678,24.1613,-.3813,.6486,.0678,24.4559,-.3517,.6421,.0678,24.75,-.3465,.6355,.0678,25.0439,-.3437,.6292,.0678,25.3305,-.2525,.626,.0678,25.6085,-.0243,.6283,.0678,25.8931,.221,.6343,.0678,26.1863,.3366,.641,.0678,26.4809,.3525,.6476,.0678,26.7744,.3396,.6538,.0678,27.062,.2663,.6576,.0678,27.3425,.1377,.659,.0678,27.6206,.037,.659,.0678,27.8985,.0045]},ex=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
vec3 flow(float s,float a,float fall,float time){
  float v=1.6;
  float bend=vn(vec2(s*1.1-time*.9,a*1.5))*.5;
  float n1=vn(vec2(a*mix(3.,5.,fall)+bend,s*mix(1.7,1.1,fall)-time*v*1.5));
  float n2=vn(vec2(a*mix(5.,9.,fall)-bend+7.,s*mix(3.1,1.7,fall)-time*v*2.3));
  float n3=vn(vec2(a*11.+3.,s*4.-time*v*3.6));
  float strand=smoothstep(.52,.86,n1*.55+n2*.45)+.55*smoothstep(.72,.95,n2)*n3;
  float froth=smoothstep(.38,.75,vn(vec2(a*4.+time*.5,s*5.-time*1.6))*.6+vn(vec2(a*7.-time*.7,s*8.-time*2.4))*.4);
  return vec3(strand,froth,n1*1.3+n2*.7-1.);
}`,tx=e=>e-Z.w/2,nx=e=>Z.h/2-e,rx=class{mesh;w;h;scale=new _b(1,320,13);turn=new _b(0,120,11);show=new _b(1);constructor(e,t,n){this.mesh=e,this.w=t,this.h=n}move(e,t,n){this.w*=n/this.h,this.h=n,this.mesh.position.set(tx(e),nx(t),2)}step(e){this.scale.step(e),this.turn.step(e),this.show.step(e);let t=this.scale.v*(1.4-.4*this.show.v);this.mesh.scale.set(this.w*t,this.h*t,1),this.mesh.rotation.z=this.turn.v,this.mesh.material.opacity=Math.max(0,Math.min(1,this.show.v)),this.mesh.visible=this.show.v>.01}},ix=class{scene=new co;camera=new fh(30,1,100,9e3);props={};dim=new _b(1,90,19);shake=new _b(0,900,16);light=new mh(0xffffff,0,820,1);power=new _b(0,120,22);ambient=new gh(0xffffff,Math.PI);time={value:0};menu=new _b(1,60,16);veil=new ed(new mf(9e3,4e3),new eu({color:723464,transparent:!0,depthTest:!1}));gates=[this.gate(`menu`,m8,.56),this.gate(`menu_wide`,h8,.64)];wide=!1;boards;board;far;gate(e,t,n){let r=ub(e).image;return new ed(new mf(1,1),new ip({uniforms:{...Object.fromEntries(t.map((e,t)=>[`path${t}`,{value:e.points}])),map:{value:ub(e)},t:this.time,a:{value:1}},transparent:!0,depthTest:!1,vertexShader:`varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform sampler2D map; uniform float t,a; varying vec2 v; ${ex}
      ${t.map((e,t)=>`uniform vec4 path${t}[96]; vec4 bed${t}(float k){ float f=clamp(k,0.,1.)*95.; int i=int(min(floor(f),94.)); return mix(path${t}[i],path${t}[i+1],f-float(i)); }`).join(`
`)}
      void main(){ vec3 b=texture2D(map,v).rgb; float warm=smoothstep(.2,.5,b.r-b.b);
        vec2 p=v*vec2(50.,90.);
        ${t.map((e,t)=>`{ float k=(1.-v.y-${e.from.toFixed(4)})/${(e.to-e.from).toFixed(4)};
        if(k>0.&&k<1.){
          vec4 r=bed${t}(k), up=bed${t}(k-.022); float across=(v.x-r.x)/r.y;
          float water=smoothstep(.012,.06,b.g-b.r)*smoothstep(1.16,.94,abs(across))*smoothstep(0.,.02,k)*smoothstep(1.,.97,k);
          vec3 f=flow(r.z,across,r.w,t); float base=clamp((up.w-r.w)*2.2,0.,1.);
          b*=1.+water*f.z*.34;
          b+=water*(vec3(.36,.74,.70)*f.x*mix(.34,.62,r.w)+vec3(.62,.86,.84)*f.y*base*.75);
        } }`).join(`
`)}
        float sun=smoothstep(.42,0.,length((v-vec2(.5,${n.toFixed(3)}))*vec2(${Math.max(1,r.width/r.height).toFixed(3)},${Math.max(1,r.height/r.width).toFixed(3)})));
        b*=1.+warm*.16*sin(t*1.3+p.x*.2)+sun*(.1+.1*sin(t*.9));
        gl_FragColor=vec4(b,a);
        #include <colorspace_fragment>
      }`}))}venoms=[];turnGlow=new ed(new mf(1,1),new eu({map:ub(`pool`),blending:2,transparent:!0,depthTest:!1}));turnSide=new _b(0,40,11);fuse=null;ring=new ed(new mf(1,1),new ip({uniforms:{k:{value:1},a:{value:0},t:this.time,c:{value:new oo}},transparent:!0,depthTest:!1,blending:2,vertexShader:`varying vec2 v; void main(){ v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`uniform float k,a,t; uniform vec3 c; varying vec2 v; void main(){ float r=length(v), g=fract(atan(v.x,v.y)/6.28318+1.);
      float line=smoothstep(.07,.0,abs(r-.8)), halo=smoothstep(.2,0.,abs(r-.8))*.35, on=smoothstep(k+.006,k-.006,g), tip=smoothstep(.05,0.,abs(g-k))*smoothstep(.24,0.,abs(r-.8))*step(.004,k);
      gl_FragColor=vec4((c*(line+halo)*on+(c*.6+.5)*tip*(.8+.2*sin(t*17.)))*a,1.);
      #include <colorspace_fragment>
    }`}));constructor(){this.boards={board:this.boardMaterial(`board`,g8),board_wide:this.boardMaterial(`board_wide`,_8)};let e=this.far=new ed(new mf(1,1),new eu({map:ub(`board_far`),color:5592405,depthTest:!1}));e.renderOrder=-10;let t=this.board=new ed(new mf(1,1),this.boards.board);t.renderOrder=-5;for(let e of this.gates)e.renderOrder=3500;this.veil.renderOrder=3499,this.scene.add(this.veil,...this.gates),this.light.position.set(0,0,160),this.scene.add(e,t,this.ambient,this.light);for(let[e,t,n,r]of Z.props)this.addProp(e,e,t,n,r);this.turnGlow.renderOrder=0,this.ring.renderOrder=2,this.scene.add(this.turnGlow,this.ring)}addProp(e,t,n,r,i,a=1){let o=ub(t),s=o.image,c=new ed(new mf(1,1),new op({map:o,transparent:!0,depthTest:!1}));c.position.set(tx(n),nx(r),2),c.renderOrder=a,this.scene.add(c);let l=this.props[e]=new rx(c,i*s.width/s.height,i);if(t!==`trap`)return l;let u=new ed(new mf(1.25,1.25),new eu({map:ub(`jaws`),blending:2,transparent:!0,depthTest:!1}));return u.renderOrder=a+1,c.add(u),this.venoms.push([l,u.material]),l}boardMaterial(e,{points:t,top:n,seam:r,ratio:i}){let a=r.toFixed(4),o=(2*r).toFixed(4),s=new op({map:ub(e),normalMap:ub(`${e}_n`),depthTest:!1});return s.onBeforeCompile=e=>{e.uniforms.uTime=this.time,e.uniforms.uRiver={value:t},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime; uniform vec4 uRiver[96];`+ex).replace(`#include <map_fragment>`,`
        vec4 base = texture2D(map, vMapUv);
        float water = smoothstep(.04, .14, base.b - base.r), lava = smoothstep(.22, .5, base.r - base.b);
        vec2 p = vMapUv * vec2(60., 130.);
        float yy = 1. - vMapUv.y; yy = yy > ${a} ? ${o} - yy : yy; // ниже шва двор отражён
        if (water > .01 && yy > ${n.toFixed(3)}) {
          float f = vMapUv.x * 95.; int i = int(min(floor(f), 94.));
          vec4 r = mix(uRiver[i], uRiver[i + 1], f - float(i));
          float across = (yy - r.x) / r.y / sqrt(1. + r.w * r.w);
          // нарисованные блики сносит по течению: два снимка сменяют друг друга, скачка не видно
          vec2 dir = vec2(1., -r.w * ${i.toFixed(4)} * (1. - vMapUv.y > ${a} ? -1. : 1.)) / sqrt(1. + r.w * r.w) * .05;
          float a = fract(uTime * .32), b = fract(uTime * .32 + .5);
          vec4 A = texture2D(map, vMapUv - dir * (a - .5)), B = texture2D(map, vMapUv - dir * (b - .5));
          A = mix(base, A, smoothstep(.04, .12, A.b - A.r)); B = mix(base, B, smoothstep(.04, .12, B.b - B.r));
          base = mix(base, mix(A, B, abs(a - .5) * 2.), water);
          vec3 w = flow(r.z * .8, across, 0., uTime * .55);
          base.rgb *= 1. + water * w.z * .26; base.rgb += water * vec3(.30, .62, .66) * w.x * .26;
        }
        base.rgb *= 1. + lava * .4 * sin(uTime * 1.4 + p.x * .25 + p.y * .2);
        diffuseColor *= base;`)},s}resize(e){let t=e>1.1!==this.wide;t&&(e=>Object.assign(Z,e?tb:eb))(this.wide=!this.wide);let n=Z.board,r=Z.turnGlow;if(this.board.material=this.boards[n.art],this.board.scale.set(n.w,n.h,1),this.far.scale.set(Math.max(n.h*2.4,n.w*1.5),Math.max(n.h*1.25,n.w),1),this.turnGlow.scale.set(r.w,r.h,1),t)for(let[e,t,n,r]of Z.props)this.props[e].move(t,n,r);let{w:i,h:a}=Z,o=Math.max(a,i/e);this.camera.aspect=e,this.camera.position.z=o/2/Math.tan(this.camera.fov*Math.PI/360),this.camera.updateProjectionMatrix();for(let t of this.gates){let n=t.material.uniforms.map.value.image,r=n.width/n.height,i=Math.max(o,o*e/r)*1.03;t.scale.set(i*r,i,1)}return t}flash(e,t,n,r){this.light.position.set(e,t,170),this.light.color.set(n),this.power.v=r*.95,this.power.t=r*.5}calm(){this.dim.t=1,this.power.t=0}dark(){this.dim.t=ab}step(e,t){this.time.value=t,this.menu.step(e);for(let[e,t]of this.gates.entries())t.material.uniforms.a.value=Math.min(1,this.menu.v),t.visible=this.menu.v>.01&&this.wide===(e===1);this.veil.material.opacity=Math.max(0,Math.min(1,this.menu.v)),this.veil.visible=this.menu.v>.01,this.dim.step(e),this.power.step(e),this.shake.step(e);for(let t of Object.values(this.props))t.step(e);for(let[e,n]of this.venoms)n.color.setScalar(Math.max(0,Math.min(1,e.show.v))*(.75+.25*Math.sin(t*2.6)));this.turnSide.step(e);let n=this.turnSide.v,r=this.turnGlow.material;this.turnGlow.position.set(0,nx(Z.turnGlow.y)-n*Z.turnGlow.shift,1),r.color.set(n>0?2076319:0xc2491a).multiplyScalar(Math.min(1,Math.abs(n))*(.62+.1*Math.sin(t*2))*Z.turnGlow.power);let i=this.fuse,a=this.ring.material.uniforms,o=this.props.sundial,s=i&&i.k<1/6;a.a.value+=((i?this.dim.v*(s?.75+.25*Math.sin(t*9):1):0)-a.a.value)*Math.min(1,e*8),this.ring.visible=a.a.value>.01,i&&(a.k.value=i.k,a.c.value.set(s?0xff4a1a:i.mine?3991260:0xff8a3a)),this.ring.position.copy(o.mesh.position),this.ring.scale.setScalar(o.h*1.42),this.ambient.intensity=Math.PI*this.dim.v,this.light.intensity=Math.max(0,this.power.v)*(1+.08*Math.sin(t*31)),this.camera.position.x=this.shake.v,this.camera.position.y=this.shake.v*.6}},ax=400/572,ox=new mf(ax,1),sx=new mf(ax*1.72,1.45);function cx(e){let t=ax/2,n=new ol,r=e?[-.34965034965034963,-.32,t,.32,t,.5,-.34965034965034963,.5]:[-.34965034965034963,-.5,t,-.5,t,.32,-.34965034965034963,-.32],i=[],a=[],o=[];for(let e=0;e<8;e+=2)i.push(r[e],r[e+1],0),a.push(r[e]/ax+.5,r[e+1]+.5),o.push(0,0,1);return n.setAttribute(`position`,new uc(i,3)),n.setAttribute(`uv`,new uc(a,2)),n.setAttribute(`normal`,new uc(o,3)),n.setIndex([0,1,2,0,2,3]),n}var lx=[cx(!0),cx(!1)],ux=class{letter;group=new _a;x;y;z=new _b(0,200,24);size;roll=new _b(0);flip=new _b(1,90,15);calm=!1;glow=new _b(ib.rest,110,18);focus=new _b(0,110,20);fade=new _b(1,120,22);order=10;cut=0;castsShadow=!0;front;back=new op({map:ub(`back`),transparent:!0,depthTest:!1});edge=new op({map:ub(`back`),color:1840914,transparent:!0,depthTest:!1});shadow=new eu({map:ub(`shadow`),transparent:!0,depthTest:!1});faces;backMesh;edgeMesh;shadowMesh;constructor(e,t,n,r,i=!0){this.letter=e,this.x=new _b(t,170,21),this.y=new _b(n,170,21),this.size=new _b(r,190,20),this.flip.set(i?1:-1),this.front=new op({map:ub(`card_${e}`),normalMap:ub(`card_${e}_n`),emissiveMap:ub(`card_${e}_g`),emissive:0xffffff,transparent:!0,depthTest:!1}),this.faces=[ox,...lx].map(e=>new ed(e,this.front)),this.backMesh=new ed(ox,this.back),this.backMesh.rotation.y=Math.PI,this.edge.side=2,this.edgeMesh=new ed(ox,this.edge),this.shadowMesh=new ed(sx,this.shadow),this.group.add(this.edgeMesh,...this.faces,this.backMesh)}addTo(e){e.add(this.shadowMesh,this.group)}remove(){this.shadowMesh.removeFromParent(),this.group.removeFromParent();for(let e of[this.front,this.back,this.edge,this.shadow])e.dispose()}step(e,t){for(let t of[this.x,this.y,this.z,this.size,this.roll,this.flip,this.glow,this.focus,this.fade])t.step(e);let n=+!this.calm;for(let e of[this.x,this.y,this.z,this.size,this.roll])e.c=this.calm?2.1*Math.sqrt(e.k):e.soft;let r=this.size.v,i=Math.max(0,this.z.v),a=Math.max(0,Math.min(1,this.fade.v)),o=Math.max(-.7,Math.min(.7,this.x.d*32e-5))*n,s=Math.max(-.7,Math.min(.7,-this.y.d*3e-4))*n,c=(1-Math.max(-1.15,Math.min(1.15,this.flip.v)))*Math.PI/2;this.group.position.set(this.x.v,this.y.v,i),this.group.scale.setScalar(r),this.group.rotation.set(s,o+c,this.roll.v);let l=Math.cos(o+c)>0;this.edgeMesh.position.z=l?-.022:.022;let u=this.cut===0;this.faces[0].visible=l&&u,this.faces[1].visible=this.faces[2].visible=l&&!u,this.backMesh.visible=!l,this.edgeMesh.visible=u&&i>14,this.faces[1].position.set(-this.cut*.2,this.cut*.3,0),this.faces[1].rotation.z=this.cut*.22,this.faces[2].position.set(this.cut*.2,-this.cut*.3,0),this.faces[2].rotation.z=-this.cut*.3;let d=1+(1/t-1)*Math.max(0,this.focus.v);this.front.color.setScalar(d),this.back.color.setScalar(d),this.front.emissiveIntensity=Math.max(0,this.glow.v)*(.55+.45*Math.min(1,t+this.focus.v)),this.front.opacity=this.back.opacity=this.edge.opacity=a,this.shadowMesh.position.set(this.x.v+i*.1,this.y.v-7-i*.32,1),this.shadowMesh.rotation.z=this.roll.v,this.shadowMesh.scale.set(r*Math.max(.05,Math.abs(Math.cos(c)))*(1+i*9e-4),r*(1+i*9e-4),1),this.shadow.opacity=a*Math.max(.25,.6-i*.0014)*(u?1:.3),this.shadowMesh.visible=this.castsShadow;let f=this.order*4;this.shadowMesh.renderOrder=f,this.edgeMesh.renderOrder=f+1;for(let e of this.faces)e.renderOrder=f+2;this.backMesh.renderOrder=f+2}},dx=`reborn.settings`,fx=`reborn.game`,px={level:`normal`,sound:.9,music:.8,...(()=>{try{return JSON.parse(localStorage.getItem(dx)??`{}`)}catch{return{}}})()},mx=()=>localStorage.setItem(dx,JSON.stringify(px)),hx={get:()=>localStorage.getItem(fx),set:e=>localStorage.setItem(fx,e),clear:()=>localStorage.removeItem(fx)},gx=[`hover`,`pick`,`draw`,`whoosh`,`land`,`turn`,`choose`,`ice`,`icebreak`,`gold`,`phoenix`,`blade`,`embers`,`water`,`jaws`,`fizzle`,`ready`,`win`,`lose`,`ambience`,`note_F`,`note_I`,`note_R`,`note_S`,`note_T`],_x={sfx:.9,ambience:.22,music:.62},e5=new Set([`hover`,`pick`,`draw`,`whoosh`,`land`]),t5={ice:.45,gold:.5,phoenix:.35,blade:.5,jaws:.45,win:.1,lose:.1},n5={menu:[`main`,`main`],game:[`court`,`sands`],edge:[`edge`,`edge`],silence:[]},r5=6,i5={menu:[2,1.5],game:[3,1.5],edge:[.25,3],silence:[0,.8]},a5=new Map,o5=null,s5,c5,l5,u5,d5=localStorage.getItem(`reborn.muted`)===`1`;async function f5(){if(o5){o5.state!==`running`&&o5.resume();return}(o5=new AudioContext).resume(),s5=o5.createGain(),s5.gain.value=+!d5;let e=o5.createDynamicsCompressor();e.threshold.value=-12,e.ratio.value=3,s5.connect(e).connect(o5.destination),c5=o5.createGain(),l5=o5.createGain(),u5=o5.createGain(),l5.connect(s5),u5.connect(c5).connect(s5),i7();for(let e of[`menu`,`game`,`edge`])m5[e]=n5[e].map(e7);let t=h5;h5=`silence`,n7(t),await Promise.all(gx.map(async e=>a5.set(e,await p5(e))));let n=o5.createBufferSource(),r=o5.createGain(),i=a5.get(`ambience`);n.buffer=i,n.loop=!0,n.loopStart=.3,n.loopEnd=i.duration-.3,r.gain.setValueAtTime(0,o5.currentTime),r.gain.linearRampToValueAtTime(_x.ambience,o5.currentTime+4),n.connect(r).connect(l5),n.start(0,.3)}var p5=async e=>o5.decodeAudioData(await(await fetch(`sound/${e}.m4a`)).arrayBuffer()),m5={menu:[],game:[],edge:[],silence:[]},h5=`menu`,g5=null,_5=0;function e7(e){let t=new Audio(`sound/${e}.m4a`),n=o5.createGain();return t.preload=e===`edge`?`auto`:`metadata`,n.gain.value=0,o5.createMediaElementSource(t).connect(n).connect(u5),t.play().catch(()=>0),t.pause(),{el:t,gain:n}}var t7=(e,t,n)=>{let r=o5.currentTime;e.cancelScheduledValues(r),e.setValueAtTime(e.value,r),e.linearRampToValueAtTime(t,r+Math.max(.02,n))};function n7(e,t=0){if(e!==h5&&(h5=e,clearTimeout(_5),o5)){g5=null;for(let t of Object.values(m5).flat())t.el.paused||(t7(t.gain.gain,0,i5[e][1]),setTimeout(()=>{g5!==t&&t.el.pause()},i5[e][1]*1e3+50));e!==`silence`&&(_5=window.setTimeout(()=>{let t=m5[e],n=Math.max(0,t.findIndex(e=>e.el.currentTime>0&&!e.el.ended));e!==`game`&&(t[n].el.currentTime=0),r7(e,n,i5[e][0])},t*1e3))}}function r7(e,t,n){let r=m5[e][t];g5=r,r.el.play().catch(()=>0),t7(r.gain.gain,_x.music,n);let i=()=>{if(g5!==r)return;let n=r.el.duration-r5-r.el.currentTime;if(!(n<=.01)){_5=window.setTimeout(i,Number.isFinite(n)?Math.min(2e3,n*1e3):300);return}let a=(t+1)%m5[e].length;r.el.onended=()=>{r.el.currentTime=0,r.el.onended=null},m5[e][a].el.currentTime=0,r7(e,a,.05)};i()}function $(e,t=0,n=1){let r=a5.get(e);if(!o5||!r)return;let i=o5.createBufferSource(),a=o5.createGain(),o=o5.createStereoPanner();i.buffer=r,i.playbackRate.value=e5.has(e)?.96+Math.random()*.08:1,a.gain.value=n*_x.sfx,o.pan.value=Math.max(-.7,Math.min(.7,t/700)),i.connect(a).connect(o).connect(l5),i.start();let s=t5[e],c=e===`win`||e===`lose`;if(s){let e=o5.currentTime;c5.gain.cancelScheduledValues(e),c5.gain.setTargetAtTime(s,e,.06),c5.gain.setTargetAtTime(1,e+(c?7:1.1),c?1.5:.6)}}function i7(){o5&&(l5.gain.setTargetAtTime(px.sound**2,o5.currentTime,.03),u5.gain.setTargetAtTime(px.music**2,o5.currentTime,.03))}var a7=300,o7=a7*4-4,s7=1600,c7=1203,l7=[330,480,380,230,520],u7=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},d7=e=>1-(1-Math.max(0,Math.min(1,e)))**3,f7=[0x9fdcff,0xe8f8ff,5218272],p7=[8221542,4998461,0xb06cff],m7=[5858399,3028531,5566602],h7=[0xffd560,0xffb020,0xfff0b0],g7=(e,t,n=0)=>{let[r,i]=nb(e,h6.indexOf(t),n);return[tx(r),nx(i)]},_7=Math.PI/180,e9=[`me`,`foe`],t9=e=>e===`me`?`foe`:`me`,n9=class{stage;sparks;now=``;half={me:this.empty(),foe:this.empty()};all=new Set;hover=null;held=null;gone=!1;actor=null;byI=!1;myTurn=!1;targets=[];answer=null;mode=`wait`;place=null;auras;calls;frost;frosted=`F`;shards;captive={me:null,foe:null};constructor(e,t){this.stage=e,this.sparks=t,this.shards=new u8(e.scene),this.auras=Array.from({length:9},(t,n)=>new p8(e.scene,n*.5)),this.calls={me:new p8(e.scene),foe:new p8(e.scene,2)},this.frost=new p8(e.scene,1),this.frost.color.set(X.F);for(let t of e9){e.addProp(`seal_${t}`,`seal`,Z.sealX,Z.threat[t]+40,Z.sealH,14).show.set(0);for(let n=0;n<4;n++)e.addProp(`trap_${t}_${n}`,`trap`,Z.trapX+n*Z.trapStep,Z.threat[t],Z.threatH,1+n*2).show.set(0)}}empty(){return{hand:[],space:[],deck:[],left:50,traps:0}}make(e,t,n,r,i){let a=new ux(e,tx(t),nx(n),r,i);return this.all.add(a),a.addTo(this.stage.scene),a}drop(e){e.remove(),this.all.delete(e)}fromDeck(e,t){let n=this.half[e],[r,i]=Z.altar[e];return n.left--,n.deck.forEach((e,t)=>{e.fade.t=+(n.left>t*12)}),this.make(t,r,i,Z.deckH[e],!1)}layout(){for(let e of e9){let{hand:t,space:n}=this.half[e],r={};for(let t of n){let n=r[t.letter]??0;r[t.letter]=n+1,t===this.actor&&t.focus.t||([t.x.t,t.y.t]=g7(e,t.letter,n),t.size.t=Z.cardH,t.roll.t=0,t.z.t=0,t.order=20+n)}let i=t.length,{y:a}=Z.hand[e],o=Z.w/2,s=e===`me`?Z.hand.me.sizes[Math.max(0,Math.min(3,i-5))]:Z.hand.foe.h;if(e===`me`){let e=Z.hand.me.gap,n=Math.min(e,(Z.hand.me.max-s*.7)/Math.max(1,i-1)),{arc:r,tilt:c}=Z.hand.me,l=this.myTurn?0:Z.hand.me.rest;t.forEach((t,u)=>{let d=u-(i-1)/2,f=t===this.hover||t===this.held;t.calm=this.mode===`play`||this.mode===`pick`,t.x.t=tx(o+d*n),t.y.t=nx(a+l+d*d*r*(n/e)**2-(f?84:0)),t.size.t=s,t.roll.t=f?0:-d*c*_7*n/e,t.z.t=f?60:12,t.order=f?90:60+u,t.glow.t=f?1.1:this.myTurn?ib.rest:.15})}else{let e=Z.hand.foe.gap,n=Math.min(e,Z.hand.foe.max/Math.max(1,i-1));t.forEach((t,r)=>{let c=r-(i-1)/2;t.x.t=tx(o+c*n),t.y.t=nx(a-c*c*6*(n/e)**2),t.size.t=s,t.roll.t=Math.PI-c*5*_7*n/e,t.z.t=12,t.order=40+r})}this.callFifth(e)}}callFifth(e){let{space:t}=this.half[e],n=e=>t.filter(t=>t.letter===e).length,r=h6.filter(e=>n(e)),i=r.length===4?h6.find(e=>!n(e)):h6.find(e=>n(e)===4),a=this.calls[e];!i||r.length===5?a.power.t=0:(a.power.t===0&&$(`ready`,g7(e,i)[0],e===`me`?1:.7),a.color.set(e===`me`?g6:_6),a.power.t=.75,a.at(...g7(e,i,Math.max(0,n(i)-1)),Z.cardH*1.02,n(i)?79:3))}check(e){n7(e9.some(t=>h6.filter(n=>e[t].space.includes(n)).length===4||h6.some(n=>e[t].space.filter(e=>e===n).length===4))?`edge`:`game`);for(let t of e9){let n=this.half[t],r=[n.space.map(e=>e.letter).join(``),t===`me`?n.hand.map(e=>e.letter).join(``):n.hand.length,n.left,n.traps].join(`|`),i=[e[t].space.join(``),t===`me`?e[t].hand.join(``):e[t].hand.length,e[t].deck.length,t===`me`?e.trapsOnMe:e.trapsOnFoe].join(`|`);r!==i&&console.error(`стол разошёлся с правилами (${t}): ${r} ≠ ${i}`)}}hit(e,t){let n=null,r=1/0;for(let i of this.targets){let a=Math.abs(e-i.x)/i.w,o=Math.abs(t-i.y)/i.h;a<.5&&o<.5&&a+o<r&&(r=a+o,n=i)}return n}inHand(e,t){if(t<nx(Z.hand.me.y-Z.hand.me.reach)){for(let n of[...this.half.me.hand].reverse())if(Math.abs(e-n.x.t)<n.size.t*.35&&t<n.y.t+n.size.t*.55)return n}return null}point(e,t){let n=this.mode===`play`||this.mode===`pick`&&!this.targets.length?this.inHand(e,t):null;n!==this.hover&&(this.hover=n,this.layout(),n&&$(`hover`,e,.6))}tap(e,t){if(!this.answer)return;let n=this.targets.length?null:this.inHand(e,t),r=n?this.half.me.hand.indexOf(n):this.hit(e,t)?.index??-1;r>=0&&this.reply(r)}reply(e){let t=this.answer;this.answer=null,this.mode=`wait`,this.hover=null,this.targets=[],this.place=null;for(let e of this.auras)e.power.t=0;t(e)}ask(e){return this.gone?Promise.resolve(-1):(this.mode=e,new Promise(e=>{this.answer=e}))}withdraw(){this.gone=!0,this.answer&&(this.reply(-1),this.layout())}hold(e){this.held=this.half.me.hand[e]??null,this.layout()}release(){this.held=null;let e=this.picked;this.picked=null,e&&this.sink(e,`me`,!0),this.stage.calm(),this.layout()}askCard(){this.gone=!1;let e=this.ask(`play`);return this.layout(),e}async askChoice({kind:e,options:t}){this.gone=!1,this.now=`CHOICE_${e}`,this.stage.dark();let n=(e,t,n,r,i,a,o=0)=>{let s=this.auras[e];s.color.set(i),s.at(t,n,r,a,o),s.power.t=i===X.S?2.4:1};if(e===`TRAP_DISCARD`){for(let e of this.half.me.hand)e.focus.t=.9;this.layout(),this.put(()=>this.half.me.hand.forEach((e,t)=>n(t,e.x.t,e.y.t,e.size.t,X.T,e.order*4-1,e.roll.t)));let e=await this.ask(`pick`);for(let e of this.half.me.hand)e.focus.t=0;return e<0?this.stage.calm():$(`choose`),e}if(e===`RECOVER_LETTER`||e===`FORBID_LETTER`){let r=e===`FORBID_LETTER`,[i,a]=Z.bowl.me,o=Z.show.fx,s=r?X.F:X.R;r?($(`whoosh`),this.stage.flash(0,0,X.F,1500)):(this.stage.props.bowl_me.scale.v=1.2,$(`water`,tx(i)),this.stage.flash(tx(i),nx(a),X.R,1500));let c=t.map((e,n)=>{let o=r?this.make(e.letter,...nb(`foe`,n),200,!0):this.make(e.letter,i,a,80,!0),s=n-(t.length-1)/2;return o.focus.t=1,o.order=a7+n,o.glow.t=1,o.z.t=160,o.roll.t=-s*4*_7,o}),l=()=>c.forEach((e,n)=>{let i=n-(t.length-1)/2;e.x.t=i*Z.show.fanStep,e.y.t=nx((r?Z.show.ban:Z.show.revive)+i*i*12),e.size.t=Math.min(330,Z.show.fanStep*1.45)});l(),await Q(420),this.put(()=>{l(),c.forEach((e,t)=>{n(t,e.x.t,e.y.t,e.size.t*1.07,s,o7,e.roll.t),this.targets.push({index:t,x:e.x.t,y:e.y.t,w:Z.show.fanStep*1.05,h:e.size.t*1.14})})});let u=await this.ask(`pick`);u<0?this.stage.calm():$(`choose`,c[u].x.v),this.picked=c[u]??null;for(let e of c)e!==this.picked&&(r?(e.fade.t=0,e.y.t=nx(Z.row.foe),e.size.t=200*o,Q(450).then(()=>this.drop(e))):this.sink(e,`me`,!0));return u}let r=this.half.foe.space;this.put(()=>h6.forEach((e,i)=>{let a=t.filter(t=>t.letter===e);if(!a.length)return;let o=Math.max(0,r.filter(t=>t.letter===e).length-1),[s,c]=g7(`foe`,e,o),[l,u]=Z.step;n(i,s,c,Z.cardH*1.02,X.S,79),this.targets.push({index:t.lastIndexOf(a[a.length-1]),x:s-o*l/2,y:c-o*u/2,w:Z.slot[0]+o*l,h:Z.slot[1]+o*u});for(let t of r)t.letter===e&&(t.focus.t=.8)}));let i=await this.ask(`pick`);for(let e of r)e.focus.t=0;return i<0?this.stage.calm():$(`choose`),i}picked=null;async think(e){let t=this.half.foe.hand;if(!t.length)return;let n=async(e,t)=>{let n=e.y.t;e.y.t=n-46,e.z.t=60,$(`hover`,e.x.t,.35),await Q(t),e.y.t=n,e.z.t=12};for(let e=0;e<1+Math.floor(Math.random()*2);e++)await n(t[Math.floor(Math.random()*t.length)],ob.think),await Q(90);e>=0&&await n(t[e],ob.think*.8)}async deal(e){for(let e of[...this.all])e.x.t=tx(Z.altar.me[0]),e.y.t=nx(e.y.v>0?Z.altar.foe[1]:Z.altar.me[1]),e.flip.t=-1,e.size.t=160,e.focus.t=0;this.all.size&&($(`whoosh`),await Q(620));for(let e of[...this.all])this.drop(e);this.half={me:this.empty(),foe:this.empty()},this.actor=null,this.myTurn=!1,this.frost.power.t=0,this.captive={me:null,foe:null},this.stage.calm();for(let e of e9){this.calls[e].power.t=0,this.stage.props[`seal_${e}`].show.t=0;for(let t=0;t<4;t++)this.stage.props[`trap_${e}_${t}`].show.t=0;let[t,n]=Z.altar[e];for(let r=0;r<4;r++){let i=this.make(`I`,t-r*2,n+16-r*4,Z.deckH[e],!1);i.order=3+r,i.castsShadow=!1,this.half[e].deck.push(i)}}let t=e.find(e=>e.kind===`START`).side,n=this.stage.props.sundial;$(`turn`),n.turn.v-=Math.PI*4,await Q(700),this.stage.turnSide.t=t===`me`?1:-1,await Q(250);for(let t of e.filter(e=>e.kind===`DEAL`)){let e=this.fromDeck(t.side,t.letter);this.half[t.side].hand.push(e),t.side===`me`&&(e.flip.t=1),$(`draw`,e.x.v,.7),this.layout(),await Q(110)}await Q(300)}clear(){for(let e of[...this.all])this.drop(e);o8.clear(),this.shards.clear(),this.answer=null,this.mode=`wait`,this.hover=this.actor=this.picked=this.held=null,this.gone=!1,this.targets=[],this.place=null,this.byI=!1,this.now=``,this.captive={me:null,foe:null},this.half={me:this.empty(),foe:this.empty()},this.myTurn=!1,this.stage.calm(),this.stage.turnSide.t=0;for(let e of[...this.auras,this.frost,...Object.values(this.calls)])e.power.set(0);for(let e of e9){this.stage.props[`seal_${e}`].show.set(0);for(let t=0;t<4;t++)this.stage.props[`trap_${e}_${t}`].show.set(0)}}async restore(e){this.clear(),this.myTurn=e.turn===`me`,this.stage.turnSide.t=this.myTurn?1:-1;for(let t of e9){let n=this.half[t],[r,i]=Z.altar[t];n.left=e[t].deck.length,n.traps=t===`me`?e.trapsOnMe:e.trapsOnFoe;for(let e=0;e<4;e++){let a=this.make(`I`,r-e*2,i+16-e*4,Z.deckH[t],!1);a.order=3+e,a.castsShadow=!1,a.fade.t=+(n.left>e*12),n.deck.push(a)}let a=(e,n)=>{let a=this.make(e,r,i,Z.deckH[t],!1);return n&&(a.flip.t=1),a};n.space=e[t].space.map(e=>a(e,!0)),n.hand=e[t].hand.map(e=>a(e,t===`me`));for(let e=0;e<Math.min(4,n.traps);e++)this.stage.props[`trap_${t}_${e}`].show.t=1;let o=t===`me`?e.forbidOnMe:e.forbidOnFoe;o&&(this.captive[t]=this.make(t===`foe`?o:`F`,r,i,100,t===`foe`),this.restCaptive(t),this.stage.props[`seal_${t}`].show.t=1,t===`foe`&&(this.frosted=o,this.frost.at(...g7(`foe`,o),Z.cardH*1.04,3),this.frost.power.t=.6))}this.layout(),$(`whoosh`),await Q(900)}async show(e){for(let t of e){let e=this.on[t.kind];e&&(this.now=`${t.kind}_${t.side}`,await e(t))}this.layout()}on={TURN:async({side:e})=>{this.myTurn=e===`me`,this.layout();let t=this.stage.props.sundial;t.turn.v-=Math.PI*2,t.scale.v=1.12,this.stage.turnSide.t=e===`me`?1:-1,$(`turn`,0,.8),await Q(ob.turn)},DRAW:async({side:e,letter:t})=>{if(this.byI)return this.byI=!1,this.burst(e,t);let n=this.fromDeck(e,t);this.half[e].hand.push(n),e===`me`&&(n.flip.t=1),$(`draw`,n.x.v),this.layout(),await Q(ob.draw)},OVERFLOW:async({side:e,letter:t,n})=>{let r=this.take(e,n,t);r.order=a7,r.flip.t=1,r.roll.t=0,r.x.t=0,r.y.t=nx(Z.show.overflow[e]),r.z.t=200,r.size.t=320,await Q(520),await this.sink(r,e),this.layout()},PLAY:async({side:e,letter:t,n})=>{let r=await this.raise(e,t,n),i=this.half[e],a=i.space.filter(e=>e.letter===t);i.space.push(r),r.focus.t=0,this.layout(),r.order=a7,r.z.t=60,r.z.k=420,$(`whoosh`,r.x.t,.6),await Q(ob.land),r.z.t=0,r.z.d=-900,this.stage.shake.d+=260,this.sparks.burst(r.x.t,r.y.t-100,X[t],26,420),$(`land`,r.x.t),$(`note_${t}`,r.x.t,e===`me`?.9:.6),this.stage.flash(r.x.t,r.y.t,X[t],900),this.stage.power.t=0;for(let e of a)e.y.d-=260,e.glow.v=1.4;await Q(ob.settle),r.z.k=200,this.actor=r,this.byI=t===`I`,this.layout()},BLOCKED:async({side:e,letter:t,n})=>{let r=await this.raise(e,t,n),i=r.x.t,a=r.y.t,o=this.stage.props[`seal_${e}`];this.stage.dark(),r.focus.t=1,await Q(ob.dimIn),o.show.t=0,this.dropCaptive(e),e===`foe`&&(this.frost.power.t=0),this.sparks.burst(o.mesh.position.x,o.mesh.position.y,X.F,20,260),this.shards.burst(o.mesh.position.x,o.mesh.position.y,f7,16,420,20,[80,80]);let{x:s,y:c}=o.mesh.position,l=new o8(this.stage.scene,`ring`,i,a,900,o7,{dissolve:!0}).play(180,900,420,(e,t)=>{e.rotation.z=-d7(t)*1.8,e.scale.setScalar((1e3-90*Math.min(1,t*5))*Z.show.fx)});for(let e=0;e<14;e++){let t=1.6+Math.random()*1.6;this.shards.add(s,c,f7[e%3],(i-s)*t+(Math.random()-.5)*260,(a-c)*t+(Math.random()-.5)*260,14+Math.random()*16,{g:0,life:.5})}let u=this.freeze(r,i,a,[[-1700,a+940],[1700,a+940],[-1700,a-940],[1700,a-940]]);await Q(240),r.glow.t=0,r.x.d=0;for(let e=0;e<3;e++)r.roll.d+=e%2?-7:7,await Q(110);await Promise.all([l,u]),r.focus.t=0,await this.sink(r,e),this.stage.calm(),this.layout()},FORBID:async({side:e,letter:t})=>{let n=t9(e),r=tx(Z.sealX),i=nx(Z.threat[n]),a=this.stage.props[`seal_${n}`],o=e===`me`,s=Z.show.fx,c=nx(Z.show.forbid[e]),l=o?nb(`foe`,h6.indexOf(t)):Z.altar.foe;this.focusActor(),this.dropCaptive(n);let u=this.captive[n]=this.picked??this.make(o?t:`F`,l[0],l[1],Z.cardH,o);this.picked=null,u.focus.set(1),u.order=a7,u.x.t=0,u.y.t=c,u.z.t=230,u.size.t=430*s,u.glow.t=ib.wake,$(`whoosh`,u.x.v,.7),await Q(o?620:460);let d=new o8(this.stage.scene,`dragon`,0,c,800,o7,{solid:.9,dissolve:!0}).play(300,860,560,(e,t,n,r)=>{let i=d7(n/460),a=u7((n-110)/170);e.position.set(0,c+(310*i-240)*s,238),e.scale.setScalar((680+300*i)*s),r.flap=-.75*(1-a)+.5*a*Math.exp(-Math.max(0,n-280)/260)+.1*Math.sin(n/130),r.fold=.35*(1-d7(n/300)),r.power=1+.9*Math.exp(-Math.abs(n-260)/110)}),f=this.freeze(u,0,c,[[-1700,c+1430],[1700,c+1430],[-1700,c-1250],[1700,c-1250]]);await Q(240),u.glow.t=.5,await Promise.all([d,f]),this.restCaptive(n),$(`whoosh`,r,.5),await Q(430),a.show.t=1,a.scale.v=1.6,$(`land`,r,.6),this.shards.burst(r,i,f7,12,260,16,[90,90]),this.sparks.burst(r,i,X.F,20,280),e===`me`&&(this.frosted=t,this.frost.at(...g7(`foe`,t),Z.cardH*1.04,3),this.frost.power.t=.6),await Q(320),this.releaseActor()},UNFORBID:async({side:e})=>{e===`foe`&&(this.frost.power.t=0);let t=this.stage.props[`seal_${e}`],{x:n,y:r}=t.mesh.position;for(let e=0;e<3;e++)t.turn.d+=e%2?-5:5,await Q(90);t.show.t=0,this.dropCaptive(e),$(`icebreak`,n),this.stage.flash(n,r,X.F,1800),this.sparks.burst(n,r,X.F,60,560),this.sparks.burst(n,r,0xffffff,20,380),this.shards.burst(n,r,f7,46,620,26,[110,110]),c8(this.stage.scene,n,r,X.F,620,s7),await Q(480),this.stage.power.t=0},RECOVER:async({side:e,letter:t})=>{let[n,r]=Z.bowl[e],i=nx(Z.show.recover[e]),a=Z.show.fx;this.focusActor(),this.stage.props[`bowl_${e}`].scale.v=1.2,this.stage.flash(tx(n),nx(r),X.R,2400),this.sparks.burst(tx(n),nx(r),X.R,40,460),$(`phoenix`,tx(n)*.5),await Q(this.picked?120:220);let o=this.picked??this.make(t,n,r,90,!0);this.picked||(o.roll.set(1.4),o.focus.set(1)),this.picked=null,o.order=a7,o.roll.t=0,o.x.t=0,o.y.t=i,o.z.t=240,o.size.t=400*a,o.glow.t=ib.wake,o.focus.t=1;let s=new o8(this.stage.scene,`phoenix`,0,i,300,o7,{heat:.006}).play(300,820,520,(e,t)=>{let o=1-(1-Math.min(1,t*2.6))**3;e.position.x=tx(n)+(0-tx(n))*o,e.position.y=nx(r)+(i+90*a-nx(r))*o+t*60*a;let s=(260+700*o)*a;e.scale.set(s*(1+.07*Math.sin(t*26)),s,1)}),c=hb(1300,()=>{Math.random()<.7&&this.sparks.add({x:o.x.v+(Math.random()-.5)*420,y:o.y.v-180+Math.random()*260,z:250,vy:90+Math.random()*160,life:1,size:8+Math.random()*12},X.R)});await Q(200),this.stage.flash(0,i,X.R,3200),await Promise.all([s,c]),this.toHand(o,e),await Q(380)},STEAL:async({side:e,n:t})=>{let n=this.half[e].space.splice(t,1)[0],r=n.x.t*.7,i=nx(Z.show.steal[e]),a=Z.show.fx,o=this.stage.scene,s=Math.min(r+310*a,Z.show.beastX),c=i+225*a,l=e=>{let t=(e-780)/240,n=u7((e-480)/260)*(t<0?1:Math.max(0,1-t*3));if(t>=1){let t=1.15*d7((e-1020)/520);return[r-t*760,i-t*640,0]}let a=Math.max(0,t)**1.7,o=26*Math.min(1,e/480);return[s+(r-s)*a-o*(1-a)+46*n,c+(i-c)*a-o*(1-a)+34*n,n]};this.focusActor(),n.focus.t=1,n.order=a7,n.x.t=r,n.y.t=i,n.z.t=230,n.size.t=430*a,n.glow.t=ib.wake,this.layout(),$(`whoosh`,r,.7),await Q(420);let u=(e,t)=>new o8(o,`panther`,s,c,900,s7+(e?1:3),{solid:e?0:.95,dissolve:!0,heat:.004}).play(320,760+e,420,(n,r,i,o)=>{let[s,c,u]=l(Math.max(0,i-e)),d=u7((i-e-780)/240);n.position.set(s,c,262),n.scale.setScalar((800+50*d7(i/700)-40*u+160*d)*a),n.rotation.z=-.06*u+.14*d,o.power=e?t*d:1+.35*Math.exp(-(((i-560)/120)**2))+.35*Math.exp(-Math.abs(i-1020)/60),o.flap=.03*Math.sin(i/150)+.12*d});u(80,.22);let d=u(0,1),f=hb(1280,e=>{let t=e*1280,[n,r]=l(t);(t>780||Math.random()<.4)&&this.sparks.add({x:n+(Math.random()-.3)*420,y:r+(Math.random()-.3)*320,z:250,vx:60+Math.random()*120,vy:60+Math.random()*120,life:.9,size:12+Math.random()*16},X.S)});this.stage.flash(s,c,X.S,1600),await Q(780),$(`whoosh`,s),await Q(130),$(`blade`,r),await Q(70),new o8(o,`slash`,r,i,1080,1602,{reveal:`slash`}).play(110,170,460,(e,t,n,r)=>{r.power=.75,e.rotation.z=Math.PI,e.scale.setScalar((1120+200*t)*a)}),await Q(40),this.stage.flash(r,i,X.S,4200),this.stage.shake.d+=760,n.cut=.001,c8(o,r,i,X.S,1100,o7),this.sparks.burst(r,i,X.S,70,760,18);for(let e=0;e<44;e++){let t=Math.random()-.5,n=e%2?1:-1,a=260+Math.random()*620;this.shards.add(r+t*290,i+t*270,p7[e%3],-.68*n*a+260*Math.random(),.73*n*a+200,12+Math.random()*24)}await hb(460,e=>{n.cut=.8*d7(e)}),await Promise.all([d,f]),n.focus.t=0,await this.sink(n,e),this.releaseActor(),this.layout()},TRAP:async({side:e})=>{let t=this.half[e],n=Math.min(3,t.traps++),r=tx(Z.trapX+n*Z.trapStep),i=nx(Z.threat[e]),a=this.stage.props[`trap_${e}_${n}`],o=Z.show.fx,s=Z.trapX>Z.w*.8?0:r*.45,c=nx(Z.show.trap[e]);this.focusActor(),await Q(ob.dimIn);let l=this.viper(s,c+90*o,860*o,620);await Q(240),$(`jaws`,s);let u=e=>u7((e-640)/260),d=this.bite(s,c,620*o,210*o,640,300,e=>[s+(r-s)*u(e),c+(i-c)*u(e),1-(1-.26/o)*u(e)]);await Q(280),this.stage.flash(s,c,X.T,2600),this.stage.shake.d+=420,c8(this.stage.scene,s,c,X.T,900,o7),this.sparks.burst(s,c,X.T,44,560),this.shards.burst(s,c,m7,22,520,18,[380,40]),await Q(600),a.show.t=1,a.scale.v=1.7,$(`land`,r,.5),this.sparks.burst(r,i,X.T,20,280),await Promise.all([d,l]),this.releaseActor()},TRAPHIT:async({side:e,letter:t,n})=>{this.stage.dark(),this.springTrap(e);let r=this.take(e,n,t),i=nx(Z.show.trapHit[e]),a=Z.show.fx;r.order=a7,r.focus.t=1,r.flip.t=1,r.roll.t=0,r.x.t=0,r.y.t=i,r.z.t=230,r.size.t=Z.show.snake[0]*.33,r.glow.t=.9,$(`whoosh`),await Q(440);let o=this.viper(0,i+Z.show.snake[1],Z.show.snake[0],640);await Q(240),$(`jaws`,0);let s=this.bite(0,i,Z.show.snake[0]*.644,330*a,760,420);await Q(280),this.stage.flash(0,i,X.T,3e3),this.stage.shake.d+=760,c8(this.stage.scene,0,i,X.T,1200,o7),this.sparks.burst(0,i,X.T,60,620),this.shards.burst(0,i,[...m7,8221542],40,660,24,[300,60]),r.roll.d+=5,r.glow.t=0,await Promise.all([s,o]),r.focus.t=0,await this.sink(r,e),this.stage.calm(),this.layout()},TRAPMISS:async({side:e})=>{this.springTrap(e),$(`fizzle`),await Q(420)},SKIP:async()=>{$(`fizzle`),this.stage.props.sundial.turn.d+=7,await Q(420)},FIZZLE:async()=>{let e=this.actor;if(e){$(`fizzle`,e.x.v),e.glow.v=1.2,e.glow.t=0;for(let t=0;t<3;t++)e.roll.d+=t%2?-3:3,await Q(110);await Q(160)}},ENDTURN:async()=>{this.byI=!1,this.releaseActor(),this.actor=null,await Q(ob.between)},END:async({side:e,letter:t})=>this.finale(e,String(t))};async freeze(e,t,n,r){let i=this.stage.scene,a=e.size.t;$(`ice`,t),new o8(i,`frost`,t,n,a,c7,{reveal:`inward`,solid:.8,dissolve:!0}).play(540,780,520,(t,n,r)=>{let i=e.size.v*(1.2-.06*d7(r/500));t.position.set(e.x.v,e.y.v,e.z.v+6),t.scale.set(i*.86,i,1),t.rotation.z=e.roll.v});let o=r.map(([e,r],o)=>{let s=t-e,c=n-r,l=Math.hypot(s,c),u=a*.46,d=(o%2?1:-1)*a*.09;return new s8(i,[e,r],[t+s/l*u-c/l*d,n+c/l*u+s/l*d],s7+o,a*.17)}),s=o.map(e=>e.play(240,720,380));await Q(240),this.stage.flash(t,n,X.F,4e3),this.stage.shake.d+=560,c8(i,t,n,X.F,1150,o7),this.sparks.burst(t,n,X.F,60,620),this.shards.burst(t,n,f7,34,640,22,[a*.7,a]),await Q(720);for(let e of o)for(let[t,n]of e.points(22))Math.abs(t)<Z.w*.56&&this.shards.add(t,n,f7[Math.random()*3|0],(Math.random()-.5)*380,120+Math.random()*240,14+Math.random()*18);await Promise.all(s)}viper(e,t,n,r){return new o8(this.stage.scene,`viper`,e,t,n,o7,{reveal:`up`,solid:.9,dissolve:!0,heat:.003}).play(340,r,520,(r,i,a,o)=>{let s=d7(a/380),c=Math.exp(-(((a-530)/90)**2));r.position.set(e+Math.sin(a/210)*14,t-200*(1-s)-50*c,238),r.scale.setScalar(n*(.72+.28*s+.13*c)),r.rotation.z=.05*Math.sin(a/260),o.fold=.7*(1-s),o.power=1+.8*c})}bite(e,t,n,r,i,a,o=()=>[e,t,1]){let s=ub(`jaw`).image,c=s.height/s.width;return Promise.all([1,-1].map(s=>new o8(this.stage.scene,`jaw`,e,t,n,s7+ +(s>0),{solid:1,dissolve:!0}).play(110,i,a,(e,t,i,a)=>{let l=i/280,u=l<1?l<.6?.8+.3*d7(l/.6):1.1*(1-((l-.6)/.4)**2.4):.13*Math.exp(-(i-280)/70)*Math.abs(Math.sin((i-280)/34)),[d,f,p]=o(i);e.position.set(d+(s>0?0:n*.03*p),f+s*(n*c*.25+r*u)*p,256),e.scale.set(n*p,s*n*c*p,1),e.rotation.z=s*.05*u,a.power=1+.6*Math.exp(-Math.abs(i-280)/60)})))}take(e,t,n){let r=this.half[e].hand.splice(t,1)[0];if(r.calm=!1,r===this.held&&(this.held=null),e===`me`)return r;let i=new ux(n,r.x.v,r.y.v,r.size.v,!1);return i.roll.set(r.roll.v-Math.PI*2),i.z.set(r.z.v),i.addTo(this.stage.scene),this.all.add(i),this.drop(r),i}async raise(e,t,n){let r=this.take(e,n,t);return this.layout(),$(`pick`,r.x.v),r.order=a7,r.x.t=0,r.y.t=nx(Z.show.raise[e]),r.z.t=260,r.size.t=500*Z.show.fx,r.roll.t=0,r.glow.t=ib.wake,r.flip.t=1,await Q(e===`me`?ob.raise:ob.raise+ob.reveal),r}restCaptive(e){let t=this.captive[e];t.focus.t=0,t.x.t=tx(Z.sealX),t.y.t=nx(Z.threat[e]),t.z.t=0,t.size.t=Z.captiveH,t.roll.t=0,t.order=3}dropCaptive(e){let t=this.captive[e];t&&(this.captive[e]=null,t.fade.t=0,Q(500).then(()=>this.drop(t)))}focusActor(){this.stage.dark(),this.actor&&(this.actor.focus.t=1,this.actor.glow.t=ib.wake)}releaseActor(){this.actor&&(this.actor.focus.t=0,this.actor.glow.t=ib.rest),this.stage.calm()}toHand(e,t){e.focus.t=0,e.glow.t=ib.rest,t===`foe`&&(e.flip.t=-1),this.half[t].hand.push(e),this.releaseActor(),$(`draw`,e.x.v,.7),this.layout()}springTrap(e){let t=this.half[e];t.traps--,t.traps<4&&(this.stage.props[`trap_${e}_${t.traps}`].show.t=0)}async burst(e,t){let[n,r]=Z.altar[e],i=tx(n),a=nx(r),o=nx(Z.show.burst[e]),s=Z.show.fx,c=(e===`me`?330:295)*s;this.focusActor(),this.stage.props[`altar_${e}`].scale.v=1.18,await Q(ob.dimIn),$(`gold`,i);let l=this.fromDeck(e,t);l.focus.set(1),l.order=a7,new o8(this.stage.scene,`burst`,i,a,700,1195).play(240,380,480,(e,t)=>{let[n,r]=(e=>[i-i*d7(e),a+(o-a)*d7(e)])(t*2.4);e.rotation.z=t*.5,e.position.set(n,r,236),e.scale.setScalar((700+420*t)*s)});let u=new o8(this.stage.scene,`stag`,0,o-c,960,o7,{reveal:`up`,solid:.75,dissolve:!0}).play(620,640,560,(e,t,n,r)=>{let i=d7(n/560),a=u7((n-380)/200)*Math.exp(-Math.max(0,n-580)/260);e.position.set(0,o-c-260*(1-i)+46*a,238),e.scale.setScalar((840+130*i)*s),e.rotation.z=.05*Math.sin(n/330)-.05*(1-i),l.y.t=o+60*a,r.flap=-.16*a+.03*Math.sin(n/200),r.power=1+.7*Math.exp(-Math.abs(n-500)/130)}),d=hb(1500,()=>{Math.random()<.55&&this.shards.add((Math.random()-.5)*900,o+200+Math.random()*380,h7[Math.random()*3|0],(Math.random()-.5)*160,40,13+Math.random()*13,{g:-170,life:1.5,long:1.9})});l.x.t=0,l.y.t=o,l.z.t=260,l.size.t=(e===`me`?470:400)*s,l.flip.t=e===`me`?1:-1,l.glow.t=ib.wake,this.stage.flash(i,a,X.I,2400),this.sparks.burst(i,a,X.I,50,620),await Q(500),this.stage.flash(0,o,X.I,3e3),this.stage.shake.d+=200,c8(this.stage.scene,0,o,X.I,1200,1195,700),this.shards.burst(0,o,h7,34,560,17,[420,420]),await Promise.all([u,d]),this.toHand(l,e),await Q(380)}async sink(e,t,n=!1){let[r,i]=Z.bowl[t],a=tx(r),o=nx(i),s=t===`me`?5234896:X.R;e.x.t=a,e.y.t=o,e.size.t=70,e.z.t=0,e.roll.t=2.4,e.glow.t=.2,e.focus.t=0,await Q(430),e.fade.t=0,n||($(t===`me`?`water`:`embers`,a),this.stage.props[`bowl_${t}`].scale.v=1.22,this.stage.flash(a,o,s,1600),this.sparks.burst(a,o,s,40,420)),await Q(300),this.drop(e)}async finale(e,t){let n=e===`me`,{space:r}=this.half[e],i=n?g6:_6,a=nx(Z.show.finale[e]),o=Z.show.finaleStep;this.calls.me.power.t=this.calls.foe.power.t=0,this.stage.dark(),n7(`silence`),await Q(300);let s=h6.find(e=>r.filter(t=>t.letter===e).length>=5),c=t===`DECK_OUT`?[]:t===`FIRST_SET`?h6.map(e=>r.filter(t=>t.letter===e).at(-1)):r.filter(e=>e.letter===s).slice(0,5);if(t===`DECK_OUT`){let t=this.stage.props[`altar_${t9(e)}`];for(let e=0;e<4;e++)t.turn.d+=e%2?-4:4,await Q(120)}for(let[e,t]of c.entries()){let n=e-2;t.focus.t=1,t.glow.t=ib.wake,t.order=a7+(2-Math.abs(n)),t.x.t=n*o,t.y.t=a+20-n*n*24,t.z.t=220,t.size.t=340,t.roll.t=-n*6*_7,this.stage.flash(t.x.t,t.y.t,X[t.letter],2200),this.sparks.burst(t.x.t,t.y.t,X[t.letter],26,420),$(`land`,t.x.t,.5),$(`note_${h6[e]}`,t.x.t),await Q(l7[e])}$(n?`win`:`lose`),n7(`menu`,9),this.stage.shake.d+=420,this.stage.flash(0,a,i,n?4200:2600),this.sparks.burst(0,a,i,n?160:90,n?900:520,20),n?await new o8(this.stage.scene,`sun`,0,a,1300,o7).play(420,2300,900,(e,t)=>{e.rotation.z=t*.7,e.scale.setScalar(1180+160*t)}):await hb(2600,()=>{Math.random()<.8&&this.sparks.add({x:(Math.random()-.5)*Z.w,y:a+380-Math.random()*700,z:250,vy:-60-Math.random()*120,life:1.6,size:8+Math.random()*12},X.R)}),this.actor=null,this.stage.power.t=600,this.layout()}relayout(){for(let e of e9){let[t,n]=Z.altar[e];this.half[e].deck.forEach((r,i)=>{r.x.set(tx(t-i*2)),r.y.set(nx(n+16-i*4)),r.size.set(Z.deckH[e])}),this.stage.props[`seal_${e}`].move(Z.sealX,Z.threat[e]+Z.sealH*.43,Z.sealH);for(let t=0;t<4;t++)this.stage.props[`trap_${e}_${t}`].move(Z.trapX+t*Z.trapStep,Z.threat[e],Z.threatH);this.captive[e]&&this.stage.props[`seal_${e}`].show.t&&this.restCaptive(e)}this.frost.at(...g7(`foe`,this.frosted),Z.cardH*1.04,3),this.layout(),this.targets=[],this.place?.()}put(e){this.place=e,e()}step(e,t){this.shards.step(e);for(let n of this.all)n.step(e,t)}glowStep(e,t){for(let n of[...this.auras,this.frost,...Object.values(this.calls)])n.step(e,t)}},r9=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),i9=r9(((e,t)=>{var n;typeof globalThis!=`object`&&(Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__),Math.imul===void 0&&(Math.imul=function(e,t){return(e&0xffff0000)*(t&65535)+(e&65535)*(t|0)|0}),ArrayBuffer.isView===void 0&&(ArrayBuffer.isView=function(e){return e!=null&&e.__proto__!=null&&e.__proto__.__proto__===Int8Array.prototype.__proto__}),Math.clz32===void 0&&(Math.clz32=function(e,t){return function(n){var r=n>>>0;return r===0?32:31-(e(r)/t|0)|0}}(Math.log,Math.LN2)),(function(r){typeof n==`function`&&n.amd?n([`exports`],r):typeof e==`object`?r(t.exports):globalThis[`kotlin-kotlin-stdlib`]=r(globalThis[`kotlin-kotlin-stdlib`]===void 0?{}:globalThis[`kotlin-kotlin-stdlib`])})(function(e){var t=Math.imul,n=ArrayBuffer.isView,r=Math.clz32;function i(){}function a(){}function o(e,t,n,r,i,a,o){return t=t===U?`, `:t,n=n===U?``:n,r=r===U?``:r,i=i===U?-1:i,a=a===U?`...`:a,o=o===U?null:o,function(e,t,n,r,i,a,o,s){n=n===U?`, `:n,r=r===U?``:r,i=i===U?``:i,a=a===U?-1:a,o=o===U?`...`:o,s=s===U?null:s,t.d(r);for(var c=0,l=e.e();l.f();){var u=l.g();if((c=c+1|0)>1&&t.d(n),a<0||c<=a)gs(t,u,s);else break}return a>=0&&c>a&&t.d(o),t.d(i),t}(e,sa(),t,n,r,i,a,o).toString()}function s(e){return function(e){return function(e,t){var n=e.toArray===void 0?W(e):e.toArray();return J.call(t,n),t}(e,F(L(J)))}(e)}function c(e){if(H(e,x)){var t;switch(e.j()){case 0:t=oo();break;case 1:t=_n(H(e,b)?e.i(0):e.e().g());break;default:t=s(e)}return t}return po(H(e,x)?s(e):function(e,t){for(var n=e.e();n.f();){var r=n.g();t.o(r)}return t}(e,q()))}function l(e,t){return e<t?t:e}function u(e,t){return e>t?t:e}function d(e){return new f(e)}function f(e){this.r_1=e}function p(e){return e}function m(e){return e}function h(e,t){return m(e)-m(t)|0}function g(e,t){return m(e)-m(t)|0}function _(e){return m(e)}function v(e){return String.fromCharCode(m(e))}function y(){}function b(){}function x(){}function S(){}function C(e,t){this.u_1=e,this.v_1=t}ln(i,`CharSequence`),on(a,`Number`),on(f),on(y,`Char`),ln(x,`Collection`),ln(b,`List`,U,U,[x]),un(S),on(C,`Enum`),un(T),on(D,`Long`,U,a),ln(ee,`FunctionAdapter`),cn(dn,`Digit`),ln(mn,`Comparator`),cn(hn,`Unit`),on(eo,`AbstractCollection`,U,U,[x]),on(tr,`AbstractMutableCollection`,U,eo,[eo,x]),on(G,`IteratorImpl`),on(nr,`ListIteratorImpl`,U,G),on(K,`AbstractMutableList`,U,tr,[tr,b,x]),un(rr),on(J,`ArrayList`,q,K,[K,b,x]),on(fr,`Exception`,lr,Error),on(si,`RuntimeException`,ai,fr),on(_r,`IllegalArgumentException`,mr,si),on(ti,`IllegalStateException`,ei,si),on(ri,`UnsupportedOperationException`,ni,si),on(ui,`NoSuchElementException`,ci,si),on(pi,`IndexOutOfBoundsException`,di,si),on(gi,`ArithmeticException`,mi,si),on(ta,`NumberFormatException`,_i,_r),on(ra,`NoWhenBranchMatchedException`,na,si),on(aa,`ClassCastException`,ia,si),on(ca,`StringBuilder`,sa,U,[i]),on(pa,`sam$kotlin_Comparator$0`,U,U,[mn,ee]),on(to,`IteratorImpl`),on(no,`ListIteratorImpl`,U,to),un(ro),on(ao,`AbstractList`,U,eo,[eo,b]),cn(co,`EmptyList`,U,U,[b]),cn(uo,`EmptyIterator`),on(ho,`IntIterator`),on(go,`EnumEntriesList`,U,ao,[b,ao]),on(rs,`Random`),cn(ts,`Default`,U,rs),un(as),on(ss,`XorWowRandom`,U,rs),un(cs),on(hs,`IntProgression`),on(ds,`IntRange`,U,hs),on(fs,`IntProgressionIterator`,U,ho),un(ps),on(oc),on(sc,`DelimitedRangesSequence`),un(dc),on(pc,`Failure`),on(mc,`Pair`),L(f).e=function(){return this.r_1.e()},L(C).w=function(e){return ht(this.v_1,e.v_1)},L(C).x=function(e){return this.w(e instanceof C?e:B())},L(C).equals=function(e){return this===e},L(C).toString=function(){return this.u_1};function w(e){return(e==null?null:tn(e))??`null`}function T(){E=this,this.y_1=new D(0,-0x80000000),this.z_1=new D(-1,0x7fffffff),this.a1_1=8,this.b1_1=64}var E;function D(e,t){E??new T,a.call(this),this.c1_1=e,this.d1_1=t}L(D).e1=function(e){return oe(this,e)},L(D).x=function(e){return this.e1(e instanceof D?e:B())},L(D).toString=function(){return me(this,10)},L(D).equals=function(e){return e instanceof D&&he(this,e)},L(D).valueOf=function(){return pe(this)};function O(e){var t=e>>5,n=new Int32Array(t+1|0),r=1<<(e&31);return n[t]=n[t]|r,n}function ee(){}function k(){return ct(),te}var te;function ne(){return ct(),A}var A;function j(){return ct(),M}var M,re;function N(){return ct(),P}var P;function ie(){return ct(),ae}var ae;function oe(e,t){if(ct(),he(e,t))return 0;var n=_e(e),r=_e(t);return n&&!r?-1:!n&&r?1:_e(ce(e,t))?-1:1}function se(e,t){ct();var n=e.d1_1>>>16|0,r=e.d1_1&65535,i=e.c1_1>>>16|0,a=e.c1_1&65535,o=t.d1_1>>>16|0,s=t.d1_1&65535,c=t.c1_1>>>16|0,l=t.c1_1&65535,u=0,d=0,f=0,p=0;return p=p+(a+l|0)|0,f=f+(p>>>16|0)|0,p&=65535,f=f+(i+c|0)|0,d=d+(f>>>16|0)|0,f&=65535,d=d+(r+s|0)|0,u=u+(d>>>16|0)|0,d&=65535,u=u+(n+o|0)|0,u&=65535,new D(f<<16|p,u<<16|d)}function ce(e,t){return ct(),se(e,nt(t))}function le(e,n){if(ct(),et(e)||et(n))return k();if(he(e,N()))return tt(n)?N():k();if(he(n,N()))return tt(e)?N():k();if(_e(e))return _e(n)?le(nt(e),nt(n)):nt(le(nt(e),n));if(_e(n))return nt(le(e,nt(n)));if(rt(e,ie())&&rt(n,ie()))return it(pe(e)*pe(n));var r=e.d1_1>>>16|0,i=e.d1_1&65535,a=e.c1_1>>>16|0,o=e.c1_1&65535,s=n.d1_1>>>16|0,c=n.d1_1&65535,l=n.c1_1>>>16|0,u=n.c1_1&65535,d=0,f=0,p=0,m=0;return m=m+t(o,u)|0,p=p+(m>>>16|0)|0,m&=65535,p=p+t(a,u)|0,f=f+(p>>>16|0)|0,p&=65535,p=p+t(o,l)|0,f=f+(p>>>16|0)|0,p&=65535,f=f+t(i,u)|0,d=d+(f>>>16|0)|0,f&=65535,f=f+t(a,l)|0,d=d+(f>>>16|0)|0,f&=65535,f=f+t(o,c)|0,d=d+(f>>>16|0)|0,f&=65535,d=d+(((t(r,u)+t(i,l)|0)+t(a,c)|0)+t(o,s)|0)|0,d&=65535,new D(p<<16|m,d<<16|f)}function ue(e,t){if(ct(),et(t))throw dr(`division by zero`);if(et(e))return k();if(he(e,N())){if(he(t,ne())||he(t,j()))return N();if(he(t,N()))return ne();var n=function(e,t){return ct(),new D(e.c1_1<<1,e.d1_1<<1|e.c1_1>>>31)}(ue(de(e,1),t),1);return he(n,k())?_e(t)?ne():j():se(n,ue(ce(e,le(t,n)),t))}if(he(t,N()))return k();if(_e(e))return _e(t)?ue(nt(e),nt(t)):nt(ue(nt(e),t));if(_e(t))return nt(ue(e,nt(t)));for(var r=k(),i=e;ot(i,t);){for(var a=pe(i)/pe(t),o=Math.max(1,Math.floor(a)),s=Math.ceil(Math.log(o)/Math.LN2),c=s<=48?1:2**(s-48),l=it(o),u=le(l,t);_e(u)||at(u,i);)o-=c,l=it(o),u=le(l,t);et(l)&&(l=ne()),r=se(r,l),i=ce(i,u)}return r}function de(e,t){ct();var n=t&63;return n===0?e:n<32?new D(e.c1_1>>>n|0|e.d1_1<<(32-n|0),e.d1_1>>n):new D(e.d1_1>>(n-32|0),e.d1_1>=0?0:-1)}function fe(e){return ct(),e.c1_1}function pe(e){return ct(),e.d1_1*4294967296+(ct(),e.c1_1>=0?e.c1_1:4294967296+e.c1_1)}function me(e,t){if(ct(),et(e))return`0`;if(_e(e)){if(he(e,N())){var n=ge(t),r=ue(e,n),i=fe(ce(le(r,n),e));return me(r,t)+i.toString(t)}return`-`+me(nt(e),t)}for(var a=t===2?31:t<=10?9:t<=21?7:t<=35?6:5,o=it(t**+a),s=e,c=``;;){var l=ue(s,o),u=fe(ce(s,le(l,o))).toString(t);if(s=l,et(s))return u+c;for(;u.length<a;)u=`0`+u;c=u+c}}function he(e,t){return ct(),e.d1_1===t.d1_1&&e.c1_1===t.c1_1}function ge(e){return ct(),new D(e,e<0?-1:0)}function _e(e){return ct(),e.d1_1<0}function et(e){return ct(),e.d1_1===0&&e.c1_1===0}function tt(e){return ct(),(e.c1_1&1)==1}function nt(e){return ct(),se((ct(),new D(~e.c1_1,~e.d1_1)),new D(1,0))}function rt(e,t){return ct(),oe(e,t)<0}function it(e){if(ct(),e!==e)return k();if(e<=-0x8000000000000000)return N();if(e+1>=0x8000000000000000)return ct(),re;if(e<0)return nt(it(-e));var t=4294967296;return new D(e%t|0,e/t|0)}function at(e,t){return ct(),oe(e,t)>0}function ot(e,t){return ct(),oe(e,t)>=0}var st;function ct(){st||(st=!0,te=ge(0),A=ge(1),M=ge(-1),re=new D(-1,0x7fffffff),P=new D(0,-0x80000000),ae=ge(16777216))}function lt(e,t){return ut(e)?dt(e,t):e.b(t)}function ut(e){return typeof e==`string`}function dt(e,t){return e.charCodeAt(t)}function ft(e){return ut(e)?e.length:e.a()}function pt(e,t,n){return ut(e)?fa(e,t,n):e.c(t,n)}function mt(e){return tn(e)}function ht(e,t){var n;switch(typeof e){case`number`:n=typeof t==`number`?gt(e,t):t instanceof D?gt(e,pe(t)):_t(e,t);break;case`string`:case`boolean`:case`bigint`:n=_t(e,t);break;default:n=en(e,t)}return n}function gt(e,t){var n;if(e<t)n=-1;else if(e>t)n=1;else if(e===t){var r;if(e!==0)r=0;else{var i=1/e;r=i===1/t?0:i<0?-1:1}n=r}else n=e===e?-1:+(t===t);return n}function _t(e,t){return e<t?-1:+(e>t)}function en(e,t){return e.x(t)}function F(e){return e=e===U?null:e,Object.create(e)}function tn(e){return e==null?`null`:function(e){return Array.isArray(e)}(e)||n(e)?`[...]`:typeof e.toString==`function`?e.toString():function(e){return Object.prototype.toString.call(e)}(e)}function nn(e,t){return e==null?t==null:t==null?!1:typeof e==`object`&&typeof e.equals==`function`?e.equals(t):e===e?typeof e==`number`&&typeof t==`number`?e===t?e!==0||1/e==1/t:!1:e===t:t!==t}function I(e,t){Error.captureStackTrace==null?e.stack=Error().stack:Error.captureStackTrace(e,t)}function L(e){return e.prototype}function R(e){return e===U}function rn(e,t,n){z(e,`message`,R(t)?R(n)?t:(n==null?null:n.toString())??U:t??U),z(e,`cause`,n),z(e,`name`,Object.getPrototypeOf(e).constructor.name)}function z(e,t,n){Object.defineProperty(e,t,{configurable:!0,writable:!0,value:n})}function B(){throw ia()}var an;function on(e,t,n,r,i,a,o,s){sn(`class`,e,t,n,r,i,a,o,s)}function sn(e,t,n,r,i,a,o,s,c){i!=null&&(t.prototype=Object.create(i.prototype),t.prototype.constructor=t);var l={kind:e,simpleName:n,associatedObjectKey:s,associatedObjects:c,suspendArity:o,$kClass$:U,defaultConstructor:r,iid:e===`interface`?(an===U&&(an=0),an=an+1|0):U};if(t.$metadata$=l,a!=null){var u=nn(l.iid,U)?t.prototype:t;u.$imask$=function(e){for(var t=1,n=[],r=0,i=e.length;r<i;){var a=e[r];r=r+1|0;var o=t,s=a.prototype.$imask$??a.$imask$;s!=null&&(n.push(s),o=s.length);var c=a.$metadata$.iid,l=c==null?null:O(c);l!=null&&(n.push(l),o=Math.max(o,l.length)),o>t&&(t=o)}return function(e,t){for(var n=0,r=new Int32Array(e);n<e;){for(var i=n,a=0,o=0,s=t.length;o<s;){var c=t[o];o=o+1|0,i<c.length&&(a|=c[i])}r[i]=a,n=n+1|0}return r}(t,n)}(a)}}function cn(e,t,n,r,i,a,o,s){sn(`object`,e,t,n,r,i,a,o,s)}function ln(e,t,n,r,i,a,o,s){sn(`interface`,e,t,n,r,i,a,o,s)}function un(e,t,n,r){cn(e,`Companion`,U,t,n,r,U,U)}function V(e,t){return new ds(e,t)}function H(e,t){return function(e,t){var n=e.$imask$,r;return n!=null&&(r=n,function(e,t){var n=t>>5;if(n>e.length)return!1;var r=1<<(t&31);return(e[n]&r)!==0}(r,t))}(e,t.$metadata$.iid)}var U;function dn(){fn=this;var e=this;e.g1_1=new Int32Array([48,1632,1776,1984,2406,2534,2662,2790,2918,3046,3174,3302,3430,3558,3664,3792,3872,4160,4240,6112,6160,6470,6608,6784,6800,6992,7088,7232,7248,42528,43216,43264,43472,43504,43600,44016,65296])}var fn;function pn(){return fn??new dn,fn}function mn(){}function hn(){}L(hn).toString=function(){return`kotlin.Unit`};var gn;function W(e){return function(e){if(e.h())return[];for(var t=e.j(),n=Array(t),r=e.e(),i=0;r.f();){var a=i;i=a+1|0,n[a]=r.g()}return n}(e)}function _n(e){return new J([e])}function er(e){return e<0&&function(){throw hi(`Index overflow has happened.`)}(),e}function tr(){eo.call(this)}function G(e){this.k1_1=e,this.i1_1=0,this.j1_1=-1}function nr(e,t){this.o1_1=e,G.call(this,e),io.q1(t,this.o1_1.j()),this.i1_1=t}function K(){tr.call(this),this.u1_1=0}L(tr).n=function(e){this.h1();for(var t=!1,n=e.e();n.f();){var r=n.g();this.o(r)&&(t=!0)}return t},L(tr).toJSON=function(){return this.toArray()},L(tr).h1=function(){},L(G).f=function(){return this.i1_1<this.k1_1.j()},L(G).g=function(){if(!this.f())throw ci();var e=this,t=this.i1_1;return this.i1_1=t+1|0,e.j1_1=t,this.k1_1.i(this.j1_1)},L(nr).r1=function(){return this.i1_1>0},L(nr).s1=function(){return this.i1_1},L(nr).t1=function(){if(!this.r1())throw ci();var e=this;return this.i1_1=this.i1_1-1|0,e.j1_1=this.i1_1,this.o1_1.i(this.j1_1)},L(K).o=function(e){return this.h1(),this.v1(this.j(),e),!0},L(K).e=function(){return new G(this)},L(K).s=function(e){var t;e:{for(var n=this.t(this.j());n.r1();)if(nn(n.t1(),e)){t=n.s1();break e}t=-1}return t},L(K).t=function(e){return new nr(this,e)},L(K).equals=function(e){return e===this?!0:e!=null&&H(e,b)?io.y1(this,e):!1};function rr(){ir=this;var e=this,t=ar(0);t.m_1=!0,e.z1_1=t}var ir;function q(){var e=F(L(J));return J.call(e,[]),e}function ar(e){return function(e,t){if(J.call(t,[]),!(e>=0))throw gr(tn(`Negative initial capacity: `+e));return t}(e,F(L(J)))}function or(e,t){var n=e.j();return e.l_1.length=e.j()+t|0,n}function sr(e,t){return io.a2(t,e.j()),t}function J(e){ir??new rr,K.call(this),this.l_1=e,this.m_1=!1}L(J).j=function(){return this.l_1.length},L(J).i=function(e){var t=this.l_1[sr(this,e)];return t==null||t!=null?t:B()},L(J).x1=function(e,t){this.h1(),sr(this,e);var n=this.l_1[e];return this.l_1[e]=t,n==null||n!=null?n:B()},L(J).o=function(e){return this.h1(),this.l_1.push(e),this.u1_1=this.u1_1+1|0,!0},L(J).v1=function(e,t){this.h1(),this.l_1.splice(function(e,t){return io.q1(t,e.j()),t}(this,e),0,t),this.u1_1=this.u1_1+1|0},L(J).n=function(e){if(this.h1(),e.h())return!1;for(var t=or(this,e.j()),n=0,r=e.e();r.f();){var i=r.g(),a=n;n=a+1|0;var o=er(a);this.l_1[t+o|0]=i}return this.u1_1=this.u1_1+1|0,!0},L(J).w1=function(e){return this.h1(),sr(this,e),this.u1_1=this.u1_1+1|0,e===so(this)?this.l_1.pop():this.l_1.splice(e,1)[0]},L(J).s=function(e){return function(e,t){if(t==null){var n=e.length-1|0;if(0<=n)do{var r=n;if(n=n+-1|0,e[r]==null)return r}while(0<=n)}else{var i=e.length-1|0;if(0<=i)do{var a=i;if(i=i+-1|0,nn(t,e[a]))return a}while(0<=i)}return-1}(this.l_1,e)},L(J).toString=function(){return function(e){return function(e,t,n,r,i,a,o){return t=t===U?`, `:t,n=n===U?``:n,r=r===U?``:r,i=i===U?-1:i,a=a===U?`...`:a,o=o===U?null:o,function(e,t,n,r,i,a,o,s){n=n===U?`, `:n,r=r===U?``:r,i=i===U?``:i,a=a===U?-1:a,o=o===U?`...`:o,s=s===U?null:s,t.d(r);for(var c=0,l=0,u=e.length;l<u;){var d=e[l];if(l=l+1|0,(c=c+1|0)>1&&t.d(n),a<0||c<=a)gs(t,d,s);else break}return a>=0&&c>a&&t.d(o),t.d(i),t}(e,sa(),t,n,r,i,a,o).toString()}(e,`, `,`[`,`]`,U,U,mt)}(this.l_1)},L(J).b2=function(){return[].slice.call(this.l_1)},L(J).toArray=function(){return this.b2()},L(J).h1=function(){if(this.m_1)throw ni()};function cr(e){return rn(e),fr.call(e),e}function lr(){var e=cr(F(L(fr)));return I(e,lr),e}function ur(e,t){return rn(t,e),fr.call(t),t}function dr(e){var t=ur(e,F(L(fr)));return I(t,dr),t}function fr(){I(this,fr)}function pr(e){return ii(e),_r.call(e),e}function mr(){var e=pr(F(L(_r)));return I(e,mr),e}function hr(e,t){return oi(e,t),_r.call(t),t}function gr(e){var t=hr(e,F(L(_r)));return I(t,gr),t}function _r(){I(this,_r)}function ei(){var e=F(L(ti)),t=(ii(e),ti.call(e),e);return I(t,ei),t}function ti(){I(this,ti)}function ni(){var e=F(L(ri)),t=(ii(e),ri.call(e),e);return I(t,ni),t}function ri(){I(this,ri)}function ii(e){return cr(e),si.call(e),e}function ai(){var e=ii(F(L(si)));return I(e,ai),e}function oi(e,t){return ur(e,t),si.call(t),t}function si(){I(this,si)}function ci(){var e=F(L(ui)),t=(ii(e),ui.call(e),e);return I(t,ci),t}function li(e){var t=function(e,t){return oi(e,t),ui.call(t),t}(e,F(L(ui)));return I(t,li),t}function ui(){I(this,ui)}function di(){var e=F(L(pi)),t=(ii(e),pi.call(e),e);return I(t,di),t}function fi(e){var t=function(e,t){return oi(e,t),pi.call(t),t}(e,F(L(pi)));return I(t,fi),t}function pi(){I(this,pi)}function mi(){var e=F(L(gi)),t=(ii(e),gi.call(e),e);return I(t,mi),t}function hi(e){var t=function(e,t){return oi(e,t),gi.call(t),t}(e,F(L(gi)));return I(t,hi),t}function gi(){I(this,gi)}function _i(){var e=F(L(ta)),t=(pr(e),ta.call(e),e);return I(t,_i),t}function ea(e){var t=function(e,t){return hr(e,t),ta.call(t),t}(e,F(L(ta)));return I(t,ea),t}function ta(){I(this,ta)}function na(){var e=F(L(ra)),t=(ii(e),ra.call(e),e);return I(t,na),t}function ra(){I(this,ra)}function ia(){var e=F(L(aa)),t=(ii(e),aa.call(e),e);return I(t,ia),t}function aa(){I(this,aa)}var oa;function sa(){var e=F(L(ca));return ca.call(e,``),e}function ca(e){this.e2_1=e}function la(e){var t=v(e).toUpperCase();return t.length>1?e:dt(t,0)}function ua(e){if(!(2<=e&&e<=36))throw gr(`radix `+e+` was not in valid range 2..36`);return e}function da(e,t){var n=h(e,p(48))>=0&&h(e,p(57))<=0?g(e,p(48)):h(e,p(65))>=0&&h(e,p(90))<=0?g(e,p(65))+10|0:h(e,p(97))>=0&&h(e,p(122))<=0?g(e,p(97))+10|0:h(e,p(128))<0?-1:h(e,p(65313))>=0&&h(e,p(65338))<=0?g(e,p(65313))+10|0:h(e,p(65345))>=0&&h(e,p(65370))<=0?g(e,p(65345))+10|0:function(e){var t=_(e),n=function(e,t){for(var n=0,r=e.length-1|0,i=-1,a=0;n<=r;)if(i=(n+r|0)/2|0,a=e[i],t>a)n=i+1|0;else if(t===a)return i;else r=i-1|0;return i-+(t<a)|0}(pn().g1_1,t),r=t-pn().g1_1[n]|0;return r<10?r:-1}(e);return n>=t?-1:n}function fa(e,t,n){return ga(),e.substring(t,n)}function pa(e){this.k2_1=e}L(ca).a=function(){return this.e2_1.length},L(ca).b=function(e){var t=this.e2_1,n;if(0<=e&&e<=(ft(t)-1|0))n=lt(t,e);else throw fi(`index: `+e+`, length: `+this.a()+`}`);return n},L(ca).c=function(e,t){return fa(this.e2_1,e,t)},L(ca).f2=function(e){return this.e2_1+=v(e),this},L(ca).d=function(e){return this.e2_1+=w(e),this},L(ca).g2=function(e){return this.e2_1+=w(e),this},L(ca).h2=function(e){return this.e2_1+=e,this},L(ca).i2=function(e){return this.j2(e.toString())},L(ca).j2=function(e){var t=this;return t.e2_1=this.e2_1+(e??`null`),this},L(ca).toString=function(){return this.e2_1},L(pa).l2=function(e,t){return this.k2_1(e,t)},L(pa).compare=function(e,t){return this.l2(e,t)},L(pa).f1=function(){return this.k2_1},L(pa).equals=function(e){return e!=null&&H(e,mn)&&e!=null&&H(e,ee)?nn(this.f1(),e.f1()):!1};function ma(e,t){return ga(),function(e,t,n){if(n=n!==U&&n,ga(),n){var r=e.length,i=t.length,a=Math.min(r,i);if(a===0)return r-i|0;var o=0;if(o<a)do{var s=o;o=o+1|0;var c=dt(e,s),l=dt(t,s);if(c!==l&&(c=la(c),l=la(l),c!==l&&(c=dt(v(c).toLowerCase(),0),l=dt(v(l).toLowerCase(),0),c!==l)))return h(c,l)}while(o<a);return r-i|0}return ht(e,t)}(e,t,!0)}var ha;function ga(){ha||(ha=!0,new pa(ma))}function _a(e,t,n,r,i,a){return a=a!==U&&a,lc(e,t,n,r,i,a)}function eo(){}function to(e){this.n2_1=e,this.m2_1=0}function no(e,t){this.q2_1=e,to.call(this,e),io.q1(t,this.q2_1.j()),this.m2_1=t}function ro(){this.p1_1=0x7ffffff7}L(eo).h=function(){return this.j()===0},L(eo).toString=function(){return o(this,`, `,`[`,`]`,U,U,function(e){return function(t){return t===e?`(this Collection)`:w(t)}}(this))},L(eo).toArray=function(){return W(this)},L(to).f=function(){return this.m2_1<this.n2_1.j()},L(to).g=function(){if(!this.f())throw ci();var e=this.m2_1;return this.m2_1=e+1|0,this.n2_1.i(e)},L(no).r1=function(){return this.m2_1>0},L(no).s1=function(){return this.m2_1},L(no).t1=function(){if(!this.r1())throw ci();return this.m2_1=this.m2_1-1|0,this.q2_1.i(this.m2_1)},L(ro).a2=function(e,t){if(e<0||e>=t)throw fi(`index: `+e+`, size: `+t)},L(ro).q1=function(e,t){if(e<0||e>t)throw fi(`index: `+e+`, size: `+t)},L(ro).y1=function(e,t){if(e.j()!==t.j())return!1;for(var n=t.e(),r=e.e();r.f();)if(!nn(r.g(),n.g()))return!1;return!0};var io;function ao(){eo.call(this)}function oo(){return lo??new co,lo}function so(e){return e.j()-1|0}function co(){lo=this,this.r2_1=new D(-0x581f9fce,-0x66903830)}L(ao).e=function(){return new to(this)},L(ao).s=function(e){var t;e:{for(var n=this.t(this.j());n.r1();)if(nn(n.t1(),e)){t=n.s1();break e}t=-1}return t},L(ao).t=function(e){return new no(this,e)},L(ao).equals=function(e){return e===this?!0:e!=null&&H(e,b)?io.y1(this,e):!1},L(co).equals=function(e){return e!=null&&H(e,b)?e.h():!1},L(co).toString=function(){return`[]`},L(co).j=function(){return 0},L(co).h=function(){return!0},L(co).i=function(e){throw fi(`Empty list doesn't contain element at index `+e+`.`)},L(co).s2=function(e){return-1},L(co).s=function(e){return-1},L(co).e=function(){return fo},L(co).t=function(e){if(e!==0)throw fi(`Index: `+e);return fo};var lo;function uo(){}L(uo).f=function(){return!1},L(uo).r1=function(){return!1},L(uo).s1=function(){return 0},L(uo).g=function(){throw ci()},L(uo).t1=function(){throw ci()};var fo;function po(e){switch(e.j()){case 0:return oo();case 1:return _n(e.i(0));default:return e}}function mo(e,t){return H(e,x)?e.j():t}function ho(){}function go(e){ao.call(this),this.u2_1=e}function _o(e,t,n){return es(es(e,n)-es(t,n)|0,n)}function es(e,t){var n=e%t|0;return n>=0?n:n+t|0}function ts(){ns=this,rs.call(this),this.x2_1=function(){var e;return oa||=!0,e=Math.random()*2**32|0,is(e,e>>31)}()}L(ho).g=function(){return this.t2()},L(go).j=function(){return this.u2_1.length},L(go).i=function(e){return io.a2(e,this.u2_1.length),this.u2_1[e]},L(go).v2=function(e){if(e===null)return-1;var t=e.v_1;return function(e,t){return 0<=t&&t<=(e.length-1|0)?e[t]:null}(this.u2_1,t)===e?t:-1},L(go).w2=function(e){return this.v2(e)},L(go).s=function(e){return e instanceof C?this.w2(e instanceof C?e:B()):-1},L(ts).y2=function(e){return this.x2_1.y2(e)},L(ts).t2=function(){return this.x2_1.t2()},L(ts).z2=function(e){return this.x2_1.z2(e)},L(ts).a3=function(e,t){return this.x2_1.a3(e,t)};var ns;function rs(){ns??new ts}L(rs).t2=function(){return this.y2(32)},L(rs).z2=function(e){return this.a3(0,e)},L(rs).a3=function(e,t){if(!(t>e))throw gr(tn(`Random range is empty: [`+tn(e)+`, `+tn(t)+`).`));var n=t-e|0;if(n>0||n===-0x80000000){var i;if((n&(-n|0))===n){var a=function(e){return 31-r(e)|0}(n);i=this.y2(a)}else{var o;do{var s=this.t2()>>>1|0;o=s%n|0}while(((s-o|0)+(n-1|0)|0)<0);i=o}return e+i|0}for(;;){var c=this.t2();if(e<=c&&c<t)return c}};function is(e,t){return function(e,t,n){return ss.call(n,e,t,0,0,~e,e<<10^t>>>4),n}(e,t,F(L(ss)))}function as(){os=this,this.h3_1=new D(0,0)}var os;function ss(e,t,n,r,i,a){os??new as,rs.call(this),this.b3_1=e,this.c3_1=t,this.d3_1=n,this.e3_1=r,this.f3_1=i,this.g3_1=a,function(e){if((e.b3_1|e.c3_1|e.d3_1|e.e3_1|e.f3_1)===0)throw gr(tn(`Initial state must have at least one non-zero element.`))}(this);var o=0;if(o<64)do o=o+1|0,this.t2();while(o<64)}L(ss).t2=function(){var e=this.b3_1;e^=e>>>2|0,this.b3_1=this.c3_1,this.c3_1=this.d3_1,this.d3_1=this.e3_1;var t=this.f3_1;return this.e3_1=t,e=e^e<<1^t^t<<4,this.f3_1=e,this.g3_1=this.g3_1+362437|0,e+this.g3_1|0},L(ss).y2=function(e){return function(e,t){return(e>>>(32-t|0)|0)&-t>>31}(this.t2(),e)};function cs(){ls=this,this.p_1=new ds(1,0)}var ls;function us(){return ls??new cs,ls}function ds(e,t){us(),hs.call(this,e,t,1)}function fs(e,t,n){ho.call(this),this.q3_1=n,this.r3_1=t,this.s3_1=this.q3_1>0?e<=t:e>=t,this.t3_1=this.s3_1?e:this.r3_1}function ps(){}L(ds).l3=function(){return this.m3_1},L(ds).p3=function(){return this.n3_1},L(ds).h=function(){return this.m3_1>this.n3_1},L(ds).equals=function(e){return e instanceof ds?this.h()&&e.h()||this.m3_1===e.m3_1&&this.n3_1===e.n3_1:!1},L(ds).toString=function(){return``+this.m3_1+`..`+this.n3_1},L(fs).f=function(){return this.s3_1},L(fs).t2=function(){var e=this.t3_1;if(e===this.r3_1){if(!this.s3_1)throw ci();this.s3_1=!1}else this.t3_1=this.t3_1+this.q3_1|0;return e},L(ps).q=function(e,t,n){return new hs(e,t,n)};var ms;function hs(e,t,n){if(n===0)throw gr(`Step must be non-zero.`);if(n===-0x80000000)throw gr(`Step must be greater than Int.MIN_VALUE to avoid overflow on negation.`);this.m3_1=e,this.n3_1=function(e,t,n){var r;if(n>0)r=e>=t?t:t-_o(t,e,n)|0;else if(n<0)r=e<=t?t:t+_o(e,t,-n|0)|0;else throw gr(`Step is zero.`);return r}(e,t,n),this.o3_1=n}function gs(e,t,n){n==null?t==null||typeof t==`string`||H(t,i)?e.d(t):t instanceof y?e.f2(t.u3_1):e.d(tn(t)):e.d(n(t))}function _s(e,t,n){if(n=n!==U&&n,e===t)return!0;if(!n)return!1;var r=la(e),i=la(t);return r===i||dt(v(r).toLowerCase(),0)===dt(v(i).toLowerCase(),0)}function ec(e){return function(e,n){ua(n);var r=e.length;if(r===0)return null;var i,a,o,s=dt(e,0);if(h(s,p(48))<0){if(r===1)return null;if(i=1,s===p(45))a=!0,o=-0x80000000;else if(s===p(43))a=!1,o=-0x7fffffff;else return null}else i=0,a=!1,o=-0x7fffffff;var c=-59652323,l=0,u=i;if(u<r)do{var d=u;u=u+1|0;var f=da(dt(e,d),n);if(f<0)return null;if(l<c){if(c===-59652323){if(c=o/n|0,l<c)return null}else return null}if((l=t(l,n))<(o+f|0))return null;l=l-f|0}while(u<r);return a?l:-l|0}(e,10)}function tc(e,t,n,r,i){return n=n===U?0:n,r=r!==U&&r,i=i===U?0:i,rc(i),new sc(e,n,i,function(e,t){return function(n,r){var i=function(e,t,n,r){if(n=n===U?0:n,!(r=r!==U&&r)&&t.length===1&&typeof e==`string`){var i=v(function(e){var t;switch(e.length){case 0:throw li(`Array is empty.`);case 1:t=e[0];break;default:throw gr(`Array has more than one element.`)}return t}(t));return e.indexOf(i,n)}var a=l(n,0),o=cc(e);if(a<=o)do{var s=a;a=a+1|0;var c=lt(e,s),u;e:{for(var d=0,f=t.length;d<f;){var p=t[d];if(d=d+1|0,_s(p,c,r)){u=!0;break e}}u=!1}if(u)return s}while(s!==o);return-1}(n,e,r,t);return i<0?null:hc(i,1)}}(t,r))}function nc(e,t){return tn(pt(e,t.l3(),t.p3()+1|0))}function rc(e){if(!(e>=0))throw gr(tn(`Limit must be non-negative, but was `+e));return gn}function ic(e,t,n,r){return n=n===U?0:n,(r=r!==U&&r)||typeof e!=`string`?function(e,t,n,r,i,a){a=a!==U&&a;var o=a?function(e,t){return ms.q(e,t,-1)}(u(n,cc(e)),l(r,0)):V(l(n,0),u(r,ft(e)));if(typeof e==`string`&&typeof t==`string`){var s=o.m3_1,c=o.n3_1,d=o.o3_1;if(d>0&&s<=c||d<0&&c<=s)do{var f=s;if(s=s+d|0,_a(t,0,e,f,t.length,i))return f}while(f!==c)}else{var p=o.m3_1,m=o.n3_1,h=o.o3_1;if(h>0&&p<=m||h<0&&m<=p)do{var g=p;if(p=p+h|0,lc(t,0,e,g,ft(t),i))return g}while(g!==m)}return-1}(e,t,n,ft(e),r):e.indexOf(t,n)}function ac(e){if(e.x3_1<0)e.v3_1=0,e.y3_1=null;else{var t;if(e.a4_1.d4_1>0?(e.z3_1=e.z3_1+1|0,t=e.z3_1>=e.a4_1.d4_1):t=!1,t||e.x3_1>ft(e.a4_1.b4_1))e.y3_1=V(e.w3_1,cc(e.a4_1.b4_1)),e.x3_1=-1;else{var n=e.a4_1.e4_1(e.a4_1.b4_1,e.x3_1);if(n==null)e.y3_1=V(e.w3_1,cc(e.a4_1.b4_1)),e.x3_1=-1;else{var r=n.h4(),i=n.i4();e.y3_1=function(e,t){return t<=-0x80000000?us().p_1:V(e,t-1|0)}(e.w3_1,r),e.w3_1=r+i|0,e.x3_1=e.w3_1+ +(i===0)|0}}e.v3_1=1}}function oc(e){this.a4_1=e,this.v3_1=-1,this.w3_1=function(e,t,n){if(t>n)throw gr(`Cannot coerce value to an empty range: maximum `+n+` is less than minimum 0.`);return e<t?t:e>n?n:e}(e.c4_1,0,ft(e.b4_1)),this.x3_1=this.w3_1,this.y3_1=null,this.z3_1=0}function sc(e,t,n,r){this.b4_1=e,this.c4_1=t,this.d4_1=n,this.e4_1=r}L(hs).e=function(){return new fs(this.m3_1,this.n3_1,this.o3_1)},L(hs).h=function(){return this.o3_1>0?this.m3_1>this.n3_1:this.m3_1<this.n3_1},L(hs).equals=function(e){return e instanceof hs?this.h()&&e.h()||this.m3_1===e.m3_1&&this.n3_1===e.n3_1&&this.o3_1===e.o3_1:!1},L(hs).toString=function(){return this.o3_1>0?``+this.m3_1+`..`+this.n3_1+` step `+this.o3_1:``+this.m3_1+` downTo `+this.n3_1+` step `+(-this.o3_1|0)},L(oc).g=function(){if(this.v3_1===-1&&ac(this),this.v3_1===0)throw ci();var e=this.y3_1,t=e instanceof ds?e:B();return this.y3_1=null,this.v3_1=-1,t},L(oc).f=function(){return this.v3_1===-1&&ac(this),this.v3_1===1},L(sc).e=function(){return new oc(this)};function cc(e){return ft(e)-1|0}function lc(e,t,n,r,i,a){if(r<0||t<0||t>(ft(e)-i|0)||r>(ft(n)-i|0))return!1;var o=0;if(o<i)do{var s=o;if(o=o+1|0,!_s(lt(e,t+s|0),lt(n,r+s|0),a))return!1}while(o<i);return!0}function uc(e){return e}function dc(){}var fc;function pc(e){this.j4_1=e}function mc(e,t){this.f4_1=e,this.g4_1=t}function hc(e,t){return new mc(e,t)}return L(pc).equals=function(e){return e instanceof pc&&nn(this.j4_1,e.j4_1)},L(pc).toString=function(){return`Failure(`+this.j4_1.toString()+`)`},L(mc).toString=function(){return`(`+w(this.f4_1)+`, `+w(this.g4_1)+`)`},L(mc).h4=function(){return this.f4_1},L(mc).i4=function(){return this.g4_1},L(mc).equals=function(e){return this===e||!(!(e instanceof mc)||!nn(this.f4_1,e.f4_1)||!nn(this.g4_1,e.g4_1))},new S,gn=new hn,io=new ro,fo=new uo,ms=new ps,fc=new dc,e.$_$=e.$_$||{},e.$_$.a=U,e.$_$.b=ar,e.$_$.c=q,e.$_$.d=sa,e.$_$.e=gr,e.$_$.f=ci,e.$_$.g=p,e.$_$.h=_,e.$_$.i=function(e){return e},e.$_$.j=function(e){return uc(e)instanceof pc},e.$_$.k=uc,e.$_$.l=fc,e.$_$.m=gn,e.$_$.n=x,e.$_$.o=function(e,t){if(H(t,x))return e.n(t);for(var n=!1,r=t.e();r.f();){var i=r.g();e.o(i)&&(n=!0)}return n},e.$_$.p=function(e){return e<0&&function(){throw hi(`Count overflow has happened.`)}(),e},e.$_$.q=er,e.$_$.r=mo,e.$_$.s=function(e,t){if(!(t>=0))throw gr(tn(`Requested element count `+t+` is less than zero.`));return function(e,t){if(!(t>=0))throw gr(tn(`Requested element count `+t+` is less than zero.`));if(t===0)return oo();if(H(e,x)){if(t>=e.j())return c(e);if(t===1)return _n(function(e){if(H(e,b))return function(e){if(e.h())throw li(`List is empty.`);return e.i(0)}(e);var t=e.e();if(!t.f())throw li(`Collection is empty.`);return t.g()}(e))}for(var n=0,r=ar(t),i=e.e();i.f();){var a=i.g();if(r.o(a),(n=n+1|0)===t)break}return po(r)}(e,l(e.j()-t|0,0))},e.$_$.t=oo,e.$_$.u=o,e.$_$.v=so,e.$_$.w=function(e){if(e.h())throw li(`List is empty.`);return e.i(so(e))},e.$_$.x=_n,e.$_$.y=function(e){return e.length>0?function(e){return new J(e)}(e):oo()},e.$_$.z=function(e,t){var n=ar(e.j()+1|0);return n.n(e),n.o(t),n},e.$_$.a1=c,e.$_$.b1=s,e.$_$.c1=function(e){return new go(e)},e.$_$.d1=function(e,t){return ct(),new D(e.c1_1^t.c1_1,e.d1_1^t.d1_1)},e.$_$.e1=ge,e.$_$.f1=le,e.$_$.g1=function(e){var t=new Uint16Array(e);return t.$type$=`CharArray`,t},e.$_$.h1=dt,e.$_$.i1=ft,e.$_$.j1=ht,e.$_$.k1=function(e,t,n,r,i){return Object.defineProperty(e,t,{configurable:!0,get:n,set:r,enumerable:i})},e.$_$.l1=nn,e.$_$.m1=on,e.$_$.n1=un,e.$_$.o1=cn,e.$_$.p1=H,e.$_$.q1=L,e.$_$.r1=tn,e.$_$.s1=function(e){return is(fe(e),fe(de(e,32)))},e.$_$.t1=l,e.$_$.u1=function(e,t,n,r){if(n=n!==U&&n,r=r===U?0:r,t.length===1)return function(e,t,n,r){rc(r);var i=0,a=ic(e,t,i,n);if(a===-1||r===1)return _n(tn(e));var o=r>0,s=ar(o?u(r,10):10);do{var c=tn(pt(e,i,a));if(s.o(c),i=a+t.length|0,o&&s.j()===(r-1|0))break;a=ic(e,t,i,n)}while(a!==-1);var l=tn(pt(e,i,ft(e)));return s.o(l),s}(e,v(t[0]),n,r);for(var i=d(tc(e,t,U,n,r)),a=ar(mo(i,10)),o=i.e();o.f();){var s=nc(e,o.g());a.o(s)}return a},e.$_$.v1=function(e){var t;switch(e){case`true`:t=!0;break;case`false`:t=!1;break;default:throw gr(`The string doesn't represent a boolean value: `+e)}return t},e.$_$.w1=ec,e.$_$.x1=function(e){var t=ec(e),n;return t==null?function(e){throw ea(`Invalid number format: '`+e+`'`)}(e):n=t,n},e.$_$.y1=function(e){return function(e,t){ua(t);var n=e.length;if(n===0)return null;var r,i,a,o=dt(e,0);if(h(o,p(48))<0){if(n===1)return null;if(r=1,o===p(45))i=!0,a=new D(0,-0x80000000);else if(o===p(43))i=!1,a=new D(1,-0x80000000);else return null}else r=0,i=!1,a=new D(1,-0x80000000);var s=ue(new D(1,-0x80000000),ge(36)),c=s,l=new D(0,0),u=r;if(u<n)do{var d=u;u=u+1|0;var f=da(dt(e,d),t);if(f<0)return null;if(oe(l,c)<0){if(he(c,s)){if(c=ue(a,ge(t)),oe(l,c)<0)return null}else return null}if(l=le(l,ge(t)),oe(l,se(a,ge(f)))<0)return null;l=ce(l,ge(f))}while(u<n);return i?l:nt(l)}(e,10)},e.$_$.z1=C,e.$_$.a2=D,e.$_$.b2=B,e.$_$.c2=function(e){throw gr(e)},e.$_$.d2=function(e){return new pc(e)},e.$_$.e2=function(){throw na()},e.$_$.f2=w,e.$_$.g2=hc,e})})),a9=r9(((e,t)=>{var n;(function(r){if(typeof n==`function`&&n.amd)n([`exports`,`./kotlin-kotlin-stdlib.js`],r);else if(typeof e==`object`)r(t.exports,i9());else{if(globalThis[`kotlin-kotlin-stdlib`]===void 0)throw Error(`Error loading module 'com.first.game:rules'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'com.first.game:rules'.`);globalThis[`com.first.game:rules`]=r(globalThis[`com.first.game:rules`]===void 0?{}:globalThis[`com.first.game:rules`],globalThis[`kotlin-kotlin-stdlib`])}})(function(e,t){var n=t.$_$.q1,r=t.$_$.m1,i=t.$_$.a,a=t.$_$.r1,o=t.$_$.l1,s=t.$_$.c,c=t.$_$.b,l=t.$_$.m,u=t.$_$.o,d=t.$_$.t,f=t.$_$.r,p=t.$_$.q,m=t.$_$.g2,h=t.$_$.e2,g=t.$_$.t1,_=t.$_$.n,v=t.$_$.p1,y=t.$_$.w,b=t.$_$.v,x=t.$_$.s,S=t.$_$.z,C=t.$_$.y,w=t.$_$.b1,T=t.$_$.a1,E=t.$_$.n1,D=t.$_$.c2,O=t.$_$.c1,ee=t.$_$.z1,k=t.$_$.p,te=t.$_$.f,ne=t.$_$.j1,A=t.$_$.f2,j=t.$_$.s1,M=t.$_$.g,re=t.$_$.g1,N=t.$_$.u1,P=t.$_$.e,ie=t.$_$.w1;t.$_$.l;var ae=t.$_$.i,oe=t.$_$.d2,se=t.$_$.k,ce=t.$_$.b2,le=t.$_$.j,ue=t.$_$.o1,de=t.$_$.x1,fe=t.$_$.u,pe=t.$_$.i1,me=t.$_$.a2,he=t.$_$.x,ge=t.$_$.y1,_e=t.$_$.h1,et=t.$_$.h,tt=t.$_$.e1,nt=t.$_$.d1,rt=t.$_$.f1,it=t.$_$.d,at=t.$_$.v1,ot=t.$_$.k1;function st(e){this.k4_1=e}function ct(e){this.l4_1=e}function lt(e,t,n){this.m4_1=e,this.n4_1=t,this.o4_1=n}function ut(e,t){this.q4_1=e,this.r4_1=t}function dt(e,t){this.u4_1=e,this.v4_1=t}function ft(e,t,n){this.y4_1=e,this.z4_1=t,this.a5_1=n}function pt(e,t,n){this.d5_1=e,this.e5_1=t,this.f5_1=n}function mt(e,t,n,r){this.h5_1=e,this.i5_1=t,this.j5_1=n,this.k5_1=r}function ht(e,t){this.n5_1=e,this.o5_1=t}function gt(e){this.q5_1=e}function _t(e,t,n){this.s5_1=e,this.t5_1=t,this.u5_1=n}function en(e,t,n){this.w5_1=e,this.x5_1=t,this.y5_1=n}function F(e,t){this.a6_1=e,this.b6_1=t}function tn(e,t){this.d6_1=e,this.e6_1=t}function nn(e,t){this.g6_1=e,this.h6_1=t}function I(e,t,n){this.j6_1=e,this.k6_1=t,this.l6_1=n}function L(e,t){this.n6_1=e,this.o6_1=t}function R(e,t){this.q6_1=e,this.r6_1=t}function rn(e){this.t6_1=e}function z(e){this.v6_1=e}function B(e){this.w6_1=e}function an(e,t){this.y6_1=e,this.z6_1=t}function on(e){for(var t=ar().a7_1,n=s(),r=t.e();r.f();){var i=r.g(),a=c(10),o=0;if(o<10)do o=o+1|0,a.o(i);while(o<10);u(n,a)}return n}function sn(e,t,n,r,a,o){var s=new hi(n,r,a),c=new rn(s);return o.o(c),t.w7(i,i,i,i,i,i,_a(),s)}function cn(e,t,n,r){var a=t.p7(n).n7_1,o;e:{if(v(a,_)&&a.h()){o=!1;break e}for(var s=a.e();s.f();)if(s.g().equals(la())){o=!0;break e}o=!1}if(o)return t;var c=n.b8(),l=t.g7_1.x7(c),u;if(l==null)return t;u=l;var d=new tn(c,u);return r.o(d),t.w7(i,i,i,i,i,t.g7_1.v7(c,null))}function ln(e,t,n,r){var a=t.k7_1+1|0,o=ga(),s=t.w7(i,i,n,i,i,i,o,null,i,a),l=new dt(n,s.k7_1);if(r.o(l),(s.f7_1||!n.equals(s.e7_1))&&(s=H(e,s,n,r)).y7())return s;s=s.w7(i,i,i,i,!0);var u=s.g7_1.c8(n);if(u>0){var d=s.p7(n).m7_1;if(d.h()){var m=u-1|0;s=s.w7(i,i,i,i,i,s.g7_1.d8(n,m));var h=new ht(n,m);r.o(h)}else{for(var g=c(f(d,10)),_=0,v=d.e();v.f();){var y=v.g(),b=_;_=b+1|0;var x=new mi(p(b),y);g.o(x)}var S=g;return sn(e,s,n,io(),S,r)}}return un(e,s,n,r)}function un(e,t,n,r){if(t.y7())return t;if(t.p7(n).m7_1.h()){var a=new gt(n);r.o(a);var o=new z(n);return r.o(o),ln(e,t,n.b8(),r)}return t.w7(i,i,i,i,i,i,ga(),null)}function V(e,t,n,r){if(t.y7())return t;var i=dn(e,t,n);if(i!=null)return fn(e,t,n,i,r);var a=new z(n);return r.o(a),ln(e,t,n.b8(),r)}function H(e,t,n,r){var i=t.p7(n).l7_1;if(i.h())return fn(e,t,n.b8(),so(),r);var a=y(i),o=t.q7(n,function(e){return function(t){return t.l8(x(t.l7_1,1),S(t.m7_1,e))}}(a)),s=new ft(n,a,o.p7(n).l7_1.j());return r.o(s),o=U(e,o,n,r)}function U(e,t,n,r){for(var i=t;i.p7(n).m7_1.j()>7;){var a=b(i.p7(n).m7_1),o=i.p7(n).m7_1.i(a);i=i.q7(n,W(o));var s=new pt(n,o,a);r.o(s)}return i}function dn(e,t,n){var r=t.p7(n);return r.k8()===ar().a7_1.j()?ao():r.j8()>=5?oo():null}function fn(e,t,n,r,a){var o=new sa(n,r),s=new B(o);return a.o(s),t.w7(i,i,i,i,i,i,eo(),null,o)}function pn(e){return function(t){return t.l8(x(t.l7_1,1),S(t.m7_1,e))}}function mn(e){return function(t){var n=er(t.o7_1,e.h8_1),r=S(t.m7_1,e.i8_1);return t.l8(i,r,i,n)}}function hn(e){return function(t){return t.l8(i,i,er(t.n7_1,e.h8_1),S(t.o7_1,e.i8_1))}}function gn(e){return function(t){return t.l8(i,er(t.m7_1,e.h8_1),i,S(t.o7_1,e.i8_1))}}function W(e){return function(t){return t.l8(i,x(t.m7_1,1),i,S(t.o7_1,e))}}function _n(e){this.m8_1=e}r(st,`PlayCard`),r(ct,`ChooseOption`),r(lt,`GameStarted`),r(ut,`CardDealt`),r(dt,`TurnBegan`),r(ft,`CardDrawn`),r(pt,`HandOverflow`),r(mt,`TrapTriggered`),r(ht,`TrapFizzled`),r(gt,`TurnSkipped`),r(_t,`CardPlayed`),r(en,`CardForbidden`),r(F,`ForbidSet`),r(tn,`ForbidBroken`),r(nn,`CardRecovered`),r(I,`CardStolen`),r(L,`TrapSet`),r(R,`EffectFizzled`),r(rn,`ChoiceRequired`),r(z,`TurnEnded`),r(B,`GameEnded`),r(an,`EngineResult`),r(_n,`GameEngine`),E(ir),r(lr,`Letter`,i,ee),r(hr,`Side`,i,ee),r(gr,`SideState`,gr),r(_r,`Traps`,_r),r(ai,`Phase`,i,ee),r(pi,`ChoiceKind`,i,ee),r(mi,`ChoiceOption`),r(hi,`PendingChoice`),r(oa,`EndReason`,i,ee),r(sa,`Outcome`),r(ca,`GameState`),r(uo,`SeededRng`),ue(mo,`CommandCodec`),ue(ns,`EventCodec`),r(ds,`MatchError`,i,ee),E(fs),r(ms,`MatchResult`),ue(hs,`MatchService`),ue(nc,`Mirror`),ue(oc,`Redact`),E(dc),r(gc,`Seat`,i,ee),ue(sl,`StateCodec`),ue(ll,`MatchFacade`),r(fl,`JsMatchResult`),n(st).toString=function(){return`PlayCard(handIndex=`+this.k4_1+`)`},n(st).equals=function(e){return this===e||!(!(e instanceof st)||this.k4_1!==e.k4_1)},n(ct).toString=function(){return`ChooseOption(optionIndex=`+this.l4_1+`)`},n(ct).equals=function(e){return this===e||!(!(e instanceof ct)||this.l4_1!==e.l4_1)},n(lt).p4=function(e,t,n){return new lt(e,t,n)},n(lt).toString=function(){return`GameStarted(firstPlayer=`+this.m4_1.toString()+`, youRoll=`+this.n4_1+`, aiRoll=`+this.o4_1+`)`},n(lt).equals=function(e){return this===e||!(!(e instanceof lt)||!this.m4_1.equals(e.m4_1)||this.n4_1!==e.n4_1||this.o4_1!==e.o4_1)},n(ut).s4=function(e,t){return new ut(e,t)},n(ut).t4=function(e,t,n){return e=e===i?this.q4_1:e,t=t===i?this.r4_1:t,n===i?this.s4(e,t):n.s4.call(this,e,t)},n(ut).toString=function(){return`CardDealt(side=`+this.q4_1.toString()+`, letter=`+this.r4_1.toString()+`)`},n(ut).equals=function(e){return this===e||!(!(e instanceof ut)||!this.q4_1.equals(e.q4_1)||!this.r4_1.equals(e.r4_1))},n(dt).w4=function(e,t){return new dt(e,t)},n(dt).x4=function(e,t,n){return e=e===i?this.u4_1:e,t=t===i?this.v4_1:t,n===i?this.w4(e,t):n.w4.call(this,e,t)},n(dt).toString=function(){return`TurnBegan(side=`+this.u4_1.toString()+`, turnNumber=`+this.v4_1+`)`},n(dt).equals=function(e){return this===e||!(!(e instanceof dt)||!this.u4_1.equals(e.u4_1)||this.v4_1!==e.v4_1)},n(ft).b5=function(e,t,n){return new ft(e,t,n)},n(ft).c5=function(e,t,n,r){return e=e===i?this.y4_1:e,t=t===i?this.z4_1:t,n=n===i?this.a5_1:n,r===i?this.b5(e,t,n):r.b5.call(this,e,t,n)},n(ft).toString=function(){return`CardDrawn(side=`+this.y4_1.toString()+`, letter=`+this.z4_1.toString()+`, deckLeft=`+this.a5_1+`)`},n(ft).equals=function(e){return this===e||!(!(e instanceof ft)||!this.y4_1.equals(e.y4_1)||!this.z4_1.equals(e.z4_1)||this.a5_1!==e.a5_1)},n(pt).b5=function(e,t,n){return new pt(e,t,n)},n(pt).g5=function(e,t,n,r){return e=e===i?this.d5_1:e,t=t===i?this.e5_1:t,n=n===i?this.f5_1:n,r===i?this.b5(e,t,n):r.b5.call(this,e,t,n)},n(pt).toString=function(){return`HandOverflow(side=`+this.d5_1.toString()+`, letter=`+this.e5_1.toString()+`, handIndex=`+this.f5_1+`)`},n(pt).equals=function(e){return this===e||!(!(e instanceof pt)||!this.d5_1.equals(e.d5_1)||!this.e5_1.equals(e.e5_1)||this.f5_1!==e.f5_1)},n(mt).l5=function(e,t,n,r){return new mt(e,t,n,r)},n(mt).m5=function(e,t,n,r,a){return e=e===i?this.h5_1:e,t=t===i?this.i5_1:t,n=n===i?this.j5_1:n,r=r===i?this.k5_1:r,a===i?this.l5(e,t,n,r):a.l5.call(this,e,t,n,r)},n(mt).toString=function(){return`TrapTriggered(side=`+this.h5_1.toString()+`, letter=`+this.i5_1.toString()+`, handIndex=`+this.j5_1+`, trapsLeft=`+this.k5_1+`)`},n(mt).equals=function(e){return this===e||!(!(e instanceof mt)||!this.h5_1.equals(e.h5_1)||!this.i5_1.equals(e.i5_1)||this.j5_1!==e.j5_1||this.k5_1!==e.k5_1)},n(ht).w4=function(e,t){return new ht(e,t)},n(ht).p5=function(e,t,n){return e=e===i?this.n5_1:e,t=t===i?this.o5_1:t,n===i?this.w4(e,t):n.w4.call(this,e,t)},n(ht).toString=function(){return`TrapFizzled(side=`+this.n5_1.toString()+`, trapsLeft=`+this.o5_1+`)`},n(ht).equals=function(e){return this===e||!(!(e instanceof ht)||!this.n5_1.equals(e.n5_1)||this.o5_1!==e.o5_1)},n(gt).r5=function(e){return new gt(e)},n(gt).toString=function(){return`TurnSkipped(side=`+this.q5_1.toString()+`)`},n(gt).equals=function(e){return this===e||!(!(e instanceof gt)||!this.q5_1.equals(e.q5_1))},n(_t).b5=function(e,t,n){return new _t(e,t,n)},n(_t).v5=function(e,t,n,r){return e=e===i?this.s5_1:e,t=t===i?this.t5_1:t,n=n===i?this.u5_1:n,r===i?this.b5(e,t,n):r.b5.call(this,e,t,n)},n(_t).toString=function(){return`CardPlayed(side=`+this.s5_1.toString()+`, letter=`+this.t5_1.toString()+`, handIndex=`+this.u5_1+`)`},n(_t).equals=function(e){return this===e||!(!(e instanceof _t)||!this.s5_1.equals(e.s5_1)||!this.t5_1.equals(e.t5_1)||this.u5_1!==e.u5_1)},n(en).b5=function(e,t,n){return new en(e,t,n)},n(en).z5=function(e,t,n,r){return e=e===i?this.w5_1:e,t=t===i?this.x5_1:t,n=n===i?this.y5_1:n,r===i?this.b5(e,t,n):r.b5.call(this,e,t,n)},n(en).toString=function(){return`CardForbidden(side=`+this.w5_1.toString()+`, letter=`+this.x5_1.toString()+`, handIndex=`+this.y5_1+`)`},n(en).equals=function(e){return this===e||!(!(e instanceof en)||!this.w5_1.equals(e.w5_1)||!this.x5_1.equals(e.x5_1)||this.y5_1!==e.y5_1)},n(F).s4=function(e,t){return new F(e,t)},n(F).c6=function(e,t,n){return e=e===i?this.a6_1:e,t=t===i?this.b6_1:t,n===i?this.s4(e,t):n.s4.call(this,e,t)},n(F).toString=function(){return`ForbidSet(by=`+this.a6_1.toString()+`, letter=`+this.b6_1.toString()+`)`},n(F).equals=function(e){return this===e||!(!(e instanceof F)||!this.a6_1.equals(e.a6_1)||!this.b6_1.equals(e.b6_1))},n(tn).s4=function(e,t){return new tn(e,t)},n(tn).f6=function(e,t,n){return e=e===i?this.d6_1:e,t=t===i?this.e6_1:t,n===i?this.s4(e,t):n.s4.call(this,e,t)},n(tn).toString=function(){return`ForbidBroken(on=`+this.d6_1.toString()+`, letter=`+this.e6_1.toString()+`)`},n(tn).equals=function(e){return this===e||!(!(e instanceof tn)||!this.d6_1.equals(e.d6_1)||!this.e6_1.equals(e.e6_1))},n(nn).s4=function(e,t){return new nn(e,t)},n(nn).i6=function(e,t,n){return e=e===i?this.g6_1:e,t=t===i?this.h6_1:t,n===i?this.s4(e,t):n.s4.call(this,e,t)},n(nn).toString=function(){return`CardRecovered(side=`+this.g6_1.toString()+`, letter=`+this.h6_1.toString()+`)`},n(nn).equals=function(e){return this===e||!(!(e instanceof nn)||!this.g6_1.equals(e.g6_1)||!this.h6_1.equals(e.h6_1))},n(I).b5=function(e,t,n){return new I(e,t,n)},n(I).m6=function(e,t,n,r){return e=e===i?this.j6_1:e,t=t===i?this.k6_1:t,n=n===i?this.l6_1:n,r===i?this.b5(e,t,n):r.b5.call(this,e,t,n)},n(I).toString=function(){return`CardStolen(victim=`+this.j6_1.toString()+`, letter=`+this.k6_1.toString()+`, spaceIndex=`+this.l6_1+`)`},n(I).equals=function(e){return this===e||!(!(e instanceof I)||!this.j6_1.equals(e.j6_1)||!this.k6_1.equals(e.k6_1)||this.l6_1!==e.l6_1)},n(L).w4=function(e,t){return new L(e,t)},n(L).p6=function(e,t,n){return e=e===i?this.n6_1:e,t=t===i?this.o6_1:t,n===i?this.w4(e,t):n.w4.call(this,e,t)},n(L).toString=function(){return`TrapSet(on=`+this.n6_1.toString()+`, trapCount=`+this.o6_1+`)`},n(L).equals=function(e){return this===e||!(!(e instanceof L)||!this.n6_1.equals(e.n6_1)||this.o6_1!==e.o6_1)},n(R).s4=function(e,t){return new R(e,t)},n(R).s6=function(e,t,n){return e=e===i?this.q6_1:e,t=t===i?this.r6_1:t,n===i?this.s4(e,t):n.s4.call(this,e,t)},n(R).toString=function(){return`EffectFizzled(side=`+this.q6_1.toString()+`, letter=`+this.r6_1.toString()+`)`},n(R).equals=function(e){return this===e||!(!(e instanceof R)||!this.q6_1.equals(e.q6_1)||!this.r6_1.equals(e.r6_1))},n(rn).u6=function(e){return new rn(e)},n(rn).toString=function(){return`ChoiceRequired(choice=`+this.t6_1.toString()+`)`},n(rn).equals=function(e){return this===e||!(!(e instanceof rn)||!this.t6_1.equals(e.t6_1))},n(z).r5=function(e){return new z(e)},n(z).toString=function(){return`TurnEnded(side=`+this.v6_1.toString()+`)`},n(z).equals=function(e){return this===e||!(!(e instanceof z)||!this.v6_1.equals(e.v6_1))},n(B).x6=function(e){return new B(e)},n(B).toString=function(){return`GameEnded(outcome=`+this.w6_1.toString()+`)`},n(B).equals=function(e){return this===e||!(!(e instanceof B)||!this.w6_1.equals(e.w6_1))},n(an).toString=function(){return`EngineResult(state=`+this.y6_1.toString()+`, events=`+a(this.z6_1)+`)`},n(an).equals=function(e){return this===e||!(!(e instanceof an)||!this.y6_1.equals(e.y6_1)||!o(this.z6_1,e.z6_1))},n(_n).n8=function(){for(var e=fo(this.m8_1),t=fo(this.m8_1);e===t;)e=fo(this.m8_1),t=fo(this.m8_1);var n=e>t?ma():ha();return this.o8(po(on(this),this.m8_1),po(on(this),this.m8_1),n,e,t)},n(_n).o8=function(e,t,n,r,i){var a=s(),o=new lt(n,r,i);a.o(o);var c=new ca(new gr(e),new gr(t),n,n,!1),l=0;if(l<5)do{l=l+1|0;for(var u=C([ma(),ha()]).e();u.f();){var d=u.g(),f=c.p7(d).l7_1;if(!f.h()){var p=y(f);c=c.q7(d,pn(p));var m=new ut(d,p);a.o(m)}}}while(l<5);return c=ln(this,c,n,a),new an(c,a)},n(_n).p8=function(e,t){if(e.y7())return new an(e,d());var n;return t instanceof st?n=function(e,t,n){if(!t.h7_1.equals(ga()))return new an(t,d());var r=t.d7_1,a=t.p7(r).m7_1;if(!(0<=n&&n<=(a.j()-1|0)))return new an(t,d());var l=s(),u=a.i(n),g=t.q7(r,function(e){return function(t){return t.l8(i,er(t.m7_1,e))}}(n));if(o(g.g7_1.x7(r),u)){g=g.q7(r,function(e){return function(t){return t.l8(i,i,i,S(t.o7_1,e))}}(u)).w7(i,i,i,i,i,g.g7_1.v7(r,null));var _=new en(r,u,n);return l.o(_),new an(V(e,g,r,l),l)}g=g.q7(r,function(e){return function(t){return t.l8(i,i,S(t.n7_1,e))}}(u));var v=new _t(r,u,n);l.o(v);var y=dn(e,g,r);return y==null?(g=function(e,t,n,r,a){var o;switch(r.v_1){case 0:for(var l=to(),u=ar().a7_1,d=c(f(u,10)),g=0,_=u.e();_.f();){var v=_.g(),y=g;g=y+1|0;var b=new mi(p(y),v);d.o(b)}o=sn(e,t,n,l,d,a);break;case 1:o=H(e,t,n,a);break;case 2:var x=t.p7(n).o7_1,S;if(x.h()){var C=new R(n,r);a.o(C),S=t}else{for(var w=ar().a7_1,T=c(f(w,10)),E=w.e();E.f();){var D=E.g(),O=m(D,x.s(D));T.o(O)}for(var ee=s(),k=T.e();k.f();){var te=k.g();te.i4()>=0&&ee.o(te)}for(var ne=c(f(ee,10)),A=ee.e();A.f();){var j=A.g(),M=j.h4(),re=new mi(j.i4(),M);ne.o(re)}var N=ne;S=sn(e,t,n,no(),N,a)}o=S;break;case 3:var P=t.p7(n.b8()).n7_1,ie;if(P.h()){var ae=new R(n,r);a.o(ae),ie=t}else{for(var oe=c(f(P,10)),se=0,ce=P.e();ce.f();){var le=ce.g(),ue=se;se=ue+1|0;var de=new mi(p(ue),le);oe.o(de)}var fe=oe;ie=sn(e,t,n,ro(),fe,a)}o=ie;break;case 4:var pe=t.g7_1.c8(n.b8())+1|0,me=new L(n.b8(),pe);a.o(me),o=t.w7(i,i,i,i,i,t.g7_1.d8(n.b8(),pe));break;default:h()}return o}(e,g,r,u,l)).y7()||g.h7_1.equals(_a())?new an(g,l):new an(V(e,g,r,l),l):new an(fn(e,g,r,y,l),l)}(this,e,t.k4_1):t instanceof ct?n=function(e,t,n){var r=t.i7_1,a;if(r==null)return new an(t,d());a=r;var o=a;if(!t.h7_1.equals(_a())||!(0<=n&&n<=(o.g8_1.j()-1|0)))return new an(t,d());var c=s(),l=o.g8_1.i(n),u=o.e8_1,f=t.w7(i,i,i,i,i,i,ga(),null);switch(o.f8_1.v_1){case 0:f=f.w7(i,i,i,i,i,f.g7_1.v7(u.b8(),l.i8_1));var p=new F(u,l.i8_1);c.o(p);break;case 1:f=f.q7(u,mn(l));var m=new nn(u,l.i8_1);c.o(m),f=U(e,f,u,c);break;case 2:var _=u.b8();f=f.q7(_,hn(l));var v=new I(_,l.i8_1,l.h8_1);c.o(v),f=cn(e,f,_,c);break;case 3:f=f.q7(u,gn(l));var y=g(f.g7_1.c8(u)-1|0,0);f=f.w7(i,i,i,i,i,f.g7_1.d8(u,y));var b=new mt(u,l.i8_1,l.h8_1,y);return c.o(b),new an(un(e,f,u,c),c);default:h()}return new an(V(e,f,u,c),c)}(this,e,t.l4_1):h(),n};function er(e,t){var n=w(e);return n.w1(t),n}var tr,G,nr,K,rr;function ir(){q=this,this.a7_1=T(cr??=O([la(),ua(),da(),fa(),pa()]))}var q;function ar(){return J(),q??new ir,q}function or(e){switch(e){case`F`:return la();case`I`:return ua();case`R`:return da();case`S`:return fa();case`T`:return pa();default:J(),D(`No enum constant com.first.game.domain.Letter.`+e)}}var sr;function J(){if(sr)return l;sr=!0,tr=new lr(`F`,0),G=new lr(`I`,1),nr=new lr(`R`,2),K=new lr(`S`,3),rr=new lr(`T`,4),ar()}var cr;function lr(e,t){ee.call(this,e,t)}var ur,dr;function fr(e){switch(e){case`YOU`:return ma();case`AI`:return ha();default:mr(),D(`No enum constant com.first.game.domain.Side.`+e)}}var pr;function mr(){if(pr)return l;pr=!0,ur=new hr(`YOU`,0),dr=new hr(`AI`,1)}function hr(e,t){ee.call(this,e,t)}function gr(e,t,n,r){e=e===i?d():e,t=t===i?d():t,n=n===i?d():n,r=r===i?d():r,this.l7_1=e,this.m7_1=t,this.n7_1=n,this.o7_1=r}function _r(e,t,n,r){e=e===i?null:e,t=t===i?null:t,n=n===i?0:n,r=r===i?0:r,this.r7_1=e,this.s7_1=t,this.t7_1=n,this.u7_1=r}n(hr).b8=function(){return this.equals(ma())?ha():ma()},n(gr).q8=function(e){var t=this.n7_1,n;e:{if(v(t,_)&&t.h()){n=0;break e}for(var r=0,i=t.e();i.f();)i.g().equals(e)&&(r=r+1|0,k(r));n=r}return n},n(gr).k8=function(){var e=ar().a7_1,t;e:{if(v(e,_)&&e.h()){t=0;break e}for(var n=0,r=e.e();r.f();){var i=r.g(),a=this.n7_1,o;t:{if(v(a,_)&&a.h()){o=!1;break t}for(var s=a.e();s.f();)if(s.g().equals(i)){o=!0;break t}o=!1}o&&(n=n+1|0,k(n))}t=n}return t},n(gr).j8=function(){var e=ar().a7_1.e();if(!e.f())throw te();for(var t=e.g(),n=this.q8(t);e.f();){var r=e.g(),i=this.q8(r);ne(n,i)<0&&(n=i)}return n},n(gr).r8=function(e,t,n,r){return new gr(e,t,n,r)},n(gr).l8=function(e,t,n,r,a){return e=e===i?this.l7_1:e,t=t===i?this.m7_1:t,n=n===i?this.n7_1:n,r=r===i?this.o7_1:r,a===i?this.r8(e,t,n,r):a.r8.call(this,e,t,n,r)},n(gr).toString=function(){return`SideState(deck=`+a(this.l7_1)+`, hand=`+a(this.m7_1)+`, space=`+a(this.n7_1)+`, discard=`+a(this.o7_1)+`)`},n(gr).equals=function(e){return this===e||!(!(e instanceof gr)||!o(this.l7_1,e.l7_1)||!o(this.m7_1,e.m7_1)||!o(this.n7_1,e.n7_1)||!o(this.o7_1,e.o7_1))},n(_r).x7=function(e){return e.equals(ma())?this.r7_1:this.s7_1},n(_r).v7=function(e,t){return e.equals(ma())?this.s8(t):this.s8(i,t)},n(_r).c8=function(e){return e.equals(ma())?this.t7_1:this.u7_1},n(_r).d8=function(e,t){return e.equals(ma())?this.s8(i,i,t):this.s8(i,i,i,t)},n(_r).t8=function(e,t,n,r){return new _r(e,t,n,r)},n(_r).s8=function(e,t,n,r,a){return e=e===i?this.r7_1:e,t=t===i?this.s7_1:t,n=n===i?this.t7_1:n,r=r===i?this.u7_1:r,a===i?this.t8(e,t,n,r):a.t8.call(this,e,t,n,r)},n(_r).toString=function(){return`Traps(forbidOnYou=`+A(this.r7_1)+`, forbidOnAi=`+A(this.s7_1)+`, trapsOnYou=`+this.t7_1+`, trapsOnAi=`+this.u7_1+`)`},n(_r).equals=function(e){return this===e||!(!(e instanceof _r)||!o(this.r7_1,e.r7_1)||!o(this.s7_1,e.s7_1)||this.t7_1!==e.t7_1||this.u7_1!==e.u7_1)};var ei,ti,ni,ri;function ii(){if(ri)return l;ri=!0,ei=new ai(`AWAITING_PLAY`,0),ti=new ai(`AWAITING_CHOICE`,1),ni=new ai(`GAME_OVER`,2)}function ai(e,t){ee.call(this,e,t)}var oi,si,ci,li;function ui(e){switch(e){case`FORBID_LETTER`:return to();case`RECOVER_LETTER`:return no();case`STEAL_TARGET`:return ro();case`TRAP_DISCARD`:return io();default:fi(),D(`No enum constant com.first.game.domain.ChoiceKind.`+e)}}var di;function fi(){if(di)return l;di=!0,oi=new pi(`FORBID_LETTER`,0),si=new pi(`RECOVER_LETTER`,1),ci=new pi(`STEAL_TARGET`,2),li=new pi(`TRAP_DISCARD`,3)}function pi(e,t){ee.call(this,e,t)}function mi(e,t){this.h8_1=e,this.i8_1=t}function hi(e,t,n){this.e8_1=e,this.f8_1=t,this.g8_1=n}n(mi).toString=function(){return`ChoiceOption(index=`+this.h8_1+`, letter=`+this.i8_1.toString()+`)`},n(mi).equals=function(e){return this===e||!(!(e instanceof mi)||this.h8_1!==e.h8_1||!this.i8_1.equals(e.i8_1))},n(hi).u8=function(e,t,n){return new hi(e,t,n)},n(hi).v8=function(e,t,n,r){return e=e===i?this.e8_1:e,t=t===i?this.f8_1:t,n=n===i?this.g8_1:n,r===i?this.u8(e,t,n):r.u8.call(this,e,t,n)},n(hi).toString=function(){return`PendingChoice(side=`+this.e8_1.toString()+`, kind=`+this.f8_1.toString()+`, options=`+a(this.g8_1)+`)`},n(hi).equals=function(e){return this===e||!(!(e instanceof hi)||!this.e8_1.equals(e.e8_1)||!this.f8_1.equals(e.f8_1)||!o(this.g8_1,e.g8_1))};var gi,_i,ea,ta,na;function ra(e){switch(e){case`FIRST_SET`:return ao();case`FIVE_OF_A_KIND`:return oo();case`DECK_OUT`:return so();case`TIMEOUT`:return co();case`SURRENDER`:return lo();default:aa(),D(`No enum constant com.first.game.domain.EndReason.`+e)}}var ia;function aa(){if(ia)return l;ia=!0,gi=new oa(`FIRST_SET`,0),_i=new oa(`FIVE_OF_A_KIND`,1),ea=new oa(`DECK_OUT`,2),ta=new oa(`TIMEOUT`,3),na=new oa(`SURRENDER`,4)}function oa(e,t){ee.call(this,e,t)}function sa(e,t){this.w8_1=e,this.x8_1=t}function ca(e,t,n,r,a,o,s,c,l,u){o=o===i?new _r:o,s=s===i?ga():s,c=c===i?null:c,l=l===i?null:l,u=u===i?0:u,this.b7_1=e,this.c7_1=t,this.d7_1=n,this.e7_1=r,this.f7_1=a,this.g7_1=o,this.h7_1=s,this.i7_1=c,this.j7_1=l,this.k7_1=u}function la(){return J(),tr}function ua(){return J(),G}function da(){return J(),nr}function fa(){return J(),K}function pa(){return J(),rr}function ma(){return mr(),ur}function ha(){return mr(),dr}function ga(){return ii(),ei}function _a(){return ii(),ti}function eo(){return ii(),ni}function to(){return fi(),oi}function no(){return fi(),si}function ro(){return fi(),ci}function io(){return fi(),li}function ao(){return aa(),gi}function oo(){return aa(),_i}function so(){return aa(),ea}function co(){return aa(),ta}function lo(){return aa(),na}function uo(e){this.c9_1=j(e)}function fo(e){return e.z2(6)+1|0}function po(e,t){var n=w(e),r=b(n);if(1<=r)do{var i=r;r=r+-1|0;var a=t.z2(i+1|0),o=n.i(i);n.x1(i,n.i(a)),n.x1(a,o)}while(1<=r);return n}function mo(){}n(sa).y8=function(e,t){return new sa(e,t)},n(sa).z8=function(e,t,n){return e=e===i?this.w8_1:e,t=t===i?this.x8_1:t,n===i?this.y8(e,t):n.y8.call(this,e,t)},n(sa).toString=function(){return`Outcome(winner=`+this.w8_1.toString()+`, reason=`+this.x8_1.toString()+`)`},n(sa).equals=function(e){return this===e||!(!(e instanceof sa)||!this.w8_1.equals(e.w8_1)||!this.x8_1.equals(e.x8_1))},n(ca).p7=function(e){return e.equals(ma())?this.b7_1:this.c7_1},n(ca).q7=function(e,t){return e.equals(ma())?this.w7(t(this.b7_1)):this.w7(i,t(this.c7_1))},n(ca).y7=function(){return this.h7_1.equals(eo())},n(ca).a9=function(){var e=this.i7_1;return(e==null?null:e.e8_1)??this.d7_1},n(ca).b9=function(e,t,n,r,i,a,o,s,c,l){return new ca(e,t,n,r,i,a,o,s,c,l)},n(ca).w7=function(e,t,n,r,a,o,s,c,l,u,d){return e=e===i?this.b7_1:e,t=t===i?this.c7_1:t,n=n===i?this.d7_1:n,r=r===i?this.e7_1:r,a=a===i?this.f7_1:a,o=o===i?this.g7_1:o,s=s===i?this.h7_1:s,c=c===i?this.i7_1:c,l=l===i?this.j7_1:l,u=u===i?this.k7_1:u,d===i?this.b9(e,t,n,r,a,o,s,c,l,u):d.b9.call(this,e,t,n,r,a,o,s,c,l,u)},n(ca).toString=function(){return`GameState(you=`+this.b7_1.toString()+`, ai=`+this.c7_1.toString()+`, turn=`+this.d7_1.toString()+`, firstPlayer=`+this.e7_1.toString()+`, firstTurnDone=`+this.f7_1+`, traps=`+this.g7_1.toString()+`, phase=`+this.h7_1.toString()+`, pending=`+A(this.i7_1)+`, outcome=`+A(this.j7_1)+`, turnNumber=`+this.k7_1+`)`},n(ca).equals=function(e){return this===e||!(!(e instanceof ca)||!this.b7_1.equals(e.b7_1)||!this.c7_1.equals(e.c7_1)||!this.d7_1.equals(e.d7_1)||!this.e7_1.equals(e.e7_1)||this.f7_1!==e.f7_1||!this.g7_1.equals(e.g7_1)||!this.h7_1.equals(e.h7_1)||!o(this.i7_1,e.i7_1)||!o(this.j7_1,e.j7_1)||this.k7_1!==e.k7_1)},n(uo).z2=function(e){return this.c9_1.z2(e)},n(mo).d9=function(e){var t=N(e,re([M(59)]));if(!(t.j()>=2))throw P(a(`команда должна быть вида kind;index`));var n=ie(t.i(1)),r;if(n==null)throw P(`индекс не число: `+t.i(1));r=n;var i=r,o;switch(t.i(0)){case`play`:o=new st(i);break;case`choose`:o=new ct(i);break;default:throw P(`неизвестная команда: `+t.i(0))}return o},n(mo).e9=function(e){var t;try{t=ae(this.d9(e))}catch(e){var n;if(e instanceof Error)n=ae(oe(e));else throw e;t=n}var r=t,i;if(le(r))i=null;else{var a=se(r);i=a==null||a!=null?a:ce()}return i};var ho;function go(e,t){return fr(e.i(t))}function _o(e,t){return or(e.i(t))}function es(e,t){return de(e.i(t))}function ts(e){return``+e.h8_1+`:`+e.i8_1.toString()}function ns(){}n(ns).g9=function(e){return fe(e,`
`,i,i,i,i,function(e){var t=function(t){return e.f9(t)};return t.callableName=`encodeOne`,t}(this))},n(ns).d9=function(e){var t;if(pe(e)===0)t=d();else{for(var n=N(e,re([M(10)])),r=s(),i=n.e();i.f();){var a=i.g();pe(a)>0&&r.o(a)}for(var o=c(f(r,10)),l=r.e();l.f();){var u=l.g(),p=this.h9(u);o.o(p)}t=o}return t},n(ns).e9=function(e){var t;try{t=ae(this.d9(e))}catch(e){var n;if(e instanceof Error)n=ae(oe(e));else throw e;t=n}var r=t,i;if(le(r))i=null;else{var a=se(r);i=a==null||a!=null?a:ce()}return i},n(ns).f9=function(e){var t;if(e instanceof lt)t=`START;`+e.m4_1.toString()+`;`+e.n4_1+`;`+e.o4_1;else if(e instanceof ut)t=`DEAL;`+e.q4_1.toString()+`;`+e.r4_1.toString();else if(e instanceof dt)t=`TURN;`+e.u4_1.toString()+`;`+e.v4_1;else if(e instanceof ft)t=`DRAW;`+e.y4_1.toString()+`;`+e.z4_1.toString()+`;`+e.a5_1;else if(e instanceof pt)t=`OVERFLOW;`+e.d5_1.toString()+`;`+e.e5_1.toString()+`;`+e.f5_1;else if(e instanceof mt)t=`TRAPHIT;`+e.h5_1.toString()+`;`+e.i5_1.toString()+`;`+e.j5_1+`;`+e.k5_1;else if(e instanceof ht)t=`TRAPMISS;`+e.n5_1.toString()+`;`+e.o5_1;else if(e instanceof gt)t=`SKIP;`+e.q5_1.toString();else if(e instanceof _t)t=`PLAY;`+e.s5_1.toString()+`;`+e.t5_1.toString()+`;`+e.u5_1;else if(e instanceof en)t=`BLOCKED;`+e.w5_1.toString()+`;`+e.x5_1.toString()+`;`+e.y5_1;else if(e instanceof F)t=`FORBID;`+e.a6_1.toString()+`;`+e.b6_1.toString();else if(e instanceof tn)t=`UNFORBID;`+e.d6_1.toString()+`;`+e.e6_1.toString();else if(e instanceof nn)t=`RECOVER;`+e.g6_1.toString()+`;`+e.h6_1.toString();else if(e instanceof I)t=`STEAL;`+e.j6_1.toString()+`;`+e.k6_1.toString()+`;`+e.l6_1;else if(e instanceof L)t=`TRAP;`+e.n6_1.toString()+`;`+e.o6_1;else if(e instanceof R)t=`FIZZLE;`+e.q6_1.toString()+`;`+e.r6_1.toString();else if(e instanceof rn){var n=fe(e.t6_1.g8_1,`,`,i,i,i,i,ts);t=`CHOICE;`+e.t6_1.e8_1.toString()+`;`+e.t6_1.f8_1.toString()+`;`+n}else e instanceof z?t=`ENDTURN;`+e.v6_1.toString():e instanceof B?t=`END;`+e.w6_1.w8_1.toString()+`;`+e.w6_1.x8_1.toString():h();return t},n(ns).h9=function(e){var t=N(e,re([M(59)])),n;switch(t.i(0)){case`START`:n=new lt(go(t,1),es(t,2),es(t,3));break;case`DEAL`:n=new ut(go(t,1),_o(t,2));break;case`TURN`:n=new dt(go(t,1),es(t,2));break;case`DRAW`:n=new ft(go(t,1),_o(t,2),es(t,3));break;case`OVERFLOW`:n=new pt(go(t,1),_o(t,2),es(t,3));break;case`TRAPHIT`:n=new mt(go(t,1),_o(t,2),es(t,3),es(t,4));break;case`TRAPMISS`:n=new ht(go(t,1),es(t,2));break;case`SKIP`:n=new gt(go(t,1));break;case`PLAY`:n=new _t(go(t,1),_o(t,2),es(t,3));break;case`BLOCKED`:n=new en(go(t,1),_o(t,2),es(t,3));break;case`FORBID`:n=new F(go(t,1),_o(t,2));break;case`UNFORBID`:n=new tn(go(t,1),_o(t,2));break;case`RECOVER`:n=new nn(go(t,1),_o(t,2));break;case`STEAL`:n=new I(go(t,1),_o(t,2),es(t,3));break;case`TRAP`:n=new L(go(t,1),es(t,2));break;case`FIZZLE`:n=new R(go(t,1),_o(t,2));break;case`CHOICE`:for(var r=go(t,1),i=ui(t.i(2)),a=N(t.i(3),re([M(44)])),o=s(),l=a.e();l.f();){var u=l.g();pe(u)>0&&o.o(u)}for(var d=c(f(o,10)),p=o.e();p.f();){var m=N(p.g(),re([M(58)])),h=m.i(0),g=m.i(1),_=new mi(de(h),or(g));d.o(_)}n=new rn(new hi(r,i,d));break;case`ENDTURN`:n=new z(go(t,1));break;case`END`:n=new B(new sa(go(t,1),ra(t.i(2))));break;default:throw P(`неизвестное событие: `+t.i(0))}return n};var rs,is,as,os,ss,cs,ls;function us(){if(ls)return l;ls=!0,is=new ds(`BAD_STATE`,0),as=new ds(`BAD_COMMAND`,1),os=new ds(`MATCH_FINISHED`,2),ss=new ds(`NOT_YOUR_TURN`,3),cs=new ds(`ILLEGAL_COMMAND`,4)}function ds(e,t){ee.call(this,e,t)}function fs(){}n(fs).i9=function(e,t){return new ms(!1,e,t,``)},n(fs).j9=function(e,t,n){return t=t===i?``:t,n===i?this.i9(e,t):n.i9.call(this,e,t)};var ps;function ms(e,t,n,r){this.k9_1=e,this.l9_1=t,this.m9_1=n,this.n9_1=r}function hs(){gs=this,this.o9_1=new me(-0x7bdddcdb,-873292572),this.p9_1=new me(435,256)}n(ms).toString=function(){return`MatchResult(ok=`+this.k9_1+`, error=`+A(this.l9_1)+`, state=`+this.m9_1+`, events=`+this.n9_1+`)`},n(ms).equals=function(e){return this===e||!(!(e instanceof ms)||this.k9_1!==e.k9_1||!o(this.l9_1,e.l9_1)||this.m9_1!==e.m9_1||this.n9_1!==e.n9_1)},n(hs).q9=function(e){var t=new _n(new uo(this.r9(e))).n8();return new ms(!0,null,cl.u9(t.y6_1),rs.g9(t.z6_1))},n(hs).v9=function(e,t,n,r){var i=cl.e9(e),a;if(i==null)return ps.j9(ec());a=i;var o=a;if(o.y7())return ps.i9(tc(),e);var s=ho.e9(n),c;if(s==null)return ps.i9((us(),as),e);c=s;var l=c;if(!o.a9().equals(t.y9()))return ps.i9((us(),ss),e);var u=new _n(new uo(this.r9(r))).p8(o,l);return u.z6_1.h()?ps.i9((us(),cs),e):new ms(!0,null,cl.u9(u.y6_1),rs.g9(u.z6_1))},n(hs).z9=function(e,t,n){var r=cl.e9(e),a;if(r==null)return ps.j9(ec());a=r;var o=a;if(o.y7())return ps.i9(tc(),e);var s=new sa(t.y9(),n),c=o.w7(i,i,i,i,i,i,eo(),null,s);return new ms(!0,null,cl.u9(c),rs.g9(he(new B(s))))},n(hs).aa=function(e,t){var n=cl.e9(e),r=n==null?null:cc().da(rc.ba(n,t),ma());return r==null?null:cl.u9(r)},n(hs).ea=function(e,t){var n=rs.e9(e),r=n==null?null:cc().ga(rc.fa(n,t),ma());return r==null?null:rs.g9(r)},n(hs).ha=function(e){var t=cl.e9(e);return(t==null?null:t.y7())===!0},n(hs).ia=function(e){var t=cl.e9(e),n=t==null?null:t.j7_1;return n==null?null:fc.ja(n.w8_1)},n(hs).ka=function(e){var t=cl.e9(e),n=t==null||t.y7()?null:t;return n==null?null:fc.ja(n.a9())},n(hs).r9=function(e){var t=ge(e);if(t!=null)return t;for(var n=new me(-0x7bdddcdb,-873292572),r=0,i=e.length;r<i;){var a=_e(e,r);r=r+1|0,n=nt(n,tt(et(a))),n=rt(n,new me(435,256))}return n};var gs;function _s(){return gs??new hs,gs}function ec(){return us(),is}function tc(){return us(),os}function nc(){}n(nc).ba=function(e,t){return t.equals(_c())?e:this.la(e)},n(nc).fa=function(e,t){var n;if(t.equals(_c()))n=e;else{for(var r=c(f(e,10)),i=e.e();i.f();){var a=i.g(),o=this.ma(a);r.o(o)}n=r}return n},n(nc).la=function(e){var t=e.d7_1.b8(),n=e.e7_1.b8(),r=new _r(e.g7_1.s7_1,e.g7_1.r7_1,e.g7_1.u7_1,e.g7_1.t7_1),i=e.i7_1,a=i==null?null:i.v8(i.e8_1.b8()),o=e.j7_1,s=o==null?null:o.z8(o.w8_1.b8());return new ca(e.c7_1,e.b7_1,t,n,e.f7_1,r,e.h7_1,a,s,e.k7_1)},n(nc).ma=function(e){var t;return e instanceof lt?t=e.p4(e.m4_1.b8(),e.o4_1,e.n4_1):e instanceof ut?t=e.t4(e.q4_1.b8()):e instanceof dt?t=e.x4(e.u4_1.b8()):e instanceof ft?t=e.c5(e.y4_1.b8()):e instanceof pt?t=e.g5(e.d5_1.b8()):e instanceof mt?t=e.m5(e.h5_1.b8()):e instanceof ht?t=e.p5(e.n5_1.b8()):e instanceof gt?t=e.r5(e.q5_1.b8()):e instanceof _t?t=e.v5(e.s5_1.b8()):e instanceof en?t=e.z5(e.w5_1.b8()):e instanceof F?t=e.c6(e.a6_1.b8()):e instanceof tn?t=e.f6(e.d6_1.b8()):e instanceof nn?t=e.i6(e.g6_1.b8()):e instanceof I?t=e.m6(e.j6_1.b8()):e instanceof L?t=e.p6(e.n6_1.b8()):e instanceof R?t=e.s6(e.q6_1.b8()):e instanceof rn?t=e.u6(e.t6_1.v8(e.t6_1.e8_1.b8())):e instanceof z?t=e.r5(e.v6_1.b8()):e instanceof B?t=e.x6(e.w6_1.z8(e.w6_1.w8_1.b8())):h(),t};var rc;function ic(e,t,n){return t instanceof ut&&!t.q4_1.equals(n)?t.t4(i,e.ca_1):t instanceof ft&&!t.y4_1.equals(n)?t.c5(i,e.ca_1):t instanceof rn&&!t.t6_1.e8_1.equals(n)?t.u6(t.t6_1.v8(i,i,d())):t}function ac(e,t){var n=t.l7_1.j(),r=c(n),i=0;if(i<n)do{i=i+1|0;var a=cc().ca_1;r.o(a)}while(i<n);return t.l8(r)}function oc(){sc=this,this.ca_1=la()}n(oc).da=function(e,t){var n=ac(this,e.p7(t)),r=function(e,t){var n=t.m7_1.j(),r=c(n),a=0;if(a<n)do{a=a+1|0;var o=cc().ca_1;r.o(o)}while(a<n);return t.l8(i,r)}(this,ac(this,e.p7(t.b8()))),a=e.i7_1,o=a==null?null:a.e8_1.equals(t)?a:a.v8(i,i,d()),s=e.q7(t,function(e){return function(t){return e}}(n)),l=t.b8();return s.q7(l,function(e){return function(t){return e}}(r)).w7(i,i,i,i,i,i,i,o)},n(oc).ga=function(e,t){for(var n=c(f(e,10)),r=e.e();r.f();){var i=r.g(),a=ic(cc(),i,t);n.o(a)}return n};var sc;function cc(){return sc??new oc,sc}var lc,uc;function dc(){}n(dc).ja=function(e){return e.equals(ma())?_c():el()},n(dc).na=function(e){var t=hc??=O([_c(),el()]),n;e:{for(var r=t.e();r.f();){var i=r.g();if(i.u_1===e){n=i;break e}}n=null}return n};var fc,pc;function mc(){if(pc)return l;pc=!0,lc=new gc(`A`,0),uc=new gc(`B`,1)}var hc;function gc(e,t){ee.call(this,e,t)}function _c(){return mc(),lc}function el(){return mc(),uc}function tl(e,t){return fe(C([t.l7_1,t.m7_1,t.n7_1,t.o7_1]),`;`,i,i,i,i,il)}function nl(e,t){var n=N(t,re([M(59)]));if(!(n.j()>=4))throw P(a(`у стороны должно быть четыре стопки`));for(var r=c(f(n,10)),i=n.e();i.f();){var o=rl(e,i.g());r.o(o)}return new gr(r.i(0),r.i(1),r.i(2),r.i(3))}function rl(e,t){var n;if(pe(t)===0)n=d();else{for(var r=N(t,re([M(44)])),i=c(f(r,10)),a=r.e();a.f();){var o=or(a.g());i.o(o)}n=i}return n}function il(e){return fe(e,`,`,i,i,i,i,al)}function al(e){return e.u_1}function ol(e){return``+e.h8_1+`:`+e.i8_1.toString()}function sl(){this.s9_1=2,this.t9_1=8}n(gc).y9=function(){return this.equals(_c())?ma():ha()},n(sl).u9=function(e){var t=it();t.i2(2).f2(M(10)),t.j2(tl(cl,e.b7_1)).f2(M(10)),t.j2(tl(cl,e.c7_1)).f2(M(10)),t.g2(e.d7_1).f2(M(59)).g2(e.e7_1).f2(M(59)).h2(e.f7_1).f2(M(59)).i2(e.k7_1).f2(M(10));var n=e.g7_1.r7_1,r=t.g2(n??``).f2(M(59)),a=e.g7_1.s7_1;return r.g2(a??``).f2(M(59)).i2(e.g7_1.t7_1).f2(M(59)).i2(e.g7_1.u7_1).f2(M(10)),t.g2(e.h7_1).f2(M(10)),t.j2(function(e,t){if(t==null)return``;var n=fe(t.g8_1,`,`,i,i,i,i,ol);return t.e8_1.toString()+`;`+t.f8_1.toString()+`;`+n}(cl,e.i7_1)).f2(M(10)),t.j2(function(e,t){return t==null?``:t.w8_1.toString()+`;`+t.x8_1.toString()}(cl,e.j7_1)),t.toString()},n(sl).d9=function(e){return this.oa(N(e,re([M(10)])))},n(sl).e9=function(e){var t;try{t=ae(this.d9(e))}catch(e){var n;if(e instanceof Error)n=ae(oe(e));else throw e;t=n}var r=t,i;if(le(r))i=null;else{var a=se(r);i=a==null||a!=null?a:ce()}return i},n(sl).oa=function(e){if(!(e.j()>=8))throw P(a(`состояние занимает 8 строк, дано `+e.j()));if(ie(e.i(0))!==2)throw P(a(`чужая версия состояния: `+e.i(0)));var t=N(e.i(3),re([M(59)]));if(!(t.j()>=4))throw P(a(`испорченная строка хода`));var n=N(e.i(4),re([M(59)]));if(!(n.j()>=4))throw P(a(`испорченная строка ловушек`));var r=nl(this,e.i(1)),i=nl(this,e.i(2)),o=fr(t.i(0)),l=fr(t.i(1)),u=at(t.i(2)),d=de(t.i(3)),p=n.i(0),m=pe(p)>0?p:null,h=m==null?null:or(m),g=n.i(1),_=pe(g)>0?g:null;return new ca(r,i,o,l,u,new _r(h,_==null?null:or(_),de(n.i(2)),de(n.i(3))),function(e){switch(e){case`AWAITING_PLAY`:return ga();case`AWAITING_CHOICE`:return _a();case`GAME_OVER`:return eo();default:ii(),D(`No enum constant com.first.game.domain.Phase.`+e)}}(e.i(5)),function(e,t){if(pe(t)===0)return null;var n=N(t,re([M(59)]));if(!(n.j()>=3))throw P(a(`испорченная строка выбора`));for(var r=N(n.i(2),re([M(44)])),i=s(),o=r.e();o.f();){var l=o.g();pe(l)>0&&i.o(l)}for(var u=c(f(i,10)),d=i.e();d.f();){var p=N(d.g(),re([M(58)])),m=p.i(0),h=p.i(1),g=new mi(de(m),or(h));u.o(g)}return new hi(fr(n.i(0)),ui(n.i(1)),u)}(this,e.i(6)),function(e,t){if(pe(t)===0)return null;var n=N(t,re([M(59)]));if(!(n.j()>=2))throw P(a(`испорченная строка исхода`));return new sa(fr(n.i(0)),ra(n.i(1)))}(this,e.i(7)),d)};var cl;function ll(){}n(ll).newMatch=function(e){return pl(_s().q9(e))},n(ll).apply=function(e,t,n,r){var i=fc.na(t),a;if(i==null)return new fl(!1,`BAD_SEAT`,``,``);a=i;var o=a;return pl(_s().v9(e,o,n,r))},n(ll).finish=function(e,t,n){var r=fc.na(t),i;if(r==null)return new fl(!1,`BAD_SEAT`,``,``);i=r;var a=i,o;try{o=ae(ra(n))}catch(e){var s;if(e instanceof Error)s=ae(oe(e));else throw e;o=s}var c=o,l;if(le(c))l=null;else{var u=se(c);l=u==null||u!=null?u:ce()}var d=l,f;if(d==null)return new fl(!1,`BAD_REASON`,``,``);f=d;var p=f;return pl(_s().z9(e,a,p))},n(ll).viewFor=function(e,t){var n=fc.na(t);return n==null?null:_s().aa(e,n)},n(ll).eventsFor=function(e,t){var n=fc.na(t);return n==null?null:_s().ea(e,n)},n(ll).isOver=function(e){return _s().ha(e)},n(ll).winnerSeat=function(e){var t=_s().ia(e);return t==null?null:t.u_1},n(ll).actingSeat=function(e){var t=_s().ka(e);return t==null?null:t.u_1};var ul;function dl(){return ul}function fl(e,t,n,r){this.ok=e,this.error=t,this.state=n,this.events=r}function pl(e){var t=e.l9_1;return new fl(e.k9_1,t==null?null:t.u_1,e.m9_1,e.n9_1)}return n(fl).pa=function(){return this.ok},n(fl).qa=function(){return this.error},n(fl).ra=function(){return this.state},n(fl).sa=function(){return this.events},ho=new mo,rs=new ns,ps=new fs,rc=new nc,fc=new dc,cl=new sl,ul=new ll,function(e){var t=e.com||={},n=t.first||={},r=n.game||={},a=r.domain||={},o=a.js||={};ot(o,`MatchFacade`,dl,i,!0),o.JsMatchResult=fl}(e),e})}))().com.first.game.domain.js.MatchFacade,o9=e=>e===`YOU`?`me`:`foe`,s9=e=>e?e.split(`,`):[];function c9(e){let t=e.split(`
`),n=e=>{let[t,n,r,i]=e.split(`;`).map(s9);return{deck:t,hand:n,space:r,discard:i}},r=t[3].split(`;`),i=t[4].split(`;`),a=t[6].split(`;`),o=t[7].split(`;`);return{me:n(t[1]),foe:n(t[2]),turn:o9(r[0]),head:r,forbidOnMe:i[0]||null,forbidOnFoe:i[1]||null,trapsOnMe:+i[2],trapsOnFoe:+i[3],phase:t[5],pending:t[6]?{side:o9(a[0]),kind:a[1],options:a[2].split(`,`).filter(Boolean).map(e=>{let[t,n]=e.split(`:`);return{index:+t,letter:n}})}:null,winner:t[7]?o9(o[0]):null,reason:o[1]??``}}function l9(e){let t=e=>[e.deck,e.hand,e.space,e.discard].map(e=>e.join(`,`)).join(`;`),n=e=>e===`me`?`YOU`:`AI`;return[`2`,t(e.me),t(e.foe),e.head.join(`;`),[e.forbidOnMe??``,e.forbidOnFoe??``,e.trapsOnMe,e.trapsOnFoe].join(`;`),e.phase,e.pending?`${n(e.pending.side)};${e.pending.kind};${e.pending.options.map(e=>`${e.index}:${e.letter}`).join(`,`)}`:``,e.winner?`${n(e.winner)};${e.reason}`:``].join(`
`)}var u9=e=>e.split(`
`).filter(Boolean).map(e=>{let[t,n,r,i,...a]=e.split(`;`);return{kind:t,side:o9(n),letter:r,n:+i,rest:a}}),d9=(e,t)=>a9.apply(e,`A`,t,`1`).state,f9=class e{seed;raw;version=0;events;save(){return JSON.stringify([this.seed,this.raw,this.version])}static load(t){try{let[n,r,i]=JSON.parse(t),a=new e(n);return c9(r).winner||!a9.viewFor(r,`A`)?null:(a.raw=r,a.version=i,a)}catch{return null}}constructor(e){this.seed=e;let t=a9.newMatch(e);this.raw=t.state,this.events=u9(t.events)}get state(){return c9(this.raw)}get acting(){let e=this.state;return e.pending?.side??e.turn}apply(e){let t=a9.apply(this.raw,this.acting===`me`?`A`:`B`,e,`${this.seed}-${++this.version}`);if(!t.ok)throw Error(`${t.error}: ${e}`);return this.raw=t.state,u9(t.events)}viewOf(e){let t=c9(a9.viewFor(this.raw,e===`me`?`A`:`B`)),n=t.forbidOnMe!==null;return t.forbidOnMe=null,{view:t,forbidden:n}}},p9={suspicion:{easy:0,normal:.45,hard:.4},samples:8,margin:25,danger:160,set:[0,4,14,40,220,500],same:[0,.5,10,34,190,500],foe:1.05,card:.4,missing:4,sameInHand:1.5,forbid:3,forbidByThreat:45,trap:2.5,deck:.08},m9=(e,t)=>e.filter(e=>e===t).length,h9=e=>new Set(e).size,g9=e=>Math.max(...h6.map(t=>m9(e,t))),_9=e=>h6.reduce((t,n)=>m9(e,n)>m9(e,t)?n:t),eS=(e,t)=>e[Math.floor(t()*e.length)],tS=e=>h6.filter(t=>h9([...e,t])===5||m9(e,t)>=4);function nS(e){let t=h6.filter(t=>!e.includes(t)),n=_9(e);return[...new Set([...t.length<=2?t:[],...m9(e,n)>=3?[n]:[],...t,n,...h6])]}function rS(e,t,n=Math.random){if(t.view.pending)return`choose;${function(e,t,n){let{me:r,foe:i}=t,{kind:a,options:o}=t.pending,s=e=>Math.max(0,o.map(e=>e.letter).lastIndexOf(e));switch(a){case`FORBID_LETTER`:return s(e===`easy`?i.space.length?_9(i.space):eS(h6,n):i.space.length?nS(i.space)[n()<.75?0:1]:eS(h6,n));case`RECOVER_LETTER`:return e===`easy`?o.length-1:s(nS(r.space).find(e=>o.some(t=>t.letter===e)));case`STEAL_TARGET`:{if(e===`easy`)return o.length-1;let t=h9(i.space)>=4&&h6.find(e=>m9(i.space,e)===1);return s(g9(i.space)>=4?_9(i.space):t||_9(i.space))}case`TRAP_DISCARD`:{if(e===`easy`)return Math.floor(n()*o.length);let t=nS(r.space),i=e=>t.indexOf(e)*10+m9(r.hand,e);return s(r.hand.reduce((e,t)=>i(t)>i(e)?t:e))}}}(e,t.view,n)}`;let{hand:r,space:i}=t.view.me,a=t.forbidden&&n()<p9.suspicion[e]?nS(i)[0]:null,o=e===`easy`?iS(t.view):aS(t.view,a,n);return`play;${e===`hard`?oS(t,o,a,n):Math.max(0,r.indexOf(o))}`}function iS({me:e,foe:t}){let n=t=>e.hand.includes(t);return t.space.length&&n(`S`)?`S`:e.discard.length&&n(`R`)?`R`:[`F`,`T`,`I`].find(n)??e.hand[0]}function aS({me:e,foe:t,forbidOnFoe:n},r,i){let a=t=>t!==r&&e.hand.includes(t),o=tS(e.space).find(a);if(o)return o;if(tS(t.space).length){if(t.space.length&&a(`S`))return`S`;if(a(`F`))return`F`}if(h9(e.space)>=3||g9(e.space)>=3){let t=nS(e.space).find(a);if(t)return t}return t.space.length&&a(`S`)?`S`:e.discard.length&&a(`R`)?`R`:!n&&a(`F`)?`F`:t.hand.length&&a(`T`)?`T`:a(`I`)?`I`:eS(e.hand.filter(a),i)??e.hand[0]}function oS({view:e,forbidden:t},n,r,i){let a=[...new Set(e.me.hand)],o=new Map(a.map(e=>[e,0]));for(let n=0;n<p9.samples;n++){let n=cS(e,i);t&&(n.forbidOnMe=r??eS(h6,i));let s=l9(n);for(let t of a)o.set(t,o.get(t)+sS(d9(s,`play;${e.me.hand.indexOf(t)}`)))}let s=a.reduce((e,t)=>o.get(t)>o.get(e)?t:e);return e.me.hand.indexOf((o.get(s)-o.get(n))/p9.samples>p9.margin?s:n)}function sS(e){let t=c9(e);return t.pending?.side===`me`&&t.pending.kind!==`FORBID_LETTER`&&t.pending.kind!==`TRAP_DISCARD`?Math.max(...t.pending.options.map((t,n)=>lS(c9(d9(e,`choose;${n}`))))):lS(t)}function cS(e,t){let n=structuredClone(e),r=(...e)=>{let n=h6.flatMap(t=>Array(Math.max(0,10-e.reduce((e,n)=>e+m9(n,t),0))).fill(t));for(let e=n.length-1;e>0;e--){let r=Math.floor(t()*(e+1));[n[e],n[r]]=[n[r],n[e]]}return n};n.me.deck=r(n.me.hand,n.me.space,n.me.discard).slice(0,n.me.deck.length);let i=r(n.foe.space,n.foe.discard);return n.foe.hand=i.slice(0,n.foe.hand.length),n.foe.deck=i.slice(n.foe.hand.length,n.foe.hand.length+n.foe.deck.length),n}function lS(e){if(e.winner)return e.winner===`me`?1e6:-1e6;let t=(e,t,n)=>p9.set[h9(e.space)]+p9.same[Math.min(5,g9(e.space))]+e.hand.length*p9.card+e.deck.length*p9.deck-n*p9.trap-(t?p9.forbid+p9.forbidByThreat*Math.max(h9(e.space),g9(e.space))/5:0),n=e.turn===`foe`&&tS(e.foe.space).some(t=>t!==e.forbidOnFoe&&e.foe.hand.includes(t)),r=_9(e.me.space),i=m9(e.me.space,r),a=e.me.hand.reduce((t,n)=>t+(e.me.space.includes(n)?0:p9.missing)+(n===r&&i>=2?p9.sameInHand*i:0),0);return(n?-p9.danger:0)+t(e.me,!!e.forbidOnMe,e.trapsOnMe)+a-p9.foe*t(e.foe,!!e.forbidOnFoe,e.trapsOnFoe)}async function uS(e,t,n,r){for(let i=t?f9.load(hx.get()):null;;i=null){let t=i??new f9(crypto.randomUUID());for(i?await e.restore(i.state):(await e.deal(t.events),await e.show(t.events.filter(e=>e.kind!==`DEAL`&&e.kind!==`START`)));!t.state.winner;){let r=t.state,i=t.acting===`me`;e.check(r),n||hx.set(t.save());let a=i&&!n?null:rS(px.level,t.viewOf(t.acting));!i&&!r.pending&&await e.think(Number(a.slice(5))),!i&&r.pending&&await Q(350);let o=a??(r.pending?`choose;${await e.askChoice(r.pending)}`:`play;${await e.askCard()}`),s=t.apply(o);n||(t.state.winner?hx.clear():hx.set(t.save())),await e.show(s)}await r(t.state.winner===`me`),n&&await Q(600)}}var dS=[[`easy`,`Лёгкий`],[`normal`,`Обычный`],[`hard`,`Сложный`]],fS=[[`F`,`Дракон`,`Запрети сопернику букву. Сыграет её — карта пропадёт.`],[`I`,`Олень`,`Возьми ещё одну карту из колоды.`],[`R`,`Феникс`,`Верни в руку карту из своего сброса.`],[`S`,`Пантера`,`Уничтожь карту на столе соперника.`],[`T`,`Кобра`,`В свой ход соперник сбросит карту из руки.`]],pS=class{act;root=document.createElement(`div`);gear=document.createElement(`button`);screen=`menu`;back=`menu`;again=()=>{};status=document.createElement(`p`);online=!1;constructor(e){this.act=e,this.root.id=`ui`,this.gear.id=`gear`,this.gear.ariaLabel=`Пауза и настройки`,this.gear.onclick=()=>{$(`choose`),this.act.pause(!0),this.show(`pause`)},document.body.append(this.root,this.gear);for(let e of[`panel`,`panel_wide`,`medal`,`slab`])new Image().src=`art/${e}.webp`;addEventListener(`keydown`,e=>{e.code!==`Escape`||e.target instanceof HTMLInputElement||(this.screen===`game`?this.gear.click():this.screen===`pause`?this.resume():this.screen===`settings`?this.show(`menu`):this.screen===`rules`&&this.show(this.back))})}place(e,t,n){Object.assign(this.gear.style,{left:`${e}px`,top:`${t}px`,width:`${n}px`,height:`${n}px`})}resume(){this.show(`game`),this.act.pause(!1)}show(e){this.screen=e,this.root.className=e,this.root.replaceChildren(),this.gear.hidden=e!==`game`,e===`menu`?this.main():e===`rules`?this.rules():e===`over`?this.finish():(e===`settings`||e===`pause`)&&this.panel(e)}custom(e){this.show(`net`),this.root.append(e)}button(e,t,n=!1){let r=document.createElement(`button`);return r.className=n?`slab main`:`slab`,r.textContent=e,r.onclick=()=>{$(`choose`),t()},r}main(){let e=Object.assign(new Image,{src:`art/logo.webp`,alt:`F!RST`,className:`logo`}),t=document.createElement(`nav`),n=!!f9.load(hx.get());n&&t.append(this.button(`Продолжить`,()=>this.begin(!0),!0)),t.append(this.button(n?`Новая партия`:`Играть`,()=>this.begin(!1),!n),this.button(`Играть по сети`,()=>this.act.online()),this.button(`Как играть`,()=>this.learn(`menu`)),this.button(`Настройки`,()=>this.show(`settings`))),this.root.append(e,t)}learn(e){this.back=e,this.show(`rules`)}rules(){let e=document.createElement(`section`),t=document.createElement(`h1`),n=document.createElement(`p`),r=document.createElement(`p`),i=document.createElement(`ul`),a=document.createElement(`p`),o=document.createElement(`footer`);e.className=`tablet`,t.textContent=`Как играть`,n.className=`goal`,n.textContent=`Первым собери на столе F,\xA0I,\xA0R,\xA0S,\xA0T в любом порядке или пять одинаковых букв.`,r.textContent=`Каждый ход клади одну карту. Она остаётся на столе и сразу действует:`;for(let[e,t,n]of fS){let r=document.createElement(`li`),a=document.createElement(`b`),o=document.createElement(`span`);a.textContent=t,o.append(a,n),r.append(Object.assign(new Image,{src:`art/card_${e}.webp`,alt:e}),o),i.append(r)}a.textContent=`В руке не больше семи карт. Кончилась колода — проигрыш.`,o.append(this.button(`Понятно`,()=>this.show(this.back),!0)),e.append(t,n,r,i,a,o),this.root.append(e)}over(e){this.again=e,this.status.textContent=``,this.show(`over`)}say(e,t=!1){this.status.textContent=e;let n=this.root.querySelector(`.main`);this.screen===`over`&&n&&(n.disabled=t)}finish(){let e=document.createElement(`nav`);e.append(this.button(`Ещё раз`,()=>{this.online||this.show(`game`),this.again()},!0),this.button(`В меню`,()=>{this.act.leave(),this.show(`menu`)})),this.status.className=`status`,this.root.append(this.status,e)}begin(e){this.show(`game`),this.act.start(e)}panel(e){let t=document.createElement(`section`),n=document.createElement(`h1`);t.className=`tablet`,n.textContent=e===`pause`?`Пауза`:`Настройки`;let r=document.createElement(`div`);r.className=`levels`,r.setAttribute(`role`,`radiogroup`),r.ariaLabel=`Соперник`;for(let[e,t]of dS){let n=document.createElement(`button`);n.textContent=t,n.setAttribute(`role`,`radio`),n.ariaChecked=String(px.level===e),n.onclick=()=>{px.level=e,mx(),$(`choose`);for(let e of r.children)e.ariaChecked=String(e===n)},r.append(n)}t.append(n),this.online?t.append(this.surrender()):t.append(this.row(`Соперник`,r)),t.append(this.row(`Звук`,this.slider(`sound`)),this.row(`Музыка`,this.slider(`music`)));let i=document.createElement(`footer`);e===`pause`?i.append(this.button(`Вернуться`,()=>this.resume(),!0),this.button(`Как играть`,()=>this.learn(`pause`)),...this.online?[]:[this.button(`В меню`,()=>{this.act.leave(),this.show(`menu`)})]):i.append(this.button(`Готово`,()=>this.show(`menu`),!0)),t.append(i),this.root.append(t)}surrender(){let e=document.createElement(`button`),t=this.row(`Партия идёт, время не стоит`,e),n=!1;return e.className=`plain`,e.textContent=`Сдаться`,e.onclick=()=>{$(`choose`),n?(this.resume(),this.act.surrender()):(n=!0,e.textContent=`Точно сдаться?`)},t}row(e,t){let n=document.createElement(`div`),r=document.createElement(`span`);return n.className=`row`,r.textContent=e,n.append(r,t),n}slider(e){let t=document.createElement(`input`);t.type=`range`,t.min=`0`,t.max=`1`,t.step=`0.05`,t.value=String(px[e]),t.ariaLabel=e===`sound`?`Громкость звука`:`Громкость музыки`;let n=()=>t.style.setProperty(`--v`,`${t.value*100}%`);return n(),t.oninput=()=>{px[e]=+t.value,n(),i7(),mx()},t.onchange=()=>{e===`sound`&&$(`land`,0,.7)},t}},mS=`https://first-game-api.vercel.app`,hS=`https://zugfqmlvohvxqdfbmiee.supabase.co`,gS=`sb_publishable_PninOTHDbXfn-x60uKmYNw_8P_qtzJ9`,_S=`reborn.net`,eC=class extends Error{code;constructor(e){super(e),this.code=e}},tC={access:``,refresh:``,until:0,name:``,...(()=>{try{return JSON.parse(localStorage.getItem(_S)??`{}`)}catch{return{}}})()},nC=()=>localStorage.setItem(_S,JSON.stringify(tC)),rC=()=>tC.name,iC=()=>JSON.parse(atob(tC.access.split(`.`)[1].replaceAll(`-`,`+`).replaceAll(`_`,`/`))).sub;async function aC(e,t,n){let r;try{r=await fetch(e,{method:t===void 0?`GET`:`POST`,headers:{"Content-Type":`application/json`,...n},body:t===void 0?void 0:JSON.stringify(t),signal:AbortSignal.timeout(12e3)})}catch{throw new eC(`offline`)}let i=await r.json().catch(()=>({}));if(!r.ok)throw new eC(i.error??(r.status>=500?`server_error`:String(r.status)));return i}var oC=null;function sC(){return oC??=(async()=>{let e=async(e,t)=>{let n=await aC(`${hS}/auth/v1/${e}`,t,{apikey:gS});Object.assign(tC,{access:n.access_token,refresh:n.refresh_token,until:Date.now()+n.expires_in*1e3}),nC()};if(tC.refresh)try{return await e(`token?grant_type=refresh_token`,{refresh_token:tC.refresh})}catch(e){if(e.code===`offline`||e.code===`server_error`)throw e}await e(`signup`,{})})().finally(()=>{oC=null})}async function cC(e,t){tC.until<Date.now()+6e4&&await sC();let n=()=>aC(`${mS}/api/${e}`,t,{Authorization:`Bearer ${tC.access}`});try{return await n()}catch(e){if(e.code!==`unauthorized`)throw e;return await sC(),n()}}async function lC(e){await cC(`profile`,{nickname:e}),tC.name=e,nC()}var uC=class e{view;stopped=!1;offline=!1;skew=0;live=!1;timer;close;polled=Date.now();claimed=0;busy=!1;seenEmote;sleepers=new Set;onEmote=()=>{};onNote=()=>{};onOffline=()=>{};onNews=()=>{};static async current(t=!1){let{match:n}=await cC(`matches/current`);return n&&(t||n.status===`playing`)?new e(n):null}id;foe;constructor(e){this.view=e,this.id=e.matchId,this.foe=e.opponent??`Соперник`,this.seenEmote=e.note?.at??0,this.clock(e),this.close=function(e,t){let n=null,r=!1,i=0,a=0,o=0,s=(e,t,r)=>n?.readyState===1&&n.send(JSON.stringify({topic:e,event:t,payload:r,ref:String(++a)})),c=()=>{n=new WebSocket(`${hS.replace(`http`,`ws`)}/realtime/v1/websocket?apikey=${gS}&vsn=1.0.0`),n.onopen=()=>s(`realtime:match`,`phx_join`,{config:{postgres_changes:[{event:`*`,schema:`public`,table:`match_views`,filter:`player_id=eq.${iC()}`}]},access_token:tC.access}),n.onmessage=r=>{let a=JSON.parse(r.data);a.event===`phx_reply`&&a.topic===`realtime:match`?a.payload.status!==`ok`&&n?.close():a.event===`system`&&a.payload.status===`ok`&&a.payload.extension===`postgres_changes`?(i=0,t(!0)):a.event===`postgres_changes`&&a.payload.data?.record?e(a.payload.data.record):a.event===`system`&&a.payload.status===`error`&&n?.close()},n.onclose=()=>{t(!1),r||(o=window.setTimeout(()=>{tC.until<Date.now()+6e4?sC().then(c,c):c()},Math.min(2e4,1e3*2**i++)))}};c();let l=window.setInterval(()=>s(`phoenix`,`heartbeat`,{}),25e3);return()=>{r=!0,clearInterval(l),clearTimeout(o),n?.close()}}(e=>{e.match_id===this.id&&this.accept({...e,matchId:this.id})},e=>{this.live=e,e&&this.refresh()}),this.timer=window.setInterval(()=>this.tick(),1e3),document.addEventListener(`visibilitychange`,this.wake),addEventListener(`offline`,this.wake),addEventListener(`online`,this.wake)}wake=()=>{document.hidden||this.refresh()};stop(){this.stopped=!0,clearInterval(this.timer),this.close(),document.removeEventListener(`visibilitychange`,this.wake),removeEventListener(`offline`,this.wake),removeEventListener(`online`,this.wake),this.rouse()}get over(){return this.view.state.split(`
`)[7]!==``}left(){return(Date.parse(this.view.deadline)-Date.now()-this.skew)/1e3}clock(e){e.now&&(this.skew=Date.parse(e.now)-Date.now())}accept(e){if(this.stopped)return;this.clock(e);let t=e.note??this.view.note,n=e.version>this.view.version;n?this.view={...this.view,...e,note:t}:Object.assign(this.view,{note:t,deadline:e.version===this.view.version&&e.deadline?e.deadline:this.view.deadline}),t.at&&t.at>this.seenEmote&&(this.seenEmote=t.at,this.onEmote(t.emote)),this.onNote(t),n&&(this.onNews(),this.rouse())}rouse(){let e=[...this.sleepers];this.sleepers.clear();for(let t of e)t()}newer(e){return this.stopped||this.view.version>e?Promise.resolve():new Promise(e=>this.sleepers.add(e))}mark(e){e!==this.offline&&!this.stopped&&(this.offline=e,this.onOffline(e))}async refresh(){if(!(this.busy||this.stopped)){this.busy=!0,this.polled=Date.now();try{this.accept(await cC(`matches/${this.id}`)),this.mark(!1)}catch(e){e.code===`offline`&&this.mark(!0)}finally{this.busy=!1}}}tick(){Date.now()-this.polled>(this.live&&!this.offline?1e4:2e3)&&this.refresh(),!this.over&&this.left()<-1.5&&Date.now()-this.claimed>3e3&&(this.claimed=Date.now(),this.post(`claim-timeout`).catch(()=>0))}async post(e,t={}){let n=await cC(`matches/${this.id}/${e}`,t);return this.mark(!1),n.version!==void 0&&this.accept(n),n}async command(e,t,n){for(;!this.stopped&&this.view.version===n;)try{await this.post(`command`,{version:n,kind:e,index:t});return}catch(e){let{code:t}=e;if(t===`offline`||t===`server_error`)this.mark(t===`offline`),await new Promise(e=>setTimeout(e,1500)),await this.refresh();else{await this.refresh();return}}}surrender(){return this.post(`surrender`)}emote(e){this.post(`emote`,{n:e}).catch(()=>0)}leave(){cC(`matches/${this.id}/leave`,{}).catch(()=>0)}async rematch(){return(await cC(`matches/${this.id}/rematch`,{})).matchId}};async function dC(e,t,n){let r=-1,i=async()=>{let n=t.view,i=n.recent.filter(e=>e.v>r),a=i.length===n.version-r;if(r<0&&n.version===0&&a){let t=u9(i[0].e);await e.deal(t),await e.show(t.filter(e=>e.kind!==`DEAL`&&e.kind!==`START`))}else if(r<0||!a)await e.restore(c9(n.state));else for(let t of i)await e.show(u9(t.e));r=n.version,e.check(c9(n.state))};for(t.onNews=(()=>e.withdraw());!t.stopped;){if(t.view.version>r){await i();continue}let a=c9(t.view.state);if(a.winner)return a.winner===`me`;if((a.pending?.side??a.turn)===`me`){let i=a.pending?`choose`:`play`,o=r,s;if(n){let e=a.forbidOnMe!==null;await Q(300),s=+rS(px.level,{view:{...a,forbidOnMe:null},forbidden:e}).split(`;`)[1]}else s=await(a.pending?e.askChoice(a.pending):e.askCard());if(s<0||t.stopped)continue;n||i!==`play`&&a.pending.kind!==`TRAP_DISCARD`||e.hold(s),await t.command(i,s,o),t.view.version===o&&e.release()}else await Promise.race([t.newer(r),Q(2600+Math.random()*2600)]),t.view.version===r&&!t.stopped&&!a.pending&&await e.think(-1)}return null}var fC=[[`laugh`,`Смех`],[`sly`,`Насмешка`],[`wow`,`Удивление`],[`rage`,`Злость`],[`cry`,`Плач`],[`honor`,`Уважение`]],pC=3e3,mC=2300,hC=e=>Object.assign(new Image,{src:`art/mask_${fC[e][0]}.webp`,alt:fC[e][1]}),gC=class{toScreen;root=document.createElement(`div`);name=document.createElement(`div`);face=document.createElement(`button`);fan=document.createElement(`div`);net=null;constructor(e){this.toScreen=e,this.root.id=`hud`,this.root.hidden=!0,this.name.className=`foe`,this.face.className=`face`,this.face.ariaLabel=`Показать эмоцию`,this.fan.className=`fan`,this.fan.hidden=!0,this.face.append(hC(0)),this.fan.append(...fC.map(([,e],t)=>{let n=document.createElement(`button`);return n.ariaLabel=e,n.append(hC(t)),n.onclick=()=>{this.fan.hidden=!0,this.send(t)},n})),this.face.onclick=()=>{$(`choose`),this.fan.hidden=!this.fan.hidden},addEventListener(`pointerdown`,e=>{this.root.contains(e.target)||(this.fan.hidden=!0)}),this.root.append(this.name,this.face,this.fan),document.body.append(this.root)}open(e){this.net=e,this.root.hidden=!1,this.fan.hidden=!0,this.face.disabled=!1,this.name.textContent=e.foe,this.name.classList.remove(`off`),this.place(),e.onEmote=e=>this.pop(`foe`,e),e.onOffline=t=>{this.name.classList.toggle(`off`,t),this.name.textContent=t?`Связь пропала, ищу…`:e.foe}}close(){this.net=null,this.root.hidden=!0;for(let e of this.root.querySelectorAll(`.pop`))e.remove()}place(){let e=(e,[t,n],r)=>{let[i,a,o]=this.toScreen(t,n);return Object.assign(e.style,{left:`${i}px`,top:`${a}px`,...r?{width:`${r*o}px`,height:`${r*o}px`}:{}}),o},{name:t,face:n,maskSize:r}=Z.hud,i=e(this.name,t);this.name.style.fontSize=`${Math.max(13,40*i)}px`,e(this.face,n,Math.max(92,44/i)),e(this.fan,n),this.fan.style.setProperty(`--m`,`${Math.max(140*i,52)}px`),this.fan.classList.toggle(`left`,n[0]>Z.w/2);for(let t of this.root.querySelectorAll(`.pop`))e(t,Z.hud.mask[t.dataset.side],r)}send(e){this.net?.emote(e),this.pop(`me`,e),this.face.disabled=!0,setTimeout(()=>{this.face.disabled=!1},pC)}pop(e,t){this.root.querySelector(`.pop[data-side=${e}]`)?.remove();let n=document.createElement(`div`);n.className=`pop`,n.dataset.side=e,n.append(hC(t)),this.root.append(n),this.place(),$(`land`,-300,.55),setTimeout(()=>n.remove(),mC)}},_C={offline:`Нет связи с сервером. Проверь интернет.`,server_error:`Сервер сейчас не отвечает. Попробуй чуть позже.`,room_not_found:`Этот стол уже занят или закрыт.`,room_full:`За этим столом уже играют.`,wrong_password:`Пароль не подошёл.`,too_many_tries:`Слишком много попыток. Подожди десять минут.`,own_room:`Это твой собственный стол.`},ew=e=>_C[e.code]??_C.server_error,tw=(e,t=``,n=``)=>{let r=document.createElement(e);return r.className=t,r.textContent=n,r},nw=class{menu;play;timer=0;turn=0;room=null;constructor(e,t){this.menu=e,this.play=t}page(e,...t){clearInterval(this.timer);let n=tw(`section`,`tablet`),r=tw(`footer`);return n.append(tw(`h1`,``,e),...t,r),this.menu.custom(n),{foot:r,turn:++this.turn}}every(e,t){t(),this.timer=window.setInterval(t,e)}close(){clearInterval(this.timer),this.turn++,this.room&&cC(`rooms/${this.room}/leave`,{}).catch(()=>0),this.room=null}exit(){this.close(),this.menu.show(`menu`)}async open(){if(!rC())return this.name(()=>void this.open());let{foot:e,turn:t}=this.page(`Игра по сети`,tw(`p`,`say`,`Соединяемся…`));e.append(this.menu.button(`Назад`,()=>this.exit()));try{await lC(rC());let e=await uC.current();if(t!==this.turn)return e?.stop();e?this.play(e):this.tables()}catch(e){t===this.turn&&this.trouble(ew(e),()=>void this.open())}}trouble(e,t){this.page(`Игра по сети`,tw(`p`,`say`,e)).foot.append(this.menu.button(`Ещё раз`,t,!0),this.menu.button(`В меню`,()=>this.exit()))}field(e,t,n){let r=tw(`label`,`row`),i=tw(`input`,`text`);return i.type=`text`,i.maxLength=n,i.value=t,i.autocomplete=`off`,i.spellcheck=!1,i.enterKeyHint=`done`,r.append(tw(`span`,``,e),i),{l:r,i}}name(e){let{l:t,i:n}=this.field(`Как тебя зовут? Имя увидит соперник`,rC(),16),r=tw(`p`,`say small`),{foot:i}=this.page(`Твоё имя`,t,r),a=async()=>{let t=n.value.trim();if(t.length<2)r.textContent=`Нужно хотя бы две буквы.`;else{n.blur(),r.textContent=`Запоминаю…`;try{await lC(t),e()}catch(e){r.textContent=ew(e)}}};n.onkeydown=e=>{e.key===`Enter`&&a()},i.append(this.menu.button(`Готово`,()=>void a(),!0),this.menu.button(`Назад`,()=>rC()?e():this.exit()))}tables(e=``){let t=tw(`button`,`who`,`${rC()} · изменить имя`),n=tw(`ul`,`tables`),r=tw(`p`,`say small`,e);t.onclick=()=>this.name(()=>this.tables());let{foot:i,turn:a}=this.page(`Столы`,t,n,r),o=``,s=e=>{let t=JSON.stringify(e);t!==o&&(o=t,n.replaceChildren(...e.map(e=>{let t=tw(`li`),n=tw(`button`);return n.append(tw(`b`,``,e.name),tw(`span`,``,`${e.host??`Игрок`}${e.hasPassword?` · нужен пароль`:``}`)),n.onclick=()=>e.hasPassword?this.locked(e):void this.join(e),t.append(n),t})),e.length||n.append(tw(`li`,`none`,`Свободных столов пока нет. Открой свой или ищи случайного соперника.`)))};this.every(3e3,()=>void cC(`rooms`).then(({rooms:e})=>{a===this.turn&&(s(e),r.dataset.off&&(r.textContent=``,delete r.dataset.off))},e=>{a===this.turn&&(r.textContent=ew(e),r.dataset.off=`1`)})),i.append(this.menu.button(`Случайный соперник`,()=>void this.quick(),!0),this.menu.button(`Открыть стол`,()=>this.create()),this.menu.button(`В меню`,()=>this.exit()))}async join(e,t){let{turn:n}=this.page(e.name,tw(`p`,`say`,`Садимся за стол…`));try{await cC(`rooms/join`,{roomId:e.id,password:t}),await this.begin(n)}catch(t){if(n!==this.turn)return;t.code===`wrong_password`?this.locked(e,ew(t)):this.tables(ew(t))}}locked(e,t=``){let{l:n,i:r}=this.field(`Пароль стола`,``,32),{foot:i}=this.page(e.name,n,tw(`p`,`say small`,t)),a=()=>{r.value&&(r.blur(),this.join(e,r.value))};r.onkeydown=e=>{e.key===`Enter`&&a()},i.append(this.menu.button(`Сесть`,a,!0),this.menu.button(`Назад`,()=>this.tables()))}create(){let e=this.field(`Название стола`,`Стол: ${rC()}`,24),t=this.field(`Пароль, если нужен`,``,32),n=tw(`p`,`say small`),{foot:r,turn:i}=this.page(`Свой стол`,e.l,t.l,n),a=async()=>{try{let n=await cC(`rooms`,{name:e.i.value.trim()||`Стол: ${rC()}`,password:t.i.value||null});i===this.turn?this.await(n.id,e.i.value.trim(),`Стол открыт. Ждём, кто сядет напротив…`):cC(`rooms/${n.id}/leave`,{}).catch(()=>0)}catch(e){n.textContent=ew(e)}};r.append(this.menu.button(`Открыть`,()=>void a(),!0),this.menu.button(`Назад`,()=>this.tables()))}async quick(){let{turn:e}=this.page(`Случайный соперник`,tw(`p`,`say`,`Ищем соперника…`));try{let t=await cC(`rooms/quick`,{});t.matchId?await this.begin(e):e===this.turn&&this.await(t.roomId,`Случайный соперник`,`Ищем соперника. Экран не закрывай…`)}catch(t){e===this.turn&&this.tables(ew(t))}}await(e,t,n){this.room=e;let{foot:r,turn:i}=this.page(t,tw(`div`,`sun`),tw(`p`,`say`,n));this.every(2e3,()=>void cC(`rooms/${e}`).then(e=>{i===this.turn&&(e.matchId?(this.room=null,this.begin(i).catch(()=>0)):e.status===`closed`&&(this.room=null,this.tables(`Стол закрылся. Попробуй ещё раз.`)))},()=>0)),r.append(this.menu.button(`Отмена`,()=>{cC(`rooms/${e}/leave`,{}).catch(()=>0),this.room=null,this.tables()}))}async begin(e){let t=await uC.current();if(e!==this.turn)return t?.stop();if(!t)throw new eC(`server_error`);this.close(),this.play(t)}},rw=document.getElementById(`load`);function iw(e){let t=document.createElement(`p`),n=document.createElement(`button`);throw t.textContent=e,n.textContent=`Попробовать ещё раз`,n.onclick=()=>location.reload(),rw.querySelector(`i`)?.remove(),rw.append(t,n),Error(e)}var aw=(()=>{try{return new m6({antialias:!0,powerPreference:`high-performance`})}catch{return iw(`Браузер не смог включить графику. Открой игру в Safari или Chrome.`)}})();aw.setPixelRatio(Math.min(2,devicePixelRatio)),document.body.append(aw.domElement),await async function(e,t){let n=new _m,r=[...sb,...cb],i=0;await Promise.all(r.map(async a=>{let o=await n.loadAsync(`art/${a}.webp`);o.colorSpace=cb.includes(a)?``:L,o.anisotropy=e,lb.set(a,o),t(++i/r.length)})),lb.set(`shadow`,function(){let e=document.createElement(`canvas`);e.width=128,e.height=176;let t=e.getContext(`2d`),n=t.createImageData(128,176);for(let e=0;e<176;e++)for(let t=0;t<128;t++){let r=Math.max(0,Math.abs(t-63.5)-34),i=Math.max(0,Math.abs(e-87.5)-58),a=Math.max(0,1-Math.hypot(r,i)/29);n.data[(e*128+t)*4+3]=255*a*a*(3-2*a)}return t.putImageData(n,0,0),new lf(e)}()),lb.set(`aura`,db(192,252,(e,t)=>{let n=Math.hypot(Math.max(0,Math.abs(e-96)-56),Math.max(0,Math.abs(t-126)-86));return n<1?.16:Math.max(0,1-n/38)**2.2})),lb.set(`pool`,db(128,128,(e,t)=>Math.max(0,1-Math.hypot(e-64,t-64)/63)**2))}(Math.min(4,aw.capabilities.getMaxAnisotropy()),e=>rw.style.setProperty(`--p`,String(e))).catch(()=>iw(`Игра не загрузилась. Проверь интернет.`));var ow=new ix,sw=new f8(ow.scene),cw=new n9(ow,sw),lw=new URLSearchParams(location.search),uw=lw.has(`film`),dw=lw.has(`auto`),fw=[];lw.has(`ai`)&&(px.level=lw.get(`ai`));var pw=!1,mw=!1,hw=0,gw=e=>{pw=mw=!1,ow.menu.t=0,uS(cw,e,dw,e=>(fw.push(e),new Promise(e=>{dw?e():iT.over(e)})))},_w=null,eT=()=>{_w?.over&&_w.leave(),_w?.stop(),_w=null,iT.online=!1,ow.fuse=null,aT.close()},tT={TIMEOUT:[`Соперник не успел сходить`,`Время на ход вышло`],SURRENDER:[`Соперник сдался`,`Партия сдана`]};async function nT(e){for(let t=e;t;){_w=t;let e=t;pw=mw=!1,iT.online=!0,iT.show(`game`),ow.menu.t=0,n7(`game`),aT.open(e);let n=await dC(cw,e,!1);if(n===null)return;fw.push(n);let r=tT[e.view.state.split(`
`)[7].split(`;`)[1]]?.[+!n]??``,i=await new Promise(t=>{let n=!1,i=()=>{let{left:i,rematch:a,next:o}=e.view.note;if(o)return t(o);i?iT.say(`Соперник ушёл`,!0):n?iT.say(`Ждём ответа: ${e.foe}`,!0):a?iT.say(`${e.foe} зовёт сыграть ещё раз`):iT.say(r)};iT.over(()=>{n=!0,i(),e.rematch().then(e=>{e&&t(e)},e=>{n=!1,iT.say(ew(e))})}),e.onNote=i,i(),e.refresh()});if(_w!==e)return;e.stop(),aT.close();for(let n=0;n<5&&(t=await uC.current(!0).catch(()=>null),t?.id!==i&&_w===e);n++)t?.stop(),t=null,await new Promise(e=>setTimeout(e,700));if(_w!==e){t?.stop();return}t||(eT(),rT(),iT.show(`menu`))}}var rT=()=>{gb(),cw.clear(),pw=mw=!1,ow.menu.t=1,n7(`menu`)},iT=new pS({start:gw,online:()=>void oT.open(),surrender:()=>{_w?.surrender().catch(()=>_w?.refresh())},pause:e=>{pw=e&&!_w,mw=e},leave:()=>{eT(),rT()}}),aT=new gC((e,t)=>{let n=innerHeight/Math.max(Z.h,Z.w*innerHeight/innerWidth);return[innerWidth/2+tx(e)*n,innerHeight/2-nx(t)*n,n]}),oT=new nw(iT,e=>{gb(),cw.clear(),nT(e)});function sT(){aw.setSize(innerWidth,innerHeight),ow.resize(innerWidth/innerHeight)&&cw.relayout(),sw.resize(innerHeight*aw.getPixelRatio(),ow.camera.fov);let e=innerHeight/Math.max(Z.h,Z.w*innerHeight/innerWidth);iT.place(innerWidth/2+tx(Z.gear[0])*e,innerHeight/2-nx(Z.gear[1])*e,Math.max(40,92*e)),aT.place()}addEventListener(`pagehide`,()=>{_w||oT.close()}),addEventListener(`resize`,sT),sT();var cT=new mg,lT=new ul(new K(0,0,1),0),uT=new K;function dT(e){return cT.setFromCamera(new G(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),ow.camera),cT.ray.intersectPlane(lT,uT),uT}var fT=e=>e.target===aw.domElement&&!pw&&!mw&&ow.menu.t===0;addEventListener(`pointermove`,e=>{if(!fT(e))return;let t=dT(e);cw.point(t.x,t.y)});for(let e of[`touchend`,`mousedown`,`click`,`keydown`])addEventListener(e,()=>void f5(),{capture:!0});document.addEventListener(`visibilitychange`,()=>function(e){o5&&(e?(g5?.el.pause(),o5.suspend()):(o5.resume(),g5&&g5.el.play().catch(()=>0)))}(document.hidden)),addEventListener(`pointerdown`,e=>{if(!fT(e))return;let t=dT(e);cw.point(t.x,t.y)}),addEventListener(`pointerup`,e=>{if(!fT(e))return;let t=dT(e);cw.tap(t.x,t.y)}),addEventListener(`keydown`,e=>{e.code===`KeyM`&&!(e.target instanceof HTMLInputElement)&&(d5=!d5,localStorage.setItem(`reborn.muted`,d5?`1`:`0`),o5&&s5.gain.setTargetAtTime(+!d5,o5.currentTime,.05))});var pT=0,mT=0,hT=0,gT=performance.now(),_T=[];function eE(e){if(pT+=e/1e3,mT++,_w&&!_w.over){let e=_w.left(),t=_w.view.state.split(`
`),n=(t[6].split(`;`)[0]||t[3].split(`;`)[0])===`YOU`;ow.fuse={k:Math.max(0,Math.min(1,e/60)),mine:n},n&&e<10&&e>0&&Math.ceil(e)!==hw&&(hw=Math.ceil(e),$(`choose`,0,.35))}else ow.fuse=null;fb+=e;for(let e=mb.length-1;e>=0;e--){let t=mb[e],n=Math.min(1,(fb-t.from)/t.ms);t.run(n),n===1&&(mb.splice(e,1),t.done())}for(let e=pb.length-1;e>=0;e--)fb>=pb[e].at&&pb.splice(e,1)[0].done();for(let t=0;t<4;t++){let t=e/4e3;ow.step(t,pT),cw.step(t,ow.dim.v)}sw.step(e/1e3,pT),cw.glowStep(e/1e3,pT),aw.render(ow.scene,ow.camera),hT=Math.max(hT,aw.info.render.calls)}window.__GAME__={ready:!0,table:cw,frame:eE,games:fw},uw||aw.setAnimationLoop(e=>{let t=Math.max(0,e-gT);if(gT=e,mT>60&&(_T.push(t),_T.length>240&&_T.shift()),eE(pw?0:Math.min(50,t)),mT%30==0){let e=[..._T].sort((e,t)=>e-t);window.__metrics={frames:mT,medianMs:e[e.length>>1],p99Ms:e[Math.floor(e.length*.99)],maxDrawCalls:hT,ratio:aw.getPixelRatio()},_T.length===240&&e[120]>36&&aw.getPixelRatio()>1&&(aw.setPixelRatio(Math.max(1,aw.getPixelRatio()-.25)),sT(),_T.length=0)}}),uw?rw.remove():(rw.style.opacity=`0`,rw.style.pointerEvents=`none`,setTimeout(()=>rw.remove(),600)),uw||dw?(ow.menu.set(0),iT.show(`game`),gw(!1)):iT.show(`menu`);