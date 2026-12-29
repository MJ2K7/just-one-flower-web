(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ko="172",Ql=0,ia=1,tc=2,ul=1,ec=2,Hn=3,ui=0,ln=1,An=2,jn=0,$i=1,$r=2,sa=3,ra=4,nc=5,yi=100,ic=101,sc=102,rc=103,oc=104,ac=200,lc=201,cc=202,hc=203,Kr=204,jr=205,uc=206,fc=207,dc=208,pc=209,mc=210,gc=211,vc=212,xc=213,_c=214,Zr=0,Jr=1,Qr=2,Zi=3,to=4,eo=5,no=6,io=7,fl=0,Mc=1,Sc=2,ci=0,yc=1,bc=2,Ec=3,wc=4,Tc=5,Ac=6,Rc=7,dl=300,Ji=301,Qi=302,so=303,ro=304,lr=306,oo=1e3,Xn=1001,ao=1002,Ze=1003,Cc=1004,As=1005,Sn=1006,pr=1007,Ei=1008,In=1009,pl=1010,ml=1011,xs=1012,Bo=1013,Ai=1014,qn=1015,Cn=1016,zo=1017,Ho=1018,ts=1020,gl=35902,vl=1021,xl=1022,on=1023,_l=1024,Ml=1025,Ki=1026,es=1027,Sl=1028,Vo=1029,yl=1030,Go=1031,Wo=1033,js=33776,Zs=33777,Js=33778,Qs=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37808,vo=37809,xo=37810,_o=37811,Mo=37812,So=37813,yo=37814,bo=37815,Eo=37816,wo=37817,To=37818,Ao=37819,Ro=37820,Co=37821,tr=36492,Po=36494,Do=36495,bl=36283,Uo=36284,Io=36285,Lo=36286,Pc=3200,Dc=3201,Uc=0,Ic=1,li="",Mn="srgb",Ri="srgb-linear",ir="linear",me="srgb",Pi=7680,oa=519,Lc=512,Nc=513,Fc=514,El=515,Oc=516,kc=517,Bc=518,zc=519,aa=35044,la="300 es",Yn=2e3,sr=2001;class ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mr=Math.PI/180,No=180/Math.PI;function Ms(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Hc(s,t){return(s%t+t)%t}function gr(s,t,e){return(1-e)*s+e*t}function as(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,i,r,o,a,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],v=i[0],p=i[3],d=i[6],_=i[1],S=i[4],x=i[7],A=i[2],P=i[5],C=i[8];return r[0]=o*v+a*_+c*A,r[3]=o*p+a*S+c*P,r[6]=o*d+a*x+c*C,r[1]=l*v+h*_+u*A,r[4]=l*p+h*S+u*P,r[7]=l*d+h*x+u*C,r[2]=f*v+m*_+g*A,r[5]=f*p+m*S+g*P,r[8]=f*d+m*x+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,m=l*r-o*c,g=e*u+n*f+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(i*l-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*c)*v,t[5]=(i*r-a*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vr.makeScale(t,e)),this}rotate(t){return this.premultiply(vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vr=new Ht;function wl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vc(){const s=rr("canvas");return s.style.display="block",s}const ca={};function Xi(s){s in ca||(ca[s]=!0,console.warn(s))}function Gc(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Wc(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Xc(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ha=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ua=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qc(){const s={enabled:!0,workingColorSpace:Ri,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===me&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===me&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?ir:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ri]:{primaries:t,whitePoint:n,transfer:ir,toXYZ:ha,fromXYZ:ua,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:t,whitePoint:n,transfer:me,toXYZ:ha,fromXYZ:ua,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),s}const oe=qc();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ji(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Di;class Yc{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=rr("canvas")),Di.width=t.width,Di.height=t.height;const n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $c=0;class Tl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$c++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xr(i[o].image)):r.push(xr(i[o]))}else r=xr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function xr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kc=0;class Je extends ss{constructor(t=Je.DEFAULT_IMAGE,e=Je.DEFAULT_MAPPING,n=Xn,i=Xn,r=Sn,o=Ei,a=on,c=In,l=Je.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=Ms(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=dl;Je.DEFAULT_ANISOTROPY=1;class Pe{constructor(t=0,e=0,n=0,i=1){Pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],g=c[9],v=c[2],p=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,x=(m+1)/2,A=(d+1)/2,P=(h+f)/4,C=(u+v)/4,L=(g+p)/4;return S>x&&S>A?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=P/n,r=C/n):x>A?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=P/i,r=L/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=C/r,i=L/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jc extends ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Je(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Tl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends jc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Al extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zc extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const f=r[o+0],m=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==m||h!==g){let p=1-a;const d=c*f+l*m+h*g+u*v,_=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const A=Math.sqrt(S),P=Math.atan2(A,d*_);p=Math.sin(p*P)/A,a=Math.sin(a*P)/A}const x=a*_;if(c=c*p+f*x,l=l*p+m*x,h=h*p+g*x,u=u*p+v*x,p===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*m-l*f,t[e+1]=c*g+h*f+l*u-a*m,t[e+2]=l*g+h*m+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),m=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u+f*m*g;break;case"YZX":this._x=f*h*u+l*m*g,this._y=l*m*u+f*h*g,this._z=l*h*g-f*m*u,this._w=l*h*u-f*m*g;break;case"XZY":this._x=f*h*u-l*m*g,this._y=l*m*u-f*h*g,this._z=l*h*g+f*m*u,this._w=l*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-i)*m}else if(n>a&&n>u){const m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(i+o)/m,this._z=(r+l)/m}else if(a>u){const m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(i+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+u-n-a);this._w=(o-i)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _r.copy(this).projectOnVector(t),this.sub(_r)}reflect(t){return this.sub(_r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _r=new z,fa=new Ss;class ys{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rs.copy(n.boundingBox)),Rs.applyMatrix4(t.matrixWorld),this.union(Rs)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Cs.subVectors(this.max,ls),Ui.subVectors(t.a,ls),Ii.subVectors(t.b,ls),Li.subVectors(t.c,ls),Qn.subVectors(Ii,Ui),ti.subVectors(Li,Ii),pi.subVectors(Ui,Li);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-pi.z,pi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,pi.z,0,-pi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-pi.y,pi.x,0];return!Mr(e,Ui,Ii,Li,Cs)||(e=[1,0,0,0,1,0,0,0,1],!Mr(e,Ui,Ii,Li,Cs))?!1:(Ps.crossVectors(Qn,ti),e=[Ps.x,Ps.y,Ps.z],Mr(e,Ui,Ii,Li,Cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Fn=[new z,new z,new z,new z,new z,new z,new z,new z],En=new z,Rs=new ys,Ui=new z,Ii=new z,Li=new z,Qn=new z,ti=new z,pi=new z,ls=new z,Cs=new z,Ps=new z,mi=new z;function Mr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){mi.fromArray(s,r);const a=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Jc=new ys,cs=new z,Sr=new z;class Xo{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Jc.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);const e=cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Sr)),this.expandByPoint(cs.copy(t.center).sub(Sr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new z,yr=new z,Ds=new z,ei=new z,br=new z,Us=new z,Er=new z;class Qc{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){yr.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(yr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ds),a=ei.dot(this.direction),c=-ei.dot(Ds),l=ei.lengthSq(),h=Math.abs(1-o*o);let u,f,m,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(yr).addScaledVector(Ds,f),m}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),i=On.dot(On)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,i,r){br.subVectors(e,t),Us.subVectors(n,t),Er.crossVectors(br,Us);let o=this.direction.dot(Er),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);const c=a*this.direction.dot(Us.crossVectors(ei,Us));if(c<0)return null;const l=a*this.direction.dot(br.cross(ei));if(l<0||c+l>o)return null;const h=-a*ei.dot(Er);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(t,e,n,i,r,o,a,c,l,h,u,f,m,g,v,p){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,m,g,v,p)}set(t,e,n,i,r,o,a,c,l,h,u,f,m,g,v,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=i,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,m=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+g*l,e[5]=f-v*l,e[9]=-a*c,e[2]=v-f*l,e[6]=g+m*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,m=c*u,g=l*h,v=l*u;e[0]=f+v*a,e[4]=g*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-g,e[6]=v+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,m=c*u,g=l*h,v=l*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,m=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-m,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=m*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=o*c,m=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=o*h,e[9]=m*u-g,e[2]=g*u-m,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(th,t,eh)}lookAt(t,e,n){const i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),ni.crossVectors(n,un),ni.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ni.crossVectors(n,un)),ni.normalize(),Is.crossVectors(un,ni),i[0]=ni.x,i[4]=Is.x,i[8]=un.x,i[1]=ni.y,i[5]=Is.y,i[9]=un.y,i[2]=ni.z,i[6]=Is.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],d=n[14],_=n[3],S=n[7],x=n[11],A=n[15],P=i[0],C=i[4],L=i[8],w=i[12],b=i[1],U=i[5],$=i[9],V=i[13],J=i[2],et=i[6],Y=i[10],Z=i[14],X=i[3],at=i[7],ht=i[11],_t=i[15];return r[0]=o*P+a*b+c*J+l*X,r[4]=o*C+a*U+c*et+l*at,r[8]=o*L+a*$+c*Y+l*ht,r[12]=o*w+a*V+c*Z+l*_t,r[1]=h*P+u*b+f*J+m*X,r[5]=h*C+u*U+f*et+m*at,r[9]=h*L+u*$+f*Y+m*ht,r[13]=h*w+u*V+f*Z+m*_t,r[2]=g*P+v*b+p*J+d*X,r[6]=g*C+v*U+p*et+d*at,r[10]=g*L+v*$+p*Y+d*ht,r[14]=g*w+v*V+p*Z+d*_t,r[3]=_*P+S*b+x*J+A*X,r[7]=_*C+S*U+x*et+A*at,r[11]=_*L+S*$+x*Y+A*ht,r[15]=_*w+S*V+x*Z+A*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],m=t[14],g=t[3],v=t[7],p=t[11],d=t[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*m-n*c*m)+v*(+e*c*m-e*l*f+r*o*f-i*o*m+i*l*h-r*c*h)+p*(+e*l*u-e*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+d*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],m=t[11],g=t[12],v=t[13],p=t[14],d=t[15],_=u*p*l-v*f*l+v*c*m-a*p*m-u*c*d+a*f*d,S=g*f*l-h*p*l-g*c*m+o*p*m+h*c*d-o*f*d,x=h*v*l-g*u*l+g*a*m-o*v*m-h*a*d+o*u*d,A=g*u*c-h*v*c-g*a*f+o*v*f+h*a*p-o*u*p,P=e*_+n*S+i*x+r*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/P;return t[0]=_*C,t[1]=(v*f*r-u*p*r-v*i*m+n*p*m+u*i*d-n*f*d)*C,t[2]=(a*p*r-v*c*r+v*i*l-n*p*l-a*i*d+n*c*d)*C,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*m-n*c*m)*C,t[4]=S*C,t[5]=(h*p*r-g*f*r+g*i*m-e*p*m-h*i*d+e*f*d)*C,t[6]=(g*c*r-o*p*r-g*i*l+e*p*l+o*i*d-e*c*d)*C,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*m+e*c*m)*C,t[8]=x*C,t[9]=(g*u*r-h*v*r-g*n*m+e*v*m+h*n*d-e*u*d)*C,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*d+e*a*d)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*m-e*a*m)*C,t[12]=A*C,t[13]=(h*v*i-g*u*i+g*n*f-e*v*f-h*n*p+e*u*p)*C,t[14]=(g*a*i-o*v*i-g*n*c+e*v*c+o*n*p-e*a*p)*C,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,m=r*h,g=r*u,v=o*h,p=o*u,d=a*u,_=c*l,S=c*h,x=c*u,A=n.x,P=n.y,C=n.z;return i[0]=(1-(v+d))*A,i[1]=(m+x)*A,i[2]=(g-S)*A,i[3]=0,i[4]=(m-x)*P,i[5]=(1-(f+d))*P,i[6]=(p+_)*P,i[7]=0,i[8]=(g+S)*C,i[9]=(p-_)*C,i[10]=(1-(f+v))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Ni.set(i[0],i[1],i[2]).length();const o=Ni.set(i[4],i[5],i[6]).length(),a=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],wn.copy(this);const l=1/r,h=1/o,u=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=u,wn.elements[9]*=u,wn.elements[10]*=u,e.setFromRotationMatrix(wn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Yn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let m,g;if(a===Yn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===sr)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Yn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(o-r),f=(e+t)*l,m=(n+i)*h;let g,v;if(a===Yn)g=(o+r)*u,v=-2*u;else if(a===sr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ni=new z,wn=new De,th=new z(0,0,0),eh=new z(1,1,1),ni=new z,Is=new z,un=new z,da=new De,pa=new Ss;class Jn{constructor(t=0,e=0,n=0,i=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return da.makeRotationFromQuaternion(t),this.setFromRotationMatrix(da,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pa.setFromEuler(this),this.setFromQuaternion(pa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Rl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let nh=0;const ma=new z,Fi=new Ss,kn=new De,Ls=new z,hs=new z,ih=new z,sh=new Ss,ga=new z(1,0,0),va=new z(0,1,0),xa=new z(0,0,1),_a={type:"added"},rh={type:"removed"},Oi={type:"childadded",child:null},wr={type:"childremoved",child:null};class pn extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const t=new z,e=new Jn,n=new Ss,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Ht}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(ga,t)}rotateY(t){return this.rotateOnAxis(va,t)}rotateZ(t){return this.rotateOnAxis(xa,t)}translateOnAxis(t,e){return ma.copy(t).applyQuaternion(this.quaternion),this.position.add(ma.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ga,t)}translateY(t){return this.translateOnAxis(va,t)}translateZ(t){return this.translateOnAxis(xa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ls.copy(t):Ls.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(hs,Ls,this.up):kn.lookAt(Ls,hs,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(kn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_a),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rh),wr.child=t,this.dispatchEvent(wr),wr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_a),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,ih),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,sh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}pn.DEFAULT_UP=new z(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new z,Bn=new z,Tr=new z,zn=new z,ki=new z,Bi=new z,Ma=new z,Ar=new z,Rr=new z,Cr=new z,Pr=new Pe,Dr=new Pe,Ur=new Pe;class Rn{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Tn.subVectors(t,e),i.cross(Tn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Tn.subVectors(i,e),Bn.subVectors(n,e),Tr.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot(Bn),c=Tn.dot(Tr),l=Bn.dot(Bn),h=Bn.dot(Tr),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Pr.setScalar(0),Dr.setScalar(0),Ur.setScalar(0),Pr.fromBufferAttribute(t,e),Dr.fromBufferAttribute(t,n),Ur.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Pr,r.x),o.addScaledVector(Dr,r.y),o.addScaledVector(Ur,r.z),o}static isFrontFacing(t,e,n,i){return Tn.subVectors(n,e),Bn.subVectors(t,e),Tn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),Tn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ki.subVectors(i,n),Bi.subVectors(r,n),Ar.subVectors(t,n);const c=ki.dot(Ar),l=Bi.dot(Ar);if(c<=0&&l<=0)return e.copy(n);Rr.subVectors(t,i);const h=ki.dot(Rr),u=Bi.dot(Rr);if(h>=0&&u<=h)return e.copy(i);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ki,o);Cr.subVectors(t,r);const m=ki.dot(Cr),g=Bi.dot(Cr);if(g>=0&&m<=g)return e.copy(r);const v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Bi,a);const p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Ma.subVectors(r,i),a=(u-h)/(u-h+(m-g)),e.copy(i).addScaledVector(Ma,a);const d=1/(p+v+f);return o=v*d,a=f*d,e.copy(n).addScaledVector(ki,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Cl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Ir(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=Hc(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ir(o,r,t+1/3),this.g=Ir(o,r,t),this.b=Ir(o,r,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Mn){const n=Cl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mn){return oe.fromWorkingColorSpace(We.copy(this),t),Math.round($t(We.r*255,0,255))*65536+Math.round($t(We.g*255,0,255))*256+Math.round($t(We.b*255,0,255))}getHexString(t=Mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(We.copy(this),e);const n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Mn){oe.fromWorkingColorSpace(We.copy(this),t);const e=We.r,n=We.g,i=We.b;return t!==Mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Ns);const n=gr(ii.h,Ns.h,e),i=gr(ii.s,Ns.s,e),r=gr(ii.l,Ns.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new ae;ae.NAMES=Cl;let oh=0;class cr extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=$i,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kr,this.blendDst=jr,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Kr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qo extends cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new z,Fs=new Xt;class Un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=aa,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==aa&&(t.usage=this.usage),t}}class Pl extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Dl extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ye extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ah=0;const xn=new De,Lr=new pn,zi=new z,fn=new ys,us=new ys,Be=new z;class Ln extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wl(t)?Dl:Pl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(fn.min,us.min),fn.expandByPoint(Be),Be.addVectors(fn.max,us.max),fn.expandByPoint(Be)):(fn.expandByPoint(us.min),fn.expandByPoint(us.max))}fn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(t,l),Be.add(zi)),i=Math.max(i,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new z,c[L]=new z;const l=new z,h=new z,u=new z,f=new Xt,m=new Xt,g=new Xt,v=new z,p=new z;function d(L,w,b){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),m.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),m.sub(f),g.sub(f);const U=1/(m.x*g.y-g.x*m.y);isFinite(U)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(U),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(U),a[L].add(v),a[w].add(v),a[b].add(v),c[L].add(p),c[w].add(p),c[b].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,w=_.length;L<w;++L){const b=_[L],U=b.start,$=b.count;for(let V=U,J=U+$;V<J;V+=3)d(t.getX(V+0),t.getX(V+1),t.getX(V+2))}const S=new z,x=new z,A=new z,P=new z;function C(L){A.fromBufferAttribute(i,L),P.copy(A);const w=a[L];S.copy(w),S.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(P,w);const U=x.dot(c[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,U)}for(let L=0,w=_.length;L<w;++L){const b=_[L],U=b.start,$=b.count;for(let V=U,J=U+$;V<J;V+=3)C(t.getX(V+0)),C(t.getX(V+1)),C(t.getX(V+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const i=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let m=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*h;for(let d=0;d<h;d++)f[g++]=l[m++]}return new Un(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ln,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sa=new De,gi=new Qc,Os=new Xo,ya=new z,ks=new z,Bs=new z,zs=new z,Nr=new z,Hs=new z,ba=new z,Vs=new z;class an extends pn{constructor(t=new Ln,e=new qo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Hs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Nr.fromBufferAttribute(u,t),o?Hs.addScaledVector(Nr,h):Hs.addScaledVector(Nr.sub(e),h))}e.add(Hs)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(Os.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Os,ya)===null||gi.origin.distanceToSquared(ya)>(t.far-t.near)**2))&&(Sa.copy(r).invert(),gi.copy(t.ray).applyMatrix4(Sa),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],d=o[p.materialIndex],_=Math.max(p.start,m.start),S=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=_,A=S;x<A;x+=3){const P=a.getX(x),C=a.getX(x+1),L=a.getX(x+2);i=Gs(this,d,t,n,l,h,u,P,C,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){const _=a.getX(p),S=a.getX(p+1),x=a.getX(p+2);i=Gs(this,o,t,n,l,h,u,_,S,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const p=f[g],d=o[p.materialIndex],_=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let x=_,A=S;x<A;x+=3){const P=x,C=x+1,L=x+2;i=Gs(this,d,t,n,l,h,u,P,C,L),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){const _=p,S=p+1,x=p+2;i=Gs(this,o,t,n,l,h,u,_,S,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function lh(s,t,e,n,i,r,o,a){let c;if(t.side===ln?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===ui,a),c===null)return null;Vs.copy(a),Vs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Vs);return l<e.near||l>e.far?null:{distance:l,point:Vs.clone(),object:s}}function Gs(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,ks),s.getVertexPosition(c,Bs),s.getVertexPosition(l,zs);const h=lh(s,t,e,n,ks,Bs,zs,ba);if(h){const u=new z;Rn.getBarycoord(ba,ks,Bs,zs,u),i&&(h.uv=Rn.getInterpolatedAttribute(i,a,c,l,u,new Xt)),r&&(h.uv1=Rn.getInterpolatedAttribute(r,a,c,l,u,new Xt)),o&&(h.normal=Rn.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new z,materialIndex:0};Rn.getNormal(ks,Bs,zs,f.normal),h.face=f,h.barycoord=u}return h}class bs extends Ln{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function g(v,p,d,_,S,x,A,P,C,L,w){const b=x/C,U=A/L,$=x/2,V=A/2,J=P/2,et=C+1,Y=L+1;let Z=0,X=0;const at=new z;for(let ht=0;ht<Y;ht++){const _t=ht*U-V;for(let Ut=0;Ut<et;Ut++){const Qt=Ut*b-$;at[v]=Qt*_,at[p]=_t*S,at[d]=J,l.push(at.x,at.y,at.z),at[v]=0,at[p]=0,at[d]=P>0?1:-1,h.push(at.x,at.y,at.z),u.push(Ut/C),u.push(1-ht/L),Z+=1}}for(let ht=0;ht<L;ht++)for(let _t=0;_t<C;_t++){const Ut=f+_t+et*ht,Qt=f+_t+et*(ht+1),Q=f+(_t+1)+et*(ht+1),ct=f+(_t+1)+et*ht;c.push(Ut,Qt,ct),c.push(Qt,Q,ct),X+=6}a.addGroup(m,X,w),m+=X,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ns(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const n=ns(s[e]);for(const i in n)t[i]=n[i]}return t}function ch(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ul(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const or={clone:ns,merge:je};var hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hh,this.fragmentShader=uh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Il extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new z,Ea=new Xt,wa=new Xt;class dn extends Il{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Ea,wa),e.subVectors(wa,Ea)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Hi=-90,Vi=1;class fh extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new dn(Hi,Vi,t,e);i.layers=this.layers,this.add(i);const r=new dn(Hi,Vi,t,e);r.layers=this.layers,this.add(r);const o=new dn(Hi,Vi,t,e);o.layers=this.layers,this.add(o);const a=new dn(Hi,Vi,t,e);a.layers=this.layers,this.add(a);const c=new dn(Hi,Vi,t,e);c.layers=this.layers,this.add(c);const l=new dn(Hi,Vi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ll extends Je{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dh extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ll(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new bs(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:jn});r.uniforms.tEquirect.value=e;const o=new an(i,r),a=e.minFilter;return e.minFilter===Ei&&(e.minFilter=Sn),new fh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class ph extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mh extends Je{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Ze,h=Ze,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fr=new z,gh=new z,vh=new Ht;class Mi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Fr.subVectors(n,e).cross(gh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Fr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vh.getNormalMatrix(t),i=this.coplanarPoint(Fr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Xo,Ws=new z;class Nl{constructor(t=new Mi,e=new Mi,n=new Mi,i=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],f=i[7],m=i[8],g=i[9],v=i[10],p=i[11],d=i[12],_=i[13],S=i[14],x=i[15];if(n[0].setComponents(c-r,f-l,p-m,x-d).normalize(),n[1].setComponents(c+r,f+l,p+m,x+d).normalize(),n[2].setComponents(c+o,f+h,p+g,x+_).normalize(),n[3].setComponents(c-o,f-h,p-g,x-_).normalize(),n[4].setComponents(c-a,f-u,p-v,x-S).normalize(),e===Yn)n[5].setComponents(c+a,f+u,p+v,x+S).normalize();else if(e===sr)n[5].setComponents(a,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ws.x=i.normal.x>0?t.max.x:t.min.x,Ws.y=i.normal.y>0?t.max.y:t.min.y,Ws.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $n extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Fl extends Je{constructor(t,e,n,i,r,o,a,c,l,h=Ki){if(h!==Ki&&h!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=Ai),n===void 0&&h===es&&(n=ts),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=c!==void 0?c:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class hr extends Ln{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,m=[],g=[],v=[],p=[];for(let d=0;d<h;d++){const _=d*f-o;for(let S=0;S<l;S++){const x=S*u-r;g.push(x,-_,0),v.push(0,0,1),p.push(S/a),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){const S=_+l*d,x=_+l*(d+1),A=_+1+l*(d+1),P=_+1+l*d;m.push(S,x,P),m.push(x,A,P)}this.setIndex(m),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Yo extends Ln{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new z,f=new z,m=[],g=[],v=[],p=[];for(let d=0;d<=n;d++){const _=[],S=d/n;let x=0;d===0&&o===0?x=.5/e:d===n&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){const P=A/e;u.x=-t*Math.cos(i+P*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(i+P*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(P+x,1-S),_.push(l++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){const S=h[d][_+1],x=h[d][_],A=h[d+1][_],P=h[d+1][_+1];(d!==0||o>0)&&m.push(S,x,P),(d!==n-1||c<Math.PI)&&m.push(x,A,P)}this.setIndex(m),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(v,3)),this.setAttribute("uv",new Ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class xh extends cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _h extends cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $o extends Il{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mh extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Sh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ta(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ta();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ta(){return performance.now()}function Aa(s,t,e,n){const i=yh(n);switch(e){case vl:return s*t;case _l:return s*t;case Ml:return s*t*2;case Sl:return s*t/i.components*i.byteLength;case Vo:return s*t/i.components*i.byteLength;case yl:return s*t*2/i.components*i.byteLength;case Go:return s*t*2/i.components*i.byteLength;case xl:return s*t*3/i.components*i.byteLength;case on:return s*t*4/i.components*i.byteLength;case Wo:return s*t*4/i.components*i.byteLength;case js:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Js:case Qs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case co:case uo:return Math.max(s,16)*Math.max(t,8)/4;case lo:case ho:return Math.max(s,8)*Math.max(t,8)/2;case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case tr:case Po:case Do:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bl:case Uo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Io:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yh(s){switch(s){case In:case pl:return{byteLength:1,components:1};case xs:case ml:case Cn:return{byteLength:2,components:1};case zo:case Ho:return{byteLength:2,components:4};case Ai:case Bo:case qn:return{byteLength:4,components:1};case gl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ko}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ko);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ol(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function bh(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=s.HALF_FLOAT:m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){const g=u[f],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){const v=u[m];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Eh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wh=`#ifdef USE_ALPHAHASH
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
#endif`,Th=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ah=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ch=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ph=`#ifdef USE_AOMAP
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
#endif`,Dh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ih=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Oh=`#ifdef USE_IRIDESCENCE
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
#endif`,kh=`#ifdef USE_BUMPMAP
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yh=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,$h=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Kh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,jh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tu="gl_FragColor = linearToOutputTexel( gl_FragColor );",eu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ou=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uu=`#ifdef USE_GRADIENTMAP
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
}`,fu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,du=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mu=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,gu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Su=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,yu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bu=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Au=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ru=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Du=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Iu=`#if defined( USE_POINTS_UV )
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
#endif`,Lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ou=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ku=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`#ifdef USE_MORPHTARGETS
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
#endif`,zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qu=`#ifdef USE_NORMALMAP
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
#endif`,Yu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$u=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ku=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ju=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ju=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,lf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,cf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uf=`#ifdef USE_SKINNING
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
#endif`,ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wf=`uniform sampler2D t2D;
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Af=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`#include <common>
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
}`,Df=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uf=`#define DISTANCE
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
}`,If=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`uniform float scale;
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
}`,Of=`uniform vec3 diffuse;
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
}`,kf=`#include <common>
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
}`,Bf=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,Hf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vf=`#define MATCAP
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
}`,Gf=`#define MATCAP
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qf=`#define PHONG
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
}`,Yf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$f=`#define STANDARD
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
}`,Kf=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,jf=`#define TOON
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
}`,Zf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jf=`uniform float size;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,td=`#include <common>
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
}`,ed=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,nd=`uniform float rotation;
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
}`,id=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Eh,alphahash_pars_fragment:wh,alphamap_fragment:Th,alphamap_pars_fragment:Ah,alphatest_fragment:Rh,alphatest_pars_fragment:Ch,aomap_fragment:Ph,aomap_pars_fragment:Dh,batching_pars_vertex:Uh,batching_vertex:Ih,begin_vertex:Lh,beginnormal_vertex:Nh,bsdfs:Fh,iridescence_fragment:Oh,bumpmap_pars_fragment:kh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:zh,clipping_planes_pars_vertex:Hh,clipping_planes_vertex:Vh,color_fragment:Gh,color_pars_fragment:Wh,color_pars_vertex:Xh,color_vertex:qh,common:Yh,cube_uv_reflection_fragment:$h,defaultnormal_vertex:Kh,displacementmap_pars_vertex:jh,displacementmap_vertex:Zh,emissivemap_fragment:Jh,emissivemap_pars_fragment:Qh,colorspace_fragment:tu,colorspace_pars_fragment:eu,envmap_fragment:nu,envmap_common_pars_fragment:iu,envmap_pars_fragment:su,envmap_pars_vertex:ru,envmap_physical_pars_fragment:gu,envmap_vertex:ou,fog_vertex:au,fog_pars_vertex:lu,fog_fragment:cu,fog_pars_fragment:hu,gradientmap_pars_fragment:uu,lightmap_pars_fragment:fu,lights_lambert_fragment:du,lights_lambert_pars_fragment:pu,lights_pars_begin:mu,lights_toon_fragment:vu,lights_toon_pars_fragment:xu,lights_phong_fragment:_u,lights_phong_pars_fragment:Mu,lights_physical_fragment:Su,lights_physical_pars_fragment:yu,lights_fragment_begin:bu,lights_fragment_maps:Eu,lights_fragment_end:wu,logdepthbuf_fragment:Tu,logdepthbuf_pars_fragment:Au,logdepthbuf_pars_vertex:Ru,logdepthbuf_vertex:Cu,map_fragment:Pu,map_pars_fragment:Du,map_particle_fragment:Uu,map_particle_pars_fragment:Iu,metalnessmap_fragment:Lu,metalnessmap_pars_fragment:Nu,morphinstance_vertex:Fu,morphcolor_vertex:Ou,morphnormal_vertex:ku,morphtarget_pars_vertex:Bu,morphtarget_vertex:zu,normal_fragment_begin:Hu,normal_fragment_maps:Vu,normal_pars_fragment:Gu,normal_pars_vertex:Wu,normal_vertex:Xu,normalmap_pars_fragment:qu,clearcoat_normal_fragment_begin:Yu,clearcoat_normal_fragment_maps:$u,clearcoat_pars_fragment:Ku,iridescence_pars_fragment:ju,opaque_fragment:Zu,packing:Ju,premultiplied_alpha_fragment:Qu,project_vertex:tf,dithering_fragment:ef,dithering_pars_fragment:nf,roughnessmap_fragment:sf,roughnessmap_pars_fragment:rf,shadowmap_pars_fragment:of,shadowmap_pars_vertex:af,shadowmap_vertex:lf,shadowmask_pars_fragment:cf,skinbase_vertex:hf,skinning_pars_vertex:uf,skinning_vertex:ff,skinnormal_vertex:df,specularmap_fragment:pf,specularmap_pars_fragment:mf,tonemapping_fragment:gf,tonemapping_pars_fragment:vf,transmission_fragment:xf,transmission_pars_fragment:_f,uv_pars_fragment:Mf,uv_pars_vertex:Sf,uv_vertex:yf,worldpos_vertex:bf,background_vert:Ef,background_frag:wf,backgroundCube_vert:Tf,backgroundCube_frag:Af,cube_vert:Rf,cube_frag:Cf,depth_vert:Pf,depth_frag:Df,distanceRGBA_vert:Uf,distanceRGBA_frag:If,equirect_vert:Lf,equirect_frag:Nf,linedashed_vert:Ff,linedashed_frag:Of,meshbasic_vert:kf,meshbasic_frag:Bf,meshlambert_vert:zf,meshlambert_frag:Hf,meshmatcap_vert:Vf,meshmatcap_frag:Gf,meshnormal_vert:Wf,meshnormal_frag:Xf,meshphong_vert:qf,meshphong_frag:Yf,meshphysical_vert:$f,meshphysical_frag:Kf,meshtoon_vert:jf,meshtoon_frag:Zf,points_vert:Jf,points_frag:Qf,shadow_vert:td,shadow_frag:ed,sprite_vert:nd,sprite_frag:id},ft={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Pn={basic:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ae(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:je([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:je([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:je([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new ae(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:je([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:je([ft.points,ft.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:je([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:je([ft.common,ft.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:je([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:je([ft.sprite,ft.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:je([ft.common,ft.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:je([ft.lights,ft.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Pn.physical={uniforms:je([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Xs={r:0,b:0,g:0},xi=new Jn,sd=new De;function rd(s,t,e,n,i,r,o){const a=new ae(0);let c=r===!0?0:1,l,h,u=null,f=0,m=null;function g(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?e:t).get(x)),x}function v(S){let x=!1;const A=g(S);A===null?d(a,c):A&&A.isColor&&(d(A,1),x=!0);const P=s.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(S,x){const A=g(x);A&&(A.isCubeTexture||A.mapping===lr)?(h===void 0&&(h=new an(new bs(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:ns(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),xi.copy(x.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sd.makeRotationFromEuler(xi)),h.material.toneMapped=oe.getTransfer(A.colorSpace)!==me,(u!==A||f!==A.version||m!==s.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,m=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new an(new hr(2,2),new $e({name:"BackgroundMaterial",uniforms:ns(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=oe.getTransfer(A.colorSpace)!==me,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,m=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,x){S.getRGB(Xs,Ul(s)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(a,c)},render:v,addToRenderList:p,dispose:_}}function od(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(b,U,$,V,J){let et=!1;const Y=u(V,$,U);r!==Y&&(r=Y,l(r.object)),et=m(b,V,$,J),et&&g(b,V,$,J),J!==null&&t.update(J,s.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,x(b,U,$,V),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,U,$){const V=$.wireframe===!0;let J=n[b.id];J===void 0&&(J={},n[b.id]=J);let et=J[U.id];et===void 0&&(et={},J[U.id]=et);let Y=et[V];return Y===void 0&&(Y=f(c()),et[V]=Y),Y}function f(b){const U=[],$=[],V=[];for(let J=0;J<e;J++)U[J]=0,$[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:$,attributeDivisors:V,object:b,attributes:{},index:null}}function m(b,U,$,V){const J=r.attributes,et=U.attributes;let Y=0;const Z=$.getAttributes();for(const X in Z)if(Z[X].location>=0){const ht=J[X];let _t=et[X];if(_t===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),ht===void 0||ht.attribute!==_t||_t&&ht.data!==_t.data)return!0;Y++}return r.attributesNum!==Y||r.index!==V}function g(b,U,$,V){const J={},et=U.attributes;let Y=0;const Z=$.getAttributes();for(const X in Z)if(Z[X].location>=0){let ht=et[X];ht===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor));const _t={};_t.attribute=ht,ht&&ht.data&&(_t.data=ht.data),J[X]=_t,Y++}r.attributes=J,r.attributesNum=Y,r.index=V}function v(){const b=r.newAttributes;for(let U=0,$=b.length;U<$;U++)b[U]=0}function p(b){d(b,0)}function d(b,U){const $=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;$[b]=1,V[b]===0&&(s.enableVertexAttribArray(b),V[b]=1),J[b]!==U&&(s.vertexAttribDivisor(b,U),J[b]=U)}function _(){const b=r.newAttributes,U=r.enabledAttributes;for(let $=0,V=U.length;$<V;$++)U[$]!==b[$]&&(s.disableVertexAttribArray($),U[$]=0)}function S(b,U,$,V,J,et,Y){Y===!0?s.vertexAttribIPointer(b,U,$,J,et):s.vertexAttribPointer(b,U,$,V,J,et)}function x(b,U,$,V){v();const J=V.attributes,et=$.getAttributes(),Y=U.defaultAttributeValues;for(const Z in et){const X=et[Z];if(X.location>=0){let at=J[Z];if(at===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),at!==void 0){const ht=at.normalized,_t=at.itemSize,Ut=t.get(at);if(Ut===void 0)continue;const Qt=Ut.buffer,Q=Ut.type,ct=Ut.bytesPerElement,St=Q===s.INT||Q===s.UNSIGNED_INT||at.gpuType===Bo;if(at.isInterleavedBufferAttribute){const ut=at.data,At=ut.stride,Lt=at.offset;if(ut.isInstancedInterleavedBuffer){for(let qt=0;qt<X.locationSize;qt++)d(X.location+qt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let qt=0;qt<X.locationSize;qt++)p(X.location+qt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let qt=0;qt<X.locationSize;qt++)S(X.location+qt,_t/X.locationSize,Q,ht,At*ct,(Lt+_t/X.locationSize*qt)*ct,St)}else{if(at.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)d(X.location+ut,at.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ut=0;ut<X.locationSize;ut++)p(X.location+ut);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let ut=0;ut<X.locationSize;ut++)S(X.location+ut,_t/X.locationSize,Q,ht,_t*ct,_t/X.locationSize*ut*ct,St)}}else if(Y!==void 0){const ht=Y[Z];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(X.location,ht);break;case 3:s.vertexAttrib3fv(X.location,ht);break;case 4:s.vertexAttrib4fv(X.location,ht);break;default:s.vertexAttrib1fv(X.location,ht)}}}}_()}function A(){L();for(const b in n){const U=n[b];for(const $ in U){const V=U[$];for(const J in V)h(V[J].object),delete V[J];delete U[$]}delete n[b]}}function P(b){if(n[b.id]===void 0)return;const U=n[b.id];for(const $ in U){const V=U[$];for(const J in V)h(V[J].object),delete V[J];delete U[$]}delete n[b.id]}function C(b){for(const U in n){const $=n[U];if($[b.id]===void 0)continue;const V=$[b.id];for(const J in V)h(V[J].object),delete V[J];delete $[b.id]}}function L(){w(),o=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function ad(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];e.update(m,n,1)}function c(l,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ld(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==on&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const L=C===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==In&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==qn&&!L)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,P=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:A,maxSamples:P}}function cd(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Mi,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||i;return i=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,d=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{const _=r?0:n,S=_*4;let x=d.clippingState||null;c.value=x,x=h(g,f,S,m);for(let A=0;A!==S;++A)x[A]=e[A];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const d=m+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,x=m;S!==v;++S,x+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function hd(s){let t=new WeakMap;function e(o,a){return a===so?o.mapping=Ji:a===ro&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===so||a===ro)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new dh(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const qi=4,Ra=[.125,.215,.35,.446,.526,.582],bi=20,Or=new $o,Ca=new ae;let kr=null,Br=0,zr=0,Hr=!1;const Si=(1+Math.sqrt(5))/2,Gi=1/Si,Pa=[new z(-Si,Gi,0),new z(Si,Gi,0),new z(-Gi,0,Si),new z(Gi,0,Si),new z(0,Si,-Gi),new z(0,Si,Gi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class Da{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){kr=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=La(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ia(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kr,Br,zr),this._renderer.xr.enabled=Hr,t.scissorTest=!1,qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kr=this._renderer.getRenderTarget(),Br=this._renderer.getActiveCubeFace(),zr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Cn,format:on,colorSpace:Ri,depthBuffer:!1},i=Ua(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ua(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ud(r)),this._blurMaterial=fd(r,t,e)}return i}_compileMaterial(t){const e=new an(this._lodPlanes[0],t);this._renderer.compile(e,Or)}_sceneToCubeUV(t,e,n,i){const a=new dn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ca),h.toneMapping=ci,h.autoClear=!1;const m=new qo({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new an(new bs,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(Ca),v=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):_===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));const S=this._cubeSize;qs(i,_*S,d>2?S:0,S,S),h.setRenderTarget(i),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ji||t.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=La()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ia());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new an(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Or)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pa[(i-r-1)%Pa.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new an(this._lodPlanes[i],l),f=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*bi-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):bi;p>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${bi}`);const d=[];let _=0;for(let C=0;C<bi;++C){const L=C/v,w=Math.exp(-L*L/2);d.push(w),C===0?_+=w:C<p&&(_+=2*w)}for(let C=0;C<d.length;C++)d[C]=d[C]/_;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const x=this._sizeLods[i],A=3*x*(i>S-qi?i-S+qi:0),P=4*(this._cubeSize-x);qs(e,A,P,3*x,2*x),c.setRenderTarget(e),c.render(u,Or)}}function ud(s){const t=[],e=[],n=[];let i=s;const r=s-qi+1+Ra.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-qi?c=Ra[o-s+qi-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,d=1,_=new Float32Array(v*g*m),S=new Float32Array(p*g*m),x=new Float32Array(d*g*m);for(let P=0;P<m;P++){const C=P%3*2/3-1,L=P>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];_.set(w,v*g*P),S.set(f,p*g*P);const b=[P,P,P,P,P,P];x.set(b,d*g*P)}const A=new Ln;A.setAttribute("position",new Un(_,v)),A.setAttribute("uv",new Un(S,p)),A.setAttribute("faceIndex",new Un(x,d)),t.push(A),i>qi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ua(s,t,e){const n=new cn(s,t,e);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function fd(s,t,e){const n=new Float32Array(bi),i=new z(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ia(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function La(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Ko(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dd(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===so||c===ro,h=c===Ji||c===Qi;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Da(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const m=a.image;return l&&m&&m.height>0||h&&m&&i(m)?(e===null&&(e=new Da(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pd(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Xi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function md(s,t,e,n){const i={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER)}function l(u){const f=[],m=u.index,g=u.attributes.position;let v=0;if(m!==null){const _=m.array;v=m.version;for(let S=0,x=_.length;S<x;S+=3){const A=_[S+0],P=_[S+1],C=_[S+2];f.push(A,P,P,C,C,A)}}else if(g!==void 0){const _=g.array;v=g.version;for(let S=0,x=_.length/3-1;S<x;S+=3){const A=S+0,P=S+1,C=S+2;f.push(A,P,P,C,C,A)}}else return;const p=new(wl(f)?Dl:Pl)(f,1);p.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,p)}function h(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function gd(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){s.drawElements(n,m,r,f*o),e.update(m,n,1)}function l(f,m,g){g!==0&&(s.drawElementsInstanced(n,m,r,f*o,g),e.update(m,n,g))}function h(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];e.update(p,n,1)}function u(f,m,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/o,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=m[_]*v[_];e.update(d,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vd(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function xd(s,t,e){const n=new WeakMap,i=new Pe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let b=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var m=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let A=a.attributes.position.count*x,P=1;A>t.maxTextureSize&&(P=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const C=new Float32Array(A*P*4*u),L=new Al(C,A,P,u);L.type=qn,L.needsUpdate=!0;const w=x*4;for(let U=0;U<u;U++){const $=d[U],V=_[U],J=S[U],et=A*P*4*U;for(let Y=0;Y<$.count;Y++){const Z=Y*w;g===!0&&(i.fromBufferAttribute($,Y),C[et+Z+0]=i.x,C[et+Z+1]=i.y,C[et+Z+2]=i.z,C[et+Z+3]=0),v===!0&&(i.fromBufferAttribute(V,Y),C[et+Z+4]=i.x,C[et+Z+5]=i.y,C[et+Z+6]=i.z,C[et+Z+7]=0),p===!0&&(i.fromBufferAttribute(J,Y),C[et+Z+8]=i.x,C[et+Z+9]=i.y,C[et+Z+10]=i.z,C[et+Z+11]=J.itemSize===4?i.w:1)}}f={count:u,texture:L,size:new Xt(A,P)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function _d(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const kl=new Je,Na=new Fl(1,1),Bl=new Al,zl=new Zc,Hl=new Ll,Fa=[],Oa=[],ka=new Float32Array(16),Ba=new Float32Array(9),za=new Float32Array(4);function rs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Fa[i];if(r===void 0&&(r=new Float32Array(i),Fa[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ur(s,t){let e=Oa[t];e===void 0&&(e=new Int32Array(t),Oa[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Md(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Sd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function yd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function bd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function Ed(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;za.set(n),s.uniformMatrix2fv(this.addr,!1,za),ke(e,n)}}function wd(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;Ba.set(n),s.uniformMatrix3fv(this.addr,!1,Ba),ke(e,n)}}function Td(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Oe(e,n))return;ka.set(n),s.uniformMatrix4fv(this.addr,!1,ka),ke(e,n)}}function Ad(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Rd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function Cd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function Pd(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function Dd(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ud(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function Id(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function Ld(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function Nd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Na.compareFunction=El,r=Na):r=kl,e.setTexture2D(t||r,i)}function Fd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zl,i)}function Od(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Hl,i)}function kd(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bl,i)}function Bd(s){switch(s){case 5126:return Md;case 35664:return Sd;case 35665:return yd;case 35666:return bd;case 35674:return Ed;case 35675:return wd;case 35676:return Td;case 5124:case 35670:return Ad;case 35667:case 35671:return Rd;case 35668:case 35672:return Cd;case 35669:case 35673:return Pd;case 5125:return Dd;case 36294:return Ud;case 36295:return Id;case 36296:return Ld;case 35678:case 36198:case 36298:case 36306:case 35682:return Nd;case 35679:case 36299:case 36307:return Fd;case 35680:case 36300:case 36308:case 36293:return Od;case 36289:case 36303:case 36311:case 36292:return kd}}function zd(s,t){s.uniform1fv(this.addr,t)}function Hd(s,t){const e=rs(t,this.size,2);s.uniform2fv(this.addr,e)}function Vd(s,t){const e=rs(t,this.size,3);s.uniform3fv(this.addr,e)}function Gd(s,t){const e=rs(t,this.size,4);s.uniform4fv(this.addr,e)}function Wd(s,t){const e=rs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Xd(s,t){const e=rs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function qd(s,t){const e=rs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Yd(s,t){s.uniform1iv(this.addr,t)}function $d(s,t){s.uniform2iv(this.addr,t)}function Kd(s,t){s.uniform3iv(this.addr,t)}function jd(s,t){s.uniform4iv(this.addr,t)}function Zd(s,t){s.uniform1uiv(this.addr,t)}function Jd(s,t){s.uniform2uiv(this.addr,t)}function Qd(s,t){s.uniform3uiv(this.addr,t)}function tp(s,t){s.uniform4uiv(this.addr,t)}function ep(s,t,e){const n=this.cache,i=t.length,r=ur(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||kl,r[o])}function np(s,t,e){const n=this.cache,i=t.length,r=ur(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||zl,r[o])}function ip(s,t,e){const n=this.cache,i=t.length,r=ur(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Hl,r[o])}function sp(s,t,e){const n=this.cache,i=t.length,r=ur(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bl,r[o])}function rp(s){switch(s){case 5126:return zd;case 35664:return Hd;case 35665:return Vd;case 35666:return Gd;case 35674:return Wd;case 35675:return Xd;case 35676:return qd;case 5124:case 35670:return Yd;case 35667:case 35671:return $d;case 35668:case 35672:return Kd;case 35669:case 35673:return jd;case 5125:return Zd;case 36294:return Jd;case 36295:return Qd;case 36296:return tp;case 35678:case 36198:case 36298:case 36306:case 35682:return ep;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return sp}}class op{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bd(e.type)}}class ap{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rp(e.type)}}class lp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Vr=/(\w+)(\])?(\[|\.)?/g;function Ha(s,t){s.seq.push(t),s.map[t.id]=t}function cp(s,t,e){const n=s.name,i=n.length;for(Vr.lastIndex=0;;){const r=Vr.exec(n),o=Vr.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ha(e,l===void 0?new op(a,s,t):new ap(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new lp(a),Ha(e,u)),e=u}}}class er{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);cp(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Va(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const hp=37297;let up=0;function fp(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ga=new Ht;function dp(s){oe._getMatrix(Ga,oe.workingColorSpace,s);const t=`mat3( ${Ga.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case ir:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wa(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+fp(s.getShaderSource(t),o)}else return i}function pp(s,t){const e=dp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mp(s,t){let e;switch(t){case yc:e="Linear";break;case bc:e="Reinhard";break;case Ec:e="Cineon";break;case wc:e="ACESFilmic";break;case Ac:e="AgX";break;case Rc:e="Neutral";break;case Tc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ys=new z;function gp(){oe.getLuminanceCoefficients(Ys);const s=Ys.x.toFixed(4),t=Ys.y.toFixed(4),e=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vs).join(`
`)}function xp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _p(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function vs(s){return s!==""}function Xa(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qa(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(s){return s.replace(Mp,yp)}const Sp=new Map;function yp(s,t){let e=Wt[t];if(e===void 0){const n=Sp.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fo(e)}const bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ya(s){return s.replace(bp,Ep)}function Ep(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function $a(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function wp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ul?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case lr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ap(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Rp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case fl:t="ENVMAP_BLENDING_MULTIPLY";break;case Mc:t="ENVMAP_BLENDING_MIX";break;case Sc:t="ENVMAP_BLENDING_ADD";break}return t}function Cp(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pp(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=wp(e),l=Tp(e),h=Ap(e),u=Rp(e),f=Cp(e),m=vp(e),g=xp(r),v=i.createProgram();let p,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(vs).join(`
`),d.length>0&&(d+=`
`)):(p=[$a(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vs).join(`
`),d=[$a(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ci?mp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,pp("linearToOutputTexel",e.outputColorSpace),gp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vs).join(`
`)),o=Fo(o),o=Xa(o,e),o=qa(o,e),a=Fo(a),a=Xa(a,e),a=qa(a,e),o=Ya(o),a=Ya(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===la?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===la?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=_+p+o,x=_+d+a,A=Va(i,i.VERTEX_SHADER,S),P=Va(i,i.FRAGMENT_SHADER,x);i.attachShader(v,A),i.attachShader(v,P),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function C(U){if(s.debug.checkShaderErrors){const $=i.getProgramInfoLog(v).trim(),V=i.getShaderInfoLog(A).trim(),J=i.getShaderInfoLog(P).trim();let et=!0,Y=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(et=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,P);else{const Z=Wa(i,A,"vertex"),X=Wa(i,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+$+`
`+Z+`
`+X)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(V===""||J==="")&&(Y=!1);Y&&(U.diagnostics={runnable:et,programLog:$,vertexShader:{log:V,prefix:p},fragmentShader:{log:J,prefix:d}})}i.deleteShader(A),i.deleteShader(P),L=new er(i,v),w=_p(i,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(v,hp)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=up++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=P,this}let Dp=0;class Up{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ip(t),e.set(t,n)),n}}class Ip{constructor(t){this.id=Dp++,this.code=t,this.usedTimes=0}}function Lp(s,t,e,n,i,r,o){const a=new Rl,c=new Up,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures;let m=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function p(w,b,U,$,V){const J=$.fog,et=V.geometry,Y=w.isMeshStandardMaterial?$.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||Y),X=Z&&Z.mapping===lr?Z.image.height:null,at=g[w.type];w.precision!==null&&(m=i.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const ht=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,_t=ht!==void 0?ht.length:0;let Ut=0;et.morphAttributes.position!==void 0&&(Ut=1),et.morphAttributes.normal!==void 0&&(Ut=2),et.morphAttributes.color!==void 0&&(Ut=3);let Qt,Q,ct,St;if(at){const fe=Pn[at];Qt=fe.vertexShader,Q=fe.fragmentShader}else Qt=w.vertexShader,Q=w.fragmentShader,c.update(w),ct=c.getVertexShaderID(w),St=c.getFragmentShaderID(w);const ut=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Lt=V.isInstancedMesh===!0,qt=V.isBatchedMesh===!0,ye=!!w.map,te=!!w.matcap,Ce=!!Z,N=!!w.aoMap,mn=!!w.lightMap,Kt=!!w.bumpMap,jt=!!w.normalMap,Rt=!!w.displacementMap,xe=!!w.emissiveMap,Tt=!!w.metalnessMap,R=!!w.roughnessMap,M=w.anisotropy>0,H=w.clearcoat>0,it=w.dispersion>0,rt=w.iridescence>0,tt=w.sheen>0,wt=w.transmission>0,mt=M&&!!w.anisotropyMap,Mt=H&&!!w.clearcoatMap,ee=H&&!!w.clearcoatNormalMap,lt=H&&!!w.clearcoatRoughnessMap,yt=rt&&!!w.iridescenceMap,Dt=rt&&!!w.iridescenceThicknessMap,Ft=tt&&!!w.sheenColorMap,bt=tt&&!!w.sheenRoughnessMap,Zt=!!w.specularMap,Vt=!!w.specularColorMap,ve=!!w.specularIntensityMap,F=wt&&!!w.transmissionMap,dt=wt&&!!w.thicknessMap,K=!!w.gradientMap,st=!!w.alphaMap,vt=w.alphaTest>0,gt=!!w.alphaHash,zt=!!w.extensions;let be=ci;w.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(be=s.toneMapping);const Ve={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:Qt,fragmentShader:Q,defines:w.defines,customVertexShaderID:ct,customFragmentShaderID:St,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:qt,batchingColor:qt&&V._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&V.instanceColor!==null,instancingMorph:Lt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ri,alphaToCoverage:!!w.alphaToCoverage,map:ye,matcap:te,envMap:Ce,envMapMode:Ce&&Z.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:mn,bumpMap:Kt,normalMap:jt,displacementMap:f&&Rt,emissiveMap:xe,normalMapObjectSpace:jt&&w.normalMapType===Ic,normalMapTangentSpace:jt&&w.normalMapType===Uc,metalnessMap:Tt,roughnessMap:R,anisotropy:M,anisotropyMap:mt,clearcoat:H,clearcoatMap:Mt,clearcoatNormalMap:ee,clearcoatRoughnessMap:lt,dispersion:it,iridescence:rt,iridescenceMap:yt,iridescenceThicknessMap:Dt,sheen:tt,sheenColorMap:Ft,sheenRoughnessMap:bt,specularMap:Zt,specularColorMap:Vt,specularIntensityMap:ve,transmission:wt,transmissionMap:F,thicknessMap:dt,gradientMap:K,opaque:w.transparent===!1&&w.blending===$i&&w.alphaToCoverage===!1,alphaMap:st,alphaTest:vt,alphaHash:gt,combine:w.combine,mapUv:ye&&v(w.map.channel),aoMapUv:N&&v(w.aoMap.channel),lightMapUv:mn&&v(w.lightMap.channel),bumpMapUv:Kt&&v(w.bumpMap.channel),normalMapUv:jt&&v(w.normalMap.channel),displacementMapUv:Rt&&v(w.displacementMap.channel),emissiveMapUv:xe&&v(w.emissiveMap.channel),metalnessMapUv:Tt&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:mt&&v(w.anisotropyMap.channel),clearcoatMapUv:Mt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:bt&&v(w.sheenRoughnessMap.channel),specularMapUv:Zt&&v(w.specularMap.channel),specularColorMapUv:Vt&&v(w.specularColorMap.channel),specularIntensityMapUv:ve&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:dt&&v(w.thicknessMap.channel),alphaMapUv:st&&v(w.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(jt||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!et.attributes.uv&&(ye||st),fog:!!J,useFog:w.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:V.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:ye&&w.map.isVideoTexture===!0&&oe.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:xe&&w.emissiveMap.isVideoTexture===!0&&oe.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===An,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function d(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const U in w.defines)b.push(U),b.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(_(b,w),S(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function _(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function S(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const b=g[w.type];let U;if(b){const $=Pn[b];U=or.clone($.uniforms)}else U=w.uniforms;return U}function A(w,b){let U;for(let $=0,V=h.length;$<V;$++){const J=h[$];if(J.cacheKey===b){U=J,++U.usedTimes;break}}return U===void 0&&(U=new Pp(s,b,w,r),h.push(U)),U}function P(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function C(w){c.remove(w)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:P,releaseShaderCache:C,programs:h,dispose:L}}function Np(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Fp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ka(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ja(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,m,g,v,p){let d=s[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},s[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=p),t++,d}function a(u,f,m,g,v,p){const d=o(u,f,m,g,v,p);m.transmission>0?n.push(d):m.transparent===!0?i.push(d):e.push(d)}function c(u,f,m,g,v,p){const d=o(u,f,m,g,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?i.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||Fp),n.length>1&&n.sort(f||Ka),i.length>1&&i.sort(f||Ka)}function h(){for(let u=t,f=s.length;u<f;u++){const m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Op(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new ja,s.set(n,[o])):i>=r.length?(o=new ja,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function kp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new ae};break;case"SpotLight":e={position:new z,direction:new z,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function Bp(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let zp=0;function Hp(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vp(s){const t=new kp,e=Bp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const i=new z,r=new De,o=new De;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,_=0,S=0,x=0,A=0,P=0,C=0;l.sort(Hp);for(let w=0,b=l.length;w<b;w++){const U=l[w],$=U.color,V=U.intensity,J=U.distance,et=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=$.r*V,u+=$.g*V,f+=$.b*V;else if(U.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(U.sh.coefficients[Y],V);C++}else if(U.isDirectionalLight){const Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Z=U.shadow,X=e.get(U);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=U.shadow.matrix,_++}n.directional[m]=Y,m++}else if(U.isSpotLight){const Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy($).multiplyScalar(V),Y.distance=J,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,n.spot[v]=Y;const Z=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,Z.updateMatrices(U),U.castShadow&&P++),n.spotLightMatrix[v]=Z.matrix,U.castShadow){const X=e.get(U);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=et,x++}v++}else if(U.isRectAreaLight){const Y=t.get(U);Y.color.copy($).multiplyScalar(V),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),n.rectArea[p]=Y,p++}else if(U.isPointLight){const Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){const Z=U.shadow,X=e.get(U);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,X.shadowCameraNear=Z.camera.near,X.shadowCameraFar=Z.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=et,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=Y,g++}else if(U.isHemisphereLight){const Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(V),Y.groundColor.copy(U.groundColor).multiplyScalar(V),n.hemi[d]=Y,d++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==p||L.hemiLength!==d||L.numDirectionalShadows!==_||L.numPointShadows!==S||L.numSpotShadows!==x||L.numSpotMaps!==A||L.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+A-P,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=p,L.hemiLength=d,L.numDirectionalShadows=_,L.numPointShadows=S,L.numSpotShadows=x,L.numSpotMaps=A,L.numLightProbes=C,n.version=zp++)}function c(l,h){let u=0,f=0,m=0,g=0,v=0;const p=h.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){const S=l[d];if(S.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),u++}else if(S.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function Za(s){const t=new Vp(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gp(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Za(s),t.set(i,[a])):r>=o.length?(a=new Za(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function qp(s,t,e){let n=new Nl;const i=new Xt,r=new Xt,o=new Pe,a=new xh({depthPacking:Dc}),c=new _h,l={},h=e.maxTextureSize,u={[ui]:ln,[ln]:ui,[An]:An},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Wp,fragmentShader:Xp}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ln;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new an(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ul;let d=this.type;this.render=function(P,C,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const w=s.getRenderTarget(),b=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),$=s.state;$.setBlending(jn),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const V=d!==Hn&&this.type===Hn,J=d===Hn&&this.type!==Hn;for(let et=0,Y=P.length;et<Y;et++){const Z=P[et],X=Z.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const at=X.getFrameExtents();if(i.multiply(at),r.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/at.x),i.x=r.x*at.x,X.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/at.y),i.y=r.y*at.y,X.mapSize.y=r.y)),X.map===null||V===!0||J===!0){const _t=this.type!==Hn?{minFilter:Ze,magFilter:Ze}:{};X.map!==null&&X.map.dispose(),X.map=new cn(i.x,i.y,_t),X.map.texture.name=Z.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ht=X.getViewportCount();for(let _t=0;_t<ht;_t++){const Ut=X.getViewport(_t);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),$.viewport(o),X.updateMatrices(Z,_t),n=X.getFrustum(),x(C,L,X.camera,Z,this.type)}X.isPointLightShadow!==!0&&this.type===Hn&&_(X,L),X.needsUpdate=!1}d=this.type,p.needsUpdate=!1,s.setRenderTarget(w,b,U)};function _(P,C){const L=t.update(v);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new cn(i.x,i.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,s.setRenderTarget(P.mapPass),s.clear(),s.renderBufferDirect(C,null,L,f,v,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,s.setRenderTarget(P.map),s.clear(),s.renderBufferDirect(C,null,L,m,v,null)}function S(P,C,L,w){let b=null;const U=L.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(U!==void 0)b=U;else if(b=L.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const $=b.uuid,V=C.uuid;let J=l[$];J===void 0&&(J={},l[$]=J);let et=J[V];et===void 0&&(et=b.clone(),J[V]=et,C.addEventListener("dispose",A)),b=et}if(b.visible=C.visible,b.wireframe=C.wireframe,w===Hn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const $=s.properties.get(b);$.light=L}return b}function x(P,C,L,w,b){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===Hn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,P.matrixWorld);const V=t.update(P),J=P.material;if(Array.isArray(J)){const et=V.groups;for(let Y=0,Z=et.length;Y<Z;Y++){const X=et[Y],at=J[X.materialIndex];if(at&&at.visible){const ht=S(P,at,w,b);P.onBeforeShadow(s,P,C,L,V,ht,X),s.renderBufferDirect(L,null,V,ht,P,X),P.onAfterShadow(s,P,C,L,V,ht,X)}}}else if(J.visible){const et=S(P,J,w,b);P.onBeforeShadow(s,P,C,L,V,et,null),s.renderBufferDirect(L,null,V,et,P,null),P.onAfterShadow(s,P,C,L,V,et,null)}}const $=P.children;for(let V=0,J=$.length;V<J;V++)x($[V],C,L,w,b)}function A(P){P.target.removeEventListener("dispose",A);for(const L in l){const w=l[L],b=P.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Yp={[Zr]:Jr,[Qr]:no,[to]:io,[Zi]:eo,[Jr]:Zr,[no]:Qr,[io]:to,[eo]:Zi};function $p(s,t){function e(){let F=!1;const dt=new Pe;let K=null;const st=new Pe(0,0,0,0);return{setMask:function(vt){K!==vt&&!F&&(s.colorMask(vt,vt,vt,vt),K=vt)},setLocked:function(vt){F=vt},setClear:function(vt,gt,zt,be,Ve){Ve===!0&&(vt*=be,gt*=be,zt*=be),dt.set(vt,gt,zt,be),st.equals(dt)===!1&&(s.clearColor(vt,gt,zt,be),st.copy(dt))},reset:function(){F=!1,K=null,st.set(-1,0,0,0)}}}function n(){let F=!1,dt=!1,K=null,st=null,vt=null;return{setReversed:function(gt){if(dt!==gt){const zt=t.get("EXT_clip_control");dt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const be=vt;vt=null,this.setClear(be)}dt=gt},getReversed:function(){return dt},setTest:function(gt){gt?ut(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(gt){K!==gt&&!F&&(s.depthMask(gt),K=gt)},setFunc:function(gt){if(dt&&(gt=Yp[gt]),st!==gt){switch(gt){case Zr:s.depthFunc(s.NEVER);break;case Jr:s.depthFunc(s.ALWAYS);break;case Qr:s.depthFunc(s.LESS);break;case Zi:s.depthFunc(s.LEQUAL);break;case to:s.depthFunc(s.EQUAL);break;case eo:s.depthFunc(s.GEQUAL);break;case no:s.depthFunc(s.GREATER);break;case io:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=gt}},setLocked:function(gt){F=gt},setClear:function(gt){vt!==gt&&(dt&&(gt=1-gt),s.clearDepth(gt),vt=gt)},reset:function(){F=!1,K=null,st=null,vt=null,dt=!1}}}function i(){let F=!1,dt=null,K=null,st=null,vt=null,gt=null,zt=null,be=null,Ve=null;return{setTest:function(fe){F||(fe?ut(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(fe){dt!==fe&&!F&&(s.stencilMask(fe),dt=fe)},setFunc:function(fe,yn,Nn){(K!==fe||st!==yn||vt!==Nn)&&(s.stencilFunc(fe,yn,Nn),K=fe,st=yn,vt=Nn)},setOp:function(fe,yn,Nn){(gt!==fe||zt!==yn||be!==Nn)&&(s.stencilOp(fe,yn,Nn),gt=fe,zt=yn,be=Nn)},setLocked:function(fe){F=fe},setClear:function(fe){Ve!==fe&&(s.clearStencil(fe),Ve=fe)},reset:function(){F=!1,dt=null,K=null,st=null,vt=null,gt=null,zt=null,be=null,Ve=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,_=null,S=null,x=null,A=null,P=null,C=new ae(0,0,0),L=0,w=!1,b=null,U=null,$=null,V=null,J=null;const et=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,Z=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=Z>=2);let at=null,ht={};const _t=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),Qt=new Pe().fromArray(_t),Q=new Pe().fromArray(Ut);function ct(F,dt,K,st){const vt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(F,gt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<K;zt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(dt,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(dt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return gt}const St={};St[s.TEXTURE_2D]=ct(s.TEXTURE_2D,s.TEXTURE_2D,1),St[s.TEXTURE_CUBE_MAP]=ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[s.TEXTURE_2D_ARRAY]=ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),St[s.TEXTURE_3D]=ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),o.setFunc(Zi),Kt(!1),jt(ia),ut(s.CULL_FACE),N(jn);function ut(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function At(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Lt(F,dt){return u[F]!==dt?(s.bindFramebuffer(F,dt),u[F]=dt,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=dt),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=dt),!0):!1}function qt(F,dt){let K=m,st=!1;if(F){K=f.get(dt),K===void 0&&(K=[],f.set(dt,K));const vt=F.textures;if(K.length!==vt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,zt=vt.length;gt<zt;gt++)K[gt]=s.COLOR_ATTACHMENT0+gt;K.length=vt.length,st=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,st=!0);st&&s.drawBuffers(K)}function ye(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const te={[yi]:s.FUNC_ADD,[ic]:s.FUNC_SUBTRACT,[sc]:s.FUNC_REVERSE_SUBTRACT};te[rc]=s.MIN,te[oc]=s.MAX;const Ce={[ac]:s.ZERO,[lc]:s.ONE,[cc]:s.SRC_COLOR,[Kr]:s.SRC_ALPHA,[mc]:s.SRC_ALPHA_SATURATE,[dc]:s.DST_COLOR,[uc]:s.DST_ALPHA,[hc]:s.ONE_MINUS_SRC_COLOR,[jr]:s.ONE_MINUS_SRC_ALPHA,[pc]:s.ONE_MINUS_DST_COLOR,[fc]:s.ONE_MINUS_DST_ALPHA,[gc]:s.CONSTANT_COLOR,[vc]:s.ONE_MINUS_CONSTANT_COLOR,[xc]:s.CONSTANT_ALPHA,[_c]:s.ONE_MINUS_CONSTANT_ALPHA};function N(F,dt,K,st,vt,gt,zt,be,Ve,fe){if(F===jn){v===!0&&(At(s.BLEND),v=!1);return}if(v===!1&&(ut(s.BLEND),v=!0),F!==nc){if(F!==p||fe!==w){if((d!==yi||x!==yi)&&(s.blendEquation(s.FUNC_ADD),d=yi,x=yi),fe)switch(F){case $i:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $r:s.blendFunc(s.ONE,s.ONE);break;case sa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ra:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $r:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case sa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ra:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}_=null,S=null,A=null,P=null,C.set(0,0,0),L=0,p=F,w=fe}return}vt=vt||dt,gt=gt||K,zt=zt||st,(dt!==d||vt!==x)&&(s.blendEquationSeparate(te[dt],te[vt]),d=dt,x=vt),(K!==_||st!==S||gt!==A||zt!==P)&&(s.blendFuncSeparate(Ce[K],Ce[st],Ce[gt],Ce[zt]),_=K,S=st,A=gt,P=zt),(be.equals(C)===!1||Ve!==L)&&(s.blendColor(be.r,be.g,be.b,Ve),C.copy(be),L=Ve),p=F,w=!1}function mn(F,dt){F.side===An?At(s.CULL_FACE):ut(s.CULL_FACE);let K=F.side===ln;dt&&(K=!K),Kt(K),F.blending===$i&&F.transparent===!1?N(jn):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const st=F.stencilWrite;a.setTest(st),st&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),xe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(F){b!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),b=F)}function jt(F){F!==Ql?(ut(s.CULL_FACE),F!==U&&(F===ia?s.cullFace(s.BACK):F===tc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),U=F}function Rt(F){F!==$&&(Y&&s.lineWidth(F),$=F)}function xe(F,dt,K){F?(ut(s.POLYGON_OFFSET_FILL),(V!==dt||J!==K)&&(s.polygonOffset(dt,K),V=dt,J=K)):At(s.POLYGON_OFFSET_FILL)}function Tt(F){F?ut(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function R(F){F===void 0&&(F=s.TEXTURE0+et-1),at!==F&&(s.activeTexture(F),at=F)}function M(F,dt,K){K===void 0&&(at===null?K=s.TEXTURE0+et-1:K=at);let st=ht[K];st===void 0&&(st={type:void 0,texture:void 0},ht[K]=st),(st.type!==F||st.texture!==dt)&&(at!==K&&(s.activeTexture(K),at=K),s.bindTexture(F,dt||St[F]),st.type=F,st.texture=dt)}function H(){const F=ht[at];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(F){Qt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Qt.copy(F))}function bt(F){Q.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function Zt(F,dt){let K=l.get(dt);K===void 0&&(K=new WeakMap,l.set(dt,K));let st=K.get(F);st===void 0&&(st=s.getUniformBlockIndex(dt,F.name),K.set(F,st))}function Vt(F,dt){const st=l.get(dt).get(F);c.get(dt)!==st&&(s.uniformBlockBinding(dt,st,F.__bindingPointIndex),c.set(dt,st))}function ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},at=null,ht={},u={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,_=null,S=null,x=null,A=null,P=null,C=new ae(0,0,0),L=0,w=!1,b=null,U=null,$=null,V=null,J=null,Qt.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:At,bindFramebuffer:Lt,drawBuffers:qt,useProgram:ye,setBlending:N,setMaterial:mn,setFlipSided:Kt,setCullFace:jt,setLineWidth:Rt,setPolygonOffset:xe,setScissorTest:Tt,activeTexture:R,bindTexture:M,unbindTexture:H,compressedTexImage2D:it,compressedTexImage3D:rt,texImage2D:yt,texImage3D:Dt,updateUBOMapping:Zt,uniformBlockBinding:Vt,texStorage2D:ee,texStorage3D:lt,texSubImage2D:tt,texSubImage3D:wt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Mt,scissor:Ft,viewport:bt,reset:ve}}function Kp(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):rr("canvas")}function v(R,M,H){let it=1;const rt=Tt(R);if((rt.width>H||rt.height>H)&&(it=H/Math.max(rt.width,rt.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const tt=Math.floor(it*rt.width),wt=Math.floor(it*rt.height);u===void 0&&(u=g(tt,wt));const mt=M?g(tt,wt):u;return mt.width=tt,mt.height=wt,mt.getContext("2d").drawImage(R,0,0,tt,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+wt+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function p(R){return R.generateMipmaps}function d(R){s.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,M,H,it,rt=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=M;if(M===s.RED&&(H===s.FLOAT&&(tt=s.R32F),H===s.HALF_FLOAT&&(tt=s.R16F),H===s.UNSIGNED_BYTE&&(tt=s.R8)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(tt=s.R8UI),H===s.UNSIGNED_SHORT&&(tt=s.R16UI),H===s.UNSIGNED_INT&&(tt=s.R32UI),H===s.BYTE&&(tt=s.R8I),H===s.SHORT&&(tt=s.R16I),H===s.INT&&(tt=s.R32I)),M===s.RG&&(H===s.FLOAT&&(tt=s.RG32F),H===s.HALF_FLOAT&&(tt=s.RG16F),H===s.UNSIGNED_BYTE&&(tt=s.RG8)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(tt=s.RG8UI),H===s.UNSIGNED_SHORT&&(tt=s.RG16UI),H===s.UNSIGNED_INT&&(tt=s.RG32UI),H===s.BYTE&&(tt=s.RG8I),H===s.SHORT&&(tt=s.RG16I),H===s.INT&&(tt=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),H===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),H===s.UNSIGNED_INT&&(tt=s.RGB32UI),H===s.BYTE&&(tt=s.RGB8I),H===s.SHORT&&(tt=s.RGB16I),H===s.INT&&(tt=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),H===s.UNSIGNED_INT&&(tt=s.RGBA32UI),H===s.BYTE&&(tt=s.RGBA8I),H===s.SHORT&&(tt=s.RGBA16I),H===s.INT&&(tt=s.RGBA32I)),M===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),M===s.RGBA){const wt=rt?ir:oe.getTransfer(it);H===s.FLOAT&&(tt=s.RGBA32F),H===s.HALF_FLOAT&&(tt=s.RGBA16F),H===s.UNSIGNED_BYTE&&(tt=wt===me?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,M){let H;return R?M===null||M===Ai||M===ts?H=s.DEPTH24_STENCIL8:M===qn?H=s.DEPTH32F_STENCIL8:M===xs&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ai||M===ts?H=s.DEPTH_COMPONENT24:M===qn?H=s.DEPTH_COMPONENT32F:M===xs&&(H=s.DEPTH_COMPONENT16),H}function A(R,M){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ze&&R.minFilter!==Sn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){const M=R.target;M.removeEventListener("dispose",P),L(M),M.isVideoTexture&&h.delete(M)}function C(R){const M=R.target;M.removeEventListener("dispose",C),b(M)}function L(R){const M=n.get(R);if(M.__webglInit===void 0)return;const H=R.source,it=f.get(H);if(it){const rt=it[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&w(R),Object.keys(it).length===0&&f.delete(H)}n.remove(R)}function w(R){const M=n.get(R);s.deleteTexture(M.__webglTexture);const H=R.source,it=f.get(H);delete it[M.__cacheKey],o.memory.textures--}function b(R){const M=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let rt=0;rt<M.__webglFramebuffer[it].length;rt++)s.deleteFramebuffer(M.__webglFramebuffer[it][rt]);else s.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)s.deleteFramebuffer(M.__webglFramebuffer[it]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=R.textures;for(let it=0,rt=H.length;it<rt;it++){const tt=n.get(H[it]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(H[it])}n.remove(R)}let U=0;function $(){U=0}function V(){const R=U;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),U+=1,R}function J(R){const M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function et(R,M){const H=n.get(R);if(R.isVideoTexture&&Rt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){const it=R.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,R,M);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function Y(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Q(H,R,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function Z(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){Q(H,R,M);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function X(R,M){const H=n.get(R);if(R.version>0&&H.__version!==R.version){ct(H,R,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}const at={[oo]:s.REPEAT,[Xn]:s.CLAMP_TO_EDGE,[ao]:s.MIRRORED_REPEAT},ht={[Ze]:s.NEAREST,[Cc]:s.NEAREST_MIPMAP_NEAREST,[As]:s.NEAREST_MIPMAP_LINEAR,[Sn]:s.LINEAR,[pr]:s.LINEAR_MIPMAP_NEAREST,[Ei]:s.LINEAR_MIPMAP_LINEAR},_t={[Lc]:s.NEVER,[zc]:s.ALWAYS,[Nc]:s.LESS,[El]:s.LEQUAL,[Fc]:s.EQUAL,[Bc]:s.GEQUAL,[Oc]:s.GREATER,[kc]:s.NOTEQUAL};function Ut(R,M){if(M.type===qn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Sn||M.magFilter===pr||M.magFilter===As||M.magFilter===Ei||M.minFilter===Sn||M.minFilter===pr||M.minFilter===As||M.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,at[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,at[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,at[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ht[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,_t[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ze||M.minFilter!==As&&M.minFilter!==Ei||M.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qt(R,M){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",P));const it=M.source;let rt=f.get(it);rt===void 0&&(rt={},f.set(it,rt));const tt=J(M);if(tt!==R.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[tt].usedTimes++;const wt=rt[R.__cacheKey];wt!==void 0&&(rt[R.__cacheKey].usedTimes--,wt.usedTimes===0&&w(M)),R.__cacheKey=tt,R.__webglTexture=rt[tt].texture}return H}function Q(R,M,H){let it=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=s.TEXTURE_3D);const rt=Qt(R,M),tt=M.source;e.bindTexture(it,R.__webglTexture,s.TEXTURE0+H);const wt=n.get(tt);if(tt.version!==wt.__version||rt===!0){e.activeTexture(s.TEXTURE0+H);const mt=oe.getPrimaries(oe.workingColorSpace),Mt=M.colorSpace===li?null:oe.getPrimaries(M.colorSpace),ee=M.colorSpace===li||mt===Mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let lt=v(M.image,!1,i.maxTextureSize);lt=xe(M,lt);const yt=r.convert(M.format,M.colorSpace),Dt=r.convert(M.type);let Ft=S(M.internalFormat,yt,Dt,M.colorSpace,M.isVideoTexture);Ut(it,M);let bt;const Zt=M.mipmaps,Vt=M.isVideoTexture!==!0,ve=wt.__version===void 0||rt===!0,F=tt.dataReady,dt=A(M,lt);if(M.isDepthTexture)Ft=x(M.format===es,M.type),ve&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Ft,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,Ft,lt.width,lt.height,0,yt,Dt,null));else if(M.isDataTexture)if(Zt.length>0){Vt&&ve&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,Zt[0].width,Zt[0].height);for(let K=0,st=Zt.length;K<st;K++)bt=Zt[K],Vt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,bt.width,bt.height,yt,Dt,bt.data):e.texImage2D(s.TEXTURE_2D,K,Ft,bt.width,bt.height,0,yt,Dt,bt.data);M.generateMipmaps=!1}else Vt?(ve&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,lt.width,lt.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt.width,lt.height,yt,Dt,lt.data)):e.texImage2D(s.TEXTURE_2D,0,Ft,lt.width,lt.height,0,yt,Dt,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&ve&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Ft,Zt[0].width,Zt[0].height,lt.depth);for(let K=0,st=Zt.length;K<st;K++)if(bt=Zt[K],M.format!==on)if(yt!==null)if(Vt){if(F)if(M.layerUpdates.size>0){const vt=Aa(bt.width,bt.height,M.format,M.type);for(const gt of M.layerUpdates){const zt=bt.data.subarray(gt*vt/bt.data.BYTES_PER_ELEMENT,(gt+1)*vt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,gt,bt.width,bt.height,1,yt,zt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,bt.width,bt.height,lt.depth,yt,bt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Ft,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,bt.width,bt.height,lt.depth,yt,Dt,bt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Ft,bt.width,bt.height,lt.depth,0,yt,Dt,bt.data)}else{Vt&&ve&&e.texStorage2D(s.TEXTURE_2D,dt,Ft,Zt[0].width,Zt[0].height);for(let K=0,st=Zt.length;K<st;K++)bt=Zt[K],M.format!==on?yt!==null?Vt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,bt.width,bt.height,yt,bt.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Ft,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,bt.width,bt.height,yt,Dt,bt.data):e.texImage2D(s.TEXTURE_2D,K,Ft,bt.width,bt.height,0,yt,Dt,bt.data)}else if(M.isDataArrayTexture)if(Vt){if(ve&&e.texStorage3D(s.TEXTURE_2D_ARRAY,dt,Ft,lt.width,lt.height,lt.depth),F)if(M.layerUpdates.size>0){const K=Aa(lt.width,lt.height,M.format,M.type);for(const st of M.layerUpdates){const vt=lt.data.subarray(st*K/lt.data.BYTES_PER_ELEMENT,(st+1)*K/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,yt,Dt,vt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,yt,Dt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,lt.width,lt.height,lt.depth,0,yt,Dt,lt.data);else if(M.isData3DTexture)Vt?(ve&&e.texStorage3D(s.TEXTURE_3D,dt,Ft,lt.width,lt.height,lt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,yt,Dt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,lt.width,lt.height,lt.depth,0,yt,Dt,lt.data);else if(M.isFramebufferTexture){if(ve)if(Vt)e.texStorage2D(s.TEXTURE_2D,dt,Ft,lt.width,lt.height);else{let K=lt.width,st=lt.height;for(let vt=0;vt<dt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Ft,K,st,0,yt,Dt,null),K>>=1,st>>=1}}else if(Zt.length>0){if(Vt&&ve){const K=Tt(Zt[0]);e.texStorage2D(s.TEXTURE_2D,dt,Ft,K.width,K.height)}for(let K=0,st=Zt.length;K<st;K++)bt=Zt[K],Vt?F&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,yt,Dt,bt):e.texImage2D(s.TEXTURE_2D,K,Ft,yt,Dt,bt);M.generateMipmaps=!1}else if(Vt){if(ve){const K=Tt(lt);e.texStorage2D(s.TEXTURE_2D,dt,Ft,K.width,K.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Dt,lt)}else e.texImage2D(s.TEXTURE_2D,0,Ft,yt,Dt,lt);p(M)&&d(it),wt.__version=tt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ct(R,M,H){if(M.image.length!==6)return;const it=Qt(R,M),rt=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);const tt=n.get(rt);if(rt.version!==tt.__version||it===!0){e.activeTexture(s.TEXTURE0+H);const wt=oe.getPrimaries(oe.workingColorSpace),mt=M.colorSpace===li?null:oe.getPrimaries(M.colorSpace),Mt=M.colorSpace===li||wt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const ee=M.isCompressedTexture||M.image[0].isCompressedTexture,lt=M.image[0]&&M.image[0].isDataTexture,yt=[];for(let st=0;st<6;st++)!ee&&!lt?yt[st]=v(M.image[st],!0,i.maxCubemapSize):yt[st]=lt?M.image[st].image:M.image[st],yt[st]=xe(M,yt[st]);const Dt=yt[0],Ft=r.convert(M.format,M.colorSpace),bt=r.convert(M.type),Zt=S(M.internalFormat,Ft,bt,M.colorSpace),Vt=M.isVideoTexture!==!0,ve=tt.__version===void 0||it===!0,F=rt.dataReady;let dt=A(M,Dt);Ut(s.TEXTURE_CUBE_MAP,M);let K;if(ee){Vt&&ve&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Zt,Dt.width,Dt.height);for(let st=0;st<6;st++){K=yt[st].mipmaps;for(let vt=0;vt<K.length;vt++){const gt=K[vt];M.format!==on?Ft!==null?Vt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,0,0,gt.width,gt.height,Ft,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,Zt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,0,0,gt.width,gt.height,Ft,bt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,Zt,gt.width,gt.height,0,Ft,bt,gt.data)}}}else{if(K=M.mipmaps,Vt&&ve){K.length>0&&dt++;const st=Tt(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(lt){Vt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,yt[st].width,yt[st].height,Ft,bt,yt[st].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,yt[st].width,yt[st].height,0,Ft,bt,yt[st].data);for(let vt=0;vt<K.length;vt++){const zt=K[vt].image[st].image;Vt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,0,0,zt.width,zt.height,Ft,bt,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,Zt,zt.width,zt.height,0,Ft,bt,zt.data)}}else{Vt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ft,bt,yt[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Ft,bt,yt[st]);for(let vt=0;vt<K.length;vt++){const gt=K[vt];Vt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,0,0,Ft,bt,gt.image[st]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,Zt,Ft,bt,gt.image[st])}}}p(M)&&d(s.TEXTURE_CUBE_MAP),tt.__version=rt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function St(R,M,H,it,rt,tt){const wt=r.convert(H.format,H.colorSpace),mt=r.convert(H.type),Mt=S(H.internalFormat,wt,mt,H.colorSpace),ee=n.get(M),lt=n.get(H);if(lt.__renderTarget=M,!ee.__hasExternalTextures){const yt=Math.max(1,M.width>>tt),Dt=Math.max(1,M.height>>tt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Mt,yt,Dt,M.depth,0,wt,mt,null):e.texImage2D(rt,tt,Mt,yt,Dt,0,wt,mt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),jt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,rt,lt.__webglTexture,0,Kt(M)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,rt,lt.__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(R,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer){const it=M.depthTexture,rt=it&&it.isDepthTexture?it.type:null,tt=x(M.stencilBuffer,rt),wt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=Kt(M);jt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt,tt,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt,tt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,tt,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,wt,s.RENDERBUFFER,R)}else{const it=M.textures;for(let rt=0;rt<it.length;rt++){const tt=it[rt],wt=r.convert(tt.format,tt.colorSpace),mt=r.convert(tt.type),Mt=S(tt.internalFormat,wt,mt,tt.colorSpace),ee=Kt(M);H&&jt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,Mt,M.width,M.height):jt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,Mt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(M.depthTexture);it.__renderTarget=M,(!it.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),et(M.depthTexture,0);const rt=it.__webglTexture,tt=Kt(M);if(M.depthTexture.format===Ki)jt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,rt,0);else if(M.depthTexture.format===es)jt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Lt(R){const M=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){const it=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){const rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",rt)};it.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=it}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");At(M.__webglFramebuffer,R)}else if(H){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=s.createRenderbuffer(),ut(M.__webglDepthbuffer[it],R,!1);else{const rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=M.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),ut(M.__webglDepthbuffer,R,!1);else{const it=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(R,M,H){const it=n.get(R);M!==void 0&&St(it.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Lt(R)}function ye(R){const M=R.texture,H=n.get(R),it=n.get(M);R.addEventListener("dispose",C);const rt=R.textures,tt=R.isWebGLCubeRenderTarget===!0,wt=rt.length>1;if(wt||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=M.version,o.memory.textures++),tt){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let Mt=0;Mt<M.mipmaps.length;Mt++)H.__webglFramebuffer[mt][Mt]=s.createFramebuffer()}else H.__webglFramebuffer[mt]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<M.mipmaps.length;mt++)H.__webglFramebuffer[mt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(wt)for(let mt=0,Mt=rt.length;mt<Mt;mt++){const ee=n.get(rt[mt]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&jt(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<rt.length;mt++){const Mt=rt[mt];H.__webglColorRenderbuffer[mt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);const ee=r.convert(Mt.format,Mt.colorSpace),lt=r.convert(Mt.type),yt=S(Mt.internalFormat,ee,lt,Mt.colorSpace,R.isXRRenderTarget===!0),Dt=Kt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,yt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,M);for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)St(H.__webglFramebuffer[mt][Mt],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Mt);else St(H.__webglFramebuffer[mt],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(M)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let mt=0,Mt=rt.length;mt<Mt;mt++){const ee=rt[mt],lt=n.get(ee);e.bindTexture(s.TEXTURE_2D,lt.__webglTexture),Ut(s.TEXTURE_2D,ee),St(H.__webglFramebuffer,R,ee,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,0),p(ee)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let mt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(mt,it.__webglTexture),Ut(mt,M),M.mipmaps&&M.mipmaps.length>0)for(let Mt=0;Mt<M.mipmaps.length;Mt++)St(H.__webglFramebuffer[Mt],R,M,s.COLOR_ATTACHMENT0,mt,Mt);else St(H.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,mt,0);p(M)&&d(mt),e.unbindTexture()}R.depthBuffer&&Lt(R)}function te(R){const M=R.textures;for(let H=0,it=M.length;H<it;H++){const rt=M[H];if(p(rt)){const tt=_(R),wt=n.get(rt).__webglTexture;e.bindTexture(tt,wt),d(tt),e.unbindTexture()}}}const Ce=[],N=[];function mn(R){if(R.samples>0){if(jt(R)===!1){const M=R.textures,H=R.width,it=R.height;let rt=s.COLOR_BUFFER_BIT;const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(R),mt=M.length>1;if(mt)for(let Mt=0;Mt<M.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<M.length;Mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),mt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);const ee=n.get(M[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,H,it,0,0,H,it,rt,s.NEAREST),c===!0&&(Ce.length=0,N.length=0,Ce.push(s.COLOR_ATTACHMENT0+Mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ce.push(tt),N.push(tt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),mt)for(let Mt=0;Mt<M.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);const ee=n.get(M[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,ee,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const M=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Kt(R){return Math.min(i.maxSamples,R.samples)}function jt(R){const M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(R){const M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function xe(R,M){const H=R.colorSpace,it=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ri&&H!==li&&(oe.getTransfer(H)===me?(it!==on||rt!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=$,this.setTexture2D=et,this.setTexture2DArray=Y,this.setTexture3D=Z,this.setTextureCube=X,this.rebindTextures=qt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=mn,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=jt}function jp(s,t){function e(n,i=li){let r;const o=oe.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===zo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return s.BYTE;if(n===ml)return s.SHORT;if(n===xs)return s.UNSIGNED_SHORT;if(n===Bo)return s.INT;if(n===Ai)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===Cn)return s.HALF_FLOAT;if(n===vl)return s.ALPHA;if(n===xl)return s.RGB;if(n===on)return s.RGBA;if(n===_l)return s.LUMINANCE;if(n===Ml)return s.LUMINANCE_ALPHA;if(n===Ki)return s.DEPTH_COMPONENT;if(n===es)return s.DEPTH_STENCIL;if(n===Sl)return s.RED;if(n===Vo)return s.RED_INTEGER;if(n===yl)return s.RG;if(n===Go)return s.RG_INTEGER;if(n===Wo)return s.RGBA_INTEGER;if(n===js||n===Zs||n===Js||n===Qs)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===po)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===go||n===vo||n===xo||n===_o||n===Mo||n===So||n===yo||n===bo||n===Eo||n===wo||n===To||n===Ao||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===go)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_o)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Eo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wo)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===To)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ao)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Co)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tr||n===Po||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tr)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bl||n===Uo||n===Io||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ts?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Zp={type:"move"};class Gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),d=this._getHandJoint(l,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;l.inputState.pinching&&f>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Jp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qp=`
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

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Je,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:Jp,fragmentShader:Qp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new an(new hr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e0 extends ss{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,g=null;const v=new t0,p=e.getContextAttributes();let d=null,_=null;const S=[],x=[],A=new Xt;let P=null;const C=new dn;C.viewport=new Pe;const L=new dn;L.viewport=new Pe;const w=[C,L],b=new Mh;let U=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ct=S[Q];return ct===void 0&&(ct=new Gr,S[Q]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Q){let ct=S[Q];return ct===void 0&&(ct=new Gr,S[Q]=ct),ct.getGripSpace()},this.getHand=function(Q){let ct=S[Q];return ct===void 0&&(ct=new Gr,S[Q]=ct),ct.getHandSpace()};function V(Q){const ct=x.indexOf(Q.inputSource);if(ct===-1)return;const St=S[ct];St!==void 0&&(St.update(Q.inputSource,Q.frame,l||o),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function J(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",J),i.removeEventListener("inputsourceschange",et);for(let Q=0;Q<S.length;Q++){const ct=x[Q];ct!==null&&(x[Q]=null,S[Q].disconnect(ct))}U=null,$=null,v.reset(),t.setRenderTarget(d),m=null,f=null,u=null,i=null,_=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(d=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",J),i.addEventListener("inputsourceschange",et),p.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let St=null,ut=null,At=null;p.depth&&(At=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=p.stencil?es:Ki,ut=p.stencil?ts:Ai);const Lt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(Lt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new cn(f.textureWidth,f.textureHeight,{format:on,type:In,depthTexture:new Fl(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new cn(m.framebufferWidth,m.framebufferHeight,{format:on,type:In,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function et(Q){for(let ct=0;ct<Q.removed.length;ct++){const St=Q.removed[ct],ut=x.indexOf(St);ut>=0&&(x[ut]=null,S[ut].disconnect(St))}for(let ct=0;ct<Q.added.length;ct++){const St=Q.added[ct];let ut=x.indexOf(St);if(ut===-1){for(let Lt=0;Lt<S.length;Lt++)if(Lt>=x.length){x.push(St),ut=Lt;break}else if(x[Lt]===null){x[Lt]=St,ut=Lt;break}if(ut===-1)break}const At=S[ut];At&&At.connect(St)}}const Y=new z,Z=new z;function X(Q,ct,St){Y.setFromMatrixPosition(ct.matrixWorld),Z.setFromMatrixPosition(St.matrixWorld);const ut=Y.distanceTo(Z),At=ct.projectionMatrix.elements,Lt=St.projectionMatrix.elements,qt=At[14]/(At[10]-1),ye=At[14]/(At[10]+1),te=(At[9]+1)/At[5],Ce=(At[9]-1)/At[5],N=(At[8]-1)/At[0],mn=(Lt[8]+1)/Lt[0],Kt=qt*N,jt=qt*mn,Rt=ut/(-N+mn),xe=Rt*-N;if(ct.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(xe),Q.translateZ(Rt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),At[10]===-1)Q.projectionMatrix.copy(ct.projectionMatrix),Q.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const Tt=qt+Rt,R=ye+Rt,M=Kt-xe,H=jt+(ut-xe),it=te*ye/R*Tt,rt=Ce*ye/R*Tt;Q.projectionMatrix.makePerspective(M,H,it,rt,Tt,R),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function at(Q,ct){ct===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ct.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let ct=Q.near,St=Q.far;v.texture!==null&&(v.depthNear>0&&(ct=v.depthNear),v.depthFar>0&&(St=v.depthFar)),b.near=L.near=C.near=ct,b.far=L.far=C.far=St,(U!==b.near||$!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,$=b.far),C.layers.mask=Q.layers.mask|2,L.layers.mask=Q.layers.mask|4,b.layers.mask=C.layers.mask|L.layers.mask;const ut=Q.parent,At=b.cameras;at(b,ut);for(let Lt=0;Lt<At.length;Lt++)at(At[Lt],ut);At.length===2?X(b,C,L):b.projectionMatrix.copy(C.projectionMatrix),ht(Q,b,ut)};function ht(Q,ct,St){St===null?Q.matrix.copy(ct.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ct.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ct.projectionMatrix),Q.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=No*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let _t=null;function Ut(Q,ct){if(h=ct.getViewerPose(l||o),g=ct,h!==null){const St=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let ut=!1;St.length!==b.cameras.length&&(b.cameras.length=0,ut=!0);for(let Lt=0;Lt<St.length;Lt++){const qt=St[Lt];let ye=null;if(m!==null)ye=m.getViewport(qt);else{const Ce=u.getViewSubImage(f,qt);ye=Ce.viewport,Lt===0&&(t.setRenderTargetTextures(_,Ce.colorTexture,f.ignoreDepthValues?void 0:Ce.depthStencilTexture),t.setRenderTarget(_))}let te=w[Lt];te===void 0&&(te=new dn,te.layers.enable(Lt),te.viewport=new Pe,w[Lt]=te),te.matrix.fromArray(qt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(qt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ye.x,ye.y,ye.width,ye.height),Lt===0&&(b.matrix.copy(te.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ut===!0&&b.cameras.push(te)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){const Lt=u.getDepthInformation(St[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,i.renderState)}}for(let St=0;St<S.length;St++){const ut=x[St],At=S[St];ut!==null&&At!==void 0&&At.update(ut,ct,l||o)}_t&&_t(Q,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),g=null}const Qt=new Ol;Qt.setAnimationLoop(Ut),this.setAnimationLoop=function(Q){_t=Q},this.dispose=function(){}}}const _i=new Jn,n0=new De;function i0(s,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ul(s)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,_,S,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,x)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&a(p,d)):d.isPointsMaterial?c(p,d,_,S):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ln&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ln&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const _=t.get(d),S=_.envMap,x=_.envMapRotation;S&&(p.envMap.value=S,_i.copy(x),_i.x*=-1,_i.y*=-1,_i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),p.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(_i)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function a(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,_,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=S*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,_){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ln&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){const _=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function s0(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,S){const x=S.program;n.uniformBlockBinding(_,x)}function l(_,S){let x=i[_.id];x===void 0&&(g(_),x=h(_),i[_.id]=x,_.addEventListener("dispose",p));const A=S.program;n.updateUBOMapping(_,A);const P=t.render.frame;r[_.id]!==P&&(f(_),r[_.id]=P)}function h(_){const S=u();_.__bindingPointIndex=S;const x=s.createBuffer(),A=_.__size,P=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,A,P),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const S=i[_.id],x=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let P=0,C=x.length;P<C;P++){const L=Array.isArray(x[P])?x[P]:[x[P]];for(let w=0,b=L.length;w<b;w++){const U=L[w];if(m(U,P,w,A)===!0){const $=U.__offset,V=Array.isArray(U.value)?U.value:[U.value];let J=0;for(let et=0;et<V.length;et++){const Y=V[et],Z=v(Y);typeof Y=="number"||typeof Y=="boolean"?(U.__data[0]=Y,s.bufferSubData(s.UNIFORM_BUFFER,$+J,U.__data)):Y.isMatrix3?(U.__data[0]=Y.elements[0],U.__data[1]=Y.elements[1],U.__data[2]=Y.elements[2],U.__data[3]=0,U.__data[4]=Y.elements[3],U.__data[5]=Y.elements[4],U.__data[6]=Y.elements[5],U.__data[7]=0,U.__data[8]=Y.elements[6],U.__data[9]=Y.elements[7],U.__data[10]=Y.elements[8],U.__data[11]=0):(Y.toArray(U.__data,J),J+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,$,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function m(_,S,x,A){const P=_.value,C=S+"_"+x;if(A[C]===void 0)return typeof P=="number"||typeof P=="boolean"?A[C]=P:A[C]=P.clone(),!0;{const L=A[C];if(typeof P=="number"||typeof P=="boolean"){if(L!==P)return A[C]=P,!0}else if(L.equals(P)===!1)return L.copy(P),!0}return!1}function g(_){const S=_.uniforms;let x=0;const A=16;for(let C=0,L=S.length;C<L;C++){const w=Array.isArray(S[C])?S[C]:[S[C]];for(let b=0,U=w.length;b<U;b++){const $=w[b],V=Array.isArray($.value)?$.value:[$.value];for(let J=0,et=V.length;J<et;J++){const Y=V[J],Z=v(Y),X=x%A,at=X%Z.boundary,ht=X+at;x+=at,ht!==0&&A-ht<Z.storage&&(x+=A-ht),$.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=x,x+=Z.storage}}}const P=x%A;return P>0&&(x+=A-P),_.__size=x,_.__cache={},this}function v(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function p(_){const S=_.target;S.removeEventListener("dispose",p);const x=o.indexOf(S.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function d(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:d}}class r0{constructor(t={}){const{canvas:e=Vc(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,d=null;const _=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mn,this.toneMapping=ci,this.toneMappingExposure=1;const x=this;let A=!1,P=0,C=0,L=null,w=-1,b=null;const U=new Pe,$=new Pe;let V=null;const J=new ae(0);let et=0,Y=e.width,Z=e.height,X=1,at=null,ht=null;const _t=new Pe(0,0,Y,Z),Ut=new Pe(0,0,Y,Z);let Qt=!1;const Q=new Nl;let ct=!1,St=!1;this.transmissionResolutionScale=1;const ut=new De,At=new De,Lt=new z,qt=new Pe,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Ce(){return L===null?X:1}let N=n;function mn(y,O){return e.getContext(y,O)}try{const y={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ko}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),N===null){const O="webgl2";if(N=mn(O,y),N===null)throw mn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Kt,jt,Rt,xe,Tt,R,M,H,it,rt,tt,wt,mt,Mt,ee,lt,yt,Dt,Ft,bt,Zt,Vt,ve,F;function dt(){Kt=new pd(N),Kt.init(),Vt=new jp(N,Kt),jt=new ld(N,Kt,t,Vt),Rt=new $p(N,Kt),jt.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),xe=new vd(N),Tt=new Np,R=new Kp(N,Kt,Rt,Tt,jt,Vt,xe),M=new hd(x),H=new dd(x),it=new bh(N),ve=new od(N,it),rt=new md(N,it,xe,ve),tt=new _d(N,rt,it,xe),Ft=new xd(N,jt,R),lt=new cd(Tt),wt=new Lp(x,M,H,Kt,jt,ve,lt),mt=new i0(x,Tt),Mt=new Op,ee=new Gp(Kt),Dt=new rd(x,M,H,Rt,tt,m,c),yt=new qp(x,tt,jt),F=new s0(N,xe,jt,Rt),bt=new ad(N,Kt,xe),Zt=new gd(N,Kt,xe),xe.programs=wt.programs,x.capabilities=jt,x.extensions=Kt,x.properties=Tt,x.renderLists=Mt,x.shadowMap=yt,x.state=Rt,x.info=xe}dt();const K=new e0(x,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const y=Kt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Kt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(y){y!==void 0&&(X=y,this.setSize(Y,Z,!1))},this.getSize=function(y){return y.set(Y,Z)},this.setSize=function(y,O,G=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=y,Z=O,e.width=Math.floor(y*X),e.height=Math.floor(O*X),G===!0&&(e.style.width=y+"px",e.style.height=O+"px"),this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(Y*X,Z*X).floor()},this.setDrawingBufferSize=function(y,O,G){Y=y,Z=O,X=G,e.width=Math.floor(y*G),e.height=Math.floor(O*G),this.setViewport(0,0,y,O)},this.getCurrentViewport=function(y){return y.copy(U)},this.getViewport=function(y){return y.copy(_t)},this.setViewport=function(y,O,G,q){y.isVector4?_t.set(y.x,y.y,y.z,y.w):_t.set(y,O,G,q),Rt.viewport(U.copy(_t).multiplyScalar(X).round())},this.getScissor=function(y){return y.copy(Ut)},this.setScissor=function(y,O,G,q){y.isVector4?Ut.set(y.x,y.y,y.z,y.w):Ut.set(y,O,G,q),Rt.scissor($.copy(Ut).multiplyScalar(X).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(y){Rt.setScissorTest(Qt=y)},this.setOpaqueSort=function(y){at=y},this.setTransparentSort=function(y){ht=y},this.getClearColor=function(y){return y.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(y=!0,O=!0,G=!0){let q=0;if(y){let B=!1;if(L!==null){const ot=L.texture.format;B=ot===Wo||ot===Go||ot===Vo}if(B){const ot=L.texture.type,pt=ot===In||ot===Ai||ot===xs||ot===ts||ot===zo||ot===Ho,xt=Dt.getClearColor(),Et=Dt.getClearAlpha(),Ot=xt.r,kt=xt.g,Ct=xt.b;pt?(g[0]=Ot,g[1]=kt,g[2]=Ct,g[3]=Et,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Ot,v[1]=kt,v[2]=Ct,v[3]=Et,N.clearBufferiv(N.COLOR,0,v))}else q|=N.COLOR_BUFFER_BIT}O&&(q|=N.DEPTH_BUFFER_BIT),G&&(q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt.dispose(),Mt.dispose(),ee.dispose(),Tt.dispose(),M.dispose(),H.dispose(),tt.dispose(),ve.dispose(),F.dispose(),wt.dispose(),K.dispose(),K.removeEventListener("sessionstart",jo),K.removeEventListener("sessionend",Zo),fi.stop()};function st(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const y=xe.autoReset,O=yt.enabled,G=yt.autoUpdate,q=yt.needsUpdate,B=yt.type;dt(),xe.autoReset=y,yt.enabled=O,yt.autoUpdate=G,yt.needsUpdate=q,yt.type=B}function gt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function zt(y){const O=y.target;O.removeEventListener("dispose",zt),be(O)}function be(y){Ve(y),Tt.remove(y)}function Ve(y){const O=Tt.get(y).programs;O!==void 0&&(O.forEach(function(G){wt.releaseProgram(G)}),y.isShaderMaterial&&wt.releaseShaderCache(y))}this.renderBufferDirect=function(y,O,G,q,B,ot){O===null&&(O=ye);const pt=B.isMesh&&B.matrixWorld.determinant()<0,xt=Yl(y,O,G,q,B);Rt.setMaterial(q,pt);let Et=G.index,Ot=1;if(q.wireframe===!0){if(Et=rt.getWireframeAttribute(G),Et===void 0)return;Ot=2}const kt=G.drawRange,Ct=G.attributes.position;let ne=kt.start*Ot,ce=(kt.start+kt.count)*Ot;ot!==null&&(ne=Math.max(ne,ot.start*Ot),ce=Math.min(ce,(ot.start+ot.count)*Ot)),Et!==null?(ne=Math.max(ne,0),ce=Math.min(ce,Et.count)):Ct!=null&&(ne=Math.max(ne,0),ce=Math.min(ce,Ct.count));const Ue=ce-ne;if(Ue<0||Ue===1/0)return;ve.setup(B,q,xt,G,Et);let Ee,re=bt;if(Et!==null&&(Ee=it.get(Et),re=Zt,re.setIndex(Ee)),B.isMesh)q.wireframe===!0?(Rt.setLineWidth(q.wireframeLinewidth*Ce()),re.setMode(N.LINES)):re.setMode(N.TRIANGLES);else if(B.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),Rt.setLineWidth(Pt*Ce()),B.isLineSegments?re.setMode(N.LINES):B.isLineLoop?re.setMode(N.LINE_LOOP):re.setMode(N.LINE_STRIP)}else B.isPoints?re.setMode(N.POINTS):B.isSprite&&re.setMode(N.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)re.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))re.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Pt=B._multiDrawStarts,He=B._multiDrawCounts,he=B._multiDrawCount,bn=Et?it.get(Et).bytesPerElement:1,Ci=Tt.get(q).currentProgram.getUniforms();for(let hn=0;hn<he;hn++)Ci.setValue(N,"_gl_DrawID",hn),re.render(Pt[hn]/bn,He[hn])}else if(B.isInstancedMesh)re.renderInstances(ne,Ue,B.count);else if(G.isInstancedBufferGeometry){const Pt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,He=Math.min(G.instanceCount,Pt);re.renderInstances(ne,Ue,He)}else re.render(ne,Ue)};function fe(y,O,G){y.transparent===!0&&y.side===An&&y.forceSinglePass===!1?(y.side=ln,y.needsUpdate=!0,Ts(y,O,G),y.side=ui,y.needsUpdate=!0,Ts(y,O,G),y.side=An):Ts(y,O,G)}this.compile=function(y,O,G=null){G===null&&(G=y),d=ee.get(G),d.init(O),S.push(d),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),y!==G&&y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(d.pushLight(B),B.castShadow&&d.pushShadow(B))}),d.setupLights();const q=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ot=B.material;if(ot)if(Array.isArray(ot))for(let pt=0;pt<ot.length;pt++){const xt=ot[pt];fe(xt,G,B),q.add(xt)}else fe(ot,G,B),q.add(ot)}),S.pop(),d=null,q},this.compileAsync=function(y,O,G=null){const q=this.compile(y,O,G);return new Promise(B=>{function ot(){if(q.forEach(function(pt){Tt.get(pt).currentProgram.isReady()&&q.delete(pt)}),q.size===0){B(y);return}setTimeout(ot,10)}Kt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let yn=null;function Nn(y){yn&&yn(y)}function jo(){fi.stop()}function Zo(){fi.start()}const fi=new Ol;fi.setAnimationLoop(Nn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(y){yn=y,K.setAnimationLoop(y),y===null?fi.stop():fi.start()},K.addEventListener("sessionstart",jo),K.addEventListener("sessionend",Zo),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),y.isScene===!0&&y.onBeforeRender(x,y,O,L),d=ee.get(y,S.length),d.init(O),S.push(d),At.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Q.setFromProjectionMatrix(At),St=this.localClippingEnabled,ct=lt.init(this.clippingPlanes,St),p=Mt.get(y,_.length),p.init(),_.push(p),K.enabled===!0&&K.isPresenting===!0){const ot=x.xr.getDepthSensingMesh();ot!==null&&fr(ot,O,-1/0,x.sortObjects)}fr(y,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(at,ht),te=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,te&&Dt.addToRenderList(p,y),this.info.render.frame++,ct===!0&&lt.beginShadows();const G=d.state.shadowsArray;yt.render(G,y,O),ct===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,B=p.transmissive;if(d.setupLights(),O.isArrayCamera){const ot=O.cameras;if(B.length>0)for(let pt=0,xt=ot.length;pt<xt;pt++){const Et=ot[pt];Qo(q,B,y,Et)}te&&Dt.render(y);for(let pt=0,xt=ot.length;pt<xt;pt++){const Et=ot[pt];Jo(p,y,Et,Et.viewport)}}else B.length>0&&Qo(q,B,y,O),te&&Dt.render(y),Jo(p,y,O);L!==null&&C===0&&(R.updateMultisampleRenderTarget(L),R.updateRenderTargetMipmap(L)),y.isScene===!0&&y.onAfterRender(x,y,O),ve.resetDefaultState(),w=-1,b=null,S.pop(),S.length>0?(d=S[S.length-1],ct===!0&&lt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function fr(y,O,G,q){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(O);else if(y.isLight)d.pushLight(y),y.castShadow&&d.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Q.intersectsSprite(y)){q&&qt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(At);const pt=tt.update(y),xt=y.material;xt.visible&&p.push(y,pt,xt,G,qt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Q.intersectsObject(y))){const pt=tt.update(y),xt=y.material;if(q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),qt.copy(y.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),qt.copy(pt.boundingSphere.center)),qt.applyMatrix4(y.matrixWorld).applyMatrix4(At)),Array.isArray(xt)){const Et=pt.groups;for(let Ot=0,kt=Et.length;Ot<kt;Ot++){const Ct=Et[Ot],ne=xt[Ct.materialIndex];ne&&ne.visible&&p.push(y,pt,ne,G,qt.z,Ct)}}else xt.visible&&p.push(y,pt,xt,G,qt.z,null)}}const ot=y.children;for(let pt=0,xt=ot.length;pt<xt;pt++)fr(ot[pt],O,G,q)}function Jo(y,O,G,q){const B=y.opaque,ot=y.transmissive,pt=y.transparent;d.setupLightsView(G),ct===!0&&lt.setGlobalState(x.clippingPlanes,G),q&&Rt.viewport(U.copy(q)),B.length>0&&ws(B,O,G),ot.length>0&&ws(ot,O,G),pt.length>0&&ws(pt,O,G),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Qo(y,O,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new cn(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Cn:In,minFilter:Ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const ot=d.state.transmissionRenderTarget[q.id],pt=q.viewport||U;ot.setSize(pt.z*x.transmissionResolutionScale,pt.w*x.transmissionResolutionScale);const xt=x.getRenderTarget();x.setRenderTarget(ot),x.getClearColor(J),et=x.getClearAlpha(),et<1&&x.setClearColor(16777215,.5),x.clear(),te&&Dt.render(G);const Et=x.toneMapping;x.toneMapping=ci;const Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),ct===!0&&lt.setGlobalState(x.clippingPlanes,q),ws(y,G,q),R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ct=0,ne=O.length;Ct<ne;Ct++){const ce=O[Ct],Ue=ce.object,Ee=ce.geometry,re=ce.material,Pt=ce.group;if(re.side===An&&Ue.layers.test(q.layers)){const He=re.side;re.side=ln,re.needsUpdate=!0,ta(Ue,G,q,Ee,re,Pt),re.side=He,re.needsUpdate=!0,kt=!0}}kt===!0&&(R.updateMultisampleRenderTarget(ot),R.updateRenderTargetMipmap(ot))}x.setRenderTarget(xt),x.setClearColor(J,et),Ot!==void 0&&(q.viewport=Ot),x.toneMapping=Et}function ws(y,O,G){const q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ot=y.length;B<ot;B++){const pt=y[B],xt=pt.object,Et=pt.geometry,Ot=q===null?pt.material:q,kt=pt.group;xt.layers.test(G.layers)&&ta(xt,O,G,Et,Ot,kt)}}function ta(y,O,G,q,B,ot){y.onBeforeRender(x,O,G,q,B,ot),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(x,O,G,q,y,ot),B.transparent===!0&&B.side===An&&B.forceSinglePass===!1?(B.side=ln,B.needsUpdate=!0,x.renderBufferDirect(G,O,q,B,y,ot),B.side=ui,B.needsUpdate=!0,x.renderBufferDirect(G,O,q,B,y,ot),B.side=An):x.renderBufferDirect(G,O,q,B,y,ot),y.onAfterRender(x,O,G,q,B,ot)}function Ts(y,O,G){O.isScene!==!0&&(O=ye);const q=Tt.get(y),B=d.state.lights,ot=d.state.shadowsArray,pt=B.state.version,xt=wt.getParameters(y,B.state,ot,O,G),Et=wt.getProgramCacheKey(xt);let Ot=q.programs;q.environment=y.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(y.isMeshStandardMaterial?H:M).get(y.envMap||q.environment),q.envMapRotation=q.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,Ot===void 0&&(y.addEventListener("dispose",zt),Ot=new Map,q.programs=Ot);let kt=Ot.get(Et);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===pt)return na(y,xt),kt}else xt.uniforms=wt.getUniforms(y),y.onBeforeCompile(xt,x),kt=wt.acquireProgram(xt,Et),Ot.set(Et,kt),q.uniforms=xt.uniforms;const Ct=q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ct.clippingPlanes=lt.uniform),na(y,xt),q.needsLights=Kl(y),q.lightsStateVersion=pt,q.needsLights&&(Ct.ambientLightColor.value=B.state.ambient,Ct.lightProbe.value=B.state.probe,Ct.directionalLights.value=B.state.directional,Ct.directionalLightShadows.value=B.state.directionalShadow,Ct.spotLights.value=B.state.spot,Ct.spotLightShadows.value=B.state.spotShadow,Ct.rectAreaLights.value=B.state.rectArea,Ct.ltc_1.value=B.state.rectAreaLTC1,Ct.ltc_2.value=B.state.rectAreaLTC2,Ct.pointLights.value=B.state.point,Ct.pointLightShadows.value=B.state.pointShadow,Ct.hemisphereLights.value=B.state.hemi,Ct.directionalShadowMap.value=B.state.directionalShadowMap,Ct.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ct.spotShadowMap.value=B.state.spotShadowMap,Ct.spotLightMatrix.value=B.state.spotLightMatrix,Ct.spotLightMap.value=B.state.spotLightMap,Ct.pointShadowMap.value=B.state.pointShadowMap,Ct.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function ea(y){if(y.uniformsList===null){const O=y.currentProgram.getUniforms();y.uniformsList=er.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function na(y,O){const G=Tt.get(y);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Yl(y,O,G,q,B){O.isScene!==!0&&(O=ye),R.resetTextureUnits();const ot=O.fog,pt=q.isMeshStandardMaterial?O.environment:null,xt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ri,Et=(q.isMeshStandardMaterial?H:M).get(q.envMap||pt),Ot=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color;let Ue=ci;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ue=x.toneMapping);const Ee=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=Ee!==void 0?Ee.length:0,Pt=Tt.get(q),He=d.state.lights;if(ct===!0&&(St===!0||y!==b)){const Ke=y===b&&q.id===w;lt.setState(q,y,Ke)}let he=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==He.state.version||Pt.outputColorSpace!==xt||B.isBatchedMesh&&Pt.batching===!1||!B.isBatchedMesh&&Pt.batching===!0||B.isBatchedMesh&&Pt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Pt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Pt.instancing===!1||!B.isInstancedMesh&&Pt.instancing===!0||B.isSkinnedMesh&&Pt.skinning===!1||!B.isSkinnedMesh&&Pt.skinning===!0||B.isInstancedMesh&&Pt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Pt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Pt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Pt.instancingMorph===!1&&B.morphTexture!==null||Pt.envMap!==Et||q.fog===!0&&Pt.fog!==ot||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==lt.numPlanes||Pt.numIntersection!==lt.numIntersection)||Pt.vertexAlphas!==Ot||Pt.vertexTangents!==kt||Pt.morphTargets!==Ct||Pt.morphNormals!==ne||Pt.morphColors!==ce||Pt.toneMapping!==Ue||Pt.morphTargetsCount!==re)&&(he=!0):(he=!0,Pt.__version=q.version);let bn=Pt.currentProgram;he===!0&&(bn=Ts(q,O,B));let Ci=!1,hn=!1,os=!1;const _e=bn.getUniforms(),gn=Pt.uniforms;if(Rt.useProgram(bn.program)&&(Ci=!0,hn=!0,os=!0),q.id!==w&&(w=q.id,hn=!0),Ci||b!==y){Rt.buffers.depth.getReversed()?(ut.copy(y.projectionMatrix),Wc(ut),Xc(ut),_e.setValue(N,"projectionMatrix",ut)):_e.setValue(N,"projectionMatrix",y.projectionMatrix),_e.setValue(N,"viewMatrix",y.matrixWorldInverse);const Qe=_e.map.cameraPosition;Qe!==void 0&&Qe.setValue(N,Lt.setFromMatrixPosition(y.matrixWorld)),jt.logarithmicDepthBuffer&&_e.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_e.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),b!==y&&(b=y,hn=!0,os=!0)}if(B.isSkinnedMesh){_e.setOptional(N,B,"bindMatrix"),_e.setOptional(N,B,"bindMatrixInverse");const Ke=B.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),_e.setValue(N,"boneTexture",Ke.boneTexture,R))}B.isBatchedMesh&&(_e.setOptional(N,B,"batchingTexture"),_e.setValue(N,"batchingTexture",B._matricesTexture,R),_e.setOptional(N,B,"batchingIdTexture"),_e.setValue(N,"batchingIdTexture",B._indirectTexture,R),_e.setOptional(N,B,"batchingColorTexture"),B._colorsTexture!==null&&_e.setValue(N,"batchingColorTexture",B._colorsTexture,R));const vn=G.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&Ft.update(B,G,bn),(hn||Pt.receiveShadow!==B.receiveShadow)&&(Pt.receiveShadow=B.receiveShadow,_e.setValue(N,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(gn.envMap.value=Et,gn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(gn.envMapIntensity.value=O.environmentIntensity),hn&&(_e.setValue(N,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&$l(gn,os),ot&&q.fog===!0&&mt.refreshFogUniforms(gn,ot),mt.refreshMaterialUniforms(gn,q,X,Z,d.state.transmissionRenderTarget[y.id]),er.upload(N,ea(Pt),gn,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(er.upload(N,ea(Pt),gn,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_e.setValue(N,"center",B.center),_e.setValue(N,"modelViewMatrix",B.modelViewMatrix),_e.setValue(N,"normalMatrix",B.normalMatrix),_e.setValue(N,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ke=q.uniformsGroups;for(let Qe=0,dr=Ke.length;Qe<dr;Qe++){const di=Ke[Qe];F.update(di,bn),F.bind(di,bn)}}return bn}function $l(y,O){y.ambientLightColor.needsUpdate=O,y.lightProbe.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function Kl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,O,G){Tt.get(y.texture).__webglTexture=O,Tt.get(y.depthTexture).__webglTexture=G;const q=Tt.get(y);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,O){const G=Tt.get(y);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0};const jl=N.createFramebuffer();this.setRenderTarget=function(y,O=0,G=0){L=y,P=O,C=G;let q=!0,B=null,ot=!1,pt=!1;if(y){const Et=Tt.get(y);if(Et.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(N.FRAMEBUFFER,null),q=!1;else if(Et.__webglFramebuffer===void 0)R.setupRenderTarget(y);else if(Et.__hasExternalTextures)R.rebindTextures(y,Tt.get(y.texture).__webglTexture,Tt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ct=y.depthTexture;if(Et.__boundDepthTexture!==Ct){if(Ct!==null&&Tt.has(Ct)&&(y.width!==Ct.image.width||y.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(y)}}const Ot=y.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(pt=!0);const kt=Tt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?B=kt[O][G]:B=kt[O],ot=!0):y.samples>0&&R.useMultisampledRTT(y)===!1?B=Tt.get(y).__webglMultisampledFramebuffer:Array.isArray(kt)?B=kt[G]:B=kt,U.copy(y.viewport),$.copy(y.scissor),V=y.scissorTest}else U.copy(_t).multiplyScalar(X).floor(),$.copy(Ut).multiplyScalar(X).floor(),V=Qt;if(G!==0&&(B=jl),Rt.bindFramebuffer(N.FRAMEBUFFER,B)&&q&&Rt.drawBuffers(y,B),Rt.viewport(U),Rt.scissor($),Rt.setScissorTest(V),ot){const Et=Tt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,G)}else if(pt){const Et=Tt.get(y.texture),Ot=O;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Et.__webglTexture,G,Ot)}else if(y!==null&&G!==0){const Et=Tt.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Et.__webglTexture,G)}w=-1},this.readRenderTargetPixels=function(y,O,G,q,B,ot,pt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt){Rt.bindFramebuffer(N.FRAMEBUFFER,xt);try{const Et=y.texture,Ot=Et.format,kt=Et.type;if(!jt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!jt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=y.width-q&&G>=0&&G<=y.height-B&&N.readPixels(O,G,q,B,Vt.convert(Ot),Vt.convert(kt),ot)}finally{const Et=L!==null?Tt.get(L).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(y,O,G,q,B,ot,pt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Tt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&pt!==void 0&&(xt=xt[pt]),xt){const Et=y.texture,Ot=Et.format,kt=Et.type;if(!jt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!jt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=y.width-q&&G>=0&&G<=y.height-B){Rt.bindFramebuffer(N.FRAMEBUFFER,xt);const Ct=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ct),N.bufferData(N.PIXEL_PACK_BUFFER,ot.byteLength,N.STREAM_READ),N.readPixels(O,G,q,B,Vt.convert(Ot),Vt.convert(kt),0);const ne=L!==null?Tt.get(L).__webglFramebuffer:null;Rt.bindFramebuffer(N.FRAMEBUFFER,ne);const ce=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gc(N,ce,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ct),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ot),N.deleteBuffer(Ct),N.deleteSync(ce),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,O=null,G=0){y.isTexture!==!0&&(Xi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,y=arguments[1]);const q=Math.pow(2,-G),B=Math.floor(y.image.width*q),ot=Math.floor(y.image.height*q),pt=O!==null?O.x:0,xt=O!==null?O.y:0;R.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,pt,xt,B,ot),Rt.unbindTexture()};const Zl=N.createFramebuffer(),Jl=N.createFramebuffer();this.copyTextureToTexture=function(y,O,G=null,q=null,B=0,ot=null){y.isTexture!==!0&&(Xi("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,y=arguments[1],O=arguments[2],ot=arguments[3]||0,G=null),ot===null&&(B!==0?(Xi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=B,B=0):ot=0);let pt,xt,Et,Ot,kt,Ct,ne,ce,Ue;const Ee=y.isCompressedTexture?y.mipmaps[ot]:y.image;if(G!==null)pt=G.max.x-G.min.x,xt=G.max.y-G.min.y,Et=G.isBox3?G.max.z-G.min.z:1,Ot=G.min.x,kt=G.min.y,Ct=G.isBox3?G.min.z:0;else{const vn=Math.pow(2,-B);pt=Math.floor(Ee.width*vn),xt=Math.floor(Ee.height*vn),y.isDataArrayTexture?Et=Ee.depth:y.isData3DTexture?Et=Math.floor(Ee.depth*vn):Et=1,Ot=0,kt=0,Ct=0}q!==null?(ne=q.x,ce=q.y,Ue=q.z):(ne=0,ce=0,Ue=0);const re=Vt.convert(O.format),Pt=Vt.convert(O.type);let He;O.isData3DTexture?(R.setTexture3D(O,0),He=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),He=N.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),He=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);const he=N.getParameter(N.UNPACK_ROW_LENGTH),bn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Ci=N.getParameter(N.UNPACK_SKIP_PIXELS),hn=N.getParameter(N.UNPACK_SKIP_ROWS),os=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ee.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ee.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ot),N.pixelStorei(N.UNPACK_SKIP_ROWS,kt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ct);const _e=y.isDataArrayTexture||y.isData3DTexture,gn=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){const vn=Tt.get(y),Ke=Tt.get(O),Qe=Tt.get(vn.__renderTarget),dr=Tt.get(Ke.__renderTarget);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,Qe.__webglFramebuffer),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,dr.__webglFramebuffer);for(let di=0;di<Et;di++)_e&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(y).__webglTexture,B,Ct+di),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.get(O).__webglTexture,ot,Ue+di)),N.blitFramebuffer(Ot,kt,pt,xt,ne,ce,pt,xt,N.DEPTH_BUFFER_BIT,N.NEAREST);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||Tt.has(y)){const vn=Tt.get(y),Ke=Tt.get(O);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,Zl),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jl);for(let Qe=0;Qe<Et;Qe++)_e?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vn.__webglTexture,B,Ct+Qe):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vn.__webglTexture,B),gn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ke.__webglTexture,ot,Ue+Qe):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ke.__webglTexture,ot),B!==0?N.blitFramebuffer(Ot,kt,pt,xt,ne,ce,pt,xt,N.COLOR_BUFFER_BIT,N.NEAREST):gn?N.copyTexSubImage3D(He,ot,ne,ce,Ue+Qe,Ot,kt,pt,xt):N.copyTexSubImage2D(He,ot,ne,ce,Ot,kt,pt,xt);Rt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else gn?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(He,ot,ne,ce,Ue,pt,xt,Et,re,Pt,Ee.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(He,ot,ne,ce,Ue,pt,xt,Et,re,Ee.data):N.texSubImage3D(He,ot,ne,ce,Ue,pt,xt,Et,re,Pt,Ee):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ot,ne,ce,pt,xt,re,Pt,Ee.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ot,ne,ce,Ee.width,Ee.height,re,Ee.data):N.texSubImage2D(N.TEXTURE_2D,ot,ne,ce,pt,xt,re,Pt,Ee);N.pixelStorei(N.UNPACK_ROW_LENGTH,he),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ci),N.pixelStorei(N.UNPACK_SKIP_ROWS,hn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,os),ot===0&&O.generateMipmaps&&N.generateMipmap(He),Rt.unbindTexture()},this.copyTextureToTexture3D=function(y,O,G=null,q=null,B=0){return y.isTexture!==!0&&(Xi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,y=arguments[2],O=arguments[3],B=arguments[4]||0),Xi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,O,G,q,B)},this.initRenderTarget=function(y){Tt.get(y).__webglFramebuffer===void 0&&R.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?R.setTextureCube(y,0):y.isData3DTexture?R.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?R.setTexture2DArray(y,0):R.setTexture2D(y,0),Rt.unbindTexture()},this.resetState=function(){P=0,C=0,L=null,Rt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}const Vl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Es{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const o0=new $o(-1,1,1,-1,0,1);class a0 extends Ln{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}}const l0=new a0;class Gl{constructor(t){this._mesh=new an(l0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,o0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wl extends Es{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=or.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Gl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ja extends Es{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class c0 extends Es{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class h0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Xt);this._width=n.width,this._height=n.height,e=new cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wl(Vl),this.copyPass.material.blending=jn,this.clock=new Sh}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ja!==void 0&&(o instanceof Ja?n=!0:o instanceof c0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Xt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class u0 extends Es{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ae}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=i}}const f0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ae(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class is extends Es{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Xt(t.x,t.y):new Xt(256,256),this.clearColor=new ae(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new cn(r,o,{type:Cn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new cn(r,o,{type:Cn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new cn(r,o,{type:Cn});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),r=Math.round(r/2),o=Math.round(o/2)}const a=f0;this.highPassUniforms=or.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Xt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Vl;this.copyUniforms=or.clone(h.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$r,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ae,this.oldClearAlpha=1,this.basic=new qo,this.fsQuad=new Gl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Xt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=is.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=is.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new $e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Xt(.5,.5)},direction:{value:new Xt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new $e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}is.BlurDirectionX=new Xt(1,0);is.BlurDirectionY=new Xt(0,1);const Bt=Math.PI,nr=Bt/180,d0=180/Bt;function sn(s,t,e){return s<t?t:s>e?e:s}function Re(s){return s<0?0:s>1?1:s}function Ae(s,t,e){return s+(t-s)*Re(e)}function p0(s,t,e){return s===t?0:Re((e-s)/(t-s))}function Vn(s,t,e){const n=Re(e),i=-2*n*n*n+3*n*n;return t*i+s*(1-i)}function le(s,t,e){return Vn(0,1,p0(s,t,e))}function _s(s,t){return sn(s-Math.floor(s/t)*t,0,t)}function Qa(s,t){let e=_s(t-s,360);return e>180&&(e-=360),e}function tl(s,t,e){return Math.abs(t-s)<=e?t:s+Math.sign(t-s)*e}function el(s,t){return Math.imul(s,t)>>>0}const D=(s=0,t=0,e=0)=>({x:s,y:t,z:e}),Gt=(s=0,t=0)=>({x:s,y:t}),W=D(0,1,0),It=D(1,0,0),Jt=D(0,0,1),I=(s,t)=>({x:s.x+t.x,y:s.y+t.y,z:s.z+t.z}),nt=(s,t)=>({x:s.x-t.x,y:s.y-t.y,z:s.z-t.z}),T=(s,t)=>({x:s.x*t,y:s.y*t,z:s.z*t}),wi=(s,t)=>s.x*t.x+s.y*t.y+s.z*t.z,Ne=(s,t)=>({x:s.y*t.z-s.z*t.y,y:s.z*t.x-s.x*t.z,z:s.x*t.y-s.y*t.x}),Fe=s=>s.x*s.x+s.y*s.y+s.z*s.z,hi=s=>Math.sqrt(Fe(s)),rn=s=>{const t=hi(s);return t>1e-5?{x:s.x/t,y:s.y/t,z:s.z/t}:{x:0,y:0,z:0}},qe=(s,t,e)=>{const n=Re(e);return{x:s.x+(t.x-s.x)*n,y:s.y+(t.y-s.y)*n,z:s.z+(t.z-s.z)*n}},nl=(s,t)=>{const e=Fe(s);if(e>t*t){const n=t/Math.sqrt(e);return{x:s.x*n,y:s.y*n,z:s.z*n}}return s},m0=(s,t,e)=>{const n=nt(t,s),i=Fe(n);if(i===0||e>=0&&i<=e*e)return{...t};const r=Math.sqrt(i);return{x:s.x+n.x/r*e,y:s.y+n.y/r*e,z:s.z+n.z/r*e}},il=(s,t)=>{const e=-2*wi(t,s);return{x:e*t.x+s.x,y:e*t.y+s.y,z:e*t.z+s.z}},ge=s=>({x:Math.cos(s),y:0,z:Math.sin(s)}),k=s=>({r:(s>>16&255)/255,g:(s>>8&255)/255,b:(s&255)/255,a:1}),Dn={r:1,g:1,b:1,a:1},de=(s,t)=>({r:s.r*t,g:s.g*t,b:s.b*t,a:1}),Se=(s,t,e)=>{const n=Re(e);return{r:s.r+(t.r-s.r)*n,g:s.g+(t.g-s.g)*n,b:s.b+(t.b-s.b)*n,a:s.a+(t.a-s.a)*n}},ar={x:0,y:0,z:0,w:1};function g0(s,t){return{x:s.w*t.x+s.x*t.w+s.y*t.z-s.z*t.y,y:s.w*t.y+s.y*t.w+s.z*t.x-s.x*t.z,z:s.w*t.z+s.z*t.w+s.x*t.y-s.y*t.x,w:s.w*t.w-s.x*t.x-s.y*t.y-s.z*t.z}}function v0(s){const t=Math.sqrt(s.x*s.x+s.y*s.y+s.z*s.z+s.w*s.w);return t>1e-6?{x:s.x/t,y:s.y/t,z:s.z/t,w:s.w/t}:ar}function x0(s,t){const e=t*.5,n=Math.sin(e),i=rn(s);return{x:i.x*n,y:i.y*n,z:i.z*n,w:Math.cos(e)}}function ue(s,t,e){const n=s*nr*.5,i=t*nr*.5,r=e*nr*.5,o=Math.sin(n),a=Math.cos(n),c=Math.sin(i),l=Math.cos(i),h=Math.sin(r),u=Math.cos(r);return{x:l*o*u+c*a*h,y:c*a*u-l*o*h,z:l*a*h-c*o*u,w:l*a*u+c*o*h}}function en(s,t){const e=2*(s.y*t.z-s.z*t.y),n=2*(s.z*t.x-s.x*t.z),i=2*(s.x*t.y-s.y*t.x);return{x:t.x+s.w*e+(s.y*i-s.z*n),y:t.y+s.w*n+(s.z*e-s.x*i),z:t.z+s.w*i+(s.x*n-s.y*e)}}function Xl(s,t){const e=rn(s),n=rn(t);if(Fe(e)<1e-6||Fe(n)<1e-6)return ar;const i=wi(e,n);if(i>.999999)return ar;if(i<-.999999){let o=Ne(It,e);return Fe(o)<1e-6&&(o=Ne(Jt,e)),x0(o,Bt)}const r=Ne(e,n);return v0({x:r.x,y:r.y,z:r.z,w:1+i})}function $s(s,t=W){let e=rn(s);Fe(e)<1e-6&&(e=Jt);let n=Ne(t,e);Fe(n)<1e-6&&(n=Ne(It,e)),n=rn(n);const i=Ne(e,n),r=n.x,o=i.x,a=e.x,c=n.y,l=i.y,h=e.y,u=n.z,f=i.z,m=e.z,g=r+l+m;if(g>0){const v=Math.sqrt(g+1)*2;return{w:.25*v,x:(f-h)/v,y:(a-u)/v,z:(c-o)/v}}else if(r>l&&r>m){const v=Math.sqrt(1+r-l-m)*2;return{w:(f-h)/v,x:.25*v,y:(o+c)/v,z:(a+u)/v}}else if(l>m){const v=Math.sqrt(1+l-r-m)*2;return{w:(a-u)/v,x:(o+c)/v,y:.25*v,z:(h+f)/v}}else{const v=Math.sqrt(1+m-r-l)*2;return{w:(c-o)/v,x:(a+u)/v,y:(h+f)/v,z:.25*v}}}function Te(s,t){s.position.set(t.x,t.y,-t.z)}function ai(s,t){s.quaternion.set(-t.x,-t.y,t.z,t.w)}function nn(s,t,e){s.position.set(t.x,t.y,-t.z),s.quaternion.set(-e.x,-e.y,e.z,e.w)}function Wr(s,t=new z){return t.set(s.x,s.y,-s.z)}class Ti{s;constructor(t=722){this.s=t|0}initState(t){this.s=t|0||123456789}get state(){return this.s}set state(t){this.s=t}next01(){this.s=this.s+1831565813|0;let t=Math.imul(this.s^this.s>>>15,1|this.s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next01()}}const Gn=new Uint8Array(512);(()=>{const s=new Ti(1337),t=new Uint8Array(256);for(let e=0;e<256;e++)t[e]=e;for(let e=255;e>0;e--){const n=Math.floor(s.next01()*(e+1)),i=t[e];t[e]=t[n],t[n]=i}for(let e=0;e<512;e++)Gn[e]=t[e&255]})();function sl(s){return s*s*s*(s*(s*6-15)+10)}function Wi(s,t,e){switch(s&7){case 0:return t+e;case 1:return-t+e;case 2:return t-e;case 3:return-t-e;case 4:return t;case 5:return-t;case 6:return e;default:return-e}}function _0(s,t){const e=Math.floor(s)&255,n=Math.floor(t)&255,i=s-Math.floor(s),r=t-Math.floor(t),o=sl(i),a=sl(r),c=Gn[Gn[e]+n],l=Gn[Gn[e]+n+1],h=Gn[Gn[e+1]+n],u=Gn[Gn[e+1]+n+1],f=Wi(c,i,r)+o*(Wi(h,i-1,r)-Wi(c,i,r)),m=Wi(l,i,r-1)+o*(Wi(u,i-1,r-1)-Wi(l,i,r-1));return Re(.5+.5*(f+a*(m-f)))}function pe(s){return Math.trunc(s).toLocaleString("en-US")}const Oo=[16775133,16736385,14693438,16623924,9601259];class se{pos=[];norm=[];col=[];uv=[];idx=[];vCount=0;clear(){this.pos.length=0,this.norm.length=0,this.col.length=0,this.uv.length=0,this.idx.length=0,this.vCount=0}get vertexCount(){return this.vCount}add(t,e,n,i,r){this.pos.push(t.x,t.y,-t.z),this.norm.push(e.x,e.y,-e.z),this.col.push(n.r,n.g,n.b,n.a),this.uv.push(i,r),this.vCount++}grid(t,e,n,i){const r=this.vCount;for(let o=0;o<=t;o++)for(let a=0;a<=t;a++){const c=e(a,o),l=nt(e(a,o+1),e(a,o-1)),h=nt(e(a+1,o),e(a-1,o)),u=rn(Ne(l,h));if(this.add(c,u,n(c,u),0,i),a===t||o===t)continue;const f=r+o*(t+1)+a,m=f+t+1;this.idx.push(f,m+1,m),this.idx.push(f,f+1,m+1)}}tri(t,e,n,i,r,o=0,a=0,c=0){const l=this.vCount;let h=rn(Ne(nt(e,t),nt(n,t)));h.y<0&&(h={x:-h.x,y:-h.y,z:-h.z}),Fe(h)<.1&&(h=W),this.add(t,h,i,o,c),this.add(e,h,i,o,c),this.add(n,h,r,a,c),this.idx.push(l,l+2,l+1)}quad(t,e,n,i,r,o,a=0,c=0,l=0){const h=this.vCount;let u=rn(Ne(nt(e,t),nt(i,t)));u.y<0&&(u={x:-u.x,y:-u.y,z:-u.z}),Fe(u)<.1&&(u=W),this.add(t,u,r,a,l),this.add(e,u,r,a,l),this.add(n,u,o,c,l),this.add(i,u,o,c,l),this.idx.push(h,h+2,h+1,h,h+3,h+2)}tube(t,e,n,i,r,o,a=6,c=0,l=0,h=0){for(let u=0;u<a;u++){const f=ge(u*2*Bt/a),m=ge((u+1)*2*Bt/a);this.quad(I(t,T(f,n)),I(t,T(m,n)),I(e,T(m,i)),I(e,T(f,i)),r,o,c,l,h)}}cap(t,e,n,i,r,o=9,a=0,c=0){for(let l=0;l<o;l++)this.tri(I(t,T(ge(l*2*Bt/o),e)),I(t,T(ge((l+1)*2*Bt/o),e)),I(t,T(W,n)),i,r,a,a,c)}oval(t,e,n,i,r,o=14,a=ar){const c=this.vCount,l=Math.max(5,Math.trunc(o/2));for(let h=0;h<=l;h++){const u=Bt*(h/l-.5),f=Math.cos(u),m=Math.sin(u);for(let g=0;g<o;g++){const v=ge(2*Bt*g/o),p=v.x*f,d=m,_=v.z*f,S=rn({x:p/e,y:d/n,z:_/i}),x=I(t,en(a,{x:e*p,y:n*d,z:i*_}));if(this.add(x,en(a,S),de(r,.95+.05*d),0,0),h===0)continue;const A=c+h*o+g,P=c+h*o+(g+1)%o;this.idx.push(A-o,P,A),this.idx.push(A-o,P-o,P)}}}rod(t,e,n,i,r=10){const o=nt(e,t),a=hi(o);a<1e-5||this.oval(T(I(t,e),.5),n,.5*a+n*.46,n,i,r,Xl(W,T(o,1/a)))}dress(t,e,n,i,r,o){const c=(u,f)=>{const m=u*Bt*2/48,g=f?i:n*(1+.044*Math.sin(m*12));return{x:g*Math.cos(m),y:f?e:t+.012*Math.sin(m*12),z:g*Math.sin(m)*r}},l=k(15117395),h=k(16768400);for(let u=0;u<48;u++){const f=c(u,!1),m=c(u+1,!1),g=c(u+1,!0),v=c(u,!0);this.quad(f,m,g,v,de(o,.74+.1*Math.cos(u*Bt/2)),o),this.quad(f,m,qe(m,g,.037),qe(f,v,.037),l,h)}}crate(t,e,n,i,r){const o=e*.5,a=n*.5,c=i*.5,l=de(r,.62),h=(u,f,m)=>({x:t.x+u*o,y:t.y+f*a,z:t.z+m*c});this.quad(h(-1,-1,-1),h(1,-1,-1),h(1,1,-1),h(-1,1,-1),l,r),this.quad(h(1,-1,1),h(-1,-1,1),h(-1,1,1),h(1,1,1),l,r),this.quad(h(-1,-1,1),h(-1,-1,-1),h(-1,1,-1),h(-1,1,1),l,r),this.quad(h(1,-1,-1),h(1,-1,1),h(1,1,1),h(1,1,-1),l,r),this.quad(h(-1,1,-1),h(1,1,-1),h(1,1,1),h(-1,1,1),r,r),this.quad(h(-1,-1,-1),h(1,-1,-1),h(1,-1,1),h(-1,-1,1),l,l)}bloom(t,e,n,i,r,o=!0,a=!1){const c=k(6852680),l=k(2443059),h=k(11711824);let u=k(Oo[n]);const f=o?1:0,m=I(qe(t,e,.5),T(ge(r+1.2),.038));this.tube(t,m,.011,.008,l,c,4,0,.5*f),this.tube(m,e,.008,.005,c,h,4,.5*f,f);const g=k(10269782),v=k(12046429),p=k(8756291),d=k(6787639),_=k(11061341);for(let Y=0;Y<4;Y++){const Z=.23+.144*Y,X=Z<.5?qe(t,m,2*Z):qe(m,e,2*Z-1),at=ge(r+2.42*Y),ht=T(Ne(at,W),.036),_t=I(I(X,T(at,.113)),T(W,.074)),Ut=I(_t,T(W,.023)),Qt=I(I(_t,T(at,.099)),T(W,.038*Math.sin(r+Y)));this.tri(X,nt(_t,ht),Ut,l,g,f*Z,f*Z),this.tri(I(_t,ht),X,Ut,c,v,f*Z,f*Z),this.tri(nt(_t,ht),Ut,Qt,c,p,f*Z,f*Z),this.tri(Ut,I(_t,ht),Qt,d,_,f*Z,f*Z)}const S=n===2?6:n===1?8:n===3?15:n===4?10:14,x=n===2?.52:n===4?.39:n===3?.27:.12,A=rn(I(W,T(ge(r),.53))),P=rn(Ne(A,ge(r+1.3))),C=Ne(P,A),L=k(n===2?3739431:n===4?3483269:n===1?11610455:15698985);let w=Se(u,Dn,n===2?.12:.36);const b=k(16006002),U=k(16775920);for(let Y=0;Y<S;Y++){a&&(u=Y===0?b:U,w=Se(u,Dn,.12));const Z=2*Bt*Y/S+.028*Math.cos(Y*33+r),X=T(I(T(P,Math.cos(Z)),T(C,Math.sin(Z))),i),at=T(Ne(A,X),(n===2?3.55:n===0?2.3:2.79)/S),ht=I(e,T(X,.067)),_t=I(I(e,T(X,.59)),T(A,i*x*.32)),Ut=I(I(e,T(X,.89+.081*Math.sin(Y*32+r))),T(A,i*(x+.142*Math.cos(Y*7+r)))),Qt=nt(_t,at),Q=I(_t,at),ct=nt(_t,T(A,i*.064)),St=I(Ut,T(X,n===4?-.084:.027)),ut=T(at,n===0?.67:.88);this.quad(nt(ht,T(at,.25)),ht,ct,Qt,L,u,f,f),this.quad(ht,I(ht,T(at,.25)),Q,ct,L,de(u,.9),f,f),this.quad(Qt,ct,St,nt(Ut,ut),u,w,f,f),this.quad(ct,Q,I(Ut,ut),St,de(u,.93),w,f,f);for(let At=-1;At<=1;At+=2){const Lt=I(I(Ut,T(ut,At*(n===0?.23:.61))),T(X,n===4?.23:.092));this.tri(I(Ut,T(ut,At)),St,Lt,w,u,f,f)}}const $=k(n===2?3416627:n===4?4471175:13134354),V=k(n===2?9986412:n===4?14863103:16768848),J=I(e,T(A,i*.058)),et=Y=>I(J,T(I(T(P,Math.cos(Y)),T(C,Math.sin(Y))),i*.265));for(let Y=0;Y<14;Y++){const Z=Y*Bt/7,X=et(Z),at=et(Z+Bt/7);this.tri(X,at,I(J,T(A,i*.17)),$,V,f,f);const ht=T(I(X,at),.5);this.tri(X,at,I(ht,T(A,i*(.095+.05*Math.sin(Y*35)))),$,V,f,f)}}upload(t){const e=t??new Ln;return e.setAttribute("position",new Ye(this.pos,3)),e.setAttribute("normal",new Ye(this.norm,3)),e.setAttribute("color",new Ye(this.col,4)),e.setAttribute("uv",new Ye(this.uv,2)),e.setIndex(this.idx),e.computeBoundingSphere(),e.computeBoundingBox(),e.boundingBox&&e.boundingBox.expandByScalar(.45),e.boundingSphere&&(e.boundingSphere.radius+=.45),e}bake(t,e,n,i=!0,r,o=0){const a=this.upload(),c=new an(a,e);return c.name=t,c.castShadow=i,c.receiveShadow=!0,c.layers.set(o),i&&c.layers.enable(3),i&&r&&(c.customDepthMaterial=r),n&&n.add(c),c}}const ql=`
attribute vec4 color;
varying vec3 vWorldU;
varying vec4 vColor;
varying vec3 vNormalU;
varying vec2 vUv;

uniform float uTime;

vec3 bendUnity(vec3 w, vec2 uv) {
  float t = uTime;
  float wind = sin(dot(w.xz, vec2(0.74, 0.37)) - t * 1.82) + 0.34 * sin(dot(w.xz, vec2(2.1, 1.1)) - t * 3.1);
  float gust = 0.6 + 0.4 * sin(0.33 * w.x + 0.45 * w.z - t * 0.97);
  w.xz += vec2(0.079, 0.032) * wind * gust * uv.x;
  if (uv.y < -3.5) {
    w.y += 0.14 * sin(w.z * 4.0 + w.x * 5.0 + t * 6.0) + 0.12;
  } else if (uv.y < -2.5) {
    w.z += wind * 0.095;
  }
  return w;
}
`,M0=`
${ql}
varying vec4 vShadowCoord;
uniform mat4 uShadowMatrix;

void main() {
  vec4 wThree = modelMatrix * vec4(position, 1.0);
  // Convert to Unity left-handed coords so wind/noise/river formulas match verbatim
  vec3 wU = vec3(wThree.x, wThree.y, -wThree.z);
  wU = bendUnity(wU, uv);
  vec3 bentThree = vec3(wU.x, wU.y, -wU.z);
  vWorldU = wU;
  vec3 nThree = normalize(mat3(modelMatrix) * normal);
  vNormalU = vec3(nThree.x, nThree.y, -nThree.z);
  vColor = color;
  vUv = uv;
  vShadowCoord = uShadowMatrix * vec4(bentThree, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(bentThree, 1.0);
}
`,S0=`
precision highp float;

uniform float uSky;
uniform float uTime;
uniform float uEvening;
uniform float uAltitude;
uniform float uRiverVisible;
uniform vec3 uFlowerSun;
uniform sampler2D uRiverMirror;
uniform vec2 uResolution;
uniform sampler2D uShadowMap;
uniform float uShadowAvailable;
uniform float uShadowBias;
uniform vec3 uCameraPosU;

varying vec3 vWorldU;
varying vec4 vColor;
varying vec3 vNormalU;
varying vec2 vUv;
varying vec4 vShadowCoord;

float hash21(vec2 p) {
  vec3 a = fract(p.xyx * 0.1031);
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}

float fieldNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float packDepthDummy(float v) { return v; }
float unpackDepth(vec4 rgba) {
  const vec4 bitShift = vec4(1.0 / (256.0 * 256.0 * 256.0), 1.0 / (256.0 * 256.0), 1.0 / 256.0, 1.0);
  return dot(rgba, bitShift);
}

float sampleShadow(vec4 sc, float dist) {
  if (uShadowAvailable < 0.5 || dist >= 52.0) return 1.0;
  vec3 proj = sc.xyz / sc.w;
  proj = proj * 0.5 + 0.5;
  if (proj.x < 0.0 || proj.x > 1.0 || proj.y < 0.0 || proj.y > 1.0 || proj.z < 0.0 || proj.z > 1.0) {
    return 1.0;
  }
  float current = proj.z - uShadowBias;
  float texel = 1.0 / 2048.0;
  float lit = 0.0;
  for (int x = -1; x <= 1; x++) {
    for (int y = -1; y <= 1; y++) {
      float d = unpackDepth(texture2D(uShadowMap, proj.xy + vec2(float(x), float(y)) * texel));
      lit += (current <= d) ? 1.0 : 0.04;
    }
  }
  lit /= 9.0;
  float fade = smoothstep(38.0, 52.0, dist);
  return mix(lit, 1.0, fade);
}

vec3 skyLight(vec3 ray, vec3 horizon, float sunDot) {
  float y = max(0.0, ray.y);
  float h = pow(clamp(y * 1.42, 0.0, 1.0), 0.63);
  vec3 zenith = mix(vec3(0.041, 0.245, 0.52), vec3(0.12, 0.106, 0.32), uEvening);
  vec3 sky = mix(horizon, zenith, h);
  vec2 q = ray.xz / (y + 0.075) * 1.26;
  q.x -= uTime * 0.010;
  float coarse = fieldNoise(q);
  float cloud = coarse * 0.53
    + fieldNoise(q * 2.11) * 0.26
    + fieldNoise(q * 4.62) * 0.125
    + fieldNoise(q * 9.2 + uTime * 0.01) * 0.058
    + fieldNoise(q * 19.0) * 0.027;
  float density = smoothstep(0.46, 0.61, cloud) * smoothstep(0.019, 0.185, y);
  float ridge = clamp(0.48 + 4.8 * (coarse - fieldNoise(q + uFlowerSun.xz * 0.18)), 0.0, 1.0);
  vec3 silver = mix(vec3(1.24, 1.15, 0.98), vec3(1.38, 0.62, 0.32), uEvening);
  vec3 cloudCol = mix(vec3(0.39, 0.51, 0.68) * (1.0 - 0.53 * uEvening), silver, ridge * 0.7 + 0.19);
  cloudCol += silver * pow(max(sunDot, 0.0), 10.0) * (0.5 + 0.7 * (1.0 - density));
  vec3 scatter = vec3(1.0, 0.71, 0.35) * (
    pow(max(sunDot, 0.0), 50.0) * 0.47
    + pow(max(sunDot, 0.0), 640.0) * 1.16
    + smoothstep(0.99953, 0.99979, sunDot) * 8.0
  );
  return mix(sky, cloudCol, density) + scatter * (1.0 - density * 0.91);
}

vec3 riverColor(vec3 ray, vec3 albedo, vec3 horizon, float visible) {
  float t = uTime;
  vec2 uv = vWorldU.xz;
  float a = fieldNoise(uv * vec2(1.45, 4.4) + t * vec2(1.0, 0.39));
  float c = fieldNoise(uv * vec2(3.35, 8.1) - t * vec2(0.34, 0.68));
  float fizz = fieldNoise(uv * vec2(6.0, 16.0) + t * 1.1);
  vec2 slope = vec2(a - 0.5, c - 0.5) * vec2(0.37, 0.25) + (fizz - 0.5) * 0.068;
  vec3 n = normalize(vec3(slope.x, 1.0, slope.y));
  float fresnel = pow(1.0 - clamp(dot(-ray, n), 0.0, 1.0), 3.0);
  vec3 r = reflect(ray, n);
  float glint = pow(clamp(dot(r, uFlowerSun), 0.0, 1.0), 215.0);
  vec3 mirror = horizon;
  if (uRiverVisible > 0.5) {
    vec2 screen = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    screen.y = 1.0 - screen.y;
    screen += slope * vec2(0.023, 0.065);
    mirror = texture2D(uRiverMirror, clamp(screen, vec2(0.003), vec2(0.997))).rgb;
  }
  float shallows = vColor.a;
  float foam = smoothstep(0.69, 0.99, shallows + 0.32 * (fizz - 0.5));
  vec3 water = albedo * (0.8 + 0.41 * a) * (0.52 + 0.48 * visible);
  water += vec3(0.025, 0.13, 0.12) * pow(clamp(1.0 - abs(a - c) * 5.0, 0.0, 1.0), 3.0);
  water = mix(water, mirror, 0.16 + 0.68 * fresnel);
  water += vec3(1.0, 0.85, 0.6) * glint * 3.2 * visible;
  return mix(water, vec3(0.77, 0.93, 0.91), foam * 0.82);
}

void main() {
  vec3 ray = vWorldU - uCameraPosU;
  float d = max(length(ray), 0.0001);
  ray /= d;
  float b = clamp(dot(ray, uFlowerSun), 0.0, 1.0);
  vec3 haze = mix(vec3(1.0, 0.79, 0.49), vec3(1.0, 0.38, 0.19), uEvening);
  vec3 light = haze * pow(max(b, 0.0), 9.0) * 0.56;
  vec3 horizon = mix(vec3(0.60, 0.779, 0.91), haze, clamp(0.16 + pow(max(b, 0.0), 6.0), 0.0, 1.0)) + light;

  if (uSky > 0.5) {
    gl_FragColor = vec4(skyLight(ray, horizon, b), 1.0);
    return;
  }
  if (uCameraPosU.y < -1.19 && vWorldU.y + 1.19 < 0.0) {
    discard;
  }

  vec3 albedo = vColor.rgb * vColor.rgb;
  vec3 n = normalize(vNormalU);
  float sunlit = clamp(dot(n, uFlowerSun), 0.0, 1.0);
  float leaf = clamp(vUv.x, 0.0, 1.0);
  float visibility = sampleShadow(vShadowCoord, d);
  float drift = fieldNoise(vWorldU.xz * 0.027 - uTime * vec2(0.033, 0.012));
  float sun = visibility * (0.72 + 0.28 * smoothstep(0.28, 0.66, drift));
  vec3 indirect = mix(vec3(0.135, 0.145, 0.148), vec3(0.38, 0.47, 0.56), clamp(n.y * 0.75 + 0.46, 0.0, 1.0));
  vec3 beam = mix(vec3(1.33, 1.16, 0.87), vec3(1.65, 0.8, 0.49), uEvening);
  vec3 col = albedo * (indirect + beam * sun * (sunlit + 0.09));
  // Thin blades and petals transmit warm backlight.
  col += albedo * leaf * (0.25 + sun * (0.46 * (1.0 - sunlit) + 0.43 * pow(max(b, 0.0), 4.0))) * vec3(1.12, 1.0, 0.73);

  if (vUv.y > 0.5) {
    col = albedo * vUv.y;
  } else if (vUv.y < -3.5) {
    col = mix(vec3(0.21, 0.57, 0.69), vec3(1.17, 1.32, 1.37), 0.61 + 0.39 * sin(vWorldU.x * 16.0 + uTime * 6.0));
  } else if (vUv.y < -2.5) {
    vec2 uv = vec2(vWorldU.x * 3.3 + vWorldU.z * 0.48, vWorldU.y * 0.43 + uTime * 5.8);
    float streak = fieldNoise(uv) * 0.49 + fieldNoise(uv * 2.9) * 0.30 + fieldNoise(uv * 6.1) * 0.21;
    float froth = clamp(smoothstep(0.31, 0.75, streak) + 0.29 * (1.0 - smoothstep(-1.0, 5.0, vWorldU.y)), 0.0, 1.0);
    col = mix(vec3(0.057, 0.31, 0.39), vec3(1.16, 1.32, 1.43), froth) * (0.78 + 0.22 * visibility);
  } else if (vUv.y < -1.5) {
    col = riverColor(ray, albedo, horizon, visibility);
  } else if (vUv.y < -0.5) {
    vec2 uv = vWorldU.xz;
    float flecks = fieldNoise(uv * 2.36) * 0.51 + fieldNoise(uv * 11.0) * 0.3 + fieldNoise(uv * 41.0) * 0.19;
    col *= 0.68 + 0.56 * flecks + 0.17 * fieldNoise(uv * 0.36);
  }

  col += light * (0.02 + 0.12 * leaf);
  float fog = 1.0 - exp(-max(0.0, d - 5.0) * mix(0.0029 + 0.0013 * uEvening, 0.00108, uAltitude));
  fog = mix(fog, 1.0, smoothstep(730.0, 970.0, d));
  if (vUv.y > 2.9) fog *= mix(0.32, 1.0, smoothstep(510.0, 910.0, d));
  gl_FragColor = vec4(mix(col, horizon, fog), 1.0);
}
`,y0=`
${ql}
void main() {
  vec4 wThree = modelMatrix * vec4(position, 1.0);
  vec3 wU = vec3(wThree.x, wThree.y, -wThree.z);
  wU = bendUnity(wU, uv);
  vec3 bentThree = vec3(wU.x, wU.y, -wU.z);
  gl_Position = projectionMatrix * viewMatrix * vec4(bentThree, 1.0);
}
`,b0=`
precision highp float;
void main() {
  const vec4 bitSh = vec4(256.0 * 256.0 * 256.0, 256.0 * 256.0, 256.0, 1.0);
  const vec4 bitMsk = vec4(0.0, 1.0 / 256.0, 1.0 / 256.0, 1.0 / 256.0);
  vec4 comp = fract(gl_FragCoord.z * bitSh);
  comp -= comp.xxyz * bitMsk;
  gl_FragColor = comp;
}
`,E0={uniforms:{tDiffuse:{value:null},uVignetteIntensity:{value:.225},uVignetteSmoothness:{value:.46}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uVignetteIntensity;
    uniform float uVignetteSmoothness;
    varying vec2 vUv;

    // Unity URP Neutral Tonemapping (Hejl/Hable-derived curve matching NeutralTonemap)
    vec3 neutralCurve(vec3 x, float a, float b, float c, float d, float e, float f) {
      return ((x * (a * x + c * b) + d * e) / (x * (a * x + b) + d * f)) - e / f;
    }
    vec3 neutralTonemap(vec3 x) {
      x = max(x, vec3(0.0));
      float a = 0.2;
      float b = 0.29;
      float c = 0.24;
      float d = 0.272;
      float e = 0.02;
      float f = 0.3;
      float whiteLevel = 5.3;
      float whiteClip = 1.0;
      vec3 whiteScale = vec3(1.0) / neutralCurve(vec3(whiteLevel), a, b, c, d, e, f);
      vec3 r = neutralCurve(x * whiteScale, a, b, c, d, e, f);
      r *= whiteScale;
      // Normalize slightly so HDR bright skies stay airy like URP Neutral
      vec3 clip = vec3(1.0 / max(whiteClip, 0.0001));
      return clamp(r * clip, 0.0, 1.0);
    }
    vec3 linearToSrgb(vec3 c) {
      vec3 lo = c * 12.92;
      vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
      return mix(lo, hi, step(vec3(0.0031308), c));
    }

    void main() {
      vec3 col = max(texture2D(tDiffuse, vUv).rgb, vec3(0.0));
      // Khronos-aligned gentle shoulder to match Unity's NeutralTonemap visual balance
      float startCompression = 0.8 - 0.04;
      float desaturation = 0.15;
      float peak = max(col.r, max(col.g, col.b));
      if (peak > 0.0) {
        float x = min(col.r, min(col.g, col.b));
        float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
        col -= offset;
        float p2 = max(col.r, max(col.g, col.b));
        if (p2 >= startCompression) {
          float d = 1.0 - startCompression;
          float newPeak = 1.0 - d * d / (p2 + d - startCompression);
          col *= newPeak / max(p2, 0.0001);
          float g = 1.0 - 1.0 / (desaturation * (p2 - newPeak) + 1.0);
          col = mix(col, vec3(newPeak), g);
        }
      }
      // Vignette matching Unity Volume Vignette(intensity=0.225, smoothness=0.46)
      vec2 dist = abs(vUv - 0.5) * uVignetteIntensity * 2.0;
      float v = clamp(1.0 - pow(clamp(length(dist), 0.0, 1.0), 1.0 / max(uVignetteSmoothness, 0.01)), 0.0, 1.0);
      col *= mix(0.76, 1.0, v);
      gl_FragColor = vec4(linearToSrgb(clamp(col, 0.0, 1.0)), 1.0);
    }
  `};function w0(){const s=new mh(new Uint8Array([255,255,255,255]),1,1);return s.needsUpdate=!0,{uTime:{value:0},uEvening:{value:.18},uAltitude:{value:0},uRiverVisible:{value:0},uFlowerSun:{value:new z(.55,.64,1).normalize()},uRiverMirror:{value:s},uResolution:{value:new Xt(1280,720)},uShadowMap:{value:s},uShadowMatrix:{value:new De},uShadowAvailable:{value:0},uShadowBias:{value:.0022},uCameraPosU:{value:new z(0,1.6,-9)}}}function rl(s,t=!1){return new $e({uniforms:{uSky:{value:t?1:0},uTime:s.uTime,uEvening:s.uEvening,uAltitude:s.uAltitude,uRiverVisible:s.uRiverVisible,uFlowerSun:s.uFlowerSun,uRiverMirror:s.uRiverMirror,uResolution:s.uResolution,uShadowMap:s.uShadowMap,uShadowMatrix:s.uShadowMatrix,uShadowAvailable:s.uShadowAvailable,uShadowBias:s.uShadowBias,uCameraPosU:s.uCameraPosU},vertexShader:M0,fragmentShader:S0,side:An,depthWrite:!t,depthTest:!0,transparent:!1})}function T0(s){return new $e({uniforms:{uTime:s.uTime},vertexShader:y0,fragmentShader:b0,side:An,depthWrite:!0,depthTest:!0})}class E{static Limit=158;static Range=801;static Rim=192;static Width=2*E.Rim+1;static Water=-1.18;static Stall=D(-8,0,3);static Sites=[Gt(0,-9),Gt(36,63),Gt(-93,103),Gt(-71,3),Gt(94,-43),Gt(-28,-108),Gt(0,41)];static Spacing=12;static Cells=E.Rim/E.Spacing;static crossings=[0,-112];static routes=[[Gt(0,13),Gt(0,55),Gt(9,60),Gt(24,58),E.Sites[1]],[Gt(0,55),Gt(-13,63),Gt(-37,64),Gt(-57,71),Gt(-80,78),Gt(-104,79),Gt(-112,90),Gt(-106,99),E.Sites[2]],[Gt(-13,1),Gt(-35,7),Gt(-52,-2),E.Sites[3],Gt(-88,13),Gt(-112,18),Gt(-112,64),Gt(-104,79)],[Gt(13,-4),Gt(39,-10),Gt(57,-25),Gt(81,-27),E.Sites[4],Gt(76,-65),Gt(24,-78),Gt(-9,-74)],[Gt(0,-13),Gt(3,-39),Gt(-14,-56),Gt(-9,-74),E.Sites[5]],[Gt(-52,-2),Gt(-49,-21),Gt(-14,-56)]];static height=new Float32Array(E.Width*E.Width);static trail=new Float32Array(E.Width*E.Width);static trunks=new Map;static skyline=[];static rng=new Ti(722);static patchMesh=null;static patchOrigin=D(99999,0,99999);static brush=new se;static work=new se;static wildMat=null;static wildShadow=null;static outerGrid=new Array((E.Cells+3)*(E.Cells+3));static r(t,e){return E.rng.range(t,e)}static idx(t){return sn(Math.round(t)+E.Rim,0,E.Width-1)}static gridGet(t,e,n){return t[e*E.Width+n]}static gridSet(t,e,n,i){t[e*E.Width+n]=i}static sample(t,e,n){const i=sn(e+E.Rim,0,E.Width-1.001),r=sn(n+E.Rim,0,E.Width-1.001),o=Math.trunc(i),a=Math.trunc(r),c=i-o,l=r-a,h=t[o*E.Width+a],u=t[(o+1)*E.Width+a],f=t[o*E.Width+a+1],m=t[(o+1)*E.Width+a+1];return Ae(Ae(h,u,c),Ae(f,m,c),l)}static noise(t,e){return _0(57+t,121+e)}static hill(t,e,n){return Math.max(0,1-Math.sqrt(t*t+e*e)/n)}static river(t){return 41+6*Math.sin(t*.044)-3*Math.sin(t*.088)}static creek(t){return 47+2*Math.sin(.24*(t-76))}static bank(t,e){const n=Math.abs(e-E.river(t))-5.6-1.2*Math.sin(t*.12),i=Math.max(Math.abs(t-E.creek(e))-3.7,Math.max(44-e,e-86)),r=Math.sqrt((t-47)*(t-47)*.76+(e-77)*(e-77))-12.4;return Math.min(n,Math.min(i,r))}static relief(t,e){const n=Math.max(Math.abs(t),Math.abs(e)),i=E.noise(t*.004,e*.004);return E.noise(.0018*t,.0018*e)*14+i*6+2.3*Math.sin(e*.026+t*.013)+(90+150*i)*le(785,1020,n)}static outerY(t,e){const n=E.Spacing,i=n*Math.floor(t/n),r=n*Math.floor(e/n),o=(t-i)/n,a=(e-r)/n;return(1-Math.max(o,a))*E.relief(i,r)+Math.min(o,a)*E.relief(i+n,r+n)+Math.abs(o-a)*(o>a?E.relief(i+n,r):E.relief(i,r+n))}static y(t,e){return Math.max(Math.abs(t),Math.abs(e))>=E.Rim?E.outerY(t,e):E.sample(E.height,t,e)}static ground(t,e){return D(t,E.y(t,e),e)}static path(t,e){return Math.max(Math.abs(t),Math.abs(e))>=E.Rim?10:E.sample(E.trail,t,e)}static atStall(t,e){return Math.abs(t-E.Stall.x)<3.3&&Math.abs(e-E.Stall.z)<2.2}static noPlant(t,e){return Math.max(Math.abs(t),Math.abs(e))>E.Rim?!1:E.bank(t,e)<.85||E.path(t,e)<1.26||E.y(t,e)>29||Math.abs(t+8)<4.1&&Math.abs(e-3)<3.25||Math.abs(t-47)<25&&e>78&&e<95}static obstacles(){const t=[];for(const e of E.trunks.values())for(const n of e)t.push(n);return t}static terrainHeight(t,e){const n=Math.max(Math.abs(t),Math.abs(e)),i=.27*Math.sin(.27*t+.14*e)+.18*Math.sin(.49*e)-.08*Math.cos(.59*t);if(n<=14)return i;const r=E.noise(.018*t,.018*e);let o=.55+4*(r-.45)+.36*Math.sin(.158*e)+E.noise(.115*t,.115*e)*.7;o=Math.max(o,-.08);const a=E.hill(t+93,e-103,78);o+=a*(40+5*E.noise(t*.039,e*.039))+17*E.hill(t+28,e+111,51)+10*E.hill(t-124,e+22,57),o+=le(118,185,n)*3,o+=le(86,124,e)*(5+14*r);const c=le(85,90,e)*le(38,10,Math.abs(t-47))*(21+3*E.noise(t*.092,e*.13));o+=c;const l=E.bank(t,e),h=Ae(E.Water-2.2,E.Water+1.67,le(-3.5,3.5,l));o=Ae(h,o,le(3,17,l)),e>84&&Math.abs(t-47)<29&&(o=Math.max(o,c+E.Water-1.2));for(const u of E.crossings){const f=Math.max((Math.abs(t-u)-2.2)/11,(Math.abs(e-E.river(u))-12)/15);f<1&&l>1&&(o=Ae(o,.35,le(1,0,f)*le(1,3,l)))}return n>116?Ae(o,E.outerY(t,e),le(116,182,n)):Ae(i,o,le(14,26,n))}static markPaths(){E.trail.fill(10);for(const t of E.routes)for(let e=1;e<t.length;e++){const n=t[e-1],i=t[e],r=i.x-n.x,o=i.y-n.y,a=r*r+o*o,c=E.idx(Math.min(n.x,i.x)-6),l=E.idx(Math.max(n.x,i.x)+6),h=E.idx(Math.min(n.y,i.y)-6),u=E.idx(Math.max(n.y,i.y)+6);for(let f=c;f<=l;f++)for(let m=h;m<=u;m++){const g=f-E.Rim-n.x,v=m-E.Rim-n.y,p=Re((g*r+v*o)/a),d=g-r*p,_=v-o*p,S=Math.sqrt(d*d+_*_),x=E.gridGet(E.trail,f,m);S<x&&E.gridSet(E.trail,f,m,S)}}}static deck(t){return .4+.47*Math.cos(t*Bt/23)}static onDeck(t,e){for(const n of E.crossings){const i=e-E.river(n);if(Math.abs(t-n)<1.85&&Math.abs(i)<=11.5)return E.deck(i)}return null}static isOnBridge(t,e){return E.onDeck(t,e)!==null}static floor(t,e){const n=E.onDeck(t,e);return n!==null?n:E.y(t,e)}static feet(t){return D(t.x,E.floor(t.x,t.z),t.z)}static cell(t,e){return Math.floor(t/5)+512*Math.floor(e/5)}static block(t,e){const n=E.cell(t.x,t.z);let i=E.trunks.get(n);i||(i=[],E.trunks.set(n,i)),i.push(D(t.x,e,t.z))}static open(t,e){if(!Number.isFinite(t)||!Number.isFinite(e)||Math.abs(t)>E.Range||Math.abs(e)>E.Range||E.atStall(t,e))return!1;if(E.onDeck(t,e)!==null)return!0;if(E.y(t,e)<E.Water+.18)return!1;const n=E.cell(t,e);for(let i=-1;i<=1;i++)for(let r=-1;r<=1;r++){const o=E.trunks.get(n+r+i*512);if(o){for(const a of o)if((t-a.x)*(t-a.x)+(e-a.z)*(e-a.z)<a.y*a.y)return!1}}return!0}static safe(t){return E.open(t.x,t.z)?{...t}:D(0,0,-9)}static canStep(t,e){if(!E.open(e.x,e.z))return!1;if(E.onDeck(t.x,t.z)!==null!=(E.onDeck(e.x,e.z)!==null)){for(const i of E.crossings)if(Math.abs(e.x-i)<2.5&&Math.abs(e.z-E.river(i))<11)return!1}return Math.abs(E.floor(t.x,t.z)-E.floor(e.x,e.z))<.07+hi(nt(e,t))*(E.path(e.x,e.z)<1.75?2.6:1.15)}static step(t,e){const n=I(t,e);if(E.canStep(t,n))return n;let i=I(t,T(It,e.x)),r=I(t,T(Jt,e.z));if(Math.abs(e.x)<Math.abs(e.z)){const o=i;i=r,r=o}return E.canStep(t,i)?i:E.canStep(t,r)?r:{...t}}static waterSound(t){if(Math.max(Math.abs(t.x),Math.abs(t.z))>=E.Rim)return 0;const e=E.hill(t.x-47,t.z-83,55);return .26*le(20,0,E.bank(t.x,t.z))+.68*e}static wood(t,e){const n=E.hill(t+71,e-3,55)+.85*E.hill(t-93,e-83,54)+E.hill(t-95,e+111,52),i=le(98,154,Math.max(Math.abs(t),Math.abs(e)));return Re(n*1.55+.86*i+.43*le(3,10,Math.abs(e-E.river(t)))*E.hill(t+34,e-48,45))}static landColour(t,e){const n=t.x,i=t.z,r=E.noise(.061*n,.061*i)*.66+E.noise(.26*n,.26*i)*.34,o=le(14,90,n)*le(27,-28,i),a=Se(k(5270583),k(11714399),r);let c=Se(a,Se(k(10060343),k(15779941),r),o);c=Se(c,k(2640183),E.wood(n,i)*.81),c=Se(c,k(7563872),le(1.5,-1,E.bank(n,i))),c=Se(c,Se(k(4278616),k(10919045),r),Math.max(le(.84,.51,e.y),le(22,32,t.y+6*r))),c=Se(c,k(16185340),le(33,39,t.y+r*7)*le(.51,.86,e.y));const l=le(2.6,1.05,E.path(n,i)+.5*r);return Se(c,Se(k(10974536),k(16243090),r),l)}static farTint(t,e){const n=E.noise(t.x*.013,t.z*.013);let i=Se(k(4416562),k(11780715),n);return i=Se(i,k(5923166),le(.95,.62,e.y)),Se(i,k(14936557),le(80,146,t.y))}static riverTint(t){const e=E.Water-E.y(t.x,t.z),n=Se(k(812663),k(6869942),le(3,.05,e));return n.a=le(1.1,0,e),n}static stone(t,e,n,i,r,o){const a=E.r(0,6.28),c=E.r(-.18,.18),l=(h,u)=>{const f=h%8*Bt*.25+a+u*.21,m=(u===0?1:.72)*(.96+.13*Math.sin(3*f+a));return I(e,D(n*m*Math.cos(f),i*(u===0?-.52:.82+c*Math.cos(f)),r*m*Math.sin(f)))};for(let h=0;h<8;h++){const u=l(h,0),f=l(h+1,0),m=l(h+1,1),g=l(h,1),v=de(o,E.r(.78,1.11));t.quad(u,f,m,g,de(v,.54),v),t.tri(g,m,I(e,T(W,i)),v,de(v,1.08))}}static ferns(t,e,n){const i=k(1655087),r=k(7118405),o=k(5604663),a=k(11848288);for(let c=0;c<4;c++){const l=I(e,T(ge(c*2.4+n),.13*n)),h=nt(E.ground(l.x,l.z),T(W,.04));for(let u=0;u<7;u++){const f=ge(u*2.4+c*1.5),m=T(Ne(f,W),.077),g=I(I(h,T(W,.37+.15*Math.sin(u*30+c))),T(f,.24)),v=nt(I(g,T(f,.27)),T(W,.12));t.tri(h,I(g,m),nt(g,m),i,r,0,.26),t.tri(nt(g,m),I(g,m),v,o,a,.26,.37)}}}static pine(t,e,n,i){const r=k(5717293);t.tube(nt(e,T(W,.52)),I(e,T(W,n*.8)),.029*n,.009*n,de(r,.45),r,6);const o=i?4:8,a=i?7:12,c=E.r(.8,1.18),l=k(1259822),h=k(5077320);for(let u=0;u<o;u++){const f=u/o,m=I(e,T(W,n*(.19+.7*f))),g=n*(1-.77*f)*.21,v=de(l,c+.21*f),p=de(h,c+.28*f);for(let d=0;d<a;d++){const _=d*2*Bt/a+u*1.39,S=ge(_),x=I(m,T(S,g*E.r(.68,1.1))),A=I(m,T(ge(_+2*Bt/a),g)),P=I(m,T(W,n*(.25-.084*f)));if(i){t.tri(nt(x,T(W,.18)),A,P,v,p);continue}const C=nt(I(T(I(x,A),.5),T(S,g*.24)),T(W,E.r(.1,.39))),L=qe(m,P,.68),w=.16+.25*(1-f),b=I(qe(C,L,.38),T(W,n*.023));t.tri(m,x,L,de(v,.67),p),t.tri(x,A,L,v,p),t.tri(x,b,C,v,p,0,w),t.tri(A,C,b,de(v,1.2),p,0,w);for(let U=0;U<3;U++){const $=qe(x,A,.08+.39*U),V=nt(I($,T(S,g*(.15+.14*Math.sin(17*_+U*2.2)))),T(W,.18+.14*Math.cos(_*7+U))),J=T(Ne(S,W),g*.135);t.tri(b,nt($,J),V,v,p,0,w),t.tri(b,V,I($,J),de(v,1.14),de(p,1.29),0,w)}}}}static hills(t,e,n){const i=E.Rim;for(let r=-i;r<i;r+=64)for(let o=-i;o<i;o+=64){const a=new se;a.grid(64,(c,l)=>E.ground(r+c,o+l),E.landColour,-1),a.bake("Alpine pasture",e,t,!0,n)}for(let r=0;r<2;r++){const o=new se,a=(l,h)=>{const u=l%512*Bt/256,f=ge(u),m=E.noise(6*f.x+r*21,6*f.z)*.58+E.noise(f.x*23,f.z*23)*.32+.042*Math.sin(105*u),g=le(.66,.985,wi(f,D(.417,0,.909))),v=(31+r*31+93*m)*(1-.4*g),p=h/6;return I(T(f,182+r*101+78*p+13*Math.sin(u*23+h*.28)),T(W,Ae(-6,v,p)))};for(let l=0;l<512;l++)for(let h=0;h<6;h++){const u=a(l,h),f=a(l+1,h),m=a(l,h+1),g=a(l+1,h+1),v=Se(k(2702928),k(7172996),h/6),p=Se(k(10594490),k(16120831),le(66,87,m.y-32*r));o.tri(u,f,m,v,h<4?v:p),o.tri(m,g,f,h<4?v:p,h>4?p:v)}const c=o.bake("Snowline",e,t,!1);c.scale.set(3.15,2.15,3.15),E.skyline[r]=c}}static riverPlants(t,e,n){const i=E.rng.state;E.rng.initState(4704);const r=new se,o=k(2573108),a=k(7440694),c=k(14342261),l=k(4354116),h=k(11971671),u=k(4335394),f=k(10182708);for(let m=0;m<1550;m++){const g=E.r(-154,154),v=E.river(g)+(m%2===0?1:-1)*E.r(4,10);if(Math.abs(g)<4||Math.abs(g+112)<4)continue;const p=E.ground(g,v);if(Math.abs(p.y-E.Water)>.47)continue;const d=E.r(.6,1.25);for(let S=0;S<8;S++){const x=ge(S*2.4),A=T(Ne(W,x),.041),P=nt(I(p,T(x,.08)),T(W,.09)),C=I(I(P,T(W,d*.52)),T(x,.09)),L=I(I(P,T(W,d*E.r(.65,1.17))),T(x,E.r(.15,.42)));r.quad(nt(P,A),I(P,A),I(C,A),nt(C,A),o,a,0,.26),r.tri(nt(C,A),I(C,A),L,a,c,.26,.86)}if(m%3!==0)continue;const _=I(p,T(W,d+.21));r.tube(p,_,.014,.01,l,h,4,0,.8),r.tube(nt(_,T(W,.24)),_,.042,.036,u,f,6,.7,.8)}r.bake("Cattails",e,t,!0,n),E.rng.state=i}static bridge(t,e,n,i,r){const o=new se,a=k(12091469),c=k(5321768),l=k(3484710),h=k(12026705),u=k(14857065),f=k(8939585),m=k(12423768),g=k(8937793),v=k(5454115),p=k(9003069);for(let d=0;d<58;d++){const _=Ae(-11.5,11.5,d/58),S=_+.396,x=D(i,E.deck(_),r+_),A=D(i,E.deck(S),r+S),P=T(It,E.r(2.05,2.16)),C=de(a,E.r(.8,1.12));o.quad(nt(x,P),I(x,P),I(A,P),nt(A,P),C,de(C,.82)),o.quad(nt(x,P),I(x,P),nt(I(x,P),T(W,.23)),nt(nt(x,P),T(W,.23)),C,c);for(let L=-1;L<=1;L+=2){const w=T(P,L);o.quad(I(x,w),I(A,w),nt(I(A,w),T(W,.26)),nt(I(x,w),T(W,.26)),C,c)}}for(let d=-1;d<=1;d+=2){let _=D();for(let S=0;S<=10;S++){const x=-11.5+S*2.3,A=D(i+d*1.93,E.deck(x),r+x);if(o.tube(nt(A,T(W,3.5)),I(A,T(W,1.2)),.15,.11,l,h,7),o.cap(I(A,T(W,1.2)),.12,.08,u,f),S>0)for(const P of[.5,1]){const C=I(_,T(W,P)),L=I(A,T(W,P));o.quad(nt(C,T(It,.067)),I(C,T(It,.067)),I(L,T(It,.067)),nt(L,T(It,.067)),m,g),o.quad(C,nt(C,T(W,.13)),nt(L,T(W,.13)),L,v,p)}_=A}}o.bake("Arched cedar bridge",e,t,!0,n)}static riverwork(t,e,n){const i=E.Rim,r=new se;for(let g=-i;g<i;g+=32)for(let v=16;v<96;v+=32)v>48&&(g<0||g>=64)||r.grid(32,(p,d)=>D(g+p,E.Water,v+d),E.riverTint,-2);r.bake("Glasswater river and plunge pool",e,t,!1,void 0,4);const o=new se,a=k(8619125);for(let g=0;g<550;g++){const v=E.r(-175,175),p=E.river(v)+(g%2===0?-1:1)*E.r(4,7);if(E.path(v,p)<4)continue;const d=E.r(.16,1.05),_=E.ground(v,p);E.stone(o,_,d,d*E.r(.52,1.15),d*.81,a),d>.44&&E.block(_,d+.14)}const c=k(6844788),l=k(5465687);for(let g=-10;g<=10;g++){const v=47+g*2.2;if(Math.abs(g)>=1&&Math.abs(g)<=3)continue;const p=(g===0?21:E.r(16,27))*(1-.48*le(7,11,Math.abs(g)));E.stone(o,D(v,-1,86+E.r(-.5,1)),E.r(1.9,3.4),p,E.r(2.2,4.1),c),E.stone(o,D(v,-.6,83),2.8,p*.42,2.8,l),E.block(D(v,0,85),3.3),E.block(D(v,0,83),2.8)}const h=new se,u=k(7714495),f=k(16383999),m=k(11657695);for(let g=-1;g<=1;g+=2){const v=47+g*4.55;for(let p=0;p<25;p++){const d=v-3.07+p*.25,_=g<0?21:18.7,S=E.r(-.17,.18),x=A=>D(d+.32*A*Math.sin(d*7),Ae(_,E.Water-.24,A*A),89-6*(1-Math.exp(-4.8*A))-2*A+S);for(let A=0;A<26;A++){const P=x(A/26),C=x((A+1)/26),L=.2+.005*A,w=Se(u,f,.43+.34*Math.sin(12*d));h.quad(nt(P,T(It,L)),I(P,T(It,L)),I(C,T(It,L)),nt(C,T(It,L)),w,w,0,0,-3)}}for(let p=0;p<82;p++){const d=D(v+E.r(-3.5,3.5),E.Water+.045,80+E.r(-1.9,2.4)),_=E.r(.17,.8);h.cap(d,_,_*.44,m,f,7,0,-4)}}o.bake("Basalt and river stones",e,t,!0,n),h.bake("Twin Falls",e,t,!1),E.riverPlants(t,e,n);for(const g of E.crossings)E.bridge(t,e,n,g,E.river(g))}static groves(t,e,n){const i=E.Rim,r=k(6855232),o=k(16504182),a=k(2571809),c=k(3231008),l=k(15117646),h=k(16770714);for(let u=-i;u<i;u+=48)for(let f=-i;f<i;f+=48){const m=new se,g=new se;let v=!1;for(let d=0;d<150;d++){const _=u+E.r(0,48),S=f+E.r(0,48);if(Math.max(Math.abs(_),Math.abs(S))<22||E.bank(_,S)<3||E.path(_,S)<3.4||E.y(_,S)>32||_>23&&_<71&&S>54&&S<93||_>5&&_<37&&S>0&&S<42||E.r(0,1)>.018+E.wood(_,S)*.7)continue;const x=E.ground(_,S),A=E.r(4.5,14.2);!E.open(_,S)&&Math.max(Math.abs(_),Math.abs(S))<E.Limit||(E.pine(m,x,A,Math.max(Math.abs(_),Math.abs(S))>127||A<7),E.block(x,.24+A*.027),v=!0,A>8&&Math.max(Math.abs(_),Math.abs(S))<105&&E.ferns(m,x,A))}if(v&&m.bake("Cedar grove",e,t,!0,n),u<-160||f<-160)continue;const p=(u===-48||u===0)&&(f===0||f===-48)?9500:2200;for(let d=0;d<p;d++){const _=u+E.r(0,48),S=f+E.r(0,48);if(E.bank(_,S)<.5||E.path(_,S)<E.r(1,2.3)||E.y(_,S)>30)continue;const x=nt(E.ground(_,S),T(W,.045)),A=E.noise(_*.17,S*.17),P=le(15,86,_)*le(30,-28,S),C=E.r(.21,.64)*(.41+A),L=Se(r,o,Re(A*.64+P+E.r(-.25,.21)));for(let w=0;w<3;w++){const b=ge(w*2.1+S*5),U=T(b,w===0?.026:.042),$=I(I(x,T(W,C*E.r(.71,1.16))),T(Ne(b,W),E.r(.04,.24))),V=I(qe(x,$,.59),T(W,C*.14));w!==2&&Math.abs(_)<96&&Math.abs(S)<96?(g.quad(nt(x,U),I(x,U),I(V,T(U,.56)),nt(V,T(U,.56)),a,de(L,.76),0,C*.44),g.tri(nt(V,T(U,.56)),I(V,T(U,.56)),$,de(L,.76),L,C*.44,C*1.43)):g.tri(nt(x,U),I(x,U),$,c,L,0,C*1.43),w===0&&A>.55&&P>.15&&g.tri(nt($,U),I($,U),I($,T(W,.16)),l,h,C*1.43,C*1.8)}}g.bake("Wind in the pasture",e,t,!1)}}static fillTile(t,e,n){if((e===-1||e===0)&&(n===-1||n===0)||!E.wildMat)return;const i=E.Cells,r=i+3;E.work.clear();for(let c=-1;c<=i+1;c++)for(let l=-1;l<=i+1;l++){const h=e*E.Rim+c*E.Spacing,u=n*E.Rim+l*E.Spacing;E.outerGrid[(c+1)*r+(l+1)]=D(h,E.relief(h,u),u)}E.work.grid(i,(c,l)=>E.outerGrid[(c+1)*r+(l+1)],E.farTint,-1),E.rng.initState(Math.imul(e,516931)+Math.imul(n,78541)|0);const o=Math.round(10+E.noise(e*.36,n*.36)*68),a=k(7830130);for(let c=0;c<o;c++){const l=e*E.Rim+E.r(4,E.Rim-4),h=n*E.Rim+E.r(4,E.Rim-4),u=E.ground(l,h),f=E.r(5,19);if(c%7===0){const m=E.r(.8,2.1);E.stone(E.work,u,m,m*1.12,m,a),E.block(u,m+.12)}else E.pine(E.work,u,f,!0),E.block(u,.25+f*.028)}E.work.bake("Outer meadows",E.wildMat,t,!1)}static fieldDetail(t,e){if(!(Math.max(Math.abs(e.x),Math.abs(e.z))>E.Rim+21)){E.patchMesh&&E.patchMesh.visible&&(E.patchMesh.visible=!1);return}if(E.patchMesh&&E.patchMesh.visible&&Fe(nt(E.patchOrigin,e))<100)return;const i=E.rng.state;E.patchOrigin={...e},E.brush.clear();const r=Math.round(e.x/12),o=Math.round(e.z/12),a=k(11585238),c=k(12220502),l=k(7566440),h=k(16762736),u=k(6984779),f=k(14992999);for(let m=r-2;m<=r+2;m++)for(let g=o-2;g<=o+2;g++){E.rng.initState(Math.imul(m,231953)+Math.imul(g,743239)|0);for(let v=0;v<108;v++){const p=m*12+E.r(-6,6),d=g*12+E.r(-6,6),_=nt(E.ground(p,d),T(W,.03)),S=_.y>182,x=d<-24500,A=E.r(.1,.6);if(v%13===0)E.stone(E.brush,_,A*.68,A*.48,A*.48,S?a:x?c:l);else if(!S){const P=x?h:Se(u,f,E.r(.12,.78)),C=de(P,.47),L=x?2:5;for(let w=0;w<L;w++){const b=ge(v*4.33+w*1.29),U=T(Ne(b,W),.033),$=I(I(_,T(b,E.r(.07,.31))),T(W,E.r(A*.53,A)));E.brush.tri(nt(_,U),I(_,U),$,C,P,0,A*1.3)}}}}E.rng.state=i,!E.patchMesh&&E.wildMat?E.patchMesh=E.brush.bake("Trailside grasses",E.wildMat,t,!0,E.wildShadow??void 0):E.patchMesh&&(E.brush.upload(E.patchMesh.geometry),E.patchMesh.visible=!0)}static stream(t,e){for(const n of E.skyline)n.position.set(e.x,e.y-36,-e.z);E.fieldDetail(t,e)}static make(t,e,n){E.rng.initState(722),E.trunks.clear(),E.skyline.length=0,E.patchMesh=null,E.wildMat=e,E.wildShadow=n,E.markPaths();const i=E.Rim;for(let o=-i;o<=i;o++)for(let a=-i;a<=i;a++)E.gridSet(E.height,o+i,a+i,E.terrainHeight(o,a));E.hills(t,e,n),E.riverwork(t,e,n),E.groves(t,e,n);const r=E.rng.state;for(let o=-6;o<6;o++)for(let a=-6;a<6;a++)E.fillTile(t,a,o);E.rng.state=r}}class Nt{stage=0;sold=0;bonus=0;openingSeen=!1;finalBloom=!1;autoDelivery=!1;valleyIndex=-1;valleyBits="";valleyPicked=0;x=0;z=-9;pitch=11;yaw=0;seconds=0;elapsed=0;ranks=new Array(32).fill(0);static MaxStage=7;static Ordinary=9999999;static Cost=[200,2450,11e3,32e3,64e3,213e3,5e5];static Storage=[60,400,1700,4800,9500,32e3,78e3,54e4];static Gear=["By hand","Pruners","Comb scoop","Battery plucker","Electric stripper","Row tractor","Self-propelled harvester","Harvest drones"];static Benefit=["Pick one flower at a time.","Clip three stems in one squeeze.","Comb a whole patch in one pass.","Hold to pluck in quick bursts.","Sweep a wide strip with a helper.","Drive one or two rows. Space runs the header.","Drive a six-row automatic header.","Survey the valley and gather from every bed."];static Reach=[2.9,3.6,4.2,5.1,6.7,9.2,12.2,12.2];static Beat=[.29,.22,.22,.12,.14,.15,.15,.15];static Sweep=[1,3,8,14,32,76,204,204];static BaseFleetRate=5200;static SpeedRate=645;static RangeRate=430;rank(t){return this.ranks[this.stage*4+t]}get capacity(){return Math.trunc(Nt.Storage[this.stage]*(2+this.rank(0))/2)}get basket(){return this.valleyPicked-this.sold}get space(){return this.capacity-this.basket}get pace(){return Nt.Beat[this.stage]/(1+.15*this.rank(1))}get span(){return 1+.12*this.rank(2)}get distance(){return Nt.Reach[this.stage]*this.span}get travel(){return 1+.1*this.rank(3)}get fleetRate(){return Nt.BaseFleetRate+Nt.SpeedRate*this.rank(1)+Nt.RangeRate*this.rank(2)}get ready(){return this.valleyPicked===Nt.Ordinary}get next(){return this.stage===Nt.MaxStage?0:Nt.Cost[this.stage]}static price(t,e){return t===7?e===0?18e4:36e4:Math.max(1,Math.trunc(Nt.Cost[t]*(e===0?2:5)/100))}get credit(){let t=this.sold+this.bonus;for(let e=0;e<this.stage;e++)t-=Nt.Cost[e];for(let e=0;e<(this.stage+1)*4;e++)for(let n=0;n<this.ranks[e];n++)t-=Nt.price(Math.trunc(e/4),n);return t}restore(){if(this.stage<0||this.stage>Nt.MaxStage||this.sold<0||this.sold>this.valleyPicked||this.valleyPicked>Nt.Ordinary||this.bonus<0||this.bonus>this.valleyPicked||!Array.isArray(this.ranks)||this.ranks.length!==32)return!1;for(let t=0;t<32;t++){const e=this.ranks[t];if(!Number.isInteger(e)||e<0||e>2||Math.trunc(t/4)>this.stage&&e!==0)return!1}return Number.isFinite(this.x)&&Number.isFinite(this.z)&&this.space>=0&&this.credit>=0&&(!this.finalBloom||this.ready)&&Number.isFinite(this.elapsed)&&this.elapsed>=0&&Number.isFinite(this.seconds)&&this.seconds>=0&&Number.isFinite(this.yaw)&&Number.isFinite(this.pitch)}sell(){const t=this.basket;return t<=0?0:(this.sold=this.valleyPicked,t)}upgrade(){return this.stage>=Nt.MaxStage||this.credit<this.next?!1:(this.stage++,!0)}fit(t){return t<0||t>=4||this.rank(t)>=2||this.credit<Nt.price(this.stage,this.rank(t))?!1:(this.ranks[this.stage*4+t]++,!0)}toJSON(){return{stage:this.stage,sold:this.sold,bonus:this.bonus,openingSeen:this.openingSeen,finalBloom:this.finalBloom,autoDelivery:this.autoDelivery,valleyIndex:this.valleyIndex,valleyBits:this.valleyBits,valleyPicked:this.valleyPicked,x:this.x,z:this.z,pitch:this.pitch,yaw:this.yaw,seconds:this.seconds,elapsed:this.elapsed,ranks:[...this.ranks]}}static fromJSON(t){if(!t||typeof t!="object")return null;const e=t,n=new Nt;return typeof e.stage=="number"&&(n.stage=e.stage),typeof e.sold=="number"&&(n.sold=e.sold),typeof e.bonus=="number"&&(n.bonus=e.bonus),typeof e.openingSeen=="boolean"&&(n.openingSeen=e.openingSeen),typeof e.finalBloom=="boolean"&&(n.finalBloom=e.finalBloom),typeof e.autoDelivery=="boolean"&&(n.autoDelivery=e.autoDelivery),typeof e.valleyIndex=="number"&&(n.valleyIndex=e.valleyIndex),typeof e.valleyBits=="string"&&(n.valleyBits=e.valleyBits),typeof e.valleyPicked=="number"&&(n.valleyPicked=e.valleyPicked),typeof e.x=="number"&&(n.x=e.x),typeof e.z=="number"&&(n.z=e.z),typeof e.pitch=="number"&&(n.pitch=e.pitch),typeof e.yaw=="number"&&(n.yaw=e.yaw),typeof e.seconds=="number"&&(n.seconds=e.seconds),typeof e.elapsed=="number"&&(n.elapsed=e.elapsed),Array.isArray(e.ranks)&&(n.ranks=e.ranks.map(i=>Number(i))),n}}class j{static Total=Nt.Ordinary+1;static Side=3200;static Width=20;static Across=j.Side/j.Width;static Slots=j.Width*j.Width;static Count=j.Across*j.Across;static Bytes=j.Slots/8;static Step=.5;static Span=j.Width*j.Step;static Edge=j.Side*j.Step/2;picked=new Uint8Array(j.Count*j.Bytes);reserve=new Uint8Array(j.Count*j.Bytes);used=new Uint8Array(j.Count);touched=[];builder=new se;data;dirty=!1;survey=0;visible=new Map;recycled=[];queue=[];last=-1;focus=D();root;material;shadowMat;capacity=0;static hash(t){let e=el(t+34523>>>0,2654435761);return e=(e^e>>>15)>>>0,e=el(e,2246822507),(e^e>>>13)>>>0}static slot(t,e){const n=j.Width,i=j.Across;return(Math.trunc(e/n)*i+Math.trunc(t/n))*j.Slots+e%n*n+t%n}static cell(t){return Math.floor((t+j.Edge)/j.Step)}static tile(t){const e=j.Side,n=j.Width,i=Math.trunc(sn(j.cell(t.x),0,e-1)/n);return Math.trunc(sn(j.cell(t.z),0,e-1)/n)*j.Across+i}static center(t){const e=j.Across,n=j.Span,i=j.Edge;return D((t%e+.5)*n-i,0,(Math.trunc(t/e)+.5)*n-i)}static plan(t){const e=j.Slots,n=j.Across,i=j.Width,r=j.Step,o=j.Edge,a=Math.trunc(t/e),c=j.hash(t),l=(a%n*i+t%i+.5)*r-o,h=(Math.trunc(a/n)*i+Math.trunc(t/i)%i+.5)*r-o;return D(l+((c&255)-127)*.00132,0,h+((c>>>8&255)-127)*.00132)}static position(t){const e=j.plan(t);return E.ground(e.x,e.z)}static height(t){return .42+.00166*(j.hash(t)>>>17&255)}get target(){return this.data.valleyIndex}get daisy(){return j.position(this.target)}head(t){return I(j.position(t),T(W,t===this.target?1.04:j.height(t)))}static testBit(t,e){return(t[e>>>3]&1<<(e&7))!==0}static markBit(t,e){t[e>>>3]|=1<<(e&7)}isPicked(t){return j.testBit(this.picked,t)}isFree(t){return t>=0&&t<j.Count*j.Slots&&!j.testBit(this.reserve,t)&&!this.isPicked(t)}exclude(t){j.testBit(this.reserve,t)||(j.markBit(this.reserve,t),this.capacity--)}constructor(t,e,n){this.root=t,this.material=e,this.shadowMat=n;const i=j.Count*j.Slots;this.capacity=i;const r=j.cell(-193),o=j.cell(193);for(let h=r;h<o;h++)for(let u=r;u<o;u++){const f=j.slot(u,h),m=j.plan(f);E.noPlant(m.x,m.z)&&this.exclude(f)}for(const h of E.obstacles()){const u=h.y+.14,f=Math.max(0,j.cell(h.z-u)),m=Math.min(j.Side-1,j.cell(h.z+u)),g=Math.max(0,j.cell(h.x-u)),v=Math.min(j.Side-1,j.cell(h.x+u));for(let p=f;p<=m;p++)for(let d=g;d<=v;d++){const _=j.slot(d,p),S=j.plan(_),x=S.x-h.x,A=S.z-h.z;x*x+A*A<u*u&&this.exclude(_)}}const a=this.capacity,c=a-j.Total;let l=0;for(let h=0;h<i&&this.capacity>j.Total;h++)j.testBit(this.reserve,h)||(l+=c,!(l<a)&&(l-=a,this.exclude(h)));if(this.capacity!==j.Total)throw new Error("Insufficient planting space "+this.capacity)}track(t){this.used[t]||(this.used[t]=1,this.touched.push(t))}restore(t){this.data=t,this.dirty=!1,this.releaseAll(),this.picked.fill(0),this.used.fill(0),this.touched.length=0;const e=j.Count*j.Slots;if(this.target===-1){if(t.valleyPicked!==0||t.finalBloom||t.sold!==0)return!1;let o=0;for(let a=0;a<1e4;a++){if(o=Math.floor(Math.random()*e),!this.isFree(o))continue;const c=j.plan(o),l=Math.sqrt(c.x*c.x+c.z*c.z);if(l>=245&&l<=595)break}t.valleyIndex=o}if(!this.isFree(this.target))return!1;if(!t.valleyBits)return t.valleyPicked===0;let n;try{const o=atob(t.valleyBits);n=new Uint8Array(o.length);for(let a=0;a<o.length;a++)n[a]=o.charCodeAt(a)}catch{return!1}const i=j.Bytes;if(n.length%(i+2)!==0)return!1;let r=0;for(let o=0;o<n.length;){const a=n[o]|n[o+1]<<8;if(o+=2,a>=j.Count||this.used[a])return!1;this.track(a);for(let c=a*i;c<(a+1)*i;c++){const l=n[o++];if((this.reserve[c]&l)!==0)return!1;this.picked[c]=l;let h=l;for(;h!==0;)h&=h-1,r++}}return r===t.valleyPicked&&!this.isPicked(this.target)}leftInBed(t){if(!this.used[t])return j.Slots;let e=j.Slots;const n=j.Bytes;for(let i=t*n;i<(t+1)*n;i++){let r=this.reserve[i]|this.picked[i];for(;r!==0;)r&=r-1,e--}return e}encode(){if(!this.dirty)return;const t=j.Bytes,e=new Uint8Array(this.touched.length*(t+2));let n=0;for(const o of this.touched)e[n++]=o&255,e[n++]=o>>>8&255,e.set(this.picked.subarray(o*t,(o+1)*t),n),n+=t;let i="";const r=32768;for(let o=0;o<e.length;o+=r)i+=String.fromCharCode(...e.subarray(o,Math.min(o+r,e.length)));this.data.valleyBits=btoa(i),this.dirty=!1}pick(t,e){if(this.data.finalBloom||!this.isFree(t))return!1;if(t===this.target)return!e||!this.data.ready?!1:(this.data.finalBloom=!0,!0);if(this.data.space<=0)return!1;j.markBit(this.picked,t),this.dirty=!0,this.data.valleyPicked++,j.hash(t)%401===0&&(this.data.bonus+=Math.min(20,this.data.valleyPicked-this.data.bonus));const n=Math.trunc(t/j.Slots);this.track(n);const i=this.visible.get(n);return i&&(i.dirty=!0),!0}aim(t,e,n){let i=-1,r=1.2;const o=j.Side,a=Math.max(0,j.cell(t.x-n)),c=Math.min(o-1,j.cell(t.x+n)),l=Math.max(0,j.cell(t.z-n)),h=Math.min(o-1,j.cell(t.z+n)),u=n*n;for(let f=l;f<=h;f++)for(let m=a;m<=c;m++){const g=j.slot(m,f);if(!this.isFree(g))continue;const v=j.plan(g),p=v.x-t.x,d=v.z-t.z;if(p*e.x+d*e.z<-.24||p*p+d*d>u||Math.abs(e.x*d-e.z*p)>n*.37)continue;const S=nt(this.head(g),t),x=hi(S);if(x>n||x<.02)continue;const A=wi(e,S)/x;if(A<.935)continue;if(g===this.target&&this.data.ready&&x<=3.4)return g;if(g===this.target)continue;const P=1-A+.002*x;P<r&&(r=P,i=g)}return i}header(t,e,n){let i=Number.POSITIVE_INFINITY,r=-1;const o=j.Side,a=Math.max(0,j.cell(t.x-7)),c=Math.min(o-1,j.cell(t.x+7)),l=Math.max(0,j.cell(t.z-7)),h=Math.min(o-1,j.cell(t.z+7));for(let u=l;u<=h;u++)for(let f=a;f<=c;f++){const m=j.slot(f,u);if(!this.isFree(m)||m===this.target)continue;const g=nt(j.plan(m),t),v=wi(g,e),p=Math.abs(g.x*e.z-g.z*e.x);if(v<.2||v>4.8||p>n)continue;const d=Math.abs(v-2.6)+p;d<i&&(i=d,r=m)}return r}sweep(t,e,n,i){if(t<0||!this.isFree(t))return 0;if(t===this.target)return Fe(nt(this.head(t),E.feet(e)))<13&&this.pick(t,!0)?1:0;if(!this.pick(t,!1))return 0;const r=this.data.stage;if(r===0)return 1;const o=Math.min(this.data.space+1,Math.ceil(Nt.Sweep[r]*this.data.span));let a=1;const c=j.plan(t);let l=r===1?.57:r===2?1.04:r===3?1.5:r===4?2.45:r===5?i?2.1:1.05:4.7;l*=this.data.span;const h=r<4?l*.88:r===4?1.18:r===5?3.6:5.25,u=Math.ceil((l+h)/j.Step),f=j.cell(c.x),m=j.cell(c.z),g=this.data.distance*this.data.distance,v=j.Side;for(let p=1;p<=u&&a<o;p++)for(let d=-p;d<=p&&a<o;d++)for(let _=-p;_<=p&&a<o;_++){if(Math.abs(d)!==p&&Math.abs(_)!==p)continue;const S=f+d,x=m+_;if(S<0||S>=v||x<0||x>=v)continue;const A=j.slot(S,x);if(A===this.target||!this.isFree(A))continue;const P=nt(j.plan(A),c);if(Math.abs(P.x*n.z-P.z*n.x)>l||Math.abs(wi(n,P))>h)continue;const C=nt(j.plan(A),e);wi(C,n)<0||Fe(C)>g||this.pick(A,!1)&&a++}return a}dronePass(t,e){const n=Math.min(e,this.data.space);let i=0;const r=t*j.Slots,o=r+j.Slots;for(let a=r;a<o&&i<n;a++)this.pick(a,!1)&&i++;return i}rewindSurvey(t){this.survey=t*j.Slots}surveyStep(t){const e=Math.min(t,Math.min(this.data.space,Nt.Ordinary-this.data.valleyPicked));let n=0;const i=j.Count*j.Slots;for(let r=0;n<e&&r<64e3;r++){const o=this.survey;++this.survey===i&&(this.survey=0),this.pick(o,!1)&&n++}return n}release(t){const e=this.visible.get(t);e&&(e.mesh.visible=!1,this.recycled.push(e),this.visible.delete(t))}releaseAll(){for(const t of Array.from(this.visible.keys()))this.release(t);this.queue.length=0,this.last=-1}drawBed(t,e){let n=this.visible.get(t);if(!n)n=this.recycled.pop(),n&&this.visible.set(t,n);else if(e===n.level&&!n.dirty)return;this.builder.clear();const i=t*j.Slots,r=i+j.Slots,o=k(16759111),a=k(16764261),c=k(3364386),l=k(9546552),h=k(3430688),u=k(10399557),f=k(12937509),m=k(16768600),g=j.hash(t)%5;for(let v=i;v<r;v++){if(!this.isFree(v))continue;const p=j.hash(v),d=v===this.target;if(!d&&e===2&&(p&3)!==0||!d&&e===3&&(p&7)!==0)continue;const _=j.position(v),S=d?1.04:j.height(v),x=I(_,T(W,S));let A=(p>>>9)%5;(p&96)===0&&(A=g);const P=.104+.009*(p>>>29),C=(p&63)*.1;if(!d&&e===0&&p%401===0&&this.builder.cap(I(x,T(W,.16)),.048,.09,o,Dn,5,.7,2.9),d){this.builder.bloom(_,x,0,.244,-1.48,!0,!0);for(let L=0;L<8;L++){const w=I(I(x,T(ge(L*2.4),.225)),T(W,.11+.089*L));this.builder.cap(w,.023,.048,a,Dn,4,.7,3.3)}}else if(e===0){const L=_.x-this.focus.x,w=_.z-this.focus.z;if(L*L+w*w<25)this.builder.bloom(_,x,A,P,C);else{this.builder.tube(_,x,.012,.006,c,l,3,0,1);const b=k(Oo[A]),U=Se(b,Dn,.2),$=de(b,.68);for(let V=0;V<7;V++){const J=ge(V*(2*Bt/7)+C),et=T(Ne(J,W),P*.34),Y=I(I(x,T(J,P)),T(W,P*(.28+Math.sin(V+C)*.18)));this.builder.quad(nt(x,T(et,.19)),I(x,T(et,.19)),I(Y,et),nt(Y,et),$,b,1,1),this.builder.tri(nt(Y,et),I(Y,et),I(Y,T(J,.032)),b,U,1,1)}this.builder.cap(I(x,T(W,.022)),.04,.023,f,m,5,1)}}else{const L=ge(C),w=T(L,e===1?P:e===2?.22:.34),b=Ne(w,W),U=k(Oo[A]);e<=2&&this.builder.tri(nt(_,T(L,.021)),I(_,T(L,.021)),x,h,u,0,1),this.builder.quad(I(nt(x,w),T(W,.074)),I(x,b),nt(I(x,w),T(W,.074)),nt(x,b),de(U,.82),U,1,1)}}n?(n.mesh.geometry.dispose(),this.builder.upload(n.mesh.geometry),n.mesh.visible=!0,n.mesh.castShadow=e===0,e===0?n.mesh.layers.enable(3):n.mesh.layers.disable(3),n.mesh.customDepthMaterial=e===0?this.shadowMat:void 0,n.level=e,n.dirty=!1):(n={mesh:this.builder.bake("Meadow blooms",this.material,this.root,e===0,this.shadowMat),level:e,dirty:!1},this.visible.set(t,n))}static level(t){return t<=1?0:t<=4?1:t<=7?2:3}draw(t){this.focus=t;const e=j.Across,n=j.tile(t),i=n%e,r=Math.trunc(n/e);if(n!==this.last){const a=this.last<0||Fe(nt(j.center(n),j.center(this.last)))>2500;this.last=n,this.queue.length=0;const c=11;for(const l of Array.from(this.visible.keys()))(Math.abs(l%e-i)>c||Math.abs(Math.trunc(l/e)-r)>c)&&this.release(l);for(let l=c;l>=0;l--)for(let h=r-l;h<=r+l;h++)for(let u=i-l;u<=i+l;u++){if(u<0||u>=e||h<0||h>=e||Math.max(Math.abs(u-i),Math.abs(h-r))!==l)continue;const f=u+h*e,m=j.level(l),g=this.visible.get(f);g&&g.level===m||(a&&l<=4||l===0?this.drawBed(f,m):this.queue.push({tile:f,level:m}))}}let o=24;for(;this.queue.length>0&&o>0;){const a=this.queue.pop();this.drawBed(a.tile,a.level),o-=a.level===0?20:a.level===1?5:1}for(const[a,c]of this.visible.entries())c.dirty&&this.drawBed(a,c.level)}}class Kn{root;body;face;eyes;smile;upper=[];lower=[];thigh=[];calf=[];shoes=[];hands=[];her;constructor(t,e,n,i,r){this.her=i,this.root=new $n,this.root.name=i?"Mira":"Dev",t.add(this.root);const o=new se,a=(p,d)=>{const _=o.bake(p,e,d,!0,n);return o.clear(),_},c=k(this.her?14060384:12021319),l=k(this.her?3874846:2498083),h=k(this.her?r?16773590:1538936:r?1323060:12343085),u=k(16772558),f=k(16037460),m=k(2502720),g=k(4730410);if(o.oval(T(W,.26),this.her?.208:.248,.338,.146,h,22),o.oval(T(W,.55),.088,.134,.08,c),this.her){o.dress(-.765,.172,r?.405:.335,.172,.86,h),o.tube(T(W,.13),T(W,.185),.181,.18,f,k(12287032),28);for(let p=-5;p<=5;p++){const d=D(p*.023,.336+.003*p*p,.142-9e-4*p*p);o.oval(d,.011,.011,.011,f,8)}o.oval(D(0,.315,.151),.026,.035,.017,k(16765542))}else{o.dress(-.055,.264,.222,.25,.64,h),o.tri(D(-.132,.502,.144),D(.132,.502,.144),D(0,.199,.17),u,u);for(let p=0;p<3;p++)o.oval(D(0,.019+.079*p,.158),.012,.012,.009,f);for(let p=-1;p<=1;p+=2)o.tri(D(p*.103,.53,.149),D(p*.203,.42,.15),D(0,.182,.175),de(h,1.2),h),r&&o.oval(D(p*.034,.454,.151),.043,.035,.018,k(10367790));r?o.bloom(D(.147,.29,.129),D(.147,.39,.151),0,.051,1,!1):o.rod(D(-.181,.49,.105),D(.19,0,.116),.034,g)}this.body=a("Clothing",this.root),o.oval(D(),.211,.247,.213,c,32);for(let p=-1;p<=1;p+=2)o.oval(D(p*.203,-.022,0),.042,.059,.034,c),this.her&&o.oval(D(p*.222,-.082,.023),.016,.028,.016,f),o.oval(D(p*.122,-.056,.165),.046,.021,.012,Se(c,k(14312800),.48)),o.rod(D(p*.054,.051,.203),D(p*.127,.056,.163),.011,l);o.oval(D(0,-.047,.207),.022,.022,.023,de(c,.96)),o.oval(D(0,.105,-.042),.235,.196,.218,l,26),o.oval(D(0,.18,.074),.211,.125,.15,l,24);for(let p=-3;p<=3;p++)o.oval(D(p*.052,.184+.034*Math.cos(p*.89),.135-.007*p*p),.078,.108,.084,de(l,1.14+.13*Math.sin(p*3)),16,ue(0,0,-34));if(this.her){o.oval(D(0,-.055,-.157),.231,.28,.134,l,22),o.oval(D(0,.286,-.125),.145,.145,.135,de(l,1.11),20);for(let p=-1;p<=1;p+=2)o.oval(D(p*.192,.031,.07),.043,.142,.061,l);for(let p=0;p<(r?9:1);p++){const d=r?p*.36+.12:.41,_=D(.225*Math.cos(d),.188+.051*Math.sin(d),.235*Math.sin(d));for(let S=0;S<6;S++){const x=S*Bt/3,A=I(I(_,T(W,.031*Math.cos(x))),T(ge(d+Bt*.5),.031*Math.sin(x)));o.oval(A,.024,.024,.024,u,8)}o.oval(I(_,T(ge(d),.018)),.023,.023,.023,f)}if(r){const p=D(-.155,.173,.215);for(let d=0;d<10;d++){const _=Bt*d*.2,S=D(Math.cos(_),Math.sin(_),0);o.rod(I(p,T(S,.019)),I(p,T(S,.081)),.0175,k(d===3?16728436:16775659),12)}o.oval(I(p,T(Jt,.014)),.028,.028,.019,f)}}this.face=a("Face and hair",this.body),Te(this.face,T(W,.76));for(let p=-1;p<=1;p+=2){const d=D(p*.083,-.006,.197);o.oval(d,.025,.037,.016,k(2431273)),o.oval(D(d.x-.005,d.y+.012,d.z+.014),.007,.008,.004,Dn,8)}this.eyes=a("Eyes",this.face);const v=p=>D(.017*p,.0025*p*p,-39e-5*p*p);for(let p=-3;p<3;p++)o.rod(v(p),v(p+1),.0068,k(7155756),8);this.smile=a("Smile",this.face),Te(this.smile,D(0,-.119,.19));for(let p=0;p<2;p++){const d=(_,S,x)=>(o.oval(D(),x,.5,x,S),a(_,this.root));this.upper.push(d("Sleeve",h,.078)),this.lower.push(d("Cuff",this.her&&!r?c:h,.061)),this.thigh.push(d("Trouser",m,.092)),this.calf.push(d("Shin",m,.077)),o.oval(T(Jt,.042),.086,.072,.151,this.her?g:k(3351850)),this.shoes.push(a("Shoe",this.root)),o.oval(D(),.055,.073,.065,c),o.oval(D(.034,.01,.03),.025,.042,.035,c),this.hands.push(a("Hand",this.root))}}static segment(t,e,n){const i=nt(n,e);nn(t,T(I(e,n),.5),Xl(W,i)),t.scale.set(1,hi(i)+.065,1)}get handWorldPosU(){const t=new z;return this.hands[0].getWorldPosition(t),{x:t.x,y:t.y,z:-t.z}}get gripWorldPosU(){const t=new z,e=new z;return this.hands[0].getWorldPosition(t),this.hands[1].getWorldPosition(e),{x:(t.x+e.x)*.5,y:(t.y+e.y)*.5,z:-(t.z+e.z)*.5}}pose(t,e,n,i,r,o){const a=this.her?1:-1;Te(this.root,T(It,a*Ae(.663,.429,i))),ai(this.root,ue(0,-a*Ae(129,155,i),0));const c=this.her?0:e,l=t*2+(this.her?.7:0),h=nt(T(W,(this.her?.86:.93)-c*.458+.006*Math.sin(l)),T(Jt,.065*c));nn(this.body,h,ue(3*c+r*3,0,Math.sin(l)*.6)),ai(this.face,ue((this.her?4:-3)+r*10-c*22+Math.sin(l)*1.7,a*(17+Math.sin(l*.59)*3),a*3));const u=1-.96*Re(1-Math.abs(_s(t+(this.her?.5:0),3.2)-1.62)*14);this.eyes.scale.set(1,u,1),this.smile.scale.set(1,o?1+.64*Math.sin(t*17):1,1);for(let f=0;f<2;f++){const m=f===0?-1:1,g=D(.108*m,.078,.048*m);let v=D(.106*m,.48,.055);const p=qe(g,D(m*.117,.08,f===0?.37:-.49),c);v=qe(v,D(m*.113,f===0?.485:.1,f===0?.373:-.058),c),Te(this.shoes[f],p),Kn.segment(this.thigh[f],I(h,T(It,m*.104)),v),Kn.segment(this.calf[f],v,p);const d=I(I(h,T(It,m*(this.her?.196:.218))),T(W,.403));let _=I(nt(I(h,T(It,m*.29)),T(W,.129)),T(Jt,.079+.023*Math.cos(l)));const S=this.her?I(h,D(.066*m,.163,.266)):I(h,D(m*.063,.268+.137*c+.012*Math.sin(l),.462+.08*c));_=qe(_,S,n),(this.her&&m>0||!this.her&&m<0)&&(_=qe(_,D(a*.339,.944,.244),i));const x=I(T(I(d,_),.5),D(.054*m,-n*.166,-.063));Te(this.hands[f],_),Kn.segment(this.upper[f],d,x),Kn.segment(this.lower[f],x,_)}this.root.updateMatrixWorld(!0)}}class Wn{ctx=null;masterGain=null;plucks=[];grassSteps=[];woodSteps=[];stepIndex=0;cutBuf=null;windNode=null;riverGain=null;motorGain=null;motorNode=null;started=!1;beat=0;nextBar=0;nextChime=0;currentMotorVol=0;currentMotorPitch=1;currentRiverVol=0;static makeBuffer(t,e,n){const i=t.createBuffer(1,e,44100),r=i.getChannelData(0);for(let o=0;o<e;o++)r[o]=n(o/44100,o);return i}unlock(){if(this.started){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e,this.masterGain=e.createGain(),this.masterGain.gain.value=1,this.masterGain.connect(e.destination);const n=[293.66,329.63,370,440,493.88,587.33];this.plucks=n.map(p=>Wn.makeBuffer(e,66150,d=>{const _=Bt*2*p*d;return Math.min(1,d*170)*Math.exp(-d*4)*(Math.sin(_)*.48+Math.sin(2.008*_)*.115+Math.sin(_*3)*.052)}));let i=0,r=0;const o=Wn.makeBuffer(e,44100*9,p=>{i=Ae(i,Math.random()*2-1,.026),r=Ae(r,i,.038);const d=_s(p,4.5);let _=r*(.43+.19*Math.sin(p*Bt*4/9));return d<.43&&(_+=.015*Math.sin(2*Bt*(1910+675*d)*d)*Math.sin(Bt*d/.43)*Math.pow(Math.sin(Bt*d*5),2)),_}),a=e.createGain();a.gain.value=.44,a.connect(this.masterGain);const c=e.createBufferSource();c.buffer=o,c.loop=!0,c.connect(a),c.start(),this.windNode=c;let l=0,h=0;const u=Wn.makeBuffer(e,44100*6,(p,d)=>{const _=Math.random()*2-1;return l=Ae(l,_,.045),h=Ae(h,_,.29),(.64*l+.16*h)*(.88+.12*Math.sin(d*Bt*4/(44100*6)))});this.riverGain=e.createGain(),this.riverGain.gain.value=0,this.riverGain.connect(this.masterGain);const f=e.createBufferSource();f.buffer=u,f.loop=!0,f.connect(this.riverGain),f.start();const m=new Ti(135);this.grassSteps=Array.from({length:4},(p,d)=>{const _=new Ti(135+d*97);let S=0,x=0,A=0;const P=76+d*5,C=.068+d%2*.014,L=.032+d*.017;return Wn.makeBuffer(e,11500,w=>{const b=_.next01()*2-1;S=Ae(S,b,.28+d%3*.04),x=Ae(x,S,.14);const U=S-x,$=b-A;A=Ae(A,b,.55);const V=Math.min(1,w*180)*Math.exp(-36*w),J=Math.exp(-Math.pow((w-C)/.046,2)),et=Math.min(1,w*120)*Math.exp(-15*w),Y=.065*V*Math.sin(2*Bt*(P-28*w)*w),Z=U*(.48*et+.55*J),X=$*.16*J,at=.09*U*Math.exp(-Math.abs(w-L)*190);return(Y+Z+X+at)*.92})}),this.woodSteps=Array.from({length:2},(p,d)=>{const _=new Ti(419+d*61);let S=0;const x=d===0?148:162,A=d===0?268:292,P=d===0?445:488;return Wn.makeBuffer(e,7200,C=>{const L=_.next01()*2-1;S=Ae(S,L,.19);const b=Math.min(1,C*650)*(.42*Math.exp(-44*C)*Math.sin(2*Bt*x*C)+.24*Math.exp(-62*C)*Math.sin(2*Bt*A*C)+.12*Math.exp(-88*C)*Math.sin(2*Bt*P*C)),U=S*.16*Math.min(1,C*260)*Math.exp(-34*C);return b+U})}),this.cutBuf=Wn.makeBuffer(e,5750,p=>.52*(m.next01()*2-1)*(Math.exp(-144*p)+.6*Math.exp(-185*Math.abs(p-.047)))+.23*Math.sin(2*Bt*1630*p)*Math.exp(-71*p));const g=Wn.makeBuffer(e,44100,p=>{const d=2*Bt*p;return(.25*Math.sin(61*d)+.14*Math.sin(122*d+Math.sin(3*d))+.08*Math.sin(184*d)+.04*Math.sin(487*d))*(.8+.2*Math.sin(13*d))});this.motorGain=e.createGain(),this.motorGain.gain.value=0,this.motorGain.connect(this.masterGain);const v=e.createBufferSource();v.buffer=g,v.loop=!0,v.connect(this.motorGain),v.start(),this.motorNode=v,this.started=!0,this.nextBar=e.currentTime,e.state==="suspended"&&e.resume().catch(()=>{})}catch{}}playOneShot(t,e,n=1){if(!this.ctx||!this.masterGain||!t||this.ctx.state!=="running")return;const i=this.ctx.createBufferSource();i.buffer=t,i.playbackRate.value=n;const r=this.ctx.createGain();r.gain.value=e,i.connect(r),r.connect(this.masterGain),i.start()}stepSound(t,e,n=!1){if(e)return;const i=n?this.woodSteps:this.grassSteps;if(i.length===0)return;const r=this.stepIndex++%i.length,o=.04*Math.sin(t*5+r*1.7),a=(n?.96:.94)+(r%2===0?0:.05)+o,c=n?.22+.02*Math.abs(Math.cos(t*3)):.23+.03*Math.abs(Math.sin(t*4));this.playOneShot(i[r],c,a)}pluck(t,e,n,i){if(i)return;const r=A0(t,0,this.plucks.length-1);e&&n>=1&&n<=4&&this.playOneShot(this.cutBuf,n===1?.34:.14,1);const o=performance.now()/1e3;(!e||n<3||o>this.nextChime)&&(this.playOneShot(this.plucks[r],n>=1?.104:.28,1),this.nextChime=o+.43)}chord(t){if(!t)for(const e of[0,2,3,5])this.playOneShot(this.plucks[e],.19,1)}tick(t,e,n,i,r,o,a,c,l,h,u){if(!this.started||!this.ctx||!this.masterGain)return;const f=e||n;if(this.masterGain.gain.value=f?0:1,f||this.ctx.state!=="running")return;const m=i&&o>=3&&a&&!c,g=o===7?.065:o>=5?l?.22:.074:h<.18?.092:0;this.currentMotorVol=tl(this.currentMotorVol,m?g:0,t*.8);const v=o===7?2.75:o<5?1.84:l?1.1:.79;this.currentMotorPitch=Ae(this.currentMotorPitch,v,Re(t*9)),this.motorGain&&this.motorNode&&(this.motorGain.gain.value=this.currentMotorVol,this.motorNode.playbackRate.value=this.currentMotorPitch),this.currentRiverVol=tl(this.currentRiverVol,r?0:u*.46,t*.36),this.riverGain&&(this.riverGain.gain.value=this.currentRiverVol);const p=this.ctx.currentTime;if(this.nextBar>p)return;const d=[0,3,5,2,1,4,2,3];this.playOneShot(this.plucks[d[this.beat%8]],.27,.5),this.beat++,this.nextBar=p+(this.beat%4===0?4.7:1.8)}}function A0(s,t,e){return s<t?t:s>e?e:s}const Xr=new Map;let Ks=!1;const _n={recovering:!1,read(s){try{const t=window.localStorage.getItem(s);if(t!==null)return t}catch(t){Ks||(Ks=!0,console.warn("Cannot read localStorage meadow data.",t))}return Xr.get(s)??""},write(s,t){const e=t??"",n=this.read(s);Xr.set(s,e);try{return s==="OneFlower.valley.v7"&&e.length>0&&n.length>0&&!this.recovering&&(window.localStorage.setItem(s+".bak",n),Xr.set(s+".bak",n)),window.localStorage.setItem(s,e),s==="OneFlower.valley.v7"&&(this.recovering=!1),!0}catch(i){return Ks||(Ks=!0,console.warn("Cannot save meadow data to localStorage.",i)),!1}}};function ol(s){s.s=s.s+1831565813|0;let t=Math.imul(s.s^s.s>>>15,1|s.s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}class Le{static Side=11;static Count=Le.Side*Le.Side;static Duration=300;depth=new Float32Array(Le.Count);found=[!1,!1,!1];clues=[0,0,0];flower;elapsed=0;won=!1;get finished(){return this.won||this.elapsed>=Le.Duration}get blizzard(){return!this.finished&&this.elapsed%45>=33}get clueCount(){return(this.found[0]?1:0)+(this.found[1]?1:0)+(this.found[2]?1:0)}constructor(t){const e={s:t|0||123456789};this.flower=Math.floor(ol(e)*Le.Count);for(let n=0;n<3;n++){let i=0;do i=Math.floor(ol(e)*Le.Count);while(i===this.flower||n>0&&i===this.clues[0]||n>1&&i===this.clues[1]);this.clues[n]=i}this.depth.fill(1)}tick(t){if(this.finished||!Number.isFinite(t)||t<=0)return;let e=t;for(;e>0&&!this.finished;){const n=Math.min(.05,e);if(e-=n,this.blizzard)for(let i=0;i<Le.Count;i++)this.depth[i]=Math.min(1,this.depth[i]+n*.12);this.elapsed=Math.min(Le.Duration,this.elapsed+n)}}clear(t,e){this.finished||t<0||t>=Le.Count||!Number.isFinite(e)||e<=0||(this.depth[t]=Math.max(0,this.depth[t]-e*.8))}inspect(t){if(this.finished||t<0||t>=Le.Count||this.depth[t]>.04)return 0;for(let e=0;e<3;e++)if(t===this.clues[e]&&!this.found[e])return this.found[e]=!0,e+1;return t===this.flower&&this.clueCount===3?(this.won=!0,4):0}journal(t){if(!this.found[t])return`Buried letter ${t+1}: follow the compass direction below.`;const e=Math.trunc(this.flower/Le.Side),n=this.flower%Le.Side;return t===0?`Letter 1: her flower is in row ${e+1}. Rows count from south to north.`:t===1?`Letter 2: column ${n+1}. Columns count from west to east.`:"Letter 3: white petals, one pink. Clear the marked patch, release E, then tap E."}}function ri(s){const t=Math.max(0,Math.trunc(s));return t>=3600?`${Math.trunc(t/3600)}h ${String(Math.trunc(t/60%60)).padStart(2,"0")}m ${String(t%60).padStart(2,"0")}s`:`${Math.trunc(t/60)}:${String(t%60).padStart(2,"0")}`}const ie="#fff8e8",Me="#ffcf74",qr="#132b29",Yr="rgba(6, 19, 19, 0.83)",fs="rgba(12, 34, 46, 0.935)",ds="#102e2a",ps="#20473e",Xe="#b8d3bc",Yt="#e8b966",we="#ffe6bd";function ze(s){return"#"+s.toString(16).padStart(6,"0")}class al{stage;cb;tallyEl=null;toolsEl=null;progressEl=null;routeLabelEl=null;actionEl=null;directionEl=null;noteEl=null;shopPinEl=null;chapterEl=null;speakerEl=null;captionEl=null;continueHintEl=null;curtainEl=null;ringPromptEl=null;snowVeilEl=null;snowTimeEl=null;snowStatusEl=null;snowWeatherEl=null;compassNeedleEl=null;snowJournalEl=null;digFillEl=null;snowPromptEl=null;constructor(t,e){this.stage=t,this.cb=e,this.handleResize(),window.addEventListener("resize",()=>this.handleResize())}handleResize(){const t=Math.min(window.innerWidth/1600,window.innerHeight/900);this.stage.style.transform=`translate(-50%, -50%) scale(${t})`}node(t,e,n,i,r=this.stage){const o=document.createElement("div");return o.className="hud-node",o.style.position="absolute",o.style.left=`${t}px`,o.style.top=`${e}px`,o.style.width=`${n}px`,o.style.height=`${i}px`,o.style.boxSizing="border-box",r.appendChild(o),o}box(t,e,n,i,r){const o=this.node(t,e,n,i);return o.style.background=r,o}label(t,e,n,i,r,o,a,c=!1,l=!1,h=!1,u=!1,f=!1){const m=this.node(e,n,i,r);return m.className=`hud-node hud-text ${c?"hud-serif":"hud-sans"}${f?" hud-outline":""}`,m.style.fontSize=`${o}px`,m.style.color=a,m.style.display="flex",m.style.alignItems="center",m.style.justifyContent=l?"center":"flex-start",m.style.textAlign=l?"center":"left",m.style.fontWeight=h?"700":"400",m.style.fontStyle=u?"italic":"normal",m.style.whiteSpace="pre-wrap",m.textContent=t,m}ink(t,e,n,i,r,o,a,c=!1,l=!1,h=!1){const u=this.label(t,e,n,i,r,o,a,c,l,h);return u.style.overflow="hidden",u.style.lineHeight="1.12",u}inlay(t,e,n,i,r,o,a=1){this.box(t,e,n,i,o),this.box(t+a,e+a,n-2*a,i-2*a,r)}gem(t,e,n,i,r=45){const o=this.box(t-n/2,e-n/2,n,n,i);o.style.transformOrigin="center center",o.style.transform=`rotate(${r}deg)`}sprig(t,e,n){for(let i=0;i<2;i++){const r=t+n*(20+i*43),o=e+4*i,a=this.box(r-22.5,o-1,45,2,Yt);a.style.transformOrigin="center center",a.style.transform=`rotate(${-(i===0?9:-18)*n}deg)`}for(let i=0;i<4;i++)for(let r=-1;r<=1;r+=2){const o=t+n*(i*19+13),a=e+8*r+(i===3?4:0),c=this.box(o-7.5,a-3,15,6,i===3?Yt:Xe);c.style.transformOrigin="center center",c.style.transform=`rotate(${r*37*n}deg)`}this.gem(t+n*87,e+8,7,Yt)}blossom(t,e,n){for(let i=0;i<9;i++){const r=i*2*Bt/9,o=t+Math.sin(r)*n*.64,a=e-Math.cos(r)*n*.64,c=.37*n,l=n*.79,h=this.box(o-c/2,a-l/2,c,l,i===2?"#ee9083":ie);h.style.transformOrigin="center center",h.style.transform=`rotate(${i*40}deg)`}this.gem(t,e,.54*n,Yt)}mark(t,e){for(let n=0;n<8;n++){const o=this.box(t-2.5,e-23.04,5,18,Me);o.style.transformOrigin=`${5/2}px ${18*1.28}px`,o.style.transform=`rotate(${-45*n}deg)`}}printArt(t,e,n,i){const r=t%3,o=Math.trunc(t/3),a=this.node(e,n,i,i);a.style.overflow="hidden";const c=document.createElement("img");c.src="./HarvestIllustrations.png",c.alt="",c.draggable=!1,c.style.position="absolute",c.style.width="301%",c.style.height="301%",c.style.left=`${-r*100.5-.16}%`,c.style.top=`${-o*100.5-.16}%`,c.style.maxWidth="none",c.style.pointerEvents="none",a.appendChild(c)}button(t,e,n,i=!1,r=356,o=116){const a=this.box(o,e,r,60,i?Me:"rgba(41, 64, 59, 0.9)");a.className="hud-interactive hud-btn",a.style.pointerEvents="auto",a.style.cursor="pointer",a.setAttribute("role","button"),a.setAttribute("aria-label",t),a.addEventListener("click",c=>{c.stopPropagation(),n()}),this.box(o,e,3,60,Me),this.label(t,o+20,e,r-70,60,22,i?qr:ie,!1,!1,!0),this.label(">",o+r-47,e-3,34,60,34,i?qr:Me,!0,!0)}tap(t,e,n,i,r,o){const a=this.node(e,n,i,r);a.className="hud-interactive shop-tap",a.style.pointerEvents="auto",a.style.cursor="pointer",a.setAttribute("role","button"),a.setAttribute("aria-label",t),a.addEventListener("click",c=>{c.stopPropagation(),o()})}trade(t,e,n,i,r,o){this.inlay(e,n,i,53,r?Yt:ps,r?we:ze(4682339),1.5),this.ink(t,e+8,n,i-16,52,21,r?ds:Xe,!1,!0,!0),r&&o&&this.tap(t,e,n,i,53,o)}rebuild(t,e,n,i,r,o,a,c,l,h,u,f,m,g,v){if(this.stage.innerHTML="",this.tallyEl=this.toolsEl=this.progressEl=this.routeLabelEl=null,this.actionEl=this.directionEl=this.noteEl=this.shopPinEl=null,this.chapterEl=this.speakerEl=this.captionEl=this.continueHintEl=null,this.curtainEl=this.ringPromptEl=null,this.snowVeilEl=this.snowTimeEl=this.snowStatusEl=this.snowWeatherEl=null,this.compassNeedleEl=this.snowJournalEl=this.digFillEl=this.snowPromptEl=null,t==="Snow"||t==="SnowPause"||t==="SnowEnd"){this.renderSnowOverlay(t,g,f);return}if(t==="Story"){if(l){h&&(this.ringPromptEl=this.label("[ E ]   Ask Mira to marry you",440,772,720,76,32,ie,!0,!0,!1,!1,!0),this.ringPromptEl.style.display=u?"flex":"none",this.tap("Ask Mira to marry you",440,772,720,76,()=>this.cb.onAdvanceStory()));const x=this.label("Esc   Skip",1403,23,165,38,17,ie,!1,!0,!1,!1,!0);x.style.pointerEvents="auto",x.style.cursor="pointer",x.addEventListener("click",A=>{A.stopPropagation(),this.cb.onSkipStory()});return}this.box(-1600,-1700,4800,1770,"#05090c"),this.box(-1600,740,4800,1950,"rgba(5, 10, 11, 0.97)"),this.box(670,740,260,2,Me),this.chapterEl=this.label("",60,10,1140,48,19,Me);const _=this.label("ESC    Skip scene",1310,10,260,48,19,ie,!1,!0);_.style.pointerEvents="auto",_.style.cursor="pointer",_.addEventListener("click",x=>{x.stopPropagation(),this.cb.onSkipStory()}),this.speakerEl=this.label("",250,747,1100,38,20,Me,!1,!0),this.captionEl=this.label("",80,780,1440,64,31,ie,!0,!0),this.continueHintEl=this.label("",220,847,1160,38,18,Me,!1,!0),this.curtainEl=this.box(-1600,-1700,4800,4400,"rgba(0,0,0,0)");const S=this.node(-1600,70,4800,830);S.className="hud-interactive",S.addEventListener("click",x=>{x.stopPropagation(),this.cb.onAdvanceStory()});return}if(t==="Walk"){this.box(42,38,420,96,Yr),this.mark(80,80),this.tallyEl=this.ink("",119,46,328,42,26,ie,!0),this.toolsEl=this.label("",119,86,335,34,18,Me),this.progressEl=this.box(42,131,0,3,Me),this.box(495,38,610,52,Yr),this.routeLabelEl=this.ink("",498,38,604,52,23,ie,!0,!0),this.box(1138,38,420,52,Yr),this.label("Tab   Flower shop      M   Map      Esc   Pause",1138,38,420,52,18,ie,!1,!0),this.box(797,447,6,6,ie),this.actionEl=this.label("",486,475,628,48,21,ie,!1,!0,!1,!1,!0),this.box(357,756,886,101,"rgba(5, 17, 14, 0.83)"),this.directionEl=this.label("",364,764,872,42,23,Me,!1,!0),this.noteEl=this.label("",364,807,872,35,19,ie,!1,!0),this.shopPinEl=this.label("FLOWER SHOP",0,0,174,36,16,ie,!1,!0,!1,!1,!0),this.shopPinEl.style.display="none";return}if(t==="Shop"){this.renderMarket(e,o,a,c);return}this.box(-1100,-1e3,1100,3e3,"rgba(3, 12, 11, 0.95)");const p=this.box(0,-1e3,t==="Title"?1320:1510,3e3,"transparent");if(p.style.background="linear-gradient(to right, rgba(3, 12, 11, 0.97) 0%, rgba(3, 12, 11, 0) 100%)",t==="Title"){this.box(0,-1e3,460,3e3,"rgba(4, 18, 14, 0.38)");const _=this.box(460,-1e3,330,3e3,"transparent");_.style.background="linear-gradient(to right, rgba(4, 18, 14, 0.38) 0%, rgba(4, 18, 14, 0) 100%)",this.box(62,52,1,795,Yt),this.gem(62,52,11,Yt),this.gem(62,847,11,Yt),this.blossom(132,101,25),this.sprig(542,102,1)}else this.mark(138,102);if(this.box(183,101,55,2,Me),this.label(t==="Title"?"P R O M I S E    V A L L E Y":"J U S T   O N E   F L O W E R",259,80,520,45,16,Me),t==="Title"){this.label("Just One",110,177,700,129,115,ie,!0),this.label("Flower",103,281,720,167,149,Me,!0,!1,!1,!0),this.label("Ten million flowers. She asked for one.",118,468,650,58,28,we,!0),this.button(n?"Continue":"Begin",580,()=>this.cb.onBegin(),!0),this.button("Snow Surprise    [N]",654,()=>this.cb.onStartSnow(),!1),this.button(i?"Sound off":"Sound on",728,()=>this.cb.onToggleMute(),!1,230),this.button("Quit",728,()=>this.cb.onQuit(),!1,170,360),this.ink("v1.0.0",126,805,156,34,17,Xe);const _=n?`${Nt.Gear[e.stage]}    /    ${pe(e.valleyPicked)} picked`:"A story about a promise made by the river";this.label(_,118,523,750,38,20,Xe),f.valleys>0&&(this.button("Replay wedding",580,()=>this.cb.onReplayEnding(!0),!1,256,490),this.label(`Valley best    ${ri(f.fastestValley)}`,490,638,420,55,20,we)),f.winters>0&&this.label(`Winter best    ${ri(f.fastestSnow)}`,490,684,420,50,20,we),m&&this.label(m,326,802,960,39,18,we);return}const d=t==="Pause"?"Take a breath":t==="End"?"For you.":t==="Restart"?"Start again?":"Her messages";if(this.label(d,110,168,770,108,81,ie,!0),t==="Pause")this.label(`WASD   Move      Shift   Run      E   Pick      Q   Progress
Tab   Shop      M   Map and note      Esc   Resume`,116,296,715,85,22,ie),this.button("Resume",420,()=>this.cb.onSetMode("Walk"),!0),this.button(i?"Sound off":"Sound on",495,()=>this.cb.onToggleMute()),this.button(r?"Head bob off":"Head bob on",570,()=>this.cb.onToggleBob()),this.button("New game",645,()=>this.cb.onSetMode("Restart")),this.button("Save and quit",720,()=>this.cb.onQuit()),this.button("Save and return to title",720,()=>this.cb.onMainMenu(),!1,333,493),m&&this.label(m,116,802,900,50,21,Me);else if(t==="Letters"){this.label("M I R A     /     T H E   P R E S S E D   D A I S Y",116,308,700,45,19,Me);const _=this.label(`It had one pink petal. The others were white.
I saved a page for the next one.`,116,362,726,92,28,ie,!0);_.style.alignItems="flex-start",this.label("Clear the valley, then press G to find her daisy. Pick it by hand.",116,518,672,74,21,Me),this.button("Replay opening",612,()=>this.cb.onReplayOpening()),this.button("Return to field",687,()=>this.cb.onSetMode("Walk"),!0),v&&this.renderMapPage(e,v)}else if(t==="End"){this.label(`${pe(e.valleyPicked+1)} flowers picked    /    ${ri(Math.max(1,Math.ceil(e.elapsed)))}`,116,308,700,66,23,Me),this.label("I only asked for one.",116,417,675,66,42,ie,!0),this.label("Mira pressed the daisy beside the first one.",116,498,710,76,28,ie,!0),this.button("Replay the ending",614,()=>this.cb.onReplayEnding(!1)),this.button("Play again",689,()=>this.cb.onResetPlot(),!0);const _=`Best time    ${ri(f.fastestValley)}     /     ${f.valleys} completed`;this.label(_,117,371,758,40,21,we),this.button("Title screen",762,()=>this.cb.onMainMenu(),!1,204,116),this.button("Quit",762,()=>this.cb.onQuit(),!1,139,333)}else this.label("This replaces your saved meadow.",116,340,660,65,28,ie,!0),this.button("Keep playing",486,()=>this.cb.onSetMode("Walk"),!0),this.button("Start over",564,()=>this.cb.onResetPlot())}renderMapPage(t,e){const n=j.Across,i=904,r=188,o=497;this.box(867,83,571,751,"rgba(6, 22, 21, 0.965)"),this.box(882,99,541,2,Yt),this.box(882,815,541,2,Yt),this.label("P R O M I S E    V A L L E Y",i,111,373,55,18,Yt),this.label("N   ^",1305,111,94,55,21,ie,!1,!0),this.box(i-3,r-3,o+6,o+6,Yt);const a=document.createElement("canvas");a.width=n,a.height=n,a.style.position="absolute",a.style.left=`${i}px`,a.style.top=`${r}px`,a.style.width=`${o}px`,a.style.height=`${o}px`,a.style.imageRendering="pixelated";const c=a.getContext("2d");if(c){const u=c.createImageData(n,n);u.data.set(e.pixels),c.putImageData(u,0,0)}this.stage.appendChild(a);const l=(u,f,m,g)=>{const v=Re((u+800)/1600),p=Re((800-f)/1600);this.gem(i+o*v,r+o*p,g+5,qr),this.gem(i+o*v,r+o*p,g,m)};e.ready&&l(e.daisyX,e.daisyZ,"#ff82b1",16),l(e.playerX,e.playerZ,Me,10),this.gem(922,724,8,Me),this.label("You",943,703,80,42,20,ie),this.box(1018,716,16,16,ze(4092256)),this.label("Flowers",1047,703,140,42,20,ie),this.box(1170,716,16,16,ze(10453069)),this.label("Cleared",1200,703,160,42,20,ie);const h=t.ready?"One daisy left":`${(Math.floor(t.valleyPicked/1e4)/10).toFixed(1)}% cleared`;this.label(`${h}    /    ${ri(Math.trunc(t.elapsed))}`,i,752,o,44,24,we,!0,!0),this.label(`${pe(t.valleyPicked)} picked    /    ${pe(t.sold)} sold    /    ${pe(t.bonus)} bonus coins`,117,463,720,47,22,Xe)}renderSnowOverlay(t,e,n){if(t==="Snow"){this.snowVeilEl=this.box(-1e3,-1e3,3600,2900,"rgba(179, 217, 255, 0)"),this.inlay(44,35,330,104,fs,Yt),this.label("S N O W    S U R P R I S E",66,43,290,31,14,we),this.snowTimeEl=this.ink("",63,72,295,54,36,ie,!0),this.inlay(524,35,552,100,fs,Yt),this.snowStatusEl=this.ink("",632,39,424,55,25,ie,!0),this.snowWeatherEl=this.ink("",632,92,425,32,18,Xe);const o=this.node(578,85,0,0);o.style.transformOrigin="0px 0px",this.compassNeedleEl=o;const a=this.node(-2,-33.5,4,37,o);a.style.background=Yt;const c=this.node(-7.5,-25.5,15,15,o);c.style.background=Me,c.style.transformOrigin="center center",c.style.transform="rotate(45deg)",this.inlay(1178,35,380,104,fs,Yt),this.snowJournalEl=this.ink("",1200,42,335,87,21,ie),this.box(797,447,6,6,Me),this.box(435,730,730,154,fs),this.box(435,730,730,5,ps),this.digFillEl=this.box(435,730,0,5,Me),this.snowPromptEl=this.ink("",453,739,694,95,23,ie,!1,!0),this.ink("WASD   Move      Shift   Run      E   Dig / collect      Esc   Pause",435,838,730,38,19,we,!1,!0);return}this.box(-1200,-1e3,4300,3e3,"rgba(5, 15, 26, 0.69)"),this.inlay(278,105,1044,690,fs,Yt,2),this.blossom(800,180,25);const i=t==="SnowPause"?"Winter interlude":e.won?"One flower survived.":"The garden fell asleep.";this.ink(i,305,222,990,102,58,ie,!0,!0);const r=t==="SnowPause"?`Follow the golden compass to three letters, then find Mira’s daisy.
Hold E or click to dig. Release and tap again to collect.
Blizzards refill cleared patches. Your letters stay safe.`:e.won?`A white daisy with a single pink petal, even in winter.
Your time   ${ri(Math.ceil(e.elapsed))}     /     Personal best   ${ri(n.fastestSnow)}`:`Time’s up. You collected ${e.clueCount} of 3 letters.
Start a new garden to try again.`;this.ink(r,342,310,916,149,26,we,!1,!0),t==="SnowPause"&&this.button("Resume",477,()=>this.cb.onSetMode("Snow"),!0,384,608),this.button("New winter run",559,()=>this.cb.onStartSnow(),t==="SnowEnd",384,608),this.button("Return to title",641,()=>this.cb.onLeaveSnow(),!1,384,608)}levelValue(t,e,n){const i=t.stage;return e===0?`${pe(Math.trunc(Nt.Storage[i]*(2+n)/2))} flowers`:e===3?`+${10*n}% travel speed`:i===7?e===1?`+${pe(Nt.SpeedRate*n)} flowers/s`:`+${pe(Nt.RangeRate*n)} flowers/s`:e===1?`${((1+.15*n)/Nt.Beat[i]).toFixed(1)} cuts/s`:`${(Nt.Reach[i]*(1+.12*n)).toFixed(1)} m reach`}renderMarket(t,e,n,i){this.box(-1600,-1500,4800,3900,"rgba(5, 11, 10, 0.68)"),this.inlay(52,34,1496,832,ds,Yt,2),this.inlay(62,44,1476,812,ds,ze(8744262));for(const l of[62,1538])for(const h of[44,856])this.gem(l,h,15,Yt),this.gem(l,h,8,ds);this.blossom(124,100,31),this.ink("Flower Shop",174,57,410,78,54,we,!0),this.ink("P R O M I S E    V A L L E Y",605,77,390,43,18,Yt,!1,!0),this.sprig(615,96,-1),this.sprig(985,96,1),this.inlay(1123,71,200,55,ps,ze(9993287)),this.gem(1155,98,19,Yt),this.gem(1155,98,11,ze(11299364)),this.gem(1155,98,5,we),this.ink(pe(t.credit),1180,70,133,55,25,we,!0),this.inlay(1340,71,164,55,ds,ze(9993287)),this.ink("Return  [Tab]",1340,70,164,55,19,ie,!1,!0),this.tap("Return to field",1340,71,164,55,()=>this.cb.onSetMode("Walk"));const r=["Equipment","Upgrades","Sell flowers"];for(let l=0;l<3;l++){const h=98+l*315,u=l===e;this.box(h,153,304,61,ze(u?3430473:1653556)),this.box(h,211,304,3,u?Yt:ze(4810327)),this.printArt(l===0?1:l===1?t.stage:8,h+16,162,41),this.ink(r[l],h+72,152,190,60,24,u?we:Xe,!0),this.ink(String(l+1),h+255,153,37,59,17,u?Yt:Xe,!1,!0),this.tap(r[l],h,153,304,61,()=>this.cb.onShopTab(l))}if(this.box(1055,155,1,660,ze(8875848)),e===0)for(let l=0;l<8;l++){const h=98+l%4*236,u=232+Math.trunc(l/4)*240,f=l===n,m=l<=t.stage,g=f?Yt:ze(4481879);this.inlay(h,u,224,229,ze(f?3365704:1652785),g,f?3:1),this.inlay(h+36,u+10,152,152,we,f?Yt:ze(13675383),2),this.printArt(l,h+38,u+12,148),f&&(this.gem(h+13,u+15,10,Yt),this.gem(h+211,u+15,10,Yt)),this.ink(Nt.Gear[l],h+4,u+164,216,32,l===6?17:21,ie,!0,!0);const v=l===t.stage?"Equipped":m?"Owned":`${l>t.stage+1?"Locked   ·   ":""}${pe(Nt.Cost[l-1])} coins`;this.ink(v,h+6,u+195,212,27,17,m?Xe:Yt,!1,!0),this.tap(Nt.Gear[l],h,u,224,229,()=>this.cb.onSelectTool(l))}else if(e===1){const l=["Basket capacity",t.stage===7?"Rotor speed":"Harvest speed",t.stage===7?"Scan range":"Cutting reach",t.stage>=5?"Travel speed":"Walking speed"];for(let h=0;h<4;h++){const u=t.rank(h),f=Nt.price(t.stage,u),m=235+h*120;this.inlay(98,m,932,108,ps,ze(5337955)),this.printArt(h===0?8:h===3?5:t.stage,110,m+12,84),this.ink(l[h],215,m+9,310,44,27,we,!0);const g=this.levelValue(t,h,u)+(u<2?`    >    ${this.levelValue(t,h,u+1)}`:"");this.ink(g,215,m+54,475,36,19,Xe);for(let v=0;v<3;v++)this.box(532+46*v,m+26,39,8,v<=u?Yt:ze(1058337));this.trade(u===2?"Fully upgraded":`${pe(f)} coins   ·   +1`,714,m+27,294,u<2&&t.credit>=f,()=>this.cb.onFit(h))}}else this.printArt(8,110,267,387),this.ink("Today's harvest",530,253,490,70,43,we,!0),this.ink("Flowers sold",532,351,230,45,21,Xe),this.ink(pe(t.sold),776,351,246,45,26,we,!0),this.ink("Golden bonuses",532,405,230,45,21,Xe),this.ink(`${pe(t.bonus)} coins`,776,405,246,45,25,Yt,!0),this.ink("Flowers left",532,459,230,45,21,Xe),this.ink(pe(j.Total-t.valleyPicked),776,459,246,45,25,we,!0),this.box(531,531,463,1,Yt),this.ink("Look for gold sparks. A hidden golden flower pays up to 20 extra coins when picked.",531,554,460,100,22,ie);const o=e===0?n:e===1?t.stage:8,a=1080,c=o===8?"F L O W E R   E X C H A N G E":o===t.stage?"E Q U I P P E D":o<t.stage?"C O L L E C T I O N":o===t.stage+1?"N E X T   T O O L":"L O C K E D";if(this.ink(c,a,154,422,44,16,Yt,!1,!0),this.sprig(1184,210,-1),this.sprig(1398,210,1),this.blossom(1291,209,13),this.inlay(1146,235,290,290,we,Yt,3),this.printArt(o,1149,238,284),this.ink(o===8?"Your basket":Nt.Gear[o],a,533,422,54,34,we,!0,!0),this.ink(o===8?"Mira's daisy stays with you.":Nt.Benefit[o],a+14,590,394,58,20,ie,!1,!0),o===8)this.ink(`${pe(t.basket)} flowers ready to sell`,a,658,422,43,22,Yt,!1,!0),this.trade("Sell all   [S]",a,740,422,t.basket>0,()=>this.cb.onSell());else{const l=o===7?`${pe(o===t.stage?t.fleetRate:Nt.BaseFleetRate)} flowers / second`:`${pe(o===t.stage?t.capacity:Nt.Storage[o])} capacity    ·    ${(o===t.stage?t.distance:Nt.Reach[o]).toFixed(1)} m reach`;if(this.ink(l,a,654,422,42,21,Xe,!1,!0),o===t.stage)this.ink(`Tool level ${1+t.rank(0)+t.rank(1)+t.rank(2)+t.rank(3)} / 9`,a,696,422,32,18,Yt,!1,!0),e===1?this.trade("Browse equipment",a,749,422,!0,()=>this.cb.onShopTab(0)):this.trade("Upgrade tool   [Enter]",a,749,422,!0,()=>this.cb.onShopTab(1));else if(o<t.stage)this.trade("Already owned",a,749,422,!1);else if(o>t.stage+1)this.trade(`Requires ${Nt.Gear[o-1]}`,a,749,422,!1);else{const h=t.next-t.credit;this.box(a+9,706,404,5,ps),this.box(a+9,706,404*Re(t.credit/t.next),5,Yt);const u=h>0?t.basket>=h?"Sell flowers to unlock":`${pe(h)} more coins`:`Buy   ${pe(t.next)}   [Enter]`;this.trade(u,a,749,422,h<=0,()=>this.cb.onBuy())}}this.box(98,720,932,1,ze(8875848)),this.printArt(8,98,744,72),this.ink(`${pe(t.basket)} / ${pe(t.capacity)} flowers`,190,738,515,42,26,we,!0),this.ink(i.length>0?i:"One coin per flower",190,780,527,34,19,Xe),this.trade(t.basket>0?`Sell all   +${pe(t.basket)}   [S]`:"Empty basket",723,753,307,t.basket>0,()=>this.cb.onSell())}paintWalk(t){const{plot:e}=t,n=e.stage;this.tallyEl&&(this.tallyEl.textContent=`${pe(e.basket)} / ${pe(e.capacity)} in basket`),this.toolsEl&&(this.toolsEl.textContent=`${pe(e.credit)} coins    /    ${n===7?"Drone fleet":pe(e.next)+" next"}`),this.progressEl&&(this.progressEl.style.width=`${420*(e.basket/e.capacity)}px`),this.routeLabelEl&&(this.routeLabelEl.textContent=`${e.ready?"1 flower left":pe(j.Total-e.valleyPicked)+" flowers left"}     /     ${Nt.Gear[n]}`),this.actionEl&&(this.actionEl.textContent=e.space===0&&!e.ready?"":t.target===t.fieldTarget?"[ E ]   Pick Mira's daisy by hand":t.showNotice?`+${t.lastHaul}   to basket`:t.target<0?"":n===0?"[ E ]   Pick flower":"Hold E   Harvest"),this.shopPinEl&&(t.shopPinVisible?(this.shopPinEl.style.display="flex",this.shopPinEl.style.left=`${t.shopPinX-87}px`,this.shopPinEl.style.top=`${t.shopPinY-18}px`):this.shopPinEl.style.display="none"),this.directionEl&&(this.directionEl.textContent=e.ready?t.distanceToDaisy<4?"Look down and tap E on the pink-petalled daisy":t.hintActive?`${t.bearingText}    /    ${Math.round(t.distanceToDaisy)} m to Mira's daisy`:"Only Mira's daisy remains!    G   Follow the scout":e.space===0?"Basket full    /    Tab   Visit the flower shop and sell":t.nearShop?"F   Enter flower shop":n===7?t.priorityRemaining>0?`Priority sweep    +35%    /    ${Math.ceil(t.priorityRemaining)}s left`:"Drones gathering    /    Right click for a priority sweep":t.soldReady<=e.basket?"Tab   Visit the shop for your next tool":"Clear the valley to reveal Mira's daisy"),this.noteEl&&(this.noteEl.textContent=t.showToast?t.toastText:e.ready?"Pick her flower by hand.    Q   Locate":n===5||n===6?`Space   Auto ${t.autoBar?"on":"off"}${n===5?`       R   ${t.twin?"Two rows":"One row"}`:"       Six rows"}      Shift   Drive faster      Q   Progress`:n===7?`${pe(e.fleetRate)} flowers/s    /    C   Auto-sell ${t.couriers?"on":"off"}    /    P   Boost    /    M   Map`:"WASD   Move     Shift   Run     Hold E or left click   Pick     Q   Progress")}paintSnow(t){const{snowRun:e}=t,n=Math.ceil(Le.Duration-e.elapsed);this.snowTimeEl&&(this.snowTimeEl.textContent=`${ri(n)}     /     ${e.clueCount} of 3`),this.compassNeedleEl&&(this.compassNeedleEl.style.transform=`rotate(${t.angleDeg}deg)`);const i=e.clues.indexOf(t.goal),r=e.clueCount===3?"Mira's daisy":`Letter ${i+1}`,o=t.distance<1.55?"Look down":`${t.bearingText}   ${Math.round(t.distance)} m`;if(this.snowStatusEl&&(this.snowStatusEl.textContent=t.showMessage?t.winterMessage:`${r}    /    ${o}`),this.snowWeatherEl&&(this.snowWeatherEl.textContent=e.blizzard?`Blizzard   /   Snow returning for ${Math.ceil(45-e.elapsed%45)}s`:`Next blizzard in ${Math.ceil(33-e.elapsed%45)}s`,this.snowWeatherEl.style.color=e.blizzard?Me:Xe),this.snowJournalEl){const c=e.found[0]?String(Math.trunc(e.flower/11)+1):"?",l=e.found[1]?String(e.flower%11+1):"?";this.snowJournalEl.textContent=`Row   ${c}       Column   ${l}
${e.found[2]?"White daisy, one pink petal":"Follow the compass to a letter."}`}let a="Look down at a patch to dig.";if(t.snowAim>=0){const c=e.depth[t.snowAim]<=.04,l=e.clues.indexOf(t.snowAim),h=l>=0&&!e.found[l],u=`Row ${Math.trunc(t.snowAim/11)+1}    /    Column ${t.snowAim%11+1}`,f=c?h?"Letter uncovered! Release, then tap E to read.":t.snowAim!==e.flower?"Empty patch. Follow the compass.":e.clueCount<3?"Mira’s daisy! Find all three letters first.":"Release, then tap E to pick the daisy.":"Hold E or left click to clear snow";a=`${u}${t.snowAim===t.goal?"    /    On target":""}
${f}`}if(this.digFillEl){const c=t.snowAim<0?0:e.depth[t.snowAim]<=.04?1:1-e.depth[t.snowAim];this.digFillEl.style.width=`${730*c}px`}this.snowPromptEl&&(this.snowPromptEl.textContent=a),this.snowVeilEl&&(this.snowVeilEl.style.background=`rgba(179, 217, 255, ${e.blizzard?.19:.025})`)}writeStoryLine(t,e,n,i){this.chapterEl&&(this.chapterEl.textContent=t==="Request"?"I     /     SUMMER MEADOW":t==="Proposal"?"II     /     AT SUNSET":"III     /     THE WEDDING"),this.speakerEl&&(this.speakerEl.textContent=e.toUpperCase()),this.captionEl&&(this.captionEl.textContent=i===0?"[ E ]   Ask Mira to marry you":n),this.continueHintEl&&(this.continueHintEl.textContent=i===0?"Enter or click to ask":"Enter or click to continue")}setStoryFade(t){this.curtainEl&&(this.curtainEl.style.background=`rgba(9, 11, 13, ${Re(t)})`)}setRingPromptVisible(t){this.ringPromptEl&&(this.ringPromptEl.style.display=t?"flex":"none")}static buildSurveyColors(t,e){const n=j.Across,i=new Uint8ClampedArray(n*n*4),r=k(10453069),o=k(13284969),a=k(4092256),c=k(5804184);for(let l=0;l<n*n;l++){const h=l%n,u=Math.trunc(l/n),f=j.center(l),m=e(l),g=t(f.x,f.z)?c:m<1?r:m<365?Se(o,a,m/400):a,p=((n-1-u)*n+h)*4;i[p]=Math.round(g.r*255),i[p+1]=Math.round(g.g*255),i[p+2]=Math.round(g.b*255),i[p+3]=255}return i}}const ms="OneFlower.valley.v7",ll="OneFlower.keepsake",oi=1600,cl=3,gs={Request:[{voice:"Mira",text:"Remember the daisy you tucked in my book on our first date?",seconds:4.7},{voice:"Dev",text:"The one I sat on?",seconds:2.9},{voice:"Mira",text:"I pressed it between the pages. It still has that one pink petal.",seconds:4.7},{voice:"Mira",text:"Bring me another one when you come back. Just one.",seconds:4.3},{voice:"Dev",text:"I'll look in the meadow by the river.",seconds:4.6},{voice:"Dev",text:"Meet me here at sunset. I have a question for you, too.",seconds:4.3}],Proposal:[{voice:"Dev",text:"Ten million flowers. I found the one you meant.",seconds:4.1},{voice:"Mira",text:"Dev, where did the whole bouquet come from?",seconds:3.5},{voice:"Dev",text:"I wanted you to see the colours of the valley.",seconds:3.7},{voice:"Mira",text:"I only asked for one.",seconds:3},{voice:"Dev",text:"There's one more thing.",seconds:3.1},{voice:"",text:"",seconds:0},{voice:"Dev",text:"Mira, will you marry me?",seconds:3.6},{voice:"Mira",text:"Yes. And next time, I'm coming with you.",seconds:4.8}],Wedding:[{voice:"Mira",text:"Look what I put in my hair.",seconds:3.2},{voice:"Dev",text:"One pink petal.",seconds:3},{voice:"Mira",text:"I saved a page in the book for today.",seconds:4.6}]};class Yi{canvas;filmLayer;filmVideo;hud;audio=new Wn;renderer;scene;camera;composer;shared;mat;skyMat;shadowMat;shadowTarget;shadowCam;waterTarget;mirrorCam;worldRoot=new $n;skyMesh;field;mode="Title";plot;hasSave=!1;muted=!1;still=!1;pos=D(0,0,-9);yaw=0;pitch=11;cool=0;clock=0;bob=0;evening=.18;lastEvening=-1;saveIn=5;toast="";toastUntil=0;target=-1;twin=!0;autoBar=!1;harvestCarry=0;priorityUntil=0;hintUntil=0;cutTime=-10;noticeUntil=0;lastHaul=0;footPhase=0;reelPhase=0;shopTab=0;selectedTool=1;receipt="";drones=[];droneJobs=[-1,-1,-1];droneNext=[0,0,0];anchor=D();cursor=0;pollen;bouquet;tool=null;rotor=null;fingers=[];sparks=[];sparkIndex=0;flying=[];insects=[];wings=[];storyBeat="Request";replayEnding=!1;stageGroup=null;casualGroup=null;formalGroup=null;arch=null;ring=null;petalsGroup=null;devFig=null;miraFig=null;groomFig=null;brideFig=null;line=0;shotTime=0;storyTime=0;playingFilm=!1;waitingForAnswer=!1;asked=!1;filmStartedPlaying=!1;keys=new Set;keysPressed=new Set;mouseLeftHeld=!1;mouseLeftPressed=!1;mouseRightPressed=!1;mouseDeltaX=0;mouseDeltaY=0;isPointerLocked=!1;dragLookActive=!1;focused=!0;startTime=performance.now()/1e3;lastFrame=performance.now();riverVisible=!1;rafId=0;records={valleys:0,winters:0,fastestValley:0,fastestSnow:0};couriers=!1;fromTitle=!1;lastPercent=-1;titleWarning="";snowRun=null;snowRoot=null;snowCaps=[];snowLetters=[];snowFlower=null;snowMarker=null;snowyCursor=null;snowflakes=null;valleyPos=D(0,0,-9);valleyYaw=0;valleyPitch=11;snowAim=-1;digging=-1;winterMessageUntil=0;winterMessage="";closingSnow=!1;get inStory(){return this.mode==="Story"}get inSnow(){return this.mode==="Snow"||this.mode==="SnowPause"||this.mode==="SnowEnd"}get finaleFilm(){return this.playingFilm&&this.storyBeat!=="Request"}get soldReady(){return this.plot.stage<Nt.MaxStage?this.plot.next-this.plot.credit:0}get counterPos(){return E.feet(E.Stall)}get shopEye(){return I(this.counterPos,D(-1.6,1.86,-6.1))}get forward(){return en(ue(0,this.yaw,0),Jt)}get towardFlower(){const t=nt(this.field.daisy,this.pos);return D(t.x,0,t.z)}get nearShop(){return Fe(nt(this.pos,E.Stall))<26}nowSec(){return performance.now()/1e3-this.startTime}static heading(t){return Math.atan2(t.x,t.z)*d0}bearing(t){const e=Qa(this.yaw,Yi.heading(t));return Math.abs(e)<12?"Ahead":Math.abs(e)>160?"Behind":e>0?"Turn right":"Turn left"}constructor(t,e,n,i){this.canvas=t,this.filmLayer=n,this.filmVideo=i,this.renderer=new r0({canvas:t,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.autoClear=!0,this.renderer.outputColorSpace=Ri,this.scene=new ph,this.scene.add(this.worldRoot),this.camera=new dn(62,window.innerWidth/Math.max(1,window.innerHeight),.04,1450),this.camera.layers.enable(0),this.camera.layers.enable(4),this.shadowTarget=new cn(2048,2048,{minFilter:Ze,magFilter:Ze,format:on,type:In,depthBuffer:!0,stencilBuffer:!1}),this.shadowCam=new $o(-54,54,54,-54,1,220),this.shadowCam.layers.set(3),this.waterTarget=new cn(640,360,{minFilter:Sn,magFilter:Sn,wrapS:Xn,wrapT:Xn,format:on,type:Cn,depthBuffer:!0}),this.mirrorCam=new dn(62,16/9,.12,1450),this.mirrorCam.layers.set(0),this.shared=w0(),this.shared.uRiverMirror.value=this.waterTarget.texture,this.shared.uShadowMap.value=this.shadowTarget.texture,this.shared.uShadowAvailable.value=1,this.shared.uResolution.value.set(window.innerWidth*this.renderer.getPixelRatio(),window.innerHeight*this.renderer.getPixelRatio()),this.mat=rl(this.shared,!1),this.skyMat=rl(this.shared,!0),this.shadowMat=T0(this.shared);const r=new cn(window.innerWidth,window.innerHeight,{type:Cn,format:on,depthBuffer:!0});this.composer=new h0(this.renderer,r),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.composer.setSize(window.innerWidth,window.innerHeight),this.composer.addPass(new u0(this.scene,this.camera));const o=new is(new Xt(window.innerWidth,window.innerHeight),.34,.4,1.07);this.composer.addPass(o),this.composer.addPass(new Wl(E0));const a=new Yo(1,32,24);this.skyMesh=new an(a,this.skyMat),this.skyMesh.name="Evening clouds",this.skyMesh.scale.setScalar(1310),this.skyMesh.renderOrder=-10,this.skyMesh.frustumCulled=!1,this.skyMesh.layers.set(0),this.scene.add(this.skyMesh),E.make(this.worldRoot,this.mat,this.shadowMat),this.field=new j(this.worldRoot,this.mat,this.shadowMat),this.atmosphere(),this.makeButterflies(),this.makeCounter(),this.hud=new al(e,{onBegin:()=>this.begin(),onSetMode:c=>this.setMode(c),onMainMenu:()=>this.mainMenu(),onToggleMute:()=>this.toggleMute(),onToggleBob:()=>this.toggleBob(),onQuit:()=>this.quit(),onResetPlot:()=>this.resetPlot(),onReplayOpening:()=>this.playScene("Request"),onReplayEnding:c=>{this.fromTitle=c,this.playScene("Proposal",!0)},onStartSnow:()=>this.startSnow(),onLeaveSnow:()=>this.leaveSnow(),onShopTab:c=>this.showShelf(c),onSelectTool:c=>{this.selectedTool=c,this.receipt="",this.rebuildHud()},onSell:()=>this.sell(),onBuy:()=>this.buy(),onFit:c=>this.fitUpgrade(c),onAdvanceStory:()=>this.advanceStoryFromClick(),onSkipStory:()=>this.leaveScene()}),this.muted=_n.read("quiet")==="1",this.still=_n.read("still")==="1",this.readRecords(),this.restore(),this.setMode("Title"),this.view(),this.paint(),this.bindEvents(),this.exposeDebugHandle(),this.lastFrame=performance.now(),this.rafId=requestAnimationFrame(c=>this.loop(c))}exposeDebugHandle(){window.__jof={getState:()=>({mode:this.mode,stage:this.plot.stage,picked:this.plot.valleyPicked,sold:this.plot.sold,bonus:this.plot.bonus,credit:this.plot.credit,basket:this.plot.basket,capacity:this.plot.capacity,pos:{...this.pos},yaw:this.yaw,pitch:this.pitch,openingSeen:this.plot.openingSeen,playingFilm:this.playingFilm,storyBeat:this.storyBeat,line:this.line,muted:this.muted,target:this.target,couriers:this.couriers,records:{...this.records},snow:this.snowRun?{elapsed:this.snowRun.elapsed,clues:this.snowRun.clueCount,won:this.snowRun.won,finished:this.snowRun.finished,blizzard:this.snowRun.blizzard,flower:this.snowRun.flower}:null})}}bindEvents(){window.addEventListener("resize",()=>{const t=window.innerWidth,e=Math.max(1,window.innerHeight),n=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.shared.uResolution.value.set(t*n,e*n)}),window.addEventListener("keydown",t=>{this.audio.unlock();const e=t.code;["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&t.preventDefault(),this.keys.has(e)||this.keysPressed.add(e),this.keys.add(e)}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.focused=!1,this.keys.clear(),this.mouseLeftHeld=!1,this.dragLookActive=!1,this.mode==="Snow"?this.setMode("SnowPause"):this.mode==="Walk"&&this.setMode("Pause")}),window.addEventListener("focus",()=>{this.focused=!0}),window.addEventListener("beforeunload",()=>this.save()),document.addEventListener("pointerlockchange",()=>{const t=document.pointerLockElement===this.canvas;this.isPointerLocked&&!t&&(this.mode==="Snow"?this.setMode("SnowPause"):this.mode==="Walk"&&this.setMode("Pause")),this.isPointerLocked=t}),this.canvas.addEventListener("mousedown",t=>{if(this.audio.unlock(),this.mode==="Walk"||this.mode==="Snow"){if(!this.isPointerLocked&&this.canvas.requestPointerLock)try{const e=this.canvas.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}t.button===0?(this.mouseLeftHeld=!0,this.mouseLeftPressed=!0,this.isPointerLocked||(this.dragLookActive=!0)):t.button===2&&(this.mouseRightPressed=!0)}}),window.addEventListener("mouseup",t=>{t.button===0&&(this.mouseLeftHeld=!1,this.dragLookActive=!1)}),window.addEventListener("mousemove",t=>{this.mode!=="Walk"&&this.mode!=="Snow"||(this.isPointerLocked||this.dragLookActive)&&(this.mouseDeltaX+=t.movementX,this.mouseDeltaY-=t.movementY)}),this.canvas.addEventListener("contextmenu",t=>t.preventDefault()),this.filmVideo.addEventListener("ended",()=>{this.playingFilm&&this.leaveScene()}),this.filmVideo.addEventListener("error",()=>{this.playingFilm&&(console.warn("Movie unavailable, using 3D dialogue fallback."),this.releaseFilm(),this.storyTime=this.shotTime=0,this.rebuildHud(),this.writeStoryLine())}),this.filmVideo.addEventListener("playing",()=>{this.filmStartedPlaying=!0})}readRecords(){try{const t=_n.read(ll);if(t.trim()){const e=JSON.parse(t);this.records={valleys:Number(e.valleys)||0,winters:Number(e.winters)||0,fastestValley:Number(e.fastestValley)||0,fastestSnow:Number(e.fastestSnow)||0}}}catch{this.records={valleys:0,winters:0,fastestValley:0,fastestSnow:0}}}recordWin(t){const e=Math.max(1,Math.ceil(t&&this.snowRun?this.snowRun.elapsed:this.plot.elapsed));t?(this.records.winters++,(this.records.fastestSnow<=0||e<this.records.fastestSnow)&&(this.records.fastestSnow=e)):(this.records.valleys++,(this.records.fastestValley<=0||e<this.records.fastestValley)&&(this.records.fastestValley=e)),_n.write(ll,JSON.stringify(this.records))||(this.titleWarning="Could not save your best time.")}completeValley(){this.replayEnding||(this.recordWin(!1),this.hasSave=!_n.write(ms,""),this.hasSave&&(this.titleWarning="Could not close the completed save.")),this.audio.chord(this.muted)}mainMenu(){if(this.mode==="Pause"&&(this.save(),!this.hasSave)){this.titleWarning="Save failed. Resume and try again.",this.rebuildHud();return}this.mode==="End"&&this.restore(),this.toastUntil=0,this.fromTitle=!1,this.replayEnding=!1,this.setMode("Title"),this.view()}fleetControls(){this.couriers=!this.couriers,this.say(this.couriers?"Courier on. Full baskets go to the shop automatically.":"Courier off. Sell at the shop with Tab."),this.couriers&&this.dispatch(),this.save()}dispatch(){if(!this.couriers||this.plot.stage!==7||this.plot.ready||this.plot.space!==0)return;const t=this.plot.sell();t<=0||(this.say(`Courier delivered ${t.toLocaleString("en-US")} flowers.  +${t.toLocaleString("en-US")} coins`),this.audio.pluck(3,!0,this.plot.stage,this.muted),this.save())}milestone(){if(this.plot.stage!==7)return;const t=this.plot.ready?100:Math.trunc(this.plot.valleyPicked/1e5);t!==this.lastPercent&&this.lastPercent>=0&&this.lastPercent<100&&(this.plot.ready?(this.audio.chord(this.muted),this.say("Only one left. Press G to join the scout.")):(t===25||t===50||t===75||t===90||t===99)&&(this.audio.chord(this.muted),this.say(`${t}% of the valley cleared.  M   View your map`))),this.lastPercent=t}restore(){this.hasSave=!1;const t=_n.read(ms);if(t)try{const e=Nt.fromJSON(JSON.parse(t));e&&e.restore()&&this.field.restore(e)&&(this.plot=e,this.hasSave=!0)}catch(e){console.warn("Cannot restore valley:",e)}if(!this.hasSave&&t){try{const e=_n.read(ms+".bak");if(e){const n=Nt.fromJSON(JSON.parse(e));n&&n.restore()&&this.field.restore(n)&&(this.plot=n,this.hasSave=!0)}}catch{this.hasSave=!1}_n.recovering=!0,this.titleWarning=this.hasSave?"Restored your previous checkpoint.":"Save unreadable. Start a new valley to continue."}this.hasSave||(this.plot=new Nt,this.field.restore(this.plot)),this.couriers=this.plot.stage===7&&this.plot.autoDelivery,this.lastPercent=-1,this.pos=E.safe(D(this.plot.x,0,this.plot.z)),this.yaw=this.plot.yaw,this.pitch=this.plot.pitch,this.clock=this.plot.seconds,this.target=-1,this.saveIn=5,this.hintUntil=this.noticeUntil=0,this.twin=!0,this.autoBar=!1,this.resetFleet(),this.equip()}save(){this.inSnow||!this.plot||this.mode==="Title"||this.mode==="End"||this.inStory&&this.replayEnding||(this.plot.autoDelivery=this.couriers,this.field.encode(),this.plot.x=this.pos.x,this.plot.z=this.pos.z,this.plot.pitch=this.pitch,this.plot.yaw=this.yaw,this.plot.seconds=this.clock,this.saveIn=5,this.hasSave=_n.write(ms,JSON.stringify(this.plot.toJSON())),this.hasSave||this.say("Save unavailable. Check browser storage settings."))}atmosphere(){for(let a=0;a<3;a++){const c=new se,l=k(16758087),h=k(1519663),u=k(16775852);c.tube(T(W,-.1),T(W,.09),.21,.3,h,l,16),c.cap(T(W,.09),.3,.11,l,k(16772012),16),c.cap(T(W,-.1),.21,-.075,h,l),c.tube(T(W,-.08),T(W,-.035),.252,.265,u,u,16,0,0,3);for(let m=0;m<4;m++){const g=I(T(ge(Bt*.5*m+.785),.4),T(W,.06));c.tube(g,I(g,T(W,.048)),.184,.19,h,l,14),c.cap(I(g,T(W,.048)),.176,.015,h,u,14,0,1.25),c.quad(nt(T(g,.4),T(It,.055)),I(T(g,.4),T(It,.055)),I(g,T(It,.05)),nt(g,T(It,.05)),h,h)}const f=c.bake(`Bee ${a}`,this.mat,this.worldRoot,!0,this.shadowMat);f.visible=!1,this.drones.push(f)}const t=new Ti(99),e=new se,n=k(16764519);for(let a=0;a<420;a++){const c=D(t.range(-16,16),t.range(.25,4),t.range(-16,16)),l=t.range(.004,.018);e.tri(nt(c,T(It,l)),I(c,T(It,l)),I(c,T(W,l*2)),n,Dn,1,1,2.3)}this.pollen=e.bake("Seeds in the air",this.mat,this.worldRoot,!1);const i=new se;for(let a=0;a<11;a++){const c=ge(a*2.4),l=Math.sqrt(a/11);i.bloom(nt(T(c,-.07),T(W,.29)),I(T(c,l*.46),T(W,.66-l*l*.32)),a%5,.175,a*2.4,!1,a===0)}i.tube(T(W,-.13),T(W,.045),.114,.136,k(9051701),k(16344421),18);for(let a=-1;a<=1;a+=2){const c=D(a*.33,.052,-.14);i.tri(D(0,-.09,-.14),c,D(c.x,c.y-.18,c.z),k(10818625),k(16278899)),i.quad(D(0,0,-.14),D(.09*a,0,-.14),D(.15*a,-.52,-.14),D(.04*a,-.44,-.14),k(12852037),k(16740729))}this.bouquet=i.bake("Every single one",this.mat,this.scene,!0,this.shadowMat),this.bouquet.visible=!1;const r=new se;r.cap(D(),1,1.5,k(16763496),Dn,6,0,3),r.cap(D(),1,-1.5,k(16748095),Dn,6,0,3);const o=r.upload();for(let a=0;a<12;a++){const c=new an(o,this.mat);c.name="Pollen",c.visible=!1,c.castShadow=!1,this.worldRoot.add(c),this.sparks.push(c)}}makeCounter(){const t=new se,e=k(9655341),n=k(6109474),i=k(16763750),r=k(2258537),o=k(16770990),a=k(14984027);t.crate(T(W,-.18),6.6,.51,4.24,n);for(let u=0;u<17;u++)t.crate(D((u-8)*.38,.095,0),.369,.08,4.2,e);for(let u=-1;u<=1;u+=2)for(let f=-1;f<=1;f+=2){const m=D(u*2.91,0,f*1.67);t.crate(I(m,T(W,1.66)),.16,3.3,.16,n);for(let g=0;g<3;g++)t.crate(I(m,T(W,.28+1.26*g)),.19,.09,.19,a)}for(let u=0;u<12;u++){const f=D(-3.36+u*.56,3.18,-2.07),m=u%2===1?r:o,g=I(f,D(0,.96,2.07)),v=I(f,D(0,0,4.14));t.quad(f,I(f,T(It,.56)),I(g,T(It,.56)),g,m,de(m,1.15)),t.quad(g,I(g,T(It,.56)),I(v,T(It,.56)),v,m,m),t.quad(f,I(f,T(It,.56)),nt(I(f,T(It,.56)),T(W,.29)),nt(f,T(W,.29)),m,m),t.oval(nt(I(f,T(It,.28)),T(W,.27)),.28,.15,.035,m)}for(let u=0;u<8;u++)t.crate(D(0,.28+.25*u,1.7),5.74,.245,.15,u%2===1?e:n);for(let u=0;u<3;u++)t.crate(D(0,.98+.56*u,1.42),5.74,.085,.6,a);for(let u=0;u<21;u++){const f=(u%7-3)*.76,m=D(f,1.02+Math.trunc(u/7)*.56,1.41);t.tube(m,I(m,T(W,.28)),.125,.164,u%2===0?r:e,o,9),t.cap(I(m,T(W,.28)),.17,.045,i,n)}t.crate(D(0,.67,-1.31),5.74,1.04,1,n);for(let u=0;u<20;u++)t.crate(D((u-9.5)*.28,.67,-1.83),.272,1.02,.074,e);t.crate(D(0,1.24,-1.31),5.89,.135,1.24,a);for(let u=-1;u<=1;u+=2){const f=D(2.02*u,1.31,-1.28);t.tube(f,I(f,T(W,.42)),.24,.31,r,k(7712671),13),t.tube(I(f,T(W,.39)),I(f,T(W,.44)),.32,.32,i,i,13);for(let g=0;g<11;g++)t.bloom(I(f,T(W,.38)),I(I(f,T(W,.87+.12*Math.sin(35*g))),T(ge(g*2.4),.12+g*.031)),g%5,.14,g,!1);const m=D(u*2.72,2.29,-1.84);t.tube(m,I(m,T(W,.71)),.018,.018,n,i),t.oval(m,.164,.226,.164,o),t.cap(I(m,T(W,.16)),.17,.15,e,i)}const c=D(0,.69,-1.91);for(let u=0;u<9;u++)t.rod(c,I(c,en(ue(0,0,40*u),T(W,.34))),.072,o);t.oval(nt(c,T(Jt,.07)),.113,.113,.056,i);const l=D(-.04,1.32,-1.32);t.crate(l,.61,.12,.5,r),t.tube(l,I(l,T(W,.37)),.13,.09,i,e),t.tube(I(l,T(W,.3)),I(l,T(W,.44)),.19,.39,e,i,15);const h=t.bake("Mira's flower exchange",this.mat,this.worldRoot,!0,this.shadowMat);Te(h,this.counterPos)}makeGlove(){const t=k(12940596),e=k(15972964),n=k(1399377),i=k(9259052),r=new se;r.rod(D(.22,-.24,-.31),D(.03,-.03,-.055),.081,n,14),r.rod(D(.07,-.075,-.098),D(.038,-.037,-.061),.089,t,16),r.rod(D(.06,-.064,-.088),D(.054,-.056,-.081),.09,e,16),r.oval(D(),.098,.054,.108,t),r.oval(D(0,.029,0),.078,.029,.085,e);for(let a=-1;a<=1;a++)r.rod(D(a*.034,.054,-.023),D(a*.038,.05,.047),.0025,t,6);const o=r.bake("Field glove",this.mat,this.camera,!1);this.tool=o,this.fingers=[];for(let a=0;a<5;a++){const c=new se,l=a===4?.029:a===3?.02:.024,h=a===3?.089:a===1?.131:.115,u=T(Jt,h*.54),f=nt(T(Jt,h),T(W,.026));c.oval(D(),l,l,l,t,10),c.rod(D(),u,l,e),c.oval(u,l,l,l,t,10),c.rod(u,f,l*.94,t),c.oval(f,l*.97,l,l,i,10);const m=c.bake("Glove digit",this.mat,this.tool,!1);Te(m,a===4?D(-.077,-.017,-.015):D(-.067+a*.044,0,.073-.007*Math.abs(a-1))),this.fingers.push(m)}}equip(){if(this.tool&&(this.tool.traverse(l=>{l.geometry&&l.geometry.dispose()}),this.camera.remove(this.tool),this.tool=null,this.rotor=null,this.fingers=[]),this.plot.stage===0){this.makeGlove();return}const t=this.plot.stage,e=new se,n=new se,i=k(1537123),r=k(13686474),o=k(2176562),a=k(16757830),c=k(13190180);if(t===7){e.crate(D(),.42,.17,.065,o),e.crate(T(Jt,-.04),.2,.126,.013,i);for(let l=-1;l<=1;l+=2)e.rod(T(It,l*.125),D(l*.164,.152,0),.01,o),e.oval(D(l*.156,0,-.047),.034,.034,.025,a),e.rod(D(l*.19,-.045,0),D(l*.154,-.147,0),.053,o);for(let l=-2;l<3;l++)e.crate(D(l*.03,-.035,-.052),.013,.01,.008,a);n.rod(T(Jt,-.055),D(.069,0,-.055),.005,k(10289082))}else if(t<=3)if(e.rod(D(.22,-.2,-.2),D(),.039,t===1?c:i),t===1)e.rod(D(),D(-.08,.1,.17),.019,r),n.rod(D(),D(.07,.12,.16),.016,o),n.rod(D(),D(.1,-.22,-.11),.027,c),e.oval(T(Jt,-.019),.023,.023,.015,a);else{e.crate(D(),.33,.045,.08,i),t===3&&(e.crate(T(W,-.03),.19,.112,.16,o),e.crate(T(Jt,-.086),.115,.017,.01,a));for(let l=-6;l<=6;l++){const h=T(It,l*.024);n.tube(h,I(h,D(0,.09,.17)),.009,.002,r,a)}}else{const l=t===4?.78:t===5?this.twin?1.45:.8:2.21;e.crate(T(W,-.116),2*l,.145,.41,i),e.crate(D(0,-.03,-.18),2*l,.035,.054,a);for(let u=-1;u<=1;u+=2)e.crate(T(It,l*u),.058,.32,.55,c),e.rod(T(It,l*u),D(l*u,-.5,-.87),.041,o),e.oval(T(It,l*u),.093,.093,.093,a);if(t===4)for(let u=-1;u<=1;u+=2){const f=D(u*.58,.11,0);e.rod(f,nt(f,T(Jt,.43)),.036,o),e.oval(nt(f,T(Jt,.32)),.078,.068,.11,k(11102262)),e.rod(nt(f,T(Jt,.41)),nt(nt(f,T(Jt,.76)),T(W,.19)),.08,u<0?i:c);const m=nt(f,T(It,u*.28));e.rod(m,nt(m,T(Jt,.41)),.032,o),e.oval(nt(m,T(Jt,.27)),.066,.062,.1,k(11103030)),e.rod(nt(m,T(Jt,.35)),D(m.x+u*.09,m.y-.23,m.z-.77),.075,u<0?i:c),e.crate(nt(m,T(Jt,.12)),.095,.095,.12,a)}if(t>=5){const u=t===5?c:a;e.crate(D(0,-.11,-.46),.77,.28,.61,u);for(let f=-3;f<=3;f++)e.crate(D(.077*f,.035,-.46),.041,.014,.39,de(u,.64));for(let f=-1;f<=1;f+=2){const m=D(f*.62,-.19,-.38);e.tube(nt(m,T(It,.125)),I(m,T(It,.125)),.32,.32,o,o,20);for(let g=0;g<16;g++){const v=en(ue(22.5*g,0,0),T(W,.322));e.rod(nt(I(m,v),T(It,.118)),I(I(m,v),T(It,.118)),.022,k(3290676))}e.crate(D(.422*f,-.03,-.56),.12,.16,.29,u),e.oval(D(f*.419,.05,-.52),.059,.05,.06,a),t===6&&(e.rod(D(f*.89,-.21,-.39),D(f*.834,.99,-.39),.032,o),e.crate(D(.855*f,.4,-.41),.112,.21,.05,o),e.crate(D(.855*f,.4,-.443),.088,.175,.01,k(9155763)))}}const h=t===4?2:t===5?this.twin?2:1:6;for(let u=0;u<=h;u++){const f=D(l*(2*u/h-1),-.09,0);e.tube(f,I(f,T(Jt,.56)),.059,.014,a,r,5)}for(let u=0;u<5;u++){const f=en(ue(u*72,0,0),T(W,.114));n.rod(nt(f,T(It,l)),I(f,T(It,l)),.016,r);for(let m=-10;m<=10;m++)n.tube(I(T(It,m*l/11),f),I(T(It,m*l/11),T(f,1.57)),.009,.005,o,a,4)}}this.tool=e.bake(Nt.Gear[t],this.mat,this.camera,!1),this.rotor=n.bake("Cutters",this.mat,this.tool,!1)}makeButterflies(){const t=k(3613494);for(let e=0;e<5;e++){const n=new se;n.rod(T(Jt,-.034),T(Jt,.046),.005,t,6);const i=n.bake("Meadow butterfly",this.mat,this.worldRoot,!1);this.insects.push(i);const r=k(e%2===0?16750872:8636155),o=k(16772014);for(let a=0;a<2;a++){const c=a===0?-1:1,l=new se,h=D(.085*c,0,.055),u=D(.071*c,0,-.023),f=D(.034*c,0,-.05);l.quad(T(Jt,-.028),T(Jt,.029),h,u,t,t),l.tri(T(Jt,-.028),u,f,t,t),l.quad(D(.006*c,0,-.021),D(.006*c,0,.025),T(h,.86),T(u,.85),r,o),l.tri(D(.01*c,0,-.018),T(u,.83),T(f,.82),r,r),this.wings.push(l.bake("Wing",this.mat,i,!1))}}}buildSet(){const t=l=>{const h=new $n;return h.name=l,this.stageGroup.add(h),h};this.stageGroup=new $n,this.stageGroup.name="The promise",Te(this.stageGroup,D(0,1.73,-19)),this.worldRoot.add(this.stageGroup),this.casualGroup=t("At the meadow"),this.formalGroup=t("The wedding"),this.devFig=new Kn(this.casualGroup,this.mat,this.shadowMat,!1,!1),this.miraFig=new Kn(this.casualGroup,this.mat,this.shadowMat,!0,!1),this.groomFig=new Kn(this.formalGroup,this.mat,this.shadowMat,!1,!0),this.brideFig=new Kn(this.formalGroup,this.mat,this.shadowMat,!0,!0);const e=new se,n=k(16761957),i=k(8604462),r=k(16773582);for(let l=-10;l<=10;l++){const h=l*.32;e.quad(D(h,-.01,-2.5),D(h+.317,-.01,-2.5),D(h+.317,-.01,1.46),D(h,-.01,1.46),i,de(i,1.45+.18*Math.cos(l*6)))}for(let l=-1;l<=1;l+=2){const h=D(l*2.22,0,.83);e.tube(h,I(h,T(W,2.95)),.071,.066,i,n,10);for(let u=0;u<14;u++){const f=I(I(h,T(It,l*.21)),T(ge(u*2.4),.4));e.bloom(f,I(f,D(.14,.41+.18*Math.cos(u),0)),u%5,.14,u)}}const o=l=>D(l*.217,2.5+.0042*l*l,.85);for(let l=-10;l<=10;l++){const h=o(l);l<10&&e.rod(h,o(l+1),.011,i),e.rod(h,nt(h,T(W,.11)),.007,i),e.cap(nt(h,T(W,.12)),.054,.034,n,r,10,0,3),e.cap(nt(h,T(W,.12)),.054,-.09,n,r,10,0,3)}e.bake("Lanterns over the meadow",this.mat,this.stageGroup,!0,this.shadowMat),e.clear();for(let l=0;l<=90;l++){const h=l*Bt/90,u=D(1.65*Math.cos(h),1.05+1.74*Math.sin(h),.57);e.oval(u,.17,.14,.112,k(2319428),8),e.oval(D(u.x,u.y+.102*Math.cos(l*3.5),u.z-.077),.085,.086,.076,l%3===0?r:k(16749964),9),l%3===0&&e.oval(nt(u,T(Jt,.147)),.042,.037,.039,n,8)}for(let l=-1;l<=1;l+=2)e.tube(D(l*1.65,0,.57),D(l*1.65,1.06,.57),.094,.101,i,n);this.arch=e.bake("Rose arch",this.mat,this.stageGroup,!0,this.shadowMat),e.clear(),e.oval(T(W,-.05),.101,.055,.088,k(8004151)),e.oval(D(0,.018,.071),.103,.106,.03,k(7741753)),e.oval(D(0,.02,.049),.086,.084,.018,r);const a=l=>D(.044*Math.cos(l*Bt/12),.027+.044*Math.sin(l*Bt/12),-.025);for(let l=0;l<24;l++)e.rod(a(l),a(l+1),.008,n);e.cap(D(0,.084,-.025),.024,.02,Dn,k(12776703),7,0,3),e.cap(D(0,.084,-.025),.024,-.019,k(10414079),r,7,0,2),this.ring=e.bake("A question",this.mat,this.stageGroup,!0,this.shadowMat),e.clear(),this.petalsGroup=t("Falling petals"),e.oval(D(),.027,.01,.047,k(16754091),8);const c=e.upload();for(let l=0;l<72;l++){const h=new an(c,this.mat);h.castShadow=!1,this.petalsGroup.add(h)}}setMode(t){if(t==="Shop"&&(this.shopTab=0,this.selectedTool=Math.min(7,this.plot.stage+1),this.receipt=""),t!=="Walk"){for(const n of this.flying)n.mesh.visible=!1;if(this.flying.length=0,this.keys.clear(),this.mouseLeftHeld=!1,this.dragLookActive=!1,document.pointerLockElement===this.canvas)try{document.exitPointerLock?.()}catch{}}this.mode=t;const e=t==="Walk"||t==="Snow";this.canvas.style.cursor=e?"none":"default",this.cool=.18,this.target=-1,t!=="End"&&t!=="Title"&&!e&&this.save(),t==="End"&&this.completeValley(),this.rebuildHud()}rebuildHud(){let t=null;if(this.mode==="Letters"){const e=al.buildSurveyColors((i,r)=>!E.open(i,r)&&Math.abs(i)<193&&Math.abs(r-E.river(i))<10,i=>this.field.leftInBed(i)),n=this.field.daisy;t={pixels:e,playerX:this.pos.x,playerZ:this.pos.z,daisyX:n.x,daisyZ:n.z,ready:this.plot.ready}}this.hud.rebuild(this.mode,this.plot,this.hasSave,this.muted,this.still,this.shopTab,this.selectedTool,this.receipt,this.playingFilm,this.finaleFilm,this.waitingForAnswer,this.records,this.titleWarning,this.snowRun,t)}writeStoryLine(){const t=gs[this.storyBeat][this.line];this.hud.writeStoryLine(this.storyBeat,t.voice,t.text,t.seconds)}begin(){if(this.audio.unlock(),this.plot.finalBloom){this.playScene("Proposal");return}if(!this.plot.openingSeen){this.playScene("Request");return}this.plot.openingSeen=!0,this.setMode("Walk"),this.requestPointerLockSafe()}requestPointerLockSafe(){if(this.canvas.requestPointerLock)try{const t=this.canvas.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}playScene(t,e=!1){this.audio.unlock(),this.stageGroup||this.buildSet(),this.replayEnding=e,this.storyBeat=t,this.line=0,this.shotTime=0,this.storyTime=0,this.stageGroup.visible=!0;const n=t==="Wedding";this.casualGroup.visible=!n,this.formalGroup.visible=n,this.arch.visible=t!=="Request",this.petalsGroup.visible=n,n&&this.audio.chord(this.muted);for(const i of this.drones)i.visible=!1;if(t!=="Wedding"){const i=t==="Request"?"./Meadow.mp4":"./Promise.mp4";this.projectFilm(i);return}this.setMode("Story"),this.writeStoryLine()}projectFilm(t){this.waitingForAnswer=!1,this.asked=!1,this.filmStartedPlaying=!1,this.playingFilm=!0,this.filmLayer.style.display="flex",this.filmVideo.src=t,this.filmVideo.muted=!this.finaleFilm||this.muted,this.filmVideo.currentTime=0,this.setMode("Story");const e=this.filmVideo.play();e&&typeof e.catch=="function"&&e.catch(()=>{this.playingFilm&&(this.releaseFilm(),this.storyTime=this.shotTime=0,this.rebuildHud(),this.writeStoryLine())})}releaseFilm(){this.playingFilm=!1,this.filmVideo.pause(),this.filmVideo.removeAttribute("src"),this.filmVideo.load(),this.filmLayer.style.display="none"}leaveScene(){if(this.finaleFilm&&(this.storyBeat="Wedding"),this.releaseFilm(),this.stageGroup&&(this.stageGroup.visible=!1),this.bouquet.visible=!1,this.fromTitle&&this.storyBeat==="Wedding"){this.fromTitle=!1,this.replayEnding=!1,this.setMode("Title"),this.view();return}this.storyBeat==="Request"?(this.plot.openingSeen=!0,this.setMode("Walk"),this.save(),this.say("Hold E to pick flowers. Tab to sell at the flower shop."),this.requestPointerLockSafe()):this.storyBeat==="Proposal"?this.playScene("Wedding",this.replayEnding):(this.pos=D(0,0,-9),this.yaw=0,this.pitch=3,this.setMode("End"))}advanceStoryFromClick(){if(this.inStory){if(this.playingFilm){this.finaleFilm&&!this.asked&&this.waitingForAnswer&&(this.hud.setRingPromptVisible(!1),this.asked=!0,this.waitingForAnswer=!1,this.filmVideo.play().catch(()=>{}));return}this.shotTime>.22&&this.nextLine()}}nextLine(){const t=gs[this.storyBeat];if(this.line===t.length-1){this.leaveScene();return}this.line++,this.shotTime=0,this.writeStoryLine(),this.storyBeat==="Proposal"&&this.line===7&&this.audio.chord(this.muted)}showShelf(t){this.shopTab=t,this.receipt="",this.rebuildHud()}shopEnter(){if(this.shopTab===2){this.sell();return}this.shopTab===0&&this.selectedTool===this.plot.stage+1?this.buy():this.shopTab===0&&this.selectedTool===this.plot.stage&&this.showShelf(1)}sell(){if(this.mode!=="Shop")return;const t=this.plot.sell();t!==0&&(this.receipt=`Sold ${t.toLocaleString("en-US")} flowers   +${t.toLocaleString("en-US")} coins`,this.audio.pluck(2,!1,this.plot.stage,this.muted),this.save(),this.rebuildHud())}buy(){this.mode!=="Shop"||!this.plot.upgrade()||(this.selectedTool=this.plot.stage,this.shopTab=1,this.receipt=`${Nt.Gear[this.plot.stage]} equipped`,this.autoBar=!1,this.equip(),this.plot.stage===7&&this.resetFleet(),this.audio.chord(this.muted),this.save(),this.rebuildHud(),this.say(`${Nt.Gear[this.plot.stage]} equipped`))}fitUpgrade(t){const e=["Basket capacity",this.plot.stage===7?"Rotor speed":"Harvest speed",this.plot.stage===7?"Scan range":"Cutting reach",this.plot.stage>=5?"Travel speed":"Walking speed"];this.plot.fit(t)&&(this.receipt=`${e[t]} upgraded`,this.audio.chord(this.muted),this.save(),this.rebuildHud())}toggleMute(){this.muted=!this.muted,_n.write("quiet",this.muted?"1":"0"),this.rebuildHud()}toggleBob(){this.still=!this.still,_n.write("still",this.still?"1":"0"),this.rebuildHud()}quit(){this.save(),this.mode==="Title"?this.say("Progress is saved automatically in this browser."):this.setMode("Title")}resetPlot(){if(!_n.write(ms,"")){this.titleWarning="Could not reset this run.";return}this.titleWarning="",this.replayEnding=!1,this.restore(),this.toastUntil=0,this.begin()}setAnchor(t){this.anchor={...t},this.cursor=0,this.droneJobs.fill(-1)}resetFleet(){this.setAnchor(this.pos),this.harvestCarry=0,this.priorityUntil=0,this.field.rewindSurvey(j.tile(this.pos));for(let t=0;t<this.drones.length;t++)Te(this.drones[t],I(I(E.feet(this.pos),T(W,2)),T(ge(t*2.094),2))),this.droneNext[t]=this.clock}nextJob(){const t=j.Across,e=j.tile(this.anchor);for(let n=0;n<256;n++){const i=this.cursor++;if(i===0)return e;const r=Math.ceil((Math.sqrt(i+1)-1)*.5),o=i-(2*r-1)*(2*r-1),a=Math.trunc(o/(2*r)),c=o%(2*r)-r,l=e%t+(a===0?c:a===1?r:a===2?-c:-r),h=Math.trunc(e/t)+(a===0?-r:a===1?c:a===2?r:-c);if(l>=0&&l<t&&h>=0&&h<t)return h*t+l}return this.cursor=0,e}fly(t,e){Fe(nt(this.anchor,this.pos))>1764&&this.setAnchor(this.pos),this.droneJobs[t]<0&&(this.droneJobs[t]=this.nextJob());const n=this.drones[t],i=j.center(this.droneJobs[t]),r=I(E.feet(i),T(W,1.94+.17*Math.sin(5*this.clock+t))),o={x:n.position.x,y:n.position.y,z:-n.position.z},a=m0(o,r,e*16*this.plot.travel);if(a.y=Math.max(a.y,E.floor(a.x,a.z)+1.2),Te(n,a),n.rotateY(-e*118*nr),Fe(nt(a,r))>.1||this.clock<this.droneNext[t])return;this.field.dronePass(this.droneJobs[t],96)<96&&(this.droneJobs[t]=-1),this.droneNext[t]=this.clock+.175}followScout(){if(!this.plot.ready)return;const t=this.field.daisy;let e=rn(nt(this.pos,D(t.x,0,t.z)));Fe(e)<.1&&(e=T(Jt,-1));for(let n=0;n<12;n++){const i=I(t,en(ue(0,n*30,0),T(e,2)));if(i.y=0,!!E.open(i.x,i.z)){this.pos=i,this.yaw=Yi.heading(this.towardFlower),this.pitch=17,this.cool=.4,this.resetFleet(),this.say("The drones found it! Pick the pink-petalled daisy by hand."),this.save();return}}}collectSpark(t){if(this.flying.length===this.sparks.length)return;const e=this.sparks[this.sparkIndex++%this.sparks.length];Te(e,t),e.scale.setScalar(.035),e.visible=!0,this.flying.push({mesh:e,start:{...t},born:this.nowSec()})}say(t){this.toast=t,this.toastUntil=this.nowSec()+3}walkInput(t){const e=(this.keys.has("ArrowRight")?1:0)-(this.keys.has("ArrowLeft")?1:0),n=(this.keys.has("ArrowUp")?1:0)-(this.keys.has("ArrowDown")?1:0),i=this.mouseDeltaX+t*810*e,r=this.mouseDeltaY+t*810*n;this.yaw+=sn(i,-280,280)*.104,this.pitch=sn(this.pitch-sn(r,-240,240)*.104,-68,82);const o=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),a=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),c=nl(D(o,0,a),1),l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),h=t*this.plot.travel*(l?this.plot.stage>=5?14:7.7:this.plot.stage>=5?6.4:3.7),u=this.pos;this.pos=E.step(this.pos,en(ue(0,this.yaw,0),T(c,h)));const f=hi(nt(this.pos,u));if(this.bob+=f*3,this.footPhase+=f,this.footPhase>1.72&&(this.footPhase=0,this.plot.stage<5&&this.audio.stepSound(this.bob,this.muted,E.isOnBridge(this.pos.x,this.pos.z))),this.keysPressed.has("KeyQ")&&this.plot.ready?(this.hintUntil=this.clock+10,this.plot.stage===7&&(this.yaw=Yi.heading(this.towardFlower))):this.keysPressed.has("KeyQ")&&!this.plot.ready&&this.say(`${(Nt.Ordinary-this.plot.valleyPicked).toLocaleString("en-US")} ordinary flowers left. Gold sparks mark bonus flowers.`),this.keysPressed.has("KeyF")&&this.nearShop){this.setMode("Shop");return}this.keysPressed.has("KeyR")&&this.plot.stage===5&&(this.twin=!this.twin,this.equip(),this.say(this.twin?"Two rows":"One row")),this.plot.stage>=5&&this.plot.stage<7&&this.keysPressed.has("Space")&&(this.autoBar=!this.autoBar,this.say(this.autoBar?"Automatic header on":"Automatic header off")),this.plot.stage===7&&this.keysPressed.has("KeyC")&&this.fleetControls(),this.plot.stage===7&&!this.plot.ready&&(this.mouseRightPressed||this.keysPressed.has("KeyP"))&&(this.setAnchor(I(this.pos,T(this.forward,18))),this.priorityUntil=this.clock+12,this.say("Priority sweep   +35% fleet speed for 12 seconds")),this.keysPressed.has("KeyG")&&this.plot.ready&&this.followScout(),Math.max(Math.abs(this.pos.x),Math.abs(this.pos.z))>799&&this.say("Valley edge    /    Turn back toward the meadow")}gather(t){const e=this.plot.stage,n=this.plot.bonus,i={x:this.camera.position.x,y:this.camera.position.y,z:-this.camera.position.z},r=new z(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),o={x:r.x,y:r.y,z:-r.z};if(this.target=this.field.aim(i,o,this.plot.distance),e>=5&&e<7&&this.target<0&&(this.target=this.field.header(this.pos,this.forward,(e===6?4.7:this.twin?2.1:1.05)*this.plot.span)),e===7&&!this.plot.ready&&this.plot.space>0){for(let f=0;f<this.drones.length;f++)this.fly(f,t);this.fleetStep(t)}const a=this.mouseLeftPressed||this.keysPressed.has("KeyE"),c=this.autoBar&&e>=5&&e<7||this.mouseLeftHeld||this.keys.has("KeyE");if(this.cool>0||!c||this.target<0||this.target===this.field.target&&!a)return;const l=this.field.head(this.target),h=this.plot.basket,u=this.field.sweep(this.target,this.pos,this.forward,this.twin);if(!(u<=0)){if(this.plot.finalBloom){this.audio.chord(this.muted),this.playScene("Proposal");return}this.cool=this.plot.pace,this.cutTime=this.clock,this.lastHaul=u,this.noticeUntil=this.clock+.68,this.audio.pluck(this.target%5,!0,this.plot.stage,this.muted),this.collectSpark(l),h<this.soldReady&&this.plot.basket>=this.soldReady&&(this.audio.chord(this.muted),this.say("Enough for your next tool. Tab to visit the flower shop.")),this.plot.bonus>n&&this.say(`Golden flower!   +${(this.plot.bonus-n).toLocaleString("en-US")} bonus coins`),this.target=-1}}fleetStep(t){if(this.plot.space<=0||this.plot.ready)return;this.harvestCarry+=t*this.plot.fleetRate*(this.clock<this.priorityUntil?1.35:1);const e=Math.floor(this.harvestCarry);e<=0||(this.harvestCarry-=e,this.field.surveyStep(e))}storyInput(t){if(this.storyTime+=t,this.shotTime+=t,this.keysPressed.has("Escape")){this.leaveScene();return}if(this.playingFilm){this.finaleFilm&&!this.asked&&(!this.waitingForAnswer&&this.filmVideo.currentTime>=15.91?(this.filmVideo.pause(),this.waitingForAnswer=!0,this.hud.setRingPromptVisible(!0)):this.waitingForAnswer&&(this.keysPressed.has("KeyE")||this.keysPressed.has("Enter"))&&(this.hud.setRingPromptVisible(!1),this.asked=!0,this.waitingForAnswer=!1,this.filmVideo.play().catch(()=>{}))),(this.storyTime>8&&this.filmVideo.readyState<2||this.storyTime>32&&!this.filmStartedPlaying)&&(console.warn("Video startup timeout, falling back to 3D dialogue"),this.releaseFilm(),this.storyTime=this.shotTime=0,this.rebuildHud(),this.writeStoryLine());return}const e=this.keysPressed.has("Enter")||this.keysPressed.has("KeyE"),n=gs[this.storyBeat][this.line].seconds;(e&&this.shotTime>.22||n>0&&this.shotTime>=n)&&this.nextLine()}stageView(){if(!this.stageGroup||!this.devFig||!this.miraFig||!this.groomFig||!this.brideFig)return;const t=this.storyTime,e=this.storyBeat==="Request",n=this.storyBeat==="Wedding",i=Vn(0,1,Re(this.shotTime/1.4)),r=this.storyBeat==="Proposal"?this.line<4?0:this.line===4?i:1:0,o=gs[this.storyBeat][this.line].voice==="Dev",a=n?Vn(0,1,Re(t*.5)):0,c=this.storyBeat==="Proposal"&&this.line>=4?1:0;if((n?this.groomFig:this.devFig).pose(t,r,e||n?0:1,a,o?Math.sin(t*3)*.25:0,o),(n?this.brideFig:this.miraFig).pose(t,r,c,a,c*.9+Math.sin(t*2.5)*.18,!o),this.ring){this.ring.visible=r>.16;const v=this.devFig.gripWorldPosU;nn(this.ring,D(v.x,v.y+.105-1.73,v.z+19),ue(0,-18,0))}this.bouquet.visible=!e,this.bouquet.scale.setScalar(.46);const l=n?this.brideFig.handWorldPosU:qe(this.devFig.gripWorldPosU,this.miraFig.gripWorldPosU,c);if(nn(this.bouquet,I(l,D(n?.12:0,-.035,-.062)),ue(-16,0,n?-24:8)),n&&this.petalsGroup){const v=this.petalsGroup.children;for(let p=0;p<v.length;p++){const d=_s(p*.618+t*.221,1);nn(v[p],D(Math.sin(p*16.2)*2.6+.24*Math.sin(t+p),3.45-d*3.35,Math.cos(p*27)*1.4),ue(113*t+p,52*p,60*t+85*p))}}let h,u;if(e&&this.line===0)h=D(-1.36+.94*i,1.52,-4.45+i*.92),u=D(0,1.14,0);else if(e&&this.line<4||this.storyBeat==="Proposal"&&(this.line===1||this.line===3||this.line===7)){const v=o?-1:1;h=D(-v*(.28+.06*i),1.62,-1.51-.12*i),u=D(v*.585,1.56,0)}else this.storyBeat==="Proposal"&&this.line===4?(h=D(-.28,1.33,-1.72),u=D(-.22,1.17,-.17)):n?(h=D(.72-.127*t,1.45+.24*Math.cos(t*.62),this.line===1?-1.79:-3.95+.093*t),u=D(0,this.line===1?1.66:1.22,0)):(h=D(-.29+Math.sin(t*.49)*.32,1.23+.08*Math.cos(t),-3.15-.24*Math.sin(t*.28)),u=D(0,1.25-r*.17,0));this.camera.fov=43,this.camera.updateProjectionMatrix();const f=D(0,1.73,-19);nn(this.camera,I(f,h),$s(nt(u,h),W));let m=1-Vn(0,1,Re(t/.55));const g=gs[this.storyBeat];this.line===g.length-1&&g[this.line].seconds>0&&(m=Math.max(m,Re(1-(g[this.line].seconds-this.shotTime)*2))),this.hud.setStoryFade(m)}toolView(t){const e=this.mode==="Walk";for(const a of this.drones)a.visible=e&&this.plot.stage===7;if(!this.tool)return;this.tool.visible=e;const n=this.plot.stage,i=Math.sin(Bt*Re((this.clock-this.cutTime)/this.plot.pace));if(n===0){const a=Vn(0,1,i),c=this.still?0:.004*Math.sin(this.bob);nn(this.tool,I(qe(D(.214,-.193,.375),D(.076,-.087,.489),a),T(W,c)),ue(-13+i*18,-34+i*8,18-25*i)),this.tool.scale.setScalar(.56);const l=Vn(0,1,Re((this.clock-this.cutTime)/this.plot.pace*3-1.15))*(1-Vn(0,1,Re((this.clock-this.cutTime)/this.plot.pace*4-3)));for(let h=0;h<4;h++)this.fingers[h]&&ai(this.fingers[h],ue(6+h*5+l*(40+h*6),(h-1)*6,0));this.fingers[4]&&ai(this.fingers[4],ue(22+l*12,-26+l*46,35));return}e&&(this.autoBar||this.clock-this.cutTime<.25)&&(this.reelPhase=_s(this.reelPhase+t*340,360));const r=n===7?D(.324,-.31,.713):n<=3?D(.321,-.235+.018*i,.596+.046*i):n===4?D(0,-.455+.015*i,1.28):D(0,-.579+.015*i,1.69),o=n<=3?.32:n===7?.35:.17;nn(this.tool,T(r,o),ue(n<=3?-i*14:0,n<=3?-i*7:0,n<=3?11+i*5:0)),this.tool.scale.setScalar(o),this.rotor&&ai(this.rotor,n===7?ue(0,0,this.clock*115):n===1?ue(0,0,i*48):n<4?ue(i*12,0,0):ue(this.reelPhase,0,0))}flutter(){const t=(this.mode==="Title"||this.mode==="Walk")&&!this.plot.ready,e=this.nowSec(),n={x:this.camera.position.x,y:this.camera.position.y,z:-this.camera.position.z};for(let i=0;i<this.insects.length;i++){const r=this.insects[i];if(r.visible!==t&&(r.visible=t),!t)continue;const o=e+i*5.62,a=Math.floor((n.x+9-i*2)/18)*18+i*2-4+Math.sin(o*.67)*1.5,c=Math.floor((n.z+9-i*2)/18)*18+i*2+3+Math.cos(o*.82)*1.15,l=E.ground(a,c);nn(r,I(l,T(W,1.08+.16*Math.sin(o*2.13)+.075*Math.sin(o*4.7))),$s(D(Math.cos(o*.67),.13*Math.cos(o*2.13),-.94*Math.sin(o*.82)),W));const h=19+51*Math.sin(o*41);ai(this.wings[i*2],ue(0,0,-h)),ai(this.wings[i*2+1],ue(0,0,h))}}view(t=.016){const e=this.nowSec();if(this.mode==="Title")this.camera.fov=62,this.camera.updateProjectionMatrix(),nn(this.camera,I(E.ground(4,-10),T(W,1.65)),ue(4,-1+Math.sin(.085*e)*3.5,0));else if(this.mode==="Shop"){this.camera.fov=62,this.camera.updateProjectionMatrix();const a=nt(I(this.counterPos,T(W,1.53)),T(It,2.1));nn(this.camera,this.shopEye,$s(nt(a,this.shopEye),W))}else if(!this.inStory){this.camera.fov=62,this.camera.updateProjectionMatrix();const a=this.still?0:Math.sin(this.bob)*.032;nn(this.camera,I(E.feet(this.pos),T(W,1.49+a)),ue(this.pitch,this.yaw,0))}const n=this.mode==="Title"||this.inStory||this.mode==="End"?D(0,0,-10):this.mode==="Shop"?this.counterPos:this.pos;E.stream(this.worldRoot,n),this.field.draw(n),this.toolView(t),this.flutter(),this.evening=this.mode==="Title"?.18:Vn(0,1,this.plot.stage/10),this.inStory?(this.playingFilm||this.stageView(),this.evening=this.storyBeat==="Proposal"?.95:this.storyBeat==="Wedding"?.37:.11):this.mode==="End"&&(this.evening=.9),this.skyMesh.position.copy(this.camera.position),this.shared.uTime.value=e;const i={x:this.camera.position.x,y:this.camera.position.y,z:-this.camera.position.z};if(this.shared.uCameraPosU.value.set(i.x,i.y,i.z),Math.abs(this.evening-this.lastEvening)>1e-4){this.lastEvening=this.evening;const a=rn(D(.55,.64-.41*this.evening,1));this.shared.uFlowerSun.value.set(a.x,a.y,a.z),this.shared.uEvening.value=this.evening}const r=this.shared.uFlowerSun.value,o=Wr(n);if(this.shadowCam.position.set(o.x+r.x*75,o.y+r.y*75,o.z-r.z*75),this.shadowCam.lookAt(o),this.shadowCam.updateMatrixWorld(!0),this.shadowCam.updateProjectionMatrix(),this.shared.uShadowMatrix.value.multiplyMatrices(this.shadowCam.projectionMatrix,this.shadowCam.matrixWorldInverse),this.riverVisible=E.waterSound(i)>0||Math.abs(i.x)<E.Rim+15&&i.y<58&&Math.abs(i.z-E.river(i.x))<39.6,this.mode==="Title"&&(this.riverVisible=!1),this.shared.uRiverVisible.value=this.riverVisible?1:0,this.riverVisible){const a=D(i.x,E.Water*2-i.y,i.z),c=new z(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),l=new z(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),h=il(D(c.x,c.y,-c.z),W),u=T(il(D(l.x,l.y,-l.z),W),-1);nn(this.mirrorCam,a,$s(h,u)),this.mirrorCam.fov=this.camera.fov,this.mirrorCam.aspect=this.camera.aspect,this.mirrorCam.updateProjectionMatrix()}if(Te(this.pollen,I(E.feet(n),D(Math.sin(e*.33),.26*Math.sin(e*.76),0))),this.inStory||(this.bouquet.visible=this.mode==="End"),this.mode==="End"){this.bouquet.scale.setScalar(1);const a=new z(.49,-.24,-1.58).applyMatrix4(this.camera.matrixWorld);this.bouquet.position.copy(a),ai(this.bouquet,g0(this.cameraQuatUnity(),ue(-12,Math.sin(e)*6,9)))}}cameraQuatUnity(){const t=this.camera.quaternion;return{x:-t.x,y:-t.y,z:t.z,w:t.w}}moveSparks(){const t=this.nowSec(),e=new z(.099,-.08,-.3).applyMatrix4(this.camera.matrixWorld),n={x:e.x,y:e.y,z:-e.z};for(let i=this.flying.length-1;i>=0;i--){const r=this.flying[i],o=this.mode!=="Walk"?1:(t-r.born)*2.45;if(o>=1){r.mesh.visible=!1,this.flying.splice(i,1);continue}const a=I(qe(r.start,n,Vn(0,1,o)),T(W,Math.sin(o*Bt)*.22));Te(r.mesh,a),r.mesh.scale.setScalar(.052*(1-o))}}paint(){if(this.mode!=="Walk")return;const t=Wr(I(this.counterPos,T(W,4.6)));this.camera.updateMatrixWorld(!0);const e=new z(0,0,-1).applyQuaternion(this.camera.quaternion),i=t.clone().sub(this.camera.position).dot(e);t.project(this.camera);const r=(t.x*.5+.5)*window.innerWidth,o=(1-(t.y*.5+.5))*window.innerHeight,a=Math.min(window.innerWidth/1600,window.innerHeight/900),c=800+(r-window.innerWidth/2)/a,l=450+(o-window.innerHeight/2)/a,h=i>1&&i<75&&r>75&&r<window.innerWidth-75&&o>window.innerHeight*.2&&o<window.innerHeight-70,u=this.towardFlower;this.hud.paintWalk({plot:this.plot,soldReady:this.soldReady,target:this.target,fieldTarget:this.field.target,showNotice:this.clock<this.noticeUntil,lastHaul:this.lastHaul,nearShop:this.nearShop,priorityRemaining:Math.max(0,this.priorityUntil-this.clock),autoBar:this.autoBar,twin:this.twin,couriers:this.couriers,toastText:this.toast,showToast:this.nowSec()<this.toastUntil,distanceToDaisy:hi(u),bearingText:this.bearing(u),hintActive:this.hintUntil>this.clock,shopPinVisible:h,shopPinX:c,shopPinY:l})}renderScene(){if(this.playingFilm)return;this.camera.updateMatrixWorld(!0);const t=this.tool?this.tool.visible:!1;this.tool&&(this.tool.visible=!1),this.scene.overrideMaterial=this.shadowMat,this.skyMesh.visible=!1,this.renderer.setRenderTarget(this.shadowTarget),this.renderer.setClearColor(16777215,1),this.renderer.clear(),this.renderer.render(this.scene,this.shadowCam),this.scene.overrideMaterial=null,this.skyMesh.visible=!0,this.riverVisible&&(this.skyMesh.position.copy(this.mirrorCam.position),this.renderer.setRenderTarget(this.waterTarget),this.renderer.setClearColor(10143721,1),this.renderer.clear(),this.renderer.render(this.scene,this.mirrorCam),this.skyMesh.position.copy(this.camera.position)),this.tool&&(this.tool.visible=t),this.renderer.setRenderTarget(null),this.composer.render()}loop(t){this.rafId=requestAnimationFrame(i=>this.loop(i));const e=Math.min(.25,Math.max(0,(t-this.lastFrame)/1e3)),n=Math.min(.075,e);if(this.lastFrame=t,this.focused&&(this.mode==="Walk"||this.mode==="Shop"||this.inStory&&!this.replayEnding&&(this.storyBeat!=="Request"||!this.plot.openingSeen))&&(this.plot.elapsed+=e),this.inSnow){this.snowUpdate(n,e),this.renderScene(),this.audio.tick(e,this.muted,!1,!1,!1,this.plot.stage,this.plot.space>0,this.plot.ready,this.autoBar,this.clock-this.cutTime,0),this.clearFrameInput();return}if(this.inStory){this.storyInput(n),this.view(n),this.renderScene(),this.audio.tick(e,this.muted,this.finaleFilm,!1,!1,this.plot.stage,this.plot.space>0,this.plot.ready,this.autoBar,this.clock-this.cutTime,E.waterSound(this.pos)),this.clearFrameInput();return}if(this.keysPressed.has("Escape"))this.mode==="Restart"||this.mode==="Walk"?this.setMode("Pause"):this.mode!=="Title"&&this.mode!=="End"&&this.setMode("Walk");else if(this.keysPressed.has("Tab")&&(this.mode==="Shop"||this.mode==="Walk"))this.setMode(this.mode==="Shop"?"Walk":"Shop"),this.mode==="Walk"&&this.requestPointerLockSafe();else if(this.keysPressed.has("KeyM")&&(this.mode==="Letters"||this.mode==="Walk"))this.setMode(this.mode==="Letters"?"Walk":"Letters");else if(this.mode==="Title"&&this.keysPressed.has("KeyN")){this.startSnow(),this.clearFrameInput();return}else this.mode==="Shop"&&this.keysPressed.has("KeyS")?this.sell():this.mode==="Shop"&&(this.keysPressed.has("Digit1")||this.keysPressed.has("Digit2")||this.keysPressed.has("Digit3"))?this.showShelf(this.keysPressed.has("Digit1")?0:this.keysPressed.has("Digit2")?1:2):this.keysPressed.has("Enter")&&(this.mode==="Title"?this.begin():this.mode==="Pause"?(this.setMode("Walk"),this.requestPointerLockSafe()):this.mode==="Shop"&&this.shopEnter());this.mode==="Walk"&&(this.clock+=n,this.cool-=n,this.saveIn-=n,this.walkInput(n),this.saveIn<=0&&this.save()),this.view(n),this.mode==="Walk"&&(this.gather(n),this.dispatch(),this.milestone()),this.moveSparks(),this.renderScene(),this.audio.tick(e,this.muted,this.finaleFilm,this.mode==="Walk",this.mode==="Title",this.plot.stage,this.plot.space>0,this.plot.ready,this.autoBar,this.clock-this.cutTime,E.waterSound(this.pos)),this.paint(),this.clearFrameInput()}clearFrameInput(){this.keysPressed.clear(),this.mouseLeftPressed=!1,this.mouseRightPressed=!1,this.mouseDeltaX=0,this.mouseDeltaY=0}snowGoal(){if(!this.snowRun)return-1;if(this.snowRun.clueCount===3)return this.snowRun.flower;for(let t=0;t<3;t++)if(!this.snowRun.found[t])return this.snowRun.clues[t];return-1}exposed(t){return t>=0&&!!this.snowRun&&this.snowRun.depth[t]<=.04}snowCenter(t){return D((t%Le.Side-5)*cl,oi,(Math.trunc(t/Le.Side)-5)*cl)}startSnow(){this.audio.unlock(),this.inSnow||(this.save(),this.valleyPos={...this.pos},this.valleyYaw=this.yaw,this.valleyPitch=this.pitch),this.snowRun=new Le(Date.now()&2147483647),this.digging=-1,this.winterMessageUntil=0,this.closingSnow=!0,this.snowRoot||this.buildSnow(),this.snowRoot.visible=!0,this.worldRoot.visible=!1;for(let t=0;t<3;t++)Te(this.snowLetters[t],I(this.snowCenter(this.snowRun.clues[t]),T(W,.1)));this.snowFlower&&Te(this.snowFlower,I(this.snowCenter(this.snowRun.flower),T(W,.08))),this.snowMarker&&Te(this.snowMarker,this.snowCenter(this.snowRun.flower)),this.tool&&(this.tool.visible=!1);for(const t of this.drones)t.visible=!1;for(const t of this.insects)t.visible=!1;this.bouquet.visible=!1,this.pos=D(0,oi,-17),this.yaw=0,this.pitch=20,this.pollen.visible=!1,this.setMode("Snow"),this.snowView(),this.requestPointerLockSafe()}leaveSnow(){this.snowRoot&&(this.snowRoot.visible=!1),this.worldRoot.visible=!0,this.pollen.visible=!0,this.pos={...this.valleyPos},this.yaw=this.valleyYaw,this.pitch=this.valleyPitch,this.setMode("Title"),this.view()}buildSnow(){this.snowRoot=new $n,this.snowRoot.name="Snow Surprise clearing",this.scene.add(this.snowRoot);const t=new se;t.quad(D(-22,0,-22),D(-22,0,22),D(22,0,22),D(22,0,-22),k(3627363),k(6787471));const e=t.bake("Frozen garden",this.mat,this.snowRoot,!0,this.shadowMat);Te(e,T(W,oi));const n=k(13952497),i=k(15922687),r=k(7379129),o=k(14413050);for(let p=0;p<Le.Count;p++){const d=new se;d.quad(D(-1.49,0,-1.49),D(-1.49,0,1.49),D(1.49,0,1.49),D(1.49,0,-1.49),n,i);for(let _=0;_<4;_++){const S=ue(0,_*90,0),x=en(S,D(-1.49,0,-1.49)),A=en(S,D(1.49,0,-1.49));d.quad(nt(x,W),nt(A,W),A,x,r,o)}this.snowCaps.push(d.bake(`Snow patch ${p}`,this.mat,this.snowRoot,!1))}const a=new se;for(let p=0;p<44;p++){const d=p*Bt*2/44,_=T(ge(d),24+3*Math.sin(p*3));a.tube(_,I(_,T(W,4)),.23,.13,k(3755864),k(5467504));for(let S=0;S<3;S++)a.cap(I(_,T(W,1+S)),2-S*.4,3-S*.3,k(4482667),k(15069172),9)}const c=a.bake("Snow pines",this.mat,this.snowRoot,!0,this.shadowMat);Te(c,T(W,oi));const l=k(16775400),h=k(16764788);for(let p=0;p<3;p++){const d=new se,_=T(It,.38),S=T(Jt,.265);d.quad(nt(T(_,-1),S),I(T(_,-1),S),I(_,S),nt(_,S),k(15455146),l,0,0,.28),d.tri(I(T(_,-1),S),I(_,S),T(Jt,-.06),l,k(14199664),0,0,.26),d.cap(T(W,.022),.082,.048,k(10101045),k(15615055),12,0,.12),this.snowLetters.push(d.bake(`Buried letter ${p+1}`,this.mat,this.snowRoot,!0,this.shadowMat))}const u=new se;u.bloom(D(),T(W,.45),0,.32,0,!1,!0),this.snowFlower=u.bake("Mira's winter daisy",this.mat,this.snowRoot,!0,this.shadowMat);const f=new se;f.tube(T(W,.04),T(W,.06),1.4,1.4,h,h,24,0,0,1),this.snowMarker=f.bake("Final search patch",this.mat,this.snowRoot,!1);const m=new se;for(let p=0;p<4;p++){const d=ue(0,p*90,0),_=en(d,D(-1.41,0,-1.41)),S=en(d,D(1.41,0,-1.41)),x=en(d,T(Jt,.043));m.quad(_,S,I(S,x),I(_,x),h,l,0,0,1)}this.snowyCursor=m.bake("Dig outline",this.mat,this.snowRoot,!1);const g=new se,v=new Ti(2048);for(let p=0;p<500;p++){const d=D(v.next01()*42-21,v.next01()*12,v.next01()*42-21);g.tri(nt(d,T(It,.025)),I(d,T(It,.025)),I(d,T(W,.07)),l,l,0,0,1)}this.snowflakes=g.bake("Falling snow",this.mat,this.snowRoot,!1)}refreshHunt(){if(!this.snowRun)return;let t=5.55;this.snowAim=-1;const e={x:this.camera.position.x,y:this.camera.position.y,z:-this.camera.position.z},n=new z(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),i={x:n.x,y:n.y,z:-n.z};if(!(i.y>=-.02)){for(let r=0;r<Le.Count;r++){const a=(oi+(this.exposed(r)?.03:.015+.65*this.snowRun.depth[r])-e.y)/i.y;if(a>t||a<0)continue;const c=I(e,T(i,a)),l=this.snowCenter(r);Math.abs(c.x-l.x)>1.5||Math.abs(c.z-l.z)>1.5||(t=a,this.snowAim=r)}if(this.digging>=0){const r=(oi+.665-e.y)/i.y,o=nt(I(e,T(i,r)),this.snowCenter(this.digging));Math.abs(o.x)<1.55&&Math.abs(o.z)<1.55&&Fe(o)<6?this.snowAim=this.digging:this.digging=-1}}}snowUpdate(t,e){if(this.snowRun){if(this.keysPressed.has("Escape")&&(this.mode==="Snow"?this.setMode("SnowPause"):this.mode==="SnowPause"&&(this.setMode("Snow"),this.requestPointerLockSafe())),this.mode==="Snow"){if(this.snowRun.tick(e),this.snowRun.finished){this.setMode("SnowEnd"),this.snowView();return}const n=(this.keys.has("ArrowRight")?1:0)-(this.keys.has("ArrowLeft")?1:0),i=(this.keys.has("ArrowUp")?1:0)-(this.keys.has("ArrowDown")?1:0),r=this.mouseDeltaX+t*800*n,o=this.mouseDeltaY+t*800*i;this.yaw+=sn(r,-280,280)*.104,this.pitch=sn(this.pitch-sn(o,-240,240)*.104,-65,80);const a=(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),c=(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),l=nl(D(a,0,c),1),u=(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?6:3.6)*(this.snowRun.blizzard?.75:1);this.pos=I(this.pos,en(ue(0,this.yaw,0),T(l,t*u))),this.pos.x=sn(this.pos.x,-17,17),this.pos.z=sn(this.pos.z,-17,17);const f=this.keys.has("KeyE")||this.mouseLeftHeld,m=this.keysPressed.has("KeyE")||this.mouseLeftPressed;if(f||(this.closingSnow=!1),this.snowView(),!this.closingSnow&&m&&this.exposed(this.snowAim)){const g=this.snowRun.inspect(this.snowAim);if(g===4){this.recordWin(!0),this.audio.chord(this.muted),this.setMode("SnowEnd"),this.snowView();return}else g>0&&(this.audio.pluck(g,!1,0,this.muted),this.winterMessageUntil=this.snowRun.elapsed+3,this.winterMessage=g===1?`Letter I   /   Row ${Math.trunc(this.snowRun.flower/11)+1}`:g===2?`Letter II   /   Column ${this.snowRun.flower%11+1}`:"Letter III   /   One pink petal")}!this.closingSnow&&f&&this.mode==="Snow"&&this.snowAim>=0&&(this.exposed(this.snowAim)||(this.digging=this.snowAim,this.snowRun.clear(this.snowAim,t),this.exposed(this.snowAim)&&this.audio.pluck(2,!1,0,this.muted))),!f&&this.digging>=0&&!this.exposed(this.digging)&&(this.digging=-1)}if(this.snowView(),this.mode==="Snow"){const n=this.snowGoal(),i=nt(this.snowCenter(n),this.pos),r=D(i.x,0,i.z),o=Qa(this.yaw,Yi.heading(r));this.hud.paintSnow({snowRun:this.snowRun,snowAim:this.snowAim,goal:n,angleDeg:o,distance:hi(r),bearingText:this.bearing(r),winterMessage:this.winterMessage,showMessage:this.winterMessageUntil>this.snowRun.elapsed})}}}snowView(){if(!this.snowRun)return;this.camera.fov=62,this.camera.updateProjectionMatrix(),nn(this.camera,I(this.pos,T(W,1.9)),ue(this.pitch,this.yaw,0)),this.skyMesh.position.copy(this.camera.position),this.evening=.05,this.shared.uEvening.value=this.evening;const t=rn(D(.55,.64-.41*this.evening,1));this.shared.uFlowerSun.value.set(t.x,t.y,t.z),this.shared.uTime.value=this.nowSec(),this.shared.uCameraPosU.value.set(this.camera.position.x,this.camera.position.y,-this.camera.position.z),this.shared.uRiverVisible.value=0,this.riverVisible=!1;const e=Wr(D(0,oi,0));this.shadowCam.position.set(e.x+t.x*75,e.y+t.y*75,e.z-t.z*75),this.shadowCam.lookAt(e),this.shadowCam.updateMatrixWorld(!0),this.shadowCam.updateProjectionMatrix(),this.shared.uShadowMatrix.value.multiplyMatrices(this.shadowCam.projectionMatrix,this.shadowCam.matrixWorldInverse),this.refreshHunt(),this.snowyCursor&&(this.snowyCursor.visible=this.snowAim>=0&&this.mode==="Snow",this.snowAim>=0&&Te(this.snowyCursor,I(this.snowCenter(this.snowAim),T(W,this.exposed(this.snowAim)?.04:.04+this.snowRun.depth[this.snowAim]*.65))));for(let n=0;n<Le.Count;n++){const i=this.snowCaps[n];i&&(Te(i,I(this.snowCenter(n),T(W,.015+this.snowRun.depth[n]*.65))),i.visible=this.snowRun.depth[n]>.04)}for(let n=0;n<3;n++)this.snowLetters[n]&&(this.snowLetters[n].visible=!this.snowRun.found[n]&&this.exposed(this.snowRun.clues[n]));if(this.snowFlower&&(this.snowFlower.visible=this.exposed(this.snowRun.flower)||this.snowRun.won),this.snowMarker&&(Te(this.snowMarker,I(this.snowCenter(this.snowRun.flower),T(W,this.exposed(this.snowRun.flower)?0:.65*this.snowRun.depth[this.snowRun.flower]))),this.snowMarker.visible=this.snowRun.clueCount===3&&!this.snowRun.won),this.snowflakes){const n=this.snowRun.elapsed*(this.snowRun.blizzard?4:1.5)%4;Te(this.snowflakes,D(Math.sin(this.snowRun.elapsed*.7)*2,oi+3-n,0))}}destroy(){cancelAnimationFrame(this.rafId),this.save(),this.releaseFilm(),this.renderer.dispose()}}function hl(){const s=document.getElementById("game-canvas"),t=document.getElementById("hud-stage"),e=document.getElementById("film-layer"),n=document.getElementById("film-video"),i=document.getElementById("loading-screen");if(!(!s||!t||!e||!n)){try{new Yi(s,t,e,n)}catch(r){console.error("Failed to start Just One Flower:",r),i&&(i.innerHTML='<div class="title">Just One</div><div class="accent">Flower</div><div class="sub" style="color:#ff958c;letter-spacing:0.06em;text-transform:none;max-width:480px;text-align:center;">Unable to initialize WebGL. Please open in a modern browser with hardware or WebGL support enabled.</div>');return}i&&(i.style.opacity="0",setTimeout(()=>{i.remove()},340))}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>setTimeout(hl,16)):setTimeout(hl,16);
