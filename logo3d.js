/* PIXELBY interactive 3D logo (bundled three.js build). Loaded on demand by main.js */
(()=>{var Ul=0,ro=1,Fl=2;var gs=1,Ol=2,Di=3,Wn=0,Be=1,Ke=2,ii=0,Ni=1,_s=2,ao=3,oo=4,Ur=5;var si=100,Bl=101,zl=102,Vl=103,kl=104,Fr=200,Ui=201,Gl=202,Hl=203,lo=204,co=205,Wl=206,Xl=207,ql=208,Yl=209,Zl=210,Jl=211,$l=212,Kl=213,jl=214,sr=0,rr=1,ar=2,Ai=3,or=4,lr=5,cr=6,hr=7,ho=0,Ql=1,tc=2,mn=0,uo=1,fo=2,po=3,mo=4,go=5,_o=6,xo=7;var vo=300,ri=301,Fi=302,Or=303,Br=304,ur=1e3,un=1001,dr=1002,Se=1003,ec=1004;var xs=1005;var Fe=1006,zr=1007;var Cn=1008;var qe=1009,yo=1010,So=1011,Oi=1012,Vr=1013,on=1014,je=1015,ln=1016,kr=1017,Gr=1018,ai=1020,Mo=35902,bo=35899,Ao=1021,Eo=1022,cn=1023,En=1026,Rn=1027,Hr=1028,Wr=1029,Xn=1030,Xr=1031;var qr=1033,vs=33776,ys=33777,Ss=33778,Ms=33779,Yr=35840,Zr=35841,Jr=35842,$r=35843,Kr=36196,jr=37492,Qr=37496,ta=37488,ea=37489,bs=37490,na=37491,ia=37808,sa=37809,ra=37810,aa=37811,oa=37812,la=37813,ca=37814,ha=37815,ua=37816,da=37817,fa=37818,pa=37819,ma=37820,ga=37821,_a=36492,xa=36494,va=36495,ya=36283,Sa=36284,As=36285,Ma=36286;var Ji=2300,fr=2301,er=2302,ja=2303,Qa=2400,to=2401,eo=2402;var nc=3200;var To=0,ic=1,Pn="",Re="srgb",$i="srgb-linear",Ki="linear",Kt="srgb";var nr=7680;var sc=519,rc=512,ac=513,oc=514,wo=515,lc=516,cc=517,Co=518,Ro=519,hc=35044;var Po="300 es",Ze=2e3,ji=2001;function rh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ah(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ei(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uc(){let i=Ei("canvas");return i.style.display="block",i}var cl={},Ti=null;function Io(...i){let t="THREE."+i.shift();Ti?Ti("log",t,...i):console.log(t,...i)}function dc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=dc(i);let t="THREE."+i.shift();if(Ti)Ti("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=dc(i);let t="THREE."+i.shift();if(Ti)Ti("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zi(...i){let t=i.join(" ");t in cl||(cl[t]=!0,It(...i))}function fc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var pc={[sr]:sr,[ar]:cr,[or]:or,[Ai]:lr,[rr]:rr,[cr]:ar,[hr]:hr,[lr]:Ai},fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ia=Math.PI/180,pr=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function La(i,t,e){return(1-e)*i+e*t}function mc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lh(i,t){if(t.constructor===Float32Array)return i;let e=Lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ch(i,t){if(t.constructor===Float32Array)return i;let e=Lo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Oo=class Oo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oo.prototype.isVector2=!0;var qt=Oo,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],h=r[a+0],m=r[a+1],x=r[a+2],S=r[a+3];if(p!==S||l!==h||c!==m||u!==x){let f=l*h+c*m+u*x+p*S;f<0&&(h=-h,m=-m,x=-x,S=-S,f=-f);let d=1-o;if(f<.9995){let b=Math.acos(f),C=Math.sin(b);d=Math.sin(d*b)/C,o=Math.sin(o*b)/C,l=l*d+h*o,c=c*d+m*o,u=u*d+x*o,p=p*d+S*o}else{l=l*d+h*o,c=c*d+m*o,u=u*d+x*o,p=p*d+S*o;let b=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=b,c*=b,u*=b,p*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],h=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+u*p+l*m-c*h,t[e+1]=l*x+u*h+c*p-o*m,t[e+2]=c*x+u*m+o*h-l*p,t[e+3]=u*x-o*p-l*h-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),h=l(n/2),m=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=h*u*p+c*m*x,this._y=c*m*p-h*u*x,this._z=c*u*x+h*m*p,this._w=c*u*p-h*m*x;break;case"YXZ":this._x=h*u*p+c*m*x,this._y=c*m*p-h*u*x,this._z=c*u*x-h*m*p,this._w=c*u*p+h*m*x;break;case"ZXY":this._x=h*u*p-c*m*x,this._y=c*m*p+h*u*x,this._z=c*u*x+h*m*p,this._w=c*u*p-h*m*x;break;case"ZYX":this._x=h*u*p-c*m*x,this._y=c*m*p+h*u*x,this._z=c*u*x-h*m*p,this._w=c*u*p+h*m*x;break;case"YZX":this._x=h*u*p+c*m*x,this._y=c*m*p+h*u*x,this._z=c*u*x-h*m*p,this._w=c*u*p-h*m*x;break;case"XZY":this._x=h*u*p-c*m*x,this._y=c*m*p-h*u*x,this._z=c*u*x+h*m*p,this._w=c*u*p+h*m*x;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],h=n+o+p;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bo=class Bo{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bo.prototype.isVector3=!0;var B=Bo,Da=new B,hl=new Je,zo=class zo{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],h=n[2],m=n[5],x=n[8],S=s[0],f=s[3],d=s[6],b=s[1],C=s[4],A=s[7],w=s[2],E=s[5],g=s[8];return r[0]=a*S+o*b+l*w,r[3]=a*f+o*C+l*E,r[6]=a*d+o*A+l*g,r[1]=c*S+u*b+p*w,r[4]=c*f+u*C+p*E,r[7]=c*d+u*A+p*g,r[2]=h*S+m*b+x*w,r[5]=h*f+m*C+x*E,r[8]=h*d+m*A+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,h=o*l-u*r,m=c*r-a*l,x=e*p+n*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=p*S,t[1]=(s*c-u*n)*S,t[2]=(o*n-s*a)*S,t[3]=h*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=m*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Na.makeScale(t,e)),this}rotate(t){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Na.makeRotation(-t)),this}translate(t,e){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Na.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zo.prototype.isMatrix3=!0;var Nt=zo,Na=new Nt,ul=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dl=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hh(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Ki:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:t,whitePoint:n,transfer:Ki,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),i}var Wt=hh();function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var li,mr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{li===void 0&&(li=Ei("canvas")),li.width=t.width,li.height=t.height;let s=li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ei("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=An(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uh=0,wi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ua(s[a].image)):r.push(Ua(s[a]))}else r=Ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var dh=0,Fa=new B,Pe=class i extends fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=un,s=un,r=Fe,a=Cn,o=cn,l=qe,c=i.DEFAULT_ANISOTROPY,u=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=Es(),this.name="",this.source=new wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ur:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case dr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ur:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case dr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=vo;Pe.DEFAULT_ANISOTROPY=1;var Vo=class Vo{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],h=l[1],m=l[5],x=l[9],S=l[2],f=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-S)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+S)<.1&&Math.abs(x+f)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,A=(m+1)/2,w=(d+1)/2,E=(u+h)/4,g=(p+S)/4,M=(x+f)/4;return C>A&&C>w?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=E/n,r=g/n):A>w?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=E/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=M/r),this.set(n,s,r,e),this}let b=Math.sqrt((f-x)*(f-x)+(p-S)*(p-S)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(f-x)/b,this.y=(p-S)/b,this.z=(h-u)/b,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vo.prototype.isVector4=!0;var re=Vo,gr=class extends fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new wi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends gr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qi=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var _r=class extends Pe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Se,this.minFilter=Se,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Nr=class Nr{constructor(t,e,n,s,r,a,o,l,c,u,p,h,m,x,S,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,p,h,m,x,S,f)}set(t,e,n,s,r,a,o,l,c,u,p,h,m,x,S,f){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=h,d[3]=m,d[7]=x,d[11]=S,d[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=a*u,m=a*p,x=o*u,S=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=m+x*c,e[5]=h-S*c,e[9]=-o*l,e[2]=S-h*c,e[6]=x+m*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,m=l*p,x=c*u,S=c*p;e[0]=h+S*o,e[4]=x*o-m,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=m*o-x,e[6]=S+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,m=l*p,x=c*u,S=c*p;e[0]=h-S*o,e[4]=-a*p,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*u,e[9]=S-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,m=a*p,x=o*u,S=o*p;e[0]=l*u,e[4]=x*c-m,e[8]=h*c+S,e[1]=l*p,e[5]=S*c+h,e[9]=m*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,m=a*c,x=o*l,S=o*c;e[0]=l*u,e[4]=S-h*p,e[8]=x*p+m,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*p+x,e[10]=h-S*p}else if(t.order==="XZY"){let h=a*l,m=a*c,x=o*l,S=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=h*p+S,e[5]=a*u,e[9]=m*p-x,e[2]=x*p-m,e[6]=o*u,e[10]=S*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fh,t,ph)}lookAt(t,e,n){let s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Dn.crossVectors(n,Ge),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Dn.crossVectors(n,Ge)),Dn.normalize(),Ls.crossVectors(Ge,Dn),s[0]=Dn.x,s[4]=Ls.x,s[8]=Ge.x,s[1]=Dn.y,s[5]=Ls.y,s[9]=Ge.y,s[2]=Dn.z,s[6]=Ls.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],h=n[9],m=n[13],x=n[2],S=n[6],f=n[10],d=n[14],b=n[3],C=n[7],A=n[11],w=n[15],E=s[0],g=s[4],M=s[8],F=s[12],I=s[1],D=s[5],z=s[9],q=s[13],P=s[2],H=s[6],J=s[10],k=s[14],rt=s[3],W=s[7],Q=s[11],et=s[15];return r[0]=a*E+o*I+l*P+c*rt,r[4]=a*g+o*D+l*H+c*W,r[8]=a*M+o*z+l*J+c*Q,r[12]=a*F+o*q+l*k+c*et,r[1]=u*E+p*I+h*P+m*rt,r[5]=u*g+p*D+h*H+m*W,r[9]=u*M+p*z+h*J+m*Q,r[13]=u*F+p*q+h*k+m*et,r[2]=x*E+S*I+f*P+d*rt,r[6]=x*g+S*D+f*H+d*W,r[10]=x*M+S*z+f*J+d*Q,r[14]=x*F+S*q+f*k+d*et,r[3]=b*E+C*I+A*P+w*rt,r[7]=b*g+C*D+A*H+w*W,r[11]=b*M+C*z+A*J+w*Q,r[15]=b*F+C*q+A*k+w*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],h=t[10],m=t[14],x=t[3],S=t[7],f=t[11],d=t[15],b=l*m-c*h,C=o*m-c*p,A=o*h-l*p,w=a*m-c*u,E=a*h-l*u,g=a*p-o*u;return e*(S*b-f*C+d*A)-n*(x*b-f*w+d*E)+s*(x*C-S*w+d*g)-r*(x*A-S*E+f*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],h=t[10],m=t[11],x=t[12],S=t[13],f=t[14],d=t[15],b=e*o-n*a,C=e*l-s*a,A=e*c-r*a,w=n*l-s*o,E=n*c-r*o,g=s*c-r*l,M=u*S-p*x,F=u*f-h*x,I=u*d-m*x,D=p*f-h*S,z=p*d-m*S,q=h*d-m*f,P=b*q-C*z+A*D+w*I-E*F+g*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(o*q-l*z+c*D)*H,t[1]=(s*z-n*q-r*D)*H,t[2]=(S*g-f*E+d*w)*H,t[3]=(h*E-p*g-m*w)*H,t[4]=(l*I-a*q-c*F)*H,t[5]=(e*q-s*I+r*F)*H,t[6]=(f*A-x*g-d*C)*H,t[7]=(u*g-h*A+m*C)*H,t[8]=(a*z-o*I+c*M)*H,t[9]=(n*I-e*z-r*M)*H,t[10]=(x*E-S*A+d*b)*H,t[11]=(p*A-u*E-m*b)*H,t[12]=(o*F-a*D-l*M)*H,t[13]=(e*D-n*F+s*M)*H,t[14]=(S*C-x*w-f*b)*H,t[15]=(u*w-p*C+h*b)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,h=r*c,m=r*u,x=r*p,S=a*u,f=a*p,d=o*p,b=l*c,C=l*u,A=l*p,w=n.x,E=n.y,g=n.z;return s[0]=(1-(S+d))*w,s[1]=(m+A)*w,s[2]=(x-C)*w,s[3]=0,s[4]=(m-A)*E,s[5]=(1-(h+d))*E,s[6]=(f+b)*E,s[7]=0,s[8]=(x+C)*g,s[9]=(f-b)*g,s[10]=(1-(h+S))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ci.set(s[0],s[1],s[2]).length(),o=ci.set(s[4],s[5],s[6]).length(),l=ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),tn.copy(this);let c=1/a,u=1/o,p=1/l;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=u,tn.elements[5]*=u,tn.elements[6]*=u,tn.elements[8]*=p,tn.elements[9]*=p,tn.elements[10]*=p,e.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ze,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s),x,S;if(l)x=r/(a-r),S=a*r/(a-r);else if(o===Ze)x=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ji)x=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ze,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),h=-(e+t)/(e-t),m=-(n+s)/(n-s),x,S;if(l)x=1/(a-r),S=a/(a-r);else if(o===Ze)x=-2/(a-r),S=-(a+r)/(a-r);else if(o===ji)x=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Nr.prototype.isMatrix4=!0;var ne=Nr,ci=new B,tn=new ne,fh=new B(0,0,0),ph=new B(1,1,1),Dn=new B,Ls=new B,Ge=new B,fl=new ne,pl=new Je,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pl.setFromEuler(this),this.setFromQuaternion(pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mh=0,ml=new B,hi=new Je,vn=new ne,Ds=new B,Gi=new B,gh=new B,_h=new Je,gl=new B(1,0,0),_l=new B(0,1,0),xl=new B(0,0,1),vl={type:"added"},xh={type:"removed"},ui={type:"childadded",child:null},Oa={type:"childremoved",child:null},Oe=class i extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mh++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new zn,n=new Je,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Nt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(gl,t)}rotateY(t){return this.rotateOnAxis(_l,t)}rotateZ(t){return this.rotateOnAxis(xl,t)}translateOnAxis(t,e){return ml.copy(t).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gl,t)}translateY(t){return this.translateOnAxis(_l,t)}translateZ(t){return this.translateOnAxis(xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ds.copy(t):Ds.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(Gi,Ds,this.up):vn.lookAt(Ds,Gi,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),hi.setFromRotationMatrix(vn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vl),ui.child=t,this.dispatchEvent(ui),ui.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xh),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vl),ui.child=t,this.dispatchEvent(ui),ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,t,gh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,_h,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),h=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new B(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},vh={type:"move"},Ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let f=e.getJointPose(S,n),d=this._getHandJoint(c,S);f!==null&&(d.matrix.fromArray(f.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=f.radius),d.visible=f!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),m=.02,x=.005;c.inputState.pinching&&h>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vh)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=oh(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ba(a,r,t+1/3),this.g=Ba(a,r,t),this.b=Ba(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=gc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Wt.workingToColorSpace(Ce.copy(this),t),Math.round(Xt(Ce.r*255,0,255))*65536+Math.round(Xt(Ce.g*255,0,255))*256+Math.round(Xt(Ce.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Re){Wt.workingToColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Ns);let n=La(Nn.h,Ns.h,e),s=La(Nn.s,Ns.s,e),r=La(Nn.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new Yt;Yt.NAMES=gc;var es=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},en=new B,yn=new B,za=new B,Sn=new B,di=new B,fi=new B,yl=new B,Va=new B,ka=new B,Ga=new B,Ha=new re,Wa=new re,Xa=new re,Bn=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){en.subVectors(s,e),yn.subVectors(n,e),za.subVectors(t,e);let a=en.dot(en),o=en.dot(yn),l=en.dot(za),c=yn.dot(yn),u=yn.dot(za),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,m=(c*l-o*u)*h,x=(a*u-o*l)*h;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ha.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ha.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ha,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(t,e,n,s){return en.subVectors(n,e),yn.subVectors(t,e),en.cross(yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),en.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;di.subVectors(s,n),fi.subVectors(r,n),Va.subVectors(t,n);let l=di.dot(Va),c=fi.dot(Va);if(l<=0&&c<=0)return e.copy(n);ka.subVectors(t,s);let u=di.dot(ka),p=fi.dot(ka);if(u>=0&&p<=u)return e.copy(s);let h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(di,a);Ga.subVectors(t,r);let m=di.dot(Ga),x=fi.dot(Ga);if(x>=0&&m<=x)return e.copy(r);let S=m*c-l*x;if(S<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(fi,o);let f=u*x-m*p;if(f<=0&&p-u>=0&&m-x>=0)return yl.subVectors(r,s),o=(p-u)/(p-u+(m-x)),e.copy(s).addScaledVector(yl,o);let d=1/(f+S+h);return a=S*d,o=h*d,e.copy(n).addScaledVector(di,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hi),Fs.subVectors(this.max,Hi),pi.subVectors(t.a,Hi),mi.subVectors(t.b,Hi),gi.subVectors(t.c,Hi),Un.subVectors(mi,pi),Fn.subVectors(gi,mi),$n.subVectors(pi,gi);let e=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-$n.z,$n.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,$n.z,0,-$n.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-$n.y,$n.x,0];return!qa(e,pi,mi,gi,Fs)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,pi,mi,gi,Fs))?!1:(Os.crossVectors(Un,Fn),e=[Os.x,Os.y,Os.z],qa(e,pi,mi,gi,Fs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mn=[new B,new B,new B,new B,new B,new B,new B,new B],nn=new B,Us=new pn,pi=new B,mi=new B,gi=new B,Un=new B,Fn=new B,$n=new B,Hi=new B,Fs=new B,Os=new B,Kn=new B;function qa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);let o=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),l=t.dot(Kn),c=e.dot(Kn),u=n.dot(Kn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var de=new B,Bs=new qt,yh=0,rn=class extends fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hc,this.updateRanges=[],this.gpuType=je,this.version=0,this._normalizationScale=t!==void 0?Lo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bs.fromBufferAttribute(this,e),Bs.applyMatrix3(t),this.setXY(e,Bs.x,Bs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix3(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyMatrix4(t),this.setXYZ(e,de.x,de.y,de.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.applyNormalMatrix(t),this.setXYZ(e,de.x,de.y,de.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)de.fromBufferAttribute(this,e),de.transformDirection(t),this.setXYZ(e,de.x,de.y,de.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ch(t,this.array)}};var ns=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var is=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sh=new pn,Wi=new B,Ya=new B,Tn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wi.subVectors(t,this.center);let e=Wi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wi.copy(t.center).add(Ya)),this.expandByPoint(Wi.copy(t.center).sub(Ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mh=0,Ye=new ne,Za=new Oe,_i=new B,He=new pn,Xi=new pn,ye=new B,$e=class i extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?is:ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Za.lookAt(t),Za.updateMatrix(),this.applyMatrix4(Za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];He.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(He.min,Xi.min),He.expandByPoint(ye),ye.addVectors(He.max,Xi.max),He.expandByPoint(ye)):(He.expandByPoint(Xi.min),He.expandByPoint(Xi.max))}He.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ye.fromBufferAttribute(o,c),l&&(_i.fromBufferAttribute(t,c),ye.add(_i)),s=Math.max(s,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new B,l[F]=new B;let u=new B,p=new B,h=new B,m=new qt,x=new qt,S=new qt,f=new B,d=new B;function b(F,I,D){c[F]=c[I]=c[D]=1,u.fromBufferAttribute(n,F),p.fromBufferAttribute(n,I),h.fromBufferAttribute(n,D),m.fromBufferAttribute(r,F),x.fromBufferAttribute(r,I),S.fromBufferAttribute(r,D),p.sub(u),h.sub(u),x.sub(m),S.sub(m);let z=1/(x.x*S.y-S.x*x.y);isFinite(z)&&(f.copy(p).multiplyScalar(S.y).addScaledVector(h,-x.y).multiplyScalar(z),d.copy(h).multiplyScalar(x.x).addScaledVector(p,-S.x).multiplyScalar(z),o[F].add(f),o[I].add(f),o[D].add(f),l[F].add(d),l[I].add(d),l[D].add(d))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let F=0,I=C.length;F<I;++F){let D=C[F],z=D.start,q=D.count;for(let P=z,H=z+q;P<H;P+=3)b(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let A=new B,w=new B,E=new B,g=new B;function M(F){E.fromBufferAttribute(s,F),g.copy(E);let I=o[F];A.copy(I),A.sub(E.multiplyScalar(E.dot(I))).normalize(),w.crossVectors(g,I);let z=w.dot(l[F])<0?-1:1;a.setXYZW(F,A.x,A.y,A.z,z)}for(let F=0,I=n.count;F<I;++F)c[F]&&M(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,p=new B;if(t)for(let h=0,m=t.count;h<m;h+=3){let x=t.getX(h+0),S=t.getX(h+1),f=t.getX(h+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,f),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u),m=0,x=0;for(let S=0,f=l.length;S<f;S++){o.isInterleavedBufferAttribute?m=l[S]*o.data.stride+o.offset:m=l[S]*u;for(let d=0;d<u;d++)h[x++]=c[m++]}return new rn(h,u,p)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let h=c[u],m=t(h,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){let m=c[p];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let h=0,m=p.length;h<m;h++)u.push(p[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ja=new B,bh=new B,Ah=new Nt,sn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ja.subVectors(n,e).cross(bh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ja),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ah.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Eh=0,Vn=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Ni,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=co,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new sn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bn=new B,$a=new B,zs=new B,Vs=new B,ss=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),zs.copy(e).sub(t).normalize(),Vs.copy(this.origin).sub($a);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zs),o=Vs.dot(this.direction),l=-Vs.dot(zs),c=Vs.lengthSq(),u=Math.abs(1-a*a),p,h,m,x;if(u>0)if(p=a*l-o,h=a*o-l,x=r*u,p>=0)if(h>=-x)if(h<=x){let S=1/u;p*=S,h*=S,m=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*l)+c;else h<=-x?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+h*(h+2*l)+c):h<=x?(p=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),m=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy($a).addScaledVector(zs,h),m}intersectSphere(t,e){if(t.radius<0)return null;bn.subVectors(t.center,this.origin);let n=bn.dot(this.direction),s=bn.dot(bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,h=t.y-a.y,m=t.z-a.z,x=e.x-a.x,S=e.y-a.y,f=e.z-a.z,d=n.x-a.x,b=n.y-a.y,C=n.z-a.z,A=Math.abs(l),w=Math.abs(c),E=Math.abs(u),g,M,F,I,D,z,q,P,H,J,k,rt;if(A>=w&&A>=E?(F=l,z=p,H=x,rt=d,l>=0?(g=c,M=u,I=h,D=m,q=S,P=f,J=b,k=C):(g=u,M=c,I=m,D=h,q=f,P=S,J=C,k=b)):w>=E?(F=c,z=h,H=S,rt=b,c>=0?(g=u,M=l,I=m,D=p,q=f,P=x,J=C,k=d):(g=l,M=u,I=p,D=m,q=x,P=f,J=d,k=C)):(F=u,z=m,H=f,rt=C,u>=0?(g=l,M=c,I=p,D=h,q=x,P=S,J=d,k=b):(g=c,M=l,I=h,D=p,q=S,P=x,J=b,k=d)),F===0)return null;let W=g/F,Q=M/F,et=1/F,St=I-W*z,Pt=D-Q*z,Y=q-W*H,gt=P-Q*H,yt=J-W*rt,Ct=k-Q*rt,_t=yt*gt-Ct*Y,Lt=St*Ct-Pt*yt,ae=Y*Pt-gt*St;if(s){if(_t<0||Lt<0||ae<0)return null}else if((_t<0||Lt<0||ae<0)&&(_t>0||Lt>0||ae>0))return null;let Rt=_t+Lt+ae;if(Rt===0)return null;let Vt=et*(_t*z+Lt*H+ae*rt);return(Rt>0?Vt<0:Vt>0)?null:this.at(Vt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Sl=new ne,jn=new ss,ks=new Tn,Ml=new B,Gs=new B,Hs=new B,Ws=new B,Ka=new B,Xs=new B,bl=new B,qs=new B,Ae=class extends Oe{constructor(t=new $e,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Xs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(Ka.fromBufferAttribute(p,t),a?Xs.addScaledVector(Ka,u):Xs.addScaledVector(Ka.sub(e),u))}e.add(Xs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(ks.containsPoint(jn.origin)===!1&&(jn.intersectSphere(ks,Ml)===null||jn.origin.distanceToSquared(Ml)>(t.far-t.near)**2))&&(Sl.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Sl),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,S=h.length;x<S;x++){let f=h[x],d=a[f.materialIndex],b=Math.max(f.start,m.start),C=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let A=b,w=C;A<w;A+=3){let E=o.getX(A),g=o.getX(A+1),M=o.getX(A+2);s=Ys(this,d,t,n,c,u,p,E,g,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let f=x,d=S;f<d;f+=3){let b=o.getX(f),C=o.getX(f+1),A=o.getX(f+2);s=Ys(this,a,t,n,c,u,p,b,C,A),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,S=h.length;x<S;x++){let f=h[x],d=a[f.materialIndex],b=Math.max(f.start,m.start),C=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let A=b,w=C;A<w;A+=3){let E=A,g=A+1,M=A+2;s=Ys(this,d,t,n,c,u,p,E,g,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let f=x,d=S;f<d;f+=3){let b=f,C=f+1,A=f+2;s=Ys(this,a,t,n,c,u,p,b,C,A),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Th(i,t,e,n,s,r,a,o){let l;if(t.side===Be?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Wn,o),l===null)return null;qs.copy(o),qs.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qs);return c<e.near||c>e.far?null:{distance:c,point:qs.clone(),object:i}}function Ys(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Gs),i.getVertexPosition(l,Hs),i.getVertexPosition(c,Ws);let u=Th(i,t,e,n,Gs,Hs,Ws,bl);if(u){let p=new B;Bn.getBarycoord(bl,Gs,Hs,Ws,p),s&&(u.uv=Bn.getInterpolatedAttribute(s,o,l,c,p,new qt)),r&&(u.uv1=Bn.getInterpolatedAttribute(r,o,l,c,p,new qt)),a&&(u.normal=Bn.getInterpolatedAttribute(a,o,l,c,p,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new B,materialIndex:0};Bn.getNormal(Gs,Hs,Ws,h.normal),u.face=h,u.barycoord=p}return u}var rs=class extends Pe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Se,u=Se,p,h){super(null,a,o,l,c,u,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var as=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xi=new ne,Al=new ne,Zs=[],El=new pn,wh=new ne,qi=new Ae,Yi=new Tn,os=class extends Ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new as(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xi),El.copy(t.boundingBox).applyMatrix4(xi),this.boundingBox.union(El)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xi),Yi.copy(t.boundingSphere).applyMatrix4(xi),this.boundingSphere.union(Yi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qi.geometry=this.geometry,qi.material=this.material,qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(n),t.ray.intersectsSphere(Yi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xi),Al.multiplyMatrices(n,xi),qi.matrixWorld=Al,qi.raycast(t,Zs);for(let a=0,o=Zs.length;a<o;a++){let l=Zs[a];l.instanceId=r,l.object=this,e.push(l)}Zs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new as(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,Hr,je));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qn=new Tn,Ch=new qt(.5,.5),Js=new B,ei=class{constructor(t=new sn,e=new sn,n=new sn,s=new sn,r=new sn,a=new sn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ze,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],h=r[6],m=r[7],x=r[8],S=r[9],f=r[10],d=r[11],b=r[12],C=r[13],A=r[14],w=r[15];if(s[0].setComponents(c-a,m-u,d-x,w-b).normalize(),s[1].setComponents(c+a,m+u,d+x,w+b).normalize(),s[2].setComponents(c+o,m+p,d+S,w+C).normalize(),s[3].setComponents(c-o,m-p,d-S,w-C).normalize(),n)s[4].setComponents(l,h,f,A).normalize(),s[5].setComponents(c-l,m-h,d-f,w-A).normalize();else if(s[4].setComponents(c-l,m-h,d-f,w-A).normalize(),e===Ze)s[5].setComponents(c+l,m+h,d+f,w+A).normalize();else if(e===ji)s[5].setComponents(l,h,f,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){Qn.center.set(0,0,0);let e=Ch.distanceTo(t.center);return Qn.radius=.7071067811865476+e,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Js.x=s.normal.x>0?t.max.x:t.min.x,Js.y=s.normal.y>0?t.max.y:t.min.y,Js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tl=new ne,xr=class i{constructor(){this.coordinateSystem=Ze,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ei),n[s].setFromProjectionMatrix(Tl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ei),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ni=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wl=new ne,no=new ss,$s=new Tn,Ks=new B,Ri=class extends Oe{constructor(t=new $e,e=new ni){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),$s.radius+=r,t.ray.intersectsSphere($s)===!1)return;wl.copy(s).invert(),no.copy(t.ray).applyMatrix4(wl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let x=h,S=m;x<S;x++){let f=c.getX(x);Ks.fromBufferAttribute(p,f),Cl(Ks,f,l,s,t,e,this)}}else{let h=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let x=h,S=m;x<S;x++)Ks.fromBufferAttribute(p,x),Cl(Ks,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cl(i,t,e,n,s,r,a){let o=no.distanceSqToPoint(i);if(o<e){let l=new B;no.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ls=class extends Pe{constructor(t=[],e=ri,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cs=class extends Pe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wn=class extends Pe{constructor(t,e,n=on,s,r,a,o=Se,l=Se,c,u=En,p=1){if(u!==En&&u!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hs=class extends wn{constructor(t,e=on,n=ri,s,r,a=Se,o=Se,l,c=En){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},us=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Pi=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],h=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(p,2));function x(S,f,d,b,C,A,w,E,g,M,F){let I=A/g,D=w/M,z=A/2,q=w/2,P=E/2,H=g+1,J=M+1,k=0,rt=0,W=new B;for(let Q=0;Q<J;Q++){let et=Q*D-q;for(let St=0;St<H;St++){let Pt=St*I-z;W[S]=Pt*b,W[f]=et*C,W[d]=P,c.push(W.x,W.y,W.z),W[S]=0,W[f]=0,W[d]=E>0?1:-1,u.push(W.x,W.y,W.z),p.push(St/g),p.push(1-Q/M),k+=1}}for(let Q=0;Q<M;Q++)for(let et=0;et<g;et++){let St=h+et+H*Q,Pt=h+et+H*(Q+1),Y=h+(et+1)+H*(Q+1),gt=h+(et+1)+H*Q;l.push(St,Pt,gt),l.push(Pt,Y,gt),rt+=6}o.addGroup(m,rt,F),m+=rt,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var an=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=t/o,h=e/l,m=[],x=[],S=[],f=[];for(let d=0;d<u;d++){let b=d*h-a;for(let C=0;C<c;C++){let A=C*p-r;x.push(A,-b,0),S.push(0,0,1),f.push(C/o),f.push(1-d/l)}}for(let d=0;d<l;d++)for(let b=0;b<o;b++){let C=b+c*d,A=b+c*(d+1),w=b+1+c*(d+1),E=b+1+c*d;m.push(C,A,E),m.push(A,w,E)}this.setIndex(m),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(S,3)),this.setAttribute("uv",new be(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Rl(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=oi(i[e]);for(let s in n)t[s]=n[s]}return t}function Rl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Do(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var _c={clone:oi,merge:Ie},Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oi(t.uniforms),this.uniformsGroups=Rh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ne().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},vr=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yr=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sr=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function js(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var kn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mr=class extends kn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qa,endingEnd:Qa}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case to:r=t,o=2*e-n;break;case eo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case to:a=t,l=2*n-e;break;case eo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),S=x*x,f=S*x,d=-h*f+2*h*S-h*x,b=(1+h)*f+(-1.5-2*h)*S+(-.5+h)*x+1,C=(-1-m)*f+(1.5+m)*S+.5*x,A=m*f-m*S;for(let w=0;w!==o;++w)r[w]=d*a[u+w]+b*a[c+w]+C*a[l+w]+A*a[p+w];return r}},br=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),p=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*u;return r}},Ar=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Er=class extends kn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let x=(n-e)/(s-e),S=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*S+a[l+f]*x;return r}let h=o*2,m=t-1;for(let x=0;x!==o;++x){let S=a[c+x],f=a[l+x],d=m*h+x*2,b=p[d],C=p[d+1],A=t*h+x*2,w=u[A],E=u[A+1],g=Dh(n,e,b,w,s);r[x]=xc(g,S,C,E,f)}return r}};function xc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dh(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=xc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Lh(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xe=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vi(e,this.TimeBufferType),this.values=vi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vi(t.times,Array),values:vi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),js(t.settings)&&(n.settings={inTangents:vi(t.settings.inTangents,Array),outTangents:vi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ar(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new br(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Er(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ji:e=this.InterpolantFactoryMethodDiscrete;break;case fr:e=this.InterpolantFactoryMethodLinear;break;case er:e=this.InterpolantFactoryMethodSmooth;break;case ja:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ji;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return er;case this.InterpolantFactoryMethodBezier:return ja}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;js(this.settings)&&(Pl(this.settings.inTangents,t),Pl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;js(this.settings)&&(Il(this.settings.inTangents,t),Il(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ah(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===er,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,h=p-n,m=p+n;for(let x=0;x!==n;++x){let S=e[p+x];if(S!==e[h+x]||S!==e[m+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,h=a*n;for(let m=0;m!==n;++m)e[h+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,js(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Il(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xe.prototype.ValueTypeName="";Xe.prototype.TimeBufferType=Float32Array;Xe.prototype.ValueBufferType=Float32Array;Xe.prototype.DefaultInterpolation=fr;var Gn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Gn.prototype.ValueTypeName="bool";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Ji;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Tr.prototype.ValueTypeName="color";var wr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};wr.prototype.ValueTypeName="number";var Cr=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},ds=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Cr(this.times,this.values,this.getValueSize(),t)}};ds.prototype.ValueTypeName="quaternion";ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Hn=class extends Xe{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="string";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Ji;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends Xe{constructor(t,e,n,s){super(t,e,n,s)}};Rr.prototype.ValueTypeName="vector";var ir={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Ll(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Ll(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ll(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Pr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=c.length;p<h;p+=2){let m=c[p],x=c[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vc=new Pr,Ii=class{constructor(t){this.manager=t!==void 0?t:vc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi=new WeakMap,Ir=class extends Ii{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ir.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=yi.get(a);p===void 0&&(p=[],yi.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=Ei("img");function l(){u(),e&&e(this);let p=yi.get(this)||[];for(let h=0;h<p.length;h++){let m=p[h];m.onLoad&&m.onLoad(this)}yi.delete(this),r.manager.itemEnd(t)}function c(p){u(),s&&s(p),ir.remove(`image:${t}`);let h=yi.get(this)||[];for(let m=0;m<h.length;m++){let x=h[m];x.onError&&x.onError(p)}yi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ir.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var fs=class extends Ii{constructor(t){super(t)}load(t,e,n,s){let r=new Pe,a=new Ir(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Qs=new B,tr=new Je,hn=new B,ps=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Ze,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qs,tr,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,tr,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Qs,tr,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,tr,hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},On=new B,Dl=new qt,Nl=new qt,Ue=class extends ps{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Dl,Nl),e.subVectors(Nl,Dl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lr=class extends ps{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Si=-90,Mi=1,Li=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Si,Mi,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Si,Mi,t,e);r.layers=this.layers,this.add(r);let a=new Ue(Si,Mi,t,e);a.layers=this.layers,this.add(a);let o=new Ue(Si,Mi,t,e);o.layers=this.layers,this.add(o);let l=new Ue(Si,Mi,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Si,Mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ze)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,h,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Dr=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ms=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Nh.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Nh(){this._document.hidden===!1&&this.reset()}var No="\\[\\]\\.:\\/",Uh=new RegExp("["+No+"]","g"),Uo="[^"+No+"]",Fh="[^"+No.replace("\\.","")+"]",Oh=/((?:WC+[\/:])*)/.source.replace("WC",Uo),Bh=/(WCOD+)?/.source.replace("WCOD",Fh),zh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uo),Vh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uo),kh=new RegExp("^"+Oh+Bh+zh+Vh+"$"),Gh=["material","materials","bones","map"],io=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uh,"")}static parseTrackName(t){let e=kh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=io;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nm=new Float32Array(1);var ko=class ko{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ko.prototype.isMatrix2=!0;var so=ko;function Fo(i,t,e,n){let s=Hh(n);switch(e){case Ao:return i*t;case Hr:return i*t/s.components*s.byteLength;case Wr:return i*t/s.components*s.byteLength;case Xn:return i*t*2/s.components*s.byteLength;case Xr:return i*t*2/s.components*s.byteLength;case Eo:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case qr:return i*t*4/s.components*s.byteLength;case vs:case ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ss:case Ms:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:case $r:return Math.max(i,16)*Math.max(t,8)/4;case Yr:case Jr:return Math.max(i,8)*Math.max(t,8)/2;case Kr:case jr:case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case bs:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case xa:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ya:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case As:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hh(i){switch(i){case qe:case yo:return{byteLength:1,components:1};case Oi:case So:case ln:return{byteLength:2,components:1};case kr:case Gr:return{byteLength:2,components:4};case on:case Vr:case je:return{byteLength:4,components:1};case Mo:case bo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function kc(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Xh(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<p.length;m++){let x=p[h],S=p[m];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++h,p[h]=S)}p.length=h+1;for(let m=0,x=p.length;m<x;m++){let S=p[m];i.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yh=`#ifdef USE_ALPHAHASH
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
#endif`,Zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$h=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jh=`#ifdef USE_AOMAP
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
#endif`,Qh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tu=`#ifdef USE_BATCHING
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
#endif`,eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,su=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ru=`#ifdef USE_IRIDESCENCE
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
#endif`,au=`#ifdef USE_BUMPMAP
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
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mu=`#define PI 3.141592653589793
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
} // validated`,gu=`vec3 transformedNormal = objectNormal;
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
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Su="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,Cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ru=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lu=`#ifdef USE_GRADIENTMAP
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
}`,Du=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ou=`#ifdef USE_ENVMAP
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
#endif`,Bu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gu=`PhysicalMaterial material;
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
#endif`,Hu=`uniform sampler2D dfgLUT;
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
}`,Wu=`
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
#endif`,Xu=`#if defined( RE_IndirectDiffuse )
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
#endif`,qu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$u=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ku=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ju=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,td=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ed=`#if defined( USE_POINTS_UV )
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
#endif`,nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rd=`#if defined( USE_MORPHCOLORS )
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
#endif`,ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`#ifdef USE_MORPHTARGETS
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
#endif`,ld=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pd=`#ifdef USE_NORMALMAP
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
#endif`,md=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Md=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ed=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Td=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pd=`float getShadowMask() {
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
}`,Id=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ld=`#ifdef USE_SKINNING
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
#endif`,Dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Ud=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Od=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qd=`uniform sampler2D t2D;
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
}`,Yd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zd=`uniform float backgroundBlurriness;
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$d=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`#include <common>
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
}`,jd=`#if DEPTH_PACKING == 3200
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
}`,Qd=`#define DISTANCE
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
}`,tf=`#define DISTANCE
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`uniform float scale;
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
}`,rf=`uniform vec3 diffuse;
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
}`,af=`#include <common>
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
}`,of=`uniform vec3 diffuse;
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
}`,lf=`#define LAMBERT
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
}`,cf=`#define LAMBERT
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
}`,hf=`#define MATCAP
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
}`,uf=`#define MATCAP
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
}`,df=`#define NORMAL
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
}`,ff=`#define NORMAL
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
}`,pf=`#define PHONG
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
}`,mf=`#define PHONG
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
}`,gf=`#define STANDARD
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
}`,_f=`#define STANDARD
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
}`,xf=`#define TOON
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
}`,vf=`#define TOON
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
}`,yf=`uniform float size;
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
}`,Sf=`uniform vec3 diffuse;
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
}`,Mf=`#include <common>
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
}`,bf=`uniform vec3 color;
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
}`,Af=`uniform float rotation;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:qh,alphahash_pars_fragment:Yh,alphamap_fragment:Zh,alphamap_pars_fragment:Jh,alphatest_fragment:$h,alphatest_pars_fragment:Kh,aomap_fragment:jh,aomap_pars_fragment:Qh,batching_pars_vertex:tu,batching_vertex:eu,begin_vertex:nu,beginnormal_vertex:iu,bsdfs:su,iridescence_fragment:ru,bumpmap_pars_fragment:au,clipping_planes_fragment:ou,clipping_planes_pars_fragment:lu,clipping_planes_pars_vertex:cu,clipping_planes_vertex:hu,color_fragment:uu,color_pars_fragment:du,color_pars_vertex:fu,color_vertex:pu,common:mu,defaultnormal_vertex:gu,displacementmap_pars_vertex:_u,displacementmap_vertex:xu,emissivemap_fragment:vu,emissivemap_pars_fragment:yu,colorspace_fragment:Su,colorspace_pars_fragment:Mu,envmap_fragment:bu,envmap_common_pars_fragment:Au,envmap_pars_fragment:Eu,envmap_pars_vertex:Tu,envmap_physical_pars_fragment:Ou,envmap_vertex:wu,fog_vertex:Cu,fog_pars_vertex:Ru,fog_fragment:Pu,fog_pars_fragment:Iu,gradientmap_pars_fragment:Lu,lightmap_pars_fragment:Du,lights_lambert_fragment:Nu,lights_lambert_pars_fragment:Uu,lights_pars_begin:Fu,lights_toon_fragment:Bu,lights_toon_pars_fragment:zu,lights_phong_fragment:Vu,lights_phong_pars_fragment:ku,lights_physical_fragment:Gu,lights_physical_pars_fragment:Hu,lights_fragment_begin:Wu,lights_fragment_maps:Xu,lights_fragment_end:qu,lightprobes_pars_fragment:Yu,logdepthbuf_fragment:Zu,logdepthbuf_pars_fragment:Ju,logdepthbuf_pars_vertex:$u,logdepthbuf_vertex:Ku,map_fragment:ju,map_pars_fragment:Qu,map_particle_fragment:td,map_particle_pars_fragment:ed,metalnessmap_fragment:nd,metalnessmap_pars_fragment:id,morphinstance_vertex:sd,morphcolor_vertex:rd,morphnormal_vertex:ad,morphtarget_pars_vertex:od,morphtarget_vertex:ld,normal_fragment_begin:cd,normal_fragment_maps:hd,normal_pars_fragment:ud,normal_pars_vertex:dd,normal_vertex:fd,normalmap_pars_fragment:pd,clearcoat_normal_fragment_begin:md,clearcoat_normal_fragment_maps:gd,clearcoat_pars_fragment:_d,iridescence_pars_fragment:xd,opaque_fragment:vd,packing:yd,premultiplied_alpha_fragment:Sd,project_vertex:Md,dithering_fragment:bd,dithering_pars_fragment:Ad,roughnessmap_fragment:Ed,roughnessmap_pars_fragment:Td,shadowmap_pars_fragment:wd,shadowmap_pars_vertex:Cd,shadowmap_vertex:Rd,shadowmask_pars_fragment:Pd,skinbase_vertex:Id,skinning_pars_vertex:Ld,skinning_vertex:Dd,skinnormal_vertex:Nd,specularmap_fragment:Ud,specularmap_pars_fragment:Fd,tonemapping_fragment:Od,tonemapping_pars_fragment:Bd,transmission_fragment:zd,transmission_pars_fragment:Vd,uv_pars_fragment:kd,uv_pars_vertex:Gd,uv_vertex:Hd,worldpos_vertex:Wd,background_vert:Xd,background_frag:qd,backgroundCube_vert:Yd,backgroundCube_frag:Zd,cube_vert:Jd,cube_frag:$d,depth_vert:Kd,depth_frag:jd,distance_vert:Qd,distance_frag:tf,equirect_vert:ef,equirect_frag:nf,linedashed_vert:sf,linedashed_frag:rf,meshbasic_vert:af,meshbasic_frag:of,meshlambert_vert:lf,meshlambert_frag:cf,meshmatcap_vert:hf,meshmatcap_frag:uf,meshnormal_vert:df,meshnormal_frag:ff,meshphong_vert:pf,meshphong_frag:mf,meshphysical_vert:gf,meshphysical_frag:_f,meshtoon_vert:xf,meshtoon_frag:vf,points_vert:yf,points_frag:Sf,shadow_vert:Mf,shadow_frag:bf,sprite_vert:Af,sprite_frag:Ef},xt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},_n={basic:{uniforms:Ie([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ie([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ie([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ie([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ie([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ie([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ie([xt.points,xt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ie([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ie([xt.common,xt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ie([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ie([xt.sprite,xt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Ie([xt.common,xt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Ie([xt.lights,xt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};_n.physical={uniforms:Ie([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var ba={r:0,b:0,g:0},Tf=new ne,Gc=new Nt;Gc.set(-1,0,0,0,1,0,0,0,1);function wf(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,u=null,p=0,h=null;function m(b){let C=b.isScene===!0?b.background:null;if(C&&C.isTexture){let A=b.backgroundBlurriness>0;C=t.get(C,A)}return C}function x(b){let C=!1,A=m(b);A===null?f(a,o):A&&A.isColor&&(f(A,1),C=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(b,C){let A=m(C);A&&A.isCubeTexture?(c===void 0&&(c=new Ae(new Pi(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:oi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tf.makeRotationFromEuler(C.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gc),c.material.toneMapped=Wt.getTransfer(A.colorSpace)!==Kt,(u!==A||p!==A.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,p=A.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ae(new an(2,2),new Ve({name:"BackgroundMaterial",uniforms:oi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(A.colorSpace)!==Kt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||p!==A.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,p=A.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function f(b,C){b.getRGB(ba,Do(i)),e.buffers.color.setClear(ba.r,ba.g,ba.b,C,r)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,C=1){a.set(b),o=C,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,f(a,o)},render:x,addToRenderList:S,dispose:d}}function Cf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(D,z,q,P,H){let J=!1,k=p(D,P,q,z);r!==k&&(r=k,c(r.object)),J=m(D,P,q,H),J&&x(D,P,q,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,A(D,z,q,P),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function p(D,z,q,P){let H=P.wireframe===!0,J=n[z.id];J===void 0&&(J={},n[z.id]=J);let k=D.isInstancedMesh===!0?D.id:0,rt=J[k];rt===void 0&&(rt={},J[k]=rt);let W=rt[q.id];W===void 0&&(W={},rt[q.id]=W);let Q=W[H];return Q===void 0&&(Q=h(l()),W[H]=Q),Q}function h(D){let z=[],q=[],P=[];for(let H=0;H<e;H++)z[H]=0,q[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:q,attributeDivisors:P,object:D,attributes:{},index:null}}function m(D,z,q,P){let H=r.attributes,J=z.attributes,k=0,rt=q.getAttributes();for(let W in rt)if(rt[W].location>=0){let et=H[W],St=J[W];if(St===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),et===void 0||et.attribute!==St||St&&et.data!==St.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function x(D,z,q,P){let H={},J=z.attributes,k=0,rt=q.getAttributes();for(let W in rt)if(rt[W].location>=0){let et=J[W];et===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let St={};St.attribute=et,et&&et.data&&(St.data=et.data),H[W]=St,k++}r.attributes=H,r.attributesNum=k,r.index=P}function S(){let D=r.newAttributes;for(let z=0,q=D.length;z<q;z++)D[z]=0}function f(D){d(D,0)}function d(D,z){let q=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;q[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),H[D]!==z&&(i.vertexAttribDivisor(D,z),H[D]=z)}function b(){let D=r.newAttributes,z=r.enabledAttributes;for(let q=0,P=z.length;q<P;q++)z[q]!==D[q]&&(i.disableVertexAttribArray(q),z[q]=0)}function C(D,z,q,P,H,J,k){k===!0?i.vertexAttribIPointer(D,z,q,H,J):i.vertexAttribPointer(D,z,q,P,H,J)}function A(D,z,q,P){S();let H=P.attributes,J=q.getAttributes(),k=z.defaultAttributeValues;for(let rt in J){let W=J[rt];if(W.location>=0){let Q=H[rt];if(Q===void 0&&(rt==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),rt==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),Q!==void 0){let et=Q.normalized,St=Q.itemSize,Pt=t.get(Q);if(Pt===void 0)continue;let Y=Pt.buffer,gt=Pt.type,yt=Pt.bytesPerElement,Ct=gt===i.INT||gt===i.UNSIGNED_INT||Q.gpuType===Vr;if(Q.isInterleavedBufferAttribute){let _t=Q.data,Lt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ae=Q.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)d(W.location+Rt,_t.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)f(W.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Rt=0;Rt<W.locationSize;Rt++)C(W.location+Rt,St/W.locationSize,gt,et,Lt*yt,(ae+St/W.locationSize*Rt)*yt,Ct)}else{if(Q.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)d(W.location+_t,Q.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _t=0;_t<W.locationSize;_t++)f(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _t=0;_t<W.locationSize;_t++)C(W.location+_t,St/W.locationSize,gt,et,St*yt,St/W.locationSize*_t*yt,Ct)}}else if(k!==void 0){let et=k[rt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(W.location,et);break;case 3:i.vertexAttrib3fv(W.location,et);break;case 4:i.vertexAttrib4fv(W.location,et);break;default:i.vertexAttrib1fv(W.location,et)}}}}b()}function w(){F();for(let D in n){let z=n[D];for(let q in z){let P=z[q];for(let H in P){let J=P[H];for(let k in J)u(J[k].object),delete J[k];delete P[H]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let z=n[D.id];for(let q in z){let P=z[q];for(let H in P){let J=P[H];for(let k in J)u(J[k].object),delete J[k];delete P[H]}}delete n[D.id]}function g(D){for(let z in n){let q=n[z];for(let P in q){let H=q[P];if(H[D.id]===void 0)continue;let J=H[D.id];for(let k in J)u(J[k].object),delete J[k];delete H[D.id]}}}function M(D){for(let z in n){let q=n[z],P=D.isInstancedMesh===!0?D.id:0,H=q[P];if(H!==void 0){for(let J in H){let k=H[J];for(let rt in k)u(k[rt].object),delete k[rt];delete H[J]}delete q[P],Object.keys(q).length===0&&delete n[z]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:f,disableUnusedAttributes:b}}function Rf(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==cn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==qe&&g!==je&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(It("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:f,maxAttributes:d,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:A,maxSamples:w,samples:E}}function If(i){let t=this,e=null,n=0,s=!1,r=!1,a=new sn,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let m=p.length!==0||h||n!==0||s;return s=h,n=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=u(p,h,0)},this.setState=function(p,h,m){let x=p.clippingPlanes,S=p.clipIntersection,f=p.clipShadows,d=i.get(p);if(!s||x===null||x.length===0||r&&!f)r?u(null):c();else{let b=r?0:n,C=b*4,A=d.clippingState||null;l.value=A,A=u(x,h,C,m);for(let w=0;w!==C;++w)A[w]=e[w];d.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,h,m,x){let S=p!==null?p.length:0,f=null;if(S!==0){if(f=l.value,x!==!0||f===null){let d=m+S*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<d)&&(f=new Float32Array(d));for(let C=0,A=m;C!==S;++C,A+=4)a.copy(p[C]).applyMatrix4(b,o),a.normal.toArray(f,A),f[A+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,f}}var Cs=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ls(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:ii});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Fe),new Li(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yc=256,Lf=3,Df=20,Hc=256,Wc=16,Nf=3,Uf=new B,Ff=new Yt,Ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Li(1,10,null),this._boxMesh=new Ae(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Uf}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Ff));let f=new Li(n,s,u);return f.position.copy(o),f.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=x,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yc,mc(t))}_fromTexture(t,e){t.mapping===ri||t.mapping===Fi?this._setSize(t.image.length===0?yc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sc(t,!1,!1),n=Math.log2(t)-Lf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ri||t.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=bc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Of(),this._integrationMaterial=Bf());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Nf)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Hc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zf());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Sc(i,t,e){return new Cs(i,{minFilter:Cn,generateMipmaps:t,type:ln,colorSpace:$i,depthBuffer:e})}function Rs(i,t,e){return new Ve({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Be,blending:ii,depthTest:!1,depthWrite:!1})}function Of(){return Rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hc}u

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
	`)}function Bf(){return Rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wc}},`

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
	`)}function zf(){return Rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Df}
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
	`)}function Mc(){return Rs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bc(){return Rs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vf(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Or||m===Br)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let S=new Cs(x.height);return S.fromEquirectangularTexture(i,h),t.set(h,S),h.addEventListener("dispose",c),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,x=m===Or||m===Br,S=m===ri||m===Fi;if(x||S){let f=e.get(h),d=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Ea(i)),f=x?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),f.texture;if(f!==void 0)return f.texture;{let b=h.image;return x&&b&&b.height>0||S&&b&&l(b)?(n===null&&(n=new Ea(i)),f=x?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,e.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,m){return m===Or?h.mapping=ri:m===Br&&(h.mapping=Fi),h}function l(h){let m=0,x=6;for(let S=0;S<x;S++)h[S]!==void 0&&m++;return m===x}function c(h){let m=h.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function kf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zi("WebGLRenderer: "+n+" extension not supported."),s}}}function Gf(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let f in x.attributes)t.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let S=r.get(x);S&&(t.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function u(x){let S=x.attributes;for(let f in S)t.update(S[f],i.ARRAY_BUFFER)}function p(x){let S=x.index,f=x.attributes.position,d=0;if(f===void 0)return;let b=S!==null?S.array.length:f.array.length/3-1,C=f.count>=65535?is:ns,A=new C(Math.ceil(b/3)*6,1),w=A.array;if(S!==null){let g=S.array;d=S.version;for(let M=0,F=0;M<b;M+=3){let I=g[M+0],D=g[M+1],z=g[M+2];w[F++]=I,w[F++]=D,w[F++]=D,w[F++]=z,w[F++]=z,w[F++]=I}}else{d=f.version;for(let g=0,M=0;g<b;g+=3){let F=g+0,I=g+1,D=g+2;w[M++]=F,w[M++]=I,w[M++]=I,w[M++]=D,w[M++]=D,w[M++]=F}}A.version=d;let E=r.get(x);E&&t.remove(E),r.set(x,A)}function h(x){let S=r.get(x);if(S){let f=x.index;f!==null&&S.version<f.version&&p(x)}else p(x);return r.get(x)}function m(){for(let x in s){let S=s[x].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function Hf(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*a),e.update(h,n,1)}function c(p,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,p*a,m),e.update(h,n,m))}function u(p,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,m);let S=0;for(let f=0;f<m;f++)S+=h[f];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Wf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Xf(i,t,e){let n=new WeakMap,s=new re;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==p){let F=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],C=0;m===!0&&(C=1),x===!0&&(C=2),S===!0&&(C=3);let A=o.attributes.position.count*C,w=1;A>t.maxTextureSize&&(w=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let E=new Float32Array(A*w*4*p),g=new Qi(E,A,w,p);g.type=je,g.needsUpdate=!0;let M=C*4;for(let I=0;I<p;I++){let D=f[I],z=d[I],q=b[I],P=A*w*4*I;for(let H=0;H<D.count;H++){let J=H*M;m===!0&&(s.fromBufferAttribute(D,H),E[P+J+0]=s.x,E[P+J+1]=s.y,E[P+J+2]=s.z,E[P+J+3]=0),x===!0&&(s.fromBufferAttribute(z,H),E[P+J+4]=s.x,E[P+J+5]=s.y,E[P+J+6]=s.z,E[P+J+7]=0),S===!0&&(s.fromBufferAttribute(q,H),E[P+J+8]=s.x,E[P+J+9]=s.y,E[P+J+10]=s.z,E[P+J+11]=q.itemSize===4?s.w:1)}}h={count:p,texture:g,size:new qt(A,w)},n.set(o,h),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function qf(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Yf={[uo]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[_o]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function Zf(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new $e;u.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new be([0,2,0,0,2,0],2));let p=new vr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ae(u,p),m=new Lr(-1,1,1,-1,0,1),x=null,S=null,f=!1,d,b=null,C=[],A=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let g=0;g<C.length;g++){let M=C[g];M.setSize&&M.setSize(w,E)}},this.setEffects=function(w){C=w,A=C.length>0&&C[0].isRenderPass===!0;let E=a.width,g=a.height;C.length>0&&o===null&&(o=new We(E,g,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new We(E,g,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&C.some(F=>F.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new wn(E,g),r===!0&&(c.format=Rn,c.type=ai)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let F=0;F<C.length;F++){let I=C[F];I.setSize&&I.setSize(E,g),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,E){if(f||w.toneMapping===mn&&C.length===0)return!1;if(b=E,E!==null){let g=E.width,M=E.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return A===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=mn,!0},this.hasRenderPass=function(){return A},this.end=function(w,E){w.toneMapping=d,f=!0;let g=a,M=o;for(let F=0;F<C.length;F++){let I=C[F];I.enabled!==!1&&(I.render(w,M,g,E),I.needsSwap!==!1&&(g=M,M=M===o?l:o))}if(x!==w.outputColorSpace||S!==w.toneMapping){x=w.outputColorSpace,S=w.toneMapping,p.defines={},Wt.getTransfer(x)===Kt&&(p.defines.SRGB_TRANSFER="");let F=Yf[S];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(b),w.render(h,m),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var Xc=new Pe,qc=new wn(1,1),Yc=new hs(1),Zc=new Qi,Jc=new _r,$c=new ls,Ac=[],Ec=[],Tc=new Float32Array(16),wc=new Float32Array(9),Cc=new Float32Array(4);function zi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ac[s];if(r===void 0&&(r=new Float32Array(s),Ac[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wa(i,t){let e=Ec[t];e===void 0&&(e=new Int32Array(t),Ec[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $f(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function Kf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function jf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Qf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Cc.set(n),i.uniformMatrix2fv(this.addr,!1,Cc),me(e,n)}}function tp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;wc.set(n),i.uniformMatrix3fv(this.addr,!1,wc),me(e,n)}}function ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Tc.set(n),i.uniformMatrix4fv(this.addr,!1,Tc),me(e,n)}}function np(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function ap(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Ca(i){return i.version===0&&(i.compareFunction=Ro,i.needsUpdate=!0),i}function hp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ca(qc):r=Xc,e.setTexture2D(t||r,s)}function up(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jc,s)}function dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ca(Yc):r=$c,e.setTextureCube(t||r,s)}function fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zc,s)}function pp(i){switch(i){case 5126:return Jf;case 35664:return $f;case 35665:return Kf;case 35666:return jf;case 35674:return Qf;case 35675:return tp;case 35676:return ep;case 5124:case 35670:return np;case 35667:case 35671:return ip;case 35668:case 35672:return sp;case 35669:case 35673:return rp;case 5125:return ap;case 36294:return op;case 36295:return lp;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return hp;case 35679:case 36299:case 36307:return up;case 35680:case 36300:case 36308:case 36293:return dp;case 36289:case 36303:case 36311:case 36292:return fp}}function mp(i,t){i.uniform1fv(this.addr,t)}function gp(i,t){let e=zi(t,this.size,2);i.uniform2fv(this.addr,e)}function _p(i,t){let e=zi(t,this.size,3);i.uniform3fv(this.addr,e)}function xp(i,t){let e=zi(t,this.size,4);i.uniform4fv(this.addr,e)}function vp(i,t){let e=zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yp(i,t){let e=zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sp(i,t){let e=zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Mp(i,t){i.uniform1iv(this.addr,t)}function bp(i,t){i.uniform2iv(this.addr,t)}function Ap(i,t){i.uniform3iv(this.addr,t)}function Ep(i,t){i.uniform4iv(this.addr,t)}function Tp(i,t){i.uniform1uiv(this.addr,t)}function wp(i,t){i.uniform2uiv(this.addr,t)}function Cp(i,t){i.uniform3uiv(this.addr,t)}function Rp(i,t){i.uniform4uiv(this.addr,t)}function Pp(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ca(qc):a=Xc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ip(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jc,r[a])}function Lp(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ca(Yc):a=$c;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dp(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);pe(n,r)||(i.uniform1iv(this.addr,r),me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zc,r[a])}function Np(i){switch(i){case 5126:return mp;case 35664:return gp;case 35665:return _p;case 35666:return xp;case 35674:return vp;case 35675:return yp;case 35676:return Sp;case 5124:case 35670:return Mp;case 35667:case 35671:return bp;case 35668:case 35672:return Ap;case 35669:case 35673:return Ep;case 5125:return Tp;case 36294:return wp;case 36295:return Cp;case 36296:return Rp;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Ip;case 35680:case 36300:case 36308:case 36293:return Lp;case 36289:case 36303:case 36311:case 36292:return Dp}}var Wo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pp(e.type)}},Xo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Np(e.type)}},qo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Go=/(\w+)(\])?(\[|\.)?/g;function Rc(i,t){i.seq.push(t),i.map[t.id]=t}function Up(i,t,e){let n=i.name,s=n.length;for(Go.lastIndex=0;;){let r=Go.exec(n),a=Go.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rc(e,c===void 0?new Wo(o,i,t):new Xo(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new qo(o),Rc(e,p)),e=p}}}var Bi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Up(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fp=37297,Op=0;function Bp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ic=new Nt;function zp(i){Wt._getMatrix(Ic,Wt.workingColorSpace,i);let t=`mat3( ${Ic.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Ki:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Bp(i.getShaderSource(t),o)}else return r}function Vp(i,t){let e=zp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kp={[uo]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[mo]:"ACESFilmic",[_o]:"AgX",[xo]:"Neutral",[go]:"Custom"};function Gp(i,t){let e=kp[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Aa=new B;function Hp(){Wt.getLuminanceCoefficients(Aa);let i=Aa.x.toFixed(4),t=Aa.y.toFixed(4),e=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ws).join(`
`)}function Xp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ws(i){return i!==""}function Dc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(Yp,Zp)}function Zp(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yo(e)}var Jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uc(i){return i.replace(Jp,$p)}function $p(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Kp={[gs]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};function jp(i){return Kp[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qp={[Fi]:"ENVMAP_MODE_REFRACTION"};function tm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qp[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var em={[ho]:"ENVMAP_BLENDING_MULTIPLY",[Ql]:"ENVMAP_BLENDING_MIX",[tc]:"ENVMAP_BLENDING_ADD"};function nm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":em[i.combine]||"ENVMAP_BLENDING_NONE"}function im(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=jp(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tm(e),p=nm(e),h=Wp(e),m=Xp(r),x=s.createProgram(),S,f,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ws).join(`
`),S.length>0&&(S+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ws).join(`
`),f.length>0&&(f+=`
`)):(S=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),f=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mn?"#define TONE_MAPPING":"",e.toneMapping!==mn?zt.tonemapping_pars_fragment:"",e.toneMapping!==mn?Gp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Vp("linearToOutputTexel",e.outputColorSpace),Hp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ws).join(`
`)),a=Yo(a),a=Dc(a,e),a=Nc(a,e),o=Yo(o),o=Dc(o,e),o=Nc(o,e),a=Uc(a),o=Uc(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,f=["#define varying in",e.glslVersion===Po?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=d+S+a,C=d+f+o,A=Pc(s,s.VERTEX_SHADER,b),w=Pc(s,s.FRAGMENT_SHADER,C);s.attachShader(x,A),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(A)||"",q=s.getShaderInfoLog(w)||"",P=D.trim(),H=z.trim(),J=q.trim(),k=!0,rt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,w);else{let W=Lc(s,A,"vertex"),Q=Lc(s,w,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+W+`
`+Q)}else P!==""?It("WebGLProgram: Program Info Log:",P):(H===""||J==="")&&(rt=!1);rt&&(I.diagnostics={runnable:k,programLog:P,vertexShader:{log:H,prefix:S},fragmentShader:{log:J,prefix:f}})}s.deleteShader(A),s.deleteShader(w),g=new Bi(s,x),M=qp(s,x)}let g;this.getUniforms=function(){return g===void 0&&E(this),g};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,Fp)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Op++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=w,this}var sm=0,Zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Jo(t),e.set(t,n)),n}},Jo=class{constructor(t){this.id=sm++,this.code=t,this.usedTimes=0}};function rm(i){return i===Xn||i===bs||i===As}function am(i,t,e,n,s,r){let a=new ts,o=new Zo,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,M,F,I,D,z){let q=I.fog,P=D.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||H,J),rt=h[g.type],W=n.precision;g.precision!==null&&(W=n.getMaxPrecision(g.precision),W!==g.precision&&It("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let Q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=Q!==void 0?Q.length:0,St=0;P.morphAttributes.position!==void 0&&(St=1),P.morphAttributes.normal!==void 0&&(St=2),P.morphAttributes.color!==void 0&&(St=3);let Pt,Y,gt,yt;if(rt){let mt=_n[rt];Pt=mt.vertexShader,Y=mt.fragmentShader}else{Pt=g.vertexShader,Y=g.fragmentShader;let mt=o.getVertexShaderStage(g),Jt=o.getFragmentShaderStage(g);o.update(g,mt,Jt),gt=mt.id,yt=Jt.id}let Ct=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Lt=D.isInstancedMesh===!0,ae=D.isBatchedMesh===!0,Rt=!!g.map,Vt=!!g.matcap,ct=!!k,Bt=ct&&k.isPMREMTexture===!0,ce=!!g.aoMap,oe=!!g.lightMap,_e=!!g.bumpMap&&g.wireframe===!1,kt=!!g.normalMap,ke=!!g.displacementMap,he=!!g.emissiveMap,fe=!!g.metalnessMap,Le=!!g.roughnessMap,De=g.anisotropy>0,L=g.clearcoat>0,ze=g.diffuseRoughness>0,Qt=g.dispersion>0,jt=g.retroreflectivity>0,ft=g.iridescence>0,le=g.sheen>0,j=g.transmission>0,at=De&&!!g.anisotropyMap,y=L&&!!g.clearcoatMap,_=L&&!!g.clearcoatNormalMap,N=L&&!!g.clearcoatRoughnessMap,nt=ze&&!!g.diffuseRoughnessMap,K=ft&&!!g.iridescenceMap,ot=ft&&!!g.iridescenceThicknessMap,ut=le&&!!g.sheenColorMap,X=le&&!!g.sheenRoughnessMap,Z=!!g.specularMap,ht=!!g.specularColorMap,T=!!g.specularIntensityMap,$=j&&!!g.transmissionMap,G=j&&!!g.thicknessMap,it=!!g.gradientMap,tt=!!g.alphaMap,lt=g.alphaTest>0,bt=!!g.alphaHash,Ot=!!g.extensions,st=mn;g.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(st=i.toneMapping);let wt=Bt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ut={shaderID:rt,shaderType:g.type,shaderName:g.name,vertexShader:Pt,fragmentShader:Y,defines:g.defines,customVertexShaderID:gt,customFragmentShaderID:yt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:ae,batchingColor:ae&&D._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&D.instanceColor!==null,instancingMorph:Lt&&D.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:Vt,envMap:ct,envMapMode:ct&&k.mapping,envMapPMREM:Bt,envMapMaxLod:Bt?wt.length-1:null,envMapSize:Bt?wt[0].width:null,aoMap:ce,lightMap:oe,bumpMap:_e,normalMap:kt,displacementMap:ke,emissiveMap:he,normalMapObjectSpace:kt&&g.normalMapType===ic,normalMapTangentSpace:kt&&g.normalMapType===To,packedNormalMap:kt&&g.normalMapType===To&&rm(g.normalMap.format),metalnessMap:fe,roughnessMap:Le,anisotropy:De,anisotropyMap:at,clearcoat:L,clearcoatMap:y,clearcoatNormalMap:_,clearcoatRoughnessMap:N,diffuseRoughness:ze,diffuseRoughnessMap:nt,dispersion:Qt,retroreflection:jt,iridescence:ft,iridescenceMap:K,iridescenceThicknessMap:ot,sheen:le,sheenColorMap:ut,sheenRoughnessMap:X,specularMap:Z,specularColorMap:ht,specularIntensityMap:T,transmission:j,transmissionMap:$,thicknessMap:G,gradientMap:it,opaque:g.transparent===!1&&g.blending===Ni&&g.alphaToCoverage===!1,alphaMap:tt,alphaTest:lt,alphaHash:bt,combine:g.combine,mapUv:Rt&&m(g.map.channel),aoMapUv:ce&&m(g.aoMap.channel),lightMapUv:oe&&m(g.lightMap.channel),bumpMapUv:_e&&m(g.bumpMap.channel),normalMapUv:kt&&m(g.normalMap.channel),displacementMapUv:ke&&m(g.displacementMap.channel),emissiveMapUv:he&&m(g.emissiveMap.channel),metalnessMapUv:fe&&m(g.metalnessMap.channel),roughnessMapUv:Le&&m(g.roughnessMap.channel),anisotropyMapUv:at&&m(g.anisotropyMap.channel),clearcoatMapUv:y&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:X&&m(g.sheenRoughnessMap.channel),specularMapUv:Z&&m(g.specularMap.channel),specularColorMapUv:ht&&m(g.specularColorMap.channel),specularIntensityMapUv:T&&m(g.specularIntensityMap.channel),transmissionMapUv:$&&m(g.transmissionMap.channel),thicknessMapUv:G&&m(g.thicknessMap.channel),alphaMapUv:tt&&m(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(kt||De),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Rt||tt),fog:!!q,useFog:g.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&kt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_t,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:St,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&Wt.getTransfer(g.map.colorSpace)===Kt,decodeVideoTextureEmissive:he&&g.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(g.emissiveMap.colorSpace)===Kt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ke,flipSided:g.side===Be,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function S(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)M.push(F),M.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(f(M,g),d(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function f(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function d(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let M=h[g.type],F;if(M){let I=_n[M];F=_c.clone(I.uniforms)}else F=g.uniforms;return F}function C(g,M){let F=u.get(M);return F!==void 0?++F.usedTimes:(F=new im(i,M,g,s),c.push(F),u.set(M,F)),F}function A(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function E(){o.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:b,acquireProgram:C,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:E}}function om(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Oc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,x,S,f,d){let b=i[t];return b===void 0?(b={id:h.id,object:h,geometry:m,material:x,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:f,group:d},i[t]=b):(b.id=h.id,b.object=h,b.geometry=m,b.material=x,b.materialVariant=a(h),b.groupOrder=S,b.renderOrder=h.renderOrder,b.z=f,b.group=d),t++,b}function l(h,m,x,S,f,d,b){b.reversedDepth===!0&&(f=-f);let C=o(h,m,x,S,f,d);x.transmission>0?n.push(C):x.transparent===!0?s.push(C):e.push(C)}function c(h,m,x,S,f,d){let b=o(h,m,x,S,f,d);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):e.unshift(b)}function u(h,m){e.length>1&&e.sort(h||lm),n.length>1&&n.sort(m||Oc),s.length>1&&s.sort(m||Oc)}function p(){for(let h=t,m=i.length;h<m;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function cm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bc,i.set(n,[a])):s>=r.length?(a=new Bc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Yt};break;case"SpotLight":e={position:new B,direction:new B,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function um(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dm=0;function fm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pm(i){let t=new hm,e=um(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new ne,a=new ne;function o(c){let u=0,p=0,h=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let m=0,x=0,S=0,f=0,d=0,b=0,C=0,A=0,w=0,E=0,g=0,M=0,F=0,I=0;c.sort(fm);for(let z=0,q=c.length;z<q;z++){let P=c[z],H=P.color,J=P.intensity,k=P.distance,rt=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Xn?rt=P.shadow.map.texture:rt=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=H.r*J,p+=H.g*J,h+=H.b*J;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],J);I++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[x]=et,n.sunShadowMap[x]=rt;let St=Q.getViewportCount();for(let Pt=0;Pt<St;Pt++)n.sunShadowMatrix[S+Pt]=Q.getMatrix(Pt),n.sunShadowCascade[S+Pt]=Q._cascadeData[Pt];S+=St,x++}n.sun[m]=W,m++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.directionalShadow[f]=et,n.directionalShadowMap[f]=rt,n.directionalShadowMatrix[f]=P.shadow.matrix,w++}n.directional[f]=W,f++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(H).multiplyScalar(J),W.distance=k,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[b]=W;let Q=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,Q.updateMatrices(P),P.castShadow&&F++),n.spotLightMatrix[b]=Q.matrix,P.castShadow){let et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,n.spotShadow[b]=et,n.spotShadowMap[b]=rt,g++}b++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(H).multiplyScalar(J),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[C]=W,C++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let Q=P.shadow,et=e.get(P);et.shadowIntensity=Q.intensity,et.shadowBias=Q.bias,et.shadowNormalBias=Q.normalBias,et.shadowRadius=Q.radius,et.shadowMapSize=Q.mapSize,et.shadowCameraNear=Q.camera.near,et.shadowCameraFar=Q.camera.far,n.pointShadow[d]=et,n.pointShadowMap[d]=rt,n.pointShadowMatrix[d]=P.shadow.matrix,E++}n.point[d]=W,d++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(J),W.groundColor.copy(P.groundColor).multiplyScalar(J),n.hemi[A]=W,A++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let D=n.hash;(D.sunLength!==m||D.directionalLength!==f||D.pointLength!==d||D.spotLength!==b||D.rectAreaLength!==C||D.hemiLength!==A||D.numSunShadows!==x||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==g||D.numSpotMaps!==M||D.numLightProbes!==I)&&(n.sun.length=m,n.directional.length=f,n.spot.length=b,n.rectArea.length=C,n.point.length=d,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-F,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,D.sunLength=m,D.directionalLength=f,D.pointLength=d,D.spotLength=b,D.rectAreaLength=C,D.hemiLength=A,D.numSunShadows=x,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=g,D.numSpotMaps=M,D.numLightProbes=I,n.version=dm++)}function l(c,u){let p=0,h=0,m=0,x=0,S=0,f=0,d=u.matrixWorldInverse;for(let b=0,C=c.length;b<C;b++){let A=c[b];if(A.isSunLight){let w=n.sun[p];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(d),p++}else if(A.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),h++}else if(A.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),x++}else if(A.isRectAreaLight){let w=n.rectArea[S];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(d),a.identity(),r.copy(A.matrixWorld),r.premultiply(d),a.extractRotation(r),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),S++}else if(A.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(A.matrixWorld),w.position.applyMatrix4(d),m++}else if(A.isHemisphereLight){let w=n.hemi[f];w.direction.setFromMatrixPosition(A.matrixWorld),w.direction.transformDirection(d),f++}}}return{setup:o,setupView:l,state:n}}function zc(i){let t=new pm(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new zc(i),t.set(s,[o])):r>=a.length?(o=new zc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var gm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_m=`uniform sampler2D shadow_pass;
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
}`,xm=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],vm=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Vc=new ne,Ts=new B,Ho=new B;function ym(i,t,e){let n=new ei,s=new qt,r=new qt,a=new re,o=new yr,l=new Sr,c={},u=e.maxTextureSize,p={[Wn]:Be,[Be]:Wn,[Ke]:Ke},h=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:gm,fragmentShader:_m}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new $e;x.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ae(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gs;let d=this.type;this.render=function(E,g,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Ol&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=gs);let F=i.getRenderTarget(),I=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ii),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let q=d!==this.type;q&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=E.length;P<H;P++){let J=E[P],k=J.shadow;if(k===void 0){It("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let rt=k.getFrameExtents();s.multiply(rt),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||q===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Di){if(J.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new We(s.x,s.y,{format:Xn,type:ln,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new wn(s.x,s.y,je),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=En,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Se,k.map.depthTexture.magFilter=Se}else J.isPointLight?(k.map=new Cs(s.x),k.map.depthTexture=new hs(s.x,on)):(k.map=new We(s.x,s.y),k.map.depthTexture=new wn(s.x,s.y,on)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=En,this.type===gs?(k.map.depthTexture.compareFunction=W?Co:wo,k.map.depthTexture.minFilter=Fe,k.map.depthTexture.magFilter=Fe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Se,k.map.depthTexture.magFilter=Se);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,M);let et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let St=0;St<Q;St++){let Pt=k.getCamera(St);if(J.isPointLight){let Y=k.camera,gt=k.matrix,yt=J.distance||Y.far;yt!==Y.far&&(Y.far=yt,Y.updateProjectionMatrix()),Ts.setFromMatrixPosition(J.matrixWorld),Y.position.copy(Ts),Ho.copy(Y.position),Ho.add(xm[St]),Y.up.copy(vm[St]),Y.lookAt(Ho),Y.updateMatrixWorld(),gt.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Vc.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Vc,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,St),i.clear();else{St===0&&(i.setRenderTarget(k.map),i.clear());let Y=k.getViewport(St);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),z.viewport(a)}n=k.getFrustum(St),A(g,M,Pt,J,et,this.type)}k.isPointLightShadow!==!0&&this.type===Di&&b(k,M),k.needsUpdate=!1}d=this.type,f.needsUpdate=!1,i.setRenderTarget(F,I,D)};function b(E,g){let M=t.update(S);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new We(s.x,s.y,{format:Xn,type:ln}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(g,null,M,h,S,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(g,null,M,m,S,null)}function C(E,g,M,F){let I=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)I=D;else if(I=M.isPointLight===!0?l:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=I.uuid,q=g.uuid,P=c[z];P===void 0&&(P={},c[z]=P);let H=P[q];H===void 0&&(H=I.clone(),P[q]=H,g.addEventListener("dispose",w)),I=H}if(I.visible=g.visible,I.wireframe=g.wireframe,F===Di?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:p[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=i.properties.get(I);z.light=M}return I}function A(E,g,M,F,I,D){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Di)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let P=t.update(E),H=E.material;if(Array.isArray(H)){let J=P.groups;for(let k=0,rt=J.length;k<rt;k++){let W=J[k],Q=H[W.materialIndex];if(Q&&Q.visible){let et=C(E,Q,F,D);E.onBeforeShadow(i,E,g,M,P,et,W),i.renderBufferDirect(M,null,P,et,E,W),E.onAfterShadow(i,E,g,M,P,et,W)}}}else if(H.visible){let J=C(E,H,F,D);E.onBeforeShadow(i,E,g,M,P,J,null),i.renderBufferDirect(M,null,P,J,E,null),E.onAfterShadow(i,E,g,M,P,J,null)}}let q=E.children;for(let P=0,H=q.length;P<H;P++)A(q[P],g,M,F,I,D)}function w(E){E.target.removeEventListener("dispose",w);for(let M in c){let F=c[M],I=E.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Sm(i,t){function e(){let T=!1,$=new re,G=null,it=new re(0,0,0,0);return{setMask:function(tt){G!==tt&&!T&&(i.colorMask(tt,tt,tt,tt),G=tt)},setLocked:function(tt){T=tt},setClear:function(tt,lt,bt,Ot,st){st===!0&&(tt*=Ot,lt*=Ot,bt*=Ot),$.set(tt,lt,bt,Ot),it.equals($)===!1&&(i.clearColor(tt,lt,bt,Ot),it.copy($))},reset:function(){T=!1,G=null,it.set(-1,0,0,0)}}}function n(){let T=!1,$=!1,G=null,it=null,tt=null;return{setReversed:function(lt){if($!==lt){let bt=t.get("EXT_clip_control");lt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),$=lt;let Ot=tt;tt=null,this.setClear(Ot)}},getReversed:function(){return $},setTest:function(lt){lt?_t(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(lt){G!==lt&&!T&&(i.depthMask(lt),G=lt)},setFunc:function(lt){if($&&(lt=pc[lt]),it!==lt){switch(lt){case sr:i.depthFunc(i.NEVER);break;case rr:i.depthFunc(i.ALWAYS);break;case ar:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case or:i.depthFunc(i.EQUAL);break;case lr:i.depthFunc(i.GEQUAL);break;case cr:i.depthFunc(i.GREATER);break;case hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=lt}},setLocked:function(lt){T=lt},setClear:function(lt){tt!==lt&&(tt=lt,$&&(lt=1-lt),i.clearDepth(lt))},reset:function(){T=!1,G=null,it=null,tt=null,$=!1}}}function s(){let T=!1,$=null,G=null,it=null,tt=null,lt=null,bt=null,Ot=null,st=null;return{setTest:function(wt){T||(wt?_t(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(wt){$!==wt&&!T&&(i.stencilMask(wt),$=wt)},setFunc:function(wt,Ut,mt){(G!==wt||it!==Ut||tt!==mt)&&(i.stencilFunc(wt,Ut,mt),G=wt,it=Ut,tt=mt)},setOp:function(wt,Ut,mt){(lt!==wt||bt!==Ut||Ot!==mt)&&(i.stencilOp(wt,Ut,mt),lt=wt,bt=Ut,Ot=mt)},setLocked:function(wt){T=wt},setClear:function(wt){st!==wt&&(i.clearStencil(wt),st=wt)},reset:function(){T=!1,$=null,G=null,it=null,tt=null,lt=null,bt=null,Ot=null,st=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},p={},h={},m=new WeakMap,x=[],S=null,f=!1,d=null,b=null,C=null,A=null,w=null,E=null,g=null,M=new Yt(0,0,0),F=0,I=!1,D=null,z=null,q=null,P=null,H=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,rt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=rt>=1):W.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=rt>=2);let Q=null,et={},St=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Y=new re().fromArray(St),gt=new re().fromArray(Pt);function yt(T,$,G,it){let tt=new Uint8Array(4),lt=i.createTexture();i.bindTexture(T,lt),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<G;bt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,tt):i.texImage2D($+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,tt);return lt}let Ct={};Ct[i.TEXTURE_2D]=yt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Ai),_e(!1),kt(ro),_t(i.CULL_FACE),ce(ii);function _t(T){u[T]!==!0&&(i.enable(T),u[T]=!0)}function Lt(T){u[T]!==!1&&(i.disable(T),u[T]=!1)}function ae(T,$){return h[T]!==$?(i.bindFramebuffer(T,$),h[T]=$,T===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=$),T===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Rt(T,$){let G=x,it=!1;if(T){G=m.get($),G===void 0&&(G=[],m.set($,G));let tt=T.textures;if(G.length!==tt.length||G[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,bt=tt.length;lt<bt;lt++)G[lt]=i.COLOR_ATTACHMENT0+lt;G.length=tt.length,it=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,it=!0);it&&i.drawBuffers(G)}function Vt(T){return S!==T?(i.useProgram(T),S=T,!0):!1}let ct={[si]:i.FUNC_ADD,[Bl]:i.FUNC_SUBTRACT,[zl]:i.FUNC_REVERSE_SUBTRACT};ct[Vl]=i.MIN,ct[kl]=i.MAX;let Bt={[Fr]:i.ZERO,[Ui]:i.ONE,[Gl]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[Zl]:i.SRC_ALPHA_SATURATE,[ql]:i.DST_COLOR,[Wl]:i.DST_ALPHA,[Hl]:i.ONE_MINUS_SRC_COLOR,[co]:i.ONE_MINUS_SRC_ALPHA,[Yl]:i.ONE_MINUS_DST_COLOR,[Xl]:i.ONE_MINUS_DST_ALPHA,[Jl]:i.CONSTANT_COLOR,[$l]:i.ONE_MINUS_CONSTANT_COLOR,[Kl]:i.CONSTANT_ALPHA,[jl]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(T,$,G,it,tt,lt,bt,Ot,st,wt){if(T===ii){f===!0&&(Lt(i.BLEND),f=!1);return}if(f===!1&&(_t(i.BLEND),f=!0),T!==Ur){if(T!==d||wt!==I){if((b!==si||w!==si)&&(i.blendEquation(i.FUNC_ADD),b=si,w=si),wt)switch(T){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFunc(i.ONE,i.ONE);break;case ao:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",T);break}else switch(T){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ao:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oo:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",T);break}C=null,A=null,E=null,g=null,M.set(0,0,0),F=0,d=T,I=wt}return}tt=tt||$,lt=lt||G,bt=bt||it,($!==b||tt!==w)&&(i.blendEquationSeparate(ct[$],ct[tt]),b=$,w=tt),(G!==C||it!==A||lt!==E||bt!==g)&&(i.blendFuncSeparate(Bt[G],Bt[it],Bt[lt],Bt[bt]),C=G,A=it,E=lt,g=bt),(Ot.equals(M)===!1||st!==F)&&(i.blendColor(Ot.r,Ot.g,Ot.b,st),M.copy(Ot),F=st),d=T,I=!1}function oe(T,$){T.side===Ke?Lt(i.CULL_FACE):_t(i.CULL_FACE);let G=T.side===Be;$&&(G=!G),_e(G),T.blending===Ni&&T.transparent===!1?ce(ii):ce(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let it=T.stencilWrite;o.setTest(it),it&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),he(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(T){D!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),D=T)}function kt(T){T!==Ul?(_t(i.CULL_FACE),T!==z&&(T===ro?i.cullFace(i.BACK):T===Fl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),z=T}function ke(T){T!==q&&(k&&i.lineWidth(T),q=T)}function he(T,$,G){T?(_t(i.POLYGON_OFFSET_FILL),(P!==$||H!==G)&&(P=$,H=G,a.getReversed()&&($=-$,G=-G),i.polygonOffset($,G))):Lt(i.POLYGON_OFFSET_FILL)}function fe(T){T?_t(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Le(T){T===void 0&&(T=i.TEXTURE0+J-1),Q!==T&&(i.activeTexture(T),Q=T)}function De(T,$,G){G===void 0&&(Q===null?G=i.TEXTURE0+J-1:G=Q);let it=et[G];it===void 0&&(it={type:void 0,texture:void 0},et[G]=it),(it.type!==T||it.texture!==$)&&(Q!==G&&(i.activeTexture(G),Q=G),i.bindTexture(T,$||Ct[T]),it.type=T,it.texture=$)}function L(){let T=et[Q];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function ze(){try{i.compressedTexImage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function jt(){try{i.texSubImage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function ft(){try{i.texSubImage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function le(){try{i.compressedTexSubImage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function at(){try{i.texStorage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function y(){try{i.texStorage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function _(){try{i.texImage2D(...arguments)}catch(T){Dt("WebGLState:",T)}}function N(){try{i.texImage3D(...arguments)}catch(T){Dt("WebGLState:",T)}}function nt(T){return p[T]!==void 0?p[T]:i.getParameter(T)}function K(T,$){p[T]!==$&&(i.pixelStorei(T,$),p[T]=$)}function ot(T){Y.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),Y.copy(T))}function ut(T){gt.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),gt.copy(T))}function X(T,$){let G=c.get($);G===void 0&&(G=new WeakMap,c.set($,G));let it=G.get(T);it===void 0&&(it=i.getUniformBlockIndex($,T.name),i.uniformBlockBinding($,it,it),G.set(T,it))}function Z(T,$,G){let tt=c.get($).get(T);l[tt]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,tt,G),l[tt]=G)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},Q=null,et={},h={},l={},m=new WeakMap,x=[],S=null,f=!1,d=null,b=null,C=null,A=null,w=null,E=null,g=null,M=new Yt(0,0,0),F=0,I=!1,D=null,z=null,q=null,P=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Lt,bindFramebuffer:ae,drawBuffers:Rt,useProgram:Vt,setBlending:ce,setMaterial:oe,setFlipSided:_e,setCullFace:kt,setLineWidth:ke,setPolygonOffset:he,setScissorTest:fe,activeTexture:Le,bindTexture:De,unbindTexture:L,compressedTexImage2D:ze,compressedTexImage3D:Qt,texImage2D:_,texImage3D:N,pixelStorei:K,getParameter:nt,updateUBOMapping:X,uniformBlockBinding:Z,texStorage2D:at,texStorage3D:y,texSubImage2D:jt,texSubImage3D:ft,compressedTexSubImage2D:le,compressedTexSubImage3D:j,scissor:ot,viewport:ut,reset:ht}}function Mm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,u=new WeakMap,p=new Set,h,m=new WeakMap,x=new Set,S=new FinalizationRegistry(y=>x.delete(y)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(y,_){return f?new OffscreenCanvas(y,_):Ei("canvas")}function b(y,_,N){let nt=1,K=at(y);if((K.width>N||K.height>N)&&(nt=N/Math.max(K.width,K.height)),nt<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ot=Math.floor(nt*K.width),ut=Math.floor(nt*K.height);h===void 0&&(h=d(ot,ut));let X=_?d(ot,ut):h;return X.width=ot,X.height=ut,X.getContext("2d").drawImage(y,0,0,ot,ut),It("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ot+"x"+ut+")."),X}else return"data"in y&&It("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),y;return y}function C(y){return y.generateMipmaps}function A(y){i.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(y,_,N,nt,K,ot=!1){if(y!==null){if(i[y]!==void 0)return i[y];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ut;nt&&(ut=t.get("EXT_texture_norm16"),ut||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=_;if(_===i.RED&&(N===i.FLOAT&&(X=i.R32F),N===i.HALF_FLOAT&&(X=i.R16F),N===i.UNSIGNED_BYTE&&(X=i.R8),N===i.UNSIGNED_SHORT&&ut&&(X=ut.R16_EXT),N===i.SHORT&&ut&&(X=ut.R16_SNORM_EXT)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.R8UI),N===i.UNSIGNED_SHORT&&(X=i.R16UI),N===i.UNSIGNED_INT&&(X=i.R32UI),N===i.BYTE&&(X=i.R8I),N===i.SHORT&&(X=i.R16I),N===i.INT&&(X=i.R32I)),_===i.RG&&(N===i.FLOAT&&(X=i.RG32F),N===i.HALF_FLOAT&&(X=i.RG16F),N===i.UNSIGNED_BYTE&&(X=i.RG8),N===i.UNSIGNED_SHORT&&ut&&(X=ut.RG16_EXT),N===i.SHORT&&ut&&(X=ut.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RG8UI),N===i.UNSIGNED_SHORT&&(X=i.RG16UI),N===i.UNSIGNED_INT&&(X=i.RG32UI),N===i.BYTE&&(X=i.RG8I),N===i.SHORT&&(X=i.RG16I),N===i.INT&&(X=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGB8UI),N===i.UNSIGNED_SHORT&&(X=i.RGB16UI),N===i.UNSIGNED_INT&&(X=i.RGB32UI),N===i.BYTE&&(X=i.RGB8I),N===i.SHORT&&(X=i.RGB16I),N===i.INT&&(X=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),N===i.UNSIGNED_INT&&(X=i.RGBA32UI),N===i.BYTE&&(X=i.RGBA8I),N===i.SHORT&&(X=i.RGBA16I),N===i.INT&&(X=i.RGBA32I)),_===i.RGB&&(N===i.UNSIGNED_SHORT&&ut&&(X=ut.RGB16_EXT),N===i.SHORT&&ut&&(X=ut.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),_===i.RGBA){let Z=ot?Ki:Wt.getTransfer(K);N===i.FLOAT&&(X=i.RGBA32F),N===i.HALF_FLOAT&&(X=i.RGBA16F),N===i.UNSIGNED_BYTE&&(X=Z===Kt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ut&&(X=ut.RGBA16_EXT),N===i.SHORT&&ut&&(X=ut.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function g(y,_){let N;return y?_===null||_===on||_===ai?N=i.DEPTH24_STENCIL8:_===je?N=i.DEPTH32F_STENCIL8:_===Oi&&(N=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===on||_===ai?N=i.DEPTH_COMPONENT24:_===je?N=i.DEPTH_COMPONENT32F:_===Oi&&(N=i.DEPTH_COMPONENT16),N}function M(y,_){return C(y)===!0||y.isFramebufferTexture&&y.minFilter!==Se&&y.minFilter!==Fe?Math.log2(Math.max(_.width,_.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?_.mipmaps.length:1}function F(y){let _=new WeakRef(y);n.get(y).__ref=_,x.add(_),S.register(y,_,_)}function I(y){let _=n.get(y).__ref;_!==void 0&&(x.delete(_),S.unregister(_))}function D(y){q(y.target)}function z(y){P(y.target)}function q(y){y.removeEventListener("dispose",D),I(y),J(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&p.delete(y)}function P(y){y.removeEventListener("dispose",z),I(y),rt(y)}function H(){for(let y of x){let _=y.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):q(_))}x.clear(),p.clear()}function J(y){let _=n.get(y);if(_.__webglInit===void 0)return;let N=y.source,nt=m.get(N);if(nt){let K=nt[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(y),Object.keys(nt).length===0&&m.delete(N)}n.remove(y)}function k(y){let _=n.get(y);i.deleteTexture(_.__webglTexture);let N=y.source,nt=m.get(N);delete nt[_.__cacheKey],a.memory.textures--}function rt(y){let _=n.get(y);_.__depthDisposeCallback&&_.__depthDisposeCallback();let N=y.depthTexture;if(N&&N.renderTarget===y&&q(N),y.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let ot=0;ot<_.__webglFramebuffer[K].length;ot++)i.deleteFramebuffer(_.__webglFramebuffer[K][ot]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let nt=y.textures;for(let K=0,ot=nt.length;K<ot;K++){let ut=n.get(nt[K]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(nt[K])}n.remove(y)}let W=0;function Q(){W=0}function et(){return W}function St(y){W=y}function Pt(){let y=W;return y>=s.maxTextures&&It("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,y}function Y(y){let _=[];return _.push(y.wrapS),_.push(y.wrapT),_.push(y.wrapR||0),_.push(y.magFilter),_.push(y.minFilter),_.push(y.anisotropy),_.push(y.internalFormat),_.push(y.format),_.push(y.type),_.push(y.generateMipmaps),_.push(y.mipmapsAutoUpdate),_.push(y.premultiplyAlpha),_.push(y.flipY),_.push(y.unpackAlignment),_.push(y.colorSpace),_.join()}function gt(y,_){let N=n.get(y);if(y.isVideoTexture&&le(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&N.__version!==y.version){let nt=y.image;if(nt===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(N,y,_);return}}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function yt(y,_){let N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){oe(N,y,_);return}else y.isExternalTexture&&(N.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function Ct(y,_){let N=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&N.__version!==y.version){oe(N,y,_);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function _t(y,_){let N=n.get(y);if(y.version>0&&N.__version!==y.version){_e(N,y,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let Lt={[ur]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[dr]:i.MIRRORED_REPEAT},ae={[Se]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},Rt={[rc]:i.NEVER,[Ro]:i.ALWAYS,[ac]:i.LESS,[wo]:i.LEQUAL,[oc]:i.EQUAL,[Co]:i.GEQUAL,[lc]:i.GREATER,[cc]:i.NOTEQUAL};function Vt(y,_){if(_.type===je&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Fe||_.magFilter===zr||_.magFilter===xs||_.magFilter===Cn||_.minFilter===Fe||_.minFilter===zr||_.minFilter===xs||_.minFilter===Cn)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(y,i.TEXTURE_WRAP_S,Lt[_.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Lt[_.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Lt[_.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,ae[_.magFilter]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,ae[_.minFilter]),_.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Se||_.minFilter!==xs&&_.minFilter!==Cn||_.type===je&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ct(y,_){let N=!1;y.__webglInit===void 0&&(y.__webglInit=!0,_.addEventListener("dispose",D),F(_));let nt=_.source,K=m.get(nt);K===void 0&&(K={},m.set(nt,K));let ot=Y(_);if(ot!==y.__cacheKey){K[ot]===void 0&&(K[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),K[ot].usedTimes++;let ut=K[y.__cacheKey];ut!==void 0&&(K[y.__cacheKey].usedTimes--,ut.usedTimes===0&&k(_)),y.__cacheKey=ot,y.__webglTexture=K[ot].texture}return N}function Bt(y,_,N){return Math.floor(Math.floor(y/N)/_)}function ce(y,_,N,nt){let ot=y.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,N,nt,_.data);else{ot.sort((T,$)=>T.start-$.start);let ut=0;for(let T=1;T<ot.length;T++){let $=ot[ut],G=ot[T],it=$.start+$.count,tt=Bt(G.start,_.width,4),lt=Bt($.start,_.width,4);G.start<=it+1&&tt===lt&&Bt(G.start+G.count-1,_.width,4)===tt?$.count=Math.max($.count,G.start+G.count-$.start):(++ut,ot[ut]=G)}ot.length=ut+1;let X=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let T=0,$=ot.length;T<$;T++){let G=ot[T],it=Math.floor(G.start/4),tt=Math.ceil(G.count/4),lt=it%_.width,bt=Math.floor(it/_.width),Ot=tt,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,lt,bt,Ot,st,N,nt,_.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,X),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function oe(y,_,N){let nt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(nt=i.TEXTURE_3D);let K=ct(y,_),ot=_.source;e.bindTexture(nt,y.__webglTexture,i.TEXTURE0+N);let ut=n.get(ot);if(ot.version!==ut.__version||K===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let st=Wt.getPrimaries(Wt.workingColorSpace),wt=_.colorSpace===Pn?null:Wt.getPrimaries(_.colorSpace),Ut=_.colorSpace===Pn||st===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Z=b(_.image,!1,s.maxTextureSize);Z=j(_,Z);let ht=r.convert(_.format,_.colorSpace),T=r.convert(_.type),$=E(_.internalFormat,ht,T,_.normalized,_.colorSpace,_.isVideoTexture);Vt(nt,_);let G,it=_.mipmaps,tt=_.isVideoTexture!==!0,lt=ut.__version===void 0||K===!0,bt=ot.dataReady,Ot=M(_,Z);if(_.isDepthTexture)$=g(_.format===Rn,_.type),lt&&(tt?e.texStorage2D(i.TEXTURE_2D,1,$,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,ht,T,null));else if(_.isDataTexture)if(it.length>0){tt&&lt&&e.texStorage2D(i.TEXTURE_2D,Ot,$,it[0].width,it[0].height);for(let st=0,wt=it.length;st<wt;st++)G=it[st],tt?bt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,G.width,G.height,ht,T,G.data):e.texImage2D(i.TEXTURE_2D,st,$,G.width,G.height,0,ht,T,G.data);_.generateMipmaps=!1}else tt?(lt&&e.texStorage2D(i.TEXTURE_2D,Ot,$,Z.width,Z.height),bt&&ce(_,Z,ht,T)):e.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,ht,T,Z.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){tt&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,$,it[0].width,it[0].height,Z.depth);for(let st=0,wt=it.length;st<wt;st++)if(G=it[st],_.format!==cn)if(ht!==null)if(tt){if(bt)if(_.layerUpdates.size>0){let Ut=Fo(G.width,G.height,_.format,_.type);for(let mt of _.layerUpdates){let Jt=G.data.subarray(mt*Ut/G.data.BYTES_PER_ELEMENT,(mt+1)*Ut/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,mt,G.width,G.height,1,ht,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,G.width,G.height,Z.depth,ht,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,$,G.width,G.height,Z.depth,0,G.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,G.width,G.height,Z.depth,ht,T,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,$,G.width,G.height,Z.depth,0,ht,T,G.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{tt&&lt&&e.texStorage2D(i.TEXTURE_2D,Ot,$,it[0].width,it[0].height);for(let st=0,wt=it.length;st<wt;st++)G=it[st],_.format!==cn?ht!==null?tt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,G.width,G.height,ht,G.data):e.compressedTexImage2D(i.TEXTURE_2D,st,$,G.width,G.height,0,G.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?bt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,G.width,G.height,ht,T,G.data):e.texImage2D(i.TEXTURE_2D,st,$,G.width,G.height,0,ht,T,G.data)}else if(_.isDataArrayTexture)if(tt){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,$,Z.width,Z.height,Z.depth),bt)if(_.layerUpdates.size>0){let st=Fo(Z.width,Z.height,_.format,_.type);for(let wt of _.layerUpdates){let Ut=Z.data.subarray(wt*st/Z.data.BYTES_PER_ELEMENT,(wt+1)*st/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,Z.width,Z.height,1,ht,T,Ut)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,T,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,ht,T,Z.data);else if(_.isData3DTexture)tt?(lt&&e.texStorage3D(i.TEXTURE_3D,Ot,$,Z.width,Z.height,Z.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,T,Z.data)):e.texImage3D(i.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,ht,T,Z.data);else if(_.isFramebufferTexture){if(lt)if(tt)e.texStorage2D(i.TEXTURE_2D,Ot,$,Z.width,Z.height);else{let st=Z.width,wt=Z.height;for(let Ut=0;Ut<Ot;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,$,st,wt,0,ht,T,null),st>>=1,wt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Z.parentNode!==st){st.appendChild(Z),p.add(_),st.onpaint=wt=>{let Ut=wt.changedElements;for(let mt of p)Ut.includes(mt.image)&&(mt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ut=i.RGBA,mt=i.RGBA,Jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ut,mt,Jt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(tt&&lt){let st=at(it[0]);e.texStorage2D(i.TEXTURE_2D,Ot,$,st.width,st.height)}for(let st=0,wt=it.length;st<wt;st++)G=it[st],tt?bt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ht,T,G):e.texImage2D(i.TEXTURE_2D,st,$,ht,T,G);_.generateMipmaps=!1}else if(tt){if(lt){let st=at(Z);e.texStorage2D(i.TEXTURE_2D,Ot,$,st.width,st.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,T,Z)}else e.texImage2D(i.TEXTURE_2D,0,$,ht,T,Z);C(_)&&_.mipmapsAutoUpdate===!0&&A(nt),ut.__version=ot.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function _e(y,_,N){if(_.image.length!==6)return;let nt=ct(y,_),K=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+N);let ot=n.get(K);if(K.version!==ot.__version||nt===!0){e.activeTexture(i.TEXTURE0+N);let ut=Wt.getPrimaries(Wt.workingColorSpace),X=_.colorSpace===Pn?null:Wt.getPrimaries(_.colorSpace),Z=_.colorSpace===Pn||ut===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ht=_.isCompressedTexture||_.image[0].isCompressedTexture,T=_.image[0]&&_.image[0].isDataTexture,$=[];for(let mt=0;mt<6;mt++)!ht&&!T?$[mt]=b(_.image[mt],!0,s.maxCubemapSize):$[mt]=T?_.image[mt].image:_.image[mt],$[mt]=j(_,$[mt]);let G=$[0],it=r.convert(_.format,_.colorSpace),tt=r.convert(_.type),lt=E(_.internalFormat,it,tt,_.normalized,_.colorSpace),bt=_.isVideoTexture!==!0,Ot=ot.__version===void 0||nt===!0,st=K.dataReady,wt=M(_,G);Vt(i.TEXTURE_CUBE_MAP,_);let Ut;if(_.isDepthTexture){if(lt=g(_.format===Rn,_.type),Ot)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,lt,G.width,G.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,lt,G.width,G.height,0,it,tt,null)}else if(ht){bt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,lt,G.width,G.height);for(let mt=0;mt<6;mt++){Ut=$[mt].mipmaps;for(let Jt=0;Jt<Ut.length;Jt++){let xe=Ut[Jt];_.format!==cn?it!==null?bt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Jt,0,0,xe.width,xe.height,it,xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Jt,lt,xe.width,xe.height,0,xe.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Jt,0,0,xe.width,xe.height,it,tt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Jt,lt,xe.width,xe.height,0,it,tt,xe.data)}}}else{if(Ut=_.mipmaps,bt&&Ot){Ut.length>0&&wt++;let mt=at($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,lt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(T){bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,$[mt].width,$[mt].height,it,tt,$[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,lt,$[mt].width,$[mt].height,0,it,tt,$[mt].data);for(let Jt=0;Jt<Ut.length;Jt++){let In=Ut[Jt].image[mt].image;bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Jt+1,0,0,In.width,In.height,it,tt,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Jt+1,lt,In.width,In.height,0,it,tt,In.data)}}else{bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,it,tt,$[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,lt,it,tt,$[mt]);for(let Jt=0;Jt<Ut.length;Jt++){let xe=Ut[Jt];bt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Jt+1,0,0,it,tt,xe.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Jt+1,lt,it,tt,xe.image[mt])}}}C(_)&&_.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),ot.__version=K.version,_.onUpdate&&_.onUpdate(_)}y.__version=_.version}function kt(y,_,N,nt,K,ot){let ut=r.convert(N.format,N.colorSpace),X=r.convert(N.type),Z=E(N.internalFormat,ut,X,N.normalized,N.colorSpace),ht=n.get(_),T=n.get(N);if(T.__renderTarget=_,!ht.__hasExternalTextures){let $=Math.max(1,_.width>>ot),G=Math.max(1,_.height>>ot);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ot,Z,$,G,_.depth,0,ut,X,null):e.texImage2D(K,ot,Z,$,G,0,ut,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),ft(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,K,T.__webglTexture,0,jt(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,K,T.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(y,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,y),_.depthBuffer){let nt=_.depthTexture,K=nt&&nt.isDepthTexture?nt.type:null,ot=g(_.stencilBuffer,K),ut=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(_),ot,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(_),ot,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ot,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,y)}else{let nt=_.textures;for(let K=0;K<nt.length;K++){let ot=nt[K],ut=r.convert(ot.format,ot.colorSpace),X=r.convert(ot.type),Z=E(ot.internalFormat,ut,X,ot.normalized,ot.colorSpace);ft(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(_),Z,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(_),Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(y,_,N){let nt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(_.depthTexture);K.__renderTarget=_;let ot=nt?_.depthTexture.image[0]:_.depthTexture.image;(!K.__webglTexture||ot.width!==_.width||ot.height!==_.height)&&(ot.width=_.width,ot.height=_.height,_.depthTexture.needsUpdate=!0),nt?_t(_.depthTexture,0):gt(_.depthTexture,0);let ut=K.__webglTexture,X=jt(_),Z=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ht=_.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===En)ft(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,ut,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,ut,0);else if(_.depthTexture.format===Rn)ft(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,Z,ut,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,ht,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(y){let _=n.get(y),N=y.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==y.depthTexture){let nt=y.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),nt){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,nt.removeEventListener("dispose",K)};nt.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=nt}if(y.depthTexture&&!_.__autoAllocateDepthBuffer)if(N)for(let nt=0;nt<6;nt++)he(_.__webglFramebuffer[nt],y,nt);else y.texture.mipmaps.length>0?he(_.__webglFramebuffer[0],y,0):he(_.__webglFramebuffer,y,0);else if(N){_.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[nt]),_.__webglDepthbuffer[nt]===void 0)_.__webglDepthbuffer[nt]=i.createRenderbuffer(),ke(_.__webglDepthbuffer[nt],y,!1);else{let K=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ke(_.__webglDepthbuffer,y,!1);else{let K=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(y,_,N){let nt=n.get(y);_!==void 0&&kt(nt.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&fe(y)}function De(y){let _=y.texture,N=n.get(y),nt=n.get(_);y.addEventListener("dispose",z),F(y);let K=y.textures,ot=y.isWebGLCubeRenderTarget===!0,ut=K.length>1;if(ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=_.version,a.memory.textures++),ot){N.__webglFramebuffer=[];for(let X=0;X<6;X++)if(_.mipmaps.length>0){N.__webglFramebuffer[X]=[];for(let Z=0;Z<_.mipmaps.length;Z++)N.__webglFramebuffer[X][Z]=i.createFramebuffer()}else N.__webglFramebuffer[X]=i.createFramebuffer()}else{if(_.mipmaps.length>0){N.__webglFramebuffer=[];for(let X=0;X<_.mipmaps.length;X++)N.__webglFramebuffer[X]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ut)for(let X=0,Z=K.length;X<Z;X++){let ht=n.get(K[X]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&ft(y)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let X=0;X<K.length;X++){let Z=K[X];N.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[X]);let ht=r.convert(Z.format,Z.colorSpace),T=r.convert(Z.type),$=E(Z.internalFormat,ht,T,Z.normalized,Z.colorSpace,y.isXRRenderTarget===!0),G=jt(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,N.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(N.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,_);for(let X=0;X<6;X++)if(_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)kt(N.__webglFramebuffer[X][Z],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,Z);else kt(N.__webglFramebuffer[X],y,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);C(_)?A(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let X=0,Z=K.length;X<Z;X++){let ht=K[X],T=n.get(ht),$=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&($=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,T.__webglTexture),Vt($,ht),kt(N.__webglFramebuffer,y,ht,i.COLOR_ATTACHMENT0+X,$,0),C(ht)&&A($)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(X=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,nt.__webglTexture),Vt(X,_),_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)kt(N.__webglFramebuffer[Z],y,_,i.COLOR_ATTACHMENT0,X,Z);else kt(N.__webglFramebuffer,y,_,i.COLOR_ATTACHMENT0,X,0);C(_)?A(X):_.mipmaps.length>0&&i.texParameteri(X,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&fe(y)}function L(y){let _=y.textures;for(let N=0,nt=_.length;N<nt;N++){let K=_[N];if(C(K)&&K.mipmapsAutoUpdate===!0){let ot=w(y),ut=n.get(K).__webglTexture;e.bindTexture(ot,ut),A(ot),e.unbindTexture()}}}let ze=[];function Qt(y){if(y.samples>0){if(ft(y)===!1){let _=y.textures,N=y.width,nt=y.height,K=i.COLOR_BUFFER_BIT,ot=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(y),X=_.length>1;if(X)for(let ht=0;ht<_.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<_.length;ht++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let T=n.get(_[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,N,nt,0,0,N,nt,K,i.NEAREST),l===!0&&(ze.length=0,ze.push(i.COLOR_ATTACHMENT0+ht),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&ze.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let ht=0;ht<_.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let T=n.get(_[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,T,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let _=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function jt(y){return Math.min(s.maxSamples,y.samples)}function ft(y){let _=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function le(y){let _=a.render.frame;u.get(y)!==_&&(u.set(y,_),y.update())}function j(y,_){let N=y.colorSpace,nt=y.format,K=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||N!==$i&&N!==Pn&&(Wt.getTransfer(N)===Kt?(nt!==cn||K!==qe)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",N)),_}function at(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Q,this.getTextureUnits=et,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=yt,this.setTexture3D=Ct,this.setTextureCube=_t,this.rebindTextures=Le,this.setupRenderTarget=De,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=ft,this.dispose=H}function bm(i,t){function e(n,s=Pn){let r,a=Wt.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===kr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yo)return i.BYTE;if(n===So)return i.SHORT;if(n===Oi)return i.UNSIGNED_SHORT;if(n===Vr)return i.INT;if(n===on)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===Ao)return i.ALPHA;if(n===Eo)return i.RGB;if(n===cn)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===Hr)return i.RED;if(n===Wr)return i.RED_INTEGER;if(n===Xn)return i.RG;if(n===Xr)return i.RG_INTEGER;if(n===qr)return i.RGBA_INTEGER;if(n===vs||n===ys||n===Ss||n===Ms)if(a===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ss)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yr||n===Zr||n===Jr||n===$r)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===jr||n===Qr||n===ta||n===ea||n===bs||n===na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kr||n===jr)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qr)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ta)return r.COMPRESSED_R11_EAC;if(n===ea)return r.COMPRESSED_SIGNED_R11_EAC;if(n===bs)return r.COMPRESSED_RG11_EAC;if(n===na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ia)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ra)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ca)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ua)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===da)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===xa||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ya||n===Sa||n===As||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===As)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Am=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Em=`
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

}`,$o=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new us(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ve({vertexShader:Am,fragmentShader:Em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ko=class extends fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,m=null,x=null,S=typeof XRWebGLBinding<"u",f=new $o,d={},b=e.getContextAttributes(),C=null,A=null,w=[],E=[],g=new qt,M=null,F=null,I=new Ue;I.viewport=new re;let D=new Ue;D.viewport=new re;let z=[I,D],q=new Dr,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Ci,w[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Ci,w[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=w[Y];return gt===void 0&&(gt=new Ci,w[Y]=gt),gt.getHandSpace()};function J(Y){let gt=E.indexOf(Y.inputSource);if(gt===-1)return;let yt=w[gt];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",rt);for(let Y=0;Y<w.length;Y++){let gt=E[Y];gt!==null&&(E[Y]=null,w[Y].disconnect(gt))}P=null,H=null,f.reset();for(let Y in d)delete d[Y];if(t.setRenderTarget(C),m=null,h=null,p=null,s=null,A=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),F!==null){let Y=F.camera;Y.fov=F.fov,Y.zoom=F.zoom,Y.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",k),s.addEventListener("inputsourceschange",rt),b.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ct=null,_t=null;b.depth&&(_t=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=b.stencil?Rn:En,Ct=b.stencil?ai:on);let Lt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Lt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),A=new We(h.textureWidth,h.textureHeight,{format:cn,type:qe,depthTexture:new wn(h.textureWidth,h.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let yt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new We(m.framebufferWidth,m.framebufferHeight,{format:cn,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function rt(Y){for(let gt=0;gt<Y.removed.length;gt++){let yt=Y.removed[gt],Ct=E.indexOf(yt);Ct>=0&&(E[Ct]=null,w[Ct].disconnect(yt))}for(let gt=0;gt<Y.added.length;gt++){let yt=Y.added[gt],Ct=E.indexOf(yt);if(Ct===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=E.length){E.push(yt),Ct=Lt;break}else if(E[Lt]===null){E[Lt]=yt,Ct=Lt;break}if(Ct===-1)break}let _t=w[Ct];_t&&_t.connect(yt)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let gt=Y.near,yt=Y.far;f.texture!==null&&(f.depthNear>0&&(gt=f.depthNear),f.depthFar>0&&(yt=f.depthFar)),q.near=D.near=I.near=gt,q.far=D.far=I.far=yt,(P!==q.near||H!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),P=q.near,H=q.far),q.layers.mask=Y.layers.mask|6,I.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let Ct=Y.parent,_t=q.cameras;W(q,Ct);for(let Lt=0;Lt<_t.length;Lt++)W(_t[Lt],Ct);q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&Y.isPerspectiveCamera&&(F={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,q,Ct)};function Q(Y,gt,yt){yt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=pr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(q)},this.getCameraTexture=function(Y){return d[Y]};let et=null;function St(Y,gt){if(u=gt.getViewerPose(c||a),x=gt,u!==null){let yt=u.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let Ct=!1;yt.length!==q.cameras.length&&(q.cameras.length=0,Ct=!0);for(let Rt=0;Rt<yt.length;Rt++){let Vt=yt[Rt],ct=null;if(m!==null)ct=m.getViewport(Vt);else{let ce=p.getViewSubImage(h,Vt);ct=ce.viewport,Rt===0&&(t.setRenderTargetTextures(A,ce.colorTexture,ce.depthStencilTexture),t.setRenderTarget(A))}let Bt=z[Rt];Bt===void 0&&(Bt=new Ue,Bt.layers.enable(Rt),Bt.viewport=new re,z[Rt]=Bt),Bt.matrix.fromArray(Vt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Vt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(ct.x,ct.y,ct.width,ct.height),Rt===0&&(q.matrix.copy(Bt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ct===!0&&q.cameras.push(Bt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=n.getBinding();let Rt=p.getDepthInformation(yt[0]);Rt&&Rt.isValid&&Rt.texture&&f.init(Rt,s.renderState)}if(_t&&_t.includes("camera-access")&&S){t.state.unbindTexture(),p=n.getBinding();for(let Rt=0;Rt<yt.length;Rt++){let Vt=yt[Rt].camera;if(Vt){let ct=d[Vt];ct||(ct=new us,d[Vt]=ct);let Bt=p.getCameraImage(Vt);ct.sourceTexture=Bt}}}}for(let yt=0;yt<w.length;yt++){let Ct=E[yt],_t=w[yt];Ct!==null&&_t!==void 0&&_t.update(Ct,gt,c||a)}et&&et(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),x=null}let Pt=new kc;Pt.setAnimationLoop(St),this.setAnimationLoop=function(Y){et=Y},this.dispose=function(){}}},Tm=new ne,Kc=new Nt;Kc.set(-1,0,0,0,1,0,0,0,1);function wm(i,t){function e(f,d){f.matrixAutoUpdate===!0&&f.updateMatrix(),d.value.copy(f.matrix)}function n(f,d){d.color.getRGB(f.fogColor.value,Do(i)),d.isFog?(f.fogNear.value=d.near,f.fogFar.value=d.far):d.isFogExp2&&(f.fogDensity.value=d.density)}function s(f,d,b,C,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(f,d):d.isMeshLambertMaterial?(r(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(f,d),p(f,d)):d.isMeshPhongMaterial?(r(f,d),u(f,d),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(f,d),h(f,d),d.isMeshPhysicalMaterial&&m(f,d,A)):d.isMeshMatcapMaterial?(r(f,d),x(f,d)):d.isMeshDepthMaterial?r(f,d):d.isMeshDistanceMaterial?(r(f,d),S(f,d)):d.isMeshNormalMaterial?r(f,d):d.isLineBasicMaterial?(a(f,d),d.isLineDashedMaterial&&o(f,d)):d.isPointsMaterial?l(f,d,b,C):d.isSpriteMaterial?c(f,d):d.isShadowMaterial?(f.color.value.copy(d.color),f.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(f,d){f.opacity.value=d.opacity,d.color&&f.diffuse.value.copy(d.color),d.emissive&&f.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.bumpMap&&(f.bumpMap.value=d.bumpMap,e(d.bumpMap,f.bumpMapTransform),f.bumpScale.value=d.bumpScale,d.side===Be&&(f.bumpScale.value*=-1)),d.normalMap&&(f.normalMap.value=d.normalMap,e(d.normalMap,f.normalMapTransform),f.normalScale.value.copy(d.normalScale),d.side===Be&&f.normalScale.value.negate()),d.displacementMap&&(f.displacementMap.value=d.displacementMap,e(d.displacementMap,f.displacementMapTransform),f.displacementScale.value=d.displacementScale,f.displacementBias.value=d.displacementBias),d.emissiveMap&&(f.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,f.emissiveMapTransform)),d.specularMap&&(f.specularMap.value=d.specularMap,e(d.specularMap,f.specularMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest);let b=t.get(d),C=b.envMap,A=b.envMapRotation;C&&(f.envMap.value=C,f.envMapRotation.value.setFromMatrix4(Tm.makeRotationFromEuler(A)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Kc),f.reflectivity.value=d.reflectivity,f.ior.value=d.ior,f.refractionRatio.value=d.refractionRatio),d.lightMap&&(f.lightMap.value=d.lightMap,f.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,f.lightMapTransform)),d.aoMap&&(f.aoMap.value=d.aoMap,f.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,f.aoMapTransform))}function a(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform))}function o(f,d){f.dashSize.value=d.dashSize,f.totalSize.value=d.dashSize+d.gapSize,f.scale.value=d.scale}function l(f,d,b,C){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.size.value=d.size*b,f.scale.value=C*.5,d.map&&(f.map.value=d.map,e(d.map,f.uvTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function c(f,d){f.diffuse.value.copy(d.color),f.opacity.value=d.opacity,f.rotation.value=d.rotation,d.map&&(f.map.value=d.map,e(d.map,f.mapTransform)),d.alphaMap&&(f.alphaMap.value=d.alphaMap,e(d.alphaMap,f.alphaMapTransform)),d.alphaTest>0&&(f.alphaTest.value=d.alphaTest)}function u(f,d){f.specular.value.copy(d.specular),f.shininess.value=Math.max(d.shininess,1e-4)}function p(f,d){d.gradientMap&&(f.gradientMap.value=d.gradientMap)}function h(f,d){f.metalness.value=d.metalness,d.metalnessMap&&(f.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,f.metalnessMapTransform)),f.roughness.value=d.roughness,d.roughnessMap&&(f.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,f.roughnessMapTransform)),d.envMap&&(f.envMapIntensity.value=d.envMapIntensity)}function m(f,d,b){f.ior.value=d.ior,d.diffuseRoughness>0&&(f.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),d.sheen>0&&(f.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),f.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(f.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,f.sheenColorMapTransform)),d.sheenRoughnessMap&&(f.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,f.sheenRoughnessMapTransform))),d.clearcoat>0&&(f.clearcoat.value=d.clearcoat,f.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(f.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,f.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(f.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Be&&f.clearcoatNormalScale.value.negate())),d.dispersion>0&&(f.dispersion.value=d.dispersion),d.retroreflectivity>0&&(f.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(f.iridescence.value=d.iridescence,f.iridescenceIOR.value=d.iridescenceIOR,f.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(f.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,f.iridescenceMapTransform)),d.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),d.transmission>0&&(f.transmission.value=d.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(f.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,f.transmissionMapTransform)),f.thickness.value=d.thickness,d.thicknessMap&&(f.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=d.attenuationDistance,f.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(f.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(f.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=d.specularIntensity,f.specularColor.value.copy(d.specularColor),d.specularColorMap&&(f.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,f.specularColorMapTransform)),d.specularIntensityMap&&(f.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,d){d.matcap&&(f.matcap.value=d.matcap)}function S(f,d){let b=t.get(d).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cm(i,t,e,n){let s={},r={};function a(b,C){let A=C.program;n.uniformBlockBinding(b,A,s[b.id])}function o(b,C){let A=s[b.id];A===void 0&&(x(b),A=l(b),s[b.id]=A,b.addEventListener("dispose",f));let w=C.program;n.updateUBOMapping(b,w);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let C=i.createBuffer(),A=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,A,w),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(b){let C=s[b.id],A=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,g=A.length;E<g;E++){let M=A[E];if(Array.isArray(M))for(let F=0,I=M.length;F<I;F++)u(M[F],E,F,w);else u(M,E,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,C,A,w){if(h(b,C,A,w)===!0){let E=b.__offset,g=b.value;if(Array.isArray(g)){let M=0;for(let F=0;F<g.length;F++){let I=g[F],D=S(I,!0);p(I,b.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function p(b,C,A){typeof b=="number"||typeof b=="boolean"?C[A]=b:b.isMatrix3?(C[A]=b.elements[0],C[A+1]=b.elements[1],C[A+2]=b.elements[2],C[A+3]=0,C[A+4]=b.elements[3],C[A+5]=b.elements[4],C[A+6]=b.elements[5],C[A+7]=0,C[A+8]=b.elements[6],C[A+9]=b.elements[7],C[A+10]=b.elements[8],C[A+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-A),A):b.toArray(C,A)}function h(b,C,A,w){let E=b.value,g=C+"_"+A;if(Array.isArray(E)){w[g]===void 0&&(w[g]=[]);let M=w[g],F=!1;for(let I=0;I<E.length;I++)m(E[I],M,I)===!0&&(F=!0);return F}return m(E,w,g)}function m(b,C,A){if(C[A]===void 0)return typeof b=="number"||typeof b=="boolean"?C[A]=b:ArrayBuffer.isView(b)?C[A]=b.slice():C[A]=b.clone(),!0;{let w=C[A];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return C[A]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function x(b){let C=b.uniforms,A=0,w=16;for(let g=0,M=C.length;g<M;g++){let F=Array.isArray(C[g])?C[g]:[C[g]];for(let I=0,D=F.length;I<D;I++){let z=F[I],q=Array.isArray(z.value)?z.value:[z.value],P=Array.isArray(C[g])||Array.isArray(z.value),H=A;for(let k=0,rt=q.length;k<rt;k++){let W=q[k],Q=S(W,P),et=A%w,St=et%Q.boundary,Pt=et+St;A+=St,Pt!==0&&w-Pt<Q.storage&&(A+=w-Pt),k===0&&(H=A),A+=Q.storage}let J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((A-H)/Float32Array.BYTES_PER_ELEMENT),z.__offset=H}}let E=A%w;return E>0&&(A+=w-E),b.__size=A,b.__cache={},this}function S(b,C){let A={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(A.boundary=4,A.storage=4):b.isVector2?(A.boundary=8,A.storage=8):b.isVector3||b.isColor?(A.boundary=16,A.storage=12):b.isVector4?(A.boundary=16,A.storage=16):b.isMatrix3?(A.boundary=16,A.storage=48):b.isMatrix4?(A.boundary=16,A.storage=64):b.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(A.boundary=16,A.storage=b.byteLength):It("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function f(b){let C=b.target;C.removeEventListener("dispose",f),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:d}}var Rm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function Pm(){return gn===null&&(gn=new rs(Rm,16,16,Xn,ln),gn.name="DFG_LUT",gn.minFilter=Fe,gn.magFilter=Fe,gn.wrapS=un,gn.wrapT=un,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var Ta=class{constructor(t={}){let{canvas:e=uc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:m=qe}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let S=m,f=new Set([qr,Xr,Wr]),d=new Set([qe,on,Oi,ai,kr,Gr]),b=new Uint32Array(4),C=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},w=null,E=null,g=[],M=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,D=!1,z=null,q=null,P=null,H=null;this._outputColorSpace=Re;let J=0,k=0,rt=null,W=-1,Q=null,et=new re,St=new re,Pt=null,Y=new Yt(0),gt=0,yt=e.width,Ct=e.height,_t=1,Lt=null,ae=null,Rt=new re(0,0,yt,Ct),Vt=new re(0,0,yt,Ct),ct=!1,Bt=new ei,ce=new xr,oe=!1,_e=!1,kt=new ne,ke=new B,he=new re,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function De(){return rt===null?_t:1}let L=n;function ze(v,R){return e.getContext(v,R)}let Qt,jt,ft,le,j,at,y,_,N,nt,K,ot,ut,X,Z,ht,T,$,G,it,tt,lt,bt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",mt,!1),L===null){let R="webgl2";if(L=ze(R,v),L===null)throw ze(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(v){throw e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Dt("WebGLRenderer: "+v.message),v}function Ot(){Qt=new kf(L),Qt.init(),tt=new bm(L,Qt),jt=new Pf(L,Qt,t,tt),ft=new Sm(L,Qt),jt.reversedDepthBuffer&&h&&ft.buffers.depth.setReversed(!0),q=L.createFramebuffer(),P=L.createFramebuffer(),H=L.createFramebuffer(),le=new Wf(L),j=new om,at=new Mm(L,Qt,ft,j,jt,tt,le),y=new Vf(I),_=new Xh(L),lt=new Cf(L,_),N=new Gf(L,_,le,lt),nt=new qf(L,N,_,lt,le),$=new Xf(L,jt,at),Z=new If(j),K=new am(I,y,Qt,jt,lt,Z),ot=new wm(I,j),ut=new cm,X=new mm(Qt),T=new wf(I,y,ft,nt,x,l),ht=new ym(I,nt,jt),bt=new Cm(L,le,jt,ft),G=new Rf(L,Qt,le),it=new Hf(L,Qt,le),le.programs=K.programs,I.capabilities=jt,I.extensions=Qt,I.properties=j,I.renderLists=ut,I.shadowMap=ht,I.state=ft,I.info=le}S!==qe&&(F=new Zf(S,e.width,e.height,o,s,r));let st=new Ko(I,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Qt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Qt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(v){v!==void 0&&(_t=v,this.setSize(yt,Ct,!1))},this.getSize=function(v){return v.set(yt,Ct)},this.setSize=function(v,R,V=!0){if(st.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=v,Ct=R,e.width=Math.floor(v*_t),e.height=Math.floor(R*_t),V===!0&&(e.style.width=v+"px",e.style.height=R+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,R)},this.getDrawingBufferSize=function(v){return v.set(yt*_t,Ct*_t).floor()},this.setDrawingBufferSize=function(v,R,V){yt=v,Ct=R,_t=V,e.width=Math.floor(v*V),e.height=Math.floor(R*V),this.setViewport(0,0,v,R)},this.setEffects=function(v){if(S===qe){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let R=0;R<v.length;R++)if(v[R].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(et)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,R,V,U){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,R,V,U),ft.viewport(et.copy(Rt).multiplyScalar(De()).round())},this.getScissor=function(v){return v.copy(Vt)},this.setScissor=function(v,R,V,U){v.isVector4?Vt.set(v.x,v.y,v.z,v.w):Vt.set(v,R,V,U),ft.scissor(St.copy(Vt).multiplyScalar(De()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(v){ft.setScissorTest(ct=v)},this.setOpaqueSort=function(v){Lt=v},this.setTransparentSort=function(v){ae=v},this.getClearColor=function(v){return v.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(v=!0,R=!0,V=!0){let U=0;if(v){let O=!1;if(rt!==null){let pt=rt.texture.format;O=f.has(pt)}if(O){let pt=rt.texture.type,Mt=d.has(pt),dt=T.getClearColor(),vt=T.getClearAlpha(),Tt=dt.r,Ft=dt.g,Gt=dt.b;Mt?(b[0]=Tt,b[1]=Ft,b[2]=Gt,b[3]=vt,L.clearBufferuiv(L.COLOR,0,b)):(C[0]=Tt,C[1]=Ft,C[2]=Gt,C[3]=vt,L.clearBufferiv(L.COLOR,0,C))}else U|=L.COLOR_BUFFER_BIT}R&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),z=v},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),T.dispose(),ut.dispose(),X.dispose(),at.dispose(),j.dispose(),y.dispose(),nt.dispose(),N.dispose(),lt.dispose(),bt.dispose(),K.dispose(),st.dispose(),st.removeEventListener("sessionstart",Qo),st.removeEventListener("sessionend",tl),Yn.stop()};function wt(v){v.preventDefault(),Io("WebGLRenderer: Context Lost."),D=!0}function Ut(){Io("WebGLRenderer: Context Restored."),D=!1;let v=le.autoReset,R=ht.enabled,V=ht.autoUpdate,U=ht.needsUpdate,O=ht.type;Ot(),le.autoReset=v,ht.enabled=R,ht.autoUpdate=V,ht.needsUpdate=U,ht.type=O}function mt(v){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Jt(v){let R=v.target;R.removeEventListener("dispose",Jt),xe(R)}function xe(v){In(v),j.remove(v)}function In(v){let R=j.get(v).programs;R!==void 0&&(R.forEach(function(V){K.releaseProgram(V)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,R,V,U,O,pt){R===null&&(R=fe);let Mt=O.isMesh&&O.matrixWorld.determinantAffine()<0,dt=nh(v,R,V,U,O);ft.setMaterial(U,Mt);let vt=V.index,Tt=1;if(U.wireframe===!0){if(vt=N.getWireframeAttribute(V),vt===void 0)return;Tt=2}let Ft=V.drawRange,Gt=V.attributes.position,At=Ft.start*Tt,Ht=(Ft.start+Ft.count)*Tt;pt!==null&&(At=Math.max(At,pt.start*Tt),Ht=Math.min(Ht,(pt.start+pt.count)*Tt)),vt!==null?(At=Math.max(At,0),Ht=Math.min(Ht,vt.count)):Gt!=null&&(At=Math.max(At,0),Ht=Math.min(Ht,Gt.count));let ue=Ht-At;if(ue<0||ue===1/0)return;lt.setup(O,U,dt,V,vt);let ee,te=G;if(vt!==null&&(ee=_.get(vt),te=it,te.setIndex(ee)),O.isMesh)U.wireframe===!0?(ft.setLineWidth(U.wireframeLinewidth*De()),te.setMode(L.LINES)):te.setMode(L.TRIANGLES);else if(O.isLine){let Ee=U.linewidth;Ee===void 0&&(Ee=1),ft.setLineWidth(Ee*De()),O.isLineSegments?te.setMode(L.LINES):O.isLineLoop?te.setMode(L.LINE_LOOP):te.setMode(L.LINE_STRIP)}else O.isPoints?te.setMode(L.POINTS):O.isSprite&&te.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ee=O._multiDrawStarts,Et=O._multiDrawCounts,Ne=O._multiDrawCount,$t=vt?_.get(vt).bytesPerElement:1,Zn=j.get(U).currentProgram.getUniforms();for(let Te=0;Te<Ne;Te++)Zn.setValue(L,"_gl_DrawID",Te),te.render(Ee[Te]/$t,Et[Te])}else if(O.isInstancedMesh)te.renderInstances(At,ue,O.count);else if(V.isInstancedBufferGeometry){let Ee=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Et=Math.min(V.instanceCount,Ee);te.renderInstances(At,ue,Et)}else te.render(At,ue)};function jo(v,R,V,U){z!==null&&v.isNodeMaterial&&z.setObject(U,v),oe===!0&&Z.setState(v,V,!1),v.transparent===!0&&v.side===Ke&&v.forceSinglePass===!1?(v.side=Be,v.needsUpdate=!0,ki(v,R,U),v.side=Wn,v.needsUpdate=!0,ki(v,R,U),v.side=Ke):ki(v,R,U)}this.compile=function(v,R,V=null){V===null&&(V=v),z!==null&&z.renderStart(v,R,V),E=X.get(V),E.init(R),M.push(E),V.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),v!==V&&v.traverseVisible(function(O){O.isLight&&O.layers.test(R.layers)&&(E.pushLight(O),O.castShadow&&E.pushShadow(O))}),E.setupLights(),z!==null&&z.updateLights(E.state.lightsArray),_e=this.localClippingEnabled,oe=Z.init(this.clippingPlanes,_e),oe===!0&&Z.setGlobalState(this.clippingPlanes,R),z!==null&&ht.render(E.state.shadowsArray,V,R);let U=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let pt=O.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let dt=pt[Mt];jo(dt,V,R,O),U.add(dt)}else jo(pt,V,R,O),U.add(pt)}),E=M.pop(),z!==null&&z.renderEnd(),U},this.compileAsync=function(v,R,V=null){let U=this.compile(v,R,V);return new Promise(O=>{function pt(){if(U.forEach(function(Mt){let vt=j.get(Mt).currentProgram;(vt===void 0||vt.isReady())&&U.delete(Mt)}),U.size===0){O(v);return}setTimeout(pt,10)}Qt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ra=null;function th(v){Ra&&Ra(v)}function Qo(){Yn.stop()}function tl(){Yn.start()}let Yn=new kc;Yn.setAnimationLoop(th),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(v){Ra=v,st.setAnimationLoop(v),v===null?Yn.stop():Yn.start()},st.addEventListener("sessionstart",Qo),st.addEventListener("sessionend",tl),this.render=function(v,R){if(R!==void 0&&R.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(v,R);let V=st.enabled===!0&&st.isPresenting===!0,U=F!==null&&(rt===null||V)&&F.begin(I,rt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(R),R=st.getCamera()),v.isScene===!0&&v.onBeforeRender(I,v,R,rt),E=X.get(v,M.length),E.init(R),E.state.textureUnits=at.getTextureUnits(),M.push(E),kt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?ce.setFromArrayCamera(R):Bt.setFromProjectionMatrix(kt,Ze,R.reversedDepth),_e=this.localClippingEnabled,oe=Z.init(this.clippingPlanes,_e),w=ut.get(v,g.length),w.init(),g.push(w),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let Mt=I.xr.getDepthSensingMesh();Mt!==null&&Pa(Mt,R,-1/0,I.sortObjects)}Pa(v,R,0,I.sortObjects),w.finish(),z!==null&&z.updateLights(E.state.lightsArray),I.sortObjects===!0&&w.sort(Lt,ae),Le=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Le&&T.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),oe===!0&&Z.beginShadows();let O=E.state.shadowsArray;if(ht.render(O,v,R),oe===!0&&Z.endShadows(),(U&&F.hasRenderPass())===!1){let Mt=w.opaque,dt=w.transmissive;if(E.setupLights(),R.isArrayCamera){let vt=R.cameras;if(dt.length>0)for(let Tt=0,Ft=vt.length;Tt<Ft;Tt++){let Gt=vt[Tt];nl(Mt,dt,v,Gt)}Le&&T.render(v);for(let Tt=0,Ft=vt.length;Tt<Ft;Tt++){let Gt=vt[Tt];el(w,v,Gt,Gt.viewport)}}else dt.length>0&&nl(Mt,dt,v,R),Le&&T.render(v),el(w,v,R)}rt!==null&&k===0&&(at.updateMultisampleRenderTarget(rt),at.updateRenderTargetMipmap(rt)),U&&F.end(I),v.isScene===!0&&v.onAfterRender(I,v,R),lt.resetDefaultState(),W=-1,Q=null,M.pop(),M.length>0?(E=M[M.length-1],at.setTextureUnits(E.state.textureUnits),oe===!0&&Z.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,z!==null&&z.renderEnd()};function Pa(v,R,V,U){if(v.visible===!1)return;if(v.layers.test(R.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(R);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Mt=R.isArrayCamera?ce:Bt;if(!v.frustumCulled||v.intersectsFrustum(Mt)){U&&he.setFromMatrixPosition(v.matrixWorld).applyMatrix4(kt);let dt=nt.update(v),vt=v.material;vt.visible&&w.push(v,dt,vt,V,he.z,null,R)}}else if(v.isMesh||v.isLine||v.isPoints){let Mt=R.isArrayCamera?ce:Bt;if(!v.frustumCulled||v.intersectsFrustum(Mt)){let dt=nt.update(v),vt=v.material;if(U&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),he.copy(v.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),he.copy(dt.boundingSphere.center)),he.applyMatrix4(v.matrixWorld).applyMatrix4(kt)),Array.isArray(vt)){let Tt=dt.groups;for(let Ft=0,Gt=Tt.length;Ft<Gt;Ft++){let At=Tt[Ft],Ht=vt[At.materialIndex];Ht&&Ht.visible&&w.push(v,dt,Ht,V,he.z,At,R)}}else vt.visible&&w.push(v,dt,vt,V,he.z,null,R)}}}let pt=v.children;for(let Mt=0,dt=pt.length;Mt<dt;Mt++)Pa(pt[Mt],R,V,U)}function el(v,R,V,U){let{opaque:O,transmissive:pt,transparent:Mt}=v;E.setupLightsView(V),oe===!0&&Z.setGlobalState(I.clippingPlanes,V),U&&ft.viewport(et.copy(U)),O.length>0&&Ps(O,R,V),pt.length>0&&Ps(pt,R,V),Mt.length>0&&Ps(Mt,R,V),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function nl(v,R,V,U){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[U.id]===void 0){let At=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[U.id]=new We(1,1,{generateMipmaps:!0,type:At?ln:qe,minFilter:Cn,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let pt=E.state.transmissionRenderTarget[U.id],Mt=U.viewport||et;pt.setSize(Mt.z*I.transmissionResolutionScale,Mt.w*I.transmissionResolutionScale);let dt=I.getRenderTarget(),vt=I.getActiveCubeFace(),Tt=I.getActiveMipmapLevel();I.setRenderTarget(pt),I.getClearColor(Y),gt=I.getClearAlpha(),gt<1&&I.setClearColor(16777215,.5),I.clear(),Le&&T.render(V);let Ft=I.toneMapping;I.toneMapping=mn;let Gt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),E.setupLightsView(U),oe===!0&&Z.setGlobalState(I.clippingPlanes,U),Ps(v,V,U),at.updateMultisampleRenderTarget(pt),at.updateRenderTargetMipmap(pt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let Ht=0,ue=R.length;Ht<ue;Ht++){let ee=R[Ht],{object:te,geometry:Ee,material:Et,group:Ne}=ee;if(Et.side===Ke&&te.layers.test(U.layers)){let $t=Et.side;Et.side=Be,Et.needsUpdate=!0,il(te,V,U,Ee,Et,Ne),Et.side=$t,Et.needsUpdate=!0,At=!0}}At===!0&&(at.updateMultisampleRenderTarget(pt),at.updateRenderTargetMipmap(pt))}I.setRenderTarget(dt,vt,Tt),I.setClearColor(Y,gt),Gt!==void 0&&(U.viewport=Gt),I.toneMapping=Ft}function Ps(v,R,V){let U=R.isScene===!0?R.overrideMaterial:null;for(let O=0,pt=v.length;O<pt;O++){let Mt=v[O],{object:dt,geometry:vt,group:Tt}=Mt,Ft=Mt.material;Ft.allowOverride===!0&&U!==null&&(Ft=U),dt.layers.test(V.layers)&&il(dt,R,V,vt,Ft,Tt)}}function il(v,R,V,U,O,pt){z!==null&&O.isNodeMaterial&&z.setObject(v,O),v.onBeforeRender(I,R,V,U,O,pt),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(I,R,V,U,v,pt),O.transparent===!0&&O.side===Ke&&O.forceSinglePass===!1?(O.side=Be,O.needsUpdate=!0,I.renderBufferDirect(V,R,U,O,v,pt),O.side=Wn,O.needsUpdate=!0,I.renderBufferDirect(V,R,U,O,v,pt),O.side=Ke):I.renderBufferDirect(V,R,U,O,v,pt),v.onAfterRender(I,R,V,U,O,pt)}function sl(v){let R=0;for(let V of v)V.texture!==null&&R++;return R}function ki(v,R,V){R.isScene!==!0&&(R=fe);let U=j.get(v),O=E.state.lights,pt=E.state.shadowsArray,Mt=O.state.version,dt=K.getParameters(v,O.state,pt,R,V,E.state.lightProbeGridArray),vt=K.getProgramCacheKey(dt),Tt=U.programs;U.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,U.fog=R.fog;let Ft=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;U.envMap=y.get(v.envMap||U.environment,Ft),U.envMapRotation=U.environment!==null&&v.envMap===null?R.environmentRotation:v.envMapRotation,Tt===void 0&&(v.addEventListener("dispose",Jt),Tt=new Map,U.programs=Tt,U.programVariants=new Map);let Gt=Tt.get(vt);if(Gt!==void 0){if(U.currentProgram===Gt&&U.lightsStateVersion===Mt)return al(v,dt),Gt}else dt.uniforms=K.getUniforms(v),z!==null&&v.isNodeMaterial&&z.build(v,V,dt),v.onBeforeCompile(dt,I),Gt=K.acquireProgram(dt,vt),Tt.set(vt,Gt),U.uniforms=dt.uniforms;let At=U.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=Z.uniform),al(v,dt),U.needsLights=sh(v),U.lightsStateVersion=Mt,U.needsLights&&(At.ambientLightColor.value=O.state.ambient,At.lightProbe.value=O.state.probe,At.sunLights.value=O.state.sun,At.sunLightShadows.value=O.state.sunShadow,At.directionalLights.value=O.state.directional,At.directionalLightShadows.value=O.state.directionalShadow,At.spotLights.value=O.state.spot,At.spotLightShadows.value=O.state.spotShadow,At.rectAreaLights.value=O.state.rectArea,At.ltc_1.value=O.state.rectAreaLTC1,At.ltc_2.value=O.state.rectAreaLTC2,At.pointLights.value=O.state.point,At.pointLightShadows.value=O.state.pointShadow,At.hemisphereLights.value=O.state.hemi,At.sunShadowMatrix.value=O.state.sunShadowMatrix,At.sunShadowCascade.value=O.state.sunShadowCascade,At.directionalShadowMatrix.value=O.state.directionalShadowMatrix,At.spotLightMatrix.value=O.state.spotLightMatrix,At.spotLightMap.value=O.state.spotLightMap,At.pointShadowMatrix.value=O.state.pointShadowMatrix),U.numLightProbeGrids=sl(E.state.lightProbeGridArray),U.currentProgram=Gt,U.uniformsList=null,Gt}function eh(v,R,V,U,O){let pt=j.get(v),Mt=pt.currentProgram.id+","+U+","+O,dt=pt.programVariants.get(Mt);return dt===void 0?(dt=ki(v,R,V),pt.programVariants.set(Mt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=U,pt.toneMapping=O),dt}function rl(v){if(v.uniformsList===null){let R=v.currentProgram.getUniforms();v.uniformsList=Bi.seqWithValue(R.seq,v.uniforms)}return v.uniformsList}function al(v,R){let V=j.get(v);V.outputColorSpace=R.outputColorSpace,V.batching=R.batching,V.batchingColor=R.batchingColor,V.instancing=R.instancing,V.instancingColor=R.instancingColor,V.instancingMorph=R.instancingMorph,V.skinning=R.skinning,V.morphTargets=R.morphTargets,V.morphNormals=R.morphNormals,V.morphColors=R.morphColors,V.morphTargetsCount=R.morphTargetsCount,V.numClippingPlanes=R.numClippingPlanes,V.numIntersection=R.numClipIntersection,V.vertexAlphas=R.vertexAlphas,V.vertexTangents=R.vertexTangents,V.toneMapping=R.toneMapping}function nh(v,R,V,U,O){R.isScene!==!0&&(R=fe),at.resetTextureUnits();let pt=R.fog,Mt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?R.environment:null,dt=rt===null?I.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Wt.workingColorSpace,vt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Tt=y.get(U.envMap||Mt,vt),Ft=U.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Gt=!!V.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),At=!!V.morphAttributes.position,Ht=!!V.morphAttributes.normal,ue=!!V.morphAttributes.color,ee=mn;U.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ee=I.toneMapping);let te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ee=te!==void 0?te.length:0,Et=j.get(U),Ne=E.state.lights;if(oe===!0&&(_e===!0||v!==Q)){let se=v===Q&&U.id===W;Z.setState(U,v,se)}let $t=!1,Zn=!1;U.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ne.state.version||O.isBatchedMesh&&Et.batching===!1||!O.isBatchedMesh&&Et.batching===!0||O.isBatchedMesh&&Et.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Et.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Et.instancing===!1||!O.isInstancedMesh&&Et.instancing===!0||O.isSkinnedMesh&&Et.skinning===!1||!O.isSkinnedMesh&&Et.skinning===!0||O.isInstancedMesh&&Et.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Et.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Et.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Et.instancingMorph===!1&&O.morphTexture!==null||Et.envMap!==Tt||U.fog===!0&&Et.fog!==pt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Z.numPlanes||Et.numIntersection!==Z.numIntersection)||Et.vertexAlphas!==Ft||Et.vertexTangents!==Gt||Et.morphTargets!==At||Et.morphNormals!==Ht||Et.morphColors!==ue||Et.morphTargetsCount!==Ee||Et.numLightProbeGrids!==sl(E.state.lightProbeGridArray)?$t=!0:(Et.outputColorSpace!==dt||Et.toneMapping!==ee)&&(Zn=!0):($t=!0,Et.__version=U.version);let Te=Et.currentProgram;($t===!0||Zn===!0)&&(Te=Zn===!0?eh(U,R,O,dt,ee):ki(U,R,O),z&&U.isNodeMaterial&&z.onUpdateProgram(U,Te,Et));let Is=!1,Ln=!1,Jn=!1,Zt=Te.getUniforms(),Me=Et.uniforms;if(ft.useProgram(Te.program)&&(Is=!0,Ln=!0,Jn=!0),U.id!==W&&(W=U.id,Ln=!0),Is||Q!==v){ft.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Zt.setValue(L,"projectionMatrix",v.projectionMatrix),Zt.setValue(L,"viewMatrix",v.matrixWorldInverse);let ve=Zt.map.cameraPosition;ve!==void 0&&ve.setValue(L,ke.setFromMatrixPosition(v.matrixWorld)),jt.logarithmicDepthBuffer&&Zt.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Zt.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Ln=!0,Jn=!0)}if(Et.needsLights&&(Ne.state.sunShadowMap.length>0&&Zt.setValue(L,"sunShadowMap",Ne.state.sunShadowMap,at),Ne.state.directionalShadowMap.length>0&&Zt.setValue(L,"directionalShadowMap",Ne.state.directionalShadowMap,at),Ne.state.spotShadowMap.length>0&&Zt.setValue(L,"spotShadowMap",Ne.state.spotShadowMap,at),Ne.state.pointShadowMap.length>0&&Zt.setValue(L,"pointShadowMap",Ne.state.pointShadowMap,at)),O.isSkinnedMesh){Zt.setOptional(L,O,"bindMatrix"),Zt.setOptional(L,O,"bindMatrixInverse");let se=O.skeleton;se&&(se.boneTexture===null&&se.computeBoneTexture(),Zt.setValue(L,"boneTexture",se.boneTexture,at))}O.isBatchedMesh&&(Zt.setOptional(L,O,"batchingTexture"),Zt.setValue(L,"batchingTexture",O._matricesTexture,at),Zt.setOptional(L,O,"batchingIdTexture"),Zt.setValue(L,"batchingIdTexture",O._indirectTexture,at),Zt.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Zt.setValue(L,"batchingColorTexture",O._colorsTexture,at));let Qe=V.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&$.update(O,V,Te),(Ln||Et.receiveShadow!==O.receiveShadow)&&(Et.receiveShadow=O.receiveShadow,Zt.setValue(L,"receiveShadow",O.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&R.environment!==null&&(Me.envMapIntensity.value=R.environmentIntensity),Me.dfgLUT!==void 0&&(Me.dfgLUT.value=Pm()),Ln){if(Zt.setValue(L,"toneMappingExposure",I.toneMappingExposure),Et.needsLights&&ih(Me,Jn),pt&&U.fog===!0&&ot.refreshFogUniforms(Me,pt),ot.refreshMaterialUniforms(Me,U,_t,Ct,E.state.transmissionRenderTarget[v.id]),Et.needsLights&&Et.numLightProbeGrids>0){let se=A,ve=0;for(let xn of E.state.lightProbeGridArray)xn.texture!==null&&(se.textures[ve]=xn.texture,se.min[ve]=xn.boundingBox.min,se.max[ve]=xn.boundingBox.max,se.resolution[ve]=xn.resolution,ve++);for(let xn in se)se[xn].length=ve;Me.probesSH.value=se.textures,Me.probesMin.value=se.min,Me.probesMax.value=se.max,Me.probesResolution.value=se.resolution}Bi.upload(L,rl(Et),Me,at)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Bi.upload(L,rl(Et),Me,at),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Zt.setValue(L,"center",O.center),Zt.setValue(L,"modelViewMatrix",O.modelViewMatrix),Zt.setValue(L,"normalMatrix",O.normalMatrix),Zt.setValue(L,"modelMatrix",O.matrixWorld),U.uniformsGroups!==void 0){let se=U.uniformsGroups;for(let ve=0,xn=se.length;ve<xn;ve++){let ll=se[ve];bt.update(ll,Te),bt.bind(ll,Te)}}return Te}function ih(v,R){v.ambientLightColor.needsUpdate=R,v.lightProbe.needsUpdate=R,v.sunLights.needsUpdate=R,v.sunLightShadows.needsUpdate=R,v.directionalLights.needsUpdate=R,v.directionalLightShadows.needsUpdate=R,v.pointLights.needsUpdate=R,v.pointLightShadows.needsUpdate=R,v.spotLights.needsUpdate=R,v.spotLightShadows.needsUpdate=R,v.rectAreaLights.needsUpdate=R,v.hemisphereLights.needsUpdate=R}function sh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(v,R,V){let U=j.get(v);U.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),j.get(v.texture).__webglTexture=R,j.get(v.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:V,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,R){let V=j.get(v);V.__webglFramebuffer=R,V.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(v,R=0,V=0){rt=v,J=R,k=V;let U=null,O=!1,pt=!1;if(v){let dt=j.get(v);if(dt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(L.FRAMEBUFFER,dt.__webglFramebuffer),et.copy(v.viewport),St.copy(v.scissor),Pt=v.scissorTest,ft.viewport(et),ft.scissor(St),ft.setScissorTest(Pt),W=-1;return}else if(dt.__webglFramebuffer===void 0)at.setupRenderTarget(v);else if(dt.__hasExternalTextures)at.rebindTextures(v,j.get(v.texture).__webglTexture,j.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ft=v.depthTexture;if(dt.__boundDepthTexture!==Ft){if(Ft!==null&&j.has(Ft)&&(v.width!==Ft.image.width||v.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(v)}}let vt=v.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(pt=!0);let Tt=j.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Tt[R])?U=Tt[R][V]:U=Tt[R],O=!0):v.samples>0&&at.useMultisampledRTT(v)===!1?U=j.get(v).__webglMultisampledFramebuffer:Array.isArray(Tt)?U=Tt[V]:U=Tt,et.copy(v.viewport),St.copy(v.scissor),Pt=v.scissorTest}else et.copy(Rt).multiplyScalar(_t).floor(),St.copy(Vt).multiplyScalar(_t).floor(),Pt=ct;if(V!==0&&(U=q),ft.bindFramebuffer(L.FRAMEBUFFER,U)&&ft.drawBuffers(v,U),ft.viewport(et),ft.scissor(St),ft.setScissorTest(Pt),O){let dt=j.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+R,dt.__webglTexture,V)}else if(pt){let dt=R;for(let vt=0;vt<v.textures.length;vt++){let Tt=j.get(v.textures[vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+vt,Tt.__webglTexture,V,dt)}}else if(v!==null&&V!==0){let dt=j.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,V)}W=-1};function ol(v){let R=j.get(v);return(R.__readFormat!==v.format||R.__readType!==v.type)&&(R.__readFormat=v.format,R.__readType=v.type,R.__formatReadable=jt.textureFormatReadable(v.format),R.__typeReadable=jt.textureTypeReadable(v.type)),R}this.readRenderTargetPixels=function(v,R,V,U,O,pt,Mt,dt=0){if(!(v&&v.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=j.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(vt=vt[Mt],Array.isArray(vt)&&(vt=vt[0])),vt){ft.bindFramebuffer(L.FRAMEBUFFER,vt);try{let Tt=v.textures[dt],Ft=Tt.format,Gt=Tt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let At=ol(Tt);if(At.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=v.width-U&&V>=0&&V<=v.height-O&&L.readPixels(R,V,U,O,tt.convert(Ft),tt.convert(Gt),pt)}finally{let Tt=rt!==null?j.get(rt).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(v,R,V,U,O,pt,Mt,dt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=j.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Mt!==void 0&&(vt=vt[Mt],Array.isArray(vt)&&(vt=vt[0])),vt)if(R>=0&&R<=v.width-U&&V>=0&&V<=v.height-O){ft.bindFramebuffer(L.FRAMEBUFFER,vt);let Tt=v.textures[dt],Ft=Tt.format,Gt=Tt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt);let At=ol(Tt);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),L.readPixels(R,V,U,O,tt.convert(Ft),tt.convert(Gt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ue=rt!==null?j.get(rt).__webglFramebuffer:null;ft.bindFramebuffer(L.FRAMEBUFFER,ue);let ee=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await fc(L,ee,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ht),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ht),L.deleteSync(ee),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,R=null,V=0){let U=Math.pow(2,-V),O=Math.floor(v.image.width*U),pt=Math.floor(v.image.height*U),Mt=R!==null?R.x:0,dt=R!==null?R.y:0;at.setTexture2D(v,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,Mt,dt,O,pt),ft.unbindTexture()},this.copyTextureToTexture=function(v,R,V=null,U=null,O=0,pt=0){let Mt,dt,vt,Tt,Ft,Gt,At,Ht,ue,ee=v.isCompressedTexture?v.mipmaps[pt]:v.image;if(V!==null)Mt=V.max.x-V.min.x,dt=V.max.y-V.min.y,vt=V.isBox3?V.max.z-V.min.z:1,Tt=V.min.x,Ft=V.min.y,Gt=V.isBox3?V.min.z:0;else{let Zt=Math.pow(2,-O);Mt=Math.floor(ee.width*Zt),dt=Math.floor(ee.height*Zt),v.isDataArrayTexture?vt=ee.depth:v.isData3DTexture?vt=Math.floor(ee.depth*Zt):vt=1,Tt=0,Ft=0,Gt=0}U!==null?(At=U.x,Ht=U.y,ue=U.z):(At=0,Ht=0,ue=0);let te=tt.convert(R.format),Ee=tt.convert(R.type),Et;R.isData3DTexture?(at.setTexture3D(R,0),Et=L.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(at.setTexture2DArray(R,0),Et=L.TEXTURE_2D_ARRAY):(at.setTexture2D(R,0),Et=L.TEXTURE_2D),ft.activeTexture(L.TEXTURE0),ft.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,R.flipY),ft.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),ft.pixelStorei(L.UNPACK_ALIGNMENT,R.unpackAlignment);let Ne=ft.getParameter(L.UNPACK_ROW_LENGTH),$t=ft.getParameter(L.UNPACK_IMAGE_HEIGHT),Zn=ft.getParameter(L.UNPACK_SKIP_PIXELS),Te=ft.getParameter(L.UNPACK_SKIP_ROWS),Is=ft.getParameter(L.UNPACK_SKIP_IMAGES);ft.pixelStorei(L.UNPACK_ROW_LENGTH,ee.width),ft.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ee.height),ft.pixelStorei(L.UNPACK_SKIP_PIXELS,Tt),ft.pixelStorei(L.UNPACK_SKIP_ROWS,Ft),ft.pixelStorei(L.UNPACK_SKIP_IMAGES,Gt);let Ln=v.isDataArrayTexture||v.isData3DTexture,Jn=R.isDataArrayTexture||R.isData3DTexture;if(v.isDepthTexture){let Zt=j.get(v),Me=j.get(R),Qe=j.get(Zt.__renderTarget),se=j.get(Me.__renderTarget);ft.bindFramebuffer(L.READ_FRAMEBUFFER,Qe.__webglFramebuffer),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ve=0;ve<vt;ve++)Ln&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,j.get(v).__webglTexture,O,Gt+ve),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,j.get(R).__webglTexture,pt,ue+ve)),L.blitFramebuffer(Tt,Ft,Tt+Mt,Ft+dt,At,Ht,At+Mt,Ht+dt,L.DEPTH_BUFFER_BIT,L.NEAREST);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||j.has(v)){let Zt=j.get(v),Me=j.get(R);ft.bindFramebuffer(L.READ_FRAMEBUFFER,P),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let Qe=0;Qe<vt;Qe++)Ln?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Zt.__webglTexture,O,Gt+Qe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Zt.__webglTexture,O),Jn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Me.__webglTexture,pt,ue+Qe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,pt),O!==0?L.blitFramebuffer(Tt,Ft,Tt+Mt,Ft+dt,At,Ht,At+Mt,Ht+dt,L.COLOR_BUFFER_BIT,L.NEAREST):Jn?L.copyTexSubImage3D(Et,pt,At,Ht,ue+Qe,Tt,Ft,Mt,dt):L.copyTexSubImage2D(Et,pt,At,Ht,Tt,Ft,Mt,dt);ft.bindFramebuffer(L.READ_FRAMEBUFFER,null),ft.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Jn?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Et,pt,At,Ht,ue,Mt,dt,vt,te,Ee,ee.data):R.isCompressedArrayTexture?L.compressedTexSubImage3D(Et,pt,At,Ht,ue,Mt,dt,vt,te,ee.data):L.texSubImage3D(Et,pt,At,Ht,ue,Mt,dt,vt,te,Ee,ee):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pt,At,Ht,Mt,dt,te,Ee,ee.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pt,At,Ht,ee.width,ee.height,te,ee.data):L.texSubImage2D(L.TEXTURE_2D,pt,At,Ht,Mt,dt,te,Ee,ee);ft.pixelStorei(L.UNPACK_ROW_LENGTH,Ne),ft.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$t),ft.pixelStorei(L.UNPACK_SKIP_PIXELS,Zn),ft.pixelStorei(L.UNPACK_SKIP_ROWS,Te),ft.pixelStorei(L.UNPACK_SKIP_IMAGES,Is),pt===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&L.generateMipmap(Et),ft.unbindTexture()},this.initRenderTarget=function(v){j.get(v).__webglFramebuffer===void 0&&at.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?at.setTextureCube(v,0):v.isData3DTexture?at.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?at.setTexture2DArray(v,0):at.setTexture2D(v,0),ft.unbindTexture()},this.resetState=function(){J=0,k=0,rt=null,ft.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ze}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var jc="data:image/webp;base64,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";var ge=document.querySelector("[data-logo3d]");ge&&Dm().catch(i=>console.warn("[PIXELBY] 3D logo unavailable, showing static logo.",i));var Vi=Math.PI*2,qn=(i,t,e)=>Math.max(t,Math.min(e,i)),Qc=i=>1-(1-i)**3,Lm=i=>1+2.2*(i-1)**3+1.2*(i-1)**2;async function Dm(){let i=window.matchMedia("(max-width: 959px), (pointer: coarse)").matches,t=window.matchMedia("(pointer: fine)").matches,e=new Ta({antialias:!i,alpha:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,i?1.25:1.5)),e.outputColorSpace=Re,e.setClearColor(0,0);let n=e.domElement;n.setAttribute("aria-hidden","true");let s=await new fs().loadAsync(jc);s.colorSpace=Re,s.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy());let r=s.image.width,a=s.image.height,o=2.2,l=o*r/a,c=.26,u=i?24:44,p=new es,h=new Ue(30,1,.1,50),m=o*1.4;h.position.set(0,0,m/(2*Math.tan(h.fov*Math.PI/360)));let x=new dn,S=new dn;x.add(S),p.add(x);let f=new Ve({side:Ke,uniforms:{map:{value:s},uTexel:{value:new qt(1/r,1/a)},uKey:{value:new B},uRim:{value:new B},uDepth:{value:c},uPulse:{value:0}},vertexShader:`
      uniform float uDepth;
      varying vec2 vUv;
      varying float vT;
      void main() {
        vUv = uv;
        vec4 p = instanceMatrix * vec4(position, 1.0);
        vT = clamp(-p.z / uDepth, 0.0, 1.0);
        gl_Position = projectionMatrix * modelViewMatrix * p;
      }`,fragmentShader:`
      uniform sampler2D map;
      uniform vec2 uTexel;
      uniform vec3 uKey;
      uniform vec3 uRim;
      uniform float uPulse;
      varying vec2 vUv;
      varying float vT;
      void main() {
        vec4 art = texture2D(map, vUv);
        if (art.a < 0.5) discard;
        vec2 o = uTexel * 3.0;
        float gx = texture2D(map, vUv + vec2(o.x, 0.0)).a - texture2D(map, vUv - vec2(o.x, 0.0)).a;
        float gy = texture2D(map, vUv + vec2(0.0, o.y)).a - texture2D(map, vUv - vec2(0.0, o.y)).a;
        float edge = clamp(length(vec2(gx, gy)) * 2.0, 0.0, 1.0);
        vec3 n = normalize(vec3(-gx, -gy, 0.08));
        if (!gl_FrontFacing) n.z = -n.z;
        float key = max(dot(n, normalize(uKey)), 0.0);
        float rim = pow(max(dot(n, normalize(uRim)), 0.0), 3.0);
        vec3 charcoal = vec3(0.012, 0.011, 0.017);
        vec3 base = mix(charcoal * 1.6, charcoal * 0.6, vT);
        vec3 purple = vec3(0.30, 0.10, 0.95);
        // Flat layer faces (seen when edge-on) stay dark; true edges catch the light
        float lit = mix(0.12, 1.0, edge);
        vec3 col = base + purple * key * lit * (0.75 - 0.6 * vT) + vec3(0.9) * rim * lit * 0.35 * (1.0 - vT);
        col = mix(col, art.rgb * 0.5 + col * 0.5, 0.25 * (1.0 - vT) * edge);
        // Back face: dark silhouette with a glowing purple outline
        if (!gl_FrontFacing) col = mix(vec3(0.02, 0.015, 0.035), purple * 0.9, edge * 0.8);
        col += purple * uPulse * (0.6 + 0.4 * edge);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }`}),d=new os(new an(l,o),f,u),b=new Oe;for(let j=0;j<u;j++)b.position.set(0,0,-c*(j+1)/u),b.updateMatrix(),d.setMatrixAt(j,b.matrix);S.add(d);let C=new Ae(new an(l,o),new ti({map:s,transparent:!0,alphaTest:.004,toneMapped:!1,depthWrite:!1}));C.position.z=.001,C.renderOrder=2,S.add(C);let A={blending:Ur,blendSrc:Ui,blendDst:Ui,blendSrcAlpha:Fr,blendDstAlpha:Ui},w=new Ve({uniforms:{map:{value:s},uPos:{value:0},uAmt:{value:0}},transparent:!0,depthWrite:!1,...A,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform sampler2D map; uniform float uPos; uniform float uAmt; varying vec2 vUv;
      void main(){
        float a = step(0.5, texture2D(map, vUv).a);
        float d = (vUv.x + vUv.y * 0.6) - uPos;
        float band = exp(-d * d * 60.0);
        gl_FragColor = vec4(vec3(0.85, 0.75, 1.0) * band * a * uAmt, 0.0);
      }`}),E=new Ae(new an(l,o),w);E.position.z=.002,E.renderOrder=3,S.add(E);let g=-o/2-.08,M=new Ve({uniforms:{map:{value:s},uAlpha:{value:.2}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform sampler2D map; uniform float uAlpha; varying vec2 vUv;
      void main(){
        vec4 c = texture2D(map, vUv);
        float fade = smoothstep(0.45, 0.0, vUv.y) * uAlpha;
        gl_FragColor = vec4(c.rgb, c.a * fade);
        #include <colorspace_fragment>
      }`}),F=new Ae(new an(l,o),M);F.scale.y=-1,p.add(F);let I=document.createElement("canvas");I.width=I.height=128;let D=I.getContext("2d"),z=D.createRadialGradient(64,64,0,64,64,64);z.addColorStop(0,"rgba(166,106,255,0.9)"),z.addColorStop(.4,"rgba(118,37,232,0.35)"),z.addColorStop(1,"rgba(118,37,232,0)"),D.fillStyle=z,D.fillRect(0,0,128,128);let q=new Ae(new an(l*1.3,l*.5),new ti({map:new cs(I),transparent:!0,depthWrite:!1,blending:_s,opacity:.7}));q.rotation.x=-Math.PI/2,q.position.y=g,p.add(q);let P=i?26:56,H=[],J=[],k=[],rt=[],W=[[.46,.15,.91],[.65,.42,1],[1,1,1]];for(let j=0;j<P;j++){let at,y;do at=(Math.random()*2-1)*2.2,y=-1.6+Math.random()*2.3;while(Math.abs(at)<l*.55&&y>-.5);let _=(Math.random()*2-1)*1.55;H.push(at,_,y),J.push(at,_,y),k.push(...W[j%3]),rt.push(.05+Math.random()*.12)}let Q=new $e;Q.setAttribute("position",new be(J,3)),Q.setAttribute("color",new be(k,3));let et=new Ri(Q,new ni({size:i?.06:.05,vertexColors:!0,transparent:!0,opacity:.85,depthWrite:!1}));p.add(et);let St=i?40:80,Pt=new Float32Array(St*3),Y=new Float32Array(St*3),gt=[];for(let j=0;j<St;j++)gt.push(...W[j%3]);let yt=new $e;yt.setAttribute("position",new be(Pt,3)),yt.setAttribute("color",new be(gt,3));let Ct=new ni({size:.07,vertexColors:!0,transparent:!0,opacity:0,depthWrite:!1}),_t=new Ri(yt,Ct);p.add(_t);let Lt=99;function ae(){for(let j=0;j<St;j++){let at=Math.random()*Vi,y=Math.random()*.8;Pt[j*3]=Math.cos(at)*y*l*.5,Pt[j*3+1]=Math.sin(at)*y*o*.5+x.position.y,Pt[j*3+2]=Math.random()*.3;let _=1.4+Math.random()*2.4;Y[j*3]=Math.cos(at)*_,Y[j*3+1]=Math.sin(at)*_+.6,Y[j*3+2]=(Math.random()-.3)*1.5}yt.attributes.position.array.set(Pt),yt.attributes.position.needsUpdate=!0,Lt=0}ge.prepend(n);let Rt=()=>{let j=n.clientWidth,at=n.clientHeight;!j||!at||(e.setSize(j,at,!1),h.aspect=j/at,h.updateProjectionMatrix())};new ResizeObserver(Rt).observe(ge),Rt();let Vt=new ms,ct={rotY:0,rotX:0,velY:0,velX:0,followX:0,followY:0,dragging:!1,lastInteract:-10,spin:null,pulse:0},Bt=new qt,ce=new B(99,99,0),oe=!1;function _e(j=1){if(ct.spin)return;let at=Vt.getElapsed(),y=ct.rotY,_=Math.round(y/Vi)*Vi+j*Vi;ct.spin={start:at,from:y,to:_},ct.velY=0,ct.pulse=1,ct.lastInteract=at,ae(),ge.classList.remove("is-flash"),ge.offsetWidth,ge.classList.add("is-flash")}ge.style.touchAction="pan-y";let kt=null;ge.addEventListener("pointerdown",j=>{j.button===0&&(kt={x:j.clientX,y:j.clientY,t:performance.now(),lastX:j.clientX,lastY:j.clientY,moved:0,id:j.pointerId},ct.dragging=!0,ct.velY=0,ge.classList.add("is-grabbing"))}),window.addEventListener("pointermove",j=>{let at=ge.getBoundingClientRect();if(t){Bt.set(qn((j.clientX-(at.left+at.width/2))/(window.innerWidth/2),-1,1),qn((j.clientY-(at.top+at.height/2))/(window.innerHeight/2),-1,1));let N=n.getBoundingClientRect(),nt=(j.clientX-N.left)/N.width*2-1,K=-((j.clientY-N.top)/N.height)*2+1;oe=Math.abs(nt)<=1.2&&Math.abs(K)<=1.2;let ot=new B(nt,K,.5).unproject(h).sub(h.position).normalize();ce.copy(h.position).addScaledVector(ot,-h.position.z/ot.z),ct.lastInteract=Vt.getElapsed()}if(!kt||j.pointerId!==kt.id)return;let y=j.clientX-kt.lastX,_=j.clientY-kt.lastY;if(kt.lastX=j.clientX,kt.lastY=j.clientY,kt.moved+=Math.abs(y)+Math.abs(_),kt.moved>6)try{ge.setPointerCapture(j.pointerId)}catch{}ct.rotY+=y*.011,ct.velY=y*.011,t&&(ct.rotX=qn(ct.rotX+_*.006,-.55,.55)),ct.lastInteract=Vt.getElapsed()},{passive:!0});let ke=(j,at)=>{if(!kt||j&&j.pointerId!==kt.id)return;let y=performance.now()-kt.t<400&&kt.moved<8;ct.dragging=!1,ge.classList.remove("is-grabbing"),!at&&y&&_e(Bt.x<0?-1:1),kt=null};window.addEventListener("pointerup",j=>ke(j,!1)),window.addEventListener("pointercancel",j=>ke(j,!0)),ge.tabIndex=0,ge.setAttribute("role","img"),ge.setAttribute("aria-label","Interactive 3D PIXELBY logo. Use the arrow keys to rotate and Enter to spin."),ge.addEventListener("keydown",j=>{let at=j.key;(at==="ArrowLeft"||at==="ArrowRight")&&(ct.velY=(at==="ArrowLeft"?-1:1)*.12,ct.lastInteract=Vt.getElapsed(),j.preventDefault()),(at==="ArrowUp"||at==="ArrowDown")&&(ct.rotX=qn(ct.rotX+(at==="ArrowUp"?-.12:.12),-.55,.55),ct.lastInteract=Vt.getElapsed(),j.preventDefault()),(at==="Enter"||at===" ")&&(_e(1),j.preventDefault())}),window.addEventListener("pixelby:spin",()=>_e(1));let he=ge.closest(".hero")||document.body,fe=0,Le=()=>{let j=he.getBoundingClientRect();fe=qn(-j.top/Math.max(1,j.height),0,1)};window.addEventListener("scroll",Le,{passive:!0}),Le();let De=!0;new IntersectionObserver(([j])=>{De=j.isIntersecting}).observe(ge);let L=new B(1,.35,.55),ze=new B(-.9,1,.4),Qt=new Je,jt=null,ft=!0;function le(j){if(requestAnimationFrame(le),!De||document.hidden)return;Vt.update(j);let at=Vt.getElapsed(),y=Math.min(Vt.getDelta(),.05);jt===null&&(jt=at);let _=window.__pixelby3dFreeze===!0,N=qn((at-jt)/1.6,0,1),nt=Lm(N);if(d.scale.z=Math.max(.02,Qc(qn((at-jt-.25)/1.1,0,1))),ct.spin){let it=qn((at-ct.spin.start)/1.15,0,1);ct.rotY=ct.spin.from+(ct.spin.to-ct.spin.from)*Qc(it),it>=1&&(ct.rotY=ct.spin.to,ct.spin=null)}else if(!ct.dragging){ct.rotY+=ct.velY,ct.velY*=Math.pow(.93,y*60);let it=at-ct.lastInteract;if(Math.abs(ct.velY)<.002&&it>1.6){let tt=Math.round(ct.rotY/Vi)*Vi;ct.rotY+=(tt-ct.rotY)*Math.min(1,y*2.2),ct.rotX+=(0-ct.rotX)*Math.min(1,y*2.2)}}ct.pulse=Math.max(0,ct.pulse-y*1.4);let K=at-ct.lastInteract>2.5||!t,ot=ct.dragging?0:K?Math.sin(at*.55)*.35:Bt.x*.5,ut=ct.dragging?0:K?Math.sin(at*.4)*.07:Bt.y*.22;ct.followY+=(ot-ct.followY)*Math.min(1,y*3.2),ct.followX+=(ut-ct.followX)*Math.min(1,y*3.2);let X=ct.rotY+ct.followY+(1-nt)*-1.8,Z=ct.rotX+ct.followX;_&&(X=0,Z=0),S.rotation.set(Z,X,0);let ht=(.55+.45*nt)*(1-fe*.18)*(1+ct.pulse*.05);x.scale.setScalar(_?1:ht),x.position.y=_?0:Math.sin(at*1.1)*.06+fe*.55,x.rotation.x=_?0:fe*.45,F.rotation.set(-Z-x.rotation.x,X,0),F.scale.set(x.scale.x,-x.scale.y,1),F.position.y=2*g-x.position.y,M.uniforms.uAlpha.value=.2*(1-fe),q.material.opacity=(.55+.15*Math.cos(at*1.1))*(1-fe*.8)*N,Qt.copy(S.quaternion).premultiply(x.quaternion).invert(),f.uniforms.uKey.value.copy(L).applyQuaternion(Qt),f.uniforms.uRim.value.copy(ze).applyQuaternion(Qt),f.uniforms.uPulse.value=ct.pulse*.6;let T=Math.cos(X),$=Math.min(1,Math.abs(Math.sin(X))/.4);w.uniforms.uAmt.value=(.14*$+ct.pulse*.25)*Math.max(0,T),w.uniforms.uPos.value=.8-Math.sin(X)*1.6;let G=Q.attributes.position;for(let it=0;it<P;it++){let tt=it*3;H[tt+1]+=rt[it]*y,H[tt+1]>1.7&&(H[tt+1]=-1.7);let lt=G.getX(it),bt=G.getY(it),Ot=H[tt],st=H[tt+1];if(oe){let wt=lt-ce.x,Ut=bt-ce.y,mt=wt*wt+Ut*Ut;if(mt<.5){let Jt=(.5-mt)*1.6;Ot+=wt/Math.sqrt(mt+1e-4)*Jt,st+=Ut/Math.sqrt(mt+1e-4)*Jt}}Math.abs(bt-st)>1.5&&(bt=st),G.setX(it,lt+(Ot-lt)*Math.min(1,y*5)),G.setY(it,bt+(st-bt)*Math.min(1,y*5))}if(G.needsUpdate=!0,et.rotation.y=ct.followY*.35,Lt<1.6){Lt+=y;let it=yt.attributes.position.array;for(let tt=0;tt<St*3;tt+=3)Y[tt+1]-=2.2*y,it[tt]+=Y[tt]*y,it[tt+1]+=Y[tt+1]*y,it[tt+2]+=Y[tt+2]*y;yt.attributes.position.needsUpdate=!0,Ct.opacity=Math.max(0,1-Lt/1.4)}else Ct.opacity=0;e.render(p,h),ft&&(ft=!1,ge.classList.add("is-3d"))}location.search.includes("debug3d")&&(window.__pixelby3d={scene:p,logo:S,layers:d,front:C,sheen:E,reflection:F,floorGlow:q,particles:et}),requestAnimationFrame(le)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
