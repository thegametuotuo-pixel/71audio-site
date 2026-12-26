import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./react-DlmbjZJV.js";import{r as n}from"./track-BQdlUnsy.js";import{i as r}from"./WorldClan-e0FHEynD.js";import{n as i}from"./index-DBaBUYYW.js";var a=e(t(),1),o=1e3,s=1001,c=1002,l=1003,u=1004,d=1005,f=1006,p=1007,m=1008,h=1009,g=1010,_=1011,v=1012,y=1013,b=1014,x=1015,S=1016,C=1017,w=1018,T=1020,E=35902,D=35899,O=1021,k=1022,A=1023,j=1026,M=1027,N=1028,P=1029,ee=1030,te=1031,ne=1033,F=33776,re=33777,ie=33778,ae=33779,oe=35840,se=35841,I=35842,ce=35843,le=36196,ue=37492,de=37496,fe=37488,pe=37489,me=37490,he=37491,ge=37808,_e=37809,ve=37810,ye=37811,be=37812,xe=37813,Se=37814,Ce=37815,we=37816,Te=37817,Ee=37818,De=37819,Oe=37820,ke=37821,Ae=36492,je=36494,Me=36495,L=36283,Ne=36284,Pe=36285,Fe=36286,R=2300,Ie=2301,z=2302,B=2303,Le=2400,Re=2401,ze=2402,Be=3200,Ve=`srgb`,He=`srgb-linear`,Ue=`linear`,We=`srgb`,Ge=7680,Ke=35044,qe=2e3;function Je(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ye(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Xe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ze(){let e=Xe(`canvas`);return e.style.display=`block`,e}var Qe={};function $e(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function et(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=et(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tt(...e){let t=e.join(` `);t in Qe||(Qe[t]=!0,V(...e))}function nt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},it=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},at=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(at[e&255]+at[e>>8&255]+at[e>>16&255]+at[e>>24&255]+`-`+at[t&255]+at[t>>8&255]+`-`+at[t>>16&15|64]+at[t>>24&255]+`-`+at[n&63|128]+at[n>>8&255]+`-`+at[n>>16&255]+at[n>>24&255]+at[r&255]+at[r>>8&255]+at[r>>16&255]+at[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n){return(1-n)*e+n*t}function dt(e){return 2**Math.floor(Math.log2(e))}function ft(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ft(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_t.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_t.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gt.copy(this).projectOnVector(e),this.sub(gt)}reflect(e){return this.sub(gt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gt=new G,_t=new ht,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vt.makeScale(e,t)),this}rotate(e){return tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vt.makeRotation(-e)),this}translate(e,t){return tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vt=new K,yt=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bt=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xt(){let e={enabled:!0,workingColorSpace:He,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=St(e.r),e.g=St(e.g),e.b=St(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ct(e.r),e.g=Ct(e.g),e.b=Ct(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ue:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[He]:{primaries:t,whitePoint:r,transfer:Ue,toXYZ:yt,fromXYZ:bt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:r,transfer:We,toXYZ:yt,fromXYZ:bt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),e}var q=xt();function St(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ct(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wt,Tt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wt===void 0&&(wt=Xe(`canvas`)),wt.width=e.width,wt.height=e.height;let t=wt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Xe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=St(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(St(t[e]/255)*255):t[e]=St(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Et=0,Dt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ot(r[t].image)):e.push(Ot(r[t]))}else e=Ot(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var kt=0,At=new G,jt=class e extends it{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=s,i=s,a=f,o=m,c=A,l=h,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kt++}),this.uuid=ct(),this.name=``,this.source=new Dt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(At).x}get height(){return this.source.getSize(At).y}get depth(){return this.source.getSize(At).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case o:e.x-=Math.floor(e.x);break;case s:e.x=e.x<0?0:1;break;case c:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case o:e.y-=Math.floor(e.y);break;case s:e.y=e.y<0?0:1;break;case c:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null,jt.DEFAULT_MAPPING=300,jt.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nt=class extends it{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:f,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new jt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:f,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Dt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pt=class extends Nt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ft=class extends jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},It=class extends jt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=l,this.minFilter=l,this.wrapR=s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Lt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Rt.setFromMatrixColumn(e,0).length(),i=1/Rt.setFromMatrixColumn(e,1).length(),a=1/Rt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bt,e,Vt)}lookAt(e,t,n){let r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Ht.crossVectors(n,Wt),Ht.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Ht.crossVectors(n,Wt)),Ht.normalize(),Ut.crossVectors(Wt,Ht),r[0]=Ht.x,r[4]=Ut.x,r[8]=Wt.x,r[1]=Ht.y,r[5]=Ut.y,r[9]=Wt.y,r[2]=Ht.z,r[6]=Ut.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Rt.set(r[0],r[1],r[2]).length(),o=Rt.set(r[4],r[5],r[6]).length(),s=Rt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),zt.copy(this);let c=1/a,l=1/o,u=1/s;return zt.elements[0]*=c,zt.elements[1]*=c,zt.elements[2]*=c,zt.elements[4]*=l,zt.elements[5]*=l,zt.elements[6]*=l,zt.elements[8]*=u,zt.elements[9]*=u,zt.elements[10]*=u,t.setFromRotationMatrix(zt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=qe,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=qe,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rt=new G,zt=new Lt,Bt=new G(0,0,0),Vt=new G(1,1,1),Ht=new G,Ut=new G,Wt=new G,Gt=new Lt,Kt=new ht,qt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kt.setFromEuler(this),this.setFromQuaternion(Kt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER=`XYZ`;var Jt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Yt=0,Xt=new G,Zt=new ht,Qt=new Lt,$t=new G,en=new G,tn=new G,nn=new ht,rn=new G(1,0,0),an=new G(0,1,0),on=new G(0,0,1),sn={type:`added`},cn={type:`removed`},ln={type:`childadded`,child:null},un={type:`childremoved`,child:null},dn=!0,fn=!0,pn=class e extends it{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yt++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new qt,r=new ht,i=new G(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lt},normalMatrix:{value:new K}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=dn,this.matrixWorldAutoUpdate=fn,this.matrixWorldNeedsUpdate=!1,this.layers=new Jt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.multiply(Zt),this}rotateOnWorldAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.premultiply(Zt),this}rotateX(e){return this.rotateOnAxis(rn,e)}rotateY(e){return this.rotateOnAxis(an,e)}rotateZ(e){return this.rotateOnAxis(on,e)}translateOnAxis(e,t){return Xt.copy(e).applyQuaternion(this.quaternion),this.position.add(Xt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rn,e)}translateY(e){return this.translateOnAxis(an,e)}translateZ(e){return this.translateOnAxis(on,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$t.copy(e):$t.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),en.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qt.lookAt(en,$t,this.up):Qt.lookAt($t,en,this.up),this.quaternion.setFromRotationMatrix(Qt),r&&(Qt.extractRotation(r.matrixWorld),Zt.setFromRotationMatrix(Qt),this.quaternion.premultiply(Zt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(H(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,e,tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,nn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),dn}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),dn=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fn=e}};pn.DEFAULT_UP=new G(0,1,0);var mn=class extends pn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hn={type:`move`},gn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_n={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},yn={h:0,s:0,l:0};function bn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var xn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ve){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=lt(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bn(i,r,e+1/3),this.g=bn(i,r,e),this.b=bn(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=Ve){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ve){let n=_n[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=St(e.r),this.g=St(e.g),this.b=St(e.b),this}copyLinearToSRGB(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ve){return q.workingToColorSpace(Sn.copy(this),e),Math.round(U(Sn.r*255,0,255))*65536+Math.round(U(Sn.g*255,0,255))*256+Math.round(U(Sn.b*255,0,255))}getHexString(e=Ve){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,r=Sn.g,i=Sn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Ve){q.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,r=Sn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vn),this.setHSL(vn.h+e,vn.s+t,vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vn),e.getHSL(yn),vn.s===0&&(vn.h=yn.h),yn.s===0&&(yn.h=vn.h);let n=ut(vn.h,yn.h,t),r=ut(vn.s,yn.s,t),i=ut(vn.l,yn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new xn;xn.NAMES=_n;var Cn=class extends pn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wn=new G,Tn=new G,En=new G,Dn=new G,On=new G,kn=new G,An=new G,jn=new G,Mn=new G,Nn=new G,Pn=new Mt,Fn=new Mt,In=new Mt,Ln=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wn.subVectors(e,t),r.cross(wn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wn.subVectors(r,t),Tn.subVectors(n,t),En.subVectors(e,t);let a=wn.dot(wn),o=wn.dot(Tn),s=wn.dot(En),c=Tn.dot(Tn),l=Tn.dot(En),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dn)!==null&&Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Dn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Dn.x),s.addScaledVector(a,Dn.y),s.addScaledVector(o,Dn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Pn.setScalar(0),Fn.setScalar(0),In.setScalar(0),Pn.fromBufferAttribute(e,t),Fn.fromBufferAttribute(e,n),In.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Pn,i.x),a.addScaledVector(Fn,i.y),a.addScaledVector(In,i.z),a}static isFrontFacing(e,t,n,r){return wn.subVectors(n,t),Tn.subVectors(e,t),wn.cross(Tn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),wn.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;On.subVectors(r,n),kn.subVectors(i,n),jn.subVectors(e,n);let s=On.dot(jn),c=kn.dot(jn);if(s<=0&&c<=0)return t.copy(n);Mn.subVectors(e,r);let l=On.dot(Mn),u=kn.dot(Mn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(On,a);Nn.subVectors(e,i);let f=On.dot(Nn),p=kn.dot(Nn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(kn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return An.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(An,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(On,a).addScaledVector(kn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rn=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Bn):Bn.fromBufferAttribute(r,t),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Vn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Vn.copy(e.boundingBox)),Vn.applyMatrix4(e.matrixWorld),this.union(Vn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Jn),Yn.subVectors(this.max,Jn),Hn.subVectors(e.a,Jn),Un.subVectors(e.b,Jn),Wn.subVectors(e.c,Jn),!$n(Qn,Hn,Un,Wn,Yn)))return!1;Gn.subVectors(Un,Hn),Kn.subVectors(Wn,Un),qn.subVectors(Hn,Wn);let t=[0,-Gn.z,Gn.y,0,-Kn.z,Kn.y,0,-qn.z,qn.y,Gn.z,0,-Gn.x,Kn.z,0,-Kn.x,qn.z,0,-qn.x,-Gn.y,Gn.x,0,-Kn.y,Kn.x,0,-qn.y,qn.x,0];return $n(t,Hn,Un,Wn,Yn)?(Xn.crossVectors(Gn,Kn),t=[Xn.x,Xn.y,Xn.z],$n(t,Hn,Un,Wn,Yn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zn=[new G,new G,new G,new G,new G,new G,new G,new G],Bn=new G,Vn=new Rn,Hn=new G,Un=new G,Wn=new G,Gn=new G,Kn=new G,qn=new G,Jn=new G,Yn=new G,Xn=new G,Zn=new G,Qn=[1,0,0,0,1,0,0,0,1];function $n(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Zn.fromArray(e,a);let o=i.x*Math.abs(Zn.x)+i.y*Math.abs(Zn.y)+i.z*Math.abs(Zn.z),s=t.dot(Zn),c=n.dot(Zn),l=r.dot(Zn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var er=new G,tr=new W,nr=0,rr=class extends it{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ke,this.updateRanges=[],this.gpuType=x,this.version=0,this._normalizationScale=e===void 0?void 0:ft(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXYZ(t,er.x,er.y,er.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyMatrix4(e),this.setXYZ(t,er.x,er.y,er.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.applyNormalMatrix(e),this.setXYZ(t,er.x,er.y,er.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)er.fromBufferAttribute(this,t),er.transformDirection(e),this.setXYZ(t,er.x,er.y,er.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mt(e,this.array):Math.round(e*t)}},ir=class extends rr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ar=class extends rr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},or=class extends rr{constructor(e,t,n){super(new Float32Array(e),t,n)}},sr=new Rn,cr=new G,lr=new G,ur=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(lr)),this.expandByPoint(cr.copy(e.center).sub(lr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dr=0,fr=new Lt,pr=new pn,mr=new G,hr=new Rn,gr=new Rn,_r=new G,vr=new G,yr=new G,br=class e extends it{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Je(e)?ar:ir)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fr.makeRotationFromQuaternion(e),this.applyMatrix4(fr),this}rotateX(e){return fr.makeRotationX(e),this.applyMatrix4(fr),this}rotateY(e){return fr.makeRotationY(e),this.applyMatrix4(fr),this}rotateZ(e){return fr.makeRotationZ(e),this.applyMatrix4(fr),this}translate(e,t,n){return fr.makeTranslation(e,t,n),this.applyMatrix4(fr),this}scale(e,t,n){return fr.makeScale(e,t,n),this.applyMatrix4(fr),this}lookAt(e){return pr.lookAt(e),pr.updateMatrix(),this.applyMatrix4(pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new or(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hr.setFromBufferAttribute(n),this.morphTargetsRelative?(vr.addVectors(this.boundingBox.min,hr.min),yr.addVectors(this.boundingBox.max,hr.max),this.boundingBox.expandByPoint(vr),this.boundingBox.expandByPoint(yr)):(this.boundingBox.expandByPoint(hr.min),this.boundingBox.expandByPoint(hr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(hr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gr.setFromBufferAttribute(n),this.morphTargetsRelative?(vr.addVectors(hr.min,gr.min),yr.addVectors(hr.max,gr.max),hr.expandByPoint(vr),hr.expandByPoint(yr)):(hr.expandByPoint(gr.min),hr.expandByPoint(gr.max))}hr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_r.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_r));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_r.fromBufferAttribute(a,t),o&&(mr.fromBufferAttribute(e,t),_r.add(mr)),r=Math.max(r,n.distanceToSquared(_r))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_r.fromBufferAttribute(e,t),_r.normalize(),e.setXYZ(t,_r.x,_r.y,_r.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rr(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xr=new G,Sr=new G,Cr=new K,wr=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xr.subVectors(n,t).cross(Sr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cr.getNormalMatrix(e),r=this.coplanarPoint(xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tr=0,Er=class extends it{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ge,this.stencilZFail=Ge,this.stencilZPass=Ge,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Dr=new G,Or=new G,kr=new G,Ar=new G,jr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dr.copy(this.origin).addScaledVector(this.direction,t),Dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Or.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(Or);let i=e.distanceTo(t)*.5,a=-this.direction.dot(kr),o=Ar.dot(this.direction),s=-Ar.dot(kr),c=Ar.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Or).addScaledVector(kr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Dr.subVectors(e.center,this.origin);let n=Dr.dot(this.direction),r=Dr.dot(Dr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Dr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,ne=T-P*D,F=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,oe=M-ee*N,se=ae*ie-oe*re,I=ne*oe-F*ae,ce=re*F-ie*ne;if(r){if(se<0||I<0||ce<0)return null}else if((se<0||I<0||ce<0)&&(se>0||I>0||ce>0))return null;let le=se+I+ce;if(le===0)return null;let ue=te*(se*D+I*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mr=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new xn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nr=new Lt,Pr=new jr,Fr=new ur,Ir=new G,Lr=new G,Rr=new G,zr=new G,Br=new G,Vr=new G,Hr=new G,Ur=new W,Wr=new W,Gr=new W,Kr=new Mt,qr=new Mt,Jr=new G,Yr=new G,Xr=class extends pn{constructor(e=new br,t=new Mr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){qr.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Kr.fromBufferAttribute(a[e],t),o?qr.addScaledVector(Kr,r):qr.addScaledVector(Kr.sub(n),r))}n.add(qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(i),Pr.copy(e.ray).recast(e.near),Fr.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Fr,Ir)===null||Pr.origin.distanceToSquared(Ir)>(e.far-e.near)**2)||(Nr.copy(i).invert(),Pr.copy(e.ray).applyMatrix4(Nr),(n.boundingBox===null||Pr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Qr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Qr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Qr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Qr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Zr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Yr.copy(s),Yr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Yr);return l<n.near||l>n.far?null:{distance:l,point:Yr.clone(),object:e}}function Qr(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Lr),e.getVertexAttribute(`position`,c,Rr),e.getVertexAttribute(`position`,l,zr);let u=Zr(e,t,n,r,Lr,Rr,zr,Jr);if(u){let t=new G;Ln.getBarycoord(Jr,Lr,Rr,zr,t),i&&(e.getVertexAttribute(`uv`,s,Ur),e.getVertexAttribute(`uv`,c,Wr),e.getVertexAttribute(`uv`,l,Gr),u.uv=new W().addScaledVector(Ur,t.x).addScaledVector(Wr,t.y).addScaledVector(Gr,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ur),e.getVertexAttribute(`uv1`,c,Wr),e.getVertexAttribute(`uv1`,l,Gr),u.uv1=new W().addScaledVector(Ur,t.x).addScaledVector(Wr,t.y).addScaledVector(Gr,t.z)),o&&(e.getVertexAttribute(`normal`,s,Br),e.getVertexAttribute(`normal`,c,Vr),e.getVertexAttribute(`normal`,l,Hr),u.normal=new G().addScaledVector(Br,t.x).addScaledVector(Vr,t.y).addScaledVector(Hr,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};Ln.getNormal(Lr,Rr,zr,n.normal),u.face=n,u.barycoord=t}return u}var $r=class extends jt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=l,u=l,d,f){super(null,a,o,s,c,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ei=new ur,ti=new W(.5,.5),ni=new G,ri=class{constructor(e=new wr,t=new wr,n=new wr,r=new wr,i=new wr,a=new wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qe,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){return ei.center.set(0,0,0),ei.radius=.7071067811865476+ti.distanceTo(e.center),ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ni.x=r.normal.x>0?e.max.x:e.min.x,ni.y=r.normal.y>0?e.max.y:e.min.y,ni.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ni)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ii=new Lt,ai=class e{constructor(){this.coordinateSystem=qe,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ii.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ri),n[e].setFromProjectionMatrix(ii,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ri),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},oi=class extends jt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},si=class extends jt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ci=class extends jt{constructor(e,t,n=b,r,i,a,o=l,s=l,c,u=j,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,o,s,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},li=class extends ci{constructor(e,t=b,n=301,r,i,a=l,o=l,s,c=j){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,o,s,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ui=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},di=class e extends br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new or(c,3)),this.setAttribute(`normal`,new or(l,3)),this.setAttribute(`uv`,new or(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fi=class e extends br{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new or(u,3)),this.setAttribute(`normal`,new or(d,3)),this.setAttribute(`uv`,new or(f,2));function _(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pi=class e extends br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new or(p,3)),this.setAttribute(`normal`,new or(m,3)),this.setAttribute(`uv`,new or(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function mi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(gi(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(gi(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function hi(e){let t={};for(let n=0;n<e.length;n++){let r=mi(e[n]);for(let e in r)t[e]=r[e]}return t}function gi(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function _i(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var yi={clone:mi,merge:hi},bi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bi,this.fragmentShader=xi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mi(e.uniforms),this.uniformsGroups=_i(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new xn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Mt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Lt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ci=class extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},wi=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Be,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ti=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ei(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Di(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ki=class extends Oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Le,endingEnd:Le}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Re:i=e,o=2*t-n;break;case ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Re:a=e,s=2*n-t;break;case ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ai=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ji=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class extends Oi{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Fi(n,t,g,y,r);i[p]=Ni(x,o,_,b,m)}return i}};function Ni(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Pi(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Fi(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ni(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Pi(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ii=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ei(t,this.TimeBufferType),this.values=Ei(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ei(e.times,Array),values:Ei(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Di(e.settings)&&(n.settings={inTangents:Ei(e.settings.inTangents,Array),outTangents:Ei(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ji(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ai(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ki(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case R:t=this.InterpolantFactoryMethodDiscrete;break;case Ie:t=this.InterpolantFactoryMethodLinear;break;case z:t=this.InterpolantFactoryMethodSmooth;break;case B:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return R;case this.InterpolantFactoryMethodLinear:return Ie;case this.InterpolantFactoryMethodSmooth:return z;case this.InterpolantFactoryMethodBezier:return B}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Di(this.settings)&&(Li(this.settings.inTangents,e),Li(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Di(this.settings)&&(Ri(this.settings.inTangents,e),Ri(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ye(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===z,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Di(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Li(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ri(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ii.prototype.ValueTypeName=``,Ii.prototype.TimeBufferType=Float32Array,Ii.prototype.ValueBufferType=Float32Array,Ii.prototype.DefaultInterpolation=Ie;var zi=class extends Ii{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName=`bool`,zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=R,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}};Bi.prototype.ValueTypeName=`color`;var Vi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}};Vi.prototype.ValueTypeName=`number`;var Hi=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ht.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ui=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Hi(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName=`quaternion`,Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Ii{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName=`string`,Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=R,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}};Gi.prototype.ValueTypeName=`vector`;var Ki=new G,qi=new ht,Ji=new G,Yi=class extends pn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ki,qi,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ki,qi,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ki,qi,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ki,qi,Ji.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Xi=new G,Zi=new W,Qi=new W,$i=class extends Yi{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Zi,Qi),t.subVectors(Qi,Zi)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ea=class extends Yi{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ta=-90,na=1,ra=class extends pn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $i(ta,na,e,t);r.layers=this.layers,this.add(r);let i=new $i(ta,na,e,t);i.layers=this.layers,this.add(i);let a=new $i(ta,na,e,t);a.layers=this.layers,this.add(a);let o=new $i(ta,na,e,t);o.layers=this.layers,this.add(o);let s=new $i(ta,na,e,t);s.layers=this.layers,this.add(s);let c=new $i(ta,na,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ia=class extends $i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},aa=`\\[\\]\\.:\\/`,oa=RegExp(`[\\[\\]\\.:\\/]`,`g`),sa=`[^\\[\\]\\.:\\/]`,ca=`[^`+aa.replace(`\\.`,``)+`]`,la=`((?:WC+[\\/:])*)`.replace(`WC`,sa),ua=`(WCOD+)?`.replace(`WCOD`,ca),da=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sa),fa=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sa),pa=RegExp(`^`+la+ua+da+fa+`$`),ma=[`material`,`materials`,`bones`,`map`],ha=[`__proto__`,`constructor`,`prototype`],ga=class{constructor(e,t,n){let r=n||_a.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_a=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(oa,``)}static parseTrackName(e){let t=pa.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ma.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ha.includes(r)||ha.includes(n.objectIndex)||ha.includes(i)||ha.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;H(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_a.Composite=ga,_a.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_a.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_a.prototype.GetterByBindingType=[_a.prototype._getValue_direct,_a.prototype._getValue_array,_a.prototype._getValue_arrayElement,_a.prototype._getValue_toArray],_a.prototype.SetterByBindingTypeAndVersioning=[[_a.prototype._setValue_direct,_a.prototype._setValue_direct_setNeedsUpdate,_a.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_a.prototype._setValue_array,_a.prototype._setValue_array_setNeedsUpdate,_a.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_a.prototype._setValue_arrayElement,_a.prototype._setValue_arrayElement_setNeedsUpdate,_a.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_a.prototype._setValue_fromArray,_a.prototype._setValue_fromArray_setNeedsUpdate,_a.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var va=new Lt,ya=class{constructor(e,t,n=0,r=1/0){this.ray=new jr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Jt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return va.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(va),this}intersectObject(e,t=!0,n=[]){return xa(e,this,n,t),n.sort(ba),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xa(e[r],this,n,t);return n.sort(ba),n}};function ba(e,t){return e.distance-t.distance}function xa(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xa(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Sa(e,t,n,r){let i=Ca(r);switch(n){case O:return e*t;case N:return e*t/i.components*i.byteLength;case P:return e*t/i.components*i.byteLength;case ee:return e*t*2/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case k:return e*t*3/i.components*i.byteLength;case A:return e*t*4/i.components*i.byteLength;case ne:return e*t*4/i.components*i.byteLength;case F:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case ce:return Math.max(e,16)*Math.max(t,8)/4;case oe:case I:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case de:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ke:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ae:case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16;case L:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Pe:case Fe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ca(e){switch(e){case h:case g:return{byteLength:1,components:1};case v:case _:case S:return{byteLength:2,components:1};case C:case w:return{byteLength:2,components:4};case b:case y:case x:return{byteLength:4,components:1};case E:case D:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function wa(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ta(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}function a(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function s(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:a,remove:o,update:s}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Ea=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new oi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new di(5,5,5),i=new Si({name:`CubemapFromEquirect`,uniforms:mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Xr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=f),new ra(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Da=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ra(1,10,null),this._boxMesh=new Xr(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ja(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Aa(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ja(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Aa(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oa(e,t,n){return new Ea(e,{minFilter:m,generateMipmaps:t,type:S,colorSpace:He,depthBuffer:n})}function ka(e,t,n){return new Si({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Aa(e){return ka(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ja(e){return ka(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ma=256,Na=256,Pa=512,Fa=class{constructor(e){this._cubeMapGenerator=new Da(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(dt(6/i),16),Ma),o=Math.min(2*a,Na),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oa(a,!1,!1),n.texture.minFilter=f);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ia());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dt(n),Na),Pa);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ia(){return ka(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Y={common:{diffuse:{value:new xn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xn(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new xn(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},La={basic:{uniforms:hi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:hi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new xn(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:hi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new xn(0)},specular:{value:new xn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:hi([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new xn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:hi([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new xn(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:hi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:hi([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:hi([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:hi([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:hi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:hi([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:hi([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:hi([Y.lights,Y.fog,{color:{value:new xn(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};La.physical={uniforms:hi([La.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new xn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new xn(0)},specularColor:{value:new xn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var Ra={r:0,b:0,g:0},za=new Lt,Ba=new K;Ba.set(-1,0,0,0,1,0,0,0,1);function Va(e,t,n,r,i,a){let o=new xn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Fa(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Xr(new di(1,1,1),new Si({name:`BackgroundCubeMaterial`,uniforms:mi(La.backgroundCube.uniforms),vertexShader:La.backgroundCube.vertexShader,fragmentShader:La.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(za.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ba),l.material.toneMapped=q.getTransfer(i.colorSpace)!==We,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Xr(new pi(2,2),new Si({name:`BackgroundMaterial`,uniforms:mi(La.background.uniforms),vertexShader:La.background.vertexShader,fragmentShader:La.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==We,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(Ra,vi(e)),n.buffers.color.setClear(Ra.r,Ra.g,Ra.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:_,addToRenderList:v,dispose:b}}function Ha(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ua(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Wa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(V(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ga(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wr,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ka=256,qa=3,Ja=20,Ya=256,Xa=16,Za=3,Qa=new G,$a=new xn,eo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Da(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Qa}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor($a));let h=new ra(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ka,dt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ka:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Oa(e,!1,!1),n=Math.log2(e)-qa;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oa(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=to(),this._integrationMaterial=no());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Xa);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Za)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ya*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ro());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function to(){return ka(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ya}u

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
	`)}function no(){return ka(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xa}},`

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
	`)}function ro(){return ka(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ja}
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
	`)}function io(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ea(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new eo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new eo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ao(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function oo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ar:ir)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function so(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function co(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function lo(e,t,n){let r=new WeakMap,i=new Mt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ft(h,p,m,u);g.type=x,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new W(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function uo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var fo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function po(e,t,n,r,i,a){let o=new Pt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new br;u.setAttribute(`position`,new or([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new or([0,2,0,0,2,0],2));let d=new Ci({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Xr(u,d),p=new ea(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Pt(t,n,{type:S,depthBuffer:!1,stencilBuffer:!1}),c=new Pt(t,n,{type:S,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ci(t,n),a===!0&&(l.format=M,l.type=T)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},q.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mo=new jt,ho=new ci(1,1),go=new li(1),_o=new Ft,vo=new It,yo=new oi,bo=[],xo=[],So=new Float32Array(16),Co=new Float32Array(9),wo=new Float32Array(4);function To(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bo[i];if(a===void 0&&(a=new Float32Array(i),bo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Eo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Do(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Oo(e,t){let n=xo[t];n===void 0&&(n=new Int32Array(t),xo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ko(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eo(n,t))return;e.uniform2fv(this.addr,t),Do(n,t)}}function jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Eo(n,t))return;e.uniform3fv(this.addr,t),Do(n,t)}}function Mo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eo(n,t))return;e.uniform4fv(this.addr,t),Do(n,t)}}function No(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Do(n,t)}else{if(Eo(n,r))return;wo.set(r),e.uniformMatrix2fv(this.addr,!1,wo),Do(n,r)}}function Po(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Do(n,t)}else{if(Eo(n,r))return;Co.set(r),e.uniformMatrix3fv(this.addr,!1,Co),Do(n,r)}}function Fo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Do(n,t)}else{if(Eo(n,r))return;So.set(r),e.uniformMatrix4fv(this.addr,!1,So),Do(n,r)}}function Io(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Lo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eo(n,t))return;e.uniform2iv(this.addr,t),Do(n,t)}}function Ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eo(n,t))return;e.uniform3iv(this.addr,t),Do(n,t)}}function zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eo(n,t))return;e.uniform4iv(this.addr,t),Do(n,t)}}function Bo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Vo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eo(n,t))return;e.uniform2uiv(this.addr,t),Do(n,t)}}function Ho(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eo(n,t))return;e.uniform3uiv(this.addr,t),Do(n,t)}}function Uo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eo(n,t))return;e.uniform4uiv(this.addr,t),Do(n,t)}}function Wo(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Go(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Wo(ho):mo,n.setTexture2D(t||a,i)}function Ko(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vo,i)}function qo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Wo(go):yo,n.setTextureCube(t||a,i)}function Jo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_o,i)}function Yo(e){switch(e){case 5126:return ko;case 35664:return Ao;case 35665:return jo;case 35666:return Mo;case 35674:return No;case 35675:return Po;case 35676:return Fo;case 5124:case 35670:return Io;case 35667:case 35671:return Lo;case 35668:case 35672:return Ro;case 35669:case 35673:return zo;case 5125:return Bo;case 36294:return Vo;case 36295:return Ho;case 36296:return Uo;case 35678:case 36198:case 36298:case 36306:case 35682:return Go;case 35679:case 36299:case 36307:return Ko;case 35680:case 36300:case 36308:case 36293:return qo;case 36289:case 36303:case 36311:case 36292:return Jo}}function Xo(e,t){e.uniform1fv(this.addr,t)}function Zo(e,t){let n=To(t,this.size,2);e.uniform2fv(this.addr,n)}function Qo(e,t){let n=To(t,this.size,3);e.uniform3fv(this.addr,n)}function $o(e,t){let n=To(t,this.size,4);e.uniform4fv(this.addr,n)}function es(e,t){let n=To(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ts(e,t){let n=To(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ns(e,t){let n=To(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rs(e,t){e.uniform1iv(this.addr,t)}function is(e,t){e.uniform2iv(this.addr,t)}function as(e,t){e.uniform3iv(this.addr,t)}function os(e,t){e.uniform4iv(this.addr,t)}function ss(e,t){e.uniform1uiv(this.addr,t)}function cs(e,t){e.uniform2uiv(this.addr,t)}function ls(e,t){e.uniform3uiv(this.addr,t)}function us(e,t){e.uniform4uiv(this.addr,t)}function ds(e,t,n){let r=this.cache,i=t.length,a=Oo(n,i);Eo(r,a)||(e.uniform1iv(this.addr,a),Do(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Wo(ho):mo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function fs(e,t,n){let r=this.cache,i=t.length,a=Oo(n,i);Eo(r,a)||(e.uniform1iv(this.addr,a),Do(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vo,a[e])}function ps(e,t,n){let r=this.cache,i=t.length,a=Oo(n,i);Eo(r,a)||(e.uniform1iv(this.addr,a),Do(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Wo(go):yo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ms(e,t,n){let r=this.cache,i=t.length,a=Oo(n,i);Eo(r,a)||(e.uniform1iv(this.addr,a),Do(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_o,a[e])}function hs(e){switch(e){case 5126:return Xo;case 35664:return Zo;case 35665:return Qo;case 35666:return $o;case 35674:return es;case 35675:return ts;case 35676:return ns;case 5124:case 35670:return rs;case 35667:case 35671:return is;case 35668:case 35672:return as;case 35669:case 35673:return os;case 5125:return ss;case 36294:return cs;case 36295:return ls;case 36296:return us;case 35678:case 36198:case 36298:case 36306:case 35682:return ds;case 35679:case 36299:case 36307:return fs;case 35680:case 36300:case 36308:case 36293:return ps;case 36289:case 36303:case 36311:case 36292:return ms}}var gs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yo(t.type)}},_s=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hs(t.type)}},vs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ys=/(\w+)(\])?(\[|\.)?/g;function bs(e,t){e.seq.push(t),e.map[t.id]=t}function xs(e,t,n){let r=e.name,i=r.length;for(ys.lastIndex=0;;){let a=ys.exec(r),o=ys.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){bs(n,l===void 0?new gs(s,e,t):new _s(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new vs(s),bs(n,e)),n=e}}}var Ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);xs(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Cs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ws=37297,Ts=0;function Es(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ds=new K;function Os(e){q._getMatrix(Ds,q.workingColorSpace,e);let t=`mat3( ${Ds.elements.map(e=>e.toFixed(4))} )`;switch(q.getTransfer(e)){case Ue:return[t,`LinearTransferOETF`];case We:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ks(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Es(e.getShaderSource(t),r)}return i}function As(e,t){let n=Os(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var js={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ms(e,t){let n=js[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ns=new G;function Ps(){return q.getLuminanceCoefficients(Ns),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ns.x.toFixed(4)}, ${Ns.y.toFixed(4)}, ${Ns.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Fs(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Rs).join(`
`)}function Is(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ls(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Rs(e){return e!==``}function zs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vs=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hs(e){return e.replace(Vs,Us)}function Us(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Hs(n)}var Ws=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gs(e){return e.replace(Ws,Ks)}function Ks(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function qs(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Js={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Ys(e){return Js[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Xs={302:`ENVMAP_MODE_REFRACTION`};function Zs(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Xs[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Qs={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function $s(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Qs[e.combine]||`ENVMAP_BLENDING_NONE`}function ec(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Ys(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Zs(n),d=$s(n),f=Fs(n),p=Is(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Rs).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Rs).join(`
`),g.length>0&&(g+=`
`)):(h=[qs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Rs).join(`
`),g=[qs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:Ms(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,As(`linearToOutputTexel`,n.outputColorSpace),Ps(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Rs).join(`
`)),o=Hs(o),o=zs(o,n),o=Bs(o,n),s=Hs(s),s=zs(s,n),s=Bs(s,n),o=Gs(o),s=Gs(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Cs(i,i.VERTEX_SHADER,v),x=Cs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ks(i,b,`vertex`),n=ks(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ss(i,m),w=Ls(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ws)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ts++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tc=0,nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rc(e),t.set(e,n)),n}},rc=class{constructor(e){this.id=tc++,this.code=e,this.usedTimes=0}};function ic(e){return e===1030||e===37490||e===36285}function ac(e,t,n,r,i,a){let o=new Jt,s=new nc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=La[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,te=!!b,ne=te&&b.isPMREMTexture===!0,F=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=ge&&!!i.transmissionMap,Ae=ge&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:q.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?R.length-1:null,envMapSize:ne?R[0].width:null,aoMap:F,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&ic(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:ge,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:Ne,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:F&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ae||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&q.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&q.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=La[t];n=yi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ec(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function oc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function sc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||sc),r.length>1&&r.sort(t||cc),i.length>1&&i.sort(t||cc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function uc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new lc,e.set(t,[i])):n>=r.length?(i=new lc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function dc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new xn};break;case`SpotLight`:n={position:new G,direction:new G,color:new xn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new xn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new xn,groundColor:new xn};break;case`RectAreaLight`:n={color:new xn,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}function fc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var pc=0;function mc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function hc(e){let t=new dc,n=fc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new Lt,o=new Lt;function s(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(mc);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=pc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function gc(e){let t=new hc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function _c(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new gc(e),t.set(n,[a])):r>=i.length?(a=new gc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var vc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yc=`uniform sampler2D shadow_pass;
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
}`,bc=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],xc=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Sc=new Lt,Cc=new G,wc=new G;function Tc(e,t,n){let r=new ri,i=new W,a=new W,o=new Mt,s=new wi,c=new Ti,u={},d=n.maxTextureSize,p={0:1,1:0,2:2},m=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:vc,fragmentShader:yc}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new br;g.setAttribute(`position`,new rr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xr(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],p=u.shadow;if(p===void 0){V(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(u.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Pt(i.x,i.y,{format:ee,type:S,minFilter:f,magFilter:f,generateMipmaps:!1}),p.map.texture.name=u.name+`.shadowMap`,p.map.depthTexture=new ci(i.x,i.y,x),p.map.depthTexture.name=u.name+`.shadowMapDepth`,p.map.depthTexture.format=j,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l}else u.isPointLight?(p.map=new Ea(i.x),p.map.depthTexture=new li(i.x,b)):(p.map=new Pt(i.x,i.y),p.map.depthTexture=new ci(i.x,i.y,b)),p.map.depthTexture.name=u.name+`.shadowMap`,p.map.depthTexture.format=j,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=f,p.map.depthTexture.magFilter=f):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let v=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();u.isPointLight!==!0&&p.updateMatrices(u,s);let y=p.camera.layers.mask&4294967294?p.camera.layers:s.layers;for(let t=0;t<v;t++){let i=p.getCamera(t);if(u.isPointLight){let e=p.camera,n=p.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Cc.setFromMatrixPosition(u.matrixWorld),e.position.copy(Cc),wc.copy(e.position),wc.add(bc[t]),e.up.copy(xc[t]),e.lookAt(wc),e.updateMatrixWorld(),n.makeTranslation(-Cc.x,-Cc.y,-Cc.z),Sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Sc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(o)}r=p.getFrustum(t),T(n,s,i,u,y,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,s),p.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,u,p)};function C(n,r){let a=t.update(_);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Pt(i.x,i.y,{format:ee,type:S}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ec(e,t){function n(){let t=!1,n=new Mt,r=null,i=new Mt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new xn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let te=null,ne={},F=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Mt().fromArray(F),ae=new Mt().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),I(e.CULL_FACE),he(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return t===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===n&&f[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),f[e.DRAW_FRAMEBUFFER]=n,f[e.READ_FRAMEBUFFER]=n,!0):f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,!0)}function ue(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),f[t]||null}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(I(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?ce(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?ce(e.CULL_FACE):(I(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(N&&e.lineWidth(t),k=t)}function be(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function xe(t){t?I(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function Ce(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function we(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function L(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function R(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Ie(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function z(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function B(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Le(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new xn(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:ce,bindFramebuffer:le,getBoundFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:L,texImage3D:Ne,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:z,uniformBlockBinding:B,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:R,viewport:Ie,reset:Le}}function Dc(e,t,n,r,i,a,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new W,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Xe(`canvas`)}function D(e,t,n){let r=1,i=B(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ue:q.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function N(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function P(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){re(e.target)}function F(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),te(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,F),te(e),I(e)}function ae(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}function oe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],h.memory.textures--}function I(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),r.remove(a[t])}r.remove(t)}let ce=0;function le(){ce=0}function ue(){return ce}function de(e){ce=e}function fe(){let e=ce;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ce+=1,e}function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,i){let a=r.get(t);if(t.isVideoTexture&&Ie(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Te(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function he(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Te(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ge(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Te(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function _e(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ee(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ve={[o]:e.REPEAT,[s]:e.CLAMP_TO_EDGE,[c]:e.MIRRORED_REPEAT},ye={[l]:e.NEAREST,[u]:e.NEAREST_MIPMAP_NEAREST,[d]:e.NEAREST_MIPMAP_LINEAR,[f]:e.LINEAR,[p]:e.LINEAR_MIPMAP_NEAREST,[m]:e.LINEAR_MIPMAP_LINEAR},be={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function xe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=l,s=s!==1003&&s!==1006&&a.mipmaps.length>0?u:l),e.texParameteri(n,e.TEXTURE_WRAP_S,ve[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ve[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ve[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ye[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ye[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,be[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function Se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=pe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function we(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=Ce(n.start,r.width,4),c=Ce(t.start,r.width,4);n.start<=i+1&&a===c&&Ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Te(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=Se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=z(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);xe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=P(o,r);if(o.isDepthTexture)m=N(o.format===M,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&we(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=Sa(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=Sa(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}let a;try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=B(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=B(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ee(t,o,s){if(o.image.length!==6)return;let c=Se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=q.getPrimaries(q.workingColorSpace),r=o.colorSpace===``?null:q.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=z(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=P(o,h);xe(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=N(o.format===M,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=B(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function De(t,i,o,s,c,l){let u=a.convert(o.format,o.colorSpace),d=a.convert(o.type),f=j(o.internalFormat,u,d,o.normalized,o.colorSpace),p=r.get(i),m=r.get(o);if(m.__renderTarget=i,!p.__hasExternalTextures){let t=Math.max(1,i.width>>l),r=Math.max(1,i.height>>l);c===e.TEXTURE_3D||c===e.TEXTURE_2D_ARRAY?n.texImage3D(c,l,f,t,r,i.depth,0,u,d,null):n.texImage2D(c,l,f,t,r,0,u,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),R(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,c,m.__webglTexture,0,Fe(i)):(c===e.TEXTURE_2D||c>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,c,m.__webglTexture,l),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=N(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;R(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),c=a.convert(o.type),l=j(o.internalFormat,s,c,o.normalized,o.colorSpace);R(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Fe(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ke(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?_e(i.depthTexture,0):me(i.depthTexture,0);let l=s.__webglTexture,u=Fe(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)R(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)R(i)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ae(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ke(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ke(i.__webglFramebuffer[0],t,0):ke(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function je(t,n,i){let a=r.get(t);n!==void 0&&De(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ae(t)}function Me(t){let i=t.texture,o=r.get(t),s=r.get(i);t.addEventListener(`dispose`,F),ee(t);let c=t.textures,l=t.isWebGLCubeRenderTarget===!0,u=c.length>1;if(u||(s.__webglTexture===void 0&&(s.__webglTexture=e.createTexture()),s.__version=i.version,h.memory.textures++),l){o.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){o.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)o.__webglFramebuffer[t][n]=e.createFramebuffer()}else o.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){o.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)o.__webglFramebuffer[t]=e.createFramebuffer()}else o.__webglFramebuffer=e.createFramebuffer();if(u)for(let t=0,n=c.length;t<n;t++){let n=r.get(c[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&R(t)===!1){o.__webglMultisampledFramebuffer=e.createFramebuffer(),o.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,o.__webglMultisampledFramebuffer);for(let n=0;n<c.length;n++){let r=c[n];o.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,o.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),s=a.convert(r.type),l=j(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,o.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(o.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(o.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(l){n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture),xe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)De(o.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else De(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(u){for(let i=0,a=c.length;i<a;i++){let a=c[i],s=r.get(a),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,s.__webglTexture),xe(l,a),De(o.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,l,0),O(a)&&k(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,s.__webglTexture),xe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)De(o.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else De(o.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ae(t)}function L(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}}let Ne=[];function Pe(t){if(t.samples>0){if(R(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Ne.length=0,Ne.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ne.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Fe(e){return Math.min(i.maxSamples,e.samples)}function R(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ie(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(q.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function B(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=fe,this.resetTextureUnits=le,this.getTextureUnits=ue,this.setTextureUnits=de,this.setTexture2D=me,this.setTexture2DArray=he,this.setTexture3D=ge,this.setTextureCube=_e,this.rebindTextures=je,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=De,this.useMultisampledRTT=R,this.dispose=ae}function Oc(e,t){function n(n,r=``){let i,a=q.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var kc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ac=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ui(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Si({vertexShader:kc,fragmentShader:Ac,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xr(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends it{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,g=new jc,_={},v=t.getContextAttributes(),y=null,x=null,S=[],C=[],w=new W,E=null,D=null,O=new $i;O.viewport=new Mt;let k=new $i;k.viewport=new Mt;let N=[O,k],P=new ia,ee=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new gn,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new gn,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new gn,S[e]=t),t.getHandSpace()};function ne(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}ee=null,te=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,x=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),D!==null){let e=D.camera;e.fov=D.fov,e.zoom=D.zoom,e.updateProjectionMatrix(),D=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?M:j,a=v.stencil?T:b);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Pt(d.textureWidth,d.textureHeight,{format:A,type:h,depthTexture:new ci(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Pt(f.framebufferWidth,f.framebufferHeight,{format:A,type:h,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),P.near=k.near=O.near=t,P.far=k.far=O.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,O.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;ie(P,i);for(let e=0;e<a.length;e++)ie(a[e],i);P.projectionMatrix.copy(O.projectionMatrix),P.projectionMatrixInverse.copy(O.projectionMatrixInverse),D===null&&e.isPerspectiveCamera&&(D={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,P,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(e){return _[e]};let oe=null;function se(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=N[n];o===void 0&&(o=new $i,o.layers.enable(n),o.viewport=new Mt,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new ui,_[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let I=new wa;I.setAnimationLoop(se),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},Nc=new Lt,Pc=new K;Pc.set(-1,0,0,0,1,0,0,0,1);function Fc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,vi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Nc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Pc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ic(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Lc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rc=null;function zc(){return Rc===null&&(Rc=new $r(Lc,16,16,ee,S),Rc.name=`DFG_LUT`,Rc.minFilter=f,Rc.magFilter=f,Rc.wrapS=s,Rc.wrapT=s,Rc.generateMipmaps=!1,Rc.needsUpdate=!0),Rc}var Bc=class{constructor(e={}){let{canvas:t=Ze(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=h}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let g=f,_=new Set([ne,te,P]),y=new Set([h,b,v,T,C,w]),x=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,F=null,re=null,ie=null,ae=null;this._outputColorSpace=Ve;let oe=0,se=0,I=null,ce=-1,le=null,ue=new Mt,de=new Mt,fe=null,pe=new xn(0),me=0,he=t.width,ge=t.height,_e=1,ve=null,ye=null,be=new Mt(0,0,he,ge),xe=new Mt(0,0,he,ge),Se=!1,Ce=new ri,we=new ai,Te=!1,Ee=!1,De=new Lt,Oe=new G,ke=new Mt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return I===null?_e:1}let L=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,z,B,Le,Re,ze,Be,He,Ue,We,Ge,Ke,Je,Ye,Xe,Qe,et,tt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,U,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,U,!1),H(`WebGLRenderer: `+e.message),e}function at(){Pe=new ao(L),Pe.init(),tt=new Oc(L,Pe),Fe=new Wa(L,Pe,e,tt),R=new Ec(L,Pe),Fe.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),re=L.createFramebuffer(),ie=L.createFramebuffer(),ae=L.createFramebuffer(),Ie=new co(L),z=new oc,B=new Dc(L,Pe,R,z,Fe,tt,Ie),Le=new io(N),Re=new Ta(L),rt=new Ha(L,Re),ze=new oo(L,Re,Ie,rt),Be=new uo(L,ze,Re,rt,Ie),Xe=new lo(L,Fe,B),Ke=new Ga(z),He=new ac(N,Le,Pe,Fe,rt,Ke),Ue=new Fc(N,z),We=new uc,Ge=new _c(Pe),Ye=new Va(N,Le,R,Be,p,s),Je=new Tc(N,Be,Fe),it=new Ic(L,Ie,Fe,R),Qe=new Ua(L,Pe,Ie),et=new so(L,Pe,Ie),Ie.programs=He.programs,N.capabilities=Fe,N.extensions=Pe,N.properties=z,N.renderLists=We,N.shadowMap=Je,N.state=R,N.info=Ie}g!==1009&&(M=new po(g,t.width,t.height,o,r,i));let ot=new Mc(N,L);this.xr=ot,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(e){e!==void 0&&e!==_e&&(_e=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ot.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*_e),t.height=Math.floor(n*_e),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*_e,ge*_e).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,_e=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(be)},this.setViewport=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),R.viewport(ue.copy(be).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(xe)},this.setScissor=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.scissor(de.copy(xe).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ve=e},this.setTransparentSort=function(e){ye=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=_.has(t)}if(e){let e=I.texture.type,t=y.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,L.clearBufferuiv(L.COLOR,0,x)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),F=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,U,!1),M!==null&&M.dispose(),Ye.dispose(),We.dispose(),Ge.dispose(),B.dispose(),z.dispose(),Le.dispose(),Be.dispose(),ze.dispose(),rt.dispose(),it.dispose(),He.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,W),ot.removeEventListener(`sessionend`,ht),gt.stop()};function st(e){e.preventDefault(),$e(`WebGLRenderer: Context Lost.`),ee=!0}function ct(){$e(`WebGLRenderer: Context Restored.`),ee=!1;let e=Ie.autoReset,t=Je.enabled,n=Je.autoUpdate,r=Je.needsUpdate,i=Je.type;at(),Ie.autoReset=e,Je.enabled=t,Je.autoUpdate=n,Je.needsUpdate=r,Je.type=i}function U(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),z.remove(e)}function dt(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),(e.isShaderMaterial||e.isNodeMaterial)&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Et(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Re.get(c),g=et,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){F!==null&&e.isNodeMaterial&&F.setObject(r,e),Te===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),F!==null&&F.renderStart(e,t,n),k=Ge.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),F!==null&&F.updateLights(k.state.lightsArray),Ee=this.localClippingEnabled,Te=Ke.init(this.clippingPlanes,Ee),Te===!0&&Ke.setGlobalState(this.clippingPlanes,t),F!==null&&Je.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),k=j.pop(),F!==null&&F.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function W(){gt.stop()}function ht(){gt.start()}let gt=new wa;gt.setAnimationLoop(mt),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){pt=e,ot.setAnimationLoop(e),e===null?gt.stop():gt.start()},ot.addEventListener(`sessionstart`,W),ot.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;F!==null&&F.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=M!==null&&(I===null||n)&&M.begin(N,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,I),k=Ge.get(e,j.length),k.init(t),k.state.textureUnits=B.getTextureUnits(),j.push(k),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,qe,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ke.init(this.clippingPlanes,Ee),O=We.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,N.sortObjects)}_t(e,t,0,N.sortObjects),O.finish(),F!==null&&F.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(ve,ye),je=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,je&&Ye.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ke.beginShadows();let i=k.state.shadowsArray;if(Je.render(i,e,t),Te===!0&&Ke.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];vt(n,r,e,a)}je&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];K(O,e,n,n.viewport)}}else r.length>0&&vt(n,r,e,t),je&&Ye.render(e),K(O,e,t)}I!==null&&se===0&&(B.updateMultisampleRenderTarget(I),B.updateRenderTargetMipmap(I)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),rt.resetDefaultState(),ce=-1,le=null,j.pop(),j.length>0?(k=j[j.length-1],B.setTextureUnits(k.state.textureUnits),Te===!0&&Ke.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,F!==null&&F.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=Be.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Be.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ke.z,s,t)}}else a.visible&&O.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function K(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Te===!0&&Ke.setGlobalState(N.clippingPlanes,n),r&&R.viewport(ue.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function vt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Pt(1,1,{generateMipmaps:!0,type:e?S:h,minFilter:m,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:q.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(pe),me=N.getClearAlpha(),me<1&&N.setClearColor(16777215,.5),N.clear(),je&&Ye.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Te===!0&&Ke.setGlobalState(N.clippingPlanes,r),yt(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(pe,me),d!==void 0&&(r.viewport=d),N.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){F!==null&&i.isNodeMaterial&&F.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=Ae);let r=z.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tt(e,s),d}else s.uniforms=He.getUniforms(e),F!==null&&e.isNodeMaterial&&F.build(e,n,s),e.onBeforeCompile(s,N),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Tt(e,s),r.needsLights=Ot(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ss.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tt(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Et(e,t,n,r,i){t.isScene!==!0&&(t=Ae),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?N.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:q.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),y=k.state.lights;if(Te===!0&&(Ee===!0||e!==le)){let t=e===le&&r.id===ce;Ke.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Ct(r,t,i,s,h):St(r,t,i),F&&r.isNodeMaterial&&F.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ce&&(ce=r.id,w=!0),C||le!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,B),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,B),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,B),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,B)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,B),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,B),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Xe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=zc()),w){if(E.setValue(L,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Dt(O,T),a&&r.fog===!0&&Ue.refreshFogUniforms(O,a),Ue.refreshMaterialUniforms(O,r,_e,ge,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Ss.upload(L,wt(v),O,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ss.upload(L,wt(v),O,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function Dt(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ot(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){I=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,R.viewport(ue),R.scissor(de),R.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(be).multiplyScalar(_e).round(),de.copy(xe).multiplyScalar(_e).round(),fe=Se;if(n!==0&&(r=re),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(ue),R.scissor(de),R.setScissorTest(fe),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=z.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ce=-1};function kt(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=kt(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,tt.convert(c),tt.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=kt(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,tt.convert(u),tt.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await nt(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=tt.convert(t.format),_=tt.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ie),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){oe=0,se=0,I=null,R.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=q._getDrawingBufferColorSpace(e),t.unpackColorSpace=q._getUnpackColorSpace()}},X=(e,t=1)=>[(e>>16&255)/255*t,(e>>8&255)/255*t,(e&255)/255*t],Vc=(e,t,n)=>e+(t-e)*n,Hc=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Uc=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Wc={uRes:{value:new W(427,267)},uFog:{value:new xn(0,0,0)},uNear:{value:20},uFar:{value:130},uTime:{value:0},uGrain:{value:.022}},Gc=`
float bay2(vec2 a){ a = floor(a); return fract(a.x/2. + a.y*a.y*.75); }
float bay4(vec2 a){ return bay2(.5*a)*.25 + bay2(a); }
uniform float uTime, uGrain;
vec3 crush(vec3 c){ // 5 bits par couleur + trame, comme la PS1, + un peu de grain
  float n = fract(sin(dot(gl_FragCoord.xy + floor(uTime*15.)*vec2(17.,31.), vec2(12.9898,78.233)))*43758.5453);
  c += (n - .5)*uGrain;
  return floor(clamp(c,0.,1.)*31. + bay4(gl_FragCoord.xy))/31.;
}`;function Kc(e,t={}){return new Si({side:2,transparent:!!t.add,depthWrite:!t.add,blending:t.add?2:1,uniforms:{...Wc,map:{value:e},uTint:{value:new xn(...t.tint||[1,1,1])}},vertexShader:`
attribute vec4 col; uniform vec2 uRes; uniform float uNear, uFar; varying vec3 vUv; varying vec4 vCol; varying float vFog;
void main(){
  vec4 v = modelViewMatrix*vec4(position,1.); vec4 p = projectionMatrix*v;
  if (p.w > .3) { vec2 g = uRes*.5; p.xy = floor(p.xy/p.w*g + .5)/g*p.w; }
  float w = mix(1., max(p.w,.3), .2); vUv = vec3(uv*w, w); vCol = col;
  vFog = clamp((length(v.xyz) - uNear)/(uFar - uNear), 0., 1.); gl_Position = p;
}`,fragmentShader:`
uniform sampler2D map; uniform vec3 uFog, uTint; varying vec3 vUv; varying vec4 vCol; varying float vFog; ${Gc}
void main(){
  vec4 t = texture2D(map, vUv.xy/vUv.z); if (t.a < .4) discard;
  bool lamp = t.a < .95; float e = lamp ? 1. : vCol.a; // un pixel à moitié transparent dans l'atlas = une lumière (fenêtre, néon)
  vec3 c = lamp ? t.rgb*max(vCol.rgb, vec3(1.12)) : t.rgb*vCol.rgb*mix(uTint, vec3(1.), e);
  float f = vFog${t.fog===!1?`*0.`:`*vFog*(3. - 2.*vFog)`};
  ${t.add?`gl_FragColor = vec4(crush(t.rgb*vCol.rgb*(1. - f)), 1.);`:`gl_FragColor = vec4(crush(mix(c, uFog, f*(1. - .35*e))), 1.);`}
}`})}var qc=class{size;cv=document.createElement(`canvas`);g;x=0;y=0;row=0;t={};r;constructor(e=1024,t=7){this.size=e,this.cv.width=this.cv.height=e,this.g=this.cv.getContext(`2d`),this.r=Uc(t)}add(e,t,n,r){if(this.x+t>this.size&&(this.x=0,this.y+=this.row,this.row=0),this.y+n>this.size)throw Error(`atlas plein : `+e);let i=this.g;i.save(),i.translate(this.x,this.y),i.beginPath(),i.rect(0,0,t,n),i.clip(),r(i,t,n),i.restore();let a=.35,o=this.size;return this.t[e]=[(this.x+a)/o,1-(this.y+n-a)/o,(this.x+t-a)/o,1-(this.y+a)/o],this.x+=t,this.row=Math.max(this.row,n),e}dirt(e,t,n=.12,r=1){let i=this.g,a=this.r;for(let o=0;o<t;o+=r)for(let t=0;t<e;t+=r){let e=a();i.fillStyle=e<.5?`rgba(0,0,0,${n*e*2})`:`rgba(255,255,255,${n*(e-.5)})`,i.fillRect(t,o,r,r)}}hard(e,t){let n=this.g.getTransform(),r=this.g.getImageData(n.e,n.f,e,t);for(let e=3;e<r.data.length;e+=4)r.data[e]=r.data[e]>127?255:0;this.g.putImageData(r,n.e,n.f)}tex(){let e=new si(this.cv);return e.magFilter=e.minFilter=l,e.generateMipmaps=!1,e.colorSpace=``,e}};function Jc(e,t,n,r,i,a){e.clearRect(t,n,r,i),e.save(),e.globalAlpha=.8,e.fillStyle=a,e.fillRect(t,n,r,i),e.restore()}var Yc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Xc=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},Zc=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Qc=(e,t,n)=>[Vc(e[0],t[0],n),Vc(e[1],t[1],n),Vc(e[2],t[2],n)],$c=class{t;lit;pos=[];uv=[];col=[];idx=[];O=[0,0,0];X=[1,0,0];Z=[0,0,1];constructor(e,t=()=>[1,1,1]){this.t=e,this.lit=t}L(e,t,n){return[this.O[0]+this.X[0]*e+this.Z[0]*n,this.O[1]+t,this.O[2]+this.X[2]*e+this.Z[2]*n]}quad(e,t,n,r,i,a=[1,1,1],o={}){let s=Xc(Zc(Yc(t,e),Yc(r,e))),c=this.t[i]||this.t.w,l=this.pos.length/3,u=o.emit||0;for(let i of[e,t,n,r]){this.pos.push(i[0],i[1],i[2]);let e=o.flat||u>=1?[1,1,1]:this.lit(i,s);this.col.push(a[0]*e[0],a[1]*e[1],a[2]*e[2],u)}this.uv.push(c[0],c[1],c[2],c[1],c[2],c[3],c[0],c[3]),this.idx.push(l,l+1,l+2,l,l+2,l+3)}grid(e,t,n,r,i,a,o,s=[1,1,1],c={}){for(let l=0;l<a;l++)for(let u=0;u<i;u++){let d=Qc(e,r,l/a),f=Qc(t,n,l/a),p=Qc(e,r,(l+1)/a),m=Qc(t,n,(l+1)/a);this.quad(Qc(d,f,u/i),Qc(d,f,(u+1)/i),Qc(p,m,(u+1)/i),Qc(p,m,u/i),typeof o==`string`?o:o(u,l),s,c)}}box(e,t,n,r,i,a,o,s=[1,1,1],c={}){let l=e=>typeof o==`string`?o:o[e]||`w`,u=c.taper||0,d=this.L.bind(this),f=d(e,n,a),p=d(t,n,a),m=d(t-u,r,a-u),h=d(e+u,r,a-u),g=d(e,n,i),_=d(t,n,i),v=d(t-u,r,i+u),y=d(e+u,r,i+u);this.quad(f,p,m,h,l(`f`),s,c),this.quad(_,g,y,v,l(`b`),s,c),this.quad(p,_,v,m,l(`r`),s,c),this.quad(g,f,h,y,l(`l`),s,c),this.quad(h,m,v,y,l(`t`),s,c)}limb(e,t,n,r,i=[1,1,1],a=`w`,o=5,s={}){let c=Xc(Yc(t,e)),l=Xc(Zc(c,Math.abs(c[1])>.9?[1,0,0]:[0,1,0])),u=Zc(c,l),d=(e,t,n)=>{let r=n/o*Math.PI*2,i=Math.cos(r)*t,a=Math.sin(r)*t;return[e[0]+l[0]*i+u[0]*a,e[1]+l[1]*i+u[1]*a,e[2]+l[2]*i+u[2]*a]};for(let c=0;c<o;c++){let o=d(e,n,c),l=d(e,n,c+1),u=d(t,r,c+1),f=d(t,r,c);this.quad(l,o,f,u,a,i,s),r>.02&&this.quad(t,f,u,t,a,i,s)}}geo(){let e=new br;return e.setAttribute(`position`,new rr(new Float32Array(this.pos),3)),e.setAttribute(`uv`,new rr(new Float32Array(this.uv),2)),e.setAttribute(`col`,new rr(new Float32Array(this.col),4)),e.setIndex(new rr(this.pos.length/3>65535?new Uint32Array(this.idx):new Uint16Array(this.idx),1)),e.computeBoundingSphere(),e}get empty(){return!this.idx.length}},el=class{len;head;hill;x=[];z=[];constructor(e,t,n){this.len=e,this.head=t,this.hill=n;let r=0,i=0;for(let n=-80;n<=e+200;n++){this.x.push(r),this.z.push(i);let e=t(n+.5);r+=Math.sin(e),i-=Math.cos(e)}}P(e,t=0,n=0){let r=Hc(e+80,0,this.x.length-1.001),i=Math.floor(r),a=r-i,o=this.head(e);return[Vc(this.x[i],this.x[i+1],a)+Math.cos(o)*t,this.hill(e)+n,Vc(this.z[i],this.z[i+1],a)+Math.sin(o)*t]}at(e,t,n=0,r=0,i=0){e.O=this.P(t,n,r);let a=this.head(t)-i;return e.X=[Math.cos(a),0,Math.sin(a)],e.Z=[-Math.sin(a),0,Math.cos(a)],e}},tl=e=>{let t=7;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;return t};function nl(e,t,n,r,i,a=128,o=32,s=`900`,c=!0){e.add(t,a,o,e=>{e.fillStyle=r,e.fillRect(0,0,a,o),c&&Jc(e,2,2,a-4,o-4,r),e.save(),c&&(e.globalCompositeOperation=`source-atop`),e.fillStyle=i,e.textAlign=`center`,e.textBaseline=`middle`;let t=o*.72;e.font=`${s} ${t}px "Arial Black", Impact, sans-serif`;let l=e.measureText(n).width;l>a-10&&(t*=(a-10)/l,e.font=`${s} ${t}px "Arial Black", Impact, sans-serif`),e.fillText(n,a/2,o/2+1),e.restore()})}function rl(e,t,n,r,i,a,o=128,s=64){e.add(t,o,s,t=>{t.fillStyle=r,t.fillRect(0,0,o,s),e.dirt(o,s,.25),t.save(),t.translate(o/2,s/2+2),t.rotate(-.06),t.textAlign=`center`,t.textBaseline=`middle`,t.lineJoin=`round`;let c=s*.62,l=e=>`italic 900 ${e}px Impact, "Arial Black", sans-serif`;t.font=l(c);let u=t.measureText(n).width;c=Math.min(c,c*(o-22)/u),t.font=l(c),t.scale(1,1.15),t.strokeStyle=a,t.lineWidth=9,t.strokeText(n,0,0),t.strokeStyle=`#0a0a0a`,t.lineWidth=5,t.strokeText(n,0,0),t.fillStyle=i,t.fillText(n,0,0),t.fillStyle=`rgba(255,255,255,.55)`,t.fillRect(-o*.3,-c*.3,o*.6,1.5),t.restore(),t.fillStyle=i;for(let n=0;n<7;n++)t.fillRect(12+e.r()*(o-24),s*.66,1,4+e.r()*14)})}function il(e){e.add(`w`,8,8,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,8,8)}),e.add(`grit`,32,32,t=>{t.fillStyle=`#e6e6e6`,t.fillRect(0,0,32,32),e.dirt(32,32,.3)}),e.add(`cloth`,32,32,t=>{t.fillStyle=`#f0f0f0`,t.fillRect(0,0,32,32),e.dirt(32,32,.22),t.fillStyle=`rgba(0,0,0,.2)`;for(let n=0;n<5;n++)t.fillRect(e.r()*30,e.r()*20,1,10)}),e.add(`halo`,64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`#fff`),t.addColorStop(.12,`#bbb`),t.addColorStop(.45,`#333`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,64,64)}),e.add(`cone`,32,64,e=>{let t=e.createLinearGradient(0,0,0,64);t.addColorStop(0,`#777`),t.addColorStop(1,`#000`),e.fillStyle=t,e.fillRect(0,0,32,64);let n=e.createLinearGradient(0,0,32,0);n.addColorStop(0,`#000`),n.addColorStop(.5,`rgba(0,0,0,0)`),n.addColorStop(1,`#000`),e.fillStyle=n,e.fillRect(0,0,32,64)}),e.add(`shadow`,32,32,e=>{for(let t=0;t<32;t++)for(let n=0;n<32;n++){let r=Math.hypot(n-15.5,t-15.5)/16;(r<.5&&(n+t)%2||r<.92&&n%2&&t%2)&&(e.fillStyle=`#000`,e.fillRect(n,t,1,1))}}),e.add(`mpc`,32,32,e=>{e.fillStyle=`#b9b5aa`,e.fillRect(0,0,32,32),Jc(e,3,3,14,7,`#8fd0a0`),e.fillStyle=`#333`;for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillRect(12+n*5,12+t*5,4,4);e.fillStyle=`#7b2020`,e.fillRect(3,14,6,3)}),e.add(`mpcOn`,32,32,e=>{e.fillStyle=`#b9b5aa`,e.fillRect(0,0,32,32),Jc(e,3,3,14,7,`#b8ffc8`);for(let t=0;t<4;t++)for(let n=0;n<4;n++)(n*3+t)%4==0?Jc(e,12+n*5,12+t*5,4,4,`#ff5a3d`):(e.fillStyle=`#444`,e.fillRect(12+n*5,12+t*5,4,4))}),e.add(`keys`,64,16,e=>{e.fillStyle=`#222`,e.fillRect(0,0,64,16),e.fillStyle=`#e8e4d8`;for(let t=0;t<16;t++)e.fillRect(t*4,5,3,11);e.fillStyle=`#111`;for(let t=0;t<16;t++)[2,6].includes(t%7)||e.fillRect(t*4+2,5,2,6)}),e.add(`lapOff`,32,24,e=>{e.fillStyle=`#16171c`,e.fillRect(0,0,32,24),e.fillStyle=`#23252c`,e.fillRect(1,1,30,22)}),e.add(`lapOn`,32,24,t=>{Jc(t,1,1,30,22,`#222b38`),t.save(),t.globalCompositeOperation=`source-atop`;let n=[`#ff8a3c`,`#7fe08a`,`#66b8ff`,`#ffd84d`,`#ff6a9a`];for(let r=0;r<6;r++){let i=3;for(;i<28;){let a=2+e.r()*8;e.r()>.3&&(t.fillStyle=n[r%5],t.fillRect(i,3+r*3,a,2)),i+=a+1}}t.restore()}),e.add(`spk`,32,48,t=>{t.fillStyle=`#1b1b1e`,t.fillRect(0,0,32,48),e.dirt(32,48,.2);let n=(e,n)=>{t.fillStyle=`#0a0a0b`,t.beginPath(),t.arc(16,e,n,0,7),t.fill(),t.strokeStyle=`#55555c`,t.lineWidth=1.5,t.stroke(),t.fillStyle=`#34343a`,t.beginPath(),t.arc(16,e,n*.4,0,7),t.fill()};n(12,7),n(32,12)}),e.add(`crate`,32,32,e=>{e.fillStyle=`#8a2f28`,e.fillRect(0,0,32,32),e.fillStyle=`#3a100d`;for(let t=0;t<3;t++)for(let n=0;n<4;n++)e.fillRect(2+n*8,4+t*9,5,6)}),e.add(`wood`,32,32,t=>{t.fillStyle=`#77583a`,t.fillRect(0,0,32,32),e.dirt(32,32,.2),t.fillStyle=`rgba(0,0,0,.35)`;for(let e=0;e<4;e++)t.fillRect(0,e*8,32,1)}),e.add(`wheel`,16,16,e=>{e.fillStyle=`#0d0d0e`,e.beginPath(),e.arc(8,8,7.6,0,7),e.fill(),e.fillStyle=`#8d8f94`,e.beginPath(),e.arc(8,8,4,0,7),e.fill(),e.fillStyle=`#333`,e.fillRect(7,5,2,6)}),e.add(`carF`,48,24,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,48,24),e.fillStyle=`#222`,e.fillRect(12,9,24,6),e.fillRect(0,18,48,6),e.fillStyle=`#e9e2c0`,e.fillRect(2,8,9,7),e.fillRect(37,8,9,7),e.fillStyle=`#ddd`,e.fillRect(17,17,14,4)}),e.add(`carFon`,48,24,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,48,24),e.fillStyle=`#222`,e.fillRect(12,9,24,6),e.fillRect(0,18,48,6),Jc(e,2,8,9,7,`#fff6cc`),Jc(e,37,8,9,7,`#fff6cc`)}),e.add(`carB`,48,24,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,48,24),e.fillStyle=`#222`,e.fillRect(0,18,48,6),e.fillStyle=`#a01818`,e.fillRect(1,7,10,7),e.fillRect(37,7,10,7),e.fillStyle=`#eee`,e.fillRect(16,13,16,4),e.fillStyle=`#111`,e.fillRect(18,14,12,2)}),e.add(`carS`,64,24,t=>{t.fillStyle=`#fff`,t.fillRect(0,0,64,24),t.fillStyle=`rgba(0,0,0,.45)`,t.fillRect(31,0,1,20),t.fillRect(0,11,64,1),t.fillStyle=`#1a1a1a`,t.fillRect(0,19,64,5),e.dirt(64,24,.1)}),e.add(`carW`,48,16,e=>{e.fillStyle=`#10151d`,e.fillRect(0,0,48,16),e.fillStyle=`#39485a`,e.fillRect(4,2,16,4),e.fillStyle=`#fff`,e.fillRect(23,0,2,16)}),e.add(`fence`,32,32,t=>{t.strokeStyle=`#8b9096`,t.lineWidth=1.4;for(let e=-32;e<64;e+=8)t.beginPath(),t.moveTo(e,0),t.lineTo(e+32,32),t.moveTo(e+32,0),t.lineTo(e,32),t.stroke();e.hard(32,32)})}function al(e,t,n=!1){let r=n?{emit:0}:{};e.box(-.82,.82,.28,.78,-2,2,{f:n?`carFon`:`carF`,b:`carB`,l:`carS`,r:`carS`,t:`w`},t,r),e.box(-.74,.74,.78,1.28,-1.45,.75,{f:`carW`,b:`carW`,l:`carW`,r:`carW`,t:`w`},t,{taper:.22});for(let t of[-1.3,1.25])for(let n of[-.84,.84])e.quad(e.L(n,0,t-.32),e.L(n,0,t+.32),e.L(n,.64,t+.32),e.L(n,.64,t-.32),`wheel`,[.8,.8,.8])}var ol=[15250572,13208930,10118208,7029032,15780004].map(e=>X(e)),sl=[2830138,9051935,2051386,12169632,3227758,8018476,4868686,10246686].map(e=>X(e)),cl=[3885670,2303534,7168848,5595514].map(e=>X(e));function ll(e,t,n){let r=[`lap`,`mpc`,`keys`,`stand`][t%4],i=ol[(t>>3)%ol.length],a=sl[(t>>5)%sl.length],o=cl[(t>>8)%cl.length],s=(t>>10)%2?[.85,.85,.82]:[.15,.15,.16],c=e.L.bind(e),l=(t,n,r,i,a,l,u,d)=>{e.limb(c(t,n,r),c(i,a,l),.115,.1,o,`cloth`),e.limb(c(i,a,l),c(u,.1,d),.105,.12,o,`cloth`);let f=e.O;e.O=c(u,0,d),e.box(-.07,.07,0,.11,-.1,.2,`w`,s),e.O=f},u=(t,n,r)=>{let o=[(n[0]+r[0])/2+t*.1,(n[1]+r[1])/2-.1,(n[2]+r[2])/2-.04];e.limb(c(...n),c(...o),.085,.075,a,`cloth`),e.limb(c(...o),c(...r),.075,.055,a,`cloth`);let s=e.O;e.O=c(...r),e.box(-.045,.045,-.04,.03,-.03,.07,`w`,i),e.O=s},d=n?`lapOn`:`lapOff`,f=n?`mpcOn`:`mpc`,p=n?.75:0,m=(t,n=.62)=>{e.box(-n,n,t-.05,t,.32,.86,`wood`);for(let r of[-n+.05,n-.05])e.box(r-.025,r+.025,0,t-.05,.55,.6,`w`,[.2,.2,.22])},h=(t,n=.48)=>{for(let r of[-1,1]){let i=e.O;e.O=c(r*n,t,.62),e.box(-.12,.12,0,.36,-.1,.1,{f:`spk`,b:`w`,l:`w`,r:`w`,t:`w`},[.55,.55,.58]),e.O=i}},g=.5,_;if(r===`stand`){g=.86,l(-.12,g,0,-.14,.47,.04,-.16,0),l(.12,g,0,.15,.47,.06,.19,.06),m(.92),h(.92),_=[0,1,.5];let t=e.O;e.O=c(0,.92,.58),e.box(-.2,.2,0,.07,-.14,.16,{t:f,f:`w`,l:`w`,r:`w`,b:`w`},[.75,.73,.68],{emit:0}),e.O=t}else if(e.box(-.26,.26,0,.42,-.26,.24,(t>>11)%2?`crate`:`spk`),l(-.12,g,0,-.17,.5,.42,-.16,.42),l(.12,g,0,.18,.5,.42,.22,.48),r===`lap`)_=[0,.64,.34],e.quad(c(-.2,.59,.5),c(.2,.59,.5),c(.2,.59,.22),c(-.2,.59,.22),`w`,[.3,.3,.33]),e.quad(c(.2,.59,.5),c(-.2,.59,.5),c(-.21,.86,.6),c(.21,.86,.6),d,[1,1,1],{emit:p}),e.quad(c(-.2,.59,.505),c(.2,.59,.505),c(.21,.86,.605),c(-.21,.86,.605),`w`,[.42,.42,.46]);else{m(.68,.5),_=[0,.76,.46];let t=e.O;e.O=c(0,.68,.55),r===`mpc`?e.box(-.2,.2,0,.08,-.16,.16,{t:f,f:`w`,l:`w`,r:`w`,b:`w`},[.75,.73,.68]):e.box(-.42,.42,0,.06,-.13,.13,{t:`keys`,f:`w`,l:`w`,r:`w`,b:`w`},[.9,.9,.9]),e.O=t,h(.68,.38)}let v=r===`stand`?.02:.06;return e.limb(c(0,g-.05,0),c(0,g+.3,v),.17,.19,a,`cloth`,6),e.limb(c(0,g+.3,v),c(0,g+.55,v+.04),.2,.13,a,`cloth`,6),e.limb(c(0,g+.52,v+.04),c(0,g+.64,v+.07),.055,.05,i),u(-1,[-.2,g+.47,v+.03],[-.12,_[1],_[2]]),u(1,[.2,g+.47,v+.03],[.12,_[1],_[2]]),{head:[0,g+.62,v+.08],pose:r,hands:_}}function ul(e,t,n,r){let i=.155,a=.33;e.box(-.155,i,0,a,-.14,.14,{f:t,b:`grit`,l:`grit`,r:`grit`,t:`grit`},[1,1,1]),e.box(-.215,-.155,.08,.24,-.06,.07,`w`,r),e.box(i,.215,.08,.24,-.06,.07,`w`,r),e.box(-.185,.185,a,.37,-.03,.03,`w`,r),e.box(-.195,-.165,.2,.35000000000000003,-.025,.025,`w`,r),e.box(.165,.195,.2,.35000000000000003,-.025,.025,`w`,r)}var dl=40,fl=class{c;root=new mn;sky=new mn;path;tex;atlas;r=Uc(71);lamps=[];movers=[];cars=[];mat;add;skyMat;skyAdd;chunks=[];solid=new Map;light=new Map;litFn;near=[];ready=!1;constructor(e){this.c=e,this.r=Uc(e.seed??71),this.path=new el(e.len,e.head,e.hill);let t=this.atlas=new qc(1024,tl(e.code));il(t),e.tiles(t),this.tex=t.tex(),this.mat=Kc(this.tex),this.add=Kc(this.tex,{add:!0}),this.skyMat=Kc(this.tex,{fog:!1}),this.skyMat.depthWrite=!1,this.skyMat.depthTest=!1,this.skyAdd=Kc(this.tex,{fog:!1,add:!0}),this.skyAdd.depthTest=!1,e.lamps?.(this),this.litFn=e.lit(this)}get(e,t,n){let r=Math.floor(t/dl),i=e.get(r);return i||e.set(r,i=new $c(this.atlas.t,n)),i}m(e){let t=e;return this.near=this.lamps.filter(e=>{let n=this.path.P(t);return Math.hypot(e.p[0]-n[0],e.p[2]-n[2])<60}),this.get(this.solid,e,(e,t)=>this.litFn(e,t))}g(e){return this.c.day&&this.c.base?new $c(this.atlas.t):this.get(this.light,e)}at(e,t=0,n=0,r=0){return this.path.at(this.m(e),e,t,n,r)}glowAt(e,t=0,n=0,r=0){return this.path.at(this.g(e),e,t,n,r)}lampLight(e){let t=0,n=0,r=0;for(let i of this.near){let a=(i.p[0]-e[0])**2+((i.p[1]-e[1])*.8)**2+(i.p[2]-e[2])**2,o=i.r*i.r;if(a>o*6)continue;let s=1/(1+3.2*a/o)*(1-a/(o*6));t+=i.c[0]*s,n+=i.c[1]*s,r+=i.c[2]*s}return[t,n,r]}halo(e,t,n,r,i){let a=this.glowAt(e,t,n);a.quad(a.L(-r,-r,0),a.L(r,-r,0),a.L(r,r,0),a.L(-r,r,0),`halo`,i,{emit:1})}tintAt(e,t){let n=this.path.P(e,t,1);this.near=this.lamps.filter(e=>Math.hypot(e.p[0]-n[0],e.p[2]-n[2])<40);let r=this.lampLight(n),i=this.c.tint;return[i[0]+r[0],i[1]+r[1],i[2]+r[2]]}*build(){yield*this.c.build(this);for(let[e,t]of[[this.solid,this.mat],[this.light,this.add]])for(let[n,r]of e){if(r.empty)continue;let e=new Xr(r.geo(),t);e.matrixAutoUpdate=!1,t===this.add&&(e.renderOrder=2),this.root.add(e),this.chunks.push({s:(n+.5)*dl,mesh:e}),yield}this.solid.clear(),this.light.clear();let e=new $c(this.atlas.t),t=new $c(this.atlas.t);this.c.sky(e,t,this.r);for(let[n,r,i]of[[e,this.skyMat,-10],[t,this.skyAdd,-9]])if(!n.empty){let e=new Xr(n.geo(),r);e.renderOrder=i,e.frustumCulled=!1,this.sky.add(e)}this.ready=!0}mover(e,t,n=!1){let r=new Xr(e.geo(),n?this.add:this.mat);return r.frustumCulled=!1,this.root.add(r),this.movers.push({mesh:r,step:(e,n,i)=>t(r,e,n,i)}),r}view(e,t,n){this.sky.position.copy(t);for(let t of this.chunks)t.mesh.visible=t.s>e-45&&t.s<e+n+dl/2}dispose(){this.root.traverse(e=>{e instanceof Xr&&e.geometry.dispose()}),this.sky.traverse(e=>{e instanceof Xr&&e.geometry.dispose()}),this.tex.dispose();for(let e of[this.mat,this.add,this.skyMat,this.skyAdd])e.dispose();this.root.clear(),this.sky.clear(),this.atlas.cv.width=0,this.movers=[],this.chunks=[]}fogColor(){return new xn(...X(this.c.fog))}};function pl(e,t,n,r){let i=r.half||4,a=r.walk||7.5,o=e.path.P.bind(e.path),s=r.tint,c=r.sideTint||s;for(let l=t;l<n;l+=4){let t=e.m(l),n=(e,n,r,i,a,s,c=2)=>{for(let u=0;u<c;u++){let d=l+u*4/c,f=l+(u+1)*4/c;t.quad(o(d,e,r),o(d,n,i),o(f,n,i),o(f,e,r),a,s)}};n(-i,-i/3,0,0,r.tile,s),n(-i/3,i/3,0,0,r.mid||r.tile,s),n(i/3,i,0,0,r.edge||r.tile,s);for(let e of[-1,1]){if(e<0?r.left===!1:r.right===!1)continue;let t=e*i,o=e*(i+.02),s=e*(i+a)/2,l=e*(a+.6);e>0?(n(t,o,0,.15,`w`,[.55,.55,.53]),n(o,s,.15,.15,r.side,c),n(s,l,.15,.15,r.side,c)):(n(o,t,.15,0,`w`,[.55,.55,.53]),n(s,o,.15,.15,r.side,c),n(l,s,.15,.15,r.side,c))}}}function ml(e,t,n,r,i,a,o,s,c,l,u,d,f,p={}){let m=e.path.P.bind(e.path),h=e.m((n+r)/2),g=Math.min(e.path.hill(n),e.path.hill(r)),_=(e,t)=>[e[0],g+t,e[2]],v=t<0?n:r,y=t<0?r:n,b=o+s*c,x=Math.max(1,Math.round(a/5)),S=m(v,t*i),C=m(y,t*i),w=m(v,t*(i+a)),T=m(y,t*(i+a));if(h.grid(_(S,o),_(C,o),_(C,b),_(S,b),l,s,u,f),h.grid(_(w,o),_(S,o),_(S,b),_(w,b),x,s,d,[f[0]*.8,f[1]*.8,f[2]*.8]),h.grid(_(C,o),_(T,o),_(T,b),_(C,b),x,s,d,[f[0]*.8,f[1]*.8,f[2]*.8]),p.roof){let e=p.roofIn??1.6,n=m(v,t*(i+e)),r=m(y,t*(i+e)),a=p.roofH||2.6;h.grid(_(S,b),_(C,b),_(r,b+a),_(n,b+a),l,1,p.roof,p.top||[1,1,1]),h.quad(_(w,b),_(S,b),_(n,b+a),_(w,b+a),`w`,[.3,.32,.36]),h.quad(_(C,b),_(T,b),_(T,b+a),_(r,b+a),`w`,[.3,.32,.36])}else h.quad(_(S,b),_(C,b),_(T,b),_(w,b),`grit`,p.top||[.4,.4,.42]);return{base:g,H:b,A:S,B:C}}function hl(e,t,n,r,i,a,o,s,c=[1,1,1],l=0){let u=e.path.P.bind(e.path),d=t<0?n:r,f=t<0?r:n,p=Math.min(e.path.hill(n),e.path.hill(r)),m=u(d,t*i),h=u(f,t*i);e.m((n+r)/2).quad([m[0],p+a,m[2]],[h[0],p+a,h[2]],[h[0],p+o,h[2]],[m[0],p+o,m[2]],s,c,{emit:l})}function gl(e,t,n,r,i,a=[.05,.05,.06],o=.018){let s=e.m(i),c=t;for(let e=1;e<=5;e++){let i=e/5,l=[t[0]+(n[0]-t[0])*i,t[1]+(n[1]-t[1])*i-Math.sin(i*Math.PI)*r,t[2]+(n[2]-t[2])*i];s.quad([c[0],c[1]-o,c[2]],[l[0],l[1]-o,l[2]],[l[0],l[1]+o,l[2]],[c[0],c[1]+o,c[2]],`w`,a,{flat:!0}),c=l}}function _l(e,t,n){let r=(e,t)=>[Math.sin(e)*Math.cos(t)*300,Math.sin(t)*300,-Math.cos(e)*Math.cos(t)*300],i=(e,r)=>{let i=X(t[r][1]);if(n){let a=Math.abs((e-n.az+Math.PI*3)%(Math.PI*2)-Math.PI);return a=Math.max(0,1-a/n.w)*Math.max(0,1-t[r][0]/55),[i[0]+n.c[0]*a,i[1]+n.c[1]*a,i[2]+n.c[2]*a]}return i};for(let n=0;n<t.length-1;n++)for(let a=0;a<24;a++){let o=a/24*Math.PI*2,s=(a+1)/24*Math.PI*2,c=t[n][0]*Math.PI/180,l=t[n+1][0]*Math.PI/180,u=e.pos.length/3,d=e.t.w;for(let[t,a,u]of[[o,c,n],[s,c,n],[s,l,n+1],[o,l,n+1]])e.pos.push(...r(t,a)),e.uv.push(d[0],d[1]),e.col.push(...i(t,u),0);e.idx.push(u,u+1,u+2,u,u+2,u+3)}}var Z=(e,t,n)=>[Math.sin(e)*t,n,-Math.cos(e)*t],vl=640,yl=236,bl=326,xl=540,Sl=[1.55,.82,.3],Cl=[.75,.85,1],wl=[];for(let e=6,t=0;e<vl;e+=e<yl?19:e<bl?22:26,t++)wl.push({s:e,lat:(t%2?1:-1)*(e>yl&&e<bl?6.6:4.7),c:e>yl&&e<bl?[1.25,.95,.55]:t%7==5?Cl:Sl,h:e>yl&&e<bl?3.6:e>xl?8:6,k:e>yl&&e<bl?`globe`:`arm`});var Tl=[];for(let e=24,t=0;e<595;e+=23,t++){let n=t%2?1:-1;Tl.push({s:e,lat:n*6.1,rot:n*-.75,h:.15})}var El=[{s:60,lat:-7.2,y:3.9,w:6.4,h:3.6,rot:.35},{s:352,lat:-10,y:3.4,w:7.2,h:4,rot:.4},{s:566,lat:9.6,y:4,w:7.2,h:4,rot:-.4}];function Dl(e){let t=(t,n,r)=>{t.fillStyle=`#6a6a70`,t.fillRect(0,0,n,r),e.dirt(n,r,.2,2),e.dirt(n,r,.1),t.fillStyle=`rgba(0,0,0,.28)`;for(let i=0;i<4;i++){let i=e.r()*n,a=e.r()*r;for(let n=0;n<14;n++)t.fillRect(i,a,1,1),i+=e.r()*3-1.5,a+=e.r()*2}};e.add(`asph`,64,64,t),e.add(`dash`,64,64,(e,n,r)=>{t(e,n,r),e.fillStyle=`rgba(226,222,205,.86)`,e.globalAlpha=.9,e.fillRect(30,6,4,34)}),e.add(`edge`,64,64,(e,n,r)=>{t(e,n,r),e.fillStyle=`#3c3c42`,e.fillRect(56,0,8,64),e.fillStyle=`rgba(0,0,0,.4)`,e.fillRect(55,0,1,64)}),e.add(`pave`,64,64,t=>{t.fillStyle=`#8d8a84`,t.fillRect(0,0,64,64),e.dirt(64,64,.16,2),t.fillStyle=`rgba(0,0,0,.3)`;for(let e=0;e<4;e++){t.fillRect(0,e*16,64,1);for(let n=0;n<3;n++)t.fillRect((n*22+e*11)%64,e*16,1,16)}});let n=t=>{t.fillStyle=`#c9bda2`,t.fillRect(0,0,64,64),e.dirt(64,64,.22),t.fillStyle=`rgba(0,0,0,.16)`;for(let e=7;e<64;e+=8)t.fillRect(0,e,64,1);t.fillStyle=`#ddd2b8`,t.fillRect(0,0,64,4),t.fillStyle=`rgba(0,0,0,.35)`,t.fillRect(0,4,64,1)};e.add(`stone`,64,64,n);let r=(t,r,i=!1)=>e.add(t,64,64,t=>{n(t),t.fillStyle=`#e2d8c0`,t.fillRect(17,8,30,50),t.fillStyle=`#4c5257`,t.fillRect(10,11,9,46),t.fillRect(45,11,9,46),t.fillStyle=`rgba(0,0,0,.3)`;for(let e=13;e<56;e+=3)t.fillRect(10,e,9,1),t.fillRect(45,e,9,1);if(r?(Jc(t,20,12,24,45,r),t.save(),t.globalCompositeOperation=`source-atop`,t.fillStyle=`rgba(60,20,0,.35)`,e.r()>.4&&t.fillRect(20,12,7,45),e.r()>.4&&t.fillRect(37,12,7,45),e.r()>.55&&(t.fillStyle=`rgba(10,5,5,.85)`,t.fillRect(29,30,7,27),t.fillRect(30,24,5,6)),t.restore()):(t.fillStyle=`#171a22`,t.fillRect(20,12,24,45),t.fillStyle=`#2c3340`,t.fillRect(21,13,10,20)),t.fillStyle=`#e9e0c9`,t.fillRect(31,12,2,45),t.fillRect(20,27,24,1),i){t.fillStyle=`#0c0c0e`,t.fillRect(2,44,60,2);for(let e=3;e<62;e+=4)t.fillRect(e,44,1,14);t.fillRect(2,57,60,3)}});r(`h0`,null),r(`h1`,null,!0),r(`h2`,`#ffc46b`),r(`h3`,`#ffae4a`,!0),r(`h4`,`#ffe2a4`),r(`h5`,`#7fa7d8`,!0),e.add(`zinc`,64,64,t=>{t.fillStyle=`#5d6774`,t.fillRect(0,0,64,64),e.dirt(64,64,.2),t.fillStyle=`rgba(0,0,0,.3)`;for(let e=0;e<64;e+=8)t.fillRect(e,0,1,64);t.fillStyle=`#c9bda2`,t.fillRect(20,16,24,40),t.fillStyle=`#151820`,t.fillRect(24,21,16,34)}),e.add(`zincOn`,64,64,t=>{t.fillStyle=`#5d6774`,t.fillRect(0,0,64,64),e.dirt(64,64,.2),t.fillStyle=`rgba(0,0,0,.3)`;for(let e=0;e<64;e+=8)t.fillRect(e,0,1,64);t.fillStyle=`#c9bda2`,t.fillRect(20,16,24,40),Jc(t,24,21,16,34,`#ffcf7a`)}),e.add(`iron`,64,64,t=>{t.fillStyle=`#77797c`,t.fillRect(0,0,64,64),e.dirt(64,64,.2),t.fillStyle=`rgba(0,0,0,.4)`;for(let e=0;e<64;e+=3)t.fillRect(0,e,64,1);t.save(),t.translate(32,36),t.rotate(-.12),t.font=`italic 900 24px Impact`,t.textAlign=`center`,t.lineWidth=4,t.strokeStyle=`#111`,t.strokeText(`CLAN`,0,8),t.fillStyle=`#c33b2e`,t.fillText(`CLAN`,0,8),t.restore()}),e.add(`iron2`,64,64,t=>{t.fillStyle=`#5c6a66`,t.fillRect(0,0,64,64),e.dirt(64,64,.2),t.fillStyle=`rgba(0,0,0,.4)`;for(let e=0;e<64;e+=3)t.fillRect(0,e,64,1);t.strokeStyle=`#e8e0cc`,t.lineWidth=3,t.beginPath(),t.moveTo(8,50),t.bezierCurveTo(16,5,26,60,34,22),t.bezierCurveTo(40,10,44,60,58,18),t.stroke()});let i=(t,n,r)=>e.add(t,64,64,t=>{t.fillStyle=r,t.fillRect(0,0,64,64),Jc(t,4,8,34,44,n),Jc(t,43,8,16,54,n),t.save(),t.globalCompositeOperation=`source-atop`,t.fillStyle=`rgba(20,8,0,.6)`;for(let n=0;n<9;n++)t.fillRect(6+e.r()*28,24+e.r()*20,3+e.r()*6,3+e.r()*9);t.fillRect(12,26,6,26),t.restore(),t.fillStyle=r,t.fillRect(50,8,2,54)});i(`sh0`,`#ffd48a`,`#3a1613`),i(`sh1`,`#ffe9b8`,`#12261f`),i(`sh2`,`#c8e4ff`,`#15203a`),i(`sh3`,`#ffb45c`,`#1a1a1c`),nl(e,`s0`,`TABAC`,`#a3161a`,`#fff4dc`),nl(e,`s1`,`BOULANGERIE`,`#5a3412`,`#ffd98c`),nl(e,`s2`,`DISQUES`,`#111`,`#f3efe2`),nl(e,`s3`,`BAR DE NUIT`,`#1a2350`,`#ffce5a`),nl(e,`s4`,`KEBAB`,`#c94b12`,`#fff`),nl(e,`s5`,`LAVERIE`,`#1d5f86`,`#eaf6ff`),nl(e,`s7`,`SKATESHOP`,`#e9e4d6`,`#111`),e.add(`s6`,32,128,e=>{e.fillStyle=`#0c0c0d`,e.fillRect(0,0,32,128),Jc(e,3,3,26,122,`#2a0906`),e.save(),e.globalCompositeOperation=`source-atop`,e.fillStyle=`#ff6a55`,e.font=`900 22px Arial Black, Impact`,e.textAlign=`center`,`HOTEL`.split(``).forEach((t,n)=>e.fillText(t,16,25+n*23)),e.restore()}),e.add(`croix`,32,32,e=>{e.clearRect(0,0,32,32),e.globalAlpha=.8,e.fillStyle=`#49ff8a`,e.fillRect(11,1,10,30),e.fillRect(1,11,30,10),e.fillStyle=`#0d5c30`,e.fillRect(14,5,4,22),e.fillRect(5,14,22,4)}),e.add(`bark`,32,32,t=>{t.fillStyle=`#6d6656`,t.fillRect(0,0,32,32),e.dirt(32,32,.3),t.fillStyle=`#a49c82`;for(let n=0;n<9;n++)t.fillRect(e.r()*28,e.r()*28,5,4)}),e.add(`leaf`,64,64,t=>{for(let n=0;n<340;n++){let n=e.r()*6.28,r=Math.sqrt(e.r())*30,i=50+e.r()*60;t.fillStyle=`rgb(${i*.95|0},${i*1.05|0},${i*.5|0})`,t.fillRect(32+Math.cos(n)*r,30+Math.sin(n)*r*.85,3,3)}});let a=(t,n)=>e.add(t,32,32,t=>{t.fillStyle=`#a9a59c`,t.fillRect(0,0,32,32),e.dirt(32,32,.22),t.fillStyle=`#77736b`,t.fillRect(0,29,32,3),n?Jc(t,6,7,20,15,n):(t.fillStyle=`#14171f`,t.fillRect(6,7,20,15),t.fillStyle=`#262c38`,t.fillRect(7,8,8,6)),t.fillStyle=`#d8d4c8`,t.fillRect(15,7,2,15),e.r()>.5&&(t.fillStyle=`#cfcabd`,t.fillRect(22,23,6,5))});a(`t0`,null),a(`t1`,null),a(`t2`,`#ffd07a`),a(`t3`,`#ffb55a`),a(`t4`,`#9fc0ea`),a(`t5`,`#ffe9bf`),e.add(`beton`,64,64,t=>{t.fillStyle=`#918e88`,t.fillRect(0,0,64,64),e.dirt(64,64,.14,2),t.fillStyle=`rgba(0,0,0,.25)`,t.fillRect(0,0,64,1),t.fillRect(0,0,1,64),t.fillStyle=`rgba(0,0,0,.14)`;for(let n=0;n<6;n++)t.fillRect(e.r()*60,0,2,20+e.r()*40)}),rl(e,`g0`,`THE ROOM`,`#8c8983`,`#d8202a`,`#f2ecdf`),rl(e,`g1`,`71 CLAN`,`#8c8983`,`#e9e3d2`,`#3a5fa8`),rl(e,`g2`,`MPC 4 LIFE`,`#8c8983`,`#e0a21c`,`#5a1c12`),rl(e,`g3`,`RIDE`,`#8c8983`,`#6fc3b0`,`#16323a`),e.add(`metro`,128,32,e=>{e.fillStyle=`#cfd4cf`,e.fillRect(0,0,128,32),e.fillStyle=`#2b7a58`,e.fillRect(0,18,128,10);for(let t=0;t<6;t++)Jc(e,4+t*21,5,15,11,`#fff0c4`)}),e.add(`eau`,64,64,t=>{t.fillStyle=`#0d1322`,t.fillRect(0,0,64,64);for(let n=0;n<60;n++)t.fillStyle=e.r()>.8?`#5a3f22`:`#1a2338`,t.fillRect(e.r()*56,e.r()*64,4+e.r()*12,1)}),e.add(`rail`,32,32,e=>{e.fillStyle=`#1a3a2f`,e.fillRect(0,0,32,3),e.fillRect(0,28,32,4);for(let t=1;t<32;t+=6)e.fillRect(t,0,2,32);e.beginPath(),e.arc(16,16,7,0,7),e.lineWidth=2,e.strokeStyle=`#1a3a2f`,e.stroke()}),e.add(`bleu`,128,64,e=>{Jc(e,0,0,128,64,`#1c4a94`),e.save(),e.globalCompositeOperation=`source-atop`,e.strokeStyle=`#e8eef8`,e.lineWidth=2,e.strokeRect(3,3,122,58),e.fillStyle=`#fff`,e.font=`900 19px Arial`,e.textAlign=`left`,e.fillText(`LE MONDE`,12,27),e.font=`700 13px Arial`,e.fillText(`TUNNEL  200 m`,12,49),e.fillRect(110,18,4,30),e.beginPath(),e.moveTo(104,24),e.lineTo(112,10),e.lineTo(120,24),e.fill(),e.restore()})}function*Ol(e){let t=e.r,n=e.path.P.bind(e.path),r=e=>e[Math.floor(t()*e.length)];pl(e,-60,yl,{tile:`asph`,mid:`dash`,edge:`edge`,side:`pave`}),yield,pl(e,yl,bl,{tile:`asph`,mid:`dash`,edge:`edge`,side:`pave`,walk:7.2}),pl(e,bl,680,{tile:`asph`,mid:`dash`,edge:`edge`,side:`beton`,walk:8}),yield;for(let t of wl){let n=e.at(t.s,t.lat,.1),r=t.lat<0?1:-1,i=[.16,.2,.2];if(t.k===`globe`)n.limb(n.L(0,0,0),n.L(0,3.4,0),.09,.05,i),n.box(-.18,.18,3.4,3.8,-.18,.18,`w`,[1.3,1.05,.7],{emit:1}),e.halo(t.s,t.lat,t.h+.1,1.5,[.9,.6,.3]);else{n.limb(n.L(0,0,0),n.L(0,t.h-.3,0),.1,.06,i),n.limb(n.L(0,t.h-.3,0),n.L(r*1.3,t.h,0),.06,.05,i),n.box(r*1.3-.3,r*1.3+.3,t.h-.06,t.h+.08,-.14,.14,`w`,[t.c[0],t.c[1]*1.1,t.c[2]*1.5],{emit:1}),e.halo(t.s,t.lat+r*1.3,t.h,1.7,[t.c[0]*.62,t.c[1]*.62,t.c[2]*.62]);let a=e.glowAt(t.s,t.lat+r*1.3,0);a.quad(a.L(-2.4,0,0),a.L(2.4,0,0),a.L(.3,t.h,0),a.L(-.3,t.h,0),`cone`,[t.c[0]*.3,t.c[1]*.3,t.c[2]*.3],{emit:1})}}yield;let i=[`s0`,`s1`,`s2`,`s3`,`s4`,`s5`,`s7`],a=0;for(let n of[-1,1]){let o=-54;for(;o<228;){let s=3+Math.floor(t()*3),c=s*3.1,l=4+Math.floor(t()*2),u=Math.min(234,o+c),d=.86+t()*.24,f=[d,d*.97,d*.92],p=Math.floor(t()*2);ml(e,n,o,u,7.6,12,.15,1,3.6,s,()=>`stone`,`stone`,f);let{base:m,A:h,B:g}=ml(e,n,o,u,7.6,12,3.75,l,3.2,s,(e,n)=>t()<.3?r([`h2`,`h4`,n===p||n===3?`h3`:`h2`,`h5`]):n===p||n===3?`h1`:`h0`,`stone`,f,{roof:t()<.3?`zincOn`:`zinc`,roofH:2.8}),_=t()<.62,v=r(_?[`sh0`,`sh1`,`sh2`,`sh3`]:[`iron`,`iron2`]),y=e.m((o+u)/2),b=(t,r,i=0)=>{let a=e.path.head((o+u)/2);return[t[0]-Math.cos(a)*n*i,m+r,t[2]-Math.sin(a)*n*i]};y.grid(b(h,.2,.08),b(g,.2,.08),b(g,2.85,.08),b(h,2.85,.08),s,1,v);let x=i[a++%i.length];if((_||t()<.5)&&(hl(e,n,o+c*.18,u-c*.18,7.45,2.9,3.65,x,_?[1,1,1]:[.5,.5,.5]),_)){let t=(o+u)/2,r=e.glowAt(t,n*5.8,.18);r.quad(r.L(-2.6,0,3),r.L(2.6,0,3),r.L(2.6,0,-3),r.L(-2.6,0,-3),`halo`,[.5,.32,.14],{emit:1})}if(_&&t()<.55){let e=r([`r`,`v`,`b`]),t=e===`r`?[.62,.14,.1]:e===`v`?[.12,.34,.22]:[.14,.2,.4];y.quad(b(h,2.5,1.5),b(g,2.5,1.5),b(g,3,.1),b(h,3,.1),`cloth`,t),y.quad(b(h,2.28,1.5),b(g,2.28,1.5),b(g,2.5,1.5),b(h,2.5,1.5),`cloth`,[t[0]*1.5,t[1]*1.5,t[2]*1.5])}if(t()<.22){let t=e.at(u-.6,n*6.9,4.4);t.quad(t.L(-.42,0,0),t.L(.42,0,0),t.L(.42,3.2,0),t.L(-.42,3.2,0),`s6`),e.halo(u-.6,n*6.9,6,2,[.4,.1,.06])}else if(t()<.2){let t=e.at(u-.6,n*6.9,3.7);t.quad(t.L(-.5,0,0),t.L(.5,0,0),t.L(.5,1,0),t.L(-.5,1,0),`croix`),e.halo(u-.6,n*6.9,4.2,1.5,[.08,.45,.2])}for(let r=0;r<2;r++)e.at(o+2+t()*(c-4),n*(10+t()*3),3.75+l*3.2+2.4).box(-.5,.5,0,1.4,-.3,.3,`stone`,[.6,.5,.42]);o=u+(t()<.16&&u<216?5:0),yield}}for(let n=14,r=0;n<230;n+=19,r++){let i=r%2?-1:1,a=e.at(n,i*5,.12),o=4.6+t();a.limb(a.L(0,0,0),a.L(.1,o,0),.2,.12,[1,1,1],`bark`),a.limb(a.L(.1,o-.8,0),a.L(1,o+1,.3),.09,.05,[1,1,1],`bark`,4);for(let e=0;e<4;e++){let n=1.7+t()*.5,r=(t()-.5)*1.5,i=o+.6+t()*1.2,s=e*.8,c=Math.cos(s)*n,l=Math.sin(s)*n;a.quad(a.L(r-c,i-n,-l),a.L(r+c,i-n,l),a.L(r+c,i+n,l),a.L(r-c,i+n,-l),`leaf`,[1.1,1,.8])}}let o=[8003359,2767964,12105390,2111276,1842208,9073728].map(e=>X(e,1.1));for(let n=2;n<228;n+=5.6){if(t()<.4)continue;let r=t()<.55?-1:1;r>0&&t()<.5||al(e.at(n,r*3.5,.02,r<0?Math.PI:0),o[Math.floor(t()*o.length)])}yield;for(let t=yl;t<bl;t+=3)for(let r of[-1,1]){let i=e.m(t);i.quad(n(t,r*7.1,.15),n(t+3,r*7.1,.15),n(t+3,r*7.1,1.15),n(t,r*7.1,1.15),`rail`,[1.6,1.6,1.5]),i.quad(n(t,r*7.25,-6),n(t+3,r*7.25,-6),n(t+3,r*7.25,.15),n(t,r*7.25,.15),`stone`,[.7,.7,.7])}for(let r=216;r<346;r+=20)for(let i of[-1,1])for(let a=0;a<7;a++){let o=e.m(r),s=7.3+a*20,c=s+20,l=-5.5-e.path.hill(r);if(o.quad(n(r,i*s,l),n(r,i*c,l),n(r+20,i*c,l),n(r+20,i*s,l),`eau`,[1.6,1.5,1.5],{flat:!0}),t()<.6){let a=e.g(r),o=s+t()*16,c=r+t()*14;a.quad(n(c,i*o,l+.1),n(c,i*(o+1.6),l+.1),n(c+9,i*(o+1.6),l+.1),n(c+9,i*o,l+.1),`cone`,[.8,.45,.16],{emit:1})}}yield;for(let i of[-1,1]){for(let n=336,a=0;n<xl;n+=34,a++){if(n>420&&n<452)continue;let a=9+Math.floor(t()*7),o=6+Math.floor(t()*3),s=.72+t()*.3;ml(e,i,n,n+o*2.7,17+t()*8,13,0,a,2.75,o,()=>t()<.3?r([`t2`,`t3`,`t4`,`t5`]):r([`t0`,`t1`]),`beton`,[s,s*.98,s*.95]),yield}for(let t=328,r=0;t<xl;t+=8,r++){let a=e.m(t),o=i;a.quad(n(t,o*8,.15),n(t,o*17,.05),n(t+8,o*17,.05),n(t+8,o*8,.15),`beton`,[.75,.8,.72]),t>424&&t<446||((r+ +(i>0))%4<2?(hl(e,i,t,t+8,8.6,.1,2.5,`beton`),r%3==0&&hl(e,i,t+.8,t+7.2,8.55,.3,2.45,[`g0`,`g1`,`g2`,`g3`][(r/3+ +(i>0))%4|0],[1.15,1.15,1.15])):a.grid(n(i<0?t:t+8,o*8.6,.1),n(i<0?t+8:t,o*8.6,.1),n(i<0?t+8:t,o*8.6,2.8),n(i<0?t:t+8,o*8.6,2.8),4,1,`fence`,[.2,.2,.24]))}}for(let t of[-12,12]){let n=e.at(390,t,0);n.limb(n.L(0,0,0),n.L(0,3.4,0),.08,.08,[.3,.3,.32]),n.box(-.9,.9,2.9,4,-.05,.05,`w`,[.8,.78,.7]),n.limb(n.L(-.25,3.05,.3),n.L(.25,3.05,.3),.03,.03,[1,.35,.1])}{for(let t of[-3.2,3.2])for(let n=-90;n<90;n+=9){let r=e.at(436,0,0);r.quad(r.L(n,6.4,t),r.L(n+9,6.4,t),r.L(n+9,7.6,t),r.L(n,7.6,t),`rail`,[2.2,2.2,2]),r.quad(r.L(n,6.4,-3.2),r.L(n+9,6.4,-3.2),r.L(n+9,6.4,3.2),r.L(n,6.4,3.2),`beton`,[.5,.5,.5])}for(let t of[-27,-9.4,9.4,27])for(let n of[-2.6,2.6]){let r=e.at(436,0,0);r.limb(r.L(t,0,n),r.L(t,6.4,n),.34,.28,[.34,.5,.44],`grit`,6)}let t=e.path.at(new $c(e.atlas.t),436,0,7.6);t.O=[0,0,0];for(let e=0;e<4;e++){let n=e*12.4;t.grid(t.L(n,0,1.3),t.L(n+12,0,1.3),t.L(n+12,2.6,1.3),t.L(n,2.6,1.3),2,1,`metro`,[.45,.45,.5]),t.quad(t.L(n+12,0,-1.3),t.L(n,0,-1.3),t.L(n,2.6,-1.3),t.L(n+12,2.6,-1.3),`metro`,[.45,.45,.5]),t.quad(t.L(n,2.6,1.3),t.L(n+12,2.6,1.3),t.L(n+12,2.6,-1.3),t.L(n,2.6,-1.3),`w`,[.2,.2,.22])}let r=n(436,0,7.7),i=e.path.head(436);e.mover(t,(e,t)=>{let n=t*15%330-190;e.position.set(r[0]+Math.cos(i)*n,r[1],r[2]+Math.sin(i)*n)})}for(let t=340;t<xl;t+=26){let r=n(t,-8.2,6.2),i=n(t+26,-8.2,6.2),a=e.at(t,-8.2,0);a.limb(a.L(0,0,0),a.L(0,6.6,0),.1,.08,[.4,.36,.32],`wood`),gl(e,r,i,.7,t),gl(e,[r[0],r[1]+.3,r[2]],[i[0],i[1]+.3,i[2]],.6,t)}yield;for(let t of[-1,1])for(let n=xl;n<664;n+=8)hl(e,t,n,n+8,8,.1,4.2,`beton`,[.85,.85,.9]),n%24<8&&hl(e,t,n+1,n+7,7.95,.5,3.2,[`g3`,`g0`,`g1`][(n/8|0)%3],[1.1,1.1,1.1]);{let t=e.at(574,0,0);for(let e of[-7.2,7.2])t.limb(t.L(e,0,0),t.L(e,7.6,0),.16,.14,[.4,.42,.45]);t.box(-7.3,7.3,7.2,7.5,-.1,.1,`w`,[.4,.42,.45]),t.quad(t.L(-3.6,5.3,.15),t.L(3.6,5.3,.15),t.L(3.6,8.7,.15),t.L(-3.6,8.7,.15),`bleu`)}kl(e,634);for(let[t,r]of[[0,0],[150,2]]){let i=new $c(e.atlas.t),a=new $c(e.atlas.t);al(i,[o[r][0]*.5,o[r][1]*.5,o[r][2]*.5],!0);for(let e of[-.62,.62])a.quad(a.L(e-.9,-.3,2.1),a.L(e+.9,-.3,2.1),a.L(e+.9,1.5,2.1),a.L(e-.9,1.5,2.1),`halo`,[.9,.85,.65],{emit:1});a.quad(a.L(-1.6,.05,11),a.L(1.6,.05,11),a.L(1,.05,2.2),a.L(-1,.05,2.2),`halo`,[.4,.38,.3],{emit:1});let s=90+t,c={s};e.cars.push(c);let l=(r,i,a,o)=>{i&&(s-=a*12,s<o-30&&(s=o+170+t*.4));let l=n(s,-1.7,0),u=e.path.head(s);r.visible=s<620,c.s=s,r.position.set(l[0],l[1],l[2]),r.rotation.y=-u};e.mover(i,(e,t,n,r)=>l(e,!0,n,r)),e.mover(a,(e,t,n,r)=>l(e,!1,n,r),!0)}}function kl(e,t,n=[.8,.8,.82]){let r=e.at(t,0,0),i=5.6,a=r.L(i,0,0),o=r.L(i,0,-34);for(let e=1;e<=10;e++){let t=e/10*Math.PI,s=r.L(Math.cos(t)*i,Math.sin(t)*i*1.05,0),c=r.L(Math.cos(t)*i,Math.sin(t)*i*1.05,-34),l=e=>(e-.5)*34;r.quad(s,a,r.L(l(1-(e-1)/10),12,0),r.L(l(1-e/10),12,0),`beton`,n),r.quad(a,s,c,o,`beton`,[.14,.12,.12],{emit:1}),(e===3||e===7)&&r.quad(r.L(Math.cos(t)*i*.97,Math.sin(t)*i,-1),r.L(Math.cos(t)*i*.97,Math.sin(t)*i+.16,-1),r.L(Math.cos(t)*i*.97,Math.sin(t)*i+.16,-33),r.L(Math.cos(t)*i*.97,Math.sin(t)*i,-33),`w`,[1.4,.8,.35],{emit:1}),a=s,o=c}r.quad(r.L(-17,0,0),r.L(-5.6,0,0),r.L(-5.6,12,0),r.L(-17,12,0),`beton`,n),r.quad(r.L(i,0,0),r.L(17,0,0),r.L(17,12,0),r.L(i,12,0),`beton`,n),r.quad(r.L(-5.6,0,-34),r.L(i,0,-34),r.L(i,7,-34),r.L(-5.6,7,-34),`w`,[0,0,0],{emit:1})}var Al={code:`FR`,len:vl,night:!0,head:e=>.5*Math.sin(e/74)+.16*Math.sin(e/27+1),hill:e=>1.6*Math.sin(e/60)*Hc((yl-e)/60)+2.2*Math.max(0,Math.sin((e-yl)/90*Math.PI))*(e>yl&&e<bl),fog:1511962,near:18,far:135,tint:[.34,.33,.44],spots:Tl,boards:El,tiles:Dl,lamps:e=>{for(let t of wl)e.lamps.push({p:e.path.P(t.s,t.lat+(t.k===`arm`?t.lat<0?1.3:-1.3:0),t.h),c:t.c,r:t.k===`globe`?9:11})},lit:e=>(t,n)=>{let r=e.lampLight(t),i=.2+.1*n[1];return[i*.95+r[0],i*.92+r[1],i*1.35+r[2]]},build:Ol,sky:(e,t,n)=>{_l(e,[[-12,1511962],[0,2759708],[7,2366506],[22,1316392],[50,658456],[90,329229]],{az:.5,c:[.2,.1,.03],w:1.5});for(let t=0;t<70;t++){let t=Z(n()*6.28,200,60+n()*160),r=.5+n()*.5;e.quad(t,[t[0]+r,t[1],t[2]],[t[0]+r,t[1]+r,t[2]],[t[0],t[1]+r,t[2]],`w`,[.5+n()*.5,.55+n()*.4,.7],{emit:1})}for(let t=0;t<90;t++){let r=t/90*6.283,i=210-n()*30,a=7+n()*13+(n()<.1?22:0),o=9+n()*8,s=Z(r-o/i/2,i,-14),c=Z(r+o/i/2,i,-14),l=.055+n()*.03;e.quad(s,c,[c[0],a,c[2]],[s[0],a,s[2]],`w`,[l*1.25,l,l*1.2],{emit:1});for(let t=0;t<4;t++)if(n()<.6){let t=n(),r=-2+n()*(a-2),i=[s[0]+(c[0]-s[0])*t,r,s[2]+(c[2]-s[2])*t];i[0]*=.98,i[2]*=.98,e.quad(i,[i[0]+.9,r,i[2]],[i[0]+.9,r+1.1,i[2]],[i[0],r+1.1,i[2]],`w`,n()<.8?[.75,.5,.2]:[.5,.6,.8],{emit:1})}}let r=.62,i=Z(r,185,0),a=[Math.cos(r),0,Math.sin(r)],o=(e,t)=>[i[0]+a[0]*e,t,i[2]+a[2]*e],s=[[13,-10],[8.2,6],[5,18],[2.6,36],[1.2,58],[.5,78]],c=[.55,.33,.13];for(let t=0;t<5;t++){let[n,r]=s[t],[i,a]=s[t+1],l=1.5-t*.22;for(let t of[-1,1])e.quad(o(t*n-l,r),o(t*n+l,r),o(t*i+l*.8,a),o(t*i-l*.8,a),`w`,c,{emit:1});t<4&&e.quad(o(-i-1,a-.9),o(i+1,a-.9),o(i+1,a+.9),o(-i-1,a+.9),`w`,[.7,.43,.18],{emit:1});for(let t=0;t<3;t++){let s=t/3,c=(t+1)/3,l=e=>n+(i-n)*e,u=e=>r+(a-r)*e;for(let t of[-1,1])e.quad(o(-t*l(s),u(s)),o(-t*l(s)+.7,u(s)),o(t*l(c)+.7,u(c)),o(t*l(c),u(c)),`w`,[.36,.21,.09],{emit:1})}}let l=(e,n,r)=>t.quad([e[0]-a[0]*n,e[1]-n,e[2]-a[2]*n],[e[0]+a[0]*n,e[1]-n,e[2]+a[2]*n],[e[0]+a[0]*n,e[1]+n,e[2]+a[2]*n],[e[0]-a[0]*n,e[1]+n,e[2]-a[2]*n],`halo`,r,{emit:1});l(o(0,79),7,[1,.8,.5]),l(o(0,20),46,[.28,.15,.05]);let u=Z(-.7,190,95);l(u,26,[.16,.18,.24]),e.quad([u[0]-5,u[1]-6,u[2]],[u[0]+5,u[1]-6,u[2]],[u[0]+7,u[1]+5,u[2]],[u[0]-4,u[1]+6,u[2]],`grit`,[.95,.92,.82],{emit:1})}},jl=640,Ml=226,Nl=452,Pl=(()=>{let e=[-.62,.42,-.55],t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]})(),Fl=[];for(let e=24,t=0;e<595;e+=23,t++){let n=t%2?1:-1;Fl.push({s:e,lat:n*6.1,rot:n*-.75,h:.15})}var Il=[{s:96,lat:9.6,y:3.6,w:7,h:3.9,rot:-.42},{s:330,lat:-10.4,y:3.6,w:7,h:3.9,rot:.42},{s:548,lat:10,y:3.4,w:7.2,h:4,rot:-.4}],Ll=[14256714,5219237,14727247,13065034,8037212,14263200,6259637,15063485,11884602,11884602,11030326];function Rl(e){let t=(t,n,r)=>{t.fillStyle=`#8d827c`,t.fillRect(0,0,n,r),e.dirt(n,r,.16,2),t.fillStyle=`rgba(0,0,0,.1)`;for(let n=0;n<3;n++)t.fillRect(e.r()*50,e.r()*50,6+e.r()*14,5+e.r()*10)};e.add(`asph`,64,64,t),e.add(`dash`,64,64,(e,n,r)=>{t(e,n,r),e.fillStyle=`rgba(240,180,50,.95)`,e.fillRect(28,0,3,64),e.fillRect(34,0,3,64)}),e.add(`edge`,64,64,(n,r,i)=>{t(n,r,i),n.fillStyle=`#c9a883`;for(let t=0;t<60;t++)n.fillRect(44+e.r()*20,e.r()*64,2,1)}),e.add(`onda`,64,64,t=>{for(let e=0;e<64;e++)for(let n=0;n<64;n++){let r=Math.sin(e/64*Math.PI*2)*9;t.fillStyle=((n+r)/32%1+1)%1<.5?`#f1ece0`:`#26262b`,t.fillRect(n,e,1,1)}e.dirt(64,64,.22,2)}),e.add(`terra`,64,64,t=>{t.fillStyle=`#b5623a`,t.fillRect(0,0,64,64),e.dirt(64,64,.32),t.fillStyle=`rgba(90,40,20,.4)`;for(let n=0;n<26;n++)t.fillRect(e.r()*62,e.r()*62,2,2)}),e.add(`cimento`,64,64,t=>{t.fillStyle=`#b3a898`,t.fillRect(0,0,64,64),e.dirt(64,64,.14,2),t.fillStyle=`rgba(0,0,0,.2)`,t.fillRect(0,0,64,1),t.fillRect(0,0,1,64)}),e.add(`mato`,64,64,t=>{t.fillStyle=`#4e7a35`,t.fillRect(0,0,64,64),e.dirt(64,64,.3);for(let n=0;n<160;n++)t.fillStyle=[`#6c9a3e`,`#3a602a`,`#87ab4c`][n%3],t.fillRect(e.r()*64,e.r()*60,1,4)}),e.add(`areia`,64,64,t=>{t.fillStyle=`#e3c394`,t.fillRect(0,0,64,64),e.dirt(64,64,.22),t.fillStyle=`rgba(120,80,40,.25)`;for(let n=0;n<40;n++)t.fillRect(e.r()*60,e.r()*64,3,1)}),e.add(`mar`,64,64,t=>{t.fillStyle=`#2f8f94`,t.fillRect(0,0,64,64);for(let n=0;n<90;n++)t.fillStyle=[`#4db3ad`,`#ffd3a0`,`#1f6f7d`,`#267a85`][n%4],t.fillRect(e.r()*54,e.r()*64,4+e.r()*12,1)}),e.add(`espuma`,64,32,t=>{for(let n=0;n<420;n++){let n=e.r()*e.r()*32;t.fillStyle=`#f7efe2`,t.fillRect(e.r()*64,n,3,1)}t.fillStyle=`#fff`,t.fillRect(0,0,64,5)});let n=t=>{t.fillStyle=`#e6e0d6`,t.fillRect(0,0,64,64),e.dirt(64,64,.28),t.fillStyle=`rgba(60,30,20,.28)`;for(let e=0;e<64;e+=6){t.fillRect(0,e,64,1);for(let n=e/6%2?0:6;n<64;n+=12)t.fillRect(n,e,1,6)}t.fillStyle=`#a9a196`,t.fillRect(0,0,64,5),t.fillRect(0,0,4,64)},r=t=>{t.fillStyle=`#f2efe8`,t.fillRect(0,0,64,64),e.dirt(64,64,.22),t.fillStyle=`rgba(60,30,10,.15)`;for(let n=0;n<6;n++)t.fillRect(e.r()*60,0,2,12+e.r()*40)},i=(t,n,r,i=!1)=>e.add(t,64,64,e=>{if(n(e),e.fillStyle=`#cfc6b6`,e.fillRect(18,16,28,i?48:28),r?Jc(e,21,19,22,i?45:22,r):(e.fillStyle=`#1f2226`,e.fillRect(21,19,22,i?45:22),e.fillStyle=`#4b6070`,e.fillRect(22,20,8,8)),e.fillStyle=`#3c3f44`,!i)for(let t=21;t<44;t+=4)e.fillRect(t,19,1,22)});e.add(`b0`,64,64,n),e.add(`p0`,64,64,r),i(`b1`,n,null),i(`b2`,n,`#ffd27a`),i(`p1`,r,null),i(`p2`,r,`#ffc766`),i(`b3`,n,null,!0),i(`p3`,r,`#7a3a20`,!0);let a=(t,n)=>e.add(t,64,64,t=>{t.fillStyle=`#f4eee2`,t.fillRect(0,0,64,64),e.dirt(64,64,.14),n?Jc(t,6,12,34,34,n):(t.fillStyle=`#31434e`,t.fillRect(6,12,34,34),t.fillStyle=`#e6a77a`,t.fillRect(8,14,9,12)),t.fillStyle=`#f4eee2`,t.fillRect(22,12,2,34),t.fillStyle=`rgba(60,90,90,.75)`,t.fillRect(2,42,44,14),t.fillStyle=`#cfc5b2`,t.fillRect(0,56,64,5),t.fillStyle=`#c4c0b6`,t.fillRect(49,26,11,9),t.fillStyle=`#75736c`,t.fillRect(51,28,7,5)});a(`a0`,null),a(`a1`,null),a(`a2`,`#ffdf9c`),nl(e,`s0`,`BOTECO`,`#e7b52c`,`#7a1a12`),nl(e,`s1`,`AÇAÍ`,`#4a1b5e`,`#ffffff`),nl(e,`s2`,`DISCOS`,`#0f5a3c`,`#ffe27a`),nl(e,`s3`,`PADARIA`,`#b8321f`,`#fff0cf`),nl(e,`s4`,`BARBEARIA`,`#17355e`,`#f4f4f4`),nl(e,`s5`,`SKATE`,`#111`,`#ff9d2e`),e.add(`loja`,64,64,t=>{t.fillStyle=`#f0ebe0`,t.fillRect(0,0,64,64),e.dirt(64,64,.2),Jc(t,6,8,52,56,`#ffcf86`),t.save(),t.globalCompositeOperation=`source-atop`,t.fillStyle=`rgba(60,20,8,.65)`,t.fillRect(6,42,30,22);for(let n=0;n<12;n++)t.fillRect(8+e.r()*46,14+e.r()*16,3,7);t.restore()}),e.add(`porta`,64,64,e=>{e.fillStyle=`#c9ccd0`,e.fillRect(0,0,64,64),e.fillStyle=`rgba(0,0,0,.3)`;for(let t=0;t<64;t+=3)e.fillRect(0,t,64,1);e.save(),e.translate(32,34),e.rotate(.1),e.font=`italic 900 26px Impact`,e.textAlign=`center`,e.lineWidth=5,e.strokeStyle=`#1a2a6a`,e.strokeText(`BAILE`,0,8),e.fillStyle=`#ffd23c`,e.fillText(`BAILE`,0,8),e.restore()}),rl(e,`g0`,`THE ROOM`,`#d9cfb8`,`#e0442e`,`#1b5e52`),rl(e,`g1`,`SÓ GRAVE`,`#d9cfb8`,`#ffcf33`,`#1d3f8a`),rl(e,`g2`,`71 CLÃ`,`#d9cfb8`,`#39a36b`,`#f5f0df`),rl(e,`g3`,`MORRO`,`#d9cfb8`,`#f08a32`,`#4a1d5c`),e.add(`palma`,64,64,e=>{e.lineCap=`round`;for(let t=0;t<9;t++){let n=t/9*6.283+.2,r=32+Math.cos(n)*31,i=26+Math.sin(n)*22+8;e.strokeStyle=t%2?`#4f7a2f`:`#38602a`,e.lineWidth=3,e.beginPath(),e.moveTo(32,24),e.quadraticCurveTo((32+r)/2,(24+i)/2-11,r,i),e.stroke(),e.lineWidth=1.4;for(let t=2;t<10;t++){let a=t/10,o=32+(r-32)*a,s=24+(i-24)*a-11*Math.sin(a*Math.PI)*.7;e.beginPath(),e.moveTo(o,s),e.lineTo(o+Math.cos(n)*2,s+8),e.stroke()}}}),e.add(`tronco`,16,64,t=>{t.fillStyle=`#a88f6c`,t.fillRect(0,0,16,64),e.dirt(16,64,.3),t.fillStyle=`rgba(60,40,20,.4)`;for(let e=0;e<64;e+=5)t.fillRect(0,e,16,1)}),e.add(`folha`,64,64,t=>{for(let n=0;n<420;n++){let n=e.r()*6.28,r=Math.sqrt(e.r())*30,i=70+e.r()*80;t.fillStyle=`rgb(${i*.62|0},${i|0},${i*.34|0})`,t.fillRect(32+Math.cos(n)*r,31+Math.sin(n)*r*.9,4,3)}}),e.add(`placa`,128,64,e=>{Jc(e,0,0,128,64,`#1a7a4c`),e.save(),e.globalCompositeOperation=`source-atop`,e.strokeStyle=`#e8f8ee`,e.lineWidth=2,e.strokeRect(3,3,122,58),e.fillStyle=`#fff`,e.font=`900 19px Arial`,e.fillText(`O MUNDO`,12,27),e.font=`700 13px Arial`,e.fillText(`TÚNEL  200 m`,12,49),e.fillRect(110,18,4,30),e.beginPath(),e.moveTo(104,24),e.lineTo(112,10),e.lineTo(120,24),e.fill(),e.restore()}),e.add(`nuvem`,128,32,t=>{for(let n=0;n<300;n++){let n=e.r()*128,r=16+(e.r()-.5)*22*Math.sin(n/128*Math.PI);t.fillStyle=`#fff`,t.fillRect(n,r,6+e.r()*12,1.6)}})}function*zl(e){let t=e.r,n=e.path.P.bind(e.path),r=e=>e[Math.floor(t()*e.length)],i=(e=1)=>X(r(Ll),e*1.12);pl(e,-60,Ml,{tile:`asph`,mid:`dash`,edge:`edge`,side:`onda`,walk:9}),yield,pl(e,Ml,Nl,{tile:`asph`,mid:`dash`,edge:`edge`,side:`cimento`,walk:7.4}),pl(e,Nl,680,{tile:`asph`,mid:`dash`,edge:`edge`,side:`terra`,walk:9}),yield;for(let t=-60;t<246;t+=8){let r=e.m(t),i=(e,i,a,o,s,c=[1,1,1],l=!1)=>r.quad(n(t,-i,o),n(t,-e,a),n(t+8,-e,a),n(t+8,-i,o),s,c,{flat:l});i(9.5,9.6,.15,-.8,`cimento`);for(let e=0;e<3;e++)i(9.1+e*7,16.1+e*7,-.8-e*.3,-1.1-e*.3,`areia`);r.quad(n(t,-33,-1.72),n(t,-29,-1.66),n(t+8,-29,-1.66),n(t+8,-33,-1.72),`espuma`,[1.1,1,.95],{flat:!0})}for(let t=-60;t<286;t+=20)for(let r=0;r<9;r++){let i=29+r*20,a=e.m(t),o=1.05-r*.03;a.quad(n(t,-i-20,-1.8),n(t,-i,-1.8),n(t+20,-i,-1.8),n(t+20,-i-20,-1.8),`mar`,[o*1.05,o*.95,o*.92],{flat:!0})}for(let n=4,r=0;n<Ml;n+=13,r++){let i=r%3==2?1:-1;Vl(e,n,i*8.3,.15,6.5+t()*2.4)}for(let t=46;t<206;t+=76){let n=e.at(t,-12.5,-.7);n.box(-2,2,0,1.1,-1.6,1.6,`p0`,X(14727247));for(let e of[-1.8,1.8])for(let t of[-1.4,1.4])n.limb(n.L(e,1,t),n.L(e,2.6,t),.05,.05,[.6,.5,.4]);n.box(-2.6,2.6,2.6,2.75,-2.2,2.2,`wood`,[1.1,.9,.7]);let r=e.at(t,-9.9,1.75);r.quad(r.L(-1.6,0,1.9),r.L(1.6,0,1.9),r.L(1.6,.8,1.9),r.L(-1.6,.8,1.9),`s1`)}for(let n=0;n<16;n++){let n=8+t()*206,r=-13-t()*13,a=e.at(n,r,-1.3),o=i(1.1);a.limb(a.L(0,0,0),a.L(0,2.1,0),.03,.03,[.9,.9,.85],`w`,3),a.limb(a.L(0,1.7,0),a.L(0,2.2,0),1.2,.02,o,`cloth`,6)}yield;{let n=-54,i=0;for(;n<220;){let a=4+Math.floor(t()*3),o=a*3.3,s=4+Math.floor(t()*7),c=Math.min(225,n+o),l=X(r([15918024,15317146,13623510,15781774,14205654,15262938]),1.05);n<90||n>104-o?ml(e,1,n,c,9.2,13,.15,1,3.6,a,()=>t()<.6?`loja`:`porta`,`p0`,l):ml(e,1,n,c,9.2,13,.15,1,3.6,a,()=>`porta`,`p0`,l),ml(e,1,n,c,9.2,13,3.75,s,3.1,a,()=>r([`a0`,`a1`,`a0`,`a2`]),`p0`,l),hl(e,1,n+o*.2,c-o*.2,9.05,2.95,3.7,`s`+i++%6),e.at((n+c)/2,15,3.75+s*3.1).box(-1.2,1.2,0,1.6,-1.2,1.2,`p0`,X(4161461)),n=c+(t()<.3?4:0),yield}}for(let n of[-1,1])for(let a=0;a<5;a++){let o=230+t()*4,s=7.6+a*6.4,c=a*3.7;for(;o<448;){let l=1+Math.floor(t()*2)+ +(a===0),u=l*3.4,d=o+u,f=1+Math.floor(t()*2)+ +(a===0),p=t()<.45,m=p?X(r([13201482,11884602,12870463]),1.1):i(),h=p?`b`:`p`;if(!(n<0&&o<338&&d>322&&a<2)&&!(n>0&&o<298&&d>280&&a<1)){ml(e,n,o,d,s+t()*.8,6.6,c-(a?3:0),f+ +!!a,3,l,(e,n)=>n===0&&a===0?e%2?h+`3`:t()<.5?`loja`:`porta`:t()<.18?h+`0`:t()<.28?h+`2`:h+`1`,h+`0`,m,{top:[.62,.56,.5]});let r=c+f*3;if(t()<.5){let t=e.at((o+d)/2,n*(s+3.4),r);t.limb(t.L(0,0,0),t.L(0,1.1,0),.62,.7,X(3833796),`grit`,7)}else if(t()<.4){let t=e.at((o+d)/2,n*(s+2),r);t.limb(t.L(-1.3,0,0),t.L(-1.3,1.7,0),.03,.03,[.5,.5,.5],`w`,3),t.limb(t.L(1.3,0,0),t.L(1.3,1.7,0),.03,.03,[.5,.5,.5],`w`,3);for(let e=0;e<4;e++)t.quad(t.L(-1.1+e*.6,.9,0),t.L(-.65+e*.6,.9,0),t.L(-.65+e*.6,1.6,0),t.L(-1.1+e*.6,1.6,0),`cloth`,i(1.2))}a===0&&t()<.5&&hl(e,n,o+.3,d-.3,s-.15,2.95,3.6,`s`+Math.floor(t()*6))}o=d+t()*1.2}yield}for(let t of[-1,1])for(let r=Ml;r<Nl;r+=8)for(let i=0;i<5;i++)e.m(r).quad(n(r,t*(7.4+i*7),Math.max(0,i-.3)*3.6),n(r,t*(14.4+i*7),(i+.7)*3.6),n(r+8,t*(14.4+i*7),(i+.7)*3.6),n(r+8,t*(7.4+i*7),Math.max(0,i-.3)*3.6),i%2?`mato`:`terra`,[.9,.9,.85]);{let t=e.at(289,8.6,.15,-Math.PI/2);for(let e=0;e<6;e++)for(let n=0;n<4;n++)t.box(-6+e*2,-4.05+e*2,n*1.45,1.42+n*1.45,-1,0,{f:`spk`,l:`w`,r:`w`,b:`w`,t:`w`},(e+n)%3?[.95,.9,.9]:[1.3,.9,.5]);t.quad(t.L(-6,5.9,0),t.L(6,5.9,0),t.L(6,7.4,0),t.L(-6,7.4,0),`g1`,[1.1,1.1,1.1]),[[.9,.15,.1],[.1,.7,.3],[.15,.3,1],[1,.65,.1]].forEach((t,n)=>{let r=e.path.at(new $c(e.atlas.t),284+n*3.4,7.4,0),i=r.O;r.O=[0,0,0],r.quad(r.L(-1.2,-1.2,0),r.L(1.2,-1.2,0),r.L(1.2,1.2,0),r.L(-1.2,1.2,0),`halo`,t,{emit:1}),e.mover(r,(e,t)=>{e.position.set(i[0],i[1]+5.9,i[2]),e.scale.setScalar(Math.floor(t*2.17+n)%4==0?1.5:.5)},!0)})}for(let[t,n]of[[246,`g2`],[312,`g3`],[372,`g0`],[418,`g1`]])hl(e,t%4?1:-1,t,t+7,7.35,.3,3.2,n,[1.12,1.08,1]);for(let t=232,r=0;t<442;t+=17,r++){let i=r%2?1:-1,a=e.at(t,i*7,0);a.limb(a.L(0,0,0),a.L(0,7.6,0),.13,.1,[.75,.7,.62],`grit`),a.box(-.6,.6,6.9,7.05,-.05,.05,`wood`),a.box(-.2,.2,5.6,6.3,-.2,.2,`w`,[.4,.42,.45]);for(let r=0;r<4;r++)gl(e,n(t,i*7,7-r*.28),n(t+17,-i*7,7-r*.3),.7+r*.25,t,[.09,.07,.08]);gl(e,n(t,i*7,6.6),n(t+5,i*8,4.6),.3,t,[.09,.07,.08])}for(let r=0;r<5;r++){let a=i(1.3),o=new $c(e.atlas.t),s=.75;o.quad([0,-.75,0],[s*.8,0,0],[0,s,0],[-.75*.8,0,0],`cloth`,a,{flat:!0});for(let e=0;e<4;e++)o.quad([-.05,-.75-.35*(e+1),0],[.05,-.75-.35*(e+1),0],[.05,-.75-.35*e,0],[-.05,-.75-.35*e,0],`w`,e%2?a:[1,1,1],{flat:!0});let c=n(260+r*36,(r%2?1:-1)*(12+t()*12),24+t()*8);e.mover(o,(e,t)=>{e.position.set(c[0]+Math.sin(t*.6+r)*3,c[1]+Math.sin(t*.9+r*2)*1.6,c[2]),e.rotation.z=Math.sin(t*1.3+r)*.5})}yield;for(let t of[-1,1])for(let r=448;r<670;r+=8)for(let i=0;i<5;i++){let a=9+i*9,o=t<0&&r>476&&r<530,s=e=>o?0:(e/5)**1.6*13;e.m(r).quad(n(r,t*a,s(i)),n(r,t*(a+9),s(i+1)),n(r+8,t*(a+9),s(i+1)),n(r+8,t*a,s(i)),o&&i<4?`terra`:`mato`,[1,1,.95])}for(let n=0;n<90;n++){let n=Nl+t()*208,r=t()<.5?-1:1,i=10.5+t()*34;if(r<0&&n>472&&n<534&&i<44||r>0&&Math.abs(n-548)<12&&i<16)continue;let a=((i-9)/45)**1.6*13;if(t()<.25)Vl(e,n,r*i,a-.3,6+t()*4);else{let o=e.at(n,r*i,a-.3),s=2.4+t()*3,c=1.8+t()*1.6,l=.8+t()*.5;o.limb(o.L(0,0,0),o.L(0,s,0),.16,.1,[.6,.5,.4],`tronco`,4);for(let e=0;e<3;e++){let t=e*1.05,n=Math.cos(t)*c,r=Math.sin(t)*c;o.quad(o.L(-n,s-c*.5,-r),o.L(n,s-c*.5,r),o.L(n,s+c*1.4,r),o.L(-n,s+c*1.4,-r),`folha`,[l,l,l*.9])}}}for(let t of[482,524]){let n=e.at(t,-26,0,0),r=[1.2,1.15,1.05];n.limb(n.L(-3,0,0),n.L(-3,2.4,0),.06,.06,r),n.limb(n.L(3,0,0),n.L(3,2.4,0),.06,.06,r),n.limb(n.L(-3,2.4,0),n.L(3,2.4,0),.06,.06,r),n.quad(n.L(-3,0,.8),n.L(3,0,.8),n.L(3,2.4,0),n.L(-3,2.4,0),`fence`,r)}{let t=e.at(574,0,0);for(let e of[-7.2,7.2])t.limb(t.L(e,0,0),t.L(e,7.6,0),.16,.14,[.7,.7,.7]);t.box(-7.3,7.3,7.2,7.5,-.1,.1,`w`,[.7,.7,.7]),t.quad(t.L(-3.6,5.3,.15),t.L(3.6,5.3,.15),t.L(3.6,8.7,.15),t.L(-3.6,8.7,.15),`placa`)}Bl(e),yield;for(let n=6;n<220;n+=6.2)t()<.42&&Math.abs(n-96)>6&&al(e.at(n,3.5,.02),X(r([14207392,8040632,12733238,15789540,5995082]),1.05));for(let[t,r]of[[0,14721068],[170,5214107]]){let i=new $c(e.atlas.t);al(i,X(r,1.05));let a=100+t,o={s:a};e.cars.push(o),e.mover(i,(r,i,s,c)=>{a-=s*11,a<c-30&&(a=c+190+t*.4);let l=n(a,-1.7,0);r.visible=a<620,o.s=a,r.position.set(l[0],l[1],l[2]),r.rotation.y=-e.path.head(a)})}}function Bl(e){kl(e,634,[.95,.8,.68])}function Vl(e,t,n,r,i){let a=e.at(t,n,r),o=e.r,s=(o()-.5)*1.6,c=.95+o()*.2;a.limb(a.L(0,0,0),a.L(s*.4,i*.5,0),.19,.14,[c,c,c],`tronco`),a.limb(a.L(s*.4,i*.5,0),a.L(s,i,0),.14,.11,[c,c,c],`tronco`);for(let e=0;e<3;e++){let t=e*1.05+o(),n=2.3,r=Math.cos(t)*n,l=Math.sin(t)*n;a.quad(a.L(s-r,i-n*.75,-l),a.L(s+r,i-n*.75,l),a.L(s+r,i+n*.75,l),a.L(s-r,i+n*.75,-l),`palma`,[c,c,c*.9])}a.quad(a.L(s-2,i+.2,2),a.L(s+2,i+.2,2),a.L(s+2,i+.3,-2),a.L(s-2,i+.3,-2),`palma`,[c*.8,c*.8,c*.7])}var Hl={code:`BR`,len:jl,head:e=>-.42*Math.sin(e/82)+.15*Math.sin(e/31),hill:e=>5.5*(1-Math.cos(Hc((e-Ml+10)/226)*Math.PI*2))*.5*1.1,fog:14916210,near:35,far:215,tint:[1,.84,.78],spots:Fl,boards:Il,tiles:Rl,lit:()=>(e,t)=>{let n=Math.max(0,t[0]*Pl[0]+t[1]*Pl[1]+t[2]*Pl[2]),r=.5+.5*t[1];return[.52+.2*r+n*.95,.42+.2*r+n*.62,.5+.22*r+n*.26]},build:zl,sky:(e,t,n)=>{_l(e,[[-12,14916210],[0,15771768],[6,15903870],[15,14716806],[30,10256288],[52,5927324],[90,3363710]],{az:-.85,c:[.22,.16,.02],w:1.1});let r=Z(-.85,200,30),i=[Math.cos(-.85),0,Math.sin(-.85)],a=(e,n)=>t.quad([r[0]-i[0]*e,r[1]-e,r[2]-i[2]*e],[r[0]+i[0]*e,r[1]-e,r[2]+i[2]*e],[r[0]+i[0]*e,r[1]+e,r[2]+i[2]*e],[r[0]-i[0]*e,r[1]+e,r[2]-i[2]*e],`halo`,n,{emit:1});a(75,[.5,.3,.1]),a(20,[1,.85,.55]);for(let t=0;t<16;t++){let t=n()*6.28,r=30+n()*60,i=26+n()*40,a=Z(t-i/220,220,r),o=Z(t+i/220,220,r);e.quad(a,o,[o[0],r+8+n()*6,o[2]],[a[0],r+8+n()*6,a[2]],`nuvem`,[1,.72+n()*.1,.6],{emit:1})}let o=(t,n,r,i,a,o=2)=>{let s=X(a),c=X(14916210),l=Z(t-r/n,n,0),u=0;for(let a=1;a<=12;a++){let d=a/12*2-1,f=i*Math.max(0,1-Math.abs(d)**+o)**.8,p=Z(t+d*r/n,n,0),m=d<0?1.12:.86,h=e.pos.length/3;e.quad([l[0],-16,l[2]],[p[0],-16,p[2]],[p[0],f,p[2]],[l[0],u,l[2]],`grit`,[s[0]*m,s[1]*m,s[2]*m],{emit:1});for(let t of[0,1])e.col[(h+t)*4]=c[0],e.col[(h+t)*4+1]=c[1],e.col[(h+t)*4+2]=c[2];l=p,u=f}};for(let e=0;e<9;e++)o(-2.2+e*.62+n()*.3,235,46+n()*40,16+n()*22,11106172);o(-.42,205,25,58,8018530,2.6),o(-.2,200,30,27,7297624,2),o(.55,205,60,44,6974037,2),o(1.3,205,74,60,6253134,2.2),o(2.1,210,70,50,6713423)}},Ul=Object.fromEntries(`BR r 009c3b 0 0 1 1;rhomb ffdf00;d 002776 .26 .5 .5|FR v 0055a4 fff ef4135|BE v 000 fdda24 ef3340|CH r d52b1e 0 0 1 1;r fff .433 .2 .134 .6;r fff .3 .4 .4 .2|CA v e8112d fff*2 e8112d;leaf e8112d|ES h aa151b f1bf00*2 aa151b;r aa151b .22 .38 .12 .24|AR h 74acdf fff 74acdf;d f6b40e .11 .5 .5|MX v 006847 fff ce1126;d 8a5a2b .11 .5 .5
CL h fff d52b1e;r 0039a6 0 0 .333 .5;s fff .15 .167 .25|US h b22234 fff b22234 fff b22234 fff b22234 fff b22234 fff b22234 fff b22234;r 3c3b6e 0 0 .42 .54;dots fff|CO h fcd116*2 003893 ce1126|UY h fff 0038a8 fff 0038a8 fff 0038a8 fff 0038a8 fff;r fff 0 0 .36 .555;d fcd116 .17 .18 .28|PE v d91023 fff d91023
MG r fff 0 0 .333 1;r fc3d32 .333 0 .667 .5;r 007e3a .333 .5 .667 .5|IT v 008c45 f4f5f0 cd212a|SN v 00853f fdef42 e31b23;s 00853f .19 .5 .5|VE h ffcc00 00247d cf142b;s fff .06 .36 .56;s fff .06 .45 .46;s fff .06 .55 .46;s fff .06 .64 .56|DE h 000 dd0000 ffce00|PY h d52b1e fff 0038a8;d 2f8a3a .09 .5 .5|PT r 006600 0 0 .4 1;r e00000 .4 0 .6 1;d ffcc00 .2 .4 .5;r e00000 .345 .4 .11 .2
MA r c1272d 0 0 1 1;s 006233 .25 .5 .5|PL h fff dc143c|GB union|LU h ed2939 fff 00a1de|BJ r 008751 0 0 .4 1;r fcd116 .4 0 .6 .5;r e8112d .4 .5 .6 .5|CR h 002b7f fff ce1126*2 fff 002b7f|IL r fff 0 0 1 1;r 0038b8 0 .1 1 .14;r 0038b8 0 .76 1 .14;david 0038b8|DO r fff 0 0 1 1;r 002d62 0 0 .43 .4;r ce1126 .57 0 .43 .4;r ce1126 0 .6 .43 .4;r 002d62 .57 .6 .43 .4
CU h 002a8f fff 002a8f fff 002a8f;t cf142b .55;s fff .15 .17 .5|CI v f77f00 fff 009e60|CD r 007fff 0 0 1 1;diag f7d618 .3;diag ce1021 .2;s f7d618 .2 .17 .27|CM v 007a5e ce1126 fcd116;s fcd116 .16 .5 .5|AE h 00732f fff 000;r ff0000 0 0 .25 1|UG h 000 fcdc04 d90000 000 fcdc04 d90000;d fff .18 .5 .5|SE n 006aa7 fecc00|NO n ba0c2f fff 00205b|IE v 169b62 fff ff883e
KR r fff 0 0 1 1;d cd2e3a .26 .5 .5;half 0047a0 .26;r 222 .12 .16 .14 .05;r 222 .12 .25 .14 .05;r 222 .74 .16 .14 .05;r 222 .74 .25 .14 .05;r 222 .12 .7 .14 .05;r 222 .12 .79 .14 .05;r 222 .74 .7 .14 .05;r 222 .74 .79 .14 .05|GT v 4997d0 fff 4997d0;d 3f8a3f .1 .5 .5|EC h ffdd00*2 034ea2 ed1c24;d 7a5a30 .13 .5 .5|GA h 009e60 fcd116 3a75c4|GN v ce1126 fcd116 009460|PR h ed0000 fff ed0000 fff ed0000;t 0050f0 .55;s fff .15 .17 .5
TH h a51931 f4f5f8 2d2a4a*2 f4f5f8 a51931|CN r ee1c25 0 0 1 1;s ffff00 .18 .17 .27;s ffff00 .06 .34 .1;s ffff00 .06 .4 .22;s ffff00 .06 .4 .36;s ffff00 .06 .34 .48|BF h ef2b2d 009e49;s fcd116 .19 .5 .5|HT h 00209f d21034;r fff .36 .33 .28 .34;d 3f8a3f .1 .5 .5|HN h 00bce4 fff 00bce4;s 00bce4 .06 .5 .5;s 00bce4 .06 .38 .42;s 00bce4 .06 .62 .42;s 00bce4 .06 .38 .58;s 00bce4 .06 .62 .58|PA r fff 0 0 1 1;r da121a .5 0 .5 .5;r 072357 0 .5 .5 .5;s 072357 .14 .25 .25;s da121a .14 .75 .75
GR h 0d5eaf fff 0d5eaf fff 0d5eaf fff 0d5eaf fff 0d5eaf;r 0d5eaf 0 0 .37 .555;r fff .148 0 .074 .555;r fff 0 .222 .37 .111|NL h ae1c28 fff 21468b|AT h ed2939 fff ed2939|DK n c8102e fff|FI n fff 003580|IS n 02529c fff dc1e35|RO v 002b7f fcd116 ce1126|UA h 0057b7 ffd700|CZ h fff d7141a;t 11457e .75|HU h ce2939 fff 477050|BG h fff 00966e d62612|RU h fff 0039a6 d52b1e|HR h ff0000 fff 171796;r ff0000 .43 .3 .14 .36|RS h c6363c 0c4076 fff|SK h fff 0b4ea2 ee1c25;r ee1c25 .16 .28 .2 .44|SI h fff 005da4 ed1c24
EE h 0072ce 000 fff|LV h 9e3039*2 fff 9e3039*2|LT h fdb913 006a44 c1272d|MC h ce1126 fff|MT v fff cf142b|AL r e41e20 0 0 1 1;d 000 .2 .5 .5|TR r e30a17 0 0 1 1;d fff .25 .36 .5;d e30a17 .2 .41 .5;s fff .12 .57 .5|TN r e70013 0 0 1 1;d fff .3 .5 .5;d e70013 .2 .5 .5;d fff .16 .54 .5;s e70013 .11 .54 .5|DZ v 006233 fff;d d21034 .24 .5 .5;d fff .19 .55 .5;s d21034 .12 .57 .5|EG h ce1126 fff 000;d c09300 .1 .5 .5|LB h ed1c24 fff*2 ed1c24;d 00a651 .2 .5 .5
ML v 14b53a fcd116 ce1126|NG v 008751 fff 008751|GH h ce1126 fcd116 006b3f;s 000 .17 .5 .5|TG h 006a4e ffce00 006a4e ffce00 006a4e;r d21034 0 0 .4 .6;s fff .17 .2 .3|NE h e05206 fff 0db02b;d e05206 .12 .5 .5|TD v 002664 fecb00 c60c30|CG r 009543 0 0 1 1;diag fbde4a .34|ET h 078930 fcdd09 da121a;d 0f47af .22 .5 .5|MU h ea2839 1a206d ffd500 00a551|KE h 000 fff*.2 bb0000 fff*.2 006600;d bb0000 .16 .5 .5|RW h 00a1de*2 fad201 20603d|ZA h de3831 fff*.3 007a4d fff*.3 002395;t ffb612 .6;t 000 .48|AO h cc092f 000;d ffcb00 .15 .5 .5|CV h 003893*3 fff*.7 cf2027*.7 fff*.7 003893
JP r fff 0 0 1 1;d bc002d .3 .5 .5|ID h ff0000 fff|VN r da251d 0 0 1 1;s ffff00 .3 .5 .5|IN h ff9933 fff 138808;d 000080 .11 .5 .5|PH h 0038a8 ce1126;t fff .8;d fcd116 .12 .17 .5|BO h d52b1e f9e300 007934|SV h 0f47af fff 0f47af;d 3f8a3f .1 .5 .5|NI h 0067c6 fff 0067c6;d 3f8a3f .1 .5 .5|TT r ce1126 0 0 1 1;diag2 fff .34;diag2 000 .24|JM r 009b3a 0 0 1 1;tri2 000;diag fed100 .14;diag2 fed100 .14`.split(/[|\n]/).map(e=>[e.slice(0,2),e.slice(3)]));Ul.GB=Ul.IM=`union`;for(let e of`RE GP MQ GF YT NC PF PM BL MF WF`.split(` `))Ul[e]=Ul.FR;var Wl=e=>!!Ul[e],Gl=e=>`#`+(e.length===3?[...e].map(e=>e+e).join(``):e);function Kl(e){let t=(Ul[e]===`union`?`012169 c8102e`:Ul[e]||``).match(/\b[0-9a-f]{6}\b/g)||[];return[...new Set(t)].map(e=>parseInt(e,16)).filter(e=>{let t=e>>16,n=e>>8&255,r=e&255,i=Math.max(t,n,r);return i>90&&i-Math.min(t,n,r)>70})}function ql(e,t,n,r,i,a){let o=Ul[t];if(!o)return;e.save(),e.translate(n,r),e.beginPath(),e.rect(0,0,i,a),e.clip();let s=(t,n,r,o)=>{e.fillStyle=t,e.beginPath(),e.arc(r*i,o*a,n*a,0,7),e.fill()},c=(t,n)=>{e.fillStyle=t,e.beginPath();for(let t=0;t<n.length;t+=2)e[t?`lineTo`:`moveTo`](n[t]*i,n[t+1]*a);e.fill()},l=(t,n,r)=>{e.strokeStyle=t,e.lineWidth=n*a,e.beginPath(),e.moveTo(r[0]*i,r[1]*a),e.lineTo(r[2]*i,r[3]*a),e.stroke()};for(let t of o.split(`;`)){let[n,...r]=t.split(` `),o=r[0]?Gl(r[0]):``,u=r.slice(1).map(Number);if(n===`v`||n===`h`){let t=r.map(e=>{let[t,n]=e.split(`*`);return[Gl(t),Number(n)||1]}),o=t.reduce((e,t)=>e+t[1],0),s=0;for(let[r,c]of t)e.fillStyle=r,n===`v`?e.fillRect(s/o*i,0,c/o*i+1,a):e.fillRect(0,s/o*a,i,c/o*a+1),s+=c}else if(n===`r`)e.fillStyle=o,e.fillRect(u[0]*i,u[1]*a,u[2]*i,u[3]*a);else if(n===`d`)s(o,u[0],u[1],u[2]);else if(n===`s`){e.fillStyle=o,e.beginPath();for(let t=0;t<10;t++){let n=(t%2?.42:1)*u[0]*a,r=t*Math.PI/5-Math.PI/2;e.lineTo(u[1]*i+Math.cos(r)*n,u[2]*a+Math.sin(r)*n)}e.fill()}else if(n===`t`)c(o,[0,0,u[0],.5,0,1]);else if(n===`n`)e.fillStyle=o,e.fillRect(0,0,i,a),e.fillStyle=Gl(r[1]),e.fillRect(.28*i,0,.17*i,a),e.fillRect(0,.37*a,i,.26*a),r[2]&&(e.fillStyle=Gl(r[2]),e.fillRect(.325*i,0,.08*i,a),e.fillRect(0,.44*a,i,.12*a));else if(n===`diag`)l(o,u[0],[-.05,1.05,1.05,-.05]);else if(n===`diag2`)l(o,u[0],[-.05,-.05,1.05,1.05]);else if(n===`tri2`)c(o,[0,0,.5,.5,0,1]),c(o,[1,0,.5,.5,1,1]);else if(n===`rhomb`)c(o,[.08,.5,.5,.1,.92,.5,.5,.9]);else if(n===`half`)e.fillStyle=o,e.beginPath(),e.arc(.5*i,.5*a,u[0]*a,0,Math.PI),e.fill();else if(n===`dots`){e.fillStyle=o;for(let t=0;t<4;t++)for(let n=0;n<5;n++)e.fillRect((.04+n*.075)*i,(.07+t*.12)*a,Math.max(1,i*.02),Math.max(1,a*.035))}else if(n===`david`){let t=.17;for(let n of[1,-1]){e.strokeStyle=o,e.lineWidth=Math.max(1,a*.035),e.beginPath();for(let r=0;r<4;r++){let o=r*2.0944-n*Math.PI/2;e.lineTo(.5*i+Math.cos(o)*t*a,.5*a+Math.sin(o)*t*a)}e.stroke()}}else if(n===`leaf`)c(o,[.5,.14,.545,.3,.6,.26,.585,.46,.65,.36,.67,.44,.73,.43,.7,.56,.73,.6,.6,.72,.61,.78,.51,.76,.51,.9,.49,.9,.49,.76,.39,.78,.4,.72,.27,.6,.3,.56,.27,.43,.33,.44,.35,.36,.415,.46,.4,.26,.455,.3]);else if(n===`union`){e.fillStyle=`#012169`,e.fillRect(0,0,i,a);for(let[e,t]of[[`#fff`,.2],[`#c8102e`,.08]])l(e,t,[0,0,1,1]),l(e,t,[0,1,1,0]);e.fillStyle=`#fff`,e.fillRect(.39*i,0,.22*i,a),e.fillRect(0,.33*a,i,.34*a),e.fillStyle=`#c8102e`,e.fillRect(.435*i,0,.13*i,a),e.fillRect(0,.4*a,i,.2*a)}}e.restore()}var Jl=640,Yl=228,Xl=432,Zl=13226978,Ql=(()=>{let e=[.6,.5,.5],t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]})(),$l=[];for(let e=24,t=0;e<595;e+=23,t++){let n=t%2?1:-1;$l.push({s:e,lat:n*6.1,rot:n*-.75,h:.15})}var eu=[{s:74,lat:-10,y:3.9,w:7,h:3.9,rot:.4},{s:336,lat:10.6,y:3.6,w:7,h:3.9,rot:-.42},{s:556,lat:-10.4,y:3.4,w:7.2,h:4,rot:.4}],tu=[3114685,15233086,15579452,13780586,4170108,8673451,15985366,14242874,6076608],nu=300,ru=[324,350];function iu(e){let t=(t,n,r)=>{t.fillStyle=`#85868c`,t.fillRect(0,0,n,r),e.dirt(n,r,.16,2),t.fillStyle=`rgba(0,0,0,.12)`;for(let n=0;n<3;n++)t.fillRect(e.r()*50,e.r()*50,5+e.r()*14,4+e.r()*9)};e.add(`asph`,64,64,t),e.add(`dash`,64,64,(e,n,r)=>{t(e,n,r),e.fillStyle=`rgba(245,196,60,.95)`,e.fillRect(28,0,3,64),e.fillRect(34,0,3,64)}),e.add(`edge`,64,64,(e,n,r)=>{t(e,n,r),e.fillStyle=`#e9c23c`,e.fillRect(58,0,6,32),e.fillStyle=`#3a3a3e`,e.fillRect(58,32,6,32)});let n=(t,n)=>{t.fillStyle=n,t.fillRect(0,0,64,64),e.dirt(64,64,.14,2),t.fillStyle=`rgba(0,0,0,.2)`;for(let e=0;e<64;e+=16)t.fillRect(0,e,64,1),t.fillRect(e,0,1,64)};e.add(`vereda`,64,64,t=>{n(t,`#d3c9b8`);for(let n=0;n<46;n++)t.fillStyle=[`#9a72d0`,`#b592e2`,`#7f58b8`][n%3],t.fillRect(e.r()*62,e.r()*62,2,2)}),e.add(`adoquin`,64,64,t=>{t.fillStyle=`#5f5a5c`,t.fillRect(0,0,64,64);for(let n=0;n<8;n++)for(let r=0;r<6;r++){let i=128+e.r()*50;t.fillStyle=`rgb(${i|0},${i*.94|0},${i*.9|0})`,t.fillRect((r*11+n%2*5)%64,n*8,9,6)}}),e.add(`tierra`,64,64,t=>{t.fillStyle=`#b98f62`,t.fillRect(0,0,64,64),e.dirt(64,64,.28)}),e.add(`pasto`,64,64,t=>{t.fillStyle=`#93954a`,t.fillRect(0,0,64,64),e.dirt(64,64,.26);for(let n=0;n<150;n++)t.fillStyle=[`#aeb058`,`#70783a`,`#c9b768`][n%3],t.fillRect(e.r()*64,e.r()*60,1,4)});let r=t=>{t.fillStyle=`#efe8da`,t.fillRect(0,0,64,64),e.dirt(64,64,.15),t.fillStyle=`#fbf6ea`,t.fillRect(0,0,64,5),t.fillStyle=`rgba(60,40,30,.3)`,t.fillRect(0,5,64,1)};e.add(`v0`,64,64,r);let i=(t,n,i)=>e.add(t,64,64,e=>{r(e),e.fillStyle=i,e.fillRect(11,12,10,44),e.fillRect(43,12,10,44),e.fillStyle=`rgba(0,0,0,.25)`;for(let t=14;t<56;t+=3)e.fillRect(11,t,10,1),e.fillRect(43,t,10,1);e.fillStyle=`#2c3d4c`,e.fillRect(21,12,22,44),e.fillStyle=n?`#f2d79b`:`#8fb4cc`,e.fillRect(22,14,9,n?40:14),e.fillStyle=`#fff`,e.fillRect(31,12,2,44),e.fillStyle=`#1a1a1e`,e.fillRect(4,42,56,2);for(let t=5;t<60;t+=4)e.fillRect(t,42,1,16);e.fillStyle=`#d9d0bd`,e.fillRect(2,58,60,4)});i(`v1`,!1,`#4a7a62`),i(`v2`,!0,`#4a7a62`),i(`v3`,!1,`#7a4a34`);let a=t=>{t.fillStyle=`#f4f1ea`,t.fillRect(0,0,64,64),e.dirt(64,64,.2)};e.add(`m0`,64,64,a),e.add(`m1`,64,64,e=>{a(e),e.fillStyle=`#fff`,e.fillRect(15,10,34,44),e.fillStyle=`#24323e`,e.fillRect(20,15,24,35),e.fillStyle=`#6f8fa4`,e.fillRect(21,16,10,12),e.fillStyle=`#17171a`;for(let t=20;t<45;t+=4)e.fillRect(t,15,1,35);e.fillRect(16,38,32,2)}),e.add(`m2`,64,64,e=>{a(e),e.fillStyle=`#fff`,e.beginPath(),e.arc(32,26,18,Math.PI,0),e.fill(),e.fillRect(14,26,36,38),e.fillStyle=`#5a3520`,e.beginPath(),e.arc(32,27,13,Math.PI,0),e.fill(),e.fillRect(19,27,26,37),e.fillStyle=`rgba(0,0,0,.4)`,e.fillRect(31,14,2,50),e.fillRect(19,40,26,1)});let o=t=>{t.fillStyle=`#e4d8cc`,t.fillRect(0,0,64,64),e.dirt(64,64,.25),t.fillStyle=`rgba(60,30,20,.28)`;for(let e=0;e<64;e+=6){t.fillRect(0,e,64,1);for(let n=e/6%2?0:6;n<64;n+=12)t.fillRect(n,e,1,6)}t.fillStyle=`#b8b2a8`,t.fillRect(0,0,64,5),t.fillRect(0,0,4,64)};e.add(`b0`,64,64,o),e.add(`b1`,64,64,e=>{o(e),e.fillStyle=`#d8d2c6`,e.fillRect(17,17,30,28),e.fillStyle=`#22303c`,e.fillRect(20,20,24,22),e.fillStyle=`#7597aa`,e.fillRect(21,21,9,9)}),e.add(`ch`,64,64,e=>{e.fillStyle=`#f2efe6`,e.fillRect(0,0,64,64),e.fillStyle=`#e2462f`,e.beginPath(),e.moveTo(0,0),e.lineTo(32,0),e.lineTo(0,32),e.moveTo(64,0),e.lineTo(64,32),e.lineTo(32,0),e.moveTo(0,64),e.lineTo(0,32),e.lineTo(32,64),e.moveTo(64,64),e.lineTo(32,64),e.lineTo(64,32),e.fill(),e.fillStyle=`#1f8f7a`,e.beginPath(),e.moveTo(32,5),e.lineTo(59,32),e.lineTo(32,59),e.lineTo(5,32),e.fill(),e.fillStyle=`#f5c23a`,e.beginPath(),e.moveTo(32,11),e.lineTo(53,32),e.lineTo(32,53),e.lineTo(11,32),e.fill(),e.fillStyle=`#23384c`,e.fillRect(21,21,22,22),e.fillStyle=`#8fc0dc`,e.fillRect(22,22,10,9)}),e.add(`tejido`,128,32,e=>{let t=[`#c3263e`,`#f0b429`,`#1f7f86`,`#e9632c`,`#5b2a80`];e.fillStyle=t[0],e.fillRect(0,0,128,32),[[0,3,1],[4,1,2],[27,1,2],[29,3,1]].forEach(([n,r,i])=>{e.fillStyle=t[i],e.fillRect(0,n,128,r)});for(let n=0;n<8;n++)for(let r=0;r<20;r+=2){let i=2+Math.round((r<10?r:18-r)*.75)*1.1;e.fillStyle=t[n%4+1],e.fillRect(n*16+8-i/2,6+r,i,2),i>6&&(e.fillStyle=`#fff3d8`,e.fillRect(n*16+7,6+r,2,2))}}),nl(e,`s0`,`KIOSCO`,`#f0b429`,`#5a1420`),nl(e,`s1`,`DISCOS`,`#17171a`,`#ff6a8a`),nl(e,`s2`,`PANADERÍA`,`#8a3b18`,`#fff0cf`),nl(e,`s3`,`TAQUERÍA`,`#c3262e`,`#fff6d8`),nl(e,`s4`,`AREPAS`,`#f3ead6`,`#c3462e`),nl(e,`s5`,`EMPANADAS`,`#1f6f8a`,`#fff`),nl(e,`s6`,`SKATE`,`#111`,`#8ee05a`),e.add(`tienda`,64,64,t=>{t.fillStyle=`#f3eee2`,t.fillRect(0,0,64,64),e.dirt(64,64,.15),t.fillStyle=`#4a2c20`,t.fillRect(5,8,54,56);let n=[`#e8503a`,`#f2b632`,`#58a84a`,`#3f8fc4`,`#d8558a`,`#f1e8d4`];for(let r=0;r<4;r++)for(let i=0;i<9;i++)t.fillStyle=n[Math.floor(e.r()*6)],t.fillRect(7+i*5.6,12+r*12,4.4,8);t.fillStyle=`#8a5a34`;for(let e=0;e<4;e++)t.fillRect(5,21+e*12,54,2)}),e.add(`cafe`,64,64,t=>{t.fillStyle=`#f3eee2`,t.fillRect(0,0,64,64),e.dirt(64,64,.15),t.fillStyle=`#2c4a3e`,t.fillRect(4,8,56,56),Jc(t,7,12,32,32,`#ffd89a`),t.save(),t.globalCompositeOperation=`source-atop`,t.fillStyle=`rgba(70,30,10,.75)`,t.fillRect(9,34,28,10);for(let e of[13,22,31])t.fillRect(e,26,4,9),t.fillRect(e,12,1,6),t.fillRect(e-2,18,5,2);t.restore(),t.fillStyle=`#17262e`,t.fillRect(43,12,14,52),t.fillStyle=`#e7b04a`,t.fillRect(45,38,2,4),t.fillStyle=`#1f362d`,t.fillRect(7,48,32,13)}),e.add(`fruteria`,64,64,t=>{t.fillStyle=`#f3eee2`,t.fillRect(0,0,64,64),e.dirt(64,64,.15),t.fillStyle=`#33241e`,t.fillRect(4,8,56,56),t.fillStyle=`#f4cf3a`;for(let e of[12,26,40,52])t.fillRect(e,10,2,5),t.fillRect(e-2,14,6,7);let n=[`#f08a24`,`#d8302a`,`#7fb83c`,`#f4cf3a`,`#a83a78`,`#e8b088`];for(let r=0;r<2;r++)for(let i=0;i<3;i++){t.fillStyle=`#8a5f38`,t.fillRect(5+i*18,28+r*18,17,15);for(let a=0;a<22;a++)t.fillStyle=n[i+r*3],t.fillRect(6+i*18+e.r()*12,28+r*18+e.r()*8,3,3)}}),e.add(`cortina`,64,64,e=>{e.fillStyle=`#b9bfc6`,e.fillRect(0,0,64,64),e.fillStyle=`rgba(0,0,0,.26)`;for(let t=0;t<64;t+=3)e.fillRect(0,t,64,1);e.save(),e.translate(32,36),e.rotate(-.08),e.font=`italic 900 25px Impact`,e.textAlign=`center`,e.lineWidth=5,e.strokeStyle=`#2a1450`,e.strokeText(`ROOM`,0,8),e.fillStyle=`#ff8a3c`,e.fillText(`ROOM`,0,8),e.restore()}),e.add(`lisa`,64,64,t=>{t.fillStyle=`#b9bfc6`,t.fillRect(0,0,64,64),e.dirt(64,64,.12),t.fillStyle=`rgba(0,0,0,.26)`;for(let e=0;e<64;e+=3)t.fillRect(0,e,64,1)}),e.add(`toldo`,64,32,e=>{for(let t=0;t<64;t+=16)e.fillStyle=`#fff`,e.fillRect(t,0,8,32),e.fillStyle=`#b8b8b8`,e.fillRect(t+8,0,8,32)}),e.add(`fruta`,64,32,t=>{t.fillStyle=`#7a5230`,t.fillRect(0,0,64,32);let n=[`#f08a24`,`#d8302a`,`#f4cf3a`,`#6fae3a`];for(let r=0;r<4;r++)for(let i=0;i<26;i++)t.fillStyle=n[r],t.fillRect(r*16+1+e.r()*11,2+e.r()*25,4,4)}),rl(e,`g0`,`THE ROOM`,`#e8ddc8`,`#e23f6a`,`#1f5f86`),rl(e,`g1`,`PURO BAJO`,`#e8ddc8`,`#ffc52e`,`#8a1f4a`),rl(e,`g2`,`71 CLAN`,`#e8ddc8`,`#2fa88a`,`#f6f0df`),rl(e,`g3`,`BARRIO`,`#e8ddc8`,`#f2743a`,`#3b1f6a`),e.add(`jaca`,64,64,t=>{for(let n=0;n<460;n++){let n=e.r()*6.28,r=Math.sqrt(e.r())*30,i=.75+e.r()*.45;t.fillStyle=`rgb(${Math.min(255,158*i)|0},${Math.min(255,116*i)|0},${Math.min(255,214*i)|0})`,t.fillRect(32+Math.cos(n)*r,31+Math.sin(n)*r*.85,4,3)}}),e.add(`rama`,16,32,t=>{t.fillStyle=`#6e5c52`,t.fillRect(0,0,16,32),e.dirt(16,32,.3)}),e.add(`papel`,32,32,e=>{e.fillStyle=`#fff`,e.fillRect(1,0,30,25);for(let t=1;t<31;t+=6)e.fillRect(t,25,4,5);e.clearRect(13,7,6,6),e.clearRect(6,9,4,3),e.clearRect(22,9,4,3),e.clearRect(8,17,16,2),e.clearRect(4,3,3,2),e.clearRect(25,3,3,2)}),e.add(`agave`,64,48,t=>{for(let e=0;e<11;e++){let n=Math.PI*(.06+.88*e/10),r=40-Math.abs(e-5)*1.4;t.fillStyle=e%2?`#5f9a86`:`#44786c`,t.beginPath(),t.moveTo(28,47),t.lineTo(32-Math.cos(n)*r*.78,47-Math.sin(n)*r),t.lineTo(36,47),t.fill()}e.hard(64,48)}),e.add(`cactus`,48,64,e=>{e.fillStyle=`#4f8a4a`,e.fillRect(19,4,10,60),e.fillRect(5,22,8,20),e.fillRect(5,36,16,7),e.fillRect(35,14,8,22),e.fillRect(27,30,16,7),e.fillStyle=`#7db866`;for(let[t,n,r]of[[21,5,58],[7,23,16],[37,15,18]])e.fillRect(t,n,2,r);e.fillStyle=`#e84f7a`,e.fillRect(21,1,6,4)}),e.add(`pico`,128,96,e=>{e.fillStyle=`#2a1660`,e.fillRect(0,0,128,96);let t=[`#ff4f8a`,`#ffd23c`,`#2fd0c0`,`#ff7a2a`];for(let n=0;n<24;n++)e.fillStyle=t[n%4],e.beginPath(),e.moveTo(64,54),e.arc(64,54,90,n/24*6.283,(n+.5)/24*6.283),e.fill();for(let[t,n,r]of[[32,62,25],[96,62,25]])e.fillStyle=`#121216`,e.beginPath(),e.arc(t,n,r,0,7),e.fill(),e.strokeStyle=`#ffd23c`,e.lineWidth=3,e.stroke(),e.fillStyle=`#3a3a42`,e.beginPath(),e.arc(t,n,r*.62,0,7),e.fill(),e.fillStyle=`#c9ccd2`,e.beginPath(),e.arc(t,n,r*.25,0,7),e.fill();e.font=`italic 900 28px Impact`,e.textAlign=`center`,e.lineWidth=7,e.strokeStyle=`#1a0a30`,e.strokeText(`EL ROOM`,64,28),e.fillStyle=`#fff`,e.fillText(`EL ROOM`,64,28)}),e.add(`bondi`,128,48,e=>{e.fillStyle=`#e9e4d6`,e.fillRect(0,0,128,48),e.fillStyle=`#c3262e`,e.fillRect(0,26,128,12),e.fillStyle=`#f0b429`,e.fillRect(0,24,128,2),e.fillStyle=`#1c2a36`;for(let t=0;t<6;t++)e.fillRect(4+t*21,7,17,14);e.fillStyle=`#7fa6bf`;for(let t=0;t<6;t++)e.fillRect(5+t*21,8,7,6);e.fillStyle=`#1a1a1c`,e.fillRect(0,42,128,6)}),e.add(`bondiF`,48,48,e=>{e.fillStyle=`#c3262e`,e.fillRect(0,0,48,48),e.fillStyle=`#17171a`,e.fillRect(8,2,32,8),e.fillStyle=`#ffc53a`,e.font=`900 8px Arial`,e.textAlign=`center`,e.fillText(`71`,24,9),e.fillStyle=`#22323f`,e.fillRect(4,12,40,17),e.fillStyle=`#8fb6cc`,e.fillRect(6,14,14,8),e.fillStyle=`#fff2c0`,e.fillRect(3,34,9,6),e.fillRect(36,34,9,6),e.fillStyle=`#1a1a1c`,e.fillRect(0,43,48,5)}),e.add(`cabina`,32,32,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,32,32),e.fillStyle=`#1e2c38`,e.fillRect(3,5,26,14),e.fillStyle=`#8fb8d0`,e.fillRect(4,6,10,6),e.fillStyle=`#ddd`,e.fillRect(15,5,2,25)}),e.add(`placa`,128,64,e=>{Jc(e,0,0,128,64,`#1a6a5a`),e.save(),e.globalCompositeOperation=`source-atop`,e.strokeStyle=`#e8f8ee`,e.lineWidth=2,e.strokeRect(3,3,122,58),e.fillStyle=`#fff`,e.font=`900 16px Arial`,e.fillText(`EL MUNDO`,12,27),e.font=`700 13px Arial`,e.fillText(`TÚNEL  200 m`,12,49),e.fillRect(110,18,4,30),e.beginPath(),e.moveTo(104,24),e.lineTo(112,10),e.lineTo(120,24),e.fill(),e.restore()}),e.add(`nube`,128,32,t=>{for(let n=0;n<300;n++){let n=e.r()*128,r=16+(e.r()-.5)*22*Math.sin(n/128*Math.PI);t.fillStyle=`#fff`,t.fillRect(n,r,6+e.r()*12,1.6)}})}function au(e,t,n,r,i,a,o,s,c){let l=e.path.P.bind(e.path),u=[l(n,t*r,a),l(n,t*i,o),l(n+8,t*i,o),l(n+8,t*r,a)];t<0&&u.reverse(),e.m(n).quad(u[0],u[1],u[2],u[3],s,c)}function ou(e,t,n){let r=e.r,i=e.at(t,n,.12),a=3.7+r()*.8,o=.95+r()*.15;i.limb(i.L(0,0,0),i.L(.1,a,0),.2,.14,[1,1,1],`rama`);for(let e of[-1.3,1.2])i.limb(i.L(.1,a-.4,0),i.L(e,a+1.7,e*.4),.1,.05,[1,1,1],`rama`,4);for(let e=0;e<5;e++){let t=1.9+r()*.6,n=(r()-.5)*2.6,s=a+1.5+r()*1.3,c=(r()-.5)*2,l=e*.7,u=Math.cos(l)*t,d=Math.sin(l)*t,f=o*(.85+r()*.3);i.quad(i.L(n-u,s-t*.8,c-d),i.L(n+u,s-t*.8,c+d),i.L(n+u,s+t*.8,c+d),i.L(n-u,s+t*.8,c-d),`jaca`,[f,f,f])}}function*su(e){let t=e.r,n=e.path.P.bind(e.path),r=e=>e[Math.floor(t()*e.length)],i=(e=1.05)=>X(r(tu),e);pl(e,-60,Yl,{tile:`asph`,mid:`dash`,edge:`edge`,side:`vereda`,walk:9}),yield,pl(e,Yl,Xl,{tile:`adoquin`,mid:`adoquin`,edge:`adoquin`,side:`vereda`,walk:7.4}),pl(e,Xl,680,{tile:`asph`,mid:`dash`,edge:`edge`,side:`tierra`,walk:9}),yield;let a=0;for(let o of[-1,1]){let s=-54;for(;s<222;){let c=3+Math.floor(t()*3),l=c*3.3,u=Math.min(227,s+l),d=2+Math.floor(t()*4),f=X(r([16181968,15784388,14673632,15981728,15257544,15000302]),1.02),p=t()<.68,m=r([`cafe`,`fruteria`,`cafe`,`tienda`]);if(ml(e,o,s,u,9.2,12,.15,1,3.6,c,e=>p?m:e===c>>1?`cortina`:`lisa`,`v0`,f),ml(e,o,s,u,9.2,12,3.75,d,3.2,c,()=>r([`v1`,`v1`,`v2`,`v3`]),`v0`,f,{top:[.7,.66,.62]}),(p||t()<.4)&&hl(e,o,s+l*.18,u-l*.18,9.05,2.95,3.72,`s`+a++%7,[1.05,1.05,1.05]),p&&t()<.7){let t=e.m((s+u)/2),r=i(1.15),a=o<0?s+.3:u-.3,l=o<0?u-.3:s+.3;t.grid(n(a,o*7.5,2.5),n(l,o*7.5,2.5),n(l,o*9.1,3),n(a,o*9.1,3),c,1,`toldo`,r),t.grid(n(a,o*7.5,2.25),n(l,o*7.5,2.25),n(l,o*7.5,2.5),n(a,o*7.5,2.5),c,1,`toldo`,r)}s=u+(t()<.15?4:0),yield}}for(let t=12,n=0;t<224;t+=11.5,n++)(Math.abs(t-74)>8||n%2)&&ou(e,t,(n%2?1:-1)*7.7);for(let[t,n]of[[47,1],[139,1],[185,-1]]){let r=e.at(t+11,n*7.9,.15,n*-1.2),i=X(3112802,1.05);r.box(-1.3,1.3,0,2.3,-.7,.7,{f:`tienda`,b:`m0`,l:`m0`,r:`m0`,t:`w`},i),r.quad(r.L(-1.5,2.2,1.5),r.L(1.5,2.2,1.5),r.L(1.5,2.55,.6),r.L(-1.5,2.55,.6),`toldo`,[1.1,.9,.4]),r.quad(r.L(-1.2,2.4,.75),r.L(1.2,2.4,.75),r.L(1.2,3,.75),r.L(-1.2,3,.75),`s0`)}yield;for(let n of[-1,1]){let o=231;for(;o<428;){let s=(n>0?[[293,307],[326,346]]:[ru]).find(([e,t])=>o>e-12&&o<t);if(s&&o>=s[0]-3.4){o=s[1];continue}let c=s?s[0]-o:99,l=t()<.16&&c>12,u=Math.max(1,Math.min(Math.floor(c/3.5),2+Math.floor(t()*3))),d=u*3.5,f=Math.min(431,o+d),p=l?4:1+Math.floor(t()*2),m=i(1.02);ml(e,n,o,f,7.7,10,.15,1,3.4,u,e=>t()<.34?r([`fruteria`,`cafe`,`tienda`]):e%2?`m1`:`m2`,`m0`,m),ml(e,n,o,f,7.7,10,3.55,p,3,u,()=>l?`ch`:`m1`,`m0`,l?[1,1,1]:m,{top:[.72,.45,.35]}),hl(e,n,o,f,7.62,.15,.85,`m0`,[m[0]*.55,m[1]*.5,m[2]*.55]),t()<.5?hl(e,n,o+.3,f-.3,7.6,3.3,3.8,`tejido`,[1.05,1.05,1.05]):t()<.55&&hl(e,n,o+.4,f-.4,7.58,3.05,3.8,`s`+a++%7),o=f,yield}}for(let t=242,n=0;t<420;t+=11.5,n++){if(n%3==2||Math.abs(t-nu)<13||Math.abs(t-336)<14)continue;let r=n%2?1:-1,a=e.at(t,r*6.9,.15,r*-Math.PI/2),o=i(1.12);for(let e of[-1.5,1.5])for(let t of[-.5,.7])a.limb(a.L(e,0,t),a.L(e,t<0?2.5:2.2,t),.035,.035,[.7,.66,.6],`w`,3);a.grid(a.L(-1.7,2.15,.95),a.L(1.7,2.15,.95),a.L(1.7,2.6,-.6),a.L(-1.7,2.6,-.6),2,1,`toldo`,o),a.box(-1.4,1.4,0,.75,-.45,.5,`wood`,[1.2,1.1,1]),a.quad(a.L(-1.4,.76,.5),a.L(1.4,.76,.5),a.L(1.4,1.05,-.45),a.L(-1.4,1.05,-.45),`fruta`,[1.15,1.15,1.15])}for(let t=238;t<426;t+=10){let r=5.5,i=n(t,-7.6,r),a=n(t,7.6,r);gl(e,i,a,.7,t,[.3,.28,.3]);let o=e.m(t);for(let e=0;e<15;e++){let n=e=>[i[0]+(a[0]-i[0])*e,i[1]+(a[1]-i[1])*e-Math.sin(e*Math.PI)*.7,i[2]+(a[2]-i[2])*e],r=n((e+.08)/15),s=n((e+.92)/15);o.quad([r[0],r[1]-.8,r[2]],[s[0],s[1]-.8,s[2]],s,r,`papel`,X([15875962,16762414,3127492,16742960,10117088,5816416][(e+Math.round(t))%6],1.15),{flat:!0})}}yield;{let t=e.at(nu,8.8,.15,-Math.PI/2);for(let e of[-3.05,3.05])t.box(e-3.05,e+3.05,0,4.4,-1.4,0,{f:`pico`,l:`spk`,r:`spk`,b:`spk`,t:`spk`},[1.05,1.05,1.05]);for(let e=0;e<6;e++)t.box(-6.1+e*2.05,-4.15+e*2.05,4.45,5.7,-1.2,-.1,{f:`spk`,l:`spk`,r:`spk`,b:`spk`,t:`spk`},[[1.5,.7,.9],[1.5,1.2,.5],[.6,1.3,1.3]][e%3]);t.quad(t.L(-6.1,5.75,-.1),t.L(6.1,5.75,-.1),t.L(6.1,6.5,-.1),t.L(-6.1,6.5,-.1),`tejido`,[1.1,1.1,1.1])}for(let t of[-1,1]){let[n,r]=t<0?ru:[324,348];for(let i=n;i<r;i+=8)au(e,t,i,7.4,26,.14,.14,`vereda`,[1,.97,.92])}{let t=e.at(337,-15.5,.15),n=[.95,.95,.9];for(let e=0;e<8;e++){let r=e/8*6.283,i=(e+1)/8*6.283,a=(e,n,r=2.9)=>t.L(Math.cos(e)*r,n,Math.sin(e)*r);t.quad(a(i,0),a(r,0),a(r,.8),a(i,.8),`m0`,X(13780586,1.05)),t.limb(a(r,.8),a(r,3.4),.07,.07,n,`w`,4),t.quad(a(i,3.4,3.4),a(r,3.4,3.4),t.L(0,4.9,0),t.L(0,4.9,0),`w`,X(e%2?3114685:3842e3,1))}}for(let[t,n,r]of[[262,`g1`,-1],[286,`g0`,-1],[366,`g3`,1],[402,`g2`,-1],[420,`g0`,1]])hl(e,r,t,t+6.4,7.5,.35,3.1,n,[1.12,1.1,1.05]);yield;let o=e=>(e/5)**1.25*15;for(let t of[-1,1])for(let n=428;n<670;n+=8)for(let r=0;r<5;r++){let i=9+r*9;au(e,t,n,i,i+9,o(r),o(r+1),(r+(n>>4))%3?`pasto`:`tierra`,[1,1,.96])}yield;for(let n of[-1,1])for(let a=1;a<5;a++){let s=438+t()*8;for(;s<600;){let c=1+Math.floor(t()*2),l=s+c*3.4,u=9+a*7,d=t()<.5;n<0&&a<2&&s<572&&l>540||ml(e,n,s,l,u,6,o(a-.3)-1.5,1+Math.floor(t()*2)+1,2.8,c,()=>d?`b1`:t()<.75?`m1`:`m0`,d?`b0`:`m0`,d?X(r([13597264,12608576]),1.1):i(),{top:[.7,.62,.55]}),s=l+1+t()*7}yield}for(let n=0;n<70;n++){let n=436+t()*222,r=t()<.5?-1:1,i=10+t()*6,a=e.at(n,r*i,o((i-9)/9)-.1),s=.85+t()*.35,c=t()<.65,l=c?.8+t()*.5:.7,u=c?l*1.5:1.9+t()*1.2;for(let e=0;e<2;e++){let t=e*1.57+.4,n=Math.cos(t)*l,r=Math.sin(t)*l;a.quad(a.L(-n,0,-r),a.L(n,0,r),a.L(n,u,r),a.L(-n,u,-r),c?`agave`:`cactus`,[s,s,s])}}let s=e=>17+Math.sin((e-396)/88*Math.PI)**2*-1.6;for(let t of[484,572,654]){let n=e.at(t,15.5,0);n.limb(n.L(0,0,0),n.L(0,17.6,0),.55,.32,[.86,.88,.9],`grit`,6),n.box(-3,3,17.2,17.6,-.2,.2,`w`,[.86,.88,.9])}for(let t of[13,18])for(let r=396;r<660;r+=22)gl(e,n(r,t,s(r)),n(r+22,t,s(r+22)),0,r,[.16,.17,.2],.075);for(let t=0;t<8;t++){let r=new $c(e.atlas.t),i=X([15221550,16104748,3114685,4170108][t%4],1.1),a=t%2?18:13,o=t%2?1:-1;r.limb(r.L(0,-1,0),r.L(0,0,0),.06,.06,[.3,.3,.34],`w`,4),r.box(-1.3,1.3,-3.5,-1,-1.5,1.5,`cabina`,i),e.mover(r,(r,i,c,l)=>{let u=396+((i*4.2*o+t*33)%264+264)%264,d=n(u,a,s(u));r.visible=u>l-10&&u<l+150,r.position.set(d[0],d[1],d[2]),r.rotation.y=-e.path.head(u),r.rotation.z=Math.sin(i*1.1+t)*.03})}{let t=e.at(574,0,0);for(let e of[-7.2,7.2])t.limb(t.L(e,0,0),t.L(e,7.6,0),.16,.14,[.7,.7,.7]);t.box(-7.3,7.3,7.2,7.5,-.1,.1,`w`,[.7,.7,.7]),t.quad(t.L(-3.6,5.3,.15),t.L(3.6,5.3,.15),t.L(3.6,8.7,.15),t.L(-3.6,8.7,.15),`placa`)}kl(e,634,[.92,.86,.8]);{let t=e.at(634,0,0),n=(e,n,r,i,a)=>t.quad(t.L(e,r,.12),t.L(n,r,.12),t.L(n,i,.12),t.L(e,i,.12),a,[1.1,1.08,1.02]);for(let e=-17;e<17;e+=8.5)n(e,e+8.5,10.1,12,`tejido`);n(-15.6,-7,3.4,8,`g0`),n(7,15.6,3.4,8,`g3`),n(-3.6,3.6,6.6,9.8,`g2`)}yield;for(let n=6;n<222;n+=6.2)t()<.36&&al(e.at(n,3.5,.02),X(r([15254330,5216952,13123630,15789540,4160090]),1.05));for(let[t,r]of[[0,!0],[150,!1]]){let i=new $c(e.atlas.t);if(r){i.box(-1.1,1.1,.35,2.9,-4,4,{f:`bondiF`,b:`bondiF`,l:`bondi`,r:`bondi`,t:`w`},[1.05,1.05,1.05]);for(let e of[-2.5,2.6])for(let t of[-1.12,1.12])i.quad(i.L(t,0,e-.45),i.L(t,0,e+.45),i.L(t,.9,e+.45),i.L(t,.9,e-.45),`wheel`)}else al(i,X(15254330,1.05));let a=r?-2.15:-1.7,o=120+t,s={s:o};e.cars.push(s),e.mover(i,(i,c,l,u)=>{o-=l*(r?8:11),o<u-30&&(o=u+190+t*.4);let d=n(o,a,0);i.visible=o<620,s.s=o,i.position.set(d[0],d[1],d[2]),i.rotation.y=-e.path.head(o)})}}var cu={code:`LAT`,len:Jl,head:e=>.4*Math.sin(e/70+.5)-.13*Math.sin(e/28),hill:e=>{let t=Hc((e-410)/190);return .9*Math.sin(e/48)*Hc((400-e)/60)+8*t*t*(3-2*t)},fog:Zl,near:45,far:225,tint:[.95,.93,.95],spots:$l,boards:eu,tiles:iu,lit:()=>(e,t)=>{let n=Math.max(0,t[0]*Ql[0]+t[1]*Ql[1]+t[2]*Ql[2]),r=.5+.5*t[1];return[.5+.16*r+n*.72,.52+.18*r+n*.62,.62+.22*r+n*.38]},build:su,sky:(e,t,n)=>{_l(e,[[-12,Zl],[0,14277604],[5,15129044],[14,11849704],[30,7909600],[52,4491464],[90,2581416]],{az:2.3,c:[.14,.09,.02],w:1.2});let r=Z(2.3,200,70),i=[Math.cos(2.3),0,Math.sin(2.3)];t.quad([r[0]-i[0]*40,r[1]-40,r[2]-i[2]*40],[r[0]+i[0]*40,r[1]-40,r[2]+i[2]*40],[r[0]+i[0]*40,r[1]+40,r[2]+i[2]*40],[r[0]-i[0]*40,r[1]+40,r[2]-i[2]*40],`halo`,[1,.9,.7],{emit:1});for(let t=0;t<13;t++){let t=n()*6.28,r=62+n()*70,i=24+n()*36,a=Z(t-i/220,220,r),o=Z(t+i/220,220,r);e.quad(a,o,[o[0],r+8+n()*6,o[2]],[a[0],r+8+n()*6,a[2]],`nube`,[1,1,1],{emit:1})}let a=X(Zl),o=(t,r,i,o,s,c,l)=>{let u=[],d=0,f=!1;for(;d<6.283;)u.push([d,f?r+(i-r)*(.4+n()*.6):r+(i-r)*n()*.4]),d+=o*(.65+n()*.75),f=!f;u.push([6.2832,u[0][1]]);for(let n=0;n<u.length-1;n++){let r=u[n][1],i=u[n+1][1],o=Z(u[n][0],t,0),d=Z(u[n+1][0],t,0),f=i>r?.78:1.12,p=X(s).map((e,t)=>(e*(1-l)+a[t]*l)*f),m=[1,1.02,1.07].map((e,t)=>Math.min(1.08,e*f*(1-l*.5)+a[t]*l*.5)),h=e=>e>c?c+(e-c)*.3:e,g=e.pos.length/3;e.quad([o[0],-16,o[2]],[d[0],-16,d[2]],[d[0],h(i),d[2]],[o[0],h(r),o[2]],`grit`,p,{emit:1});for(let t of[0,1])for(let n=0;n<3;n++)e.col[(g+t)*4+n]=a[n];(r>c||i>c)&&e.quad([o[0],h(r),o[2]],[d[0],h(i),d[2]],[d[0],i,d[2]],[o[0],r,o[2]],`grit`,m,{emit:1})}};o(240,30,92,.115,7308973,44,.3),o(215,6,38,.16,6126214,99,.22)}},lu={night:{fog:1315615,near:18,far:140,tint:[.36,.36,.48],bands:[[-12,1315615],[0,2498604],[7,2104624],[22,1185066],[50,592922],[90,263694]],stars:90,dark:.07},blue:{fog:4870022,near:30,far:190,tint:[.62,.6,.8],bands:[[-12,4870022],[0,9072544],[5,14256788],[12,11040944],[24,5921966],[46,2898572],[90,1449564]],warm:{az:-.7,c:[.2,.1,.02],w:1.4},cloud:[.95,.62,.72],stars:60,dark:.5},gold:{fog:14916210,near:35,far:215,tint:[1,.84,.78],bands:[[-12,14916210],[0,15771768],[6,15903870],[15,14716806],[30,10256288],[52,5927324],[90,3363710]],sun:[-.85,30,60,[1,.75,.4]],warm:{az:-.85,c:[.22,.16,.02],w:1.1},cloud:[1,.77,.6],dark:.62},day:{fog:13621474,near:45,far:225,tint:[.95,.93,.95],bands:[[-12,13621474],[0,14278630],[6,13163756],[16,10800106],[32,7122658],[54,4097738],[90,2450086]],sun:[2.3,70,40,[1,.9,.7]],cloud:[1,1,1],dark:.8},grey:{fog:11449533,near:26,far:175,tint:[.8,.82,.88],bands:[[-12,11449533],[0,12107206],[10,11120828],[28,9739692],[55,8226713],[90,6845062]],cloud:[.8,.82,.87],dark:.7},dawn:{fog:14199220,near:34,far:200,tint:[.94,.84,.9],bands:[[-12,14199220],[0,15776942],[7,15778996],[16,14264768],[32,10328012],[54,6979520],[90,4283036]],sun:[.9,16,52,[1,.7,.5]],warm:{az:.9,c:[.12,.06,-.04],w:1.2},cloud:[1,.82,.84],dark:.66},hot:{fog:15126431,near:34,far:200,tint:[1.02,.95,.84],bands:[[-12,15126431],[0,15521964],[8,14997946],[20,12178130],[38,8370646],[60,4953028],[90,3108518]],sun:[-1.4,95,55,[1,.92,.7]],dark:.72}},uu=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]},du=(e,t,n,r)=>{let i=uu(e);return(e,a)=>{let o=Math.max(0,a[0]*i[0]+a[1]*i[1]+a[2]*i[2]),s=.5+.5*a[1];return[t[0]+n[0]*s+o*r[0],t[1]+n[1]*s+o*r[1],t[2]+n[2]*s+o*r[2]]}};function fu(e,t){return e===`night`?(e,n)=>{let r=t.lampLight(e),i=.24+.1*n[1];return[i*.95+r[0],i*.94+r[1],i*1.35+r[2]]}:e===`blue`?(e,n)=>{let r=t.lampLight(e),i=.5+.5*n[1],a=Math.max(0,-n[0]*.75+n[1]*.4+n[2]*.4);return[.33+.1*i+a*.2+r[0]*.8,.34+.1*i+a*.17+r[1]*.8,.52+.16*i+a*.26+r[2]*.8]}:e===`gold`?du([-.62,.42,-.55],[.52,.42,.5],[.2,.2,.22],[.95,.62,.26]):e===`dawn`?du([.6,.4,-.5],[.54,.47,.56],[.2,.19,.2],[.7,.48,.36]):e===`grey`?du([.2,.9,.3],[.56,.58,.64],[.2,.2,.22],[.2,.2,.2]):e===`hot`?du([-.5,.75,.35],[.56,.52,.46],[.17,.16,.14],[.62,.54,.36]):du([.55,.6,.5],[.5,.52,.62],[.16,.18,.22],[.72,.62,.38])}function pu(e,t,n,r,i,a=.5){return(o,s,c)=>{let l=lu[e],u=X(l.fog),d={emit:1},f=e===`night`,p=f||e===`blue`;_l(o,l.bands,l.warm);let m=(e,t,n,r,i,a,o)=>{let s=Z(t,n,r),c=[Math.cos(t),0,Math.sin(t)];e.quad([s[0]-c[0]*i,r-i,s[2]-c[2]*i],[s[0]+c[0]*i,r-i,s[2]+c[2]*i],[s[0]+c[0]*i,r+i,s[2]+c[2]*i],[s[0]-c[0]*i,r+i,s[2]-c[2]*i],o,a,d)};if(l.sun){let[e,t,n,r]=l.sun;m(s,e,200,t,n*1.6,[r[0]*.45,r[1]*.4,r[2]*.3],`halo`),m(s,e,200,t,n*.4,r,`halo`)}for(let e=0;e<(l.stars||0);e++){let e=c()*6.28,t=60+c()*165,n=Z(e,200,t),r=.5+c()*.5,i=Math.cos(e)*r,a=Math.sin(e)*r;o.quad(n,[n[0]+i,t,n[2]+a],[n[0]+i,t+r,n[2]+a],[n[0],t+r,n[2]],`w`,[.6+c()*.4,.65+c()*.3,.85],d)}if(p){m(s,-.7,190,92,26,[.2,.21,.28],`halo`);let e=Z(-.7,190,92),t=[Math.cos(-.7),0,Math.sin(-.7)],n=n=>[e[0]+t[0]*Math.cos(n)*6,92+Math.sin(n)*6,e[2]+t[2]*Math.cos(n)*6];for(let t=0;t<10;t++)o.quad(e,n(t/10*6.283),n((t+1)/10*6.283),e,`grit`,[1,.97,.86],d)}if(i)for(let e=0;e<3;e++)for(let t=0;t<26;t++){let n=t=>-1.5+t*.115+e*.25,r=t=>58+e*26+Math.sin(t*.5+e*2)*13,i=Z(n(t),215,r(t)),a=Z(n(t+1),215,r(t+1)),o=42+16*Math.sin(t*.9+e),c=(.45+.35*Math.sin(t*.37+e))*Math.min(1,t/5,(26-t)/5);s.quad([a[0],a[1]+o,a[2]],[i[0],i[1]+o,i[2]],i,a,`cone`,e===1?[.5*c,.35*c,.9*c]:[.15*c,1.1*c,.55*c],d)}if(l.cloud)for(let t=0;t<(e===`grey`?22:13);t++){let e=c()*6.28,t=40+c()*80,n=24+c()*38,r=Z(e-n/220,220,t),i=Z(e+n/220,220,t),a=8+c()*6;o.quad(r,i,[i[0],t+a,i[2]],[r[0],t+a,r[2]],`nu`,l.cloud,d)}let h=(e,t,n=1)=>X(e).map((e,r)=>(f?e*.22:e*l.dark)*n*(1-t)+u[r]*t),g=e=>{for(let t of[0,1])for(let n=0;n<3;n++)o.col[(e+t)*4+n]=u[n]},_=(e,t,n,r,i,a,s=999)=>{let l=[],u=0,f=!1;for(;u<6.283;)l.push([u,f?t+(n-t)*(.4+c()*.6):t+(n-t)*c()*.4]),u+=r*(.65+c()*.75),f=!f;l.push([6.2832,l[0][1]]);for(let t=0;t<l.length-1;t++){let n=l[t][1],r=l[t+1][1],c=Z(l[t][0],e,0),u=Z(l[t+1][0],e,0),f=r>n?.8:1.12,p=e=>e>s?s+(e-s)*.3:e,m=o.pos.length/3;o.quad([c[0],-16,c[2]],[u[0],-16,u[2]],[u[0],p(r),u[2]],[c[0],p(n),c[2]],`grit`,h(i,a,f),d),g(m),(n>s||r>s)&&o.quad([c[0],p(n),c[2]],[u[0],p(r),u[2]],[u[0],r,u[2]],[c[0],n,c[2]],`grit`,h(16777215,a*.5,f),d)}},v=(e,t,n,r,i,a,s=2)=>{let c=Z(e-n/t,t,0),l=0;for(let u=1;u<=10;u++){let f=u/10*2-1,p=r*Math.max(0,1-Math.abs(f)**+s)**.85,m=Z(e+f*n/t,t,0),_=o.pos.length/3;o.quad([c[0],-16,c[2]],[m[0],-16,m[2]],[m[0],p,m[2]],[c[0],l,c[2]],`grit`,h(i,a,f<0?1.12:.88),d),g(_),c=m,l=p}};if(t===`snowpeaks`)_(240,30,88,.115,8360888,.3,38),_(215,8,36,.16,r,.25);else if(t===`peaks`)_(240,24,66,.13,8032156,.4),_(215,8,34,.16,r,.25);else if(t===`hills`||t===`dunes`)for(let e=0;e<16;e++)v(e*.4+c()*.2,e%2?235:215,60+c()*50,(t===`dunes`?10:14)+c()*(t===`dunes`?14:24),r,e%2?.5:.28,t===`dunes`?1.4:2);else if(t===`sea`){let e=-1.5;for(let t=0;t<24;t++){let n=Z(t/24*6.283,238,0),r=Z((t+1)/24*6.283,238,0);o.quad([n[0],-16,n[2]],[r[0],-16,r[2]],[r[0],e,r[2]],[n[0],e,n[2]],`w`,h(3116964,.3),d)}for(let e=0;e<6;e++)v(e*1.05+c()*.5,230,40+c()*40,12+c()*22,r,.4)}else if(t===`forest`)for(let e=0;e<110;e++){let t=e/110*6.283,n=215-e%2*14,i=9+c()*5,a=12+c()*16,s=Z(t-i/n,n,-14),l=Z(t+i/n,n,-14),u=Z(t,n,a);o.quad(s,l,u,u,`grit`,h(r,.22+c()*.15),d)}if(t===`city`)for(let e=0;e<90;e++){let t=e/90*6.283,n=210-c()*30,i=7+c()*14+(c()<.12?20:0),a=9+c()*8,s=Z(t-a/n/2,n,-14),l=Z(t+a/n/2,n,-14);if(o.quad(s,l,[l[0],i,l[2]],[s[0],i,s[2]],`w`,h(r,.35+c()*.2),d),p){for(let e=0;e<4;e++)if(c()<.6){let e=.1+c()*.75,n=c()*(i-2),r=[(s[0]+(l[0]-s[0])*e)*.98,n,(s[2]+(l[2]-s[2])*e)*.98];o.quad(r,[r[0]+Math.cos(t),n,r[2]+Math.sin(t)],[r[0]+Math.cos(t),n+1.1,r[2]+Math.sin(t)],[r[0],n+1.1,r[2]],`w`,c()<.8?[.9,.62,.28]:[.55,.65,.85],d)}}}n&&mu(o,s,n,a,h,f||e===`blue`,c)}}function mu(e,t,n,r,i,a,o){let s=Z(r,185,0),c=[Math.cos(r),0,Math.sin(r)],l=(e,t)=>[s[0]+c[0]*e,t,s[2]+c[2]*e],u={emit:1},d=(e,t=1)=>a?X(e).map((e,n)=>e*[.62,.48,.34][n]*t):i(e,.22,t),f=(t,n,r,i,a,o,s)=>e.quad(l(t,r),l(n,r),l(a,o),l(i,o),`w`,s,u),p=(e,t,n,r,i)=>f(e,t,n,e,t,r,i),m=(t,n,r,i,a=0,o=6.283,s=1)=>{for(let c=0;c<10;c++){let d=Vc(a,o,c/10),f=Vc(a,o,(c+1)/10);e.quad(l(t,n),l(t+Math.cos(d)*r*s,n+Math.sin(d)*r),l(t+Math.cos(f)*r*s,n+Math.sin(f)*r),l(t,n),`w`,i,u)}},h=(t,n,r,i,a,o)=>{let s=Math.hypot(r-t,i-n),c=-(i-n)/s*a,d=(r-t)/s*a;e.quad(l(t-c,n-d),l(t+c,n+d),l(r+c,i+d),l(r-c,i-d),`w`,o,u)},g=(e,t,n,r,i)=>{if(a)for(let a=0;a<i;a++){let i=Vc(e+1,t-1.6,o()),a=Vc(n,r-2,o());p(i,i+.8,a,a+1,o()<.8?[1,.75,.4]:[.6,.75,1])}},_=(e,n,r,i)=>{a&&t.quad(l(e-r,n-r),l(e+r,n-r),l(e+r,n+r),l(e-r,n+r),`halo`,i,u)};({tv:()=>{f(-3,3,-12,-1.4,1.4,50,d(12106950)),m(0,54,7,d(14080738),0,6.283),p(-7.4,7.4,53,55,d(8160404)),f(-1.2,1.2,60,-.3,.3,92,d(13652040)),_(0,54,20,[.4,.3,.2]),_(0,92,5,[1,.15,.1])},clock:()=>{p(-5,5,-12,50,d(12098146));for(let e of[-3.4,-1.1,1.2,3.4])p(e-.3,e+.3,0,36,d(8021056));p(-5.8,5.8,38,49,d(13150832)),m(0,43.5,4,a?[1.1,1,.7]:d(16184032)),h(0,43.5,0,46.6,.3,d(2105376)),h(0,43.5,2.2,42.6,.3,d(2105376)),f(-5.4,5.4,50,-1.4,1.4,60,d(4872792)),f(-1.4,1.4,60,0,0,72,d(4872792)),_(0,43.5,13,[.6,.5,.25]),p(-50,-8,-12,15,d(11045978));for(let e=0;e<7;e++)f(-49+e*6,-46+e*6,15,-47.5+e*6,-47.5+e*6,20,d(9073740))},towers:()=>{for(let[e,t,n,r]of[[-44,7,38,9083052],[-31,6,56,10135224],[-18,8,44,8029848],[-3,7,72,10661566],[13,6,50,8753830],[27,8,60,9608882],[42,7,34,8293022]])p(e-t,e+t,-12,n,d(r,e%2?1:.88)),g(e-t,e+t,2,n,24);f(-4.5,-1.5,72,-3.2,-2.8,92,d(11845326)),f(-34,-28,56,-31,-31,70,d(11582155))},burj:()=>{[[14,20],[11,36],[8.4,52],[5.8,68],[3.4,82]].reduce((e,[t,n])=>(p(-t,t,e,n,d(11187394,.85+t*.01)),g(-t,t,Math.max(0,e),n,12),n),-12),f(-1.4,1.4,82,0,0,108,d(12897496));for(let[e,t]of[[-38,32],[-25,24],[27,38],[41,26]])p(e-6,e+6,-12,t,d(9214122)),g(e-6,e+6,0,t,12);_(0,108,5,[1,.3,.2])},atomium:()=>{let e=[[0,6],[-19,20],[19,20],[-19,44],[19,44],[0,32],[0,58],[-9,32],[9,32]];for(let[t,n]of[[0,1],[0,2],[1,3],[2,4],[3,6],[4,6],[0,5],[5,6],[1,5],[2,5],[3,5],[4,5]])h(e[t][0],e[t][1],e[n][0],e[n][1],.8,d(10134192));h(-19,20,-26,-12,.7,d(9081504)),h(19,20,26,-12,.7,d(9081504)),p(-1.4,1.4,-12,6,d(9081504));for(let[t,n]of e.slice(0,7))m(t,n,6.4,d(11450568)),m(t-1.6,n+1.8,3.2,d(15265528)),_(t,n,9,[.3,.3,.35])},obelisk:()=>{f(-4,4,-12,-2.7,2.7,60,d(15921126)),f(-2.7,2.7,60,0,0,67,d(14605004)),p(-9,9,-12,2,d(14078144)),p(-.7,.7,54,56,d(4211788)),_(0,40,26,[.25,.22,.15])},minaret:()=>{p(-6,6,-12,46,d(13208156));for(let e=0;e<4;e++)for(let t of[-3,0,3])p(t-.7,t+.7,6+e*10,11+e*10,d(6963240));p(-6.6,6.6,40,44,d(4168332));for(let e=0;e<5;e++)f(-6+e*2.6,-4.4+e*2.6,46,-5.2+e*2.6,-5.2+e*2.6,48.6,d(13208156));p(-2.8,2.8,46,56,d(12155470)),m(0,57,2.6,d(14196816)),p(-.25,.25,58,66,d(14200912)),_(0,30,26,[.4,.24,.1]),p(-46,-8,-12,8,d(12089424));for(let e=0;e<9;e++)p(-45+e*4.2,-43+e*4.2,8,10,d(12089424))},baobab:()=>{for(let[e,t]of[[-30,.8],[2,1.25],[36,.7]]){let n=n=>e+n*t;f(n(-5),n(5),-12,n(-3.6),n(3.6),26*t,d(6965818));for(let[e,r]of[[-15,38],[-8,42],[0,44],[8,42],[15,37]])h(n(e*.2),25*t,n(e),r*t,.9*t,d(6965818)),m(n(e),(r+1)*t,5.4*t,d(5204532),0,6.283,1.5)}},horn:()=>{e.quad(l(-62,-14),l(-6,-14),l(2,74),l(-10,50),`grit`,d(9084090),u),e.quad(l(-6,-14),l(58,-14),l(14,46),l(2,74),`grit`,d(6978716),u),e.quad(l(-14,44),l(-3,40),l(2,74),l(-10,50),`grit`,d(16777215),u),e.quad(l(-3,40),l(5,46),l(9,52),l(2,74),`grit`,d(14871544),u),e.quad(l(-30,26),l(-12,14),l(-6,34),l(-16,42),`grit`,d(15922940),u)},volcano:()=>{e.quad(l(-66,-14),l(0,-14),l(0,42),l(-10,44),`grit`,d(6976612),u),e.quad(l(0,-14),l(70,-14),l(11,43),l(0,42),`grit`,d(5529172),u),f(-9,10,42,-7,8,44,d(3813422)),a&&_(0,48,18,[.9,.3,.1]);for(let[e,t,n]of[[2,50,5],[7,57,6.5],[14,65,8]])m(e,t,n,d(13026504),0,6.283,1.4)},pyramid:()=>{for(let e=0;e<8;e++){let t=40-e*4.4;p(-t,t,e?e*5-2:-12,3+e*5,d(12100220,e%2?1:.9))}p(-5.4,5.4,38,47,d(13021320)),p(-1.6,1.6,38,44,d(3812900)),f(-5,5,-12,-3.4,3.4,38,d(14074522))},basilica:()=>{p(-34,34,-12,13,d(14997696));for(let e=0;e<13;e++)p(-32+e*5.2,-30.4+e*5.2,-6,10,d(12101772));p(-14,14,13,24,d(14207664)),m(0,24,15,d(9086120),0,Math.PI),p(-2.4,2.4,38,44,d(14997696)),f(-2.4,2.4,44,0,0,50,d(9086120)),p(-.3,.3,50,55,d(14200912)),_(0,30,26,[.35,.26,.14])},temple:()=>{e.quad(l(-70,-14),l(70,-14),l(40,14),l(-40,14),`grit`,d(10127980),u),p(-30,30,14,17,d(15260864));for(let e=0;e<8;e++)p(-28+e*7.7,-25+e*7.7,17,32,d(15787724));p(-30,30,32,35.5,d(14865588)),f(-31,31,35.5,0,0,45,d(14207656)),_(0,26,34,[.45,.32,.14])},pagoda:()=>{for(let e=0;e<5;e++){let t=13-e*1.7,n=e*11-2;p(-t,t,n-(e?0:10),n+7,d(12077114));for(let e=-1;e<=1;e++)p(e*t*.55-1,e*t*.55+1,n+1,n+5,a?[1.1,.8,.4]:d(3810336));f(-t-6,t+6,n+7,-t+2,t-2,n+11.5,d(3951188))}p(-.4,.4,53,66,d(14200912)),_(0,28,32,[.4,.22,.1])},stupa:()=>{let e=d(15120456);p(-20,20,-12,6,d(15261904)),f(-16,16,6,-12,12,14,e),m(0,14,11.5,e,0,Math.PI,1),f(-4,4,24,-2.4,2.4,32,e),f(-2.4,2.4,32,0,0,68,d(15780968));for(let e of[-32,32])p(e-7,e+7,-12,8,d(15261904)),f(e-10,e+10,8,e,e,24,d(12077620));_(0,26,34,[.5,.36,.12])},castle:()=>{e.quad(l(-64,-14),l(64,-14),l(36,12),l(-36,12),`grit`,d(6257228),u),p(-26,26,10,24,d(10262156));for(let e=0;e<11;e++)p(-26+e*4.8,-23.4+e*4.8,24,27,d(10262156));for(let[e,t]of[[-26,38],[0,46],[26,36]])p(e-5,e+5,10,t,d(11183256)),f(e-6,e+6,t,e,e,t+11,d(4609130)),p(e-.8,e+.8,t-9,t-5,a?[1.1,.8,.4]:d(2894900));_(0,28,34,[.3,.22,.12])},palace:()=>{for(let[e,t,n]of[[24,-12,14],[15,14,26],[8.5,26,54],[5.5,54,62]])p(-e,e,t,n,d(13154454,.9+e*.004)),g(-e,e,t+8,n,16);f(-3,3,62,0,0,88,d(11055272));for(let e of[-20,20])f(e-3,e+3,14,e-1,e+1,26,d(12101766));m(0,57,2.4,a?[1.1,1,.7]:d(16052448))},spires:()=>{for(let[e,t,n]of[[-18,52,4],[-7,66,4.6],[7,70,4.6],[18,54,4]]){f(e-n,e+n,-12,e-n*.75,e+n*.75,t*.6,d(12756088)),f(e-n*.75,e+n*.75,t*.6,e-.5,e+.5,t,d(11571304));for(let n=0;n<5;n++)p(e-1,e+1,8+n*t*.12,8+n*t*.12+3,d(6179380));m(e,t+1,1.5,d(14180424))}p(-24,24,-12,16,d(12098160)),m(0,10,5,a?[1,.7,.4]:d(6060704)),h(-15,44,15,44,.7,d(11045472)),_(0,34,34,[.38,.26,.12])},bridge:()=>{let e=d(13125166);for(let t of[-30,30]){p(t-2.6,t-1,-12,52,e),p(t+1,t+2.6,-12,52,e);for(let n of[18,34,50])p(t-2.6,t+2.6,n,n+1.6,e)}p(-100,100,8,10.4,e);let t=-100,n=14;for(let r=1;r<=40;r++){let i=-100+r*5,a=Math.abs(i)<=30?i/30:(Math.abs(i)-30)/70,o=Math.abs(i)<=30?14+38*a*a:52-38*a;h(t,n,i,o,.45,e),r%2&&h(i,10,i,o,.18,e),t=i,n=o}},light:()=>{f(-24,24,-14,-9,9,4,d(8025196));for(let e=0;e<5;e++)f(-4.4+e*.4,4.4-e*.4,4+e*8,-4+e*.4,4-e*.4,12+e*8,d(e%2?13647920:16052456));p(-3.6,3.6,44,45,d(3158072)),p(-2,2,45,49,a?[1.3,1.1,.6]:d(15785104)),f(-2.8,2.8,49,0,0,53,d(11548712)),_(0,47,20,[1,.8,.4])},palms:()=>{for(let[t,n,r]of[[-34,34,1],[-22,46,1.2],[16,40,1.1],[30,52,1.3],[44,30,.9]]){h(t,-12,t+4,n,1.1,d(6179386));for(let i=0;i<8;i++){let a=i/8*6.283,o=t+4+Math.cos(a)*13*r,s=n+Math.sin(a)*7*r-3;e.quad(l(t+4,n+1),l(t+4+Math.cos(a)*6*r-1,n+Math.sin(a)*6*r),l(o,s-2),l(t+4+Math.cos(a)*6*r,n+Math.sin(a)*6*r+3),`w`,d(i%2?3107392:4161608),u)}}},mill:()=>{f(-9,9,-12,-5.4,5.4,34,d(9067076)),m(0,34,5.6,d(4864564),0,Math.PI);for(let e=0;e<4;e++){let t=e*Math.PI/2+.5;h(0,36,Math.cos(t)*30,36+Math.sin(t)*30,.5,d(3812906)),h(Math.cos(t)*6-Math.sin(t)*2,36+Math.sin(t)*6+Math.cos(t)*2,Math.cos(t)*29-Math.sin(t)*2,36+Math.sin(t)*29+Math.cos(t)*2,2,d(15261904))}}})[n]?.()}var hu=640,gu=222,_u=428,vu=4870022,yu=-2.1,bu=[1.35,.86,.42],xu=[];for(let e=24,t=0;e<595;e+=23,t++){let n=t%2?1:-1;xu.push({s:e,lat:n*6.1,rot:n*-.75,h:.15})}var Su=[{s:66,lat:-11.4,y:3.2,w:7,h:3.9,rot:.4},{s:338,lat:11.4,y:3.4,w:7,h:3.9,rot:-.42},{s:590,lat:10.6,y:3.6,w:7.2,h:4,rot:-.4}],Cu=[322,352],wu=524,Tu=[];for(let e=10,t=0;e<620;e+=e<gu?17:e<_u?15:27,t++){let n=t%2?1:-1;Tu.push({s:e,lat:n*(e<gu?n<0?9:8.4:e<_u?6.9:5.2),h:e<gu||e>=_u?4.3:3.7,k:+(e>=gu&&e<_u)})}function Eu(e){let t=(t,n,r)=>{t.fillStyle=`#7f7f88`,t.fillRect(0,0,n,r),e.dirt(n,r,.16,2),t.fillStyle=`rgba(0,0,0,.12)`;for(let n=0;n<3;n++)t.fillRect(e.r()*50,e.r()*50,5+e.r()*14,4+e.r()*9)};e.add(`asph`,64,64,t),e.add(`dash`,64,64,(e,n,r)=>{t(e,n,r),e.fillStyle=`rgba(240,238,226,.9)`,e.fillRect(30,4,4,36)}),e.add(`edge`,64,64,(e,n,r)=>{t(e,n,r),e.fillStyle=`#dcd8cc`,e.fillRect(57,0,3,64)});let n=t=>{t.fillStyle=`#57535a`,t.fillRect(0,0,64,64);for(let n=0;n<8;n++)for(let r=0;r<6;r++){let i=122+e.r()*44;t.fillStyle=`rgb(${i|0},${i*.97|0},${i*.95|0})`,t.fillRect((r*11+n%2*5)%64,n*8,9,6)}};e.add(`sett`,64,64,n),e.add(`rail2`,64,64,e=>{n(e);for(let t of[6,54])e.fillStyle=`#3a3a40`,e.fillRect(t-1,0,6,64),e.fillStyle=`#c9ccd4`,e.fillRect(t+1,0,2,64)}),e.add(`losa`,64,64,t=>{t.fillStyle=`#d8cfbe`,t.fillRect(0,0,64,64),e.dirt(64,64,.13,2),t.fillStyle=`rgba(70,50,40,.26)`;for(let e=0;e<3;e++)t.fillRect(0,e*21,64,1),t.fillRect(e*21+e%2*8,0,1,64)}),e.add(`prato`,64,64,t=>{t.fillStyle=`#8d8a52`,t.fillRect(0,0,64,64),e.dirt(64,64,.26);for(let n=0;n<150;n++)t.fillStyle=[`#a7a463`,`#6a6d42`,`#c4b077`][n%3],t.fillRect(e.r()*64,e.r()*60,1,4)}),e.add(`terra`,64,64,t=>{t.fillStyle=`#b08a66`,t.fillRect(0,0,64,64),e.dirt(64,64,.26)}),e.add(`mar`,64,64,t=>{t.fillStyle=`#2c4f92`,t.fillRect(0,0,64,64);for(let n=0;n<80;n++)t.fillStyle=[`#3f6cb4`,`#8f86c8`,`#223f7a`,`#28508c`][n%4],t.fillRect(e.r()*54,e.r()*64,4+e.r()*12,1)}),e.add(`pietra`,64,64,t=>{t.fillStyle=`#c2b299`,t.fillRect(0,0,64,64),e.dirt(64,64,.2);for(let n=0;n<8;n++){t.fillStyle=`rgba(60,40,30,.32)`,t.fillRect(0,n*8,64,1);for(let r=0;r<4;r++)t.fillRect((r*17+n%2*8+(e.r()*4|0))%64,n*8,1,8)}});let r=t=>{t.fillStyle=`#f3ece0`,t.fillRect(0,0,64,64),e.dirt(64,64,.2),t.fillStyle=`rgba(80,50,40,.13)`;for(let n=0;n<5;n++)t.fillRect(e.r()*60,0,2,10+e.r()*40)};e.add(`k0`,64,64,r);let i=(t,n,i,a=!1)=>e.add(t,64,64,e=>{r(e),e.fillStyle=`#fffaf0`,e.fillRect(16,9,32,44),e.fillStyle=i,e.fillRect(6,11,13,40),e.fillRect(45,11,13,40),e.fillStyle=`rgba(0,0,0,.25)`;for(let t=13;t<50;t+=3)e.fillRect(6,t,13,1),e.fillRect(45,t,13,1);n?(Jc(e,20,13,24,37,n),e.save(),e.globalCompositeOperation=`source-atop`,e.fillStyle=`rgba(90,40,10,.35)`,e.fillRect(20,13,6,37),e.restore()):(e.fillStyle=`#26304a`,e.fillRect(20,13,24,37),e.fillStyle=`#54648c`,e.fillRect(21,14,9,16)),e.fillStyle=`#fffaf0`,e.fillRect(31,13,2,37),a&&(e.fillStyle=`#222`,e.fillRect(2,53,60,1),[`#e8503a`,`#fff`,`#4a86c8`,`#f2c14a`,`#fff`].forEach((t,n)=>{e.fillStyle=t,e.fillRect(5+n*11,54,8,8+n%2*2)}))});i(`k1`,null,`#3f7a62`),i(`k2`,`#ffcf82`,`#3f7a62`),i(`k3`,null,`#8a4a34`,!0),i(`k4`,`#ffe0a0`,`#35608e`),e.add(`azul`,64,64,t=>{for(let e=0;e<4;e++)for(let n=0;n<4;n++){let r=n*16,i=e*16;t.fillStyle=`#eef0f2`,t.fillRect(r,i,16,16),t.fillStyle=`#2f62b4`,t.beginPath(),t.moveTo(r+8,i+1),t.lineTo(r+15,i+8),t.lineTo(r+8,i+15),t.lineTo(r+1,i+8),t.fill(),t.fillStyle=`#eef0f2`,t.fillRect(r+5,i+5,6,6),t.fillStyle=`#e6b33c`,t.fillRect(r+7,i+7,2,2),t.fillStyle=`#7fa2dc`;for(let[e,n]of[[0,0],[13,0],[0,13],[13,13]])t.fillRect(r+e,i+n,3,3);t.fillStyle=`rgba(20,30,70,.35)`,t.fillRect(r,i,16,1),t.fillRect(r,i,1,16)}e.dirt(64,64,.1)}),e.add(`azulW`,64,64,t=>{let n=e.t.azul,r=e.size;t.drawImage(e.cv,Math.floor(n[0]*r),Math.floor((1-n[3])*r),64,64,0,0,64,64),t.fillStyle=`#f6f2e6`,t.fillRect(16,8,32,50),Jc(t,20,12,24,42,`#ffd48a`),t.fillStyle=`#f6f2e6`,t.fillRect(31,12,2,42),t.fillStyle=`#17171c`,t.fillRect(8,44,48,2);for(let e=9;e<56;e+=4)t.fillRect(e,44,1,14)});let a=t=>{t.fillStyle=`#f7f5f0`,t.fillRect(0,0,64,64),e.dirt(64,64,.14)};e.add(`c0`,64,64,a);let o=(t,n)=>e.add(t,64,64,t=>{a(t),t.fillStyle=`#2f6fb8`,t.fillRect(12,16,10,30),t.fillRect(42,16,10,30),t.fillStyle=`rgba(0,0,40,.3)`;for(let e=18;e<45;e+=4)t.fillRect(12,e,10,1),t.fillRect(42,e,10,1);n?Jc(t,22,16,20,30,n):(t.fillStyle=`#27304a`,t.fillRect(22,16,20,30)),t.fillStyle=`#2f6fb8`,t.fillRect(31,16,2,30),t.fillStyle=`#a5553a`,t.fillRect(16,48,32,5),t.fillStyle=`#4f8a4a`,t.fillRect(17,44,30,5),t.fillStyle=`#f0508a`;for(let n=0;n<9;n++)t.fillRect(17+e.r()*28,42+e.r()*5,3,3)});o(`c1`,null),o(`c2`,`#ffd890`),e.add(`c3`,64,64,e=>{a(e),e.fillStyle=`#e6d3a8`,e.beginPath(),e.arc(32,26,19,Math.PI,0),e.fill(),e.fillRect(13,26,38,38),e.fillStyle=`#235a9e`,e.beginPath(),e.arc(32,27,14,Math.PI,0),e.fill(),e.fillRect(18,27,28,37),e.fillStyle=`rgba(0,0,30,.4)`;for(let t=24;t<46;t+=7)e.fillRect(t,14,1,50);e.fillStyle=`#f0c860`,e.fillRect(40,42,3,3)}),e.add(`bar`,64,64,e=>{a(e),e.fillStyle=`#6a3222`,e.fillRect(4,8,56,56),Jc(e,7,12,50,34,`#ffcf7e`),e.save(),e.globalCompositeOperation=`source-atop`,e.fillStyle=`rgba(70,25,10,.8)`,e.fillRect(7,36,50,10);for(let t=0;t<9;t++)e.fillRect(10+t*5,17+t%3*2,2,7);e.fillRect(7,24,50,1);for(let t of[15,30,46])e.fillRect(t,27,6,10),e.fillRect(t+1,23,4,5);e.restore(),e.fillStyle=`#4a2016`,e.fillRect(7,48,50,16)}),e.add(`serr`,64,64,t=>{t.fillStyle=`#8f98a6`,t.fillRect(0,0,64,64),e.dirt(64,64,.12),t.fillStyle=`rgba(0,0,0,.28)`;for(let e=0;e<64;e+=3)t.fillRect(0,e,64,1)}),e.add(`coppi`,64,32,t=>{t.fillStyle=`#b8583a`,t.fillRect(0,0,64,32);for(let e=0;e<64;e+=6)t.fillStyle=`#d87c50`,t.fillRect(e,0,3,32),t.fillStyle=`#8a3c28`,t.fillRect(e+5,0,1,32);e.dirt(64,32,.2)}),nl(e,`s0`,`GELATO`,`#e8648a`,`#fff6e8`),nl(e,`s1`,`DISCHI`,`#17171a`,`#ffd23c`),nl(e,`s2`,`TAPAS`,`#b8281e`,`#ffe9a8`),nl(e,`s3`,`PASTELARIA`,`#1f5a8e`,`#fff`),nl(e,`s4`,`TAVERNA`,`#1f6fb0`,`#fff`),nl(e,`s5`,`PIZZERIA`,`#1f6a3e`,`#fff2d8`),nl(e,`s6`,`SKATE`,`#111`,`#ff7ac0`),rl(e,`g0`,`THE ROOM`,`#efeae0`,`#2f6fd0`,`#e8b23c`),rl(e,`g1`,`SOLO BASSI`,`#efeae0`,`#ff5a7a`,`#2a2f7a`),rl(e,`g2`,`71 CLAN`,`#c2b299`,`#ffcb3c`,`#3a2468`),rl(e,`g3`,`NOITE`,`#c2b299`,`#58c8d8`,`#5a1a4a`),e.add(`buga`,64,64,t=>{for(let n=0;n<330;n++){let r=32+(e.r()-.5)*60,i=e.r()*60*(1-Math.abs(r-32)/44);t.fillStyle=n%4?[`#ea3f9a`,`#d02c86`,`#ff72b8`][n%3]:`#4c8a48`,t.fillRect(r,i,4,3)}}),e.add(`olivo`,64,64,t=>{for(let n=0;n<400;n++){let n=e.r()*6.28,r=Math.sqrt(e.r())*30,i=.75+e.r()*.5;t.fillStyle=`rgb(${128*i|0},${146*i|0},${104*i|0})`,t.fillRect(32+Math.cos(n)*r,31+Math.sin(n)*r*.8,4,2)}}),e.add(`cipre`,32,64,t=>{for(let n=0;n<520;n++){let n=e.r()*63,r=14*Math.sin(Math.min(1,n/46)*1.5)*(n>54?.8:1),i=.7+e.r()*.5;t.fillStyle=`rgb(${52*i|0},${92*i|0},${66*i|0})`,t.fillRect(16+(e.r()-.5)*2*r,n,2,4)}}),e.add(`tronco`,16,32,t=>{t.fillStyle=`#7c6a58`,t.fillRect(0,0,16,32),e.dirt(16,32,.3)}),e.add(`tram`,128,64,e=>{e.fillStyle=`#f2b52c`,e.fillRect(0,0,128,64),e.fillStyle=`#f7efdc`,e.fillRect(0,6,128,27);for(let t=0;t<6;t++)Jc(e,4+t*21,10,17,20,`#ffe3a0`);e.save(),e.globalCompositeOperation=`source-atop`,e.fillStyle=`rgba(60,30,20,.7)`;for(let t of[10,34,71,92])e.fillRect(t,20,6,10),e.fillRect(t+1,16,4,4);e.restore(),e.fillStyle=`#a02818`,e.fillRect(0,42,128,2),e.fillStyle=`#26262a`,e.fillRect(0,56,128,8),e.fillStyle=`#7a1c12`,e.font=`900 11px Arial`,e.textAlign=`center`,e.fillText(`ROOM LINE 71`,64,54)}),e.add(`tramF`,48,64,e=>{e.fillStyle=`#f2b52c`,e.fillRect(0,0,48,64),e.fillStyle=`#17171a`,e.fillRect(12,1,24,9),e.fillStyle=`#ffd23c`,e.font=`900 9px Arial`,e.textAlign=`center`,e.fillText(`71`,24,9);for(let t of[4,18,32])Jc(e,t,12,12,21,`#ffe3a0`);Jc(e,19,40,10,9,`#fff6d0`),e.fillStyle=`#a02818`,e.fillRect(0,36,48,2),e.fillStyle=`#26262a`,e.fillRect(0,56,48,8)}),e.add(`reloj`,32,32,e=>{e.fillStyle=`#c2b299`,e.fillRect(0,0,32,32),Jc(e,4,4,24,24,`#fff0c0`),e.fillStyle=`#2a1c18`,e.fillRect(15,8,2,9),e.fillRect(15,15,8,2);for(let[t,n]of[[15,5],[15,25],[5,15],[25,15]])e.fillRect(t,n,2,2)}),e.add(`placa`,128,64,e=>{Jc(e,0,0,128,64,`#1c4a94`),e.save(),e.globalCompositeOperation=`source-atop`,e.strokeStyle=`#e8eef8`,e.lineWidth=2,e.strokeRect(3,3,122,58),e.fillStyle=`#fff`,e.font=`900 19px Arial`,e.fillText(`MONDO`,12,27),e.font=`700 13px Arial`,e.fillText(`TUNNEL  200 m`,12,49),e.fillRect(110,18,4,30),e.beginPath(),e.moveTo(104,24),e.lineTo(112,10),e.lineTo(120,24),e.fill(),e.restore()}),e.add(`nuvola`,128,32,t=>{for(let n=0;n<300;n++){let n=e.r()*128,r=16+(e.r()-.5)*20*Math.sin(n/128*Math.PI);t.fillStyle=`#fff`,t.fillRect(n,r,6+e.r()*14,1.4)}})}function Du(e,t,n,r,i,a,o,s,c,l,u){let d=e.at(t,0,c);for(let e of[-1,1])d.quad(d.L(e<0?n-a:n+r,0,0),d.L(e<0?n-r:n+a,0,0),d.L(e<0?n-r:n+a,o,0),d.L(e<0?n-a:n+r,o,0),l,u);for(let e=0;e<8;e++){let t=Math.PI*(1-e/8),a=Math.PI*(1-(e+1)/8),c=n+Math.cos(t)*r,f=n+Math.cos(a)*r,p=i+Math.sin(t)*r*.55,m=i+Math.sin(a)*r*.55;d.quad(d.L(c,p,0),d.L(f,m,0),d.L(f,o,0),d.L(c,o,0),l,u),d.quad(d.L(c,p,-s),d.L(f,m,-s),d.L(f,m,0),d.L(c,p,0),l,[u[0]*.55,u[1]*.52,u[2]*.6])}for(let e of[-1,1])d.quad(d.L(n+e*r,0,-s),d.L(n+e*r,0,0),d.L(n+e*r,i,0),d.L(n+e*r,i,-s),l,[u[0]*.6,u[1]*.57,u[2]*.65])}function*Ou(e){let t=e.r,n=e.path.P.bind(e.path),r=e=>e[Math.floor(t()*e.length)],i=(e=1)=>X(r([15769712,15912826,15239808,16049868,15119500,11063236,14256730]),e);pl(e,-60,gu,{tile:`asph`,mid:`dash`,edge:`edge`,side:`losa`,walk:9}),yield,pl(e,gu,_u,{tile:`sett`,mid:`sett`,edge:`sett`,side:`losa`,walk:7.4}),pl(e,_u,680,{tile:`asph`,mid:`dash`,edge:`edge`,side:`terra`,walk:9}),yield;for(let t=gu;t<_u;t+=4)e.m(t).quad(n(t,-2.6,.015),n(t,-.6,.015),n(t+4,-.6,.015),n(t+4,-2.6,.015),`rail2`);for(let t of Tu){let n=[.2,.2,.26],r=t.lat<0?1:-1,i=e.at(t.s,t.lat,.12);t.k?i.limb(i.L(-r*.6,t.h+.3,0),i.L(0,t.h+.3,0),.04,.04,n,`w`,4):i.limb(i.L(0,0,0),i.L(0,t.h-.2,0),.09,.05,n),i.box(-.17,.17,t.h-.2,t.h+.22,-.17,.17,`w`,[1.4,1.1,.65],{emit:1}),i.box(-.22,.22,t.h+.22,t.h+.32,-.22,.22,`w`,n),e.halo(t.s,t.lat,t.h+.1,1.6,[.85,.55,.24]);let a=e.glowAt(t.s,t.lat*.92,.18);a.quad(a.L(-2.4,0,2.6),a.L(2.4,0,2.6),a.L(2.4,0,-2.6),a.L(-2.4,0,-2.6),`halo`,[.42,.27,.11],{emit:1})}yield;for(let t=-60;t<246;t+=8){let r=e.m(t);if(r.quad(n(t,-9.7,-2.5),n(t+8,-9.7,-2.5),n(t+8,-9.7,.15),n(t,-9.7,.15),`pietra`,[.8,.8,.85]),r.quad(n(t,-9.7,.15),n(t,-9.3,.4),n(t+8,-9.3,.4),n(t+8,-9.7,.15),`pietra`),(t/8|0)%2){let n=e.at(t,-9.4,.3);n.limb(n.L(0,0,0),n.L(0,.5,0),.16,.2,[.3,.3,.36],`w`,6)}}for(let t=-60;t<302;t+=20)for(let r=0;r<9;r++){let i=9.7+r*20,a=1.1+r*.05;e.m(t).quad(n(t,-i-20,yu),n(t,-i,yu),n(t+20,-i,yu),n(t+20,-i-20,yu),`mar`,[a,a,a],{flat:!0})}for(let t of Tu)if(t.s<gu&&t.lat<0){let n=e.glowAt(t.s,0,0);n.quad(n.L(-22,-2.0500000000000003,.7),n.L(-22,-2.0500000000000003,-.7),n.L(-10,-2.0500000000000003,-.4),n.L(-10,-2.0500000000000003,.4),`cone`,[1.3,.8,.32],{emit:1})}for(let t=0;t<9;t++){let r=new $c(e.atlas.t,()=>[.75,.74,.95]),i=X([3112904,14700602,15777856,16052454,4169864][t%5],1.05),a=t%3==2,o=a?3.2:2;r.box(-.7,.7,-.2,.55,-o,o,`k0`,i,{taper:-.18}),r.box(-.78,.78,.55,.68,-o-.1,o+.1,`w`,[1,1,1],{taper:-.05}),a?(r.limb(r.L(0,.5,.3),r.L(0,7,.3),.06,.04,[.9,.88,.85],`w`,4),r.quad(r.L(0,1.4,.2),r.L(0,1.4,-2.8),r.L(0,1.6,-2.7),r.L(0,6.6,.2),`cloth`,[1.1,1.05,1.1])):r.box(-.45,.45,.6,1.5,-.9,.3,`k0`,[1.1,1.05,1]);let s=14+t*24,c=n(s,-13.4-t%3*3.6-(a?5:0),-2),l=e.path.head(s)+(t%2?.2:-.3);e.mover(r,(e,n,r,i)=>{e.visible=s>i-12&&s<i+120,e.position.set(c[0],c[1]+Math.sin(n*1.1+t)*.1,c[2]),e.rotation.set(0,-l,Math.sin(n*.9+t*2)*.05)})}{let t=e.at(178,-52,yu),r=[1.05,1,1.05];for(let e=0;e<5;e++)t.limb(t.L((e-2)*3.4,-1,e%2*3),t.L((e-2)*3,1.6+e%3*.6,0),4,2,[.6,.55,.62],`pietra`,6);for(let e=0;e<4;e++)t.limb(t.L(0,2+e*4,0),t.L(0,6+e*4,0),2.1-e*.25,1.85-e*.25,e%2?X(14172206,1.05):r,`k0`,8);t.box(-1.3,1.3,18,18.3,-1.3,1.3,`w`,[.3,.3,.36]),t.box(-.7,.7,18.3,19.7,-.7,.7,`w`,[1.6,1.4,.9],{emit:1}),t.limb(t.L(0,19.7,0),t.L(0,20.8,0),1,.05,X(14172206),`w`,8),e.halo(178,-52,16.9,5,[1,.75,.4]);let i=n(178,-52,16.9),a=new $c(e.atlas.t);for(let e of[-1,1])a.quad([e*70,-7,0],[e*70,7,0],[e*.6,.4,0],[e*.6,-.4,0],`cone`,[1.1,.9,.55],{emit:1}),a.quad([e*70,0,-9],[e*70,0,9],[e*.6,0,.4],[e*.6,0,-.4],`cone`,[1.1,.9,.55],{emit:1});e.mover(a,(e,t,n,r)=>{e.visible=178>r-30&&178<r+170,e.position.set(i[0],i[1],i[2]),e.rotation.y=t*.55},!0)}yield;let a=0;{let n=-54;for(;n<216;){let o=2+Math.floor(t()*3),s=o*3.2,c=Math.min(221,n+s),l=3+Math.floor(t()*3),u=t()<.2,d=u?[1,1,1]:i(1.05),f=t()<.7,p=1.2+t()*.7;if(ml(e,1,n,c,9.2,12,.15,1,3.6,o,()=>f?`bar`:t()<.5?`c3`:`serr`,`k0`,d),ml(e,1,n,c,9.2,12,3.75,l,3.1,o,()=>u?`azulW`:r([`k1`,`k2`,`k3`,`k4`,`k1`]),u?`azul`:`k0`,d,{roof:`coppi`,roofH:p,roofIn:2.4}),(f||t()<.4)&&hl(e,1,n+s*.15,c-s*.15,9.05,2.95,3.75,`s`+a++%7),f){let t=e.glowAt((n+c)/2,7.2,.19);t.quad(t.L(-1.8,0,3.4),t.L(1.8,0,3.4),t.L(1.8,0,-3.4),t.L(-1.8,0,-3.4),`halo`,[.55,.36,.15],{emit:1})}n=c,yield}}for(let n of[-1,1]){let r=224,o=n<0?Cu:[328,347];for(;r<425;){if(r>=o[0]-3&&r<o[1]){r=o[1];continue}let s=r<o[0]?o[0]-r:99,c=Math.max(1,Math.min(Math.floor(s/3),1+Math.floor(t()*3))),l=Math.min(427,r+c*3.2),u=1+Math.floor(t()*2),d=t()<.16,f=t()<.74,p=d||f?[1.04,1.03,1.04]:i(1.08),m=t()<.3,h=t()*.3;if(ml(e,n,r,l,7.7+h,10,.15,1,3.3,c,e=>m?`bar`:e%2?`c1`:`c3`,`c0`,p),ml(e,n,r,l,7.7+h,10,3.45,u,2.9,c,()=>d?`azulW`:t()<.42?`c2`:`c1`,d?`azul`:`c0`,p,t()<.5?{roof:`coppi`,roofH:1.4,roofIn:2.2}:{top:[.8,.78,.85]}),m?hl(e,n,r+.2,l-.2,7.58+h,2.8,3.45,`s`+a++%7):hl(e,n,r,l,7.66+h,.15,.95,t()<.5?`azul`:`c0`,t()<.5?[1,1,1]:X(3832e3,1.1)),t()<.42){let i=r+t()*Math.max(.1,l-r-2.6);hl(e,n,i,i+2.8,7.5+h,2.2+t(),5.6,`buga`,[1.15,1.05,1.1])}r=l,yield}}for(let[t,n]of[[270,[1.04,1.03,1.04]],[388,[1.08,.93,.7]]]){Du(e,t,0,7,3.2,8,9,2.6,0,`c0`,n);let r=e.at(t,0,0);for(let e of[-4.5,0,4.5])r.quad(r.L(e-.7,7.3,.06),r.L(e+.7,7.3,.06),r.L(e+.7,8.6,.06),r.L(e-.7,8.6,.06),`w`,[1.3,.95,.5],{emit:1});r.grid(r.L(-8.1,9,.5),r.L(8.1,9,.5),r.L(8.1,10.1,-1.3),r.L(-8.1,10.1,-1.3),5,1,`coppi`)}for(let t=230,r=0;t<422;t+=9.5,r++){if(Math.abs(t-270)<4||Math.abs(t-388)<4)continue;let i=n(t,-7.6,5.5),a=n(t+5,7.6,5.7);gl(e,i,a,.9,t,[.12,.12,.2]);for(let n=1;n<10;n++){let o=n/10,s=[i[0]+(a[0]-i[0])*o,i[1]+(a[1]-i[1])*o-Math.sin(o*Math.PI)*.9-.14,i[2]+(a[2]-i[2])*o],c=e.m(t),l=.1,u=[[1.6,1.2,.55],[1.6,.55,.5],[.6,1.4,1.1],[1.6,1.2,.55]][(n+r)%4];if(c.quad([s[0]-l,s[1]-l,s[2]],[s[0]+l,s[1]-l,s[2]],[s[0]+l,s[1]+l,s[2]],[s[0]-l,s[1]+l,s[2]],`w`,u,{emit:1}),n%2){let n=e.g(t),r=.55;n.quad([s[0]-r,s[1]-r,s[2]],[s[0]+r,s[1]-r,s[2]],[s[0]+r,s[1]+r,s[2]],[s[0]-r,s[1]+r,s[2]],`halo`,[u[0]*.4,u[1]*.4,u[2]*.4],{emit:1})}}}yield;for(let t of[-1,1])for(let n=t<0?Cu[0]:326;n<(t<0?Cu[1]:350);n+=8)au(e,t,n,7.4,30,.14,.14,`losa`,[1,1,1]);{let t=e.at(338,-26,.14),n=[1.1,1,.92];t.box(-9,5,0,11,-8,0,`pietra`,n),t.quad(t.L(-9,11,.02),t.L(5,11,.02),t.L(-2,15.5,.02),t.L(-2,15.5,.02),`pietra`,n),t.quad(t.L(-3.4,0,.06),t.L(-.6,0,.06),t.L(-.6,4.4,.06),t.L(-3.4,4.4,.06),`c3`,n),t.quad(t.L(-3.2,7.4,.06),t.L(-.8,7.4,.06),t.L(-.8,9.8,.06),t.L(-3.2,9.8,.06),`reloj`),t.grid(t.L(5,0,1),t.L(9.6,0,1),t.L(9.6,19,1),t.L(5,19,1),1,4,`pietra`,n),t.grid(t.L(9.6,0,1),t.L(9.6,0,-3.6),t.L(9.6,19,-3.6),t.L(9.6,19,1),1,4,`pietra`,[.75,.7,.7]);for(let e of[6.2,7.9])t.quad(t.L(e,15,1.05),t.L(e+.9,15,1.05),t.L(e+.9,17.6,1.05),t.L(e,17.6,1.05),`w`,[1.4,.95,.45],{emit:1});t.limb(t.L(7.3,19,-1.3),t.L(7.3,23.5,-1.3),3.2,.05,[1,1,1],`coppi`,4)}{let t=e.at(337,-14,.14),n=[1.05,1,1];t.limb(t.L(0,0,0),t.L(0,.7,0),2.4,2.5,n,`pietra`,10),t.limb(t.L(0,.7,0),t.L(0,.72,0),2.2,.03,[.5,.8,1.3],`mar`,10),t.limb(t.L(0,.7,0),t.L(0,2,0),.3,.22,n,`pietra`,6),t.limb(t.L(0,2,0),t.L(0,2.3,0),.3,1.1,n,`pietra`,8);for(let t=0;t<6;t++){let n=t/6*6.283,r=e.glowAt(337,-14,.14),i=Math.cos(n),a=Math.sin(n);r.quad(r.L(i*1.5-.15,.7,a*1.5),r.L(i*1.5+.15,.7,a*1.5),r.L(i*1+.08,2.4,a*1),r.L(i*1-.08,2.4,a*1),`w`,[.22,.3,.42],{emit:1})}}for(let t=0;t<5;t++){let n=e.at(Cu[0]+3+t*6,t%2?-10.2:8.6,.15),r=X(t%2?15790314:14172206,1.1);n.limb(n.L(0,0,0),n.L(0,2.5,0),.035,.035,[.7,.7,.72],`w`,4),n.limb(n.L(0,2.1,0),n.L(0,2.75,0),1.5,.03,r,`cloth`,8),n.limb(n.L(0,.74,0),n.L(0,.78,0),.55,.03,[1.1,1.05,1],`w`,8);for(let e of[-1,1])n.box(e*.95-.2,e*.95+.2,.42,.47,-.2,.2,`wood`,[1.2,1,.8]),n.box(e*1.15-.03,e*1.15+.03,0,.95,-.2,.2,`wood`,[1.1,.9,.7])}for(let[t,n,r]of[[Cu[1]-.12,-12.7,`g1`],[346.88,12.7,`g0`]]){let i=e.at(t,n,.15);i.quad(i.L(-3.6,.5,0),i.L(3.6,.5,0),i.L(3.6,4.1,0),i.L(-3.6,4.1,0),r,[1.2,1.15,1.2]),i.quad(i.L(.6,3.2,.05),i.L(4.6,3.2,.05),i.L(4.6,6.3,.05),i.L(.6,6.3,.05),`buga`,[1.15,1.05,1.1])}for(let[t,n,r]of[[236,`g1`,-1],[298,`g0`,1],[366,`g0`,-1],[408,`g1`,1]])hl(e,r,t,t+6,7.5,.35,3,n,[1.15,1.12,1.15]);yield;let o=e=>(e/5)**1.35*13;for(let t of[-1,1])for(let n=424;n<670;n+=8)for(let r=0;r<5;r++){let i=9+r*9;au(e,t,n,i,i+9,o(r),o(r+1),(r+(n>>4))%4?`prato`:`terra`,[1.1,1.08,1.05])}for(let n=0;n<95;n++){let n=434+t()*218,r=t()<.5?-1:1,i=11+t()*32;if(Math.abs(n-wu)<5||n>596&&i<19||r>0&&Math.abs(n-590)<12&&i<17||r<0&&Math.abs(n-562)<9&&i<26)continue;let a=e.at(n,r*i,o((i-9)/9)-.2),s=.95+t()*.35,c=t()<.36,l=c?6+t()*4:1.6,u=c?l*.2:1.7+t()*.6;c||a.limb(a.L(0,0,0),a.L(.2,l,0),.25,.15,[1,1,1],`tronco`,5);for(let e=0;e<(c?2:3);e++){let t=e*(c?1.57:1.05)+.3,n=Math.cos(t)*u,r=Math.sin(t)*u,i=c?0:l-u*.4,o=c?l:l+u*1.2;a.quad(a.L(-n,i,-r),a.L(n,i,r),a.L(n,o,r),a.L(-n,o,-r),c?`cipre`:`olivo`,[s,s,s])}}yield;for(let[t,n,i]of[[452,1,17],[478,-1,24],[556,1,25],[604,-1,20]])ml(e,n,t,t+10,i,7,o((i-9)/9)-1.2,2,2.9,3,()=>r([`c2`,`k2`,`c1`]),`pietra`,[1.1,1.02,.95],{roof:`coppi`,roofH:1.8,roofIn:3});{let t=o(1),n=e.at(562,-18,t-.4);n.limb(n.L(0,0,0),n.L(0,7.5,0),2.6,2.1,[1.15,1.12,1.15],`c0`,9),n.limb(n.L(0,7.5,0),n.L(0,9.8,0),2.5,.05,X(9067076,1.1),`wood`,9),n.quad(n.L(-.6,0,2.62),n.L(.6,0,2.62),n.L(.6,2.2,2.55),n.L(-.6,2.2,2.55),`w`,X(3108792)),n.quad(n.L(-.4,4.4,2.42),n.L(.4,4.4,2.42),n.L(.4,5.3,2.36),n.L(-.4,5.3,2.36),`w`,[1.4,1,.5],{emit:1});let r=new $c(e.atlas.t,()=>[.85,.84,1.05]);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=Math.cos(t),i=Math.sin(t),a=(e,t)=>[n*e-i*t,i*e+n*t,0];r.quad(a(.2,-.07),a(5,-.07),a(5,.07),a(.2,.07),`wood`,[.8,.7,.65],{flat:!0}),r.quad(a(1,.07),a(4.9,.07),a(4.9,1.2),a(1,1),`cloth`,[1,.97,1.05],{flat:!0})}let i=e.at(562,-18,t-.4).L(0,7.6,2.9),a=-e.path.head(562);e.mover(r,(e,t,n,r)=>{e.visible=562>r-12&&562<r+160,e.position.set(i[0],i[1],i[2]),e.rotation.set(0,a,t*.5)})}{let t=[1.12,1,.88];for(let n=-4;n<=4;n++)Du(e,wu,n*16,6.9,5.2,8,11,2.4,0,`pietra`,t);for(let n=-9;n<=9;n++)Du(e,wu,n*7,2.6,2,3.5,5,2,11,`pietra`,t);let n=e.at(wu,0,0);for(let e=-72;e<72;e+=16)n.box(e,e+16,10.7,11.1,-2.5,.15,`pietra`,[1.2,1.08,.95]),n.box(e,e+16,15.9,16.5,-2.2,.12,`pietra`,[1.2,1.08,.95]);for(let t of[-7.9,7.9])e.halo(522.8,t,1.4,2.6,[.9,.55,.22])}{let t=e.at(578,0,0);for(let e of[-7.2,7.2])t.limb(t.L(e,0,0),t.L(e,7.6,0),.16,.14,[.5,.52,.58]);t.box(-7.3,7.3,7.2,7.5,-.1,.1,`w`,[.5,.52,.58]),t.quad(t.L(-3.6,5.3,.15),t.L(3.6,5.3,.15),t.L(3.6,8.7,.15),t.L(-3.6,8.7,.15),`placa`)}kl(e,634,[.95,.88,.85]);{let t=e.at(634,0,0),n=(e,n,r,i,a)=>t.quad(t.L(e,r,.12),t.L(n,r,.12),t.L(n,i,.12),t.L(e,i,.12),a,[1.2,1.15,1.2]);for(let e=-17;e<17;e+=2)n(e,e+2,10,12,`azul`);n(-15.6,-7,3.2,7.6,`g2`),n(7,15.6,3.2,7.6,`g3`)}yield;for(let n=6;n<216;n+=6.2)t()<.33&&al(e.at(n,3.5,.02),X(r([15789540,14172206,8040632,15779936,3824266]),1.1));{let t=new $c(e.atlas.t,()=>[.95,.92,1]);t.box(-1.05,1.05,.3,3.1,-3.7,3.7,{f:`tramF`,b:`tramF`,l:`tram`,r:`tram`,t:`w`},[1.05,1.05,1.05]),t.box(-.8,.8,3.1,3.35,-3.1,3.1,`w`,[.9,.86,.8]),t.limb([0,3.3,0],[0,5,.9],.04,.04,[.2,.2,.25],`w`,4);let r=gu,i={s:-99};e.cars.push(i),e.mover(t,(t,a,o,s)=>{r-=o*6.5,(r<226||r<s-30)&&(r=Math.min(422,Math.max(282,s+130)));let c=r>226&&r>s-28&&s<_u;t.visible=c,i.s=c?r:-99;let l=n(r,-1.6,0);t.position.set(l[0],l[1],l[2]),t.rotation.y=-e.path.head(r)})}{let t=new $c(e.atlas.t,()=>[.6,.6,.8]),r=new $c(e.atlas.t);al(t,X(15789540),!0);for(let e of[-.62,.62])r.quad(r.L(e-.9,-.3,2.1),r.L(e+.9,-.3,2.1),r.L(e+.9,1.5,2.1),r.L(e-.9,1.5,2.1),`halo`,[.9,.85,.65],{emit:1});let i=110,a={s:i};e.cars.push(a);let o=(t,r,o,s)=>{r&&(i-=o*11,i<s-30&&(i=s+200));let c=i>214&&i<436,l=n(i,-1.7,0);t.visible=i<620&&!c,a.s=c?-99:i,t.position.set(l[0],l[1],l[2]),t.rotation.y=-e.path.head(i)};e.mover(t,(e,t,n,r)=>o(e,!0,n,r)),e.mover(r,(e,t,n,r)=>o(e,!1,n,r),!0)}}var ku={FR:Al,BR:Hl,LAT:cu,MED:{code:`MED`,len:hu,night:!0,head:e=>-.38*Math.sin(e/76+.3)+.14*Math.sin(e/30+.6),hill:e=>{let t=Hc((e-gu+14)/70),n=Hc((e-400)/120);return 3.2*t*t*(3-2*t)-1.8*n*n*(3-2*n)},fog:vu,near:30,far:190,tint:[.62,.6,.8],spots:xu,boards:Su,tiles:Eu,lamps:e=>{for(let t of Tu)e.lamps.push({p:e.path.P(t.s,t.lat*.92,t.h),c:bu,r:8.5})},lit:e=>(t,n)=>{let r=e.lampLight(t),i=.5+.5*n[1],a=Math.max(0,-n[0]*.75+n[1]*.4+n[2]*.4);return[.33+.1*i+a*.2+r[0]*.8,.34+.1*i+a*.17+r[1]*.8,.52+.16*i+a*.26+r[2]*.8]},build:Ou,sky:(e,t,n)=>{_l(e,[[-12,vu],[0,9072544],[5,14256788],[12,11040944],[24,5921966],[46,2898572],[90,1449564]],{az:-.7,c:[.2,.1,.02],w:1.4});for(let t=0;t<80;t++){let t=n()*6.28,r=Z(t,200,80+n()*150),i=.5+n()*.6,a=Math.cos(t)*i,o=Math.sin(t)*i;e.quad(r,[r[0]+a,r[1],r[2]+o],[r[0]+a,r[1]+i,r[2]+o],[r[0],r[1]+i,r[2]],`w`,[.8,.82,1],{emit:1})}let r=-.62,i=Z(r,200,58),a=[Math.cos(r),0,Math.sin(r)];((e,t,n,r)=>e.quad([i[0]-a[0]*t,i[1]-t,i[2]-a[2]*t],[i[0]+a[0]*t,i[1]-t,i[2]+a[2]*t],[i[0]+a[0]*t,i[1]+t,i[2]+a[2]*t],[i[0]-a[0]*t,i[1]+t,i[2]-a[2]*t],r,n,{emit:1}))(t,30,[.34,.3,.36],`halo`);for(let t=0;t<10;t++){let n=t/10*6.283,r=(t+1)/10*6.283,o=e=>[i[0]+a[0]*Math.cos(e)*6.5,i[1]+Math.sin(e)*6.5,i[2]+a[2]*Math.cos(e)*6.5];e.quad(i,o(n),o(r),i,`grit`,[1,.95,.8],{emit:1})}for(let t=0;t<12;t++){let t=n()*6.28,r=26+n()*46,i=26+n()*36,a=Z(t-i/220,220,r),o=Z(t+i/220,220,r);e.quad(a,o,[o[0],r+5+n()*5,o[2]],[a[0],r+5+n()*5,a[2]],`nuvola`,[.95,.62,.72],{emit:1})}let o=X(vu),s=(t,n,r,i,a,s=2)=>{let c=X(a),l=Z(t-r/n,n,0),u=0;for(let a=1;a<=10;a++){let d=a/10*2-1,f=i*Math.max(0,1-Math.abs(d)**+s)**.85,p=Z(t+d*r/n,n,0),m=d<0?1.12:.88,h=e.pos.length/3;e.quad([l[0],-16,l[2]],[p[0],-16,p[2]],[p[0],f,p[2]],[l[0],u,l[2]],`grit`,[c[0]*m,c[1]*m,c[2]*m],{emit:1});for(let t of[0,1])for(let n=0;n<3;n++)e.col[(h+t)*4+n]=o[n];l=p,u=f}};for(let e=0;e<9;e++)s(.2+e*.52+n()*.2,230,50+n()*40,14+n()*20,5920912);s(.34,215,92,52,4868224,.95),s(-1.35,215,46,13,6051476),s(-2.1,215,60,18,5657232);for(let t=0;t<46;t++){let r=t%3?.1+n()*1.5:-1.35+(n()-.5)*.3,i=1+n()*9,a=Z(r,196,i),o=.9,s=Math.cos(r)*o,c=Math.sin(r)*o;e.quad(a,[a[0]+s,i,a[2]+c],[a[0]+s,i+o,a[2]+c],[a[0],i+o,a[2]],`w`,[1.2,.85,.42],{emit:1})}}}},Q=(e,t,n,r=``,i=``,a={})=>({b:e,t,g:n,m:r,c:i,...a}),Au={BE:Q(`FR`,`grey`,`city`,`atomium`,`BRUXELLES`,{l:`fr`,f:`FRITERIE`,w:13208178,x:`rain`}),CH:Q(`FR`,`day`,`snowpeaks`,`horn`,`GENÈVE`,{l:`fr`,f:`FONDUE`,w:15917768,a:6987852,h:5208650}),LU:Q(`FR`,`dawn`,`forest`,`castle`,`LUXEMBOURG`,{l:`fr`,f:`BRASSERIE`,w:15259836,h:4153156}),DE:Q(`FR`,`blue`,`city`,`tv`,`BERLIN`,{f:`DÖNER`,w:12887180}),GB:Q(`FR`,`grey`,`city`,`clock`,`LONDON`,{f:`FISH & CHIPS`,w:11823180,x:`rain`}),IE:Q(`FR`,`grey`,`hills`,`castle`,`DUBLIN`,{l:`en`,f:`THE PUB`,w:12614232,h:5216842,x:`rain`}),NL:Q(`FR`,`dawn`,`city`,`mill`,`AMSTERDAM`,{w:11561552}),PL:Q(`FR`,`blue`,`city`,`palace`,`WARSZAWA`,{f:`PIEROGI`,w:15253644,x:`snow`}),SE:Q(`FR`,`blue`,`forest`,``,`STOCKHOLM`,{f:`KORV`,w:15250524,h:3362879,x:`snow`}),NO:Q(`FR`,`night`,`snowpeaks`,``,`OSLO`,{l:`no`,f:`PØLSER`,w:13135952,h:3099216,x:`snow`,au:!0}),FI:Q(`FR`,`night`,`forest`,``,`HELSINKI`,{x:`snow`,au:!0,h:3099204}),DK:Q(`FR`,`dawn`,`city`,`castle`,`KØBENHAVN`,{w:14721120}),AT:Q(`FR`,`day`,`snowpeaks`,`basilica`,`WIEN`,{w:15785136,h:5208650}),RU:Q(`FR`,`blue`,`city`,`palace`,`MOSKVA`,{x:`snow`,w:14729360}),ES:Q(`MED`,`gold`,`hills`,`spires`,`BARCELONA`,{f:`TAPAS`,w:16309416,h:11043418}),PT:Q(`MED`,`day`,`sea`,`bridge`,`LISBOA`,{f:`PASTELARIA`,h:7309926}),IT:Q(`MED`,`blue`,`sea`,`basilica`,`ROMA`,{f:`PIZZERIA`,w:16040072,h:5920912}),GR:Q(`MED`,`day`,`sea`,`temple`,`ATHINA`,{f:`ΣΟΥΒΛΑΚΙ`,w:16777215,h:9079408}),MC:Q(`MED`,`gold`,`sea`,`light`,`MONACO`,{l:`fr`}),TR:Q(`MED`,`gold`,`sea`,`minaret`,`ISTANBUL`,{l:`en`}),CA:Q(`FR`,`day`,`forest`,`tv`,`MONTRÉAL`,{l:`fr`,f:`POUTINE`,w:13138012,h:4153162,x:`snow`}),US:Q(`FR`,`gold`,`city`,`towers`,`NEW YORK`,{f:`PIZZA`,w:12087896,a:14196800}),AR:Q(`LAT`,`day`,`snowpeaks`,`obelisk`,`BUENOS AIRES`,{f:`PARRILLA`,h:6126214}),MX:Q(`LAT`,`gold`,`peaks`,`pyramid`,`CDMX`,{f:`TAQUERÍA`,a:15764144,h:10119760}),CL:Q(`LAT`,`dawn`,`snowpeaks`,``,`SANTIAGO`,{f:`COMPLETOS`,a:9089114,h:8022634}),CO:Q(`LAT`,`day`,`peaks`,`basilica`,`BOGOTÁ`,{f:`AREPAS`,a:8044624,h:4160074}),UY:Q(`BR`,`dawn`,`sea`,`light`,`MONTEVIDEO`,{f:`CHIVITO`,h:8034922}),PE:Q(`LAT`,`hot`,`snowpeaks`,`temple`,`LIMA`,{f:`CEVICHE`,a:15235680,h:10123864}),VE:Q(`LAT`,`gold`,`peaks`,`towers`,`CARACAS`,{f:`AREPAS`,a:15777856,h:4880970}),PY:Q(`LAT`,`gold`,`hills`,``,`ASUNCIÓN`,{f:`CHIPA`,a:15768256,h:8030794}),CR:Q(`LAT`,`day`,`forest`,`volcano`,`SAN JOSÉ`,{f:`SODA`,a:5943370,h:3107386}),DO:Q(`BR`,`day`,`sea`,`palms`,`SANTO DOMINGO`,{f:`COLMADO`,h:5212746}),CU:Q(`BR`,`gold`,`sea`,`basilica`,`LA HABANA`,{f:`PALADAR`,w:1578e4,h:8030816}),GT:Q(`LAT`,`dawn`,`peaks`,`volcano`,`ANTIGUA`,{f:`TAMALES`,a:12611792,h:4880976}),EC:Q(`LAT`,`day`,`peaks`,`volcano`,`QUITO`,{f:`ENCEBOLLADO`,a:8040528,h:5931088}),PR:Q(`BR`,`dawn`,`sea`,`castle`,`SAN JUAN`,{f:`MOFONGO`,h:4164186}),HN:Q(`LAT`,`hot`,`forest`,`pyramid`,`TEGUCIGALPA`,{f:`BALEADAS`,a:6991946,h:4160068}),PA:Q(`BR`,`blue`,`sea`,`towers`,`PANAMÁ`,{f:`RASPADOS`,h:4881002}),BO:Q(`LAT`,`day`,`snowpeaks`,``,`LA PAZ`,{f:`SALTEÑAS`,h:10123866}),HT:Q(`BR`,`gold`,`peaks`,`palms`,`PÒTOPRENS`,{l:`fr`,f:`GRIYO`,h:5929552}),RE:Q(`BR`,`day`,`peaks`,`volcano`,`SAINT-DENIS`,{l:`fr`,f:`SAMOUSSAS`,h:4160074}),GP:Q(`BR`,`gold`,`sea`,`volcano`,`POINTE-À-PITRE`,{l:`fr`,f:`BOKITS`,h:4161616}),MQ:Q(`BR`,`dawn`,`sea`,`volcano`,`FORT-DE-FRANCE`,{l:`fr`,f:`ACCRAS`,h:4161616}),GF:Q(`LAT`,`hot`,`forest`,`palms`,`CAYENNE`,{l:`fr`,f:`BOUILLON`,a:4890688,h:2775600}),NC:Q(`BR`,`day`,`sea`,`palms`,`NOUMÉA`,{l:`fr`,f:`BOUGNA`,h:9075280}),YT:Q(`BR`,`hot`,`sea`,`palms`,`MAMOUDZOU`,{l:`fr`,f:`MABAWA`,h:4882512}),PF:Q(`BR`,`day`,`peaks`,`palms`,`PAPEETE`,{l:`fr`,h:3111504}),MU:Q(`BR`,`day`,`peaks`,`palms`,`PORT LOUIS`,{l:`fr`}),MG:Q(`LAT`,`gold`,`hills`,`baobab`,`TANA`,{l:`fr`,f:`HOTELY GASY`,a:15222062,h:11558970}),SN:Q(`BR`,`hot`,`dunes`,`baobab`,`DAKAR`,{l:`fr`,f:`THIÉBOUDIENNE`,h:12619864}),MA:Q(`MED`,`gold`,`snowpeaks`,`minaret`,`MARRAKECH`,{l:`ar`,f:`TAJINE`,w:14715484,h:12089424}),BJ:Q(`BR`,`gold`,`forest`,`palms`,`COTONOU`,{l:`fr`,f:`AMIWO`,h:4880964}),CI:Q(`LAT`,`day`,`forest`,`basilica`,`ABIDJAN`,{l:`fr`,f:`MAQUIS`,a:4892746,h:3829824}),CD:Q(`LAT`,`hot`,`forest`,``,`KINSHASA`,{l:`fr`,f:`NGANDA`,a:4889152,h:3434554}),CM:Q(`LAT`,`dawn`,`forest`,`volcano`,`DOUALA`,{l:`fr`,f:`NDOLÉ`,a:4168260,h:3828284}),UG:Q(`LAT`,`gold`,`hills`,``,`KAMPALA`,{f:`ROLEX`,a:5943370,h:5933640}),GA:Q(`BR`,`dawn`,`forest`,`palms`,`LIBREVILLE`,{l:`fr`,f:`NYEMBWE`,h:3107388}),GN:Q(`LAT`,`hot`,`hills`,`palms`,`CONAKRY`,{l:`fr`,f:`RIZ GRAS`,a:5941316,h:5933648}),BF:Q(`LAT`,`hot`,`dunes`,`baobab`,`OUAGA`,{l:`fr`,f:`RIZ GRAS`,a:11053130,h:12091466}),ML:Q(`LAT`,`hot`,`dunes`,`baobab`,`BAMAKO`,{l:`fr`,f:`TIGADÈGUÈNA`,a:11053130,h:12618320}),TG:Q(`BR`,`gold`,`forest`,`palms`,`LOMÉ`,{l:`fr`}),DZ:Q(`MED`,`day`,`dunes`,`minaret`,`ALGER`,{l:`ar`,w:16777215}),TN:Q(`MED`,`hot`,`sea`,`minaret`,`TUNIS`,{l:`ar`,w:16777215}),EG:Q(`LAT`,`hot`,`dunes`,`pyramid`,`CAIRO`,{l:`ar`,a:8034890}),IL:Q(`MED`,`hot`,`sea`,`towers`,`TEL AVIV`,{l:`he`,f:`פלאפל`,w:16777215,h:12099696}),AE:Q(`FR`,`gold`,`dunes`,`burj`,`DUBAI`,{l:`ar`,f:`شاورما`,w:15785144,h:13673576}),KR:Q(`FR`,`night`,`peaks`,`tv`,`SEOUL`,{l:`ko`,f:`분식`,w:12106952,a:15902916,h:3820122}),CN:Q(`FR`,`night`,`city`,`towers`,`SHANGHAI`,{l:`zh`,f:`面馆`,w:11577512}),TH:Q(`BR`,`gold`,`forest`,`stupa`,`BANGKOK`,{l:`th`,f:`ผัดไทย`,h:4880976}),JP:Q(`FR`,`night`,`city`,`pagoda`,`TOKYO`,{l:`ja`,f:`ラーメン`,a:15902916})};function ju(e){let[t,n]=r[e]||[0,50],i=tl(e),a=(...e)=>e[i%e.length];return t<-30?n>32?Q(`FR`,a(`day`,`gold`),`city`,`towers`):Q(`LAT`,a(`day`,`gold`,`dawn`),n>8?`sea`:`peaks`,n>8?`palms`:``):n>46&&t<60?Q(`FR`,a(`blue`,`grey`,`dawn`),`forest`,`castle`,``,{x:n>54?`snow`:void 0}):n>32&&t<45?Q(`MED`,a(`gold`,`blue`,`day`),`hills`,`castle`):n>14&&t<62?Q(`LAT`,`hot`,`dunes`,t>30?`minaret`:`baobab`,``,{a:9083466}):t<60?Q(`LAT`,a(`hot`,`gold`,`day`),`forest`,`baobab`,``,{a:5941316,h:4880964}):n<-8?Q(`BR`,`day`,`sea`,`palms`):n>30?Q(`FR`,`night`,`peaks`,`pagoda`):Q(`BR`,a(`gold`,`hot`),`forest`,`stupa`)}var Mu={fr:[`ÉPICERIE`,`DISQUES`,`BOULANGERIE`,`BAR`,`SNACK`,`COIFFURE`,`SKATE`,`GROSSE BASSE`,`LE MONDE`,`TUNNEL`],en:[`NEWS`,`RECORDS`,`BAKERY`,`LATE BAR`,`BURGERS`,`BARBER`,`SKATE SHOP`,`BASS ONLY`,`THE WORLD`,`TUNNEL`],es:[`KIOSCO`,`DISCOS`,`PANADERÍA`,`BAR`,`COCINA`,`BARBERÍA`,`SKATE`,`PURO BAJO`,`EL MUNDO`,`TÚNEL`],pt:[`QUIOSQUE`,`DISCOS`,`PADARIA`,`BAR`,`COZINHA`,`BARBEARIA`,`SKATE`,`SÓ GRAVE`,`O MUNDO`,`TÚNEL`],de:[`KIOSK`,`PLATTEN`,`BÄCKEREI`,`BAR`,`IMBISS`,`FRISEUR`,`SKATE`,`NUR BASS`,`DIE WELT`,`TUNNEL`],it:[`TABACCHI`,`DISCHI`,`PANIFICIO`,`BAR`,`GELATO`,`BARBIERE`,`SKATE`,`SOLO BASSI`,`IL MONDO`,`TUNNEL`],nl:[`KIOSK`,`PLATEN`,`BAKKERIJ`,`BAR`,`FRITUUR`,`KAPPER`,`SKATE`,`VEEL BAS`,`DE WERELD`,`TUNNEL`],pl:[`KIOSK`,`PŁYTY`,`PIEKARNIA`,`BAR`,`PIEROGI`,`FRYZJER`,`SKATE`,`SAM BAS`,`ŚWIAT`,`TUNEL`],sv:[`KIOSK`,`SKIVOR`,`BAGERI`,`BAR`,`KORV`,`FRISÖR`,`SKATE`,`BARA BAS`,`VÄRLDEN`,`TUNNEL`],no:[`KIOSK`,`PLATER`,`BAKERI`,`BAR`,`PØLSER`,`FRISØR`,`SKATE`,`BARE BASS`,`VERDEN`,`TUNNEL`],el:[`ΚΙΟΣΚΙ`,`ΔΙΣΚΟΙ`,`ΦΟΥΡΝΟΣ`,`ΜΠΑΡ`,`ΤΑΒΕΡΝΑ`,`ΚΟΥΡΕΙΟ`,`SKATE`,`ΜΠΑΣΟ`,`Ο ΚΟΣΜΟΣ`,`ΣΗΡΑΓΓΑ`],ar:[`كشك`,`أسطوانات`,`مخبز`,`مقهى`,`مطعم`,`حلاق`,`SKATE`,`THE CLAN`,`العالم`,`نفق`],he:[`קיוסק`,`תקליטים`,`מאפייה`,`בר`,`פלאפל`,`ספר`,`SKATE`,`THE CLAN`,`העולם`,`מנהרה`],ko:[`편의점`,`레코드`,`빵집`,`노래방`,`분식`,`미용실`,`SKATE`,`THE CLAN`,`세계`,`터널`],th:[`ร้านค้า`,`แผ่นเสียง`,`เบเกอรี่`,`บาร์`,`อาหาร`,`ตัดผม`,`SKATE`,`THE CLAN`,`โลก`,`อุโมงค์`],zh:[`小卖部`,`唱片`,`面包店`,`酒吧`,`面馆`,`理发店`,`SKATE`,`THE CLAN`,`世界`,`隧道`],ja:[`売店`,`レコード`,`パン屋`,`居酒屋`,`食堂`,`床屋`,`SKATE`,`THE CLAN`,`世界`,`トンネル`]},Nu=e=>{try{return new Intl.Locale(`und-`+e).maximize().language||`en`}catch{return`en`}},Pu={BE:`BELGIQUE`,CH:`SUISSE`,MG:`MADAGASIKARA`,LU:`LUXEMBOURG`,CA:`CANADA`,US:`U.S.A.`,GB:`U.K.`,DO:`REP. DOMINICANA`,GF:`GUYANE`,NC:`N. CALÉDONIE`,PF:`POLYNÉSIE`,IE:`IRELAND`,AE:`الإمارات`,HT:`AYITI`,UG:`UGANDA`,SN:`SÉNÉGAL`,CD:`R.D. CONGO`};function Fu(e,t){if(Pu[e])return Pu[e];try{return(new Intl.DisplayNames([t],{type:`region`}).of(e)||e).toLocaleUpperCase(t)}catch{return e}}function Iu(e,t,n,r=1,i=!1){let[a,o,s]=X(n);for(let n of t.split(` `)){let t=e.t[n];if(!t)continue;let c=e.size,l=Math.floor(t[0]*c),u=Math.floor((1-t[3])*c),d=Math.ceil(t[2]*c)-l,f=Math.ceil((1-t[1])*c)-u,p=e.g.getImageData(l,u,d,f),m=p.data;for(let e=0;e<m.length;e+=4){if(i?!m[e+3]:m[e+3]<250)continue;let t=m[e],n=m[e+1],c=m[e+2];i&&(t=n=c=Math.min(255,(t*.4+n*.4+c*.2)*1.6+20)),m[e]=t+(Math.min(255,t*a)-t)*r,m[e+1]=n+(Math.min(255,n*o)-n)*r,m[e+2]=c+(Math.min(255,c*s)-c)*r}e.g.putImageData(p,l,u)}}function Lu(e,t,n){for(let r of t.split(` `)){let t=e.t[r];if(!t)continue;let i=e.size,a=Math.floor(t[0]*i),o=Math.floor((1-t[3])*i),s=Math.ceil(t[2]*i)-a,c=Math.ceil((1-t[1])*i)-o,l=e.g.getImageData(a,o,s,c),u=l.data;for(let e=0;e<u.length;e+=4)u[e+3]>249&&(u[e]+=(236-u[e])*n,u[e+1]+=(242-u[e+1])*n,u[e+2]+=(250-u[e+2])*n);e.g.putImageData(l,a,o)}}var Ru={FR:`stone h0 h1 h2 h3 h4 h5`,BR:`p0`,LAT:`v0 v1 v2 v3`,MED:`k0 k1 k2 k3 k4 c0 c1 c2 c3`},zu={FR:`leaf`,BR:``,LAT:`jaca`,MED:``},Bu={FR:`pave zinc zincOn leaf`,BR:``,LAT:`vereda pasto tierra`,MED:`losa prato terra`},Vu=[[`#a3161a`,`#fff4dc`],[`#17171a`,`#ffd23c`],[`#5a3412`,`#ffd98c`],[`#1a2350`,`#ffce5a`],[`#c94b12`,`#fff`],[`#1d5f86`,`#eaf6ff`],[`#e9e4d6`,`#111`],[`#1f6a3e`,`#fff2d8`]];function Hu(e,t,n){let r=Mu[n.l||Nu(t)]||Mu.en,i=n.b===`FR`?[`s0`,`s2`,`s1`,`s3`,`s4`,`s5`,`s7`]:n.b===`BR`?[`s0`,`s2`,`s3`,`s1`,`s4`,`s5`]:[`s0`,`s1`,`s2`,`s3`,`s4`,`s5`,`s6`],a=tl(t),o=n.b===`FR`?`#8c8983`:n.b===`LAT`?`#e8ddc8`:n.b===`MED`?`#c2b299`:`#d9cfb8`;n.w&&Iu(e,Ru[n.b],n.w),n.a&&zu[n.b]&&Iu(e,zu[n.b],n.a,1,!0),n.x===`snow`&&Lu(e,Bu[n.b],.82),i.forEach((t,i)=>{let[o,s]=Vu[(i+a)%8];nl(e,t,i===4&&n.f?n.f:r[i],o,s)}),rl(e,`g1`,r[7],o,`#ffcf33`,`#8a1f4a`),rl(e,`g3`,n.c||`71 CLAN`,o,`#f2743a`,`#1f3a6a`),n.b===`FR`&&rl(e,`g2`,`71 CLAN`,o,`#e0a21c`,`#5a1c12`),n.b===`BR`&&(e.add(`onda`,64,64,t=>{t.fillStyle=`#d8cfbd`,t.fillRect(0,0,64,64),e.dirt(64,64,.18),t.fillStyle=`rgba(70,55,45,.35)`;for(let e=0;e<64;e+=16){t.fillRect(0,e,64,1);for(let n=e/16%2?16:0;n<64;n+=32)t.fillRect(n,e,1,16)}}),e.add(`porta`,64,64,t=>{let[n,r]=Vu[(a+3)%8];t.fillStyle=`#b2b6ba`,t.fillRect(0,0,64,64),e.dirt(64,64,.12),t.fillStyle=`rgba(0,0,0,.26)`;for(let e=0;e<64;e+=3)t.fillRect(0,e,64,1);t.save(),t.translate(32,36),t.rotate(-.08),t.font=`italic 900 25px Impact`,t.textAlign=`center`,t.lineWidth=5,t.strokeStyle=n,t.strokeText(`ROOM`,0,8),t.fillStyle=r,t.fillText(`ROOM`,0,8),t.restore()})),e.add(n.b===`FR`?`bleu`:`placa`,128,64,e=>{e.globalAlpha=.8,e.fillStyle=`#1a5a7a`,e.fillRect(0,0,128,64),e.globalAlpha=1,e.globalCompositeOperation=`source-atop`,e.strokeStyle=`#e8f2f8`,e.lineWidth=2,e.strokeRect(3,3,122,58),e.fillStyle=`#fff`,e.font=`900 17px Arial`,e.fillText(r[8],12,27,86),e.font=`700 13px Arial`,e.fillText(r[9]+`  200 m`,12,49,86),e.fillRect(110,18,4,30),e.beginPath(),e.moveTo(104,24),e.lineTo(112,10),e.lineTo(120,24),e.fill()})}function Uu(e,t,n){e.add(`nu`,128,32,t=>{for(let n=0;n<300;n++){let n=e.r()*122,r=16+(e.r()-.5)*22*Math.sin(n/128*Math.PI);t.fillStyle=`#fff`,t.fillRect(n,r,6+e.r()*12,1.6)}});let r=Wl(t);r&&e.add(`flag`,96,64,e=>ql(e,t,0,0,96,64)),e.add(`nom`,256,64,e=>{let i=Fu(t,n),a=r?98:10;e.fillStyle=`#121014`,e.fillRect(0,0,256,64),e.strokeStyle=`#f2ecdf`,e.lineWidth=3,e.strokeRect(2.5,2.5,251,59),r&&ql(e,t,12,12,76,40),e.fillStyle=`#f2ecdf`,e.textBaseline=`middle`,e.textAlign=`center`;let o=42,s=()=>e.font=`900 ${o}px "Arial Narrow", Impact, "Arial Black", sans-serif`;s();let c=e.measureText(i).width;c>238-a&&(o*=(238-a)/c,s()),e.fillText(i,(a+246)/2,34)})}function Wu(e,t){let n=!!e.c.night,r=n?[.4,.4,.46]:[.75,.74,.72];{let t=e.at(33,0,0);for(let e of[-6.7,6.7])t.limb(t.L(e,0,0),t.L(e,7.3,0),.15,.12,r,`grit`,6);t.box(-6.9,6.9,7.2,7.45,-.1,.1,`w`,r),t.quad(t.L(-4.6,5.1,.3),t.L(4.6,5.1,.3),t.L(4.6,7.4,.3),t.L(-4.6,7.4,.3),`nom`,[1.1,1.1,1.1],{emit:n?1:.5}),t.quad(t.L(4.7,5,.14),t.L(-4.7,5,.14),t.L(-4.7,7.5,.14),t.L(4.7,7.5,.14),`w`,[.1,.1,.11])}if(e.atlas.t.flag)for(let t=58,i=0;t<440;t+=46,i++){let a=i%2?1:-1,o=e.at(t+1,a*6.9,.1),s=1.9,c=n?[.95,.95,1]:[1.05,1.05,1.05];o.limb(o.L(0,0,0),o.L(0,6.3,0),.06,.045,r,`w`,4);let l=a>0?-1.9:0;o.grid(o.L(l,4.9,.04),o.L(l+s,4.9,.04),o.L(l+s,6.17,.04),o.L(l,6.17,.04),1,1,`flag`,c,{emit:.55})}if(t?.x){let n=t.x===`snow`,r=new $c(e.atlas.t),i=e.r,a=n?[1,1,1.05]:[.72,.78,.9];for(let e=0;e<(n?260:150);e++){let e=(i()-.5)*30,t=i()*9,o=-i()*42,s=n?.035+i()*.03:.008,c=n?s:.28;for(let n of[t,t+9])r.quad([e-s,n-c,o],[e+s,n-c,o],[e+s,n+c,o],[e-s,n+c,o],`w`,a,{emit:1})}e.mover(r,(t,r,i,a)=>{let o=e.path.P(a),s=e.path.head(a);t.position.set(o[0]+(n?Math.sin(r*.7)*.5:0),o[1]-r*(n?1.3:15)%9,o[2]),t.rotation.y=-s})}}var Gu=new Map;function Ku(e){let t=Gu.get(e);if(t)return t;let n;if(e===`FR`||e===`BR`){let t=ku[e];n={...t,base:e,tiles:n=>{t.tiles(n),Uu(n,e,e===`FR`?`fr`:`pt`)},build:function*(e){yield*t.build(e),Wu(e,null)}}}else{let t=Au[e]||ju(e),r=ku[t.b],i=lu[t.t],a=t.t===`night`||t.t===`blue`,o=Hc(tl(e)%97/97);n={...r,code:e,base:t.b,seed:tl(e),day:!a,night:a,fog:i.fog,near:i.near,far:i.far,tint:i.tint,lamps:a?r.lamps:void 0,lit:e=>fu(t.t,e),head:e=>r.head(e)*(.82+o*.3)+.05*Math.sin(e/41+o*6),tiles:n=>{r.tiles(n),Hu(n,e,t),Uu(n,e,t.l||Nu(e))},build:function*(e){yield*r.build(e),Wu(e,t)},sky:pu(t.t,t.g,t.m||``,t.h||6976646,!!t.au,{FR:-.42,LAT:.3,MED:-.5,BR:-.45}[t.b])}}return Gu.set(e,n),n}function qu(e){if(e===`FR`)return 16747061;if(e===`BR`)return 3523722;let t=Kl(e);return t.length?t[tl(e)%t.length]:14209279}var Ju=e=>e&&e!==`ZZ`&&e in r?e:null;function Yu(e){let t=new Map;for(let n of e){let e=Ju(n.c);e&&t.set(e,(t.get(e)||0)+1)}return[...t].sort((e,t)=>t[1]-e[1]||e[0].localeCompare(t[0]))}var Xu=class{base;g=new mn;hits=[];items=[];dead=!1;constructor(e,t,n){this.base=n;let r=t.filter(t=>(t.image||t.video)&&(!t.pays||t.pays===`*`||t.pays===e.c.code||t.pays===e.c.base));r.length&&e.c.boards.forEach((t,n)=>{let i=r[n%r.length],a=!!e.c.night,o=a?[.3,.3,.34]:[.62,.56,.52],s=a?[.34,.3,.28]:[.75,.68,.6],c=e.path.at(new $c(e.atlas.t),t.s,t.lat,0,t.rot);for(let e of[-t.w*.3,t.w*.3])c.limb(c.L(e,0,-.15),c.L(e,t.y,-.15),.13,.13,o,`grit`,6);if(c.box(-t.w/2-.15,t.w/2+.15,t.y-.15,t.y+t.h+.15,-.32,-.12,`w`,s),a)for(let e of[-t.w*.3,0,t.w*.3])c.limb(c.L(e,t.y-.1,0),c.L(e,t.y-.4,.7),.03,.03,o,`w`,3),c.box(e-.2,e+.2,t.y-.45,t.y-.35,.6,.8,`w`,[1.5,1.4,1.1],{emit:1});this.g.add(new Xr(c.geo(),e.mat));let u=document.createElement(`canvas`);u.width=256,u.height=144;let d=u.getContext(`2d`);d.fillStyle=`#1a1614`,d.fillRect(0,0,256,144);let f=new si(u);f.magFilter=f.minFilter=l,f.generateMipmaps=!1,f.colorSpace=``;let p=Kc(f),m=e.path.at(new $c({w:[0,0,1,1]}),t.s,t.lat,0,t.rot);for(let e=0;e<3;e++)for(let n=0;n<6;n++){m.t.c=[n/6,e/3,(n+1)/6,(e+1)/3];let r=e=>-t.w/2+t.w*e/6,i=e=>t.y+t.h*e/3;m.quad(m.L(r(n),i(e),0),m.L(r(n+1),i(e),0),m.L(r(n+1),i(e+1),0),m.L(r(n),i(e+1),0),`c`,a?[1,1,1]:[1.08,1,.95],{emit:a?.85:.6})}let h=new Xr(m.geo(),p);this.g.add(h),this.hits.push({cfg:i,mesh:h,s:t.s}),this.items.push({s:t.s,cfg:i,cv:u,tex:f,mat:p,asked:!1,last:0})})}url(e){return/^(https?:|data:|blob:)/.test(e)?e:this.base+e}step(e,t){for(let n of this.items){let r=n.s-t,i=r<90&&r>-6;if(i&&!n.asked){n.asked=!0;let e=(e,t,r)=>{if(this.dead)return;let i=n.cv.getContext(`2d`),a=Math.max(256/t,144/r);i.drawImage(e,128-t*a/2,72-r*a/2,t*a,r*a),n.tex.needsUpdate=!0};if(n.cfg.video){let e=document.createElement(`video`);e.muted=e.loop=e.playsInline=!0,e.crossOrigin=`anonymous`,e.src=this.url(n.cfg.video),n.vid=e}else{let t=new Image;t.crossOrigin=`anonymous`,t.onload=()=>e(t,t.naturalWidth,t.naturalHeight),t.src=this.url(n.cfg.image)}}if(n.vid){if(i){if(n.vid.paused&&n.vid.play().catch(()=>{}),e-n.last>95&&n.vid.readyState>=2){n.last=e;let t=n.cv.getContext(`2d`),r=n.vid.videoWidth,i=n.vid.videoHeight,a=Math.max(256/r,144/i);t.drawImage(n.vid,128-r*a/2,72-i*a/2,r*a,i*a),n.tex.needsUpdate=!0}}else n.vid.paused||n.vid.pause()}}}pause(){this.items.forEach(e=>e.vid?.pause())}dispose(){this.dead=!0,this.items.forEach(e=>{e.vid&&(e.vid.pause(),e.vid.removeAttribute(`src`),e.vid.load()),e.tex.dispose(),e.mat.dispose()}),this.g.traverse(e=>{e instanceof Xr&&e.geometry.dispose()})}},Zu=[15225886,1447450,14210248,3108784,11607332].map(e=>X(e)),Qu=64,$u=class{w;fallback;g=new mn;list=[];atlas=new qc(512,9);tex;mat;add;slots=[];dirty=0;dead=!1;constructor(e,t){this.w=e,this.fallback=t,il(this.atlas),this.atlas.x=0,this.atlas.y+=this.atlas.row,this.atlas.row=0;for(let e=0;e<40;e++)this.atlas.add(`face`+e,Qu,Qu,e=>{e.fillStyle=`#3a3632`,e.fillRect(0,0,Qu,Qu)}),this.slots.push(e);this.tex=this.atlas.tex(),this.mat=Kc(this.tex),this.add=Kc(this.tex,{add:!0})}put(e,t,n){for(let n of this.list.filter(n=>n.spot===t||n.m.u===e.u))this.out(n);let r=this.w.c.spots[t],i=tl(e.u),a=this.slots.shift()??0,o=this.w.path,s=this.w.tintAt(r.s,r.lat),c=!!n,l=c?1.25:.9,u=[Math.max(.42,s[0]*l)+(c?.25:0),Math.max(.4,s[1]*l)+(c?.3:0),Math.max(.48,s[2]*l)+(c?.22:0)],d=(e,t)=>{let n=.78+.26*t[1]+.12*t[0];return[u[0]*n,u[1]*n,u[2]*n]},f=new mn,p=o.at(new $c(this.atlas.t,d),r.s,r.lat,r.h,r.rot),m=p.O,h=ll(p,i,c);p.O=m,p.quad(p.L(-.75,.012,1),p.L(.75,.012,1),p.L(.75,.012,-.6),p.L(-.75,.012,-.6),`shadow`,[0,0,0],{flat:!0});let g=i%2?.85:-.85;if(p.limb(p.L(g,0,.1),p.L(g,1.75,.1),.025,.02,[.25,.25,.27],`w`,4),p.limb(p.L(g,1.75,.1),p.L(g*.55,1.95,.2),.02,.02,[.25,.25,.27],`w`,4),p.limb(p.L(g*.55,1.98,.2),p.L(g*.5,1.82,.23),.05,.15,c?[1.6,1.35,.9]:[.3,.3,.32],`w`,6,{emit:+!!c}),f.add(new Xr(p.geo(),this.mat)),c){let e=o.at(new $c(this.atlas.t),r.s,r.lat,r.h,r.rot),t=g*.5;e.quad(e.L(t-1.1,0,.25),e.L(t+1.1,0,.25),e.L(t+.12,1.84,.25),e.L(t-.12,1.84,.25),`cone`,[1,.8,.45],{emit:1}),e.quad(e.L(-1.6,.02,1.7),e.L(1.6,.02,1.7),e.L(1.6,.02,-1.3),e.L(-1.6,.02,-1.3),`halo`,[.9,.7,.36],{emit:1}),e.quad(e.L(t-.6,1.25,.3),e.L(t+.6,1.25,.3),e.L(t+.6,2.45,.3),e.L(t-.6,2.45,.3),`halo`,[.9,.75,.45],{emit:1});let n=new Xr(e.geo(),this.add);n.renderOrder=2,f.add(n)}let _=new $c(this.atlas.t,(e,t)=>d(e,[0,t[1],0]));_.X=p.X,_.Z=p.Z,ul(_,`face`+a,ol[0],Zu[(i>>4)%Zu.length]);let v=new Xr(_.geo(),this.mat),y=p.L(...h.head);v.position.set(...y),f.add(v),this.g.add(f);let b={m:e,spot:t,live:n,g:f,head:v,headY:y[1],top:[y[0],y[1]+.52,y[2]],body:p.L(0,.9,.2),s:r.s,lat:r.lat,ph:Uc(i)()*6.28,asked:!1};return b.slot=a,this.list.push(b),b}out(e){this.g.remove(e.g),e.g.traverse(e=>{e instanceof Xr&&e.geometry.dispose()}),this.slots.push(e.slot),this.list=this.list.filter(t=>t!==e)}face(e){e.asked=!0;let t=e.slot,n=this.atlas.t[`face`+t],r=this.atlas.size,i=Math.floor(n[0]*r),a=Math.floor((1-n[3])*r),o=(t,n)=>{if(this.dead||!this.list.includes(e))return;let r=this.atlas.g;r.save(),r.beginPath(),r.rect(i,a,Qu,Qu),r.clip(),r.fillStyle=n||`#222`,r.fillRect(i,a,Qu,Qu);let o=t.naturalWidth||1,s=t.naturalHeight||1;if(n){let e=Math.min(56/o,60/s);r.drawImage(t,i+32-o*e/2,a+33-s*e/2,o*e,s*e)}else{let e=Math.min(o,s);r.imageSmoothingQuality=`high`,r.drawImage(t,(o-e)/2,(s-e)/2,e,e,i,a,Qu,Qu)}r.restore(),this.dirty=performance.now()},s=(e,t,n)=>{let r=new Image;r.crossOrigin=`anonymous`,r.decoding=`async`,r.onload=()=>o(r,t),r.onerror=()=>n?.(),r.src=e},c=this.fallback(e.m.u);e.m.a===c.img?s(c.img,c.bg):s(e.m.a,null,()=>s(c.img,c.bg))}step(e,t,n){for(let r of this.list){let i=r.s-t;if(r.g.visible=i>-14&&i<Math.min(n,95),i<110&&i>-20&&!r.asked&&this.face(r),r.g.visible){let t=Math.max(0,Math.sin(e*(r.live?9.4:8.2)+r.ph));r.head.position.y=r.headY-t*.03}}this.dirty&&performance.now()-this.dirty>120&&(this.dirty=0,this.tex.needsUpdate=!0)}dispose(){this.dead=!0,[...this.list].forEach(e=>this.out(e)),this.mat.dispose(),this.add.dispose(),this.tex.dispose(),this.atlas.cv.width=0}},ed=new G(0,0,1),td=new ht,nd=new G,rd=e=>{let t=Hc(e);return t*t*(3-2*t)},id=X(6123414),ad=X(14275007),od=X(14130292),sd=[.93,.92,.88],cd=X(15225886),ld=class{g=new mn;bodyG=new mn;mat;tex;parts={};board=new mn;head=new mn;pushT=-1;popT=-1;flip=!1;next=3;nextPop=16;crouch=0;look=0;lean=0;constructor(){let e=new qc(512,3);il(e),e.add(`dos`,64,64,t=>{t.fillStyle=`#f4f4f4`,t.fillRect(0,0,64,64),e.dirt(64,64,.14),t.fillStyle=`#b3141a`,t.textAlign=`center`,t.font=`700 25px UnifrakturCook, 'Pirata One', Impact`,t.fillText(`The`,32,27),t.fillText(`Room`,32,48),t.fillStyle=`rgba(0,0,0,.16)`,t.fillRect(0,58,64,6)}),e.add(`face`,32,32,t=>{t.fillStyle=`#d79c74`,t.fillRect(0,0,32,32),t.fillStyle=`#2a1d18`,t.fillRect(0,0,32,8),t.fillRect(5,13,8,2),t.fillRect(19,13,8,2),t.fillStyle=`#f4efe6`,t.fillRect(6,15,6,3),t.fillRect(20,15,6,3),t.fillStyle=`#111`,t.fillRect(9,15,2,3),t.fillRect(22,15,2,3),t.fillStyle=`#b47752`,t.fillRect(14,16,4,6),t.fillStyle=`#7a4a38`,t.fillRect(11,25,10,1),e.dirt(32,32,.1)}),e.add(`ras`,32,32,t=>{t.fillStyle=`#3a2b25`,t.fillRect(0,0,32,32),e.dirt(32,32,.3)}),e.add(`grip`,32,32,t=>{t.fillStyle=`#17171a`,t.fillRect(0,0,32,32),e.dirt(32,32,.3)}),e.add(`deck`,32,64,e=>{e.fillStyle=`#c81f22`,e.fillRect(0,0,32,64),e.fillStyle=`#f2ecdf`,e.font=`900 20px Impact`,e.textAlign=`center`,e.fillText(`71`,16,40)}),this.tex=e.tex(),this.mat=Kc(this.tex);let t=e.t,n=(e,n,r=this.bodyG)=>{let i=new $c(t,(e,t)=>{let n=.82+.22*t[1];return[n,n,n]});n(i);let a=new Xr(i.geo(),this.mat);a.frustumCulled=!1,r.add(a),this.parts[e]=a};for(let e of[`L`,`R`])n(`th`+e,e=>e.limb([0,0,0],[0,0,.45],.125,.115,id,`cloth`,6)),n(`sh`+e,e=>e.limb([0,0,-.02],[0,0,.42],.112,.145,id,`cloth`,6)),n(`ft`+e,e=>{e.box(-.065,.065,0,.06,-.12,.2,`w`,[.35,.33,.3]),e.box(-.06,.06,.05,.13,-.11,.15,`w`,sd,{taper:.015})}),n(`ua`+e,e=>e.limb([0,0,0],[0,0,.3],.085,.08,ad,`cloth`)),n(`fa`+e,e=>{e.limb([0,0,-.02],[0,0,.26],.08,.06,ad,`cloth`),e.box(-.04,.04,-.045,.045,.25,.36,`w`,od)});n(`torso`,e=>{let t=[[-.2,0,.13],[.2,0,.13],[.2,0,-.12],[-.2,0,-.12]],n=[[-.25,.56,.11],[.25,.56,.11],[.25,.56,-.11],[-.25,.56,-.11]],r=[`cloth`,`cloth`,`dos`,`cloth`];for(let i=0;i<4;i++)e.quad(t[i],t[(i+1)%4],n[(i+1)%4],n[i],r[i],ad);e.quad(n[0],n[1],n[2],n[3],`cloth`,ad),e.limb([0,.52,-.1],[0,.6,-.12],.16,.12,[ad[0]*.8,ad[1]*.8,ad[2]*.8],`cloth`,6),e.limb([0,.5,0],[0,.68,.02],.06,.055,od),e.box(-.21,.21,-.06,.06,-.13,.14,`cloth`,ad)}),n(`head`,e=>{e.box(-.105,.105,0,.25,-.12,.12,{f:`face`,b:`ras`,l:`ras`,r:`ras`,t:`ras`},[1,1,1],{taper:.018});for(let t of[-1,1])e.box(t*.14-.035,t*.14+.035,.06,.19,-.05,.06,`w`,cd),e.box(t*.125-.015,t*.125+.015,.17,.29,-.02,.02,`w`,[.1,.1,.1]);e.box(-.14,.14,.27,.3,-.02,.025,`w`,[.1,.1,.1]),e.box(.12,.13,.02,.06,.02,.04,`w`,[1.2,1.15,.8])},this.head),n(`deck`,e=>{let t=[[-.42,.07],[-.3,.02],[.3,.02],[.42,.07]];for(let n=0;n<3;n++){let[r,i]=t[n],[a,o]=t[n+1];e.quad([-.1,o,a],[.1,o,a],[.1,i,r],[-.1,i,r],`grip`),e.quad([.1,o-.015,a],[-.1,o-.015,a],[-.1,i-.015,r],[.1,i-.015,r],`deck`,[1.1,1.1,1.1]);for(let t of[-.1,.1])e.quad([t,i-.015,r],[t,o-.015,a],[t,o,a],[t,i,r],`wood`,[1.4,1.3,1])}for(let t of[-.23,.23]){e.box(-.08,.08,-.035,.005,t-.02,t+.02,`w`,[.6,.6,.62]);for(let n of[-.085,.085])e.limb([n-.02,-.045,t],[n+.02,-.045,t],.032,.032,[1,.97,.86],`w`,6)}},this.board);let r=new $c(t);r.quad([-.36,.02,.52],[.36,.02,.52],[.36,.02,-.52],[-.36,.02,-.52],`shadow`,[0,0,0],{flat:!0});let i=new Xr(r.geo(),this.mat);this.parts.shadow=i,this.g.add(i),this.bodyG.add(this.head),this.g.add(this.bodyG,this.board)}seg(e,t,n){let r=this.parts[e];r.position.set(...t),nd.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]).normalize(),r.quaternion.copy(td.setFromUnitVectors(ed,nd))}bone(e,t,n,r,i,a,o){let s=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],c=Math.max(.05,Math.min(Math.hypot(...s),i+a-.005)),l=Math.hypot(...s)||1,u=[s[0]/l,s[1]/l,s[2]/l],d=(c*c+i*i-a*a)/(2*c),f=Math.sqrt(Math.max(0,i*i-d*d)),p=o[0]*u[0]+o[1]*u[1]+o[2]*u[2],m=[o[0]-u[0]*p,o[1]-u[1]*p,o[2]-u[2]*p],h=Math.hypot(...m)||1;m=[m[0]/h*f,m[1]/h*f,m[2]/h*f];let g=[n[0]+u[0]*d+m[0],n[1]+u[1]*d+m[1],n[2]+u[2]*d+m[2]];this.seg(e,n,g),this.seg(t,g,r)}jump(){this.popT>=0||(this.popT=.1,this.pushT=-1,this.flip=Math.random()<.4,this.nextPop=14)}step(e,t,n){this.mat.uniforms.uTint.value.setRGB(...n.tint),n.v>.6&&n.low<.3&&!(n.tuck>.1)&&(this.next-=t*(1+3*(n.boost||0)),n.side||(this.nextPop-=t)),this.next<0&&this.popT<0&&(this.pushT=0,this.next=5+Math.random()*6),this.nextPop<0&&this.pushT<0&&(this.popT=0,this.flip=Math.random()<.5,this.nextPop=18+Math.random()*16),this.pushT>=0&&(this.pushT+=t/1.15,this.pushT>=2&&(this.pushT=-1)),this.popT>=0&&(this.popT+=t/1.25,this.popT>=1&&(this.popT=-1)),this.look+=(n.look-this.look)*Math.min(1,t*5),this.lean+=(Hc(n.curve*14+(n.side||0)*.1,-.38,.38)-this.lean)*Math.min(1,t*7);let r=0,i=0,a=0,o=0,s=0;if(this.popT>=0){let e=this.popT;o=e<.28?rd(e/.28):e>.74?rd(1-(e-.74)/.26):0;let t=Hc((e-.26)/.5);t>0&&t<1&&(r=Math.sin(t*Math.PI)*.62,i=Math.sin(t*Math.PI),a=Math.sin(t*Math.PI*2)*.5*(t<.5?1:.35),s=this.flip?rd((t-.12)/.62)*Math.PI*2:0)}let c=this.pushT>=0?this.pushT%1:-1,l=c>=0?rd(c/.16)*(1-rd((c-.82)/.18)):0;this.crouch+=(Math.max(n.low*.75,(n.tuck||0)*1.05,Math.abs(this.lean)*1.4,o,i*.75)-this.crouch)*Math.min(1,t*12);let u=this.crouch,d=(n.tuck||0)*(1-i),f=Math.sin(e*2.1)*.012+Math.sin(e*13)*.003*n.v,p=.127;this.board.position.set(0,.092+r,0),this.board.rotation.set(a,0,s,`YXZ`),this.g.rotation.z=-this.lean*.5;let m=[0,p+r+i*.06+Math.sin(a)*.22,-.25],h=[.02-u*.13+l*.02,.957-u*.3-d*.2+r+f-l*.05,.02-l*.16],g=[0,p+r+i*.06-Math.sin(a)*.22,.25];if(l>0){let e=Hc((c-.12)/.72),t=Vc(-.32,.62,rd(e)),n=e>.75?(e-.75)*.9:0;g=[Vc(0,.2,l),Vc(g[1],n,l),Vc(.25,t,l)]}let _=Vc(1.02,.25,l)+u*.1,v=Math.cos(_),y=Math.sin(_),b=[y*.9+.1,.1,-v*.9-.12],x=[h[0]-v*.1,h[1],h[2]-y*.1],S=[h[0]+v*.1,h[1],h[2]+y*.1],C=e=>[e[0],e[1]+.1,e[2]];this.bone(`thL`,`shL`,x,C(m),.45,.42,b),this.bone(`thR`,`shR`,S,C(g),.45,.42,b);let w=(e,t,n,r=0)=>{let i=this.parts[e];i.position.set(...t),i.rotation.set(r,n,0)};w(`ftL`,m,2.35,0),w(`ftR`,g,Vc(1.75,Math.PI,l),l*Hc((c-.5)*2)*.5);let T=_-.18-Math.sin(e*1.05)*.05,E=.16+u*.5+l*.16+d*.5,D=this.parts.torso;D.position.set(...h),D.rotation.set(E,Math.PI-T,0,`YXZ`),D.updateMatrix();let O=(e,t,n)=>(nd.set(e,t,n).applyMatrix4(D.matrix),[nd.x,nd.y,nd.z]),k=O(.26,.47,0),A=O(-.26,.47,0),j=O(0,.47,0),M=Math.sin(e*1.7)*.03,N=(e,t)=>{let n=Math.hypot(e[0]-j[0],e[2]-j[2])||1,r=.17+u*.22*(1-d)+i*.24-d*.1,a=l*Math.sin(c*6.28)*.24*t;return[e[0]+(e[0]-j[0])/n*r+y*(.1+a-d*.42),e[1]-.46+u*.2+d*.16+i*.36+M*t,e[2]+(e[2]-j[2])/n*r-v*(.1+a-d*.42)]};this.bone(`uaL`,`faL`,k,N(k,1),.3,.3,[0,-.6,1]),this.bone(`uaR`,`faR`,A,N(A,-1),.3,.3,[-.4,-.6,.8]);let P=O(0,.66,.03);this.head.position.set(...P),this.head.rotation.set(.06+u*.12-d*.42+Math.sin(e*4.4)*.035,Math.PI-.22-this.look,0,`YXZ`),this.parts.shadow.scale.setScalar(1-i*.35)}dispose(){this.g.traverse(e=>{e instanceof Xr&&e.geometry.dispose()}),this.mat.dispose(),this.tex.dispose()}},ud=class{g=new mn;mat;geo;tex;m2;objs=[];constructor(){this.geo=new fi(5.2,5.2,170,20,44,!0),this.geo.rotateX(Math.PI/2),this.geo.translate(0,0,-70),this.mat=new Si({side:1,uniforms:{...Wc,uS:{value:0},uK:{value:0},uA:{value:new xn},uB:{value:new xn},uOut:{value:0}},vertexShader:`uniform float uS, uK, uTime; varying vec3 vP; varying float vA;
void main(){ vec3 p = position; vP = p; vA = atan(p.y, p.x); float d = max(0., -p.z); if (p.y < 0.) p.y = max(p.y, -1.7); vP.y = p.y;
  p.x += sin(d*.02 + uTime*.23)*d*.14*uK; p.y += sin(d*.017 + uTime*.31)*d*.07*uK; p.y += 1.7; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uS, uK, uOut; uniform vec3 uA, uB; varying vec3 vP; varying float vA; ${Gc}
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)))*43758.5); }
void main(){ float z = uS - vP.z, d = clamp(-vP.z/110., 0., 1.), a = vA/6.28318; bool fl = vP.y < -1.65;
  // le vrai tunnel : dalles de béton, deux rangées de lampes, la ligne blanche au sol
  vec2 tile = vec2(floor(a*24.), floor(z/2.)); vec3 real = vec3(.30,.27,.24)*(.7 + .35*h(tile))*(fract(z/2.) < .05 || fract(a*24.) < .05 ? .6 : 1.);
  float seg = fract(z/7.); float row = min(abs(a - .15), abs(a - .35)); float lum = exp(-pow((seg - .5)*3.2, 2.))*exp(-row*9.); real += vec3(1.,.55,.18)*lum*.8; if (row < .012 && abs(seg - .5) < .28) real = vec3(1.,.82,.5);
  if (fl) { real = vec3(.16,.15,.16)*(.8 + .4*h(floor(vec2(vP.x*6., z*6.)))) + vec3(1.,.55,.18)*.12*(1. + cos(z*.9)); if (abs(vP.x) < .1 && fract(z/6.) < .5) real = vec3(.75,.73,.66); }
  // le même, en rêve : tout file
  float n = floor((a + z*.0016 + .02*sin(z*.03))*52.), sp = h(vec2(n, 3.)), st = fract(z*(.012 + .02*sp) + sp*7.), len = .25 + .5*h(vec2(n, 9.)); float on = step(st, len)*step(.38, h(vec2(n, floor(z*(.012 + .02*sp) + sp*7.))));
  vec3 cc = mix(uA, uB, smoothstep(.0, 1., d*1.2 + uOut*1.4 - .35)); vec3 dream = mix(vec3(.035,.025,.04), cc*(.45 + .9*sp), on*(1. - st/len*.75)); dream += cc*.16*(.5 + .5*sin(z*.35 + a*18.8)); if (fl) dream = mix(dream*.55, vec3(.9,.87,.78), step(abs(vP.x), .05)*.8);
  vec3 c = mix(real, dream, uK); c = mix(c, mix(uA*.25, uB*1.15, uK), pow(d, 1.6)); c += uB*uOut*uOut*pow(d,.5)*1.2; gl_FragColor = vec4(crush(c), 1.); }`});let e=new Xr(this.geo,this.mat);e.frustumCulled=!1,this.g.add(e);let t=new qc(512,5);il(t),t.add(`vinyl`,64,64,e=>{e.fillStyle=`#121214`,e.beginPath(),e.arc(32,32,31,0,7),e.fill(),e.strokeStyle=`#34343a`;for(let t=14;t<30;t+=3)e.beginPath(),e.arc(32,32,t,0,7),e.stroke();e.fillStyle=`#c81f22`,e.beginPath(),e.arc(32,32,11,0,7),e.fill(),e.fillStyle=`#f2ecdf`,e.font=`900 9px Impact`,e.textAlign=`center`,e.fillText(`71`,32,29),e.beginPath(),e.arc(32,32,2,0,7),e.fill()}),t.add(`tape`,64,40,e=>{e.fillStyle=`#e4dcc8`,e.fillRect(0,0,64,40),t.dirt(64,40,.2),e.fillStyle=`#c81f22`,e.fillRect(4,4,56,7),e.fillStyle=`#1c1c1f`,e.fillRect(12,15,40,13),e.fillStyle=`#e4dcc8`;for(let t of[21,43])e.beginPath(),e.arc(t,21,4,0,7),e.fill()}),this.tex=t.tex(),this.m2=Kc(this.tex,{fog:!1});for(let e=0;e<9;e++){let n=new $c(t.t),r=e%3;r===0?n.quad([-.8,-.8,0],[.8,-.8,0],[.8,.8,0],[-.8,.8,0],`vinyl`):r===1?n.box(-.75,.75,-.47,.47,-.1,.1,{f:`tape`,b:`tape`,l:`w`,r:`w`,t:`w`},[1,1,1]):n.box(-.7,.7,-.16,.16,-.7,.7,{t:`mpcOn`,f:`w`,b:`w`,l:`w`,r:`w`},[.9,.88,.82]);let i=new Xr(n.geo(),this.m2);i.frustumCulled=!1,this.g.add(i),this.objs.push({me:i,z:-20-e*14,a:.35+e*2.399%2.4,r:2.6+e%4*.4,v:.3+e%5*.12})}}colors(e,t){this.mat.uniforms.uA.value.setRGB(...typeof e==`number`?X(e):e),this.mat.uniforms.uB.value.setRGB(...typeof t==`number`?X(t):t)}step(e,t,n,r,i){let a=this.mat.uniforms;a.uS.value=(a.uS.value+t*n)%8400,a.uK.value=Hc(r),a.uOut.value=Hc(i);for(let i of this.objs){i.z+=t*n*.55,i.z>6&&(i.z=-118),i.me.visible=r>.35;let a=Math.max(0,-i.z);i.me.position.set(Math.cos(i.a)*i.r+Math.sin(a*.02+e*.23)*a*.14*r,Math.sin(i.a)*i.r+1.4+Math.sin(a*.017+e*.31)*a*.07*r,i.z),i.me.rotation.set(e*i.v,e*i.v*1.3,0)}}dispose(){this.geo.dispose(),this.mat.dispose(),this.m2.dispose(),this.tex.dispose(),this.objs.forEach(e=>e.me.geometry.dispose())}},dd=new URL(`chip-lm8GO_fK.png`,import.meta.url).href,fd=new URL(`crash-BJizxHHj.png`,import.meta.url).href,pd=new URL(`destructor-CdAU599x.png`,import.meta.url).href,md=new URL(`filterverb-Cn9xFcPp.png`,import.meta.url).href,hd=new URL(`metal-C1sSinj9.png`,import.meta.url).href,gd=new URL(`phone-5y0Lik_k.png`,import.meta.url).href,_d=new URL(`revers-CF4ud1fa.png`,import.meta.url).href,vd=new URL(`riser-BoIA1Tlo.png`,import.meta.url).href,yd=new URL(`stutter-Bu7nDhLq.png`,import.meta.url).href,bd=new URL(`trap-CGTRPmYW.png`,import.meta.url).href,xd=new URL(`vampire-DcPt4Iee.png`,import.meta.url).href,Sd=new URL(`voice-Bwspe_LD.png`,import.meta.url).href,Cd=Object.assign({"./monsters/chip.png":dd,"./monsters/crash.png":fd,"./monsters/destructor.png":pd,"./monsters/filterverb.png":md,"./monsters/metal.png":hd,"./monsters/phone.png":gd,"./monsters/revers.png":_d,"./monsters/riser.png":vd,"./monsters/stutter.png":yd,"./monsters/trap.png":bd,"./monsters/vampire.png":xd,"./monsters/voice.png":Sd}),wd=[1.1,.95,.85],Td=[.85,.62,.5],Ed=[1,.85,.75],Dd=[[`chip`,[.78,1,.3]],[`riser`,wd],[`phone`,wd],[`revers`,[1,.82,.62]],[`stutter`,wd],[`filterverb`,wd],[`chip`,[1,.5,.75]]],Od=(e,t,n)=>{let r=[];for(let i=e,a=0;i<t;i+=23,a++){if(a%4==3)continue;let[e,t]=Dd[a*3%Dd.length];r.push([`p`,e,i,(a%2?-1:1)*5.4,.15,2.2+a%3*.2,n?[t[0]*.95,t[1]*.95,t[2]*.95]:t])}return r},kd={FR:[[`g`,`filterverb`,122,.5,-1,31,[1.35,1,.84]],[`f`,`vampire`,84,-2.5,14.5,6,[1,.8,.7]],[`g`,`riser`,470,34,-4,46,[1.3,1,.9]],[`m`,`metal`,28,-7.3,4,6.5,Td],[`m`,`trap`,52,7.3,4,6.5,Td],[`m`,`voice`,78,-7.3,4,6.5,Td],[`m`,`destructor`,96,7.3,4,6,Td],[`m`,`crash`,160,-7.3,4,6.5,Td],[`m`,`phone`,196,7.3,4,6.5,Td],...Od(35,600,!1)],BR:[[`g`,`riser`,185,-30,-6,44,[.8,.58,.5]],[`f`,`vampire`,128,-9,17,8,[1,.85,.75]],[`g`,`revers`,575,-28,-3,38,[.95,.7,.52]],[`m`,`trap`,112,8.95,4,7,Ed],[`m`,`voice`,140,8.95,4,7,Ed],[`m`,`crash`,180,8.95,4,7,Ed],...Od(35,600,!0)],LAT:[[`g`,`stutter`,262,-36,-4,40,[.95,.85,.85]],[`f`,`vampire`,196,7,16,7,[1,.9,.85]],[`g`,`chip`,616,38,-2,38,[.85,1,.5]],[`m`,`destructor`,100,8.95,4,6.5,Ed],[`m`,`phone`,128,-8.95,4,6.5,Ed],[`m`,`metal`,168,8.95,4,6.5,Ed],...Od(35,600,!0)],MED:[[`g`,`phone`,132,-40,-4,36,[.8,.72,1]],[`f`,`vampire`,300,3,17,7,[1,.82,.95]],[`g`,`destructor`,470,40,-3,40,[.95,.75,.9]],[`m`,`trap`,44,8.95,4.2,6.2,Td],[`m`,`crash`,92,8.95,4.2,6.2,Td],[`m`,`voice`,186,8.95,4.2,6.2,Td],...Od(35,600,!1)]},Ad=class{w;g=new mn;list;dead=!1;constructor(e){this.w=e,this.list=(kd[e.c.base??e.c.code]||[]).map(e=>({d:e,me:null,tex:null,y:0,asked:!1}))}load(e){e.asked=!0;let[t,n,r,i,a,o,s]=e.d,c=new Image;c.onload=()=>{if(this.dead)return;let n=t===`p`?88/c.height:t===`f`?62/c.height:1,u=document.createElement(`canvas`);u.width=Math.round(c.width*n),u.height=Math.round(c.height*n);let d=u.getContext(`2d`);if(d.imageSmoothingEnabled=n<1,d.imageSmoothingQuality=`high`,d.drawImage(c,0,0,u.width,u.height),n<1){let e=d.getImageData(0,0,u.width,u.height);for(let t=3;t<e.data.length;t+=4)e.data[t]=e.data[t]>127?255:0;d.putImageData(e,0,0)}let f=new si(u);f.magFilter=f.minFilter=l,f.generateMipmaps=!1,f.colorSpace=``,e.tex=f;let p=t===`m`?(i>0?-1:1)*Math.PI/2:t===`p`?i>0?-.35:.35:0,m=this.w.path.at(new $c({m:[0,0,1,1],w:[0,0,1,1]}),r,i,a,p),h=o*c.width/c.height/2,g=[...m.O];m.O=[0,0,0],m.quad(m.L(-h,0,0),m.L(h,0,0),m.L(h,o,0),m.L(-h,o,0),`m`,s,{flat:!0}),e.me=new Xr(m.geo(),Kc(f,{fog:t!==`f`})),e.me.position.set(...g),e.y=g[1],this.g.add(e.me)},c.src=Cd[`./monsters/`+n+`.png`]}step(e,t,n){for(let r of this.list){let i=r.d[0],a=r.d[2]-t,o=a>-8&&a<(i===`g`?n*1.3:Math.min(n,85));a>-8&&a<n*1.3+15&&!r.asked&&this.load(r);let s=r.me;if(!s||(s.visible=o,!o||i===`m`))continue;if(i===`f`){s.position.y=r.y+Math.sin(e*1.7)*1.1,s.scale.y=.8+.3*Math.abs(Math.sin(e*6));continue}let c=Math.abs(Math.sin(e*(i===`g`?2.35:4.71)));s.scale.y=.94+.08*c,s.position.y=r.y+(i===`p`?.1:.5)*c}}dispose(){this.dead=!0;for(let e of this.list)e.me&&(e.me.geometry.dispose(),e.me.material.dispose()),e.tex?.dispose();this.g.clear(),this.list=[]}},jd=1.9,Md=3,Nd=170,Pd=[`ArrowLeft`],Fd=[`ArrowRight`],Id=class{el;o;lat=1;vel=0;boost=0;tuck=0;on=!1;left=0;x=null;down=null;keys=new Set;ate=!1;constructor(e,t){this.el=e,this.o=t,e.addEventListener(`pointerdown`,this.pd),e.addEventListener(`pointermove`,this.pm),e.addEventListener(`pointerup`,this.pu),e.addEventListener(`pointercancel`,this.off),e.addEventListener(`lostpointercapture`,this.off),window.addEventListener(`keydown`,this.kd),window.addEventListener(`keyup`,this.ku),window.addEventListener(`blur`,this.off)}nx(e){let t=this.el.getBoundingClientRect();return Hc((e.clientX-t.left)/(t.width||1))*2-1}pd=e=>{if(this.ate=!1,!e.button&&this.o.ok()){this.down={x:e.clientX,y:e.clientY,t:performance.now(),drag:!1,low:!1},this.x=this.nx(e);try{this.el.setPointerCapture(e.pointerId)}catch{}}};pm=e=>{let t=this.down;if(!t)return;if(!e.buttons)return this.off();this.x=this.nx(e),Math.hypot(e.clientX-t.x,e.clientY-t.y)>7&&(t.drag=!0);let n=e.clientY-t.y;t.low=t.low?n>35:n>60};pu=()=>{let e=this.down;this.ate=!!e&&this.held(e),this.off()};held(e){return e.drag||performance.now()-e.t>Nd}off=()=>{this.down=null,this.x=null,this.keys.clear()};kd=e=>{let t=e.composedPath()[0];e.metaKey||e.ctrlKey||e.altKey||t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||!this.o.ok()||(e.key===`ArrowUp`?(e.preventDefault(),e.repeat||(this.o.used(),this.o.jump())):e.key===`ArrowDown`?(e.preventDefault(),e.repeat||this.o.used(),this.keys.add(e.key)):(Pd.includes(e.key)||Fd.includes(e.key))&&(e.preventDefault(),this.keys.add(e.key)))};ku=e=>{this.keys.delete(e.key)};drove(){let e=this.ate;return this.ate=!1,e}step(e,t,n){this.o.ok()||this.off();let r=this.down,i=!!r&&this.x!=null&&this.held(r),a=+!![...this.keys].some(e=>Fd.includes(e))-!![...this.keys].some(e=>Pd.includes(e));i||a?(this.on||this.o.used(),this.on=!0,this.left=Md):this.on&&(this.left-=e)<0&&(this.on=!1);let o=this.on?i?Hc((Hc(this.x*3,-1.9,jd)-this.lat)*5,-4.2,4.2):a*3.4:Hc((t-this.lat)*.9,-.9,.9);this.lat<n&&(o=Math.max(o,Math.min(4.5,(n-this.lat)*9))),this.vel+=(o-this.vel)*Math.min(1,e*9),this.lat=Hc(this.lat+this.vel*e,-1.9,jd),Math.abs(this.lat)>=1.9&&(this.vel*=.5);let s=this.keys.has(`ArrowDown`)||i&&r.low;this.tuck+=(+!!s-this.tuck)*Math.min(1,e*(s?6:4)),this.boost+=((i||a?1:0)-this.boost)*Math.min(1,e*1.6)}dispose(){let e=this.el;e.removeEventListener(`pointerdown`,this.pd),e.removeEventListener(`pointermove`,this.pm),e.removeEventListener(`pointerup`,this.pu),e.removeEventListener(`pointercancel`,this.off),e.removeEventListener(`lostpointercapture`,this.off),window.removeEventListener(`keydown`,this.kd),window.removeEventListener(`keyup`,this.ku),window.removeEventListener(`blur`,this.off)}},Ld=30,Rd=7.4,zd=[82e3,62e3,44e3],Bd=[1,.85,.65],Vd=[{az:-.34,d:3.7,h:1.75,look:5.5,ly:1.15,fov:58},{az:-.12,d:2.1,h:.34,look:4,ly:.85,fov:84},{az:.3,d:4.6,h:2.3,look:7,ly:1.1,fov:50},{az:-1.28,d:3.3,h:1.05,look:.8,ly:.95,fov:56},{az:-.5,d:6.5,h:4.4,look:9,ly:.6,fov:52},{az:-2.55,d:3.1,h:.8,look:-.6,ly:1,fov:62}],Hd=class{o;r;scene=new Cn;cam=new $i(58,1.6,.15,420);sk=new ld;tun=new ud;steer;camLat=1;ray=new ya;world=null;crowd=null;boards=null;nextW=null;code=``;prev=`FR`;s=0;v=0;t=0;mode=`idle`;inT=0;outT=-1;dest=null;of=``;destU=null;raf=0;last=0;running=!1;dead=!1;stopFor=null;way=null;hold=!1;onFrame=null;odd=!1;shot=0;shotT=0;cur={...Vd[0]};eye=new G;at=new G;snap=!0;focus=0;cine=!0;fade=1;q=0;slow=0;good=0;ups=0;acc={n:0,dt:0,ms:0,t:0};visit={};tagEls=new Map;ro;W=1;H=1;tint=[1,1,1];constructor(e){this.o=e,q.enabled=!1,this.r=new Bc({canvas:e.canvas,antialias:!1,alpha:!1,stencil:!1,powerPreference:`low-power`}),this.r.outputColorSpace=He,this.r.info.autoReset=!0,e.canvas.addEventListener(`webglcontextlost`,this.lost),e.canvas.addEventListener(`click`,this.click),this.steer=new Id(e.canvas,{ok:()=>this.running&&!this.hold&&!this.stopFor&&this.mode!==`idle`&&this.outT<0&&this.fade<.5,jump:()=>this.sk.jump(),used:()=>e.on.drove?.()}),this.scene.add(this.sk.g),this.tun.g.visible=!1,this.scene.add(this.tun.g),this.ro=new ResizeObserver(()=>this.size()),this.ro.observe(e.canvas.parentElement),this.size(),document.addEventListener(`visibilitychange`,this.vis)}lost=e=>{e.preventDefault(),this.stop(),this.o.on.lost()};vis=()=>{document.hidden?this.running&&=(this.stop(),!0):this.running&&(this.running=!1,this.start())};size(){let e=this.o.canvas.parentElement,t=e.clientWidth,n=e.clientHeight;if(!t||!n)return;this.W=t,this.H=n;let r=Math.min(1,Math.sqrt(zd[this.q]/(t*n))),i=Math.max(2,Math.round(t*r/2)*2),a=Math.max(2,Math.round(n*r/2)*2);this.r.setSize(i,a,!1),Wc.uRes.value.set(i,a),this.cam.aspect=t/n,this.mode!==`idle`&&this.draw()}start(){this.running||this.dead||(this.running=!0,document.hidden||(this.last=performance.now(),this.acc={n:0,dt:0,ms:0,t:this.last},this.raf=requestAnimationFrame(this.loop)))}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.raf=0,this.boards?.pause()}enter(e){let t=new fl(Ku(e));for(let e of t.build());this.arrive(t),this.fade=1}go(e,t=null){this.dest=e,this.destU=t,this.select(null),this.o.on.needDest(!1),this.prepare(e),this.mode===`road`&&(this.outT=0)}resume(){this.select(null)}select(e){this.stopFor=e,this.way=null,this.o.on.pick(e)}visitTo(e){let t=new Map(this.o.live).get(e.u)??null,n=Ju(e.c);n&&(n!==this.code||this.mode!==`road`?this.go(n,{m:e,live:t}):(this.select(null),this.reach(e,t)))}cast(e,t=``){return this.of=t,e===this.code&&this.crowd?(t&&this.invite(t),this.crowd.list.map(({m:e,spot:t,live:n})=>({m:e,spot:t,live:n}))):this.seats(e,(this.visit[e]??-1)+1,t)}invite(e){let t=this.world,n=this.crowd;for(let r of this.o.members){if(r.c!==e||r.u===this.o.me||n.list.some(e=>e.m.u===r.u))continue;let i=n.list.find(t=>!t.live&&t.m.c!==e&&t!==this.stopFor&&t!==this.way&&!this.seen(t.s)),a=i?i.spot:t.c.spots.findIndex((e,t)=>!n.list.some(e=>e.spot===t)&&!this.seen(e.s));if(a<0)return;n.put(r,a,new Map(this.o.live).get(r.u)??null)}}seen(e){return e-this.s>-12&&e-this.s<100}seats(e,t,n=``){let r=new Map(this.o.live),i=this.o.members.filter(t=>Ju(t.c)===e&&t.u!==this.o.me),a=e=>tl(e.u+this.o.seed),o=Ku(e).spots.length,s=i.filter(e=>r.has(e.u)).slice(0,o),c=i.filter(e=>!r.has(e.u)).sort((e,t)=>a(e)-a(t)),l=c.length>o?t*o%c.length:0,u=[...c.slice(l),...c.slice(0,l)],d=[...u.filter(e=>e.c===n),...u.filter(e=>e.c!==n)].slice(0,o),f=Math.max(1,Math.min(3,Math.floor(o/(s.length||1))));return s.forEach((e,t)=>d.splice(Math.min(d.length,+(f>1)+t*f),0,e)),d.slice(0,o).map((e,t)=>({m:e,spot:t,live:r.get(e.u)??null}))}setLive(e){this.o.live=e;let t=new Map(e);for(let e of[...this.crowd?.list||[]]){let n=t.get(e.m.u)??null;if(n!==e.live&&e!==this.stopFor){let t=this.way===e,r=this.crowd.put(e.m,e.spot,n);t&&(this.way=r)}}if(this.crowd&&this.mode===`road`)for(let[t,n]of e){if(t===this.o.me||this.crowd.list.some(e=>e.m.u===t))continue;let e=this.o.members.find(e=>e.u===t);if(!e||Ju(e.c)!==this.code)continue;let r=this.world.c.spots,i=new Set(this.crowd.list.filter(e=>e.live||e===this.stopFor||e===this.way||e.s-this.s>-12&&e.s-this.s<100).map(e=>e.spot)),a=r.findIndex((e,t)=>!i.has(t)&&!(e.s-this.s>-12&&e.s-this.s<100));a>=0&&this.crowd.put(e,a,n)}}setMembers(e){if(this.o.members=e,!this.crowd||this.mode!==`road`)return;let t=this.world.c.spots,n=new Map(this.o.live);for(let r of e){if(this.crowd.list.length>=t.length)return;if(Ju(r.c)!==this.code||r.u===this.o.me||this.crowd.list.some(e=>e.m.u===r.u))continue;let e=t.findIndex((e,t)=>!this.crowd.list.some(e=>e.spot===t)&&!this.seen(e.s));if(e<0)return;this.crowd.put(r,e,n.get(r.u)??null)}}reach(e,t){let n=this.crowd,r=this.world,i=n.list.find(t=>t.m.u===e.u)||n.put(e,Math.max(2,r.c.spots.findIndex(e=>e.s>Math.max(this.s+30,60))),t),a=i.s-this.s;(a<14||a>75)&&(this.s=Math.max(1,i.s-48),this.fade=1,this.snap=!0,this.v=.8),this.shot=0,this.shotT=0,this.way=i}prepare(e){if(this.nextW?.w.c.code===e)return;this.nextW&&this.nextW.w.dispose();let t=new fl(Ku(e));this.nextW={w:t,it:t.build()}}leave(){this.way=null,this.world&&(this.scene.remove(this.world.root,this.world.sky),this.crowd&&this.scene.remove(this.crowd.g),this.boards&&this.scene.remove(this.boards.g),this.beasts&&this.scene.remove(this.beasts.g),this.beasts?.dispose(),this.beasts=null,this.crowd?.dispose(),this.boards?.dispose(),this.world.dispose()),this.world=null,this.crowd=null,this.boards=null,this.clearTags()}toTunnel(){this.prev=this.code||`FR`,this.leave(),this.mode=`tunnel`,this.inT=0,this.outT=-1,this.fade=1,this.snap=!0,this.tun.g.visible=!0,this.shot=0,Wc.uFog.value.setRGB(0,0,0),Wc.uNear.value=500,Wc.uFar.value=900,this.o.on.tunnel(!0),this.dest||this.o.on.needDest(!0),this.tun.colors(qu(this.prev),this.dest?qu(this.dest):14272680)}arrive(e){this.leave(),this.tun.g.visible=!1,this.world=e,this.code=e.c.code,this.scene.add(e.root,e.sky),Wc.uFog.value.copy(e.fogColor()),this.r.setClearColor(e.fogColor()),this.fog(),this.crowd=new $u(e,this.o.fallback),this.scene.add(this.crowd.g),this.beasts=new Ad(e),this.scene.add(this.beasts.g),this.boards=new Xu(e,this.o.boards,this.o.base),this.scene.add(this.boards.g);let t=this.visit[this.code]=(this.visit[this.code]??-1)+1,n=new Map(this.o.live);this.seats(this.code,t,this.of).forEach(e=>this.crowd.put(e.m,e.spot,e.live)),this.mode=`road`,this.s=0,this.v=.5,this.dest=null,this.snap=!0,this.shot=0,this.shotT=0,this.fade=1,this.outT=-1,this.o.on.tunnel(!1),this.o.on.country(this.code),this.destU&&=(this.reach(this.destU.m,n.get(this.destU.m.u)??null),null)}fog(){let e=this.world?.c;e&&(Wc.uNear.value=e.near*Bd[this.q],Wc.uFar.value=e.far*Bd[this.q])}loop=e=>{if(!this.running)return;this.raf=requestAnimationFrame(this.loop);let t=e-this.last;if(t<1e3/Ld-4)return;this.last=e;let n=Math.min(.08,t/1e3),r=performance.now();this.update(n,e),this.odd=!this.odd,(!this.hold||this.odd)&&this.draw(),this.onFrame?.(n);let i=performance.now()-r,a=this.acc;if(a.n++,a.dt+=t,a.ms+=i,e-a.t>2e3){let t=1e3*a.n/a.dt,n=a.ms/a.n;this.o.on.perf?.({fps:t,ms:n,calls:this.r.info.render.calls,tris:this.r.info.render.triangles,w:this.r.domElement.width,h:this.r.domElement.height,q:this.q}),this.slow=t<24||n>14?this.slow+1:0,this.slow>=2&&this.q<2&&(this.q++,this.slow=0,this.good=0,this.size(),this.fog()),this.good=t>28.5&&n<5?this.good+1:0,this.good>=15&&this.q>0&&this.ups<2&&(this.q--,this.ups++,this.good=0,this.size(),this.fog()),this.acc={n:0,dt:0,ms:0,t:e}}};update(e,t){if(this.t+=e,Wc.uTime.value=this.t%600,this.fade=Math.max(0,this.fade-e*1.6),this.nextW&&!this.nextW.w.ready){let e=performance.now();for(;performance.now()-e<5&&!this.nextW.it.next().done;);}this.mode===`tunnel`?this.tunnel(e):this.world&&this.road(e,t)}road(e,t){let n=this.world,r=n.path,i=n.c.len,a=this.stopFor,o=a?Hc((a.s-1.2-this.s)/9):this.hold?0:this.way?1.7:1+.3*this.steer.boost*(1-this.steer.tuck)+this.steer.tuck;this.v+=(o-this.v)*Math.min(1,e*(a?2.6:1.1+.9*this.steer.tuck)),this.s+=Rd*this.v*e,this.way&&this.way.s-this.s<15&&this.select(this.way),n.movers.forEach(t=>t.step(this.t,e,this.s));let s=this.outT>=0?this.outT+=e:-1;if(this.s>i+4||s>.55){this.toTunnel();return}let c=this.steer,l=n.cars.some(e=>e.s-this.s>-4&&e.s-this.s<30);c.step(e,1+Math.sin(this.s*.045)*.4,l?-.2:-9);let u=c.lat,d=r.head(this.s),f=r.P(this.s,u),p=c.on?c.vel:0;this.camLat=this.snap?u:this.camLat+(u-this.camLat)*Math.min(1,e*(this.W>700?1.8:3.2)),this.sk.g.position.set(...f),this.sk.g.rotation.y=-d-Math.atan2(c.vel,3+Rd*this.v)*.8,(c.on||c.tuck>.2)&&this.shot&&(this.shot=0,this.shotT=0);let m=0,h=a||this.crowd.list.find(e=>e.s-this.s>.5&&e.s-this.s<9);h&&(m=Hc(Math.atan2(h.lat-u,Math.max(1.5,h.s-this.s)),-1.1,1.3));let g=n.tintAt(this.s,u),_=Math.min(1,e*7);this.tint=[Vc(this.tint[0],g[0],_),Vc(this.tint[1],g[1],_),Vc(this.tint[2],g[2],_)],this.s>i-8&&(this.tint=[.5,.35,.25]),this.sk.step(this.t,e,{v:this.v,curve:r.head(this.s+5)-d,look:m,low:0,tuck:c.tuck,tint:this.tint,side:p,boost:c.boost}),!c.on&&c.tuck<.2&&(this.shotT+=e),!a&&!this.way&&this.shotT>(this.shot?9:15)&&(this.shotT=0,this.shot=this.cine?this.shot?0:1+Math.floor(Math.random()*(Vd.length-1)):0),this.s>i-60&&this.shot&&(this.shot=0,this.shotT=0),this.focus+=(+!!a-this.focus)*Math.min(1,e*2.6),this.camera(e,r.P(this.s,Vc(u,this.camLat,this.W>700?.7:.4)),d,a),n.view(this.s,this.eye,n.c.far*Bd[this.q]),this.crowd.step(this.t,this.s,n.c.far),this.boards.step(t,this.s),this.beasts.step(this.t,this.s,n.c.far),this.tags()}tunnel(e){this.inT+=e;let t=!!this.nextW?.w.ready&&!!this.dest;this.outT<0&&t&&this.inT>4.4&&(this.outT=0),this.outT>=0&&(this.outT+=e);let n=Hc((this.inT-1.2)/3.2),r=Hc(this.outT/1.8);this.v+=(1-this.v)*e,this.dest&&this.tun.colors(qu(this.prev),qu(this.dest)),this.tun.step(this.t,e,16+n*26+r*30+this.steer.tuck*14,n,r),this.steer.step(e,0,-9);let i=this.steer.lat*.75;this.camLat+=(i-this.camLat)*Math.min(1,e*(this.W>700?1.8:3.2)),this.sk.g.position.set(i+Math.sin(this.t*.7)*.5*n,Math.max(0,Math.sin(this.t*.9))*.12*n,0),this.sk.g.rotation.y=Math.sin(this.t*.7+1.3)*-.12*n-this.steer.vel*.06;let a=X(qu(this.dest||this.prev)),o=.55+.3*Math.sin(this.t*9)*(1-n);if(this.tint=[o+a[0]*.5*n,o*.85+a[1]*.5*n,o*.75+a[2]*.5*n],this.sk.step(this.t,e,{v:1,curve:Math.sin(this.t*.7)*.01,look:0,low:.35+.65*n,tuck:this.steer.tuck,tint:this.tint,side:this.steer.on?this.steer.vel:0}),this.shotT+=e,this.camera(e,[this.sk.g.position.x-i+Vc(i,this.camLat,this.W>700?.7:.4),this.sk.g.position.y,0],0,null,n),this.outT>1.8){let e=this.nextW.w;this.nextW=null,this.arrive(e)}}camera(e,t,n,r,i=0){let a=this.mode===`tunnel`?{az:Math.sin(this.t*.35)*.5,d:3.6,h:1.35+Math.sin(this.t*.5)*.3,look:6,ly:1.1,fov:62+i*24}:Vd[this.shot],o=this.cur,s=this.snap?1:Math.min(1,e*1.15);for(let e of[`az`,`d`,`h`,`look`,`ly`,`fov`])o[e]+=(a[e]-o[e])*s;let c=Hc((1-this.W/this.H)*1.1),l=Math.sin(this.t*.4)*.05,u=n+Math.PI+o.az+l,d=o.d*(1+c*.35),f=t[0]+Math.sin(u)*d,p=t[2]-Math.cos(u)*d,m=0,h=0,g=t[1]+o.h+Math.sin(this.t*.7)*.04,_=t[0]+Math.sin(n)*o.look,v=t[2]-Math.cos(n)*o.look,y=t[1]+o.ly;if(this.world&&this.mode===`road`){if(g=Math.max(g,this.world.path.hill(this.s-Math.cos(o.az)*d)+.3),!r){let e=this.s-Math.cos(o.az)*d,t=this.world.path.head(e),n=this.world.path.P(e),r=(f-n[0])*Math.cos(t)+(p-n[2])*Math.sin(t);r>3?g=Math.max(g,n[1]+1.75):r>1.7&&(m=(1.7-r)*Math.cos(t),h=(1.7-r)*Math.sin(t))}y+=(this.world.path.hill(this.s+o.look)-t[1])*.8}this.eye.set(f+m,g,p+h);let b=new G(_,y,v),x=r?0:this.steer.tuck,S=o.fov+7*x;if(this.eye.y-=.5*x,r&&this.world){let e=this.world.path,t=r.lat<0?1:-1,n=e.P(r.s-2.1,r.lat+t*1.9,1.45),i=this.focus*this.focus*(3-2*this.focus),a=+(this.W>700),o=e.P(r.s,r.lat+a*.85,0);this.eye.lerp(new G(...n),i),b.lerp(new G(a?o[0]:r.body[0],r.body[1]+(a?.2:-.45),a?o[2]:r.body[2]),i),S=Vc(S,54,i)}else if(this.focus>.01&&this.lastP){let e=this.focus;this.eye.lerp(this.cam.position,e*.5)}if(this.snap)this.cam.position.copy(this.eye),this.at.copy(b),this.snap=!1;else{let t=Math.min(1,e*9);this.cam.position.lerp(this.eye,t),this.at.lerp(b,t)}this.lastP=r,this.cam.fov=S,this.cam.updateProjectionMatrix(),this.cam.lookAt(this.at),this.cam.updateMatrixWorld()}beasts=null;lastP=null;draw(){this.r.render(this.scene,this.cam);let e=this.outT>=0&&this.mode===`road`?Math.max(this.fade,Hc(this.outT/.5)):this.mode===`tunnel`&&this.outT>1.3?Hc((this.outT-1.3)/.45):this.fade;this.o.canvas.style.opacity=String(1-e*e)}tags(){let e=new Set,t=new G,n=this.W<700?2:4,r=this.stopFor?[]:this.crowd.list.filter(e=>e.s-this.s>1.5&&e.s-this.s<62).sort((e,t)=>e.s-t.s).slice(0,n);for(let n of r){if(t.set(...n.top).project(this.cam),t.z>1||Math.abs(t.x)>.97||Math.abs(t.y)>.97)continue;e.add(n.m.u);let r=this.tagEls.get(n.m.u);r||(r=this.tag(n),this.tagEls.set(n.m.u,r),this.o.tags.append(r));let i=n.s-this.s,a=Hc(1.25-i/70,.55,1),o=r.offsetWidth*a/2,s=Hc((t.x+1)/2*this.W,o+4,this.W-o-4),c=Math.max((1-t.y)/2*this.H,r.offsetHeight*a+62);r.style.transform=`translate(${s.toFixed(1)}px,${c.toFixed(1)}px) scale(${a.toFixed(3)}) translate(-50%,-100%)`,r.style.opacity=String(Hc((62-i)/10)),r.style.zIndex=String(1e3-Math.round(i))}for(let[t,n]of this.tagEls)e.has(t)||(n.remove(),this.tagEls.delete(t))}tag(e){let t=document.createElement(`button`),n=this.o.fallback(e.m.u),r=document.createElement(`img`),i=document.createElement(`b`),a=document.createElement(`small`);t.className=`rd-tag`+(e.live?` live`:``),r.src=e.m.a,r.alt=``,e.m.a===n.img&&(r.style.background=n.bg),r.onerror=()=>{r.onerror=null,r.src=n.img,r.style.background=n.bg},i.textContent=e.m.n,a.textContent=e.live?`${this.o.liveWord()}${e.live?` · `+e.live:``}`:this.o.flag(e.m.c)+` `+(e.m.st[0]||e.m.r[0]||e.m.daw||``);let o=document.createElement(`span`);return o.append(i,a),t.append(r,o),t.onclick=()=>this.select(e),t}clearTags(){this.tagEls.forEach(e=>e.remove()),this.tagEls.clear()}click=e=>{if(this.steer.drove())return;if(this.mode===`tunnel`){this.o.on.drove?.(),this.sk.jump();return}if(this.mode!==`road`||!this.crowd)return;let t=new G,n=e.offsetX,r=e.offsetY,i=null,a=1e9;for(let e of this.crowd.list){if(!e.g.visible||(t.set(...e.body).project(this.cam),t.z>1))continue;let o=(t.x+1)/2*this.W,s=(1-t.y)/2*this.H,c=this.cam.position.distanceTo(new G(...e.body)),l=Math.max(26,this.H/c*.95);Math.hypot(o-n,s-r)<l&&c<a&&(a=c,i=e)}if(i)i!==this.stopFor&&this.select(i);else if(this.stopFor)this.select(null);else{this.ray.setFromCamera(new W(n/this.W*2-1,1-r/this.H*2),this.cam);for(let e of this.boards?.hits||[])if(this.ray.intersectObject(e.mesh,!1).length){this.o.on.board(e.cfg);return}this.o.on.drove?.(),this.sk.jump()}};debug(){return{s:this.s,mode:this.mode,code:this.code,q:this.q,geo:this.r.info.memory.geometries,tex:this.r.info.memory.textures,list:this.crowd?.list.map(e=>[e.m.u,e.s,e.live])}}warp(e){this.s=e,this.snap=!0}setShot(e){this.shot=e,this.shotT=-1e9,this.snap=!0}dispose(){this.dead=!0,this.stop(),this.ro.disconnect(),document.removeEventListener(`visibilitychange`,this.vis),this.o.canvas.removeEventListener(`webglcontextlost`,this.lost),this.o.canvas.removeEventListener(`click`,this.click),this.steer.dispose(),this.leave(),this.nextW?.w.dispose(),this.nextW=null,this.sk.dispose(),this.tun.dispose(),this.scene.clear(),this.r.dispose(),this.r.forceContextLoss()}},$=i(),Ud=Array.from({length:18},(e,t)=>({animationDuration:`${620+t*397%560}ms`,animationDelay:`${-(t*271%900)}ms`,"--h":`${.45+t*7%11/20}`}));function Wd(e){let t=e.on&&!!e.song,n=e.song,r=(0,a.useRef)(null);return(0,a.useLayoutEffect)(()=>{let e=r.current;if(!e)return;let t=()=>{let t=e.scrollWidth-e.parentElement.clientWidth;e.style.setProperty(`--x`,`${-Math.max(0,t)}px`),e.classList.toggle(`roll`,t>2),e.style.animationDuration=`${5+Math.max(0,t)/22}s`};t();let n=new ResizeObserver(t);return n.observe(e.parentElement),()=>n.disconnect()},[t,n?.id,n?.t]),!t||!n?(0,$.jsxs)(`button`,{className:`trr trr-off`,onClick:e.onPower,children:[(0,$.jsx)(`i`,{className:`trr-p`,children:(0,$.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,$.jsx)(`path`,{d:`M5 2.5v15L17.5 10z`})})}),(0,$.jsxs)(`b`,{children:[`The Room `,(0,$.jsx)(`em`,{children:`Radio`})]})]}):(0,$.jsxs)(`div`,{className:`trr trr-on`+(e.noise?` noise`:``)+(e.run?``:` still`),children:[n.cv&&(0,$.jsx)(`i`,{className:`trr-bg`,style:{backgroundImage:`url(${JSON.stringify(n.cv)})`}},`b`+n.id),(0,$.jsx)(`button`,{className:`trr-p`,"aria-label":e.t.off,title:e.t.off,onClick:e.onPower,children:(0,$.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,$.jsx)(`path`,{d:`M4 4h12v12H4z`})})}),(0,$.jsxs)(`button`,{className:`trr-s`,"aria-expanded":e.open,onClick:e.onArtist,children:[n.cv&&(0,$.jsx)(`img`,{src:n.cv,alt:``,onError:e=>{e.currentTarget.style.display=`none`}},n.id),(0,$.jsxs)(`span`,{className:`trr-t`,children:[(0,$.jsxs)(`small`,{children:[(0,$.jsxs)(`b`,{children:[`The Room `,(0,$.jsx)(`em`,{children:`Radio`})]}),(0,$.jsxs)(`u`,{children:[e.flag,` `,e.station]})]}),(0,$.jsx)(`strong`,{children:(0,$.jsx)(`b`,{ref:r,children:n.t},n.id)}),(0,$.jsxs)(`span`,{children:[e.artFlag,` `,n.n]})]})]}),(0,$.jsx)(`i`,{className:`trr-e`,"aria-hidden":`true`,children:Ud.map((e,t)=>(0,$.jsx)(`u`,{style:e},t))}),(0,$.jsx)(`button`,{className:`trr-n`,"aria-label":e.t.next,title:e.t.next,onClick:e.onNext,children:(0,$.jsx)(`svg`,{viewBox:`0 0 20 20`,"aria-hidden":`true`,children:(0,$.jsx)(`path`,{d:`M3 2.5v15L14 10zM15 2.5h2.5v15H15z`})})}),(0,$.jsx)(`i`,{className:`trr-l`,children:(0,$.jsx)(`u`,{style:{left:`${(e.at*100).toFixed(1)}%`}})})]})}var Gd=new URL(`panneau-the-room-ltd1jL7B.jpg`,import.meta.url).href,Kd=new URL(`panneau-71-DRBf0BZy.mp4`,import.meta.url).href,qd={fr:0,en:1,es:2,pl:3,pt:4},Jd={open:[`Rouler`,`Ride`,`Rodar`,`Jedź`,`Rolar`],sub:[`Laisse tourner pendant que tu bosses ton son.`,`Leave it running while you work on your track.`,`Déjalo rodar mientras trabajas tu tema.`,`Zostaw włączone, gdy pracujesz nad numerem.`,`Deixa rolando enquanto você trabalha no seu som.`],from:[`On part d'où ?`,`Where do we start?`,`¿Desde dónde salimos?`,`Skąd ruszamy?`,`De onde a gente sai?`],where:[`On sort où ?`,`Where do we come out?`,`¿Dónde salimos?`,`Gdzie wyjeżdżamy?`,`Onde a gente sai?`],hand:[`Clic maintenu : tu le diriges. Clic : il saute. Ou ← → ↑, et ↓ pour foncer`,`Hold the click to steer. Click to jump. Or ← → ↑, and ↓ to go fast`,`Mantén el clic para dirigir. Clic para saltar. O ← → ↑, y ↓ para ir a tope`,`Przytrzymaj, by sterować. Kliknij, by skoczyć. Albo ← → ↑, a ↓ by przyspieszyć`,`Segure o clique para dirigir. Clique para pular. Ou ← → ↑, e ↓ para acelerar`],random:[`Au hasard`,`Random`,`Al azar`,`Losowo`,`Aleatório`],move:[`Changer de pays`,`Change country`,`Cambiar de país`,`Zmień kraj`,`Mudar de país`],who:[`Qui est où`,`Who's where`,`Quién está dónde`,`Kto gdzie jest`,`Quem está onde`],nLive:[`{n} en studio maintenant`,`{n} in the studio right now`,`{n} en el estudio ahora`,`{n} teraz w studiu`,`{n} no estúdio agora`],world:[`Le monde`,`The world`,`El mundo`,`Świat`,`O mundo`],there:[`J'y vais`,`Go there`,`Voy`,`Jadę tam`,`Vou lá`],hStreet:[`Clique sur quelqu'un, le skate y va.`,`Click someone, the skater goes there.`,`Haz clic en alguien y el skate va.`,`Kliknij kogoś, a skater tam pojedzie.`,`Clica em alguém e o skate vai até lá.`],hGlobe:[`Choisis un pays.`,`Pick a country.`,`Elige un país.`,`Wybierz kraj.`,`Escolhe um país.`],hPeople:[`Clique sur quelqu'un pour voir sa page.`,`Click someone to see their page.`,`Haz clic en alguien para ver su página.`,`Kliknij kogoś, by zobaczyć stronę.`,`Clica em alguém pra ver a página.`],sit:[`M'asseoir`,`Sit down`,`Sentarme`,`Usiądź obok`,`Sentar do lado`],car:[`En voiture`,`In the car`,`En el coche`,`W aucie`,`No carro`],skate:[`Retour au skate`,`Back to the skate`,`Volver al skate`,`Wracam na deskę`,`Voltar pro skate`],tv:[`Télé`,`TV`,`Tele`,`TV`,`TV`],nextSt:[`Autre station`,`Next station`,`Otra emisora`,`Inna stacja`,`Outra estação`],skip:[`Passer`,`Skip`,`Saltar`,`Pomiń`,`Pular`],goSee:[`Aller voir {n}`,`Go see {n}`,`Ir a ver a {n}`,`Odwiedź: {n}`,`Ir ver {n}`],goWho:[`Aller voir quelqu'un`,`Go see someone`,`Ir a ver a alguien`,`Odwiedź kogoś`,`Ir ver alguém`],byCar:[`Repartir en voiture`,`Back to the car`,`Volver al coche`,`Wróć do auta`,`Voltar pro carro`],inSt:[`En studio`,`In the studio`,`En el estudio`,`W studiu`,`No estúdio`],next:[`Suivant`,`Next`,`Siguiente`,`Dalej`,`Próximo`],see:[`Voir`,`Open`,`Ver`,`Zobacz`,`Ver`],provClip:[`Image provisoire : le vrai clip arrive.`,`Temporary picture: the real clip is coming.`,`Imagen provisional: el clip de verdad ya viene.`,`Obraz tymczasowy: prawdziwy klip w drodze.`,`Imagem provisória: o clipe de verdade está chegando.`],noClip:[`Ce clip ne s'ouvre pas ici.`,`This clip can't play here.`,`Este clip no se abre aquí.`,`Ten klip się tu nie otwiera.`,`Este clipe não abre aqui.`],south:[`Europe du Sud`,`Southern Europe`,`Sur de Europa`,`Południe Europy`,`Sul da Europa`],sea:[`Perdus en mer`,`Lost at sea`,`Perdidos en el mar`,`Zagubieni na morzu`,`Perdidos no mar`],live:[`En studio`,`In the studio`,`En el estudio`,`W studiu`,`No estúdio`],liveOn:[`En studio en ce moment, sur {p}`,`In the studio right now, on {p}`,`En el estudio ahora mismo, con {p}`,`Teraz w studiu, na {p}`,`No estúdio agora, no {p}`],notLive:[`Sa lampe est éteinte : pas en direct.`,`The lamp is off: not live right now.`,`Su lámpara está apagada: no está en directo.`,`Lampa zgaszona: nie jest na żywo.`,`A luminária está apagada: não está ao vivo.`],offAir:[`Pas en direct.`,`Not live right now.`,`No está en directo.`,`Nie na żywo.`,`Não está ao vivo.`],mute:[`Son coupé`,`Sound off`,`Sonido apagado`,`Dźwięk wyłączony`,`Som desligado`],sound:[`Couper le son`,`Turn sound off`,`Apagar el sonido`,`Wyłącz dźwięk`,`Desligar o som`],volume:[`Volume`,`Volume`,`Volumen`,`Głośność`,`Volume`],temp:[`Son provisoire : les vraies émissions arrivent.`,`Temporary sound: the real shows are coming.`,`Sonido provisional: los programas de verdad ya vienen.`,`Dźwięk tymczasowy: prawdziwe audycje w drodze.`,`Som provisório: os programas de verdade estão chegando.`],rName:[`Nom de la radio`,`Radio name`,`Nombre de la radio`,`Nazwa radia`,`Nome da rádio`],rOnly:[`Écris ce que tu veux, toi seul le vois.`,`Write anything, only you see it.`,`Escribe lo que quieras, solo tú lo ves.`,`Wpisz, co chcesz, widzisz to tylko ty.`,`Escreve o que quiser, só você vê.`],rShow:[`À l'écran`,`On screen`,`En pantalla`,`Na ekranie`,`Na tela`],rA:[`Le nom`,`Name`,`El nombre`,`Nazwa`,`O nome`],rB:[`La pochette`,`Cover`,`La portada`,`Okładka`,`A capa`],rAB:[`Les deux`,`Both`,`Los dos`,`Oba`,`Os dois`],rSet:[`Régler la radio`,`Radio settings`,`Ajustar la radio`,`Ustawienia radia`,`Ajustar a rádio`],prevSt:[`Station d'avant`,`Previous station`,`Emisora anterior`,`Poprzednia stacja`,`Estação anterior`],nextT:[`Titre suivant`,`Next track`,`Siguiente tema`,`Następny utwór`,`Próxima faixa`],dial:[`Fais glisser pour changer de station`,`Drag to change station`,`Desliza para cambiar de emisora`,`Przeciągnij, by zmienić stację`,`Arraste para mudar de estação`],play:[`Lecture`,`Play`,`Reproducir`,`Odtwórz`,`Tocar`],pause:[`Pause`,`Pause`,`Pausa`,`Pauza`,`Pausar`],mine:[`Dans ma langue`,`In my language`,`En mi idioma`,`W moim języku`,`No meu idioma`],page:[`Sa page`,`Their page`,`Su página`,`Strona`,`Página`],write:[`Lui écrire`,`Write`,`Escribirle`,`Napisz`,`Escrever`],go:[`On repart`,`Keep rolling`,`Seguimos`,`Jedziemy dalej`,`Bora seguir`],quit:[`Quitter`,`Leave`,`Salir`,`Wyjdź`,`Sair`],back:[`Reprendre la route`,`Back on the road`,`Volver a la ruta`,`Wracam na trasę`,`Voltar pra estrada`],cine:[`Caméra clip`,`Video camera`,`Cámara clip`,`Kamera klip`,`Câmera clipe`],follow:[`Caméra derrière`,`Camera behind`,`Cámara detrás`,`Kamera z tyłu`,`Câmera atrás`],ko:[`Le ride n'a pas pu démarrer ici.`,`The ride couldn't start here.`,`El ride no pudo arrancar aquí.`,`Nie udało się uruchomić.`,`O ride não conseguiu abrir aqui.`],close:[`Fermer`,`Close`,`Cerrar`,`Zamknij`,`Fechar`],wait:[`On sort la planche…`,`Grabbing the board…`,`Sacando la tabla…`,`Wyciągamy deskę…`,`Pegando o skate…`],toMap:[`Retour à la carte`,`Back to the map`,`Volver al mapa`,`Wróć do mapy`,`Voltar pro mapa`],nextC:[`Pays suivant`,`Next country`,`País siguiente`,`Następny kraj`,`Próximo país`],prevC:[`Pays d'avant`,`Previous country`,`País anterior`,`Poprzedni kraj`,`País anterior`],one:[`1 membre vit ici`,`1 member lives here`,`1 miembro vive aquí`,`1 członek stąd`,`1 membro mora aqui`],nHere:[`{n} membres vivent ici`,`{n} members live here`,`{n} miembros viven aquí`,`Członków stąd: {n}`,`{n} membros moram aqui`],radio:[`Radio`,`Radio`,`Radio`,`Radio`,`Rádio`],radioOff:[`Couper la radio`,`Turn the radio off`,`Apagar la radio`,`Wyłącz radio`,`Desligar o rádio`],nextS:[`Morceau suivant`,`Next track`,`Siguiente tema`,`Następny utwór`,`Próxima faixa`],members:[`membres`,`members`,`miembros`,`członków`,`membros`]},Yd=(e,t,n)=>Jd[t][qd[e]??1].replace(/\{(\w+)\}/g,(e,t)=>n?.[t]??``),Xd=e=>/^[A-Z]{2}$/.test(e)&&e!==`ZZ`?String.fromCodePoint(...[...e].map(e=>127462+e.charCodeAt(0)-65)):`🌍`,Zd=[{pays:`*`,image:new URL(Gd,document.baseURI).href},{pays:`*`,video:new URL(Kd,document.baseURI).href}];function Qd(e){let t=(t,n)=>Yd(e.lang,t,n),r=(0,a.useRef)(e);r.current=e;let i=(0,a.useRef)(null),o=(0,a.useRef)(null),s=(0,a.useRef)(null),c=(0,a.useRef)(null),l=(0,a.useRef)(``),[u,d]=(0,a.useState)(!1),[f,p]=(0,a.useState)(!1),[m,h]=(0,a.useState)(()=>Ju(e.home)??`FR`),[g,_]=(0,a.useState)(!1),[v,y]=(0,a.useState)(!1),[b,x]=(0,a.useState)(0),[S,C]=(0,a.useState)(!0),[w,T]=(0,a.useState)(!0),[E,D]=(0,a.useState)(!document.hidden),O=new Intl.DisplayNames([e.lang],{type:`region`}),k=e=>{try{return O.of(e)||e}catch{return e}};(0,a.useEffect)(()=>{let e=!1,t=setTimeout(()=>{if(e)return;let t=r.current,i=!1;try{let e=new Hd({canvas:o.current,tags:s.current,members:t.members,live:t.live,me:t.me,boards:Zd,base:``,seed:Math.floor(Math.random()*1e6),fallback:t.fallback,flag:Xd,liveWord:()=>Yd(r.current.lang,`live`),on:{country:h,tunnel:_,needDest:y,board:()=>{},lost:()=>p(!0),drove:()=>{C(!1),i||(i=!0,n(`ride_drive`))},pick:e=>{e?(l.current=e.m.u,n(`ride_meet`),r.current.onPeek(e.m.u)):l.current&&(l.current=``,r.current.onPeek(``))}}});c.current=e,e.enter(Ju(t.home)??`FR`),e.start(),d(!0),n(`ride_open`,Ju(t.home)??`FR`)}catch(e){console.error(e),n(`ride_fail`,String(e).slice(0,80)),p(!0)}},60);return()=>{e=!0,clearTimeout(t),c.current?.dispose(),c.current=null}},[]);let[A,j]=(0,a.useState)(null),M=()=>j(e=>{let t=r.current.radio?.song()??null;return e&&t&&e.id===t.id&&e.off===t.off?e:t});(0,a.useEffect)(()=>{M();let e=setInterval(M,500);return()=>clearInterval(e)},[]),(0,a.useEffect)(()=>{u&&!g&&r.current.radio?.song()?.off===!1&&(r.current.radio.radio(m),M())},[m,g,u]);let N=!!A&&!A.off,P=()=>{let e=r.current.radio;e&&(N?e.radio(``):(e.radio(``),e.radio(m),n(`ride_radio`,m)),M())};(0,a.useEffect)(()=>{l.current&&e.peek!==l.current&&(l.current=``,c.current?.resume())},[e.peek]),(0,a.useEffect)(()=>{c.current?.setLive(e.live)},[e.live]),(0,a.useEffect)(()=>{c.current?.setMembers(e.members)},[e.members,u]),(0,a.useEffect)(()=>{let e=new IntersectionObserver(([e])=>T(e.intersectionRatio>.25),{threshold:[0,.25,.5]});e.observe(i.current);let t=()=>D(!document.hidden);return document.addEventListener(`visibilitychange`,t),()=>{e.disconnect(),document.removeEventListener(`visibilitychange`,t)}},[]);let ee=u&&!f&&w&&!e.off;(0,a.useEffect)(()=>{let e=c.current;e&&u&&(ee?e.start():e.stop())},[ee,u]),(0,a.useEffect)(()=>{if(!ee||!E)return;let e=setInterval(()=>n(`ride_tick`),3e4);return()=>clearInterval(e)},[ee,E]),(0,a.useEffect)(()=>{if(!S||!u)return;let e=setTimeout(()=>C(!1),1e4);return()=>clearTimeout(e)},[S,u]);let te=(0,a.useMemo)(()=>Yu(e.members),[e.members]),ne=te.map(e=>e[0]).filter(e=>e!==m),F=e=>{let t=e===`?`?ne[Math.floor(Math.random()*ne.length)]:e;t&&(y(!1),C(!1),n(`ride_go`,t),c.current?.go(t))};(0,a.useEffect)(()=>{if(!v||!g||!ee)return;x(12);let e=setInterval(()=>x(e=>e-1),1e3);return()=>clearInterval(e)},[v,g,ee]),(0,a.useEffect)(()=>{v&&g&&b<0&&F(`?`)},[b]);let re=te.find(e=>e[0]===m)?.[1]||0,ie=te.findIndex(e=>e[0]===m),ae=e=>te[((ie<0?e>0?-1:0:ie)+e+te.length)%te.length]?.[0],oe=e=>{let t=ae(e);t&&t!==m&&F(t)};return(0,$.jsxs)(`div`,{className:`rt`,ref:i,children:[(0,$.jsx)(`canvas`,{ref:o}),(0,$.jsx)(`div`,{className:`rt-tags`,ref:s}),!u&&!f&&(0,$.jsx)(`p`,{className:`rt-load`,children:t(`wait`)}),f&&(0,$.jsxs)(`div`,{className:`rt-ko`,children:[(0,$.jsx)(`p`,{children:t(`ko`)}),(0,$.jsx)(`button`,{onClick:e.onMap,children:t(`toMap`)})]}),u&&!f&&(0,$.jsxs)($.Fragment,{children:[!g&&(0,$.jsxs)(`div`,{className:`rt-c`,children:[ne.length>0&&(0,$.jsx)(`button`,{onClick:()=>oe(-1),"aria-label":t(`prevC`),title:t(`prevC`),children:`‹`}),(0,$.jsxs)(`div`,{children:[(0,$.jsxs)(`b`,{children:[Xd(m),` `,k(m)]}),(0,$.jsx)(`small`,{children:re>1?t(`nHere`,{n:re.toLocaleString(e.lang)}):re?t(`one`):``})]}),ne.length>0&&(0,$.jsx)(`button`,{onClick:()=>oe(1),"aria-label":t(`nextC`),title:t(`nextC`),children:`›`})]}),(0,$.jsxs)(`div`,{className:`rt-b`,children:[!g&&(0,$.jsx)(`button`,{className:v?`on`:``,"aria-expanded":v,onClick:()=>y(!v),children:t(`move`)}),(0,$.jsx)(`button`,{onClick:e.onMap,children:t(`toMap`)})]}),!v&&(0,$.jsx)(Wd,{on:N,song:A,station:k(m),flag:Xd(m),at:te.length>1?.04+.92*Math.max(0,ie)/(te.length-1):.5,noise:g,run:ee,artFlag:A?Xd(A.c):``,open:!!A&&e.peek===A.u,t:{off:t(`radioOff`),next:t(`nextS`)},onPower:P,onNext:()=>{e.radio?.radioNext(),M()},onArtist:()=>A&&e.onPeek(e.peek===A.u?``:A.u)}),v?(0,$.jsxs)(`div`,{className:`rt-ask`,children:[(0,$.jsxs)(`h4`,{children:[t(`where`),g&&b>=0?(0,$.jsx)(`i`,{children:b}):null]}),(0,$.jsxs)(`div`,{children:[(0,$.jsxs)(`button`,{onClick:()=>F(`?`),children:[(0,$.jsx)(`i`,{children:`🎲`}),(0,$.jsx)(`span`,{children:t(`random`)})]}),te.map(([t,n])=>(0,$.jsxs)(`button`,{className:t===m&&!g?`on`:``,onClick:()=>t===m&&!g?y(!1):F(t),children:[(0,$.jsx)(`i`,{children:Xd(t)}),(0,$.jsx)(`span`,{children:k(t)}),(0,$.jsx)(`em`,{children:n.toLocaleString(e.lang)})]},t))]})]}):S&&!e.peek&&(0,$.jsx)(`p`,{className:`rt-hint`+(N?` up`:``),children:t(`hand`)})]})]})}export{Qd as default};