(()=>{var ih=0,$o=1,sh=2;var ia=1,rh=2,zn=3,ai=0,sn=1,kn=2;var ii=0,Ki=1,Ko=2,jo=3,Qo=4,ah=5,vi=100,oh=101,ch=102,tc=103,ec=104,lh=200,hh=201,uh=202,fh=203,qa=204,Ya=205,dh=206,ph=207,mh=208,gh=209,xh=210,_h=211,vh=212,yh=213,bh=214,Mh=0,Sh=1,wh=2,wr=3,Eh=4,Ah=5,Th=6,Ch=7,Fo=0,Rh=1,Ph=2,si=0,Lh=1,Ih=2,Dh=3,Uh=4,Nh=5,Oh=6;var Rl=300,ts=301,es=302,Za=303,Ja=304,sa=306,$a=1e3,En=1001,Ka=1002,Qe=1003,nc=1004;var ua=1005;var dn=1006,Fh=1007;var Rs=1008;var ri=1009,Bh=1010,zh=1011,Bo=1012,Pl=1013,ei=1014,ni=1015,Ps=1016,Ll=1017,Il=1018,bi=1020,kh=1021,An=1023,Vh=1024,Hh=1025,Mi=1026,ns=1027,Gh=1028,Dl=1029,Wh=1030,Ul=1031,Nl=1033,fa=33776,da=33777,pa=33778,ma=33779,ic=35840,sc=35841,rc=35842,ac=35843,Ol=36196,oc=37492,cc=37496,lc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,xc=37816,_c=37817,vc=37818,yc=37819,bc=37820,Mc=37821,ga=36492,Sc=36494,wc=36495,Xh=36283,Ec=36284,Ac=36285,Tc=36286;var Er=2300,Ar=2301,xa=2302,Cc=2400,Rc=2401,Pc=2402;var Fl=3e3,Si=3001,qh=3200,Yh=3201,Bl=0,Zh=1,pn="",Ce="srgb",Hn="srgb-linear",zo="display-p3",ra="display-p3-linear",Tr="linear",we="srgb",Cr="rec709",Rr="p3";var Pi=7680;var Lc=519,Jh=512,$h=513,Kh=514,zl=515,jh=516,Qh=517,tu=518,eu=519,Ic=35044;var Dc="300 es",ja=1035,Vn=2e3,Pr=2001,oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _a=Math.PI/180,Qa=180/Math.PI;function ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function nu(i,t){return(i%t+t)%t}function va(i,t,e){return(1-e)*i+e*t}function Uc(i){return(i&i-1)===0&&i!==0}function to(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],m=n[5],x=n[8],v=s[0],p=s[3],u=s[6],A=s[1],_=s[4],w=s[7],z=s[2],B=s[5],D=s[8];return r[0]=o*v+a*A+c*z,r[3]=o*p+a*_+c*B,r[6]=o*u+a*w+c*D,r[1]=l*v+h*A+f*z,r[4]=l*p+h*_+f*B,r[7]=l*u+h*w+f*D,r[2]=d*v+m*A+x*z,r[5]=d*p+m*_+x*B,r[8]=d*u+m*w+x*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,m=l*r-o*c,x=e*f+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ya=new re;function kl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iu(){let i=Lr("canvas");return i.style.display="block",i}var Nc={};function ws(i){i in Nc||(Nc[i]=!0,console.warn(i))}var Oc=new re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fc=new re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Js={[Hn]:{transfer:Tr,primaries:Cr,toReference:i=>i,fromReference:i=>i},[Ce]:{transfer:we,primaries:Cr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ra]:{transfer:Tr,primaries:Rr,toReference:i=>i.applyMatrix3(Fc),fromReference:i=>i.applyMatrix3(Oc)},[zo]:{transfer:we,primaries:Rr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Fc),fromReference:i=>i.applyMatrix3(Oc).convertLinearToSRGB()}},su=new Set([Hn,ra]),xe={enabled:!0,_workingColorSpace:Hn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!su.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Js[t].toReference,s=Js[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Js[i].primaries},getTransfer:function(i){return i===pn?Tr:Js[i].transfer}};function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ba(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Li,Ir=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Li===void 0&&(Li=Lr("canvas")),Li.width=t.width,Li.height=t.height;let n=Li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ru=0,Dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=ls(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ma(s[o].image)):r.push(Ma(s[o]))}else r=Ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ir.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var au=0,mn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=En,s=En,r=dn,o=Rs,a=An,c=ri,l=i.DEFAULT_ANISOTROPY,h=pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=ls(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Si?Ce:pn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $a:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $a:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ce?Si:Fl}set encoding(t){ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Si?Ce:pn}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Rl;mn.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],x=c[9],v=c[2],p=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+v)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,w=(m+1)/2,z=(u+1)/2,B=(h+d)/4,D=(f+v)/4,tt=(x+p)/4;return _>w&&_>z?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=B/n,r=D/n):w>z?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=B/s,r=tt/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=D/r,s=tt/r),this.set(n,s,r,e),this}let A=Math.sqrt((p-x)*(p-x)+(f-v)*(f-v)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(p-x)/A,this.y=(f-v)/A,this.z=(d-h)/A,this.w=Math.acos((l+m+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(ws("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Si?Ce:pn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new mn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Dr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ur=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var no=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],m=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=x,t[e+3]=v;return}if(f!==v||c!==d||l!==m||h!==x){let p=1-a,u=c*d+l*m+h*x+f*v,A=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){let z=Math.sqrt(_),B=Math.atan2(z,u*A);p=Math.sin(p*B)/z,a=Math.sin(a*B)/z}let w=a*A;if(c=c*p+d*w,l=l*p+m*w,h=h*p+x*w,f=f*p+v*w,p===1-a){let z=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=z,l*=z,h*=z,f*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+h*f+c*m-l*d,t[e+1]=c*x+h*d+l*f-a*m,t[e+2]=l*x+h*m+a*d-c*f,t[e+3]=h*x-a*f-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f-d*m*x;break;case"YXZ":this._x=d*h*f+l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f+d*m*x;break;case"ZXY":this._x=d*h*f-l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f-d*m*x;break;case"ZYX":this._x=d*h*f-l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f+d*m*x;break;case"YZX":this._x=d*h*f+l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f-d*m*x;break;case"XZY":this._x=d*h*f-l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sa=new H,Bc=new In,Tn=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$s.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$s.copy(n.boundingBox)),$s.applyMatrix4(t.matrixWorld),this.union($s)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Ks.subVectors(this.max,_s),Ii.subVectors(t.a,_s),Di.subVectors(t.b,_s),Ui.subVectors(t.c,_s),$n.subVectors(Di,Ii),Kn.subVectors(Ui,Di),pi.subVectors(Ii,Ui);let e=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-pi.z,pi.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,pi.z,0,-pi.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-pi.y,pi.x,0];return!wa(e,Ii,Di,Ui,Ks)||(e=[1,0,0,0,1,0,0,0,1],!wa(e,Ii,Di,Ui,Ks))?!1:(js.crossVectors($n,Kn),e=[js.x,js.y,js.z],wa(e,Ii,Di,Ui,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Un=[new H,new H,new H,new H,new H,new H,new H,new H],bn=new H,$s=new Tn,Ii=new H,Di=new H,Ui=new H,$n=new H,Kn=new H,pi=new H,_s=new H,Ks=new H,js=new H,mi=new H;function wa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mi.fromArray(i,r);let a=s.x*Math.abs(mi.x)+s.y*Math.abs(mi.y)+s.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ou=new Tn,vs=new H,Ea=new H,ci=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(Ea)),this.expandByPoint(vs.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new H,Aa=new H,Qs=new H,jn=new H,Ta=new H,tr=new H,Ca=new H,Ls=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Aa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qs),a=jn.dot(this.direction),c=-jn.dot(Qs),l=jn.lengthSq(),h=Math.abs(1-o*o),f,d,m,x;if(h>0)if(f=o*c-a,d=o*a-c,x=r*h,f>=0)if(d>=-x)if(d<=x){let v=1/h;f*=v,d*=v,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Aa).addScaledVector(Qs,d),m}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,s,r){Ta.subVectors(e,t),tr.subVectors(n,t),Ca.crossVectors(Ta,tr);let o=this.direction.dot(Ca),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let c=a*this.direction.dot(tr.crossVectors(jn,tr));if(c<0)return null;let l=a*this.direction.dot(Ta.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(Ca);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ye=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,d,m,x,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,m,x,v,p)}set(t,e,n,s,r,o,a,c,l,h,f,d,m,x,v,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=x,u[11]=v,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*f,x=a*h,v=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=x+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*f,x=l*h,v=l*f;e[0]=d+v*a,e[4]=x*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-x,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*f,x=l*h,v=l*f;e[0]=d-v*a,e[4]=-o*f,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*f,x=a*h,v=a*f;e[0]=c*h,e[4]=x*l-m,e[8]=d*l+v,e[1]=c*f,e[5]=v*l+d,e[9]=m*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,x=a*c,v=a*l;e[0]=c*h,e[4]=v-d*f,e[8]=x*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+x,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*c,m=o*l,x=a*c,v=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+v,e[5]=o*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=a*h,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cu,t,lu)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Qn.crossVectors(n,rn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Qn.crossVectors(n,rn)),Qn.normalize(),er.crossVectors(rn,Qn),s[0]=Qn.x,s[4]=er.x,s[8]=rn.x,s[1]=Qn.y,s[5]=er.y,s[9]=rn.y,s[2]=Qn.z,s[6]=er.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],m=n[13],x=n[2],v=n[6],p=n[10],u=n[14],A=n[3],_=n[7],w=n[11],z=n[15],B=s[0],D=s[4],tt=s[8],S=s[12],P=s[1],q=s[5],lt=s[9],St=s[13],V=s[2],Q=s[6],ht=s[10],xt=s[14],pt=s[3],nt=s[7],yt=s[11],_t=s[15];return r[0]=o*B+a*P+c*V+l*pt,r[4]=o*D+a*q+c*Q+l*nt,r[8]=o*tt+a*lt+c*ht+l*yt,r[12]=o*S+a*St+c*xt+l*_t,r[1]=h*B+f*P+d*V+m*pt,r[5]=h*D+f*q+d*Q+m*nt,r[9]=h*tt+f*lt+d*ht+m*yt,r[13]=h*S+f*St+d*xt+m*_t,r[2]=x*B+v*P+p*V+u*pt,r[6]=x*D+v*q+p*Q+u*nt,r[10]=x*tt+v*lt+p*ht+u*yt,r[14]=x*S+v*St+p*xt+u*_t,r[3]=A*B+_*P+w*V+z*pt,r[7]=A*D+_*q+w*Q+z*nt,r[11]=A*tt+_*lt+w*ht+z*yt,r[15]=A*S+_*St+w*xt+z*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],m=t[14],x=t[3],v=t[7],p=t[11],u=t[15];return x*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*m-n*c*m)+v*(+e*c*m-e*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+p*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*h-n*l*h)+u*(-s*a*h-e*c*f+e*a*d+s*o*f-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],m=t[11],x=t[12],v=t[13],p=t[14],u=t[15],A=f*p*l-v*d*l+v*c*m-a*p*m-f*c*u+a*d*u,_=x*d*l-h*p*l-x*c*m+o*p*m+h*c*u-o*d*u,w=h*v*l-x*f*l+x*a*m-o*v*m-h*a*u+o*f*u,z=x*f*c-h*v*c-x*a*d+o*v*d+h*a*p-o*f*p,B=e*A+n*_+s*w+r*z;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/B;return t[0]=A*D,t[1]=(v*d*r-f*p*r-v*s*m+n*p*m+f*s*u-n*d*u)*D,t[2]=(a*p*r-v*c*r+v*s*l-n*p*l-a*s*u+n*c*u)*D,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*m-n*c*m)*D,t[4]=_*D,t[5]=(h*p*r-x*d*r+x*s*m-e*p*m-h*s*u+e*d*u)*D,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*u-e*c*u)*D,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*m+e*c*m)*D,t[8]=w*D,t[9]=(x*f*r-h*v*r-x*n*m+e*v*m+h*n*u-e*f*u)*D,t[10]=(o*v*r-x*a*r+x*n*l-e*v*l-o*n*u+e*a*u)*D,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*m-e*a*m)*D,t[12]=z*D,t[13]=(h*v*s-x*f*s+x*n*d-e*v*d-h*n*p+e*f*p)*D,t[14]=(x*a*s-o*v*s-x*n*c+e*v*c+o*n*p-e*a*p)*D,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,m=r*h,x=r*f,v=o*h,p=o*f,u=a*f,A=c*l,_=c*h,w=c*f,z=n.x,B=n.y,D=n.z;return s[0]=(1-(v+u))*z,s[1]=(m+w)*z,s[2]=(x-_)*z,s[3]=0,s[4]=(m-w)*B,s[5]=(1-(d+u))*B,s[6]=(p+A)*B,s[7]=0,s[8]=(x+_)*D,s[9]=(p-A)*D,s[10]=(1-(d+v))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ni.set(s[0],s[1],s[2]).length(),o=Ni.set(s[4],s[5],s[6]).length(),a=Ni.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let l=1/r,h=1/o,f=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(a===Vn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Pr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(o-r),d=(e+t)*l,m=(n+s)*h,x,v;if(a===Vn)x=(o+r)*f,v=-2*f;else if(a===Pr)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ni=new H,Mn=new ye,cu=new H(0,0,0),lu=new H(1,1,1),Qn=new H,er=new H,rn=new H,zc=new ye,kc=new In,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kc.setFromEuler(this),this.setFromQuaternion(kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hu=0,Vc=new H,Oi=new In,On=new ye,nr=new H,ys=new H,uu=new H,fu=new In,Hc=new H(1,0,0),Gc=new H(0,1,0),Wc=new H(0,0,1),du={type:"added"},pu={type:"removed"},Ye=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new is,n=new In,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new re}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Wc,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ys,nr,this.up):On.lookAt(nr,ys,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(On),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(du)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pu)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new H(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new H,Fn=new H,Ra=new H,Bn=new H,Fi=new H,Bi=new H,Xc=new H,Pa=new H,La=new H,Ia=new H,ir=!1,Yi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Fn.subVectors(n,e),Ra.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(Fn),c=Sn.dot(Ra),l=Fn.dot(Fn),h=Fn.dot(Ra),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getUV(t,e,n,s,r,o,a,c){return ir===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ir=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(o,Bn.y),c.addScaledVector(a,Bn.z),c)}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Fn.subVectors(t,e),Sn.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Sn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return ir===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ir=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fi.subVectors(s,n),Bi.subVectors(r,n),Pa.subVectors(t,n);let c=Fi.dot(Pa),l=Bi.dot(Pa);if(c<=0&&l<=0)return e.copy(n);La.subVectors(t,s);let h=Fi.dot(La),f=Bi.dot(La);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Fi,o);Ia.subVectors(t,r);let m=Fi.dot(Ia),x=Bi.dot(Ia);if(x>=0&&m<=x)return e.copy(r);let v=m*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Bi,a);let p=h*x-m*f;if(p<=0&&f-h>=0&&m-x>=0)return Xc.subVectors(r,s),a=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Xc,a);let u=1/(p+v+d);return o=v*u,a=d*u,e.copy(n).addScaledVector(Fi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},sr={h:0,s:0,l:0};function Da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=nu(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Da(o,r,t+1/3),this.g=Da(o,r,t),this.b=Da(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=Vl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=ba(t.r),this.g=ba(t.g),this.b=ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return xe.fromWorkingColorSpace(Xe.copy(this),t),Math.round(qe(Xe.r*255,0,255))*65536+Math.round(qe(Xe.g*255,0,255))*256+Math.round(qe(Xe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ce){xe.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(sr);let n=va(ti.h,sr.h,e),s=va(ti.s,sr.s,e),r=va(ti.l,sr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new ae;ae.NAMES=Vl;var mu=0,li=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Ki,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ue=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new H,rr=new It,on=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rr.fromBufferAttribute(this,e),rr.applyMatrix3(t),this.setXY(e,rr.x,rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ic&&(t.usage=this.usage),t}};var Nr=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Or=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}};var gu=0,fn=new ye,Ua=new Ye,zi=new H,an=new Tn,bs=new Tn,ke=new H,Pe=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kl(t)?Or:Nr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zi).negate(),this.translate(zi.x,zi.y,zi.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new oe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(an.min,bs.min),an.expandByPoint(ke),ke.addVectors(an.max,bs.max),an.expandByPoint(ke)):(an.expandByPoint(bs.min),an.expandByPoint(bs.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(zi.fromBufferAttribute(t,l),ke.add(zi)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let P=0;P<a;P++)l[P]=new H,h[P]=new H;let f=new H,d=new H,m=new H,x=new It,v=new It,p=new It,u=new H,A=new H;function _(P,q,lt){f.fromArray(s,P*3),d.fromArray(s,q*3),m.fromArray(s,lt*3),x.fromArray(o,P*2),v.fromArray(o,q*2),p.fromArray(o,lt*2),d.sub(f),m.sub(f),v.sub(x),p.sub(x);let St=1/(v.x*p.y-p.x*v.y);isFinite(St)&&(u.copy(d).multiplyScalar(p.y).addScaledVector(m,-v.y).multiplyScalar(St),A.copy(m).multiplyScalar(v.x).addScaledVector(d,-p.x).multiplyScalar(St),l[P].add(u),l[q].add(u),l[lt].add(u),h[P].add(A),h[q].add(A),h[lt].add(A))}let w=this.groups;w.length===0&&(w=[{start:0,count:n.length}]);for(let P=0,q=w.length;P<q;++P){let lt=w[P],St=lt.start,V=lt.count;for(let Q=St,ht=St+V;Q<ht;Q+=3)_(n[Q+0],n[Q+1],n[Q+2])}let z=new H,B=new H,D=new H,tt=new H;function S(P){D.fromArray(r,P*3),tt.copy(D);let q=l[P];z.copy(q),z.sub(D.multiplyScalar(D.dot(q))).normalize(),B.crossVectors(tt,q);let St=B.dot(h[P])<0?-1:1;c[P*4]=z.x,c[P*4+1]=z.y,c[P*4+2]=z.z,c[P*4+3]=St}for(let P=0,q=w.length;P<q;++P){let lt=w[P],St=lt.start,V=lt.count;for(let Q=St,ht=St+V;Q<ht;Q+=3)S(n[Q+0]),S(n[Q+1]),S(n[Q+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,f=new H;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),m=0,x=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*h;for(let u=0;u<h;u++)d[x++]=l[m++]}return new on(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qc=new ye,gi=new Ls,ar=new ci,Yc=new H,ki=new H,Vi=new H,Hi=new H,Na=new H,or=new H,cr=new It,lr=new It,hr=new It,Zc=new H,Jc=new H,$c=new H,ur=new H,fr=new H,he=class extends Ye{constructor(t=new Pe,e=new ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){or.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Na.fromBufferAttribute(f,t),o?or.addScaledVector(Na,h):or.addScaledVector(Na.sub(e),h))}e.add(or)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(ar.containsPoint(gi.origin)===!1&&(gi.intersectSphere(ar,Yc)===null||gi.origin.distanceToSquared(Yc)>(t.far-t.near)**2))&&(qc.copy(r).invert(),gi.copy(t.ray).applyMatrix4(qc),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let p=d[x],u=o[p.materialIndex],A=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let w=A,z=_;w<z;w+=3){let B=a.getX(w),D=a.getX(w+1),tt=a.getX(w+2);s=dr(this,u,t,n,l,h,f,B,D,tt),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=x,u=v;p<u;p+=3){let A=a.getX(p),_=a.getX(p+1),w=a.getX(p+2);s=dr(this,o,t,n,l,h,f,A,_,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let p=d[x],u=o[p.materialIndex],A=Math.max(p.start,m.start),_=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let w=A,z=_;w<z;w+=3){let B=w,D=w+1,tt=w+2;s=dr(this,u,t,n,l,h,f,B,D,tt),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=x,u=v;p<u;p+=3){let A=p,_=p+1,w=p+2;s=dr(this,o,t,n,l,h,f,A,_,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function xu(i,t,e,n,s,r,o,a){let c;if(t.side===sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ai,a),c===null)return null;fr.copy(a),fr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fr);return l<e.near||l>e.far?null:{distance:l,point:fr.clone(),object:i}}function dr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ki),i.getVertexPosition(c,Vi),i.getVertexPosition(l,Hi);let h=xu(i,t,e,n,ki,Vi,Hi,ur);if(h){s&&(cr.fromBufferAttribute(s,a),lr.fromBufferAttribute(s,c),hr.fromBufferAttribute(s,l),h.uv=Yi.getInterpolation(ur,ki,Vi,Hi,cr,lr,hr,new It)),r&&(cr.fromBufferAttribute(r,a),lr.fromBufferAttribute(r,c),hr.fromBufferAttribute(r,l),h.uv1=Yi.getInterpolation(ur,ki,Vi,Hi,cr,lr,hr,new It),h.uv2=h.uv1),o&&(Zc.fromBufferAttribute(o,a),Jc.fromBufferAttribute(o,c),$c.fromBufferAttribute(o,l),h.normal=Yi.getInterpolation(ur,ki,Vi,Hi,Zc,Jc,$c,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};Yi.getNormal(ki,Vi,Hi,f.normal),h.face=f}return h}var cn=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function x(v,p,u,A,_,w,z,B,D,tt,S){let P=w/D,q=z/tt,lt=w/2,St=z/2,V=B/2,Q=D+1,ht=tt+1,xt=0,pt=0,nt=new H;for(let yt=0;yt<ht;yt++){let _t=yt*q-St;for(let Lt=0;Lt<Q;Lt++){let ct=Lt*P-lt;nt[v]=ct*A,nt[p]=_t*_,nt[u]=V,l.push(nt.x,nt.y,nt.z),nt[v]=0,nt[p]=0,nt[u]=B>0?1:-1,h.push(nt.x,nt.y,nt.z),f.push(Lt/D),f.push(1-yt/tt),xt+=1}}for(let yt=0;yt<tt;yt++)for(let _t=0;_t<D;_t++){let Lt=d+_t+Q*yt,ct=d+_t+Q*(yt+1),M=d+(_t+1)+Q*(yt+1),I=d+(_t+1)+Q*yt;c.push(Lt,ct,I),c.push(ct,M,I),pt+=6}a.addGroup(m,pt,S),m+=pt,d+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ss(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=ss(i[e]);for(let s in n)t[s]=n[s]}return t}function _u(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hl(i){return i.getRenderTarget()===null?i.outputColorSpace:xe.workingColorSpace}var vu={clone:ss,merge:je},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ss(t.uniforms),this.uniformsGroups=_u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fr=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tn=class extends Fr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_a*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gi=-90,Wi=1,io=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(Gi,Wi,t,e);s.layers=this.layers,this.add(s);let r=new tn(Gi,Wi,t,e);r.layers=this.layers,this.add(r);let o=new tn(Gi,Wi,t,e);o.layers=this.layers,this.add(o);let a=new tn(Gi,Wi,t,e);a.layers=this.layers,this.add(a);let c=new tn(Gi,Wi,t,e);c.layers=this.layers,this.add(c);let l=new tn(Gi,Wi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Br=class extends mn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ts,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},so=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(ws("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Si?Ce:pn),this.texture=new Br(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:ii});r.uniforms.tEquirect.value=e;let o=new he(s,r),a=e.minFilter;return e.minFilter===Rs&&(e.minFilter=dn),new io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oa=new H,Mu=new H,Su=new re,wn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oa.subVectors(n,e).cross(Mu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Su.getNormalMatrix(t),s=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new ci,pr=new H,Ds=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],m=s[8],x=s[9],v=s[10],p=s[11],u=s[12],A=s[13],_=s[14],w=s[15];if(n[0].setComponents(c-r,d-l,p-m,w-u).normalize(),n[1].setComponents(c+r,d+l,p+m,w+u).normalize(),n[2].setComponents(c+o,d+h,p+x,w+A).normalize(),n[3].setComponents(c-o,d-h,p-x,w-A).normalize(),n[4].setComponents(c-a,d-f,p-v,w-_).normalize(),e===Vn)n[5].setComponents(c+a,d+f,p+v,w+_).normalize();else if(e===Pr)n[5].setComponents(a,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pr.x=s.normal.x>0?t.max.x:t.min.x,pr.y=s.normal.y>0?t.max.y:t.min.y,pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wu(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let f=l.array,d=l.usage,m=f.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,f,d),l.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,f){let d=h.array,m=h._updateRange,x=h.updateRanges;if(i.bindBuffer(f,l),m.count===-1&&x.length===0&&i.bufferSubData(f,0,d),x.length!==0){for(let v=0,p=x.length;v<p;v++){let u=x[v];e?i.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d,u.start,u.count):i.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(f,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):i.bufferSubData(f,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=n.get(l);if(f===void 0)n.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:o,remove:a,update:c}}var wi=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,m=[],x=[],v=[],p=[];for(let u=0;u<h;u++){let A=u*d-o;for(let _=0;_<l;_++){let w=_*f-r;x.push(w,-A,0),v.push(0,0,1),p.push(_/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let A=0;A<a;A++){let _=A+l*u,w=A+l*(u+1),z=A+1+l*(u+1),B=A+1+l*u;m.push(_,w,B),m.push(w,z,B)}this.setIndex(m),this.setAttribute("position",new oe(x,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Au=`#ifdef USE_ALPHAHASH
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
#endif`,Tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Pu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lu=`#ifdef USE_AOMAP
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
#endif`,Iu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Du=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Uu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ou=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bu=`#ifdef USE_IRIDESCENCE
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
#endif`,zu=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Zu=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$u=`vec3 transformedNormal = objectNormal;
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
#endif`,Ku=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",nf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,sf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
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
#endif`,lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,df=`#ifdef USE_GRADIENTMAP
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
}`,pf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,vf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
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
#endif`,Ef=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Af=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Gf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,td=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,id=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ad=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,od=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,cd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ud=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pd=`#ifdef USE_SKINNING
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
#endif`,md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_d=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vd=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yd=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ad=`uniform sampler2D t2D;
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ld=`#include <common>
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
}`,Id=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Dd=`#define DISTANCE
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
}`,Ud=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Nd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Od=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fd=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zd=`#include <common>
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
}`,kd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Vd=`#define LAMBERT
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
}`,Hd=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Gd=`#define MATCAP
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
}`,Wd=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xd=`#define NORMAL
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
}`,qd=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yd=`#define PHONG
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
}`,Zd=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Jd=`#define STANDARD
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
}`,$d=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kd=`#define TOON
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
}`,jd=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qd=`uniform float size;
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
}`,tp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ep=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,np=`uniform vec3 color;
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
}`,ip=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,sp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ee={alphahash_fragment:Eu,alphahash_pars_fragment:Au,alphamap_fragment:Tu,alphamap_pars_fragment:Cu,alphatest_fragment:Ru,alphatest_pars_fragment:Pu,aomap_fragment:Lu,aomap_pars_fragment:Iu,batching_pars_vertex:Du,batching_vertex:Uu,begin_vertex:Nu,beginnormal_vertex:Ou,bsdfs:Fu,iridescence_fragment:Bu,bumpmap_pars_fragment:zu,clipping_planes_fragment:ku,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Hu,clipping_planes_vertex:Gu,color_fragment:Wu,color_pars_fragment:Xu,color_pars_vertex:qu,color_vertex:Yu,common:Zu,cube_uv_reflection_fragment:Ju,defaultnormal_vertex:$u,displacementmap_pars_vertex:Ku,displacementmap_vertex:ju,emissivemap_fragment:Qu,emissivemap_pars_fragment:tf,colorspace_fragment:ef,colorspace_pars_fragment:nf,envmap_fragment:sf,envmap_common_pars_fragment:rf,envmap_pars_fragment:af,envmap_pars_vertex:of,envmap_physical_pars_fragment:vf,envmap_vertex:cf,fog_vertex:lf,fog_pars_vertex:hf,fog_fragment:uf,fog_pars_fragment:ff,gradientmap_pars_fragment:df,lightmap_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:xf,lights_pars_begin:_f,lights_toon_fragment:yf,lights_toon_pars_fragment:bf,lights_phong_fragment:Mf,lights_phong_pars_fragment:Sf,lights_physical_fragment:wf,lights_physical_pars_fragment:Ef,lights_fragment_begin:Af,lights_fragment_maps:Tf,lights_fragment_end:Cf,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Lf,logdepthbuf_vertex:If,map_fragment:Df,map_pars_fragment:Uf,map_particle_fragment:Nf,map_particle_pars_fragment:Of,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Bf,morphcolor_vertex:zf,morphnormal_vertex:kf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Hf,normal_fragment_begin:Gf,normal_fragment_maps:Wf,normal_pars_fragment:Xf,normal_pars_vertex:qf,normal_vertex:Yf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:$f,clearcoat_pars_fragment:Kf,iridescence_pars_fragment:jf,opaque_fragment:Qf,packing:td,premultiplied_alpha_fragment:ed,project_vertex:nd,dithering_fragment:id,dithering_pars_fragment:sd,roughnessmap_fragment:rd,roughnessmap_pars_fragment:ad,shadowmap_pars_fragment:od,shadowmap_pars_vertex:cd,shadowmap_vertex:ld,shadowmask_pars_fragment:hd,skinbase_vertex:ud,skinning_pars_vertex:fd,skinning_vertex:dd,skinnormal_vertex:pd,specularmap_fragment:md,specularmap_pars_fragment:gd,tonemapping_fragment:xd,tonemapping_pars_fragment:_d,transmission_fragment:vd,transmission_pars_fragment:yd,uv_pars_fragment:bd,uv_pars_vertex:Md,uv_vertex:Sd,worldpos_vertex:wd,background_vert:Ed,background_frag:Ad,backgroundCube_vert:Td,backgroundCube_frag:Cd,cube_vert:Rd,cube_frag:Pd,depth_vert:Ld,depth_frag:Id,distanceRGBA_vert:Dd,distanceRGBA_frag:Ud,equirect_vert:Nd,equirect_frag:Od,linedashed_vert:Fd,linedashed_frag:Bd,meshbasic_vert:zd,meshbasic_frag:kd,meshlambert_vert:Vd,meshlambert_frag:Hd,meshmatcap_vert:Gd,meshmatcap_frag:Wd,meshnormal_vert:Xd,meshnormal_frag:qd,meshphong_vert:Yd,meshphong_frag:Zd,meshphysical_vert:Jd,meshphysical_frag:$d,meshtoon_vert:Kd,meshtoon_frag:jd,points_vert:Qd,points_frag:tp,shadow_vert:ep,shadow_frag:np,sprite_vert:ip,sprite_frag:sp},Dt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Ln={basic:{uniforms:je([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:je([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:je([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:je([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:je([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ae(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:je([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:je([Dt.points,Dt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:je([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:je([Dt.common,Dt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:je([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:je([Dt.sprite,Dt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:je([Dt.common,Dt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:je([Dt.lights,Dt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Ln.physical={uniforms:je([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var mr={r:0,b:0,g:0};function rp(i,t,e,n,s,r,o){let a=new ae(0),c=r===!0?0:1,l,h,f=null,d=0,m=null;function x(p,u){let A=!1,_=u.isScene===!0?u.background:null;_&&_.isTexture&&(_=(u.backgroundBlurriness>0?e:t).get(_)),_===null?v(a,c):_&&_.isColor&&(v(_,1),A=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||A)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===sa)?(h===void 0&&(h=new he(new cn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:ss(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=xe.getTransfer(_.colorSpace)!==we,(f!==_||d!==_.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new he(new wi(2,2),new Wn({name:"BackgroundMaterial",uniforms:ss(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=xe.getTransfer(_.colorSpace)!==we,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,u){p.getRGB(mr,Hl(i)),n.buffers.color.setClear(mr.r,mr.g,mr.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),c=u,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,v(a,c)},render:x}}function ap(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function f(V,Q,ht,xt,pt){let nt=!1;if(o){let yt=v(xt,ht,Q);l!==yt&&(l=yt,m(l.object)),nt=u(V,xt,ht,pt),nt&&A(V,xt,ht,pt)}else{let yt=Q.wireframe===!0;(l.geometry!==xt.id||l.program!==ht.id||l.wireframe!==yt)&&(l.geometry=xt.id,l.program=ht.id,l.wireframe=yt,nt=!0)}pt!==null&&e.update(pt,i.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,tt(V,Q,ht,xt),pt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(V){return n.isWebGL2?i.bindVertexArray(V):r.bindVertexArrayOES(V)}function x(V){return n.isWebGL2?i.deleteVertexArray(V):r.deleteVertexArrayOES(V)}function v(V,Q,ht){let xt=ht.wireframe===!0,pt=a[V.id];pt===void 0&&(pt={},a[V.id]=pt);let nt=pt[Q.id];nt===void 0&&(nt={},pt[Q.id]=nt);let yt=nt[xt];return yt===void 0&&(yt=p(d()),nt[xt]=yt),yt}function p(V){let Q=[],ht=[],xt=[];for(let pt=0;pt<s;pt++)Q[pt]=0,ht[pt]=0,xt[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:ht,attributeDivisors:xt,object:V,attributes:{},index:null}}function u(V,Q,ht,xt){let pt=l.attributes,nt=Q.attributes,yt=0,_t=ht.getAttributes();for(let Lt in _t)if(_t[Lt].location>=0){let M=pt[Lt],I=nt[Lt];if(I===void 0&&(Lt==="instanceMatrix"&&V.instanceMatrix&&(I=V.instanceMatrix),Lt==="instanceColor"&&V.instanceColor&&(I=V.instanceColor)),M===void 0||M.attribute!==I||I&&M.data!==I.data)return!0;yt++}return l.attributesNum!==yt||l.index!==xt}function A(V,Q,ht,xt){let pt={},nt=Q.attributes,yt=0,_t=ht.getAttributes();for(let Lt in _t)if(_t[Lt].location>=0){let M=nt[Lt];M===void 0&&(Lt==="instanceMatrix"&&V.instanceMatrix&&(M=V.instanceMatrix),Lt==="instanceColor"&&V.instanceColor&&(M=V.instanceColor));let I={};I.attribute=M,M&&M.data&&(I.data=M.data),pt[Lt]=I,yt++}l.attributes=pt,l.attributesNum=yt,l.index=xt}function _(){let V=l.newAttributes;for(let Q=0,ht=V.length;Q<ht;Q++)V[Q]=0}function w(V){z(V,0)}function z(V,Q){let ht=l.newAttributes,xt=l.enabledAttributes,pt=l.attributeDivisors;ht[V]=1,xt[V]===0&&(i.enableVertexAttribArray(V),xt[V]=1),pt[V]!==Q&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](V,Q),pt[V]=Q)}function B(){let V=l.newAttributes,Q=l.enabledAttributes;for(let ht=0,xt=Q.length;ht<xt;ht++)Q[ht]!==V[ht]&&(i.disableVertexAttribArray(ht),Q[ht]=0)}function D(V,Q,ht,xt,pt,nt,yt){yt===!0?i.vertexAttribIPointer(V,Q,ht,pt,nt):i.vertexAttribPointer(V,Q,ht,xt,pt,nt)}function tt(V,Q,ht,xt){if(n.isWebGL2===!1&&(V.isInstancedMesh||xt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let pt=xt.attributes,nt=ht.getAttributes(),yt=Q.defaultAttributeValues;for(let _t in nt){let Lt=nt[_t];if(Lt.location>=0){let ct=pt[_t];if(ct===void 0&&(_t==="instanceMatrix"&&V.instanceMatrix&&(ct=V.instanceMatrix),_t==="instanceColor"&&V.instanceColor&&(ct=V.instanceColor)),ct!==void 0){let M=ct.normalized,I=ct.itemSize,T=e.get(ct);if(T===void 0)continue;let O=T.buffer,W=T.type,j=T.bytesPerElement,J=n.isWebGL2===!0&&(W===i.INT||W===i.UNSIGNED_INT||ct.gpuType===Pl);if(ct.isInterleavedBufferAttribute){let wt=ct.data,L=wt.stride,ft=ct.offset;if(wt.isInstancedInterleavedBuffer){for(let $=0;$<Lt.locationSize;$++)z(Lt.location+$,wt.meshPerAttribute);V.isInstancedMesh!==!0&&xt._maxInstanceCount===void 0&&(xt._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let $=0;$<Lt.locationSize;$++)w(Lt.location+$);i.bindBuffer(i.ARRAY_BUFFER,O);for(let $=0;$<Lt.locationSize;$++)D(Lt.location+$,I/Lt.locationSize,W,M,L*j,(ft+I/Lt.locationSize*$)*j,J)}else{if(ct.isInstancedBufferAttribute){for(let wt=0;wt<Lt.locationSize;wt++)z(Lt.location+wt,ct.meshPerAttribute);V.isInstancedMesh!==!0&&xt._maxInstanceCount===void 0&&(xt._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let wt=0;wt<Lt.locationSize;wt++)w(Lt.location+wt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let wt=0;wt<Lt.locationSize;wt++)D(Lt.location+wt,I/Lt.locationSize,W,M,I*j,I/Lt.locationSize*wt*j,J)}}else if(yt!==void 0){let M=yt[_t];if(M!==void 0)switch(M.length){case 2:i.vertexAttrib2fv(Lt.location,M);break;case 3:i.vertexAttrib3fv(Lt.location,M);break;case 4:i.vertexAttrib4fv(Lt.location,M);break;default:i.vertexAttrib1fv(Lt.location,M)}}}}B()}function S(){lt();for(let V in a){let Q=a[V];for(let ht in Q){let xt=Q[ht];for(let pt in xt)x(xt[pt].object),delete xt[pt];delete Q[ht]}delete a[V]}}function P(V){if(a[V.id]===void 0)return;let Q=a[V.id];for(let ht in Q){let xt=Q[ht];for(let pt in xt)x(xt[pt].object),delete xt[pt];delete Q[ht]}delete a[V.id]}function q(V){for(let Q in a){let ht=a[Q];if(ht[V.id]===void 0)continue;let xt=ht[V.id];for(let pt in xt)x(xt[pt].object),delete xt[pt];delete ht[V.id]}}function lt(){St(),h=!0,l!==c&&(l=c,m(l.object))}function St(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:lt,resetDefaultState:St,dispose:S,releaseStatesOfGeometry:P,releaseStatesOfProgram:q,initAttributes:_,enableAttribute:w,disableUnusedAttributes:B}}function op(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,f){i.drawArrays(r,h,f),e.update(f,r,1)}function c(h,f,d){if(d===0)return;let m,x;if(s)m=i,x="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,h,f,d),e.update(f,r,d)}function l(h,f,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d;x++)this.render(h[x],f[x]);else{m.multiDrawArraysWEBGL(r,h,0,f,0,d);let x=0;for(let v=0;v<d;v++)x+=f[v];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function cp(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,w=o||t.has("OES_texture_float"),z=_&&w,B=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:A,vertexTextures:_,floatFragmentTextures:w,floatVertexTextures:z,maxSamples:B}}function lp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wn,a=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,m){let x=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,u=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let A=r?0:n,_=A*4,w=u.clippingState||null;c.value=w,w=h(x,d,_,m);for(let z=0;z!==_;++z)w[z]=e[z];u.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,m,x){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,x!==!0||p===null){let u=m+v*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(p===null||p.length<u)&&(p=new Float32Array(u));for(let _=0,w=m;_!==v;++_,w+=4)o.copy(f[_]).applyMatrix4(A,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function hp(i){let t=new WeakMap;function e(o,a){return a===Za?o.mapping=ts:a===Ja&&(o.mapping=es),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===Ja)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new so(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var zr=class extends Fr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zi=4,Kc=[.125,.215,.35,.446,.526,.582],yi=20,Fa=new zr,jc=new ae,Ba=null,za=0,ka=0,_i=(1+Math.sqrt(5))/2,Xi=1/_i,Qc=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,_i,Xi),new H(0,_i,-Xi),new H(Xi,0,_i),new H(-Xi,0,_i),new H(_i,Xi,0),new H(-_i,Xi,0)],kr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,za,ka),t.scissorTest=!1,gr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Ps,format:An,colorSpace:Hn,depthBuffer:!1},s=tl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=up(r)),this._blurMaterial=fp(r,t,e)}return s}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s){let a=new tn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(jc),h.toneMapping=si,h.autoClear=!1;let m=new ue({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),x=new he(new cn,m),v=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(jc),v=!0);for(let u=0;u<6;u++){let A=u%3;A===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):A===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let _=this._cubeSize;gr(s,A*_,u>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ts||t.mapping===es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;gr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Fa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Qc[(s-1)%Qc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new he(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*yi-1),v=r/x,p=isFinite(r)?1+Math.floor(h*v):yi;p>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${yi}`);let u=[],A=0;for(let D=0;D<yi;++D){let tt=D/v,S=Math.exp(-tt*tt/2);u.push(S),D===0?A+=S:D<p&&(A+=2*S)}for(let D=0;D<u.length;D++)u[D]=u[D]/A;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;let w=this._sizeLods[s],z=3*w*(s>_-Zi?s-_+Zi:0),B=4*(this._cubeSize-w);gr(e,z,B,3*w,2*w),c.setRenderTarget(e),c.render(f,Fa)}};function up(i){let t=[],e=[],n=[],s=i,r=i-Zi+1+Kc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Zi?c=Kc[o-i+Zi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,v=3,p=2,u=1,A=new Float32Array(v*x*m),_=new Float32Array(p*x*m),w=new Float32Array(u*x*m);for(let B=0;B<m;B++){let D=B%3*2/3-1,tt=B>2?0:-1,S=[D,tt,0,D+2/3,tt,0,D+2/3,tt+1,0,D,tt,0,D+2/3,tt+1,0,D,tt+1,0];A.set(S,v*x*B),_.set(d,p*x*B);let P=[B,B,B,B,B,B];w.set(P,u*x*B)}let z=new Pe;z.setAttribute("position",new on(A,v)),z.setAttribute("uv",new on(_,p)),z.setAttribute("faceIndex",new on(w,u)),t.push(z),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tl(i,t,e){let n=new Gn(i,t,e);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fp(i,t,e){let n=new Float32Array(yi),s=new H(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ko(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function el(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ko(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function nl(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function ko(){return`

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
	`}function dp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Za||c===Ja,h=c===ts||c===es;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=t.get(a);return e===null&&(e=new kr(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),t.set(a,f),f.texture}else{if(t.has(a))return t.get(a).texture;{let f=a.image;if(l&&f&&f.height>0||h&&f&&s(f)){e===null&&(e=new kr(i));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function pp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mp(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let p=0,u=v.length;p<u;p++)t.remove(v[p])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let x in m){let v=m[x];for(let p=0,u=v.length;p<u;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(f){let d=[],m=f.index,x=f.attributes.position,v=0;if(m!==null){let A=m.array;v=m.version;for(let _=0,w=A.length;_<w;_+=3){let z=A[_+0],B=A[_+1],D=A[_+2];d.push(z,B,B,D,D,z)}}else if(x!==void 0){let A=x.array;v=x.version;for(let _=0,w=A.length/3-1;_<w;_+=3){let z=_+0,B=_+1,D=_+2;d.push(z,B,B,D,D,z)}}else return;let p=new(kl(d)?Or:Nr)(d,1);p.version=v;let u=r.get(f);u&&t.remove(u),r.set(f,p)}function h(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function gp(i,t,e,n){let s=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,x){i.drawElements(r,x,a,m*c),e.update(x,r,1)}function f(m,x,v){if(v===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,x,a,m*c,v),e.update(x,r,v)}function d(m,x,v){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<v;u++)this.render(m[u]/c,x[u]);else{p.multiDrawElementsWEBGL(r,x,0,a,m,0,v);let u=0;for(let A=0;A<v;A++)u+=x[A];e.update(u,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function xp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _p(i,t){return i[0]-t[0]}function vp(i,t){return Math.abs(t[1])-Math.abs(i[1])}function yp(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ve,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,f){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==x){let V=function(){lt.dispose(),r.delete(h),h.removeEventListener("dispose",V)};v!==void 0&&v.texture.dispose();let A=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,z=h.morphAttributes.position||[],B=h.morphAttributes.normal||[],D=h.morphAttributes.color||[],tt=0;A===!0&&(tt=1),_===!0&&(tt=2),w===!0&&(tt=3);let S=h.attributes.position.count*tt,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let q=new Float32Array(S*P*4*x),lt=new Ur(q,S,P,x);lt.type=ni,lt.needsUpdate=!0;let St=tt*4;for(let Q=0;Q<x;Q++){let ht=z[Q],xt=B[Q],pt=D[Q],nt=S*P*4*Q;for(let yt=0;yt<ht.count;yt++){let _t=yt*St;A===!0&&(o.fromBufferAttribute(ht,yt),q[nt+_t+0]=o.x,q[nt+_t+1]=o.y,q[nt+_t+2]=o.z,q[nt+_t+3]=0),_===!0&&(o.fromBufferAttribute(xt,yt),q[nt+_t+4]=o.x,q[nt+_t+5]=o.y,q[nt+_t+6]=o.z,q[nt+_t+7]=0),w===!0&&(o.fromBufferAttribute(pt,yt),q[nt+_t+8]=o.x,q[nt+_t+9]=o.y,q[nt+_t+10]=o.z,q[nt+_t+11]=pt.itemSize===4?o.w:1)}}v={count:x,texture:lt,size:new It(S,P)},r.set(h,v),h.addEventListener("dispose",V)}let p=0;for(let A=0;A<d.length;A++)p+=d[A];let u=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",u),f.getUniforms().setValue(i,"morphTargetInfluences",d),f.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==m){x=[];for(let _=0;_<m;_++)x[_]=[_,0];n[h.id]=x}for(let _=0;_<m;_++){let w=x[_];w[0]=_,w[1]=d[_]}x.sort(vp);for(let _=0;_<8;_++)_<m&&x[_][1]?(a[_][0]=x[_][0],a[_][1]=x[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(_p);let v=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let _=0;_<8;_++){let w=a[_],z=w[0],B=w[1];z!==Number.MAX_SAFE_INTEGER&&B?(v&&h.getAttribute("morphTarget"+_)!==v[z]&&h.setAttribute("morphTarget"+_,v[z]),p&&h.getAttribute("morphNormal"+_)!==p[z]&&h.setAttribute("morphNormal"+_,p[z]),s[_]=B,u+=B):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),p&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let A=h.morphTargetsRelative?1:1-u;f.getUniforms().setValue(i,"morphTargetBaseInfluence",A),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function bp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Vr=class extends mn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Mi,h!==Mi&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mi&&(n=ei),n===void 0&&h===ns&&(n=bi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=c!==void 0?c:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wl=new mn,Xl=new Vr(1,1);Xl.compareFunction=zl;var ql=new Ur,Yl=new no,Zl=new Br,il=[],sl=[],rl=new Float32Array(16),al=new Float32Array(9),ol=new Float32Array(4);function hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=il[s];if(r===void 0&&(r=new Float32Array(s),il[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function aa(i,t){let e=sl[t];e===void 0&&(e=new Int32Array(t),sl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function Ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;ol.set(n),i.uniformMatrix2fv(this.addr,!1,ol),ze(e,n)}}function Tp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;al.set(n),i.uniformMatrix3fv(this.addr,!1,al),ze(e,n)}}function Cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;rl.set(n),i.uniformMatrix4fv(this.addr,!1,rl),ze(e,n)}}function Rp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Dp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Np(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Xl:Wl;e.setTexture2D(t||r,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yl,s)}function zp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Zl,s)}function kp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ql,s)}function Vp(i){switch(i){case 5126:return Mp;case 35664:return Sp;case 35665:return wp;case 35666:return Ep;case 35674:return Ap;case 35675:return Tp;case 35676:return Cp;case 5124:case 35670:return Rp;case 35667:case 35671:return Pp;case 35668:case 35672:return Lp;case 35669:case 35673:return Ip;case 5125:return Dp;case 36294:return Up;case 36295:return Np;case 36296:return Op;case 35678:case 36198:case 36298:case 36306:case 35682:return Fp;case 35679:case 36299:case 36307:return Bp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return kp}}function Hp(i,t){i.uniform1fv(this.addr,t)}function Gp(i,t){let e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Wp(i,t){let e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Xp(i,t){let e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function qp(i,t){let e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yp(i,t){let e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zp(i,t){let e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jp(i,t){i.uniform1iv(this.addr,t)}function $p(i,t){i.uniform2iv(this.addr,t)}function Kp(i,t){i.uniform3iv(this.addr,t)}function jp(i,t){i.uniform4iv(this.addr,t)}function Qp(i,t){i.uniform1uiv(this.addr,t)}function t0(i,t){i.uniform2uiv(this.addr,t)}function e0(i,t){i.uniform3uiv(this.addr,t)}function n0(i,t){i.uniform4uiv(this.addr,t)}function i0(i,t,e){let n=this.cache,s=t.length,r=aa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wl,r[o])}function s0(i,t,e){let n=this.cache,s=t.length,r=aa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Yl,r[o])}function r0(i,t,e){let n=this.cache,s=t.length,r=aa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Zl,r[o])}function a0(i,t,e){let n=this.cache,s=t.length,r=aa(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ql,r[o])}function o0(i){switch(i){case 5126:return Hp;case 35664:return Gp;case 35665:return Wp;case 35666:return Xp;case 35674:return qp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return Jp;case 35667:case 35671:return $p;case 35668:case 35672:return Kp;case 35669:case 35673:return jp;case 5125:return Qp;case 36294:return t0;case 36295:return e0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return i0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return r0;case 36289:case 36303:case 36311:case 36292:return a0}}var ro=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vp(e.type)}},ao=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=o0(e.type)}},oo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Va=/(\w+)(\])?(\[|\.)?/g;function cl(i,t){i.seq.push(t),i.map[t.id]=t}function c0(i,t,e){let n=i.name,s=n.length;for(Va.lastIndex=0;;){let r=Va.exec(n),o=Va.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cl(e,l===void 0?new ro(a,i,t):new ao(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new oo(a),cl(e,f)),e=f}}}var Qi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);c0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ll(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var l0=37297,h0=0;function u0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function f0(i){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(i),n;switch(t===e?n="":t===Rr&&e===Cr?n="LinearDisplayP3ToLinearSRGB":t===Cr&&e===Rr&&(n="LinearSRGBToLinearDisplayP3"),i){case Hn:case ra:return[n,"LinearTransferOETF"];case Ce:case zo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function hl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+u0(i.getShaderSource(t),o)}else return s}function d0(i,t){let e=f0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function p0(i,t){let e;switch(t){case Lh:e="Linear";break;case Ih:e="Reinhard";break;case Dh:e="OptimizedCineon";break;case Uh:e="ACESFilmic";break;case Oh:e="AgX";break;case Nh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function m0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ji).join(`
`)}function g0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ji).join(`
`)}function x0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ji(i){return i!==""}function ul(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function fl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(i){return i.replace(v0,b0)}var y0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function b0(i,t){let e=ee[t];if(e===void 0){let n=y0.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return co(e)}var M0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dl(i){return i.replace(M0,S0)}function S0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function w0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ia?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function E0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function A0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case es:t="ENVMAP_MODE_REFRACTION";break}return t}function T0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fo:t="ENVMAP_BLENDING_MULTIPLY";break;case Rh:t="ENVMAP_BLENDING_MIX";break;case Ph:t="ENVMAP_BLENDING_ADD";break}return t}function C0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function R0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=w0(e),l=E0(e),h=A0(e),f=T0(e),d=C0(e),m=e.isWebGL2?"":m0(e),x=g0(e),v=x0(r),p=s.createProgram(),u,A,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ji).join(`
`),u.length>0&&(u+=`
`),A=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ji).join(`
`),A.length>0&&(A+=`
`)):(u=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),A=[m,pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?ee.tonemapping_pars_fragment:"",e.toneMapping!==si?p0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,d0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ji).join(`
`)),o=co(o),o=ul(o,e),o=fl(o,e),a=co(a),a=ul(a,e),a=fl(a,e),o=dl(o),a=dl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,u=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let w=_+u+o,z=_+A+a,B=ll(s,s.VERTEX_SHADER,w),D=ll(s,s.FRAGMENT_SHADER,z);s.attachShader(p,B),s.attachShader(p,D),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function tt(lt){if(i.debug.checkShaderErrors){let St=s.getProgramInfoLog(p).trim(),V=s.getShaderInfoLog(B).trim(),Q=s.getShaderInfoLog(D).trim(),ht=!0,xt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ht=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,B,D);else{let pt=hl(s,B,"vertex"),nt=hl(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+St+`
`+pt+`
`+nt)}else St!==""?console.warn("THREE.WebGLProgram: Program Info Log:",St):(V===""||Q==="")&&(xt=!1);xt&&(lt.diagnostics={runnable:ht,programLog:St,vertexShader:{log:V,prefix:u},fragmentShader:{log:Q,prefix:A}})}s.deleteShader(B),s.deleteShader(D),S=new Qi(s,p),P=_0(s,p)}let S;this.getUniforms=function(){return S===void 0&&tt(this),S};let P;this.getAttributes=function(){return P===void 0&&tt(this),P};let q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(p,l0)),q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=h0++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=B,this.fragmentShader=D,this}var P0=0,lo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ho(t),e.set(t,n)),n}},ho=class{constructor(t){this.id=P0++,this.code=t,this.usedTimes=0}};function L0(i,t,e,n,s,r,o){let a=new Is,c=new lo,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function p(S,P,q,lt,St){let V=lt.fog,Q=St.geometry,ht=S.isMeshStandardMaterial?lt.environment:null,xt=(S.isMeshStandardMaterial?e:t).get(S.envMap||ht),pt=xt&&xt.mapping===sa?xt.image.height:null,nt=x[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));let yt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,_t=yt!==void 0?yt.length:0,Lt=0;Q.morphAttributes.position!==void 0&&(Lt=1),Q.morphAttributes.normal!==void 0&&(Lt=2),Q.morphAttributes.color!==void 0&&(Lt=3);let ct,M,I,T;if(nt){let Wt=Ln[nt];ct=Wt.vertexShader,M=Wt.fragmentShader}else ct=S.vertexShader,M=S.fragmentShader,c.update(S),I=c.getVertexShaderID(S),T=c.getFragmentShaderID(S);let O=i.getRenderTarget(),W=St.isInstancedMesh===!0,j=St.isBatchedMesh===!0,J=!!S.map,wt=!!S.matcap,L=!!xt,ft=!!S.aoMap,$=!!S.lightMap,vt=!!S.bumpMap,et=!!S.normalMap,Pt=!!S.displacementMap,Rt=!!S.emissiveMap,E=!!S.metalnessMap,b=!!S.roughnessMap,X=S.anisotropy>0,it=S.clearcoat>0,k=S.iridescence>0,mt=S.sheen>0,at=S.transmission>0,At=X&&!!S.anisotropyMap,Nt=it&&!!S.clearcoatMap,Vt=it&&!!S.clearcoatNormalMap,Zt=it&&!!S.clearcoatRoughnessMap,bt=k&&!!S.iridescenceMap,ie=k&&!!S.iridescenceThicknessMap,Kt=mt&&!!S.sheenColorMap,qt=mt&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,Ft=!!S.specularColorMap,kt=!!S.specularIntensityMap,se=at&&!!S.transmissionMap,Mt=at&&!!S.thicknessMap,Et=!!S.gradientMap,gt=!!S.alphaMap,F=S.alphaTest>0,dt=!!S.alphaHash,Tt=!!S.extensions,Bt=!!Q.attributes.uv1,zt=!!Q.attributes.uv2,jt=!!Q.attributes.uv3,ne=si;return S.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ne=i.toneMapping),{isWebGL2:h,shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:ct,fragmentShader:M,defines:S.defines,customVertexShaderID:I,customFragmentShaderID:T,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:j,instancing:W,instancingColor:W&&St.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Hn,map:J,matcap:wt,envMap:L,envMapMode:L&&xt.mapping,envMapCubeUVHeight:pt,aoMap:ft,lightMap:$,bumpMap:vt,normalMap:et,displacementMap:d&&Pt,emissiveMap:Rt,normalMapObjectSpace:et&&S.normalMapType===Zh,normalMapTangentSpace:et&&S.normalMapType===Bl,metalnessMap:E,roughnessMap:b,anisotropy:X,anisotropyMap:At,clearcoat:it,clearcoatMap:Nt,clearcoatNormalMap:Vt,clearcoatRoughnessMap:Zt,iridescence:k,iridescenceMap:bt,iridescenceThicknessMap:ie,sheen:mt,sheenColorMap:Kt,sheenRoughnessMap:qt,specularMap:Gt,specularColorMap:Ft,specularIntensityMap:kt,transmission:at,transmissionMap:se,thicknessMap:Mt,gradientMap:Et,opaque:S.transparent===!1&&S.blending===Ki,alphaMap:gt,alphaTest:F,alphaHash:dt,combine:S.combine,mapUv:J&&v(S.map.channel),aoMapUv:ft&&v(S.aoMap.channel),lightMapUv:$&&v(S.lightMap.channel),bumpMapUv:vt&&v(S.bumpMap.channel),normalMapUv:et&&v(S.normalMap.channel),displacementMapUv:Pt&&v(S.displacementMap.channel),emissiveMapUv:Rt&&v(S.emissiveMap.channel),metalnessMapUv:E&&v(S.metalnessMap.channel),roughnessMapUv:b&&v(S.roughnessMap.channel),anisotropyMapUv:At&&v(S.anisotropyMap.channel),clearcoatMapUv:Nt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Zt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:qt&&v(S.sheenRoughnessMap.channel),specularMapUv:Gt&&v(S.specularMap.channel),specularColorMapUv:Ft&&v(S.specularColorMap.channel),specularIntensityMapUv:kt&&v(S.specularIntensityMap.channel),transmissionMapUv:se&&v(S.transmissionMap.channel),thicknessMapUv:Mt&&v(S.thicknessMap.channel),alphaMapUv:gt&&v(S.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(et||X),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,vertexUv1s:Bt,vertexUv2s:zt,vertexUv3s:jt,pointsUvs:St.isPoints===!0&&!!Q.attributes.uv&&(J||gt),fog:!!V,useFog:S.fog===!0,fogExp2:V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:St.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Lt,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,useLegacyLights:i._useLegacyLights,decodeVideoTexture:J&&S.map.isVideoTexture===!0&&xe.getTransfer(S.map.colorSpace)===we,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===kn,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:Tt&&S.extensions.derivatives===!0,extensionFragDepth:Tt&&S.extensions.fragDepth===!0,extensionDrawBuffers:Tt&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:Tt&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Tt&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function u(S){let P=[];if(S.shaderID?P.push(S.shaderID):(P.push(S.customVertexShaderID),P.push(S.customFragmentShaderID)),S.defines!==void 0)for(let q in S.defines)P.push(q),P.push(S.defines[q]);return S.isRawShaderMaterial===!1&&(A(P,S),_(P,S),P.push(i.outputColorSpace)),P.push(S.customProgramCacheKey),P.join()}function A(S,P){S.push(P.precision),S.push(P.outputColorSpace),S.push(P.envMapMode),S.push(P.envMapCubeUVHeight),S.push(P.mapUv),S.push(P.alphaMapUv),S.push(P.lightMapUv),S.push(P.aoMapUv),S.push(P.bumpMapUv),S.push(P.normalMapUv),S.push(P.displacementMapUv),S.push(P.emissiveMapUv),S.push(P.metalnessMapUv),S.push(P.roughnessMapUv),S.push(P.anisotropyMapUv),S.push(P.clearcoatMapUv),S.push(P.clearcoatNormalMapUv),S.push(P.clearcoatRoughnessMapUv),S.push(P.iridescenceMapUv),S.push(P.iridescenceThicknessMapUv),S.push(P.sheenColorMapUv),S.push(P.sheenRoughnessMapUv),S.push(P.specularMapUv),S.push(P.specularColorMapUv),S.push(P.specularIntensityMapUv),S.push(P.transmissionMapUv),S.push(P.thicknessMapUv),S.push(P.combine),S.push(P.fogExp2),S.push(P.sizeAttenuation),S.push(P.morphTargetsCount),S.push(P.morphAttributeCount),S.push(P.numDirLights),S.push(P.numPointLights),S.push(P.numSpotLights),S.push(P.numSpotLightMaps),S.push(P.numHemiLights),S.push(P.numRectAreaLights),S.push(P.numDirLightShadows),S.push(P.numPointLightShadows),S.push(P.numSpotLightShadows),S.push(P.numSpotLightShadowsWithMaps),S.push(P.numLightProbes),S.push(P.shadowMapType),S.push(P.toneMapping),S.push(P.numClippingPlanes),S.push(P.numClipIntersection),S.push(P.depthPacking)}function _(S,P){a.disableAll(),P.isWebGL2&&a.enable(0),P.supportsVertexTextures&&a.enable(1),P.instancing&&a.enable(2),P.instancingColor&&a.enable(3),P.matcap&&a.enable(4),P.envMap&&a.enable(5),P.normalMapObjectSpace&&a.enable(6),P.normalMapTangentSpace&&a.enable(7),P.clearcoat&&a.enable(8),P.iridescence&&a.enable(9),P.alphaTest&&a.enable(10),P.vertexColors&&a.enable(11),P.vertexAlphas&&a.enable(12),P.vertexUv1s&&a.enable(13),P.vertexUv2s&&a.enable(14),P.vertexUv3s&&a.enable(15),P.vertexTangents&&a.enable(16),P.anisotropy&&a.enable(17),P.alphaHash&&a.enable(18),P.batching&&a.enable(19),S.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.skinning&&a.enable(4),P.morphTargets&&a.enable(5),P.morphNormals&&a.enable(6),P.morphColors&&a.enable(7),P.premultipliedAlpha&&a.enable(8),P.shadowMapEnabled&&a.enable(9),P.useLegacyLights&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.transmission&&a.enable(15),P.sheen&&a.enable(16),P.opaque&&a.enable(17),P.pointsUvs&&a.enable(18),P.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function w(S){let P=x[S.type],q;if(P){let lt=Ln[P];q=vu.clone(lt.uniforms)}else q=S.uniforms;return q}function z(S,P){let q;for(let lt=0,St=l.length;lt<St;lt++){let V=l[lt];if(V.cacheKey===P){q=V,++q.usedTimes;break}}return q===void 0&&(q=new R0(i,P,S,r),l.push(q)),q}function B(S){if(--S.usedTimes===0){let P=l.indexOf(S);l[P]=l[l.length-1],l.pop(),S.destroy()}}function D(S){c.remove(S)}function tt(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:w,acquireProgram:z,releaseProgram:B,releaseShaderCache:D,programs:l,dispose:tt}}function I0(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function D0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ml(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,m,x,v,p){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:x,renderOrder:f.renderOrder,z:v,group:p},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=v,u.group=p),t++,u}function a(f,d,m,x,v,p){let u=o(f,d,m,x,v,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(f,d,m,x,v,p){let u=o(f,d,m,x,v,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,d){e.length>1&&e.sort(f||D0),n.length>1&&n.sort(d||ml),s.length>1&&s.sort(d||ml)}function h(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function U0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gl,i.set(n,[o])):s>=r.length?(o=new gl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function N0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new ae};break;case"SpotLight":e={position:new H,direction:new H,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function O0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F0=0;function B0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function z0(i,t){let e=new N0,n=O0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new H);let r=new H,o=new ye,a=new ye;function c(h,f){let d=0,m=0,x=0;for(let lt=0;lt<9;lt++)s.probe[lt].set(0,0,0);let v=0,p=0,u=0,A=0,_=0,w=0,z=0,B=0,D=0,tt=0,S=0;h.sort(B0);let P=f===!0?Math.PI:1;for(let lt=0,St=h.length;lt<St;lt++){let V=h[lt],Q=V.color,ht=V.intensity,xt=V.distance,pt=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)d+=Q.r*ht*P,m+=Q.g*ht*P,x+=Q.b*ht*P;else if(V.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(V.sh.coefficients[nt],ht);S++}else if(V.isDirectionalLight){let nt=e.get(V);if(nt.color.copy(V.color).multiplyScalar(V.intensity*P),V.castShadow){let yt=V.shadow,_t=n.get(V);_t.shadowBias=yt.bias,_t.shadowNormalBias=yt.normalBias,_t.shadowRadius=yt.radius,_t.shadowMapSize=yt.mapSize,s.directionalShadow[v]=_t,s.directionalShadowMap[v]=pt,s.directionalShadowMatrix[v]=V.shadow.matrix,w++}s.directional[v]=nt,v++}else if(V.isSpotLight){let nt=e.get(V);nt.position.setFromMatrixPosition(V.matrixWorld),nt.color.copy(Q).multiplyScalar(ht*P),nt.distance=xt,nt.coneCos=Math.cos(V.angle),nt.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),nt.decay=V.decay,s.spot[u]=nt;let yt=V.shadow;if(V.map&&(s.spotLightMap[D]=V.map,D++,yt.updateMatrices(V),V.castShadow&&tt++),s.spotLightMatrix[u]=yt.matrix,V.castShadow){let _t=n.get(V);_t.shadowBias=yt.bias,_t.shadowNormalBias=yt.normalBias,_t.shadowRadius=yt.radius,_t.shadowMapSize=yt.mapSize,s.spotShadow[u]=_t,s.spotShadowMap[u]=pt,B++}u++}else if(V.isRectAreaLight){let nt=e.get(V);nt.color.copy(Q).multiplyScalar(ht),nt.halfWidth.set(V.width*.5,0,0),nt.halfHeight.set(0,V.height*.5,0),s.rectArea[A]=nt,A++}else if(V.isPointLight){let nt=e.get(V);if(nt.color.copy(V.color).multiplyScalar(V.intensity*P),nt.distance=V.distance,nt.decay=V.decay,V.castShadow){let yt=V.shadow,_t=n.get(V);_t.shadowBias=yt.bias,_t.shadowNormalBias=yt.normalBias,_t.shadowRadius=yt.radius,_t.shadowMapSize=yt.mapSize,_t.shadowCameraNear=yt.camera.near,_t.shadowCameraFar=yt.camera.far,s.pointShadow[p]=_t,s.pointShadowMap[p]=pt,s.pointShadowMatrix[p]=V.shadow.matrix,z++}s.point[p]=nt,p++}else if(V.isHemisphereLight){let nt=e.get(V);nt.skyColor.copy(V.color).multiplyScalar(ht*P),nt.groundColor.copy(V.groundColor).multiplyScalar(ht*P),s.hemi[_]=nt,_++}}A>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Dt.LTC_FLOAT_1,s.rectAreaLTC2=Dt.LTC_FLOAT_2):(s.rectAreaLTC1=Dt.LTC_HALF_1,s.rectAreaLTC2=Dt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Dt.LTC_FLOAT_1,s.rectAreaLTC2=Dt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Dt.LTC_HALF_1,s.rectAreaLTC2=Dt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=x;let q=s.hash;(q.directionalLength!==v||q.pointLength!==p||q.spotLength!==u||q.rectAreaLength!==A||q.hemiLength!==_||q.numDirectionalShadows!==w||q.numPointShadows!==z||q.numSpotShadows!==B||q.numSpotMaps!==D||q.numLightProbes!==S)&&(s.directional.length=v,s.spot.length=u,s.rectArea.length=A,s.point.length=p,s.hemi.length=_,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=B,s.spotShadowMap.length=B,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=B+D-tt,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=tt,s.numLightProbes=S,q.directionalLength=v,q.pointLength=p,q.spotLength=u,q.rectAreaLength=A,q.hemiLength=_,q.numDirectionalShadows=w,q.numPointShadows=z,q.numSpotShadows=B,q.numSpotMaps=D,q.numLightProbes=S,s.version=F0++)}function l(h,f){let d=0,m=0,x=0,v=0,p=0,u=f.matrixWorldInverse;for(let A=0,_=h.length;A<_;A++){let w=h[A];if(w.isDirectionalLight){let z=s.directional[d];z.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(u),d++}else if(w.isSpotLight){let z=s.spot[x];z.position.setFromMatrixPosition(w.matrixWorld),z.position.applyMatrix4(u),z.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(u),x++}else if(w.isRectAreaLight){let z=s.rectArea[v];z.position.setFromMatrixPosition(w.matrixWorld),z.position.applyMatrix4(u),a.identity(),o.copy(w.matrixWorld),o.premultiply(u),a.extractRotation(o),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let z=s.point[m];z.position.setFromMatrixPosition(w.matrixWorld),z.position.applyMatrix4(u),m++}else if(w.isHemisphereLight){let z=s.hemi[p];z.direction.setFromMatrixPosition(w.matrixWorld),z.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:s}}function xl(i,t){let e=new z0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(f){n.push(f)}function a(f){s.push(f)}function c(f){e.setup(n,f)}function l(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function k0(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new xl(i,t),e.set(r,[c])):o>=a.length?(c=new xl(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var uo=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},V0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function G0(i,t,e){let n=new Ds,s=new It,r=new It,o=new Ve,a=new uo({depthPacking:Yh}),c=new fo,l={},h=e.maxTextureSize,f={[ai]:sn,[sn]:ai,[kn]:kn},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:V0,fragmentShader:H0}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new Pe;x.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new he(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let u=this.type;this.render=function(B,D,tt){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||B.length===0)return;let S=i.getRenderTarget(),P=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),lt=i.state;lt.setBlending(ii),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);let St=u!==zn&&this.type===zn,V=u===zn&&this.type!==zn;for(let Q=0,ht=B.length;Q<ht;Q++){let xt=B[Q],pt=xt.shadow;if(pt===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(pt.autoUpdate===!1&&pt.needsUpdate===!1)continue;s.copy(pt.mapSize);let nt=pt.getFrameExtents();if(s.multiply(nt),r.copy(pt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,pt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,pt.mapSize.y=r.y)),pt.map===null||St===!0||V===!0){let _t=this.type!==zn?{minFilter:Qe,magFilter:Qe}:{};pt.map!==null&&pt.map.dispose(),pt.map=new Gn(s.x,s.y,_t),pt.map.texture.name=xt.name+".shadowMap",pt.camera.updateProjectionMatrix()}i.setRenderTarget(pt.map),i.clear();let yt=pt.getViewportCount();for(let _t=0;_t<yt;_t++){let Lt=pt.getViewport(_t);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),lt.viewport(o),pt.updateMatrices(xt,_t),n=pt.getFrustum(),w(D,tt,pt.camera,xt,this.type)}pt.isPointLightShadow!==!0&&this.type===zn&&A(pt,tt),pt.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(S,P,q)};function A(B,D){let tt=t.update(v);d.defines.VSM_SAMPLES!==B.blurSamples&&(d.defines.VSM_SAMPLES=B.blurSamples,m.defines.VSM_SAMPLES=B.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=B.map.texture,d.uniforms.resolution.value=B.mapSize,d.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(D,null,tt,d,v,null),m.uniforms.shadow_pass.value=B.mapPass.texture,m.uniforms.resolution.value=B.mapSize,m.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(D,null,tt,m,v,null)}function _(B,D,tt,S){let P=null,q=tt.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(q!==void 0)P=q;else if(P=tt.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let lt=P.uuid,St=D.uuid,V=l[lt];V===void 0&&(V={},l[lt]=V);let Q=V[St];Q===void 0&&(Q=P.clone(),V[St]=Q,D.addEventListener("dispose",z)),P=Q}if(P.visible=D.visible,P.wireframe=D.wireframe,S===zn?P.side=D.shadowSide!==null?D.shadowSide:D.side:P.side=D.shadowSide!==null?D.shadowSide:f[D.side],P.alphaMap=D.alphaMap,P.alphaTest=D.alphaTest,P.map=D.map,P.clipShadows=D.clipShadows,P.clippingPlanes=D.clippingPlanes,P.clipIntersection=D.clipIntersection,P.displacementMap=D.displacementMap,P.displacementScale=D.displacementScale,P.displacementBias=D.displacementBias,P.wireframeLinewidth=D.wireframeLinewidth,P.linewidth=D.linewidth,tt.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let lt=i.properties.get(P);lt.light=tt}return P}function w(B,D,tt,S,P){if(B.visible===!1)return;if(B.layers.test(D.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&P===zn)&&(!B.frustumCulled||n.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,B.matrixWorld);let St=t.update(B),V=B.material;if(Array.isArray(V)){let Q=St.groups;for(let ht=0,xt=Q.length;ht<xt;ht++){let pt=Q[ht],nt=V[pt.materialIndex];if(nt&&nt.visible){let yt=_(B,nt,S,P);B.onBeforeShadow(i,B,D,tt,St,yt,pt),i.renderBufferDirect(tt,null,St,yt,B,pt),B.onAfterShadow(i,B,D,tt,St,yt,pt)}}}else if(V.visible){let Q=_(B,V,S,P);B.onBeforeShadow(i,B,D,tt,St,Q,null),i.renderBufferDirect(tt,null,St,Q,B,null),B.onAfterShadow(i,B,D,tt,St,Q,null)}}let lt=B.children;for(let St=0,V=lt.length;St<V;St++)w(lt[St],D,tt,S,P)}function z(B){B.target.removeEventListener("dispose",z);for(let tt in l){let S=l[tt],P=B.target.uuid;P in S&&(S[P].dispose(),delete S[P])}}}function W0(i,t,e){let n=e.isWebGL2;function s(){let F=!1,dt=new Ve,Tt=null,Bt=new Ve(0,0,0,0);return{setMask:function(zt){Tt!==zt&&!F&&(i.colorMask(zt,zt,zt,zt),Tt=zt)},setLocked:function(zt){F=zt},setClear:function(zt,jt,ne,Ae,Wt){Wt===!0&&(zt*=Ae,jt*=Ae,ne*=Ae),dt.set(zt,jt,ne,Ae),Bt.equals(dt)===!1&&(i.clearColor(zt,jt,ne,Ae),Bt.copy(dt))},reset:function(){F=!1,Tt=null,Bt.set(-1,0,0,0)}}}function r(){let F=!1,dt=null,Tt=null,Bt=null;return{setTest:function(zt){zt?j(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(zt){dt!==zt&&!F&&(i.depthMask(zt),dt=zt)},setFunc:function(zt){if(Tt!==zt){switch(zt){case Mh:i.depthFunc(i.NEVER);break;case Sh:i.depthFunc(i.ALWAYS);break;case wh:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Eh:i.depthFunc(i.EQUAL);break;case Ah:i.depthFunc(i.GEQUAL);break;case Th:i.depthFunc(i.GREATER);break;case Ch:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=zt}},setLocked:function(zt){F=zt},setClear:function(zt){Bt!==zt&&(i.clearDepth(zt),Bt=zt)},reset:function(){F=!1,dt=null,Tt=null,Bt=null}}}function o(){let F=!1,dt=null,Tt=null,Bt=null,zt=null,jt=null,ne=null,Ae=null,Wt=null;return{setTest:function(me){F||(me?j(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(me){dt!==me&&!F&&(i.stencilMask(me),dt=me)},setFunc:function(me,Ne,hn){(Tt!==me||Bt!==Ne||zt!==hn)&&(i.stencilFunc(me,Ne,hn),Tt=me,Bt=Ne,zt=hn)},setOp:function(me,Ne,hn){(jt!==me||ne!==Ne||Ae!==hn)&&(i.stencilOp(me,Ne,hn),jt=me,ne=Ne,Ae=hn)},setLocked:function(me){F=me},setClear:function(me){Wt!==me&&(i.clearStencil(me),Wt=me)},reset:function(){F=!1,dt=null,Tt=null,Bt=null,zt=null,jt=null,ne=null,Ae=null,Wt=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,f=new WeakMap,d={},m={},x=new WeakMap,v=[],p=null,u=!1,A=null,_=null,w=null,z=null,B=null,D=null,tt=null,S=new ae(0,0,0),P=0,q=!1,lt=null,St=null,V=null,Q=null,ht=null,xt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),pt=!1,nt=0,yt=i.getParameter(i.VERSION);yt.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(yt)[1]),pt=nt>=1):yt.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(yt)[1]),pt=nt>=2);let _t=null,Lt={},ct=i.getParameter(i.SCISSOR_BOX),M=i.getParameter(i.VIEWPORT),I=new Ve().fromArray(ct),T=new Ve().fromArray(M);function O(F,dt,Tt,Bt){let zt=new Uint8Array(4),jt=i.createTexture();i.bindTexture(F,jt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<Tt;ne++)n&&(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)?i.texImage3D(dt,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(dt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return jt}let W={};W[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),j(i.DEPTH_TEST),c.setFunc(wr),Rt(!1),E($o),j(i.CULL_FACE),et(ii);function j(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function J(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function wt(F,dt){return m[F]!==dt?(i.bindFramebuffer(F,dt),m[F]=dt,n&&(F===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=dt),F===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=dt)),!0):!1}function L(F,dt){let Tt=v,Bt=!1;if(F)if(Tt=x.get(dt),Tt===void 0&&(Tt=[],x.set(dt,Tt)),F.isWebGLMultipleRenderTargets){let zt=F.texture;if(Tt.length!==zt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let jt=0,ne=zt.length;jt<ne;jt++)Tt[jt]=i.COLOR_ATTACHMENT0+jt;Tt.length=zt.length,Bt=!0}}else Tt[0]!==i.COLOR_ATTACHMENT0&&(Tt[0]=i.COLOR_ATTACHMENT0,Bt=!0);else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Bt=!0);Bt&&(e.isWebGL2?i.drawBuffers(Tt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Tt))}function ft(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let $={[vi]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[ch]:i.FUNC_REVERSE_SUBTRACT};if(n)$[tc]=i.MIN,$[ec]=i.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&($[tc]=F.MIN_EXT,$[ec]=F.MAX_EXT)}let vt={[lh]:i.ZERO,[hh]:i.ONE,[uh]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[xh]:i.SRC_ALPHA_SATURATE,[mh]:i.DST_COLOR,[dh]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[gh]:i.ONE_MINUS_DST_COLOR,[ph]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[vh]:i.ONE_MINUS_CONSTANT_COLOR,[yh]:i.CONSTANT_ALPHA,[bh]:i.ONE_MINUS_CONSTANT_ALPHA};function et(F,dt,Tt,Bt,zt,jt,ne,Ae,Wt,me){if(F===ii){u===!0&&(J(i.BLEND),u=!1);return}if(u===!1&&(j(i.BLEND),u=!0),F!==ah){if(F!==A||me!==q){if((_!==vi||B!==vi)&&(i.blendEquation(i.FUNC_ADD),_=vi,B=vi),me)switch(F){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}w=null,z=null,D=null,tt=null,S.set(0,0,0),P=0,A=F,q=me}return}zt=zt||dt,jt=jt||Tt,ne=ne||Bt,(dt!==_||zt!==B)&&(i.blendEquationSeparate($[dt],$[zt]),_=dt,B=zt),(Tt!==w||Bt!==z||jt!==D||ne!==tt)&&(i.blendFuncSeparate(vt[Tt],vt[Bt],vt[jt],vt[ne]),w=Tt,z=Bt,D=jt,tt=ne),(Ae.equals(S)===!1||Wt!==P)&&(i.blendColor(Ae.r,Ae.g,Ae.b,Wt),S.copy(Ae),P=Wt),A=F,q=!1}function Pt(F,dt){F.side===kn?J(i.CULL_FACE):j(i.CULL_FACE);let Tt=F.side===sn;dt&&(Tt=!Tt),Rt(Tt),F.blending===Ki&&F.transparent===!1?et(ii):et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),a.setMask(F.colorWrite);let Bt=F.stencilWrite;l.setTest(Bt),Bt&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),X(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(F){lt!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),lt=F)}function E(F){F!==ih?(j(i.CULL_FACE),F!==St&&(F===$o?i.cullFace(i.BACK):F===sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),St=F}function b(F){F!==V&&(pt&&i.lineWidth(F),V=F)}function X(F,dt,Tt){F?(j(i.POLYGON_OFFSET_FILL),(Q!==dt||ht!==Tt)&&(i.polygonOffset(dt,Tt),Q=dt,ht=Tt)):J(i.POLYGON_OFFSET_FILL)}function it(F){F?j(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function k(F){F===void 0&&(F=i.TEXTURE0+xt-1),_t!==F&&(i.activeTexture(F),_t=F)}function mt(F,dt,Tt){Tt===void 0&&(_t===null?Tt=i.TEXTURE0+xt-1:Tt=_t);let Bt=Lt[Tt];Bt===void 0&&(Bt={type:void 0,texture:void 0},Lt[Tt]=Bt),(Bt.type!==F||Bt.texture!==dt)&&(_t!==Tt&&(i.activeTexture(Tt),_t=Tt),i.bindTexture(F,dt||W[F]),Bt.type=F,Bt.texture=dt)}function at(){let F=Lt[_t];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function At(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Vt(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function kt(F){I.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),I.copy(F))}function se(F){T.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),T.copy(F))}function Mt(F,dt){let Tt=f.get(dt);Tt===void 0&&(Tt=new WeakMap,f.set(dt,Tt));let Bt=Tt.get(F);Bt===void 0&&(Bt=i.getUniformBlockIndex(dt,F.name),Tt.set(F,Bt))}function Et(F,dt){let Bt=f.get(dt).get(F);h.get(dt)!==Bt&&(i.uniformBlockBinding(dt,Bt,F.__bindingPointIndex),h.set(dt,Bt))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},_t=null,Lt={},m={},x=new WeakMap,v=[],p=null,u=!1,A=null,_=null,w=null,z=null,B=null,D=null,tt=null,S=new ae(0,0,0),P=0,q=!1,lt=null,St=null,V=null,Q=null,ht=null,I.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:j,disable:J,bindFramebuffer:wt,drawBuffers:L,useProgram:ft,setBlending:et,setMaterial:Pt,setFlipSided:Rt,setCullFace:E,setLineWidth:b,setPolygonOffset:X,setScissorTest:it,activeTexture:k,bindTexture:mt,unbindTexture:at,compressedTexImage2D:At,compressedTexImage3D:Nt,texImage2D:Gt,texImage3D:Ft,updateUBOMapping:Mt,uniformBlockBinding:Et,texStorage2D:Kt,texStorage3D:qt,texSubImage2D:Vt,texSubImage3D:Zt,compressedTexSubImage2D:bt,compressedTexSubImage3D:ie,scissor:kt,viewport:se,reset:gt}}function X0(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,b){return m?new OffscreenCanvas(E,b):Lr("canvas")}function v(E,b,X,it){let k=1;if((E.width>it||E.height>it)&&(k=it/Math.max(E.width,E.height)),k<1||b===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let mt=b?to:Math.floor,at=mt(k*E.width),At=mt(k*E.height);f===void 0&&(f=x(at,At));let Nt=X?x(at,At):f;return Nt.width=at,Nt.height=At,Nt.getContext("2d").drawImage(E,0,0,at,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+at+"x"+At+")."),Nt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function p(E){return Uc(E.width)&&Uc(E.height)}function u(E){return a?!1:E.wrapS!==En||E.wrapT!==En||E.minFilter!==Qe&&E.minFilter!==dn}function A(E,b){return E.generateMipmaps&&b&&E.minFilter!==Qe&&E.minFilter!==dn}function _(E){i.generateMipmap(E)}function w(E,b,X,it,k=!1){if(a===!1)return b;if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let mt=b;if(b===i.RED&&(X===i.FLOAT&&(mt=i.R32F),X===i.HALF_FLOAT&&(mt=i.R16F),X===i.UNSIGNED_BYTE&&(mt=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(mt=i.R8UI),X===i.UNSIGNED_SHORT&&(mt=i.R16UI),X===i.UNSIGNED_INT&&(mt=i.R32UI),X===i.BYTE&&(mt=i.R8I),X===i.SHORT&&(mt=i.R16I),X===i.INT&&(mt=i.R32I)),b===i.RG&&(X===i.FLOAT&&(mt=i.RG32F),X===i.HALF_FLOAT&&(mt=i.RG16F),X===i.UNSIGNED_BYTE&&(mt=i.RG8)),b===i.RGBA){let at=k?Tr:xe.getTransfer(it);X===i.FLOAT&&(mt=i.RGBA32F),X===i.HALF_FLOAT&&(mt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(mt=at===we?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function z(E,b,X){return A(E,X)===!0||E.isFramebufferTexture&&E.minFilter!==Qe&&E.minFilter!==dn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function B(E){return E===Qe||E===nc||E===ua?i.NEAREST:i.LINEAR}function D(E){let b=E.target;b.removeEventListener("dispose",D),S(b),b.isVideoTexture&&h.delete(b)}function tt(E){let b=E.target;b.removeEventListener("dispose",tt),q(b)}function S(E){let b=n.get(E);if(b.__webglInit===void 0)return;let X=E.source,it=d.get(X);if(it){let k=it[b.__cacheKey];k.usedTimes--,k.usedTimes===0&&P(E),Object.keys(it).length===0&&d.delete(X)}n.remove(E)}function P(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let X=E.source,it=d.get(X);delete it[b.__cacheKey],o.memory.textures--}function q(E){let b=E.texture,X=n.get(E),it=n.get(b);if(it.__webglTexture!==void 0&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(X.__webglFramebuffer[k]))for(let mt=0;mt<X.__webglFramebuffer[k].length;mt++)i.deleteFramebuffer(X.__webglFramebuffer[k][mt]);else i.deleteFramebuffer(X.__webglFramebuffer[k]);X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer[k])}else{if(Array.isArray(X.__webglFramebuffer))for(let k=0;k<X.__webglFramebuffer.length;k++)i.deleteFramebuffer(X.__webglFramebuffer[k]);else i.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&i.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&i.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let k=0;k<X.__webglColorRenderbuffer.length;k++)X.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(X.__webglColorRenderbuffer[k]);X.__webglDepthRenderbuffer&&i.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let k=0,mt=b.length;k<mt;k++){let at=n.get(b[k]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(b[k])}n.remove(b),n.remove(E)}let lt=0;function St(){lt=0}function V(){let E=lt;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),lt+=1,E}function Q(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function ht(E,b){let X=n.get(E);if(E.isVideoTexture&&Pt(E),E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){let it=E.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(X,E,b);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function xt(E,b){let X=n.get(E);if(E.version>0&&X.__version!==E.version){I(X,E,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function pt(E,b){let X=n.get(E);if(E.version>0&&X.__version!==E.version){I(X,E,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function nt(E,b){let X=n.get(E);if(E.version>0&&X.__version!==E.version){T(X,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let yt={[$a]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},_t={[Qe]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Fh]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},Lt={[Jh]:i.NEVER,[eu]:i.ALWAYS,[$h]:i.LESS,[zl]:i.LEQUAL,[Kh]:i.EQUAL,[tu]:i.GEQUAL,[jh]:i.GREATER,[Qh]:i.NOTEQUAL};function ct(E,b,X){if(X?(i.texParameteri(E,i.TEXTURE_WRAP_S,yt[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,yt[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,yt[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_t[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_t[b.minFilter])):(i.texParameteri(E,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(E,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(b.wrapS!==En||b.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(E,i.TEXTURE_MAG_FILTER,B(b.magFilter)),i.texParameteri(E,i.TEXTURE_MIN_FILTER,B(b.minFilter)),b.minFilter!==Qe&&b.minFilter!==dn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let it=t.get("EXT_texture_filter_anisotropic");if(b.magFilter===Qe||b.minFilter!==ua&&b.minFilter!==Rs||b.type===ni&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===Ps&&t.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(i.texParameterf(E,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function M(E,b){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",D));let it=b.source,k=d.get(it);k===void 0&&(k={},d.set(it,k));let mt=Q(b);if(mt!==E.__cacheKey){k[mt]===void 0&&(k[mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),k[mt].usedTimes++;let at=k[E.__cacheKey];at!==void 0&&(k[E.__cacheKey].usedTimes--,at.usedTimes===0&&P(b)),E.__cacheKey=mt,E.__webglTexture=k[mt].texture}return X}function I(E,b,X){let it=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(it=i.TEXTURE_3D);let k=M(E,b),mt=b.source;e.bindTexture(it,E.__webglTexture,i.TEXTURE0+X);let at=n.get(mt);if(mt.version!==at.__version||k===!0){e.activeTexture(i.TEXTURE0+X);let At=xe.getPrimaries(xe.workingColorSpace),Nt=b.colorSpace===pn?null:xe.getPrimaries(b.colorSpace),Vt=b.colorSpace===pn||At===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Zt=u(b)&&p(b.image)===!1,bt=v(b.image,Zt,!1,s.maxTextureSize);bt=Rt(b,bt);let ie=p(bt)||a,Kt=r.convert(b.format,b.colorSpace),qt=r.convert(b.type),Gt=w(b.internalFormat,Kt,qt,b.colorSpace,b.isVideoTexture);ct(it,b,ie);let Ft,kt=b.mipmaps,se=a&&b.isVideoTexture!==!0&&Gt!==Ol,Mt=at.__version===void 0||k===!0,Et=z(b,bt,ie);if(b.isDepthTexture)Gt=i.DEPTH_COMPONENT,a?b.type===ni?Gt=i.DEPTH_COMPONENT32F:b.type===ei?Gt=i.DEPTH_COMPONENT24:b.type===bi?Gt=i.DEPTH24_STENCIL8:Gt=i.DEPTH_COMPONENT16:b.type===ni&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Mi&&Gt===i.DEPTH_COMPONENT&&b.type!==Bo&&b.type!==ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=ei,qt=r.convert(b.type)),b.format===ns&&Gt===i.DEPTH_COMPONENT&&(Gt=i.DEPTH_STENCIL,b.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=bi,qt=r.convert(b.type))),Mt&&(se?e.texStorage2D(i.TEXTURE_2D,1,Gt,bt.width,bt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,bt.width,bt.height,0,Kt,qt,null));else if(b.isDataTexture)if(kt.length>0&&ie){se&&Mt&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,kt[0].width,kt[0].height);for(let gt=0,F=kt.length;gt<F;gt++)Ft=kt[gt],se?e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Ft.width,Ft.height,Kt,qt,Ft.data):e.texImage2D(i.TEXTURE_2D,gt,Gt,Ft.width,Ft.height,0,Kt,qt,Ft.data);b.generateMipmaps=!1}else se?(Mt&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,bt.width,bt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt.width,bt.height,Kt,qt,bt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,bt.width,bt.height,0,Kt,qt,bt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){se&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Gt,kt[0].width,kt[0].height,bt.depth);for(let gt=0,F=kt.length;gt<F;gt++)Ft=kt[gt],b.format!==An?Kt!==null?se?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Ft.width,Ft.height,bt.depth,Kt,Ft.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Gt,Ft.width,Ft.height,bt.depth,0,Ft.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,Ft.width,Ft.height,bt.depth,Kt,qt,Ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Gt,Ft.width,Ft.height,bt.depth,0,Kt,qt,Ft.data)}else{se&&Mt&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,kt[0].width,kt[0].height);for(let gt=0,F=kt.length;gt<F;gt++)Ft=kt[gt],b.format!==An?Kt!==null?se?e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,Ft.width,Ft.height,Kt,Ft.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Gt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Ft.width,Ft.height,Kt,qt,Ft.data):e.texImage2D(i.TEXTURE_2D,gt,Gt,Ft.width,Ft.height,0,Kt,qt,Ft.data)}else if(b.isDataArrayTexture)se?(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,Gt,bt.width,bt.height,bt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Kt,qt,bt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,bt.width,bt.height,bt.depth,0,Kt,qt,bt.data);else if(b.isData3DTexture)se?(Mt&&e.texStorage3D(i.TEXTURE_3D,Et,Gt,bt.width,bt.height,bt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Kt,qt,bt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,bt.width,bt.height,bt.depth,0,Kt,qt,bt.data);else if(b.isFramebufferTexture){if(Mt)if(se)e.texStorage2D(i.TEXTURE_2D,Et,Gt,bt.width,bt.height);else{let gt=bt.width,F=bt.height;for(let dt=0;dt<Et;dt++)e.texImage2D(i.TEXTURE_2D,dt,Gt,gt,F,0,Kt,qt,null),gt>>=1,F>>=1}}else if(kt.length>0&&ie){se&&Mt&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,kt[0].width,kt[0].height);for(let gt=0,F=kt.length;gt<F;gt++)Ft=kt[gt],se?e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Kt,qt,Ft):e.texImage2D(i.TEXTURE_2D,gt,Gt,Kt,qt,Ft);b.generateMipmaps=!1}else se?(Mt&&e.texStorage2D(i.TEXTURE_2D,Et,Gt,bt.width,bt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,qt,bt)):e.texImage2D(i.TEXTURE_2D,0,Gt,Kt,qt,bt);A(b,ie)&&_(it),at.__version=mt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function T(E,b,X){if(b.image.length!==6)return;let it=M(E,b),k=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+X);let mt=n.get(k);if(k.version!==mt.__version||it===!0){e.activeTexture(i.TEXTURE0+X);let at=xe.getPrimaries(xe.workingColorSpace),At=b.colorSpace===pn?null:xe.getPrimaries(b.colorSpace),Nt=b.colorSpace===pn||at===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Vt=b.isCompressedTexture||b.image[0].isCompressedTexture,Zt=b.image[0]&&b.image[0].isDataTexture,bt=[];for(let gt=0;gt<6;gt++)!Vt&&!Zt?bt[gt]=v(b.image[gt],!1,!0,s.maxCubemapSize):bt[gt]=Zt?b.image[gt].image:b.image[gt],bt[gt]=Rt(b,bt[gt]);let ie=bt[0],Kt=p(ie)||a,qt=r.convert(b.format,b.colorSpace),Gt=r.convert(b.type),Ft=w(b.internalFormat,qt,Gt,b.colorSpace),kt=a&&b.isVideoTexture!==!0,se=mt.__version===void 0||it===!0,Mt=z(b,ie,Kt);ct(i.TEXTURE_CUBE_MAP,b,Kt);let Et;if(Vt){kt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Ft,ie.width,ie.height);for(let gt=0;gt<6;gt++){Et=bt[gt].mipmaps;for(let F=0;F<Et.length;F++){let dt=Et[F];b.format!==An?qt!==null?kt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F,0,0,dt.width,dt.height,qt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F,Ft,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F,0,0,dt.width,dt.height,qt,Gt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F,Ft,dt.width,dt.height,0,qt,Gt,dt.data)}}}else{Et=b.mipmaps,kt&&se&&(Et.length>0&&Mt++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Ft,bt[0].width,bt[0].height));for(let gt=0;gt<6;gt++)if(Zt){kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,bt[gt].width,bt[gt].height,qt,Gt,bt[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Ft,bt[gt].width,bt[gt].height,0,qt,Gt,bt[gt].data);for(let F=0;F<Et.length;F++){let Tt=Et[F].image[gt].image;kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F+1,0,0,Tt.width,Tt.height,qt,Gt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F+1,Ft,Tt.width,Tt.height,0,qt,Gt,Tt.data)}}else{kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,qt,Gt,bt[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,Ft,qt,Gt,bt[gt]);for(let F=0;F<Et.length;F++){let dt=Et[F];kt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F+1,0,0,qt,Gt,dt.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,F+1,Ft,qt,Gt,dt.image[gt])}}}A(b,Kt)&&_(i.TEXTURE_CUBE_MAP),mt.__version=k.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function O(E,b,X,it,k,mt){let at=r.convert(X.format,X.colorSpace),At=r.convert(X.type),Nt=w(X.internalFormat,at,At,X.colorSpace);if(!n.get(b).__hasExternalTextures){let Zt=Math.max(1,b.width>>mt),bt=Math.max(1,b.height>>mt);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,mt,Nt,Zt,bt,b.depth,0,at,At,null):e.texImage2D(k,mt,Nt,Zt,bt,0,at,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),et(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,k,n.get(X).__webglTexture,0,vt(b)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,k,n.get(X).__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(E,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer&&!b.stencilBuffer){let it=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(X||et(b)){let k=b.depthTexture;k&&k.isDepthTexture&&(k.type===ni?it=i.DEPTH_COMPONENT32F:k.type===ei&&(it=i.DEPTH_COMPONENT24));let mt=vt(b);et(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,it,b.width,b.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,it,b.width,b.height)}else i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,E)}else if(b.depthBuffer&&b.stencilBuffer){let it=vt(b);X&&et(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,b.width,b.height):et(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,i.DEPTH24_STENCIL8,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,E)}else{let it=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let k=0;k<it.length;k++){let mt=it[k],at=r.convert(mt.format,mt.colorSpace),At=r.convert(mt.type),Nt=w(mt.internalFormat,at,At,mt.colorSpace),Vt=vt(b);X&&et(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Nt,b.width,b.height):et(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt,Nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ht(b.depthTexture,0);let it=n.get(b.depthTexture).__webglTexture,k=vt(b);if(b.depthTexture.format===Mi)et(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(b.depthTexture.format===ns)et(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,k):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function J(E){let b=n.get(E),X=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");j(b.__webglFramebuffer,E)}else if(X){b.__webglDepthbuffer=[];for(let it=0;it<6;it++)e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[it]),b.__webglDepthbuffer[it]=i.createRenderbuffer(),W(b.__webglDepthbuffer[it],E,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=i.createRenderbuffer(),W(b.__webglDepthbuffer,E,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(E,b,X){let it=n.get(E);b!==void 0&&O(it.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&J(E)}function L(E){let b=E.texture,X=n.get(E),it=n.get(b);E.addEventListener("dispose",tt),E.isWebGLMultipleRenderTargets!==!0&&(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=b.version,o.memory.textures++);let k=E.isWebGLCubeRenderTarget===!0,mt=E.isWebGLMultipleRenderTargets===!0,at=p(E)||a;if(k){X.__webglFramebuffer=[];for(let At=0;At<6;At++)if(a&&b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[At]=[];for(let Nt=0;Nt<b.mipmaps.length;Nt++)X.__webglFramebuffer[At][Nt]=i.createFramebuffer()}else X.__webglFramebuffer[At]=i.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let At=0;At<b.mipmaps.length;At++)X.__webglFramebuffer[At]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(mt)if(s.drawBuffers){let At=E.texture;for(let Nt=0,Vt=At.length;Nt<Vt;Nt++){let Zt=n.get(At[Nt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&et(E)===!1){let At=mt?b:[b];X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Nt=0;Nt<At.length;Nt++){let Vt=At[Nt];X.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Nt]);let Zt=r.convert(Vt.format,Vt.colorSpace),bt=r.convert(Vt.type),ie=w(Vt.internalFormat,Zt,bt,Vt.colorSpace,E.isXRRenderTarget===!0),Kt=vt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,X.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),W(X.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ct(i.TEXTURE_CUBE_MAP,b,at);for(let At=0;At<6;At++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let Nt=0;Nt<b.mipmaps.length;Nt++)O(X.__webglFramebuffer[At][Nt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Nt);else O(X.__webglFramebuffer[At],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);A(b,at)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){let At=E.texture;for(let Nt=0,Vt=At.length;Nt<Vt;Nt++){let Zt=At[Nt],bt=n.get(Zt);e.bindTexture(i.TEXTURE_2D,bt.__webglTexture),ct(i.TEXTURE_2D,Zt,at),O(X.__webglFramebuffer,E,Zt,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),A(Zt,at)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?At=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(At,it.__webglTexture),ct(At,b,at),a&&b.mipmaps&&b.mipmaps.length>0)for(let Nt=0;Nt<b.mipmaps.length;Nt++)O(X.__webglFramebuffer[Nt],E,b,i.COLOR_ATTACHMENT0,At,Nt);else O(X.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,At,0);A(b,at)&&_(At),e.unbindTexture()}E.depthBuffer&&J(E)}function ft(E){let b=p(E)||a,X=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let it=0,k=X.length;it<k;it++){let mt=X[it];if(A(mt,b)){let at=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,At=n.get(mt).__webglTexture;e.bindTexture(at,At),_(at),e.unbindTexture()}}}function $(E){if(a&&E.samples>0&&et(E)===!1){let b=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],X=E.width,it=E.height,k=i.COLOR_BUFFER_BIT,mt=[],at=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),Nt=E.isWebGLMultipleRenderTargets===!0;if(Nt)for(let Vt=0;Vt<b.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Vt=0;Vt<b.length;Vt++){mt.push(i.COLOR_ATTACHMENT0+Vt),E.depthBuffer&&mt.push(at);let Zt=At.__ignoreDepthValues!==void 0?At.__ignoreDepthValues:!1;if(Zt===!1&&(E.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),Nt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Vt]),Zt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[at]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[at])),Nt){let bt=n.get(b[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,X,it,0,0,X,it,k,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let Vt=0;Vt<b.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,At.__webglColorRenderbuffer[Vt]);let Zt=n.get(b[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}}function vt(E){return Math.min(s.maxSamples,E.samples)}function et(E){let b=n.get(E);return a&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function Rt(E,b){let X=E.colorSpace,it=E.format,k=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===ja||X!==Hn&&X!==pn&&(xe.getTransfer(X)===we?a===!1?t.has("EXT_sRGB")===!0&&it===An?(E.format=ja,E.minFilter=dn,E.generateMipmaps=!1):b=Ir.sRGBToLinear(b):(it!==An||k!==ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}this.allocateTextureUnit=V,this.resetTextureUnits=St,this.setTexture2D=ht,this.setTexture2DArray=xt,this.setTexture3D=pt,this.setTextureCube=nt,this.rebindTextures=wt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=O,this.useMultisampledRTT=et}function q0(i,t,e){let n=e.isWebGL2;function s(r,o=pn){let a,c=xe.getTransfer(o);if(r===ri)return i.UNSIGNED_BYTE;if(r===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Bh)return i.BYTE;if(r===zh)return i.SHORT;if(r===Bo)return i.UNSIGNED_SHORT;if(r===Pl)return i.INT;if(r===ei)return i.UNSIGNED_INT;if(r===ni)return i.FLOAT;if(r===Ps)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===kh)return i.ALPHA;if(r===An)return i.RGBA;if(r===Vh)return i.LUMINANCE;if(r===Hh)return i.LUMINANCE_ALPHA;if(r===Mi)return i.DEPTH_COMPONENT;if(r===ns)return i.DEPTH_STENCIL;if(r===ja)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Gh)return i.RED;if(r===Dl)return i.RED_INTEGER;if(r===Wh)return i.RG;if(r===Ul)return i.RG_INTEGER;if(r===Nl)return i.RGBA_INTEGER;if(r===fa||r===da||r===pa||r===ma)if(c===we)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===fa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===fa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===da)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ma)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ic||r===sc||r===rc||r===ac)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ic)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===sc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===rc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ac)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ol)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===oc||r===cc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===oc)return c===we?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===cc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===lc||r===hc||r===uc||r===fc||r===dc||r===pc||r===mc||r===gc||r===xc||r===_c||r===vc||r===yc||r===bc||r===Mc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===lc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===hc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===uc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===fc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===dc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===pc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===mc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===gc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===xc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===_c)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===vc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===yc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Mc)return c===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ga||r===Sc||r===wc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ga)return c===we?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===wc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xh||r===Ec||r===Ac||r===Tc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ga)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ac)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Tc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bi?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var po=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ee=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),u=this._getHandJoint(l,v);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mo=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,x=null,v=e.getContextAttributes(),p=null,u=null,A=[],_=[],w=new It,z=null,B=new tn;B.layers.enable(1),B.viewport=new Ve;let D=new tn;D.layers.enable(2),D.viewport=new Ve;let tt=[B,D],S=new po;S.layers.enable(1),S.layers.enable(2);let P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let M=A[ct];return M===void 0&&(M=new Es,A[ct]=M),M.getTargetRaySpace()},this.getControllerGrip=function(ct){let M=A[ct];return M===void 0&&(M=new Es,A[ct]=M),M.getGripSpace()},this.getHand=function(ct){let M=A[ct];return M===void 0&&(M=new Es,A[ct]=M),M.getHandSpace()};function lt(ct){let M=_.indexOf(ct.inputSource);if(M===-1)return;let I=A[M];I!==void 0&&(I.update(ct.inputSource,ct.frame,l||o),I.dispatchEvent({type:ct.type,data:ct.inputSource}))}function St(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",St),s.removeEventListener("inputsourceschange",V);for(let ct=0;ct<A.length;ct++){let M=_[ct];M!==null&&(_[ct]=null,A[ct].disconnect(M))}P=null,q=null,t.setRenderTarget(p),m=null,d=null,f=null,s=null,u=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",St),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let M={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,M),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Gn(m.framebufferWidth,m.framebufferHeight,{format:An,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let M=null,I=null,T=null;v.depth&&(T=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,M=v.stencil?ns:Mi,I=v.stencil?bi:ei);let O={colorFormat:e.RGBA8,depthFormat:T,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(O),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),u=new Gn(d.textureWidth,d.textureHeight,{format:An,type:ri,depthTexture:new Vr(d.textureWidth,d.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,M),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let W=t.properties.get(u);W.__ignoreDepthValues=d.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function V(ct){for(let M=0;M<ct.removed.length;M++){let I=ct.removed[M],T=_.indexOf(I);T>=0&&(_[T]=null,A[T].disconnect(I))}for(let M=0;M<ct.added.length;M++){let I=ct.added[M],T=_.indexOf(I);if(T===-1){for(let W=0;W<A.length;W++)if(W>=_.length){_.push(I),T=W;break}else if(_[W]===null){_[W]=I,T=W;break}if(T===-1)break}let O=A[T];O&&O.connect(I)}}let Q=new H,ht=new H;function xt(ct,M,I){Q.setFromMatrixPosition(M.matrixWorld),ht.setFromMatrixPosition(I.matrixWorld);let T=Q.distanceTo(ht),O=M.projectionMatrix.elements,W=I.projectionMatrix.elements,j=O[14]/(O[10]-1),J=O[14]/(O[10]+1),wt=(O[9]+1)/O[5],L=(O[9]-1)/O[5],ft=(O[8]-1)/O[0],$=(W[8]+1)/W[0],vt=j*ft,et=j*$,Pt=T/(-ft+$),Rt=Pt*-ft;M.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Rt),ct.translateZ(Pt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert();let E=j+Pt,b=J+Pt,X=vt-Rt,it=et+(T-Rt),k=wt*J/b*E,mt=L*J/b*E;ct.projectionMatrix.makePerspective(X,it,k,mt,E,b),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}function pt(ct,M){M===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(M.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;S.near=D.near=B.near=ct.near,S.far=D.far=B.far=ct.far,(P!==S.near||q!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,q=S.far);let M=ct.parent,I=S.cameras;pt(S,M);for(let T=0;T<I.length;T++)pt(I[T],M);I.length===2?xt(S,B,D):S.projectionMatrix.copy(B.projectionMatrix),nt(ct,S,M)};function nt(ct,M,I){I===null?ct.matrix.copy(M.matrixWorld):(ct.matrix.copy(I.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(M.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(M.projectionMatrix),ct.projectionMatrixInverse.copy(M.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Qa*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(ct){c=ct,d!==null&&(d.fixedFoveation=ct),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ct)};let yt=null;function _t(ct,M){if(h=M.getViewerPose(l||o),x=M,h!==null){let I=h.views;m!==null&&(t.setRenderTargetFramebuffer(u,m.framebuffer),t.setRenderTarget(u));let T=!1;I.length!==S.cameras.length&&(S.cameras.length=0,T=!0);for(let O=0;O<I.length;O++){let W=I[O],j=null;if(m!==null)j=m.getViewport(W);else{let wt=f.getViewSubImage(d,W);j=wt.viewport,O===0&&(t.setRenderTargetTextures(u,wt.colorTexture,d.ignoreDepthValues?void 0:wt.depthStencilTexture),t.setRenderTarget(u))}let J=tt[O];J===void 0&&(J=new tn,J.layers.enable(O),J.viewport=new Ve,tt[O]=J),J.matrix.fromArray(W.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(W.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(j.x,j.y,j.width,j.height),O===0&&(S.matrix.copy(J.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),T===!0&&S.cameras.push(J)}}for(let I=0;I<A.length;I++){let T=_[I],O=A[I];T!==null&&O!==void 0&&O.update(T,M,l||o)}yt&&yt(ct,M),M.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:M}),x=null}let Lt=new Gl;Lt.setAnimationLoop(_t),this.setAnimationLoop=function(ct){yt=ct},this.dispose=function(){}}};function Z0(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,Hl(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,A,_,w){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),f(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,w)):u.isMeshMatcapMaterial?(r(p,u),x(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),v(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,A,_):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===sn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===sn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let A=t.get(u).envMap;if(A&&(p.envMap.value=A,p.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*_,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,A,_){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*A,p.scale.value=_*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,A){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===sn&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=A.texture,p.transmissionSamplerSize.value.set(A.width,A.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,u){u.matcap&&(p.matcap.value=u.matcap)}function v(p,u){let A=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(A.matrixWorld),p.nearDistance.value=A.shadow.camera.near,p.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J0(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(A,_){let w=_.program;n.uniformBlockBinding(A,w)}function l(A,_){let w=s[A.id];w===void 0&&(x(A),w=h(A),s[A.id]=w,A.addEventListener("dispose",p));let z=_.program;n.updateUBOMapping(A,z);let B=t.render.frame;r[A.id]!==B&&(d(A),r[A.id]=B)}function h(A){let _=f();A.__bindingPointIndex=_;let w=i.createBuffer(),z=A.__size,B=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,z,B),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,w),w}function f(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let _=s[A.id],w=A.uniforms,z=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let B=0,D=w.length;B<D;B++){let tt=Array.isArray(w[B])?w[B]:[w[B]];for(let S=0,P=tt.length;S<P;S++){let q=tt[S];if(m(q,B,S,z)===!0){let lt=q.__offset,St=Array.isArray(q.value)?q.value:[q.value],V=0;for(let Q=0;Q<St.length;Q++){let ht=St[Q],xt=v(ht);typeof ht=="number"||typeof ht=="boolean"?(q.__data[0]=ht,i.bufferSubData(i.UNIFORM_BUFFER,lt+V,q.__data)):ht.isMatrix3?(q.__data[0]=ht.elements[0],q.__data[1]=ht.elements[1],q.__data[2]=ht.elements[2],q.__data[3]=0,q.__data[4]=ht.elements[3],q.__data[5]=ht.elements[4],q.__data[6]=ht.elements[5],q.__data[7]=0,q.__data[8]=ht.elements[6],q.__data[9]=ht.elements[7],q.__data[10]=ht.elements[8],q.__data[11]=0):(ht.toArray(q.__data,V),V+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,lt,q.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,_,w,z){let B=A.value,D=_+"_"+w;if(z[D]===void 0)return typeof B=="number"||typeof B=="boolean"?z[D]=B:z[D]=B.clone(),!0;{let tt=z[D];if(typeof B=="number"||typeof B=="boolean"){if(tt!==B)return z[D]=B,!0}else if(tt.equals(B)===!1)return tt.copy(B),!0}return!1}function x(A){let _=A.uniforms,w=0,z=16;for(let D=0,tt=_.length;D<tt;D++){let S=Array.isArray(_[D])?_[D]:[_[D]];for(let P=0,q=S.length;P<q;P++){let lt=S[P],St=Array.isArray(lt.value)?lt.value:[lt.value];for(let V=0,Q=St.length;V<Q;V++){let ht=St[V],xt=v(ht),pt=w%z;pt!==0&&z-pt<xt.boundary&&(w+=z-pt),lt.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=w,w+=xt.storage}}}let B=w%z;return B>0&&(w+=z-B),A.__size=w,A.__cache={},this}function v(A){let _={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(_.boundary=4,_.storage=4):A.isVector2?(_.boundary=8,_.storage=8):A.isVector3||A.isColor?(_.boundary=16,_.storage=12):A.isVector4?(_.boundary=16,_.storage=16):A.isMatrix3?(_.boundary=48,_.storage=48):A.isMatrix4?(_.boundary=64,_.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),_}function p(A){let _=A.target;_.removeEventListener("dispose",p);let w=o.indexOf(_.__bindingPointIndex);o.splice(w,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function u(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Us=class{constructor(t={}){let{canvas:e=iu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let m=new Uint32Array(4),x=new Int32Array(4),v=null,p=null,u=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this._useLegacyLights=!1,this.toneMapping=si,this.toneMappingExposure=1;let _=this,w=!1,z=0,B=0,D=null,tt=-1,S=null,P=new Ve,q=new Ve,lt=null,St=new ae(0),V=0,Q=e.width,ht=e.height,xt=1,pt=null,nt=null,yt=new Ve(0,0,Q,ht),_t=new Ve(0,0,Q,ht),Lt=!1,ct=new Ds,M=!1,I=!1,T=null,O=new ye,W=new It,j=new H,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function wt(){return D===null?xt:1}let L=n;function ft(R,K){for(let rt=0;rt<R.length;rt++){let ot=R[rt],st=e.getContext(ot,K);if(st!==null)return st}return null}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){let K=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&K.shift(),L=ft(K,R),L===null)throw ft(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let $,vt,et,Pt,Rt,E,b,X,it,k,mt,at,At,Nt,Vt,Zt,bt,ie,Kt,qt,Gt,Ft,kt,se;function Mt(){$=new pp(L),vt=new cp(L,$,t),$.init(vt),Ft=new q0(L,$,vt),et=new W0(L,$,vt),Pt=new xp(L),Rt=new I0,E=new X0(L,$,et,Rt,vt,Ft,Pt),b=new hp(_),X=new dp(_),it=new wu(L,vt),kt=new ap(L,$,it,vt),k=new mp(L,it,Pt,kt),mt=new bp(L,k,it,Pt),Kt=new yp(L,vt,E),Zt=new lp(Rt),at=new L0(_,b,X,$,vt,kt,Zt),At=new Z0(_,Rt),Nt=new U0,Vt=new k0($,vt),ie=new rp(_,b,X,et,mt,d,c),bt=new G0(_,mt,vt),se=new J0(L,Pt,vt,et),qt=new op(L,$,Pt,vt),Gt=new gp(L,$,Pt,vt),Pt.programs=at.programs,_.capabilities=vt,_.extensions=$,_.properties=Rt,_.renderLists=Nt,_.shadowMap=bt,_.state=et,_.info=Pt}Mt();let Et=new mo(_,L);this.xr=Et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=$.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(R){R!==void 0&&(xt=R,this.setSize(Q,ht,!1))},this.getSize=function(R){return R.set(Q,ht)},this.setSize=function(R,K,rt=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=R,ht=K,e.width=Math.floor(R*xt),e.height=Math.floor(K*xt),rt===!0&&(e.style.width=R+"px",e.style.height=K+"px"),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(Q*xt,ht*xt).floor()},this.setDrawingBufferSize=function(R,K,rt){Q=R,ht=K,xt=rt,e.width=Math.floor(R*rt),e.height=Math.floor(K*rt),this.setViewport(0,0,R,K)},this.getCurrentViewport=function(R){return R.copy(P)},this.getViewport=function(R){return R.copy(yt)},this.setViewport=function(R,K,rt,ot){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,K,rt,ot),et.viewport(P.copy(yt).multiplyScalar(xt).floor())},this.getScissor=function(R){return R.copy(_t)},this.setScissor=function(R,K,rt,ot){R.isVector4?_t.set(R.x,R.y,R.z,R.w):_t.set(R,K,rt,ot),et.scissor(q.copy(_t).multiplyScalar(xt).floor())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(R){et.setScissorTest(Lt=R)},this.setOpaqueSort=function(R){pt=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(R=!0,K=!0,rt=!0){let ot=0;if(R){let st=!1;if(D!==null){let Ut=D.texture.format;st=Ut===Nl||Ut===Ul||Ut===Dl}if(st){let Ut=D.texture.type,Ot=Ut===ri||Ut===ei||Ut===Bo||Ut===bi||Ut===Ll||Ut===Il,Yt=ie.getClearColor(),Xt=ie.getClearAlpha(),Qt=Yt.r,Jt=Yt.g,$t=Yt.b;Ot?(m[0]=Qt,m[1]=Jt,m[2]=$t,m[3]=Xt,L.clearBufferuiv(L.COLOR,0,m)):(x[0]=Qt,x[1]=Jt,x[2]=$t,x[3]=Xt,L.clearBufferiv(L.COLOR,0,x))}else ot|=L.COLOR_BUFFER_BIT}K&&(ot|=L.DEPTH_BUFFER_BIT),rt&&(ot|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Nt.dispose(),Vt.dispose(),Rt.dispose(),b.dispose(),X.dispose(),mt.dispose(),kt.dispose(),se.dispose(),at.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Wt),Et.removeEventListener("sessionend",me),T&&(T.dispose(),T=null),Ne.stop()};function gt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=Pt.autoReset,K=bt.enabled,rt=bt.autoUpdate,ot=bt.needsUpdate,st=bt.type;Mt(),Pt.autoReset=R,bt.enabled=K,bt.autoUpdate=rt,bt.needsUpdate=ot,bt.type=st}function dt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Tt(R){let K=R.target;K.removeEventListener("dispose",Tt),Bt(K)}function Bt(R){zt(R),Rt.remove(R)}function zt(R){let K=Rt.get(R).programs;K!==void 0&&(K.forEach(function(rt){at.releaseProgram(rt)}),R.isShaderMaterial&&at.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,rt,ot,st,Ut){K===null&&(K=J);let Ot=st.isMesh&&st.matrixWorld.determinant()<0,Yt=vn(R,K,rt,ot,st);et.setMaterial(ot,Ot);let Xt=rt.index,Qt=1;if(ot.wireframe===!0){if(Xt=k.getWireframeAttribute(rt),Xt===void 0)return;Qt=2}let Jt=rt.drawRange,$t=rt.attributes.position,ge=Jt.start*Qt,de=(Jt.start+Jt.count)*Qt;Ut!==null&&(ge=Math.max(ge,Ut.start*Qt),de=Math.min(de,(Ut.start+Ut.count)*Qt)),Xt!==null?(ge=Math.max(ge,0),de=Math.min(de,Xt.count)):$t!=null&&(ge=Math.max(ge,0),de=Math.min(de,$t.count));let Le=de-ge;if(Le<0||Le===1/0)return;kt.setup(st,ot,Yt,rt,Xt);let un,be=qt;if(Xt!==null&&(un=it.get(Xt),be=Gt,be.setIndex(un)),st.isMesh)ot.wireframe===!0?(et.setLineWidth(ot.wireframeLinewidth*wt()),be.setMode(L.LINES)):be.setMode(L.TRIANGLES);else if(st.isLine){let te=ot.linewidth;te===void 0&&(te=1),et.setLineWidth(te*wt()),st.isLineSegments?be.setMode(L.LINES):st.isLineLoop?be.setMode(L.LINE_LOOP):be.setMode(L.LINE_STRIP)}else st.isPoints?be.setMode(L.POINTS):st.isSprite&&be.setMode(L.TRIANGLES);if(st.isBatchedMesh)be.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else if(st.isInstancedMesh)be.renderInstances(ge,Le,st.count);else if(rt.isInstancedBufferGeometry){let te=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,He=Math.min(rt.instanceCount,te);be.renderInstances(ge,Le,He)}else be.render(ge,Le)};function jt(R,K,rt){R.transparent===!0&&R.side===kn&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,xn(R,K,rt),R.side=ai,R.needsUpdate=!0,xn(R,K,rt),R.side=kn):xn(R,K,rt)}this.compile=function(R,K,rt=null){rt===null&&(rt=R),p=Vt.get(rt),p.init(),A.push(p),rt.traverseVisible(function(st){st.isLight&&st.layers.test(K.layers)&&(p.pushLight(st),st.castShadow&&p.pushShadow(st))}),R!==rt&&R.traverseVisible(function(st){st.isLight&&st.layers.test(K.layers)&&(p.pushLight(st),st.castShadow&&p.pushShadow(st))}),p.setupLights(_._useLegacyLights);let ot=new Set;return R.traverse(function(st){let Ut=st.material;if(Ut)if(Array.isArray(Ut))for(let Ot=0;Ot<Ut.length;Ot++){let Yt=Ut[Ot];jt(Yt,rt,st),ot.add(Yt)}else jt(Ut,rt,st),ot.add(Ut)}),A.pop(),p=null,ot},this.compileAsync=function(R,K,rt=null){let ot=this.compile(R,K,rt);return new Promise(st=>{function Ut(){if(ot.forEach(function(Ot){Rt.get(Ot).currentProgram.isReady()&&ot.delete(Ot)}),ot.size===0){st(R);return}setTimeout(Ut,10)}$.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ne=null;function Ae(R){ne&&ne(R)}function Wt(){Ne.stop()}function me(){Ne.start()}let Ne=new Gl;Ne.setAnimationLoop(Ae),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(R){ne=R,Et.setAnimationLoop(R),R===null?Ne.stop():Ne.start()},Et.addEventListener("sessionstart",Wt),Et.addEventListener("sessionend",me),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(K),K=Et.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,K,D),p=Vt.get(R,A.length),p.init(),A.push(p),O.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ct.setFromProjectionMatrix(O),I=this.localClippingEnabled,M=Zt.init(this.clippingPlanes,I),v=Nt.get(R,u.length),v.init(),u.push(v),hn(R,K,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(pt,nt),this.info.render.frame++,M===!0&&Zt.beginShadows();let rt=p.state.shadowsArray;if(bt.render(rt,R,K),M===!0&&Zt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(v,R),p.setupLights(_._useLegacyLights),K.isArrayCamera){let ot=K.cameras;for(let st=0,Ut=ot.length;st<Ut;st++){let Ot=ot[st];Xs(v,R,Ot,Ot.viewport)}}else Xs(v,R,K);D!==null&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),R.isScene===!0&&R.onAfterRender(_,R,K),kt.resetDefaultState(),tt=-1,S=null,A.pop(),A.length>0?p=A[A.length-1]:p=null,u.pop(),u.length>0?v=u[u.length-1]:v=null};function hn(R,K,rt,ot){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)rt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ct.intersectsSprite(R)){ot&&j.setFromMatrixPosition(R.matrixWorld).applyMatrix4(O);let Ot=mt.update(R),Yt=R.material;Yt.visible&&v.push(R,Ot,Yt,rt,j.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ct.intersectsObject(R))){let Ot=mt.update(R),Yt=R.material;if(ot&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),j.copy(R.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),j.copy(Ot.boundingSphere.center)),j.applyMatrix4(R.matrixWorld).applyMatrix4(O)),Array.isArray(Yt)){let Xt=Ot.groups;for(let Qt=0,Jt=Xt.length;Qt<Jt;Qt++){let $t=Xt[Qt],ge=Yt[$t.materialIndex];ge&&ge.visible&&v.push(R,Ot,ge,rt,j.z,$t)}}else Yt.visible&&v.push(R,Ot,Yt,rt,j.z,null)}}let Ut=R.children;for(let Ot=0,Yt=Ut.length;Ot<Yt;Ot++)hn(Ut[Ot],K,rt,ot)}function Xs(R,K,rt,ot){let st=R.opaque,Ut=R.transmissive,Ot=R.transparent;p.setupLightsView(rt),M===!0&&Zt.setGlobalState(_.clippingPlanes,rt),Ut.length>0&&ca(st,Ut,K,rt),ot&&et.viewport(P.copy(ot)),st.length>0&&qn(st,K,rt),Ut.length>0&&qn(Ut,K,rt),Ot.length>0&&qn(Ot,K,rt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function ca(R,K,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;let Ut=vt.isWebGL2;T===null&&(T=new Gn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?Ps:ri,minFilter:Rs,samples:Ut?4:0})),_.getDrawingBufferSize(W),Ut?T.setSize(W.x,W.y):T.setSize(to(W.x),to(W.y));let Ot=_.getRenderTarget();_.setRenderTarget(T),_.getClearColor(St),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear();let Yt=_.toneMapping;_.toneMapping=si,qn(R,rt,ot),E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T);let Xt=!1;for(let Qt=0,Jt=K.length;Qt<Jt;Qt++){let $t=K[Qt],ge=$t.object,de=$t.geometry,Le=$t.material,un=$t.group;if(Le.side===kn&&ge.layers.test(ot.layers)){let be=Le.side;Le.side=sn,Le.needsUpdate=!0,Ri(ge,rt,ot,de,Le,un),Le.side=be,Le.needsUpdate=!0,Xt=!0}}Xt===!0&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),_.setRenderTarget(Ot),_.setClearColor(St,V),_.toneMapping=Yt}function qn(R,K,rt){let ot=K.isScene===!0?K.overrideMaterial:null;for(let st=0,Ut=R.length;st<Ut;st++){let Ot=R[st],Yt=Ot.object,Xt=Ot.geometry,Qt=ot===null?Ot.material:ot,Jt=Ot.group;Yt.layers.test(rt.layers)&&Ri(Yt,K,rt,Xt,Qt,Jt)}}function Ri(R,K,rt,ot,st,Ut){R.onBeforeRender(_,K,rt,ot,st,Ut),R.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),st.onBeforeRender(_,K,rt,ot,R,Ut),st.transparent===!0&&st.side===kn&&st.forceSinglePass===!1?(st.side=sn,st.needsUpdate=!0,_.renderBufferDirect(rt,K,ot,st,R,Ut),st.side=ai,st.needsUpdate=!0,_.renderBufferDirect(rt,K,ot,st,R,Ut),st.side=kn):_.renderBufferDirect(rt,K,ot,st,R,Ut),R.onAfterRender(_,K,rt,ot,st,Ut)}function xn(R,K,rt){K.isScene!==!0&&(K=J);let ot=Rt.get(R),st=p.state.lights,Ut=p.state.shadowsArray,Ot=st.state.version,Yt=at.getParameters(R,st.state,Ut,K,rt),Xt=at.getProgramCacheKey(Yt),Qt=ot.programs;ot.environment=R.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(R.isMeshStandardMaterial?X:b).get(R.envMap||ot.environment),Qt===void 0&&(R.addEventListener("dispose",Tt),Qt=new Map,ot.programs=Qt);let Jt=Qt.get(Xt);if(Jt!==void 0){if(ot.currentProgram===Jt&&ot.lightsStateVersion===Ot)return _n(R,Yt),Jt}else Yt.uniforms=at.getUniforms(R),R.onBuild(rt,Yt,_),R.onBeforeCompile(Yt,_),Jt=at.acquireProgram(Yt,Xt),Qt.set(Xt,Jt),ot.uniforms=Yt.uniforms;let $t=ot.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&($t.clippingPlanes=Zt.uniform),_n(R,Yt),ot.needsLights=fs(R),ot.lightsStateVersion=Ot,ot.needsLights&&($t.ambientLightColor.value=st.state.ambient,$t.lightProbe.value=st.state.probe,$t.directionalLights.value=st.state.directional,$t.directionalLightShadows.value=st.state.directionalShadow,$t.spotLights.value=st.state.spot,$t.spotLightShadows.value=st.state.spotShadow,$t.rectAreaLights.value=st.state.rectArea,$t.ltc_1.value=st.state.rectAreaLTC1,$t.ltc_2.value=st.state.rectAreaLTC2,$t.pointLights.value=st.state.point,$t.pointLightShadows.value=st.state.pointShadow,$t.hemisphereLights.value=st.state.hemi,$t.directionalShadowMap.value=st.state.directionalShadowMap,$t.directionalShadowMatrix.value=st.state.directionalShadowMatrix,$t.spotShadowMap.value=st.state.spotShadowMap,$t.spotLightMatrix.value=st.state.spotLightMatrix,$t.spotLightMap.value=st.state.spotLightMap,$t.pointShadowMap.value=st.state.pointShadowMap,$t.pointShadowMatrix.value=st.state.pointShadowMatrix),ot.currentProgram=Jt,ot.uniformsList=null,Jt}function Oe(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=Qi.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function _n(R,K){let rt=Rt.get(R);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function vn(R,K,rt,ot,st){K.isScene!==!0&&(K=J),E.resetTextureUnits();let Ut=K.fog,Ot=ot.isMeshStandardMaterial?K.environment:null,Yt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Hn,Xt=(ot.isMeshStandardMaterial?X:b).get(ot.envMap||Ot),Qt=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Jt=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),$t=!!rt.morphAttributes.position,ge=!!rt.morphAttributes.normal,de=!!rt.morphAttributes.color,Le=si;ot.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Le=_.toneMapping);let un=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,be=un!==void 0?un.length:0,te=Rt.get(ot),He=p.state.lights;if(M===!0&&(I===!0||R!==S)){let Je=R===S&&ot.id===tt;Zt.setState(ot,R,Je)}let ve=!1;ot.version===te.__version?(te.needsLights&&te.lightsStateVersion!==He.state.version||te.outputColorSpace!==Yt||st.isBatchedMesh&&te.batching===!1||!st.isBatchedMesh&&te.batching===!0||st.isInstancedMesh&&te.instancing===!1||!st.isInstancedMesh&&te.instancing===!0||st.isSkinnedMesh&&te.skinning===!1||!st.isSkinnedMesh&&te.skinning===!0||st.isInstancedMesh&&te.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&te.instancingColor===!1&&st.instanceColor!==null||te.envMap!==Xt||ot.fog===!0&&te.fog!==Ut||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Zt.numPlanes||te.numIntersection!==Zt.numIntersection)||te.vertexAlphas!==Qt||te.vertexTangents!==Jt||te.morphTargets!==$t||te.morphNormals!==ge||te.morphColors!==de||te.toneMapping!==Le||vt.isWebGL2===!0&&te.morphTargetsCount!==be)&&(ve=!0):(ve=!0,te.__version=ot.version);let le=te.currentProgram;ve===!0&&(le=xn(ot,K,st));let ds=!1,Yn=!1,ps=!1,Ie=le.getUniforms(),yn=te.uniforms;if(et.useProgram(le.program)&&(ds=!0,Yn=!0,ps=!0),ot.id!==tt&&(tt=ot.id,Yn=!0),ds||S!==R){Ie.setValue(L,"projectionMatrix",R.projectionMatrix),Ie.setValue(L,"viewMatrix",R.matrixWorldInverse);let Je=Ie.map.cameraPosition;Je!==void 0&&Je.setValue(L,j.setFromMatrixPosition(R.matrixWorld)),vt.logarithmicDepthBuffer&&Ie.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ie.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Yn=!0,ps=!0)}if(st.isSkinnedMesh){Ie.setOptional(L,st,"bindMatrix"),Ie.setOptional(L,st,"bindMatrixInverse");let Je=st.skeleton;Je&&(vt.floatVertexTextures?(Je.boneTexture===null&&Je.computeBoneTexture(),Ie.setValue(L,"boneTexture",Je.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}st.isBatchedMesh&&(Ie.setOptional(L,st,"batchingTexture"),Ie.setValue(L,"batchingTexture",st._matricesTexture,E));let di=rt.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0&&vt.isWebGL2===!0)&&Kt.update(st,rt,le),(Yn||te.receiveShadow!==st.receiveShadow)&&(te.receiveShadow=st.receiveShadow,Ie.setValue(L,"receiveShadow",st.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(yn.envMap.value=Xt,yn.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),Yn&&(Ie.setValue(L,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&us(yn,ps),Ut&&ot.fog===!0&&At.refreshFogUniforms(yn,Ut),At.refreshMaterialUniforms(yn,ot,xt,ht,T),Qi.upload(L,Oe(te),yn,E)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Qi.upload(L,Oe(te),yn,E),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ie.setValue(L,"center",st.center),Ie.setValue(L,"modelViewMatrix",st.modelViewMatrix),Ie.setValue(L,"normalMatrix",st.normalMatrix),Ie.setValue(L,"modelMatrix",st.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){let Je=ot.uniformsGroups;for(let ms=0,gs=Je.length;ms<gs;ms++)if(vt.isWebGL2){let qs=Je[ms];se.update(qs,le),se.bind(qs,le)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return le}function us(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function fs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(R,K,rt){Rt.get(R.texture).__webglTexture=K,Rt.get(R.depthTexture).__webglTexture=rt;let ot=Rt.get(R);ot.__hasExternalTextures=!0,ot.__hasExternalTextures&&(ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,K){let rt=Rt.get(R);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,rt=0){D=R,z=K,B=rt;let ot=!0,st=null,Ut=!1,Ot=!1;if(R){let Xt=Rt.get(R);Xt.__useDefaultFramebuffer!==void 0?(et.bindFramebuffer(L.FRAMEBUFFER,null),ot=!1):Xt.__webglFramebuffer===void 0?E.setupRenderTarget(R):Xt.__hasExternalTextures&&E.rebindTextures(R,Rt.get(R.texture).__webglTexture,Rt.get(R.depthTexture).__webglTexture);let Qt=R.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Ot=!0);let Jt=Rt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Jt[K])?st=Jt[K][rt]:st=Jt[K],Ut=!0):vt.isWebGL2&&R.samples>0&&E.useMultisampledRTT(R)===!1?st=Rt.get(R).__webglMultisampledFramebuffer:Array.isArray(Jt)?st=Jt[rt]:st=Jt,P.copy(R.viewport),q.copy(R.scissor),lt=R.scissorTest}else P.copy(yt).multiplyScalar(xt).floor(),q.copy(_t).multiplyScalar(xt).floor(),lt=Lt;if(et.bindFramebuffer(L.FRAMEBUFFER,st)&&vt.drawBuffers&&ot&&et.drawBuffers(R,st),et.viewport(P),et.scissor(q),et.setScissorTest(lt),Ut){let Xt=Rt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+K,Xt.__webglTexture,rt)}else if(Ot){let Xt=Rt.get(R.texture),Qt=K||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xt.__webglTexture,rt||0,Qt)}tt=-1},this.readRenderTargetPixels=function(R,K,rt,ot,st,Ut,Ot){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Rt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ot!==void 0&&(Yt=Yt[Ot]),Yt){et.bindFramebuffer(L.FRAMEBUFFER,Yt);try{let Xt=R.texture,Qt=Xt.format,Jt=Xt.type;if(Qt!==An&&Ft.convert(Qt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $t=Jt===Ps&&($.has("EXT_color_buffer_half_float")||vt.isWebGL2&&$.has("EXT_color_buffer_float"));if(Jt!==ri&&Ft.convert(Jt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Jt===ni&&(vt.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-ot&&rt>=0&&rt<=R.height-st&&L.readPixels(K,rt,ot,st,Ft.convert(Qt),Ft.convert(Jt),Ut)}finally{let Xt=D!==null?Rt.get(D).__webglFramebuffer:null;et.bindFramebuffer(L.FRAMEBUFFER,Xt)}}},this.copyFramebufferToTexture=function(R,K,rt=0){let ot=Math.pow(2,-rt),st=Math.floor(K.image.width*ot),Ut=Math.floor(K.image.height*ot);E.setTexture2D(K,0),L.copyTexSubImage2D(L.TEXTURE_2D,rt,0,0,R.x,R.y,st,Ut),et.unbindTexture()},this.copyTextureToTexture=function(R,K,rt,ot=0){let st=K.image.width,Ut=K.image.height,Ot=Ft.convert(rt.format),Yt=Ft.convert(rt.type);E.setTexture2D(rt,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,rt.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,rt.unpackAlignment),K.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ot,R.x,R.y,st,Ut,Ot,Yt,K.image.data):K.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ot,R.x,R.y,K.mipmaps[0].width,K.mipmaps[0].height,Ot,K.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,ot,R.x,R.y,Ot,Yt,K.image),ot===0&&rt.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),et.unbindTexture()},this.copyTextureToTexture3D=function(R,K,rt,ot,st=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ut=R.max.x-R.min.x+1,Ot=R.max.y-R.min.y+1,Yt=R.max.z-R.min.z+1,Xt=Ft.convert(ot.format),Qt=Ft.convert(ot.type),Jt;if(ot.isData3DTexture)E.setTexture3D(ot,0),Jt=L.TEXTURE_3D;else if(ot.isDataArrayTexture||ot.isCompressedArrayTexture)E.setTexture2DArray(ot,0),Jt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ot.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ot.unpackAlignment);let $t=L.getParameter(L.UNPACK_ROW_LENGTH),ge=L.getParameter(L.UNPACK_IMAGE_HEIGHT),de=L.getParameter(L.UNPACK_SKIP_PIXELS),Le=L.getParameter(L.UNPACK_SKIP_ROWS),un=L.getParameter(L.UNPACK_SKIP_IMAGES),be=rt.isCompressedTexture?rt.mipmaps[st]:rt.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,be.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,R.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,R.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,R.min.z),rt.isDataTexture||rt.isData3DTexture?L.texSubImage3D(Jt,st,K.x,K.y,K.z,Ut,Ot,Yt,Xt,Qt,be.data):rt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Jt,st,K.x,K.y,K.z,Ut,Ot,Yt,Xt,be.data)):L.texSubImage3D(Jt,st,K.x,K.y,K.z,Ut,Ot,Yt,Xt,Qt,be),L.pixelStorei(L.UNPACK_ROW_LENGTH,$t),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),L.pixelStorei(L.UNPACK_SKIP_PIXELS,de),L.pixelStorei(L.UNPACK_SKIP_ROWS,Le),L.pixelStorei(L.UNPACK_SKIP_IMAGES,un),st===0&&ot.generateMipmaps&&L.generateMipmap(Jt),et.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?E.setTextureCube(R,0):R.isData3DTexture?E.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?E.setTexture2DArray(R,0):E.setTexture2D(R,0),et.unbindTexture()},this.resetState=function(){z=0,B=0,D=null,et.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===zo?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===ra?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ce?Si:Fl}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Si?Ce:Hn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},go=class extends Us{};go.prototype.isWebGL1Renderer=!0;var rs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dn=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Hr=class extends on{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qi=new ye,_l=new ye,xr=[],vl=new Tn,$0=new ye,Ms=new he,Ss=new ci,Ns=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),vl.copy(t.boundingBox).applyMatrix4(qi),this.boundingBox.union(vl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qi),Ss.copy(t.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),_l.multiplyMatrices(n,qi),Ms.matrixWorld=_l,Ms.raycast(t,xr);for(let o=0,a=xr.length;o<a;o++){let c=xr[o];c.instanceId=r,c.object=this,e.push(c)}xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Xn=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yl=new ye,xo=new Ls,_r=new ci,vr=new H,hi=class extends Ye{constructor(t=new Pe,e=new Xn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;yl.copy(s).invert(),xo.copy(t.ray).applyMatrix4(yl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=d,v=m;x<v;x++){let p=l.getX(x);vr.fromBufferAttribute(f,p),bl(vr,p,c,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,v=m;x<v;x++)vr.fromBufferAttribute(f,x),bl(vr,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bl(i,t,e,n,s,r,o){let a=xo.distanceSqToPoint(i);if(a<e){let c=new H;xo.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var ui=class extends mn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],a=new H,c=new ye;for(let m=0;m<=t;m++){let x=m/t;s[m]=this.getTangentAt(x,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(qe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(qe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Os=class extends gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new It,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*f+this.aX,l=d*f+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_o=class extends Os{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vo(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var yr=new H,Ha=new Vo,Ga=new Vo,Wa=new Vo,Fs=class extends gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(yr.subVectors(s[0],s[1]).add(s[0]),l=yr);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),Ha.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,x,v,p),Ga.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,x,v,p),Wa.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,x,v,p)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Ga.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Wa.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Ha.calc(c),Ga.calc(c),Wa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ml(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function K0(i,t){let e=1-i;return e*e*t}function j0(i,t){return 2*(1-i)*i*t}function Q0(i,t){return i*i*t}function As(i,t,e,n){return K0(i,t)+j0(i,e)+Q0(i,n)}function tm(i,t){let e=1-i;return e*e*e*t}function em(i,t){let e=1-i;return 3*e*e*i*t}function nm(i,t){return 3*(1-i)*i*i*t}function im(i,t){return i*i*i*t}function Ts(i,t,e,n,s){return tm(i,t)+em(i,e)+nm(i,n)+im(i,s)}var Gr=class extends gn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,s.x,r.x,o.x,a.x),Ts(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends gn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ts(t,s.x,r.x,o.x,a.x),Ts(t,s.y,r.y,o.y,a.y),Ts(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends gn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends gn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends gn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(As(t,s.x,r.x,o.x),As(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ei=class extends gn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(As(t,s.x,r.x,o.x),As(t,s.y,r.y,o.y),As(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Ml(a,c.x,l.x,h.x,f.x),Ml(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Yr=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:Fs,CubicBezierCurve:Gr,CubicBezierCurve3:vo,EllipseCurve:Os,LineCurve:Wr,LineCurve3:yo,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:Ei,SplineCurve:qr}),bo=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yr[s.type]().fromJSON(s))}return this}},Zr=class extends bo{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xr(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Gr(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Os(t,e,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Jr=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,h=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ln=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],m=[],x=0,v=[],p=n/2,u=0;A(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(m,2));function A(){let w=new H,z=new H,B=0,D=(e-t)/n;for(let tt=0;tt<=r;tt++){let S=[],P=tt/r,q=P*(e-t)+t;for(let lt=0;lt<=s;lt++){let St=lt/s,V=St*c+a,Q=Math.sin(V),ht=Math.cos(V);z.x=q*Q,z.y=-P*n+p,z.z=q*ht,f.push(z.x,z.y,z.z),w.set(Q,D,ht).normalize(),d.push(w.x,w.y,w.z),m.push(St,1-P),S.push(x++)}v.push(S)}for(let tt=0;tt<s;tt++)for(let S=0;S<r;S++){let P=v[S][tt],q=v[S+1][tt],lt=v[S+1][tt+1],St=v[S][tt+1];h.push(P,q,St),h.push(q,lt,St),B+=6}l.addGroup(u,B,0),u+=B}function _(w){let z=x,B=new It,D=new H,tt=0,S=w===!0?t:e,P=w===!0?1:-1;for(let lt=1;lt<=s;lt++)f.push(0,p*P,0),d.push(0,P,0),m.push(.5,.5),x++;let q=x;for(let lt=0;lt<=s;lt++){let V=lt/s*c+a,Q=Math.cos(V),ht=Math.sin(V);D.x=S*ht,D.y=p*P,D.z=S*Q,f.push(D.x,D.y,D.z),d.push(0,P,0),B.x=Q*.5+.5,B.y=ht*.5*P+.5,m.push(B.x,B.y),x++}for(let lt=0;lt<s;lt++){let St=z+lt,V=q+lt;w===!0?h.push(V,V+1,St):h.push(V+1,V,St),tt+=3}l.addGroup(u,tt,w===!0?1:2),u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ze=class i extends ln{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$r=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let _=new H,w=new H,z=new H;for(let B=0;B<e.length;B+=3)m(e[B+0],_),m(e[B+1],w),m(e[B+2],z),c(_,w,z,A)}function c(A,_,w,z){let B=z+1,D=[];for(let tt=0;tt<=B;tt++){D[tt]=[];let S=A.clone().lerp(w,tt/B),P=_.clone().lerp(w,tt/B),q=B-tt;for(let lt=0;lt<=q;lt++)lt===0&&tt===B?D[tt][lt]=S:D[tt][lt]=S.clone().lerp(P,lt/q)}for(let tt=0;tt<B;tt++)for(let S=0;S<2*(B-tt)-1;S++){let P=Math.floor(S/2);S%2===0?(d(D[tt][P+1]),d(D[tt+1][P]),d(D[tt][P])):(d(D[tt][P+1]),d(D[tt+1][P+1]),d(D[tt+1][P]))}}function l(A){let _=new H;for(let w=0;w<r.length;w+=3)_.x=r[w+0],_.y=r[w+1],_.z=r[w+2],_.normalize().multiplyScalar(A),r[w+0]=_.x,r[w+1]=_.y,r[w+2]=_.z}function h(){let A=new H;for(let _=0;_<r.length;_+=3){A.x=r[_+0],A.y=r[_+1],A.z=r[_+2];let w=p(A)/2/Math.PI+.5,z=u(A)/Math.PI+.5;o.push(w,1-z)}x(),f()}function f(){for(let A=0;A<o.length;A+=6){let _=o[A+0],w=o[A+2],z=o[A+4],B=Math.max(_,w,z),D=Math.min(_,w,z);B>.9&&D<.1&&(_<.2&&(o[A+0]+=1),w<.2&&(o[A+2]+=1),z<.2&&(o[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function m(A,_){let w=A*3;_.x=t[w+0],_.y=t[w+1],_.z=t[w+2]}function x(){let A=new H,_=new H,w=new H,z=new H,B=new It,D=new It,tt=new It;for(let S=0,P=0;S<r.length;S+=9,P+=6){A.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),w.set(r[S+6],r[S+7],r[S+8]),B.set(o[P+0],o[P+1]),D.set(o[P+2],o[P+3]),tt.set(o[P+4],o[P+5]),z.copy(A).add(_).add(w).divideScalar(3);let q=p(z);v(B,P+0,A,q),v(D,P+2,_,q),v(tt,P+4,w,q)}}function v(A,_,w,z){z<0&&A.x===1&&(o[_]=A.x-1),w.x===0&&w.z===0&&(o[_]=z/2/Math.PI+.5)}function p(A){return Math.atan2(A.z,-A.x)}function u(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Bs=class extends Zr{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zr().fromJSON(s))}return this}},sm={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Jl(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,m;if(n&&(r=lm(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let x=e;x<s;x+=e)f=i[x],d=i[x+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);m=Math.max(l-a,h-c),m=m!==0?32767/m:0}return zs(r,o,e,a,c,m,0),o}};function Jl(i,t,e,n,s){let r,o;if(s===ym(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Sl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Sl(r,i[r],i[r+1],o);return o&&oa(o,o.next)&&(Vs(o),o=o.next),o}function Ai(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(oa(e,e.next)||Re(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function zs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&pm(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?am(i,n,s,r):rm(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Vs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=om(Ai(i),t,e),zs(i,t,e,n,s,r,2)):o===2&&cm(i,t,e,n,s,r):zs(Ai(i),t,e,n,s,r,1);break}}}function rm(i){let t=i.prev,e=i,n=i.next;if(Re(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,m=a>c?a>l?a:l:c>l?c:l,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=f&&x.y<=m&&$i(s,a,r,c,o,l,x.x,x.y)&&Re(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function am(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Re(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,m=a<c?a<l?a:l:c<l?c:l,x=h<f?h<d?h:d:f<d?f:d,v=a>c?a>l?a:l:c>l?c:l,p=h>f?h>d?h:d:f>d?f:d,u=Mo(m,x,t,e,n),A=Mo(v,p,t,e,n),_=i.prevZ,w=i.nextZ;for(;_&&_.z>=u&&w&&w.z<=A;){if(_.x>=m&&_.x<=v&&_.y>=x&&_.y<=p&&_!==s&&_!==o&&$i(a,h,c,f,l,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0||(_=_.prevZ,w.x>=m&&w.x<=v&&w.y>=x&&w.y<=p&&w!==s&&w!==o&&$i(a,h,c,f,l,d,w.x,w.y)&&Re(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;_&&_.z>=u;){if(_.x>=m&&_.x<=v&&_.y>=x&&_.y<=p&&_!==s&&_!==o&&$i(a,h,c,f,l,d,_.x,_.y)&&Re(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;w&&w.z<=A;){if(w.x>=m&&w.x<=v&&w.y>=x&&w.y<=p&&w!==s&&w!==o&&$i(a,h,c,f,l,d,w.x,w.y)&&Re(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function om(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!oa(s,r)&&$l(s,n,n.next,r)&&ks(s,r)&&ks(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Vs(n),Vs(n.next),n=i=r),n=n.next}while(n!==i);return Ai(n)}function cm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xm(o,a)){let c=Kl(o,a);o=Ai(o,o.next),c=Ai(c,c.next),zs(o,t,e,n,s,r,0),zs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function lm(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Jl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(gm(l));for(s.sort(hm),r=0;r<s.length;r++)e=um(s[r],e);return e}function hm(i,t){return i.x-t.x}function um(i,t){let e=fm(i,t);if(!e)return t;let n=Kl(e,i);return Ai(n,n.next),Ai(e,e.next)}function fm(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&$i(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),ks(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&dm(s,e)))&&(s=e,h=f)),e=e.next;while(e!==a);return s}function dm(i,t){return Re(i.prev,i,t.prev)<0&&Re(t.next,i,i.next)<0}function pm(i,t,e,n){let s=i;do s.z===0&&(s.z=Mo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mm(s)}function mm(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Mo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function gm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function $i(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function xm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!_m(i,t)&&(ks(i,t)&&ks(t,i)&&vm(i,t)&&(Re(i.prev,i,t.prev)||Re(i,t.prev,t))||oa(i,t)&&Re(i.prev,i,i.next)>0&&Re(t.prev,t,t.next)>0)}function Re(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function oa(i,t){return i.x===t.x&&i.y===t.y}function $l(i,t,e,n){let s=Mr(Re(i,t,e)),r=Mr(Re(i,t,n)),o=Mr(Re(e,n,i)),a=Mr(Re(e,n,t));return!!(s!==r&&o!==a||s===0&&br(i,e,t)||r===0&&br(i,n,t)||o===0&&br(e,i,n)||a===0&&br(e,t,n))}function br(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mr(i){return i>0?1:i<0?-1:0}function _m(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$l(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ks(i,t){return Re(i.prev,i,i.next)<0?Re(i,t,i.next)>=0&&Re(i,i.prev,t)>=0:Re(i,t,i.prev)<0||Re(i,i.next,t)<0}function vm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kl(i,t){let e=new So(i.i,i.x,i.y),n=new So(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Sl(i,t,e,n){let s=new So(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Vs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function So(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ym(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wl(t),El(n,t);let o=t.length;e.forEach(wl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,El(n,e[c]);let a=sm.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function wl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function El(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kr=class i extends Pe{constructor(t=new Bs([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,u=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:bm,_,w=!1,z,B,D,tt;u&&(_=u.getSpacedPoints(h),w=!0,d=!1,z=u.computeFrenetFrames(h,!1),B=new H,D=new H,tt=new H),d||(p=0,m=0,x=0,v=0);let S=a.extractPoints(l),P=S.shape,q=S.holes;if(!Cs.isClockWise(P)){P=P.reverse();for(let L=0,ft=q.length;L<ft;L++){let $=q[L];Cs.isClockWise($)&&(q[L]=$.reverse())}}let St=Cs.triangulateShape(P,q),V=P;for(let L=0,ft=q.length;L<ft;L++){let $=q[L];P=P.concat($)}function Q(L,ft,$){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(ft,$)}let ht=P.length,xt=St.length;function pt(L,ft,$){let vt,et,Pt,Rt=L.x-ft.x,E=L.y-ft.y,b=$.x-L.x,X=$.y-L.y,it=Rt*Rt+E*E,k=Rt*X-E*b;if(Math.abs(k)>Number.EPSILON){let mt=Math.sqrt(it),at=Math.sqrt(b*b+X*X),At=ft.x-E/mt,Nt=ft.y+Rt/mt,Vt=$.x-X/at,Zt=$.y+b/at,bt=((Vt-At)*X-(Zt-Nt)*b)/(Rt*X-E*b);vt=At+Rt*bt-L.x,et=Nt+E*bt-L.y;let ie=vt*vt+et*et;if(ie<=2)return new It(vt,et);Pt=Math.sqrt(ie/2)}else{let mt=!1;Rt>Number.EPSILON?b>Number.EPSILON&&(mt=!0):Rt<-Number.EPSILON?b<-Number.EPSILON&&(mt=!0):Math.sign(E)===Math.sign(X)&&(mt=!0),mt?(vt=-E,et=Rt,Pt=Math.sqrt(it)):(vt=Rt,et=E,Pt=Math.sqrt(it/2))}return new It(vt/Pt,et/Pt)}let nt=[];for(let L=0,ft=V.length,$=ft-1,vt=L+1;L<ft;L++,$++,vt++)$===ft&&($=0),vt===ft&&(vt=0),nt[L]=pt(V[L],V[$],V[vt]);let yt=[],_t,Lt=nt.concat();for(let L=0,ft=q.length;L<ft;L++){let $=q[L];_t=[];for(let vt=0,et=$.length,Pt=et-1,Rt=vt+1;vt<et;vt++,Pt++,Rt++)Pt===et&&(Pt=0),Rt===et&&(Rt=0),_t[vt]=pt($[vt],$[Pt],$[Rt]);yt.push(_t),Lt=Lt.concat(_t)}for(let L=0;L<p;L++){let ft=L/p,$=m*Math.cos(ft*Math.PI/2),vt=x*Math.sin(ft*Math.PI/2)+v;for(let et=0,Pt=V.length;et<Pt;et++){let Rt=Q(V[et],nt[et],vt);O(Rt.x,Rt.y,-$)}for(let et=0,Pt=q.length;et<Pt;et++){let Rt=q[et];_t=yt[et];for(let E=0,b=Rt.length;E<b;E++){let X=Q(Rt[E],_t[E],vt);O(X.x,X.y,-$)}}}let ct=x+v;for(let L=0;L<ht;L++){let ft=d?Q(P[L],Lt[L],ct):P[L];w?(D.copy(z.normals[0]).multiplyScalar(ft.x),B.copy(z.binormals[0]).multiplyScalar(ft.y),tt.copy(_[0]).add(D).add(B),O(tt.x,tt.y,tt.z)):O(ft.x,ft.y,0)}for(let L=1;L<=h;L++)for(let ft=0;ft<ht;ft++){let $=d?Q(P[ft],Lt[ft],ct):P[ft];w?(D.copy(z.normals[L]).multiplyScalar($.x),B.copy(z.binormals[L]).multiplyScalar($.y),tt.copy(_[L]).add(D).add(B),O(tt.x,tt.y,tt.z)):O($.x,$.y,f/h*L)}for(let L=p-1;L>=0;L--){let ft=L/p,$=m*Math.cos(ft*Math.PI/2),vt=x*Math.sin(ft*Math.PI/2)+v;for(let et=0,Pt=V.length;et<Pt;et++){let Rt=Q(V[et],nt[et],vt);O(Rt.x,Rt.y,f+$)}for(let et=0,Pt=q.length;et<Pt;et++){let Rt=q[et];_t=yt[et];for(let E=0,b=Rt.length;E<b;E++){let X=Q(Rt[E],_t[E],vt);w?O(X.x,X.y+_[h-1].y,_[h-1].x+$):O(X.x,X.y,f+$)}}}M(),I();function M(){let L=s.length/3;if(d){let ft=0,$=ht*ft;for(let vt=0;vt<xt;vt++){let et=St[vt];W(et[2]+$,et[1]+$,et[0]+$)}ft=h+p*2,$=ht*ft;for(let vt=0;vt<xt;vt++){let et=St[vt];W(et[0]+$,et[1]+$,et[2]+$)}}else{for(let ft=0;ft<xt;ft++){let $=St[ft];W($[2],$[1],$[0])}for(let ft=0;ft<xt;ft++){let $=St[ft];W($[0]+ht*h,$[1]+ht*h,$[2]+ht*h)}}n.addGroup(L,s.length/3-L,0)}function I(){let L=s.length/3,ft=0;T(V,ft),ft+=V.length;for(let $=0,vt=q.length;$<vt;$++){let et=q[$];T(et,ft),ft+=et.length}n.addGroup(L,s.length/3-L,1)}function T(L,ft){let $=L.length;for(;--$>=0;){let vt=$,et=$-1;et<0&&(et=L.length-1);for(let Pt=0,Rt=h+p*2;Pt<Rt;Pt++){let E=ht*Pt,b=ht*(Pt+1),X=ft+vt+E,it=ft+et+E,k=ft+et+b,mt=ft+vt+b;j(X,it,k,mt)}}}function O(L,ft,$){c.push(L),c.push(ft),c.push($)}function W(L,ft,$){J(L),J(ft),J($);let vt=s.length/3,et=A.generateTopUV(n,s,vt-3,vt-2,vt-1);wt(et[0]),wt(et[1]),wt(et[2])}function j(L,ft,$,vt){J(L),J(ft),J(vt),J(ft),J($),J(vt);let et=s.length/3,Pt=A.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);wt(Pt[0]),wt(Pt[1]),wt(Pt[3]),wt(Pt[1]),wt(Pt[2]),wt(Pt[3])}function J(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function wt(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yr[s.type]().fromJSON(s)),new i(n,t.options)}},bm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new It(r,o),new It(a,c),new It(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],m=t[s*3+1],x=t[s*3+2],v=t[r*3],p=t[r*3+1],u=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new It(o,1-c),new It(l,1-f),new It(d,1-x),new It(v,1-u)]:[new It(a,1-c),new It(h,1-f),new It(m,1-x),new It(p,1-u)]}};function Mm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jr=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hs=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],f=t,d=(e-t)/s,m=new H,x=new It;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let u=r+p/n*o;m.x=f*Math.cos(u),m.y=f*Math.sin(u),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,h.push(x.x,x.y)}f+=d}for(let v=0;v<s;v++){let p=v*(n+1);for(let u=0;u<n;u++){let A=u+p,_=A,w=A+n+1,z=A+n+2,B=A+1;a.push(_,w,B),a.push(w,z,B)}}this.setIndex(a),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var fi=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new H,d=new H,m=[],x=[],v=[],p=[];for(let u=0;u<=n;u++){let A=[],_=u/n,w=0;u===0&&o===0?w=.5/e:u===n&&c===Math.PI&&(w=-.5/e);for(let z=0;z<=e;z++){let B=z/e;f.x=-t*Math.cos(s+B*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+B*r)*Math.sin(o+_*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(B+w,1-_),A.push(l++)}h.push(A)}for(let u=0;u<n;u++)for(let A=0;A<e;A++){let _=h[u][A+1],w=h[u][A],z=h[u+1][A],B=h[u+1][A+1];(u!==0||o>0)&&m.push(_,w,B),(u!==n-1||c<Math.PI)&&m.push(w,z,B)}this.setIndex(m),this.setAttribute("position",new oe(x,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Gs=class i extends $r{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Cn=class i extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,f=new H,d=new H;for(let m=0;m<=n;m++)for(let x=0;x<=s;x++){let v=x/s*r,p=m/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=s;x++){let v=(s+1)*m+x-1,p=(s+1)*(m-1)+x-1,u=(s+1)*(m-1)+x,A=(s+1)*m+x;o.push(v,p,A),o.push(p,u,A)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var as=class i extends Pe{constructor(t=new Ei(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new It,h=new H,f=[],d=[],m=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(m,2));function v(){for(let _=0;_<e;_++)p(_);p(r===!1?e:0),A(),u()}function p(_){h=t.getPointAt(_/e,h);let w=o.normals[_],z=o.binormals[_];for(let B=0;B<=s;B++){let D=B/s*Math.PI*2,tt=Math.sin(D),S=-Math.cos(D);c.x=S*w.x+tt*z.x,c.y=S*w.y+tt*z.y,c.z=S*w.z+tt*z.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let _=1;_<=e;_++)for(let w=1;w<=s;w++){let z=(s+1)*(_-1)+(w-1),B=(s+1)*_+(w-1),D=(s+1)*_+w,tt=(s+1)*(_-1)+w;x.push(z,B,tt),x.push(B,D,tt)}}function A(){for(let _=0;_<=e;_++)for(let w=0;w<=s;w++)l.x=_/e,l.y=w/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var os=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Sr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends cs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,a=2*e-n;break;case Pc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rc:o=t,c=2*n-e;break;case Pc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),v=x*x,p=v*x,u=-d*p+2*d*v-d*x,A=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*x+1,_=(-1-m)*p+(1.5+m)*v+.5*x,w=m*p-m*v;for(let z=0;z!==a;++z)r[z]=u*o[h+z]+A*o[l+z]+_*o[c+z]+w*o[f+z];return r}},Eo=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Ao=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case Ar:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Sm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,m=f+n;for(let x=0;x!==n;++x){let v=e[f+x];if(v!==e[d+x]||v!==e[m+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Ar;var Ti=class extends Rn{};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Er;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Rn{};To.prototype.ValueTypeName="color";var Co=class extends Rn{};Co.prototype.ValueTypeName="number";var Ro=class extends cs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)In.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ws=class extends Rn{InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.DefaultInterpolation=Ar;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends Rn{};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Er;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Rn{};Po.prototype.ValueTypeName="vector";var Lo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},wm=new Lo,Io=class{constructor(t){this.manager=t!==void 0?t:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ta=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xa=new ye,Al=new H,Tl=new H,Do=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Al.setFromMatrixPosition(t.matrixWorld),e.position.copy(Al),Tl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tl),e.updateMatrixWorld(),Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Uo=class extends Do{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Uo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ho="\\[\\]\\.:\\/",Em=new RegExp("["+Ho+"]","g"),Go="[^"+Ho+"]",Am="[^"+Ho.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",Go),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Go),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Go),Lm=new RegExp("^"+Tm+Cm+Rm+Pm+"$"),Im=["material","materials","bones","map"],No=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(t){let e=Lm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=No;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dm=new Float32Array(1);var na=class{constructor(t,e,n=0,s=1/0){this.ray=new Ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Oo(t,this,n,e),n.sort(Cl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Oo(t[s],this,n,e);return n.sort(Cl),n}};function Cl(i,t){return i.distance-t.distance}function Oo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Oo(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var pe=Math.PI,_e="#f7fbff",Pn="#6b3a28",Wo=["#ffcf5a","#ff5a4d","#5fd38a","#5aa9ff"];function jl(i){let{S:t,ft:e,U:n,N:s,H:r,m:o,f:a,calme:c,nuit:l,b:h,X:f}=i,d=(M,I,T,O,W,j,J,wt,L=0,ft,$=Pn)=>{M.roof(I,T,O,W,j,J,wt),M.roof(I*.94,T*.94,O+.1,_e,j,J+T*.14,wt).box(I*.98,.1,O+.16,_e,j,J-.03,wt);for(let vt=0;vt<L;vt++){let et=j+(vt-(L-1)/2)*1.15,Pt=J+T*.24;M.box(.5,.55,.7,"#fff3dc",et,Pt,wt+O/2-.12).roof(.72,.36,.9,_e,et,Pt+.55,wt+O/2-.1),ft.box(.28,.32,.06,"#fff",et,Pt+.12,wt+O/2+.24),M.box(.04,.34,.08,$,et,Pt+.11,wt+O/2+.25)}},m=(M,I,{x:T=0,y:O=.1,z:W=0,w:j=3.6,h:J=1.1,n:wt=3,d:L=2.8,mur:ft="#fff3dc",bois:$=Pn,volet:vt="#2f8f6a",sous:et=.22})=>{let Pt=W+L/2;M.box(j,J*wt,L,ft,T,O,W);for(let b=0;b<=wt;b++)M.box(j+.08,.13,.1,$,T,O+b*J-.06,Pt+.02);for(let b of[-1,1])M.box(.14,J*wt,.12,$,T+b*(j-.1)/2,O,Pt+.02);let Rt=Math.max(2,Math.round(j/1.15)),E=(j-.2)/Rt;for(let b=0;b<wt;b++){let X=O+b*J;for(let it=1;it<Rt;it++)M.box(.1,J,.09,$,T-j/2+.1+it*E,X,Pt+.02);for(let it=0;it<Rt;it++){let k=T-j/2+.1+(it+.5)*E;if((it===0||it===Rt-1)&&Rt>2)for(let at of[-1,1])M.box(.07,Math.hypot(E*.8,J*.86),.06,$,k,X+.02,Pt+.02,0,0,at*Math.atan2(E*.8,J*.86));else{let at=Math.min(.46,E*.5);I.box(at,J*.5,.06,"#fff",k,X+J*.3,Pt+.03),M.box(.04,J*.5,.08,$,k,X+J*.3,Pt+.04).box(at+.06,.04,.08,$,k,X+J*.55,Pt+.04);for(let At of[-1,1])M.box(.13,J*.54,.05,vt,k+At*(at/2+.1),X+J*.28,Pt+.07);M.box(at+.2,.1,.16,"#c0392f",k,X+J*.18,Pt+.1).box(at+.22,.05,.18,_e,k,X+J*.27,Pt+.1)}}}et&&M.box(j+.12,.1,.1,$,T,O,Pt+.06)},x=(M,I,T,O,W,j,J,wt=9,L=.35)=>{for(let ft=0;ft<=wt;ft++){let $=ft/wt;M.sph(.07,Wo[ft%4],I+(W-I)*$,T+(j-T)*$-Math.sin($*pe)*L,O+(J-O)*$)}},v=(M,I,T,O,W,j=1,J=4,wt=1)=>{M.cyl(.16*j,.2*j,.6*j,"#5d3826",T,O,W,8);for(let L=0;L<J;L++){let ft=(1.35-L*(1/J))*j*(1-L*.04),$=1.15*j,vt=O+(.5+L*.72)*j;if(M.add(new Ze(ft,$,12),L%2?"#23734f":"#1e6646",T,vt+$/2,W),M.add(new Ze(ft*.62,$*.5,12),_e,T,vt+$*.79,W),wt)for(let et=0;et<7;et++){let Pt=et/7*pe*2+L*.5;I.sph(.085*j,Wo[(et+L)%4],T+Math.cos(Pt)*ft*.86,vt+$*.13,W+Math.sin(Pt)*ft*.86)}}if(wt){let L=O+(.5+J*.72+.55)*j;for(let ft=0;ft<5;ft++)I.box(.09*j,.62*j,.07*j,"#ffd75e",T,L-.31*j,W,0,0,ft*pe/5)}},p=(M,I,T,O,W,j="#d6383f",J=1,wt=0)=>{M.box(1.7*J,.75*J,1.1*J,"#9a5f38",O,wt,W).box(1.78*J,.09*J,1.35*J,"#c98d58",O,wt+.75*J,W+.06*J);for(let L of[-.8,.8])M.box(.1*J,.75*J,1*J,"#7d4a2b",O+L*J,wt+.8*J,W);I.box(1.5*J,.66*J,.08*J,"#fff",O,wt+.84*J,W-.4*J),M.roof(2.15*J,.75*J,1.6*J,"#8a4b2c",O,wt+1.52*J,W).roof(2.05*J,.72*J,1.68*J,_e,O,wt+1.62*J,W);for(let L=0;L<5;L++)M.box(.36*J,.2*J,.06*J,L%2?"#fff":j,O+(L-2)*.36*J,wt+1.38*J,W+.78*J);x(T,O-1*J,wt+1.56*J,W+.86*J,O+1*J,wt+1.56*J,W+.86*J,7,.12);for(let L=0;L<4;L++)M.sph(.1*J,["#e0a04a","#c0392f","#e8c27a","#7a3b1e"][L],O-.55*J+L*.36*J,wt+.92*J,W+.4*J)},u=(M,I,T,O,W=1,j=1)=>{M.cyl(.03*W,.03*W,.5*W,"#e0582f",I,T,O,6).sph(.24*W,"#fff",I,T+.65*W,O,1.35,.85,.8).sph(.17*W,"#26365e",I-.22*W*j,T+.6*W,O,1.2,.6,.8),M.cyl(.05*W,.07*W,.4*W,"#fff",I+.24*W*j,T+.72*W,O,8,0,-.35*j).sph(.12*W,"#fff",I+.33*W*j,T+1.14*W,O).add(new Ze(.045*W,.42*W,8),"#e0582f",I+.6*W*j,T+1.1*W,O,0,0,-1.7*j)},A=(M,I,T,O,W=1,j="#c98232")=>{s(M,.36*W,.1*W,j,I-.33*W,T+.12*W,O,0),s(M,.36*W,.1*W,j,I+.33*W,T+.12*W,O,0),M.box(.16*W,.85*W,.16*W,j,I,T-.72*W,O,0,0,.75).box(.16*W,.85*W,.16*W,j,I,T-.72*W,O+.03*W,0,0,-.75);for(let J=0;J<6;J++)M.box(.07*W,.07*W,.07*W,"#fff",I+[-.6,-.35,-.1,.15,.42,.62][J]*W,T+[.3,.45,.2,.4,.42,.15][J]*W,O+.1*W)},_=(M,I,T,O,W,j,J)=>{let wt=(L,ft,$,vt)=>M.add(new ln(L,L,ft,40),$,T,O,W+vt,pe/2);wt(j*1.14,.16,"#c9974a",0),wt(j,.2,"#1c2f66",.02),wt(j*.6,.22,"#26418a",.03),wt(j*.2,.28,"#e7b85a",.04),I.box(.08*j,.78*j,.05,"#fff6dc",T,O,W+.2,0,0,0).box(.1*j,.5*j,.05,"#fff6dc",T-(J?0:.13*j),O-(J?0:.06*j),W+.22,0,0,J?0:.5);for(let L=0;L<12;L++){let ft=L*pe/6;I.box(L%3?.05*j:.09*j,.2*j,.06,"#ffe08a",T+Math.sin(ft)*j*.82,O+Math.cos(ft)*j*.82-.1*j,W+.14,0,0,-ft)}},w=(M,I,T,O=1.7,W=1,j="#26365e",J=1.42)=>{M.box(O+.14,W+.14,.08,j,T,.18,J),I.box(O,W,.1,"#fff",T,.25,J+.01)},z=(M,I,T,O,W)=>{M.box(O,.1,.5,"#8a5a3c",I,T,W);for(let j=0;j<=8;j++)M.box(.07,.5,.07,"#8a5a3c",I-O/2+j*O/8,T,W+.22);M.box(O,.08,.1,"#8a5a3c",I,T+.48,W+.22).box(O,.06,.14,_e,I,T+.56,W+.22)},B={c:"#a8443a"},D=[(M,I,T)=>{M.box(3.6,1.1,2.8,"#d9cbb8",0,.1),m(M,I,{y:1.2,n:1,h:1.15,mur:"#f3e2c2",volet:"#7d5a43"}),z(M,0,2.5,3.6,1.35),M.box(3.5,.6,2.5,"#8f6a4c",0,2.35),d(M,4.2,1.5,3.3,"#8a5242",0,3,0,0,I),M.box(1.2,.95,.1,"#5d3826",-.7,.1,1.42),I.box(.5,.42,.08,"#fff",.9,.5,1.42),M.box(.7,.55,.6,"#a86f45",2.3,0,1.4,.3).box(.72,.08,.62,_e,2.3,.55,1.4,.3)},(M,I,T)=>{M.box(3.8,1.2,2.8,"#e9dcc8",0,.1),w(M,I,-.6,1.9,.95,"#ff6a2b"),M.box(.7,1.05,.1,"#ff6a2b",1.25,.1,1.42),m(M,I,{w:3.8,y:1.3,n:2,h:1.05,mur:"#fff0d2",volet:"#ff6a2b"}),d(M,4.4,1.7,3.3,B.c,0,3.4,0,2,I),x(T,-1.9,1.4,1.62,1.9,1.4,1.62,11,.16)},(M,I,T)=>{M.box(2.6,1.2,2.8,"#e9dcc8",-.75,.1),w(M,I,-1,1.2,.95,"#ff6a2b"),m(M,I,{x:-.75,w:2.6,y:1.3,n:2,h:1.1,mur:"#fff0d2",volet:"#ff6a2b"}),d(M,3.1,1.7,3.3,B.c,-.75,3.5,0,1,I),M.box(1.7,3,2.5,"#26365e",1.35,.1,-.1);for(let O=0;O<3;O++)for(let W=0;W<2;W++)I.box(.7,.8,.08,"#fff",.98+W*.76,.3+O*.95,1.17);M.box(1.85,.14,2.7,_e,1.35,3.1,-.1).box(.9,.45,.7,"#9fb0cc",1.35,3.22,-.3);for(let O=0;O<8;O++)T.box(.08,.05,.05,O%3?"#7dffc4":"#5aa9ff",.75+O%4*.4,.42+(O>>2)*.95,1.24);x(T,-2,1.4,1.62,.5,1.4,1.62,8,.14)},(M,I,T)=>{M.box(3.2,6.6,1.9,"#1d3a6e",.35,.1,-.9);for(let O=0;O<6;O++)for(let W=0;W<4;W++)I.box(.56,.7,.08,"#fff",-.8+W*.76,.6+O*.98,.07);for(let O=0;O<14;O++)T.box(.09,.05,.05,O%3?"#7dffc4":"#5aa9ff",-.95+O%4*.76,3.55+(O>>2)*.98-(O>11?.98:0),.14);M.box(3.4,.18,2.1,_e,.35,6.7,-.9).box(1,.55,.8,"#9fb0cc",-.3,6.88,-.9).box(1,.55,.8,"#9fb0cc",1,6.88,-.9).cyl(.03,.05,1.5,"#26365e",1.75,6.88,-.6,6),T.sph(.1,"#ff5a4d",1.75,8.45,-.6),M.box(3.2,1.15,2,"#e9dcc8",-.5,.1,.5),w(M,I,-.8,1.5,.9,"#ff6a2b",1.52),m(M,I,{x:-.5,z:.5,d:2,w:3.2,y:1.25,n:1,h:1.15,mur:"#fff0d2",volet:"#ff6a2b"}),d(M,3.8,1.5,2.5,B.c,-.5,2.4,.5,2,I),x(T,-2.1,1.35,1.72,1.1,1.35,1.72,10,.16)}],tt=[(M,I,T)=>{M.box(4.2,2.1,2.9,"#c96f52",0,.1);for(let O=0;O<14;O++)M.box(.5,.05,.04,"#b05a40",-1.8+O%7*.6,.4+(O>6?1.45:0)+O%2*.14,1.46);for(let O of[-1.4,0,1.4])M.roof(1.4,.95,2.9,"#7f8aa3",O,2.2,0).roof(1.3,.9,2.98,_e,O,2.31,0),I.box(.75,.75,.1,"#fff",O,.95,1.43),M.box(.05,.78,.12,"#4d3226",O,.94,1.44).box(.8,.05,.12,"#4d3226",O,1.3,1.44);M.cyl(.28,.36,3.6,"#b05a40",1.75,1.6,-.9,12).cyl(.33,.33,.16,_e,1.75,5.2,-.9,12),M.box(1.2,.8,.12,"#4d3226",-.02,.1,1.47),M.cyl(.05,.05,1.2,"#4d3226",0,2.9,.6,6),A(M,0,4.4,.7,1.15,"#e0a03c")},(M,I,T)=>{v(M,T,.1,0,-.5,1.25,4),p(M,I,T,-1.45,1,"#d6383f",.95),p(M,I,T,1.55,1,"#2f8f6a",.95);for(let O of[-2.45,2.55])M.cyl(.05,.06,3,"#26365e",O,0,1.9,7),T.sph(.15,"#ffe2a0",O,3.1,1.9);x(T,-2.45,3,1.9,2.55,3,1.9,15,.8)},(M,I,T)=>{M.box(4.2,1.2,2.9,"#eaf3f4",0,.1),w(M,I,.9,1.6,.9,"#3f86c9",1.47),M.box(.95,1.1,.1,"#3f86c9",-.9,.1,1.48).box(1.5,.12,.8,"#3f86c9",-.9,1.25,1.8).box(1.55,.07,.85,_e,-.9,1.37,1.8),m(M,I,{w:4.2,d:2.9,y:1.3,n:2,h:1.1,mur:"#f7fbfb",bois:"#4a7ba8",volet:"#8fc4e0"}),d(M,4.8,1.9,3.4,"#5c7396",0,3.5,0,2,I,"#4a7ba8"),M.cyl(.62,.4,.3,"#8a6a4a",1.5,4.9,-.2,12).box(.7,.9,.7,"#c9b8a8",1.5,4.1,-.2),u(M,1.35,5.1,-.2,1.1,-1),u(M,1.75,5.05,-.1,.75,1)},(M,I,T)=>{let O="#d99a86",W="#c98672",j="#efc0ae";M.box(4.6,.3,3.6,W,0,0,.1).box(4.4,2.5,2.8,O,0,.3);for(let J of[-1.6,1.6])M.box(.5,3.2,.5,W,J,.3,1.5).add(new Ze(.4,1.1,4),j,J,4,1.5,0,pe/4).add(new Ze(.22,.4,4),_e,J,4.45,1.5,0,pe/4),I.box(.5,1.1,.08,"#fff",J*.6,.9,1.41),M.roof(.7,.5,.12,j,J*.6,2,1.45);M.box(.95,1.4,.1,"#5b2f2a",0,.3,1.42).roof(1.3,.8,.14,j,0,1.7,1.46),M.box(4.6,.16,3,_e,0,2.8,0),M.box(2.9,3.2,2.5,O,0,2.9,0);for(let J of[-1.4,1.4])for(let wt of[-1.15,1.2])M.box(.34,3.5,.34,W,J,2.9,wt).add(new Ze(.26,.9,4),j,J,6.85,wt,0,pe/4);_(M,T,0,4.55,1.3,1.08,i.minuit()),M.box(3.1,.16,2.7,_e,0,6.1,0),M.add(new Ze(1.55,2.6,4),"#6f8f86",0,7.5,0,0,pe/4).add(new Ze(.75,1.2,4),_e,0,8.3,0,0,pe/4),T.sph(.14,"#ffd75e",0,8.95,0)}],S=[4.6,5.4,5.2,6.2,8.6],P=[0,6.6,12.6,18.8,26];function q(M){let I=l(),T=new Dn,O=new Ee;T.add(O);let W=document.createElement("canvas");W.width=2,W.height=128;let j=W.getContext("2d"),J=j.createLinearGradient(0,0,0,128);(I?[[0,"#0d1737"],[.6,"#2a3b7d"],[1,"#6a5c9a"]]:[[0,"#5f8fd0"],[.5,"#a9c5ea"],[1,"#ffdcc4"]]).forEach(Mt=>J.addColorStop(...Mt)),j.fillStyle=J,j.fillRect(0,0,2,128);let wt=new ui(W);wt.colorSpace=Ce,T.background=wt,T.fog=new rs(I?"#3d4585":"#d8dcf0",27,60);let L=r(T,{left:-24,right:24,top:16,bottom:-12,near:1,far:60},I);L.position.set(4,17,15),L.target.position.set(13,0,0),L.target.updateMatrixWorld(),I||(L.color.set("#ffe2c8"),L.intensity=2.1);let ft=new t,$=new t,vt=new t;ft.box(90,.4,18,I?"#c3d0f0":"#f2f7fe",13,-.42,-5.4).box(90,.12,.5,_e,13,-.02,3.9).box(90,1,.45,"#b9a797",13,-1.02,4).box(90,.5,.6,"#b9a797",13,-.75,10.4).box(90,.14,8,_e,13,-.26,14.3);for(let Mt=-14;Mt<34;Mt++)ft.box(.05,.02,.5,"#a39182",Mt*1.85,-.5,4.21);let et=new he(new wi(90,7),new ue({color:I?"#25397a":"#6f9fcb"}));et.userData.own=1,et.rotation.x=-pe/2,et.position.set(13,-.62,7.3),O.add(et);for(let Mt=0;Mt<26;Mt++)vt.box(.9+Mt%4*.5,.01,.07,I?"#ffcf7a":"#e6f1fb",-14+Mt*2.1,-.6,4.9+Mt*7%10*.5);for(let[Mt,Et,gt]of[[3.3,-1.1,1],[9.7,-1.2,.8],[15.7,-1.2,1.05],[22.3,-.9,.95],[30,.2,1.2],[-3.9,0,1.1],[33,-1,.9]])v(ft,$,Mt,0,Et,gt*.62,4,0);let Pt=I?["#4b5690","#5a5288","#46608f","#5d5a92"]:["#e8cdbf","#f0dfc2","#cfdcea","#e2d0dd"];for(let Mt=0;Mt<17;Mt++){let Et=2.5+Mt*37%5*.42,gt=-15+Mt*3.3,F=2.7;ft.box(F,Et,2,Pt[Mt%4],gt,0,-9.5);for(let dt of[-1.2,-.4,.4,1.2])ft.box(.07,Et,.06,I?"#2d3768":"#a98876",gt+dt,0,-8.48);for(let dt=1;dt<3;dt++)ft.box(F,.07,.06,I?"#2d3768":"#a98876",gt,dt*Et/3,-8.48);ft.roof(F+.4,2.1,2.3,I?"#7f8cc4":"#eef4fc",gt,Et,-9.5);for(let dt=0;dt<2;dt++)(Mt+dt)%3&&$.box(.3,.42,.06,I?"#ffd27a":"#ffe2a6",gt-.8+dt*1.6,Et*.42,-8.45)}let Rt=I?"#5d5587":"#d9b3ac",E=I?"#524b7c":"#cba39d",b=9.6;ft.box(6,6.2,3,Rt,b,0,-14).box(2.3,4,2.4,Rt,b-1.8,6.2,-14).box(2.5,1.4,2.5,Rt,b+1.8,6.2,-14);for(let Mt of[-2.9,-.6,.6,3])ft.box(.3,8,.3,E,b+Mt,0,-12.4);ft.add(new Cn(.95,.14,8,24),E,b,4.6,-12.45),$.add(new ln(.8,.8,.05,24),I?"#ffcf7a":"#f6ddc8",b,4.6,-12.5,pe/2);for(let Mt=0;Mt<4;Mt++)ft.cyl(.95-Mt*.22,1.1-Mt*.22,1.3,Mt%2?E:Rt,b-1.8,10.2+Mt*1.15,-14,8);ft.cyl(.02,.3,2.2,E,b-1.8,14.7,-14,8);let X=[-2.6,3.4,9.6,15.7,22.3,29.4];for(let Mt of X)ft.cyl(.05,.07,2.5,"#26365e",Mt,0,3.5,7).box(.34,.06,.34,_e,Mt,2.86,3.5),$.sph(.18,"#ffe6ae",Mt,2.65,3.5);for(let Mt=0;Mt+1<X.length;Mt++)x($,X[Mt],2.45,3.5,X[Mt+1],2.45,3.5,13,.75);O.add(ft.mesh());let it=[D[M],...tt].map((Mt,Et)=>{let gt=Et&&M<Et-1,F=new Ee,dt=new t(gt?.55:0),Tt=new t(gt?.4:0),Bt=new t(gt?.6:0);Mt(dt,Tt,Bt);let zt=new ue({vertexColors:!0,color:gt?I?"#56669c":"#c3cfe2":I?"#ffd27a":"#ffe3a8"}),jt=Tt.mesh(zt,0);jt.userData.own=1,F.add(dt.mesh(),jt),Bt.p.length&&F.add(Bt.mesh(a,0));let ne=new he(new cn(4.9,S[Et]+1,5),new ue({visible:!1}));return ne.position.set(0,S[Et]/2,.5),ne.userData.i=Et,F.add(ne),F.position.x=P[Et],F.hit=ne,O.add(F),F});O.add($.mesh(a,0),vt.mesh(a,0));let k=new t,mt=new t;k.box(4.6,.4,1.3,"#8a4b2c",0,0).box(.8,.3,.9,"#8a4b2c",2.6,.1).box(4.7,.08,1.4,"#c98d58",0,.4).box(3,.08,1.2,"#d6383f",-.2,1.45).box(3.05,.07,1.25,_e,-.2,1.53);for(let Mt of[-1.6,1.2])for(let Et of[-.5,.5])k.cyl(.04,.04,1.1,"#5d3826",Mt,.42,Et,6);for(let Mt of[-1.1,-.2,.7])k.cyl(.14,.2,.42,["#2a62c4","#ffcb55","#15936d"][Math.round(Mt+1.1)]||"#ff6a2b",Mt,.5,.15).sph(.15,"#e9b48c",Mt,1.05,.15);x(mt,-1.75,1.45,.66,1.35,1.45,.66,10,.14);let at=new Ee;at.add(k.mesh(o,0),mt.mesh(a,0)),at.position.set(6,-.6,7.2),O.add(at);let At=new Ee;for(let[Mt,Et]of[[0,0],[1.1,.5],[-.9,.7]]){let gt=new t;gt.sph(.26,"#fff",Mt,0,Et,1.5,.8,.9).cyl(.05,.06,.42,"#fff",Mt+.3,.1,Et,7).sph(.09,"#fff",Mt+.34,.55,Et).box(.14,.05,.05,"#ff8a3c",Mt+.45,.52,Et),At.add(gt.mesh(o,0))}At.position.set(17,-.55,8.2),O.add(At);let Nt=[["#d6383f",-2,.45],["#2a62c4",8.6,-.35],["#8a48b8",14,.3],["#15936d",20.4,-.42],["#ffcb55",28,.36]].map(([Mt,Et,gt],F)=>{let dt=e(Mt,["#d6383f","#fff","#2f8f6a","#ffcb55","#2a62c4"][F],["#e9b48c","#8a5a3c","#f3cba5","#b87c55","#e9b48c"][F]),Tt=new t;return Tt.add(new Cn(.17,.07,6,14),["#fff","#ffcb55","#ff6a2b","#fff","#d6383f"][F],0,.76,0,pe/2).sph(.07,"#fff",0,1.24,0),dt.body.add(Tt.mesh(o,0)),dt.position.set(Et,0,3.05-F%2*.35),dt.v=gt,dt.rotation.y=gt>0?1.5:-1.5,O.add(dt),dt}),Vt=[[P[1]+1.75,5.6,-.9],[-.4,4.6,-.6]].flatMap(([Mt,Et,gt])=>[0,1,2].map(F=>{let dt=new he(new fi(.3,8,6),new ue({color:I?"#8790bd":"#ffffff",transparent:!0,opacity:.6}));return dt.userData.own=1,dt.b=[Mt,Et,gt,F/3],dt.position.set(Mt,Et+F*.5,gt),O.add(dt),dt})),Zt=320,bt=new Float32Array(Zt*3);for(let Mt=0;Mt<Zt;Mt++)bt[Mt*3]=Math.random()*46-10,bt[Mt*3+1]=Math.random()*13,bt[Mt*3+2]=Math.random()*14-4;let ie=new Pe;ie.setAttribute("position",new oe(bt,3));let Kt=new hi(ie,new Xn({color:"#ffffff",size:.11,fog:!1}));Kt.userData.own=1,Kt.frustumCulled=!1,O.add(Kt);let qt=new t;qt.sph(.62,"#e0312f",0,.1).cyl(.14,.16,.16,"#ffd75e",0,.66,0,10).cyl(.15,.1,.46,"#fff",0,.02,.5,10).sph(.12,"#fff",0,-.2,.56).add(new Ze(.26,.44,12),"#e0312f",0,-.62,0,pe);let Gt=qt.mesh(a,0);O.add(Gt);let Ft=[];return{s:T,g:O,G:it,mark:Gt,ppl:Nt,anim:(Mt,Et)=>{at.position.x=Mt*1.1%60-18,at.position.y=-.6+Math.sin(Mt*1.6)*.04,at.rotation.z=Math.sin(Mt*1.3)*.015,At.position.x=17+Math.sin(Mt*.12)*6,At.position.y=-.55+Math.sin(Mt*2)*.02,At.rotation.y=Math.cos(Mt*.12)>0?0:pe;let gt=ie.attributes.position.array;for(let F=0;F<Zt;F++)gt[F*3+1]-=Et*(.7+F%5*.16),gt[F*3]+=Math.sin(Mt+F)*Et*.25,gt[F*3+1]<-.4&&(gt[F*3+1]=13);ie.attributes.position.needsUpdate=!0;for(let F of Vt){let dt=(Mt*.22+F.b[3])%1;F.position.set(F.b[0]+dt*.7,F.b[1]+dt*2.1,F.b[2]),F.scale.setScalar(.5+dt*1.3),F.material.opacity=.6*(1-dt)}for(let F=Ft.length-1;F>=0;F--){let dt=Ft[F];dt.l-=Et*.75;let Tt=dt.geometry.attributes.position.array;for(let Bt=0;Bt<dt.v.length;Bt+=3)dt.v[Bt+1]-=Et*1.6,Tt[Bt]+=dt.v[Bt]*Et,Tt[Bt+1]+=dt.v[Bt+1]*Et,Tt[Bt+2]+=dt.v[Bt+2]*Et;dt.geometry.attributes.position.needsUpdate=!0,dt.material.opacity=Math.max(0,dt.l),dt.l<=0&&(O.remove(dt),dt.geometry.dispose(),dt.material.dispose(),Ft.splice(F,1))}},fusee:Mt=>{if(c())return;let Et=90,gt=new Float32Array(Et*3),F=new Float32Array(Et*3),dt=6.5+Math.random()*3,Tt=Mt+(Math.random()-.5)*12;for(let jt=0;jt<Et;jt++){let ne=Math.random()*pe*2,Ae=Math.acos(2*Math.random()-1),Wt=2+Math.random()*1.2;gt[jt*3]=Tt,gt[jt*3+1]=dt,gt[jt*3+2]=-4,F[jt*3]=Math.sin(Ae)*Math.cos(ne)*Wt,F[jt*3+1]=Math.cos(Ae)*Wt,F[jt*3+2]=Math.sin(Ae)*Math.sin(ne)*Wt}let Bt=new Pe;Bt.setAttribute("position",new oe(gt,3));let zt=new hi(Bt,new Xn({color:[...Wo,"#ffffff","#ff8ad0"][Math.random()*6|0],size:.2,transparent:!0,fog:!1}));zt.userData.own=1,zt.frustumCulled=!1,zt.v=F,zt.l=1.15,O.add(zt),Ft.push(zt)},K:S}}let lt=(M,I,T,O,W,j="#26365e")=>{M.cyl(W,W,.08,j,I,T,O,18);for(let J=0;J<5;J++)M.box(W*1.5,.03,W*.26,"#cfd8e8",I,T+.08,O,J*pe/5);M.cyl(W*.24,W*.24,.06,"#ff6a2b",I,T+.08,O,12)},St={robot:(M,I)=>{M.cyl(.5,.58,.28,"#26365e").cyl(.26,.32,.3,"#ff6a2b",0,.28).box(.24,.95,.26,"#ff6a2b",-.12,.55,0,0,0,.35).sph(.2,"#26365e",-.42,1.4).box(.2,.85,.22,"#ff6a2b",-.02,1.2,0,0,0,-1.15).sph(.14,"#26365e",.38,1.6).cyl(.06,.06,.3,"#9fb0cc",.42,1.28).box(.3,.06,.12,"#9fb0cc",.42,1.24),A(M,.42,1.12,.04,.32),I.box(.1,.07,.04,"#7dffc4",.1,.4,.31)},four:(M,I)=>{M.box(1.5,1.35,.95,"#b9553d").box(1.58,.1,1.02,"#5d3826",0,1.35).box(1.15,.62,.08,"#26365e",0,.45,.46).cyl(.14,.16,.7,"#5d3826",.5,1.45,-.2),I.box(1,.46,.06,"#ffab45",0,.53,.49).box(.3,.1,.04,"#7dffc4",-.4,1.17,.49),A(M,0,.82,.55,.24,"#8a5424")},tpe:(M,I)=>{M.box(1.5,.7,.8,"#9a5f38").box(1.6,.08,.9,"#c98d58",0,.7).box(1.64,.05,.94,_e,0,.02),M.box(.42,.14,.62,"#26365e",.2,.78,.05,.25,-.18),I.box(.3,.03,.2,"#8fe3ea",.17,.91,-.08,.25,-.18),M.cyl(.14,.11,.28,"#d6383f",-.45,.78,.1,12).cyl(.15,.15,.04,"#fff",-.45,1.04,.1,12)},moni:(M,I)=>{M.cyl(.36,.42,.08,"#9fb0cc").cyl(.05,.05,1,"#9fb0cc",0,.08).box(.95,.66,.16,"#f7fbfb",0,.95).box(1,.06,.2,"#3f86c9",0,1.61),I.box(.8,.48,.03,"#12345a",0,1.04,.09);for(let T=0;T<7;T++)I.box(.09,[.05,.05,.26,.05,.34,.05,.05][T],.03,"#7dffc4",-.33+T*.11,1.24-[0,0,.08,0,.14,0,0][T],.11);I.box(.16,.08,.03,"#ffcb55",.26,1.1,.11)},ecran:(M,I)=>{M.box(.9,.1,.5,"#26365e").box(.12,.6,.12,"#26365e",0,.1).box(1.7,1.05,.12,"#26365e",0,.65),I.box(1.56,.9,.03,"#1c2f66",0,.73,.07).add(new ln(.34,.34,.03,24),"#ffe08a",0,1.18,.09,pe/2).add(new ln(.28,.28,.04,24),"#26418a",0,1.18,.1,pe/2).box(.04,.22,.03,"#fff",0,1.18,.13).box(.04,.16,.03,"#fff",-.05,1.12,.13,0,0,.8)},lb:(M,I)=>{M.box(1.5,.35,.8,"#5d6a88").box(1.56,.36,.76,"#7a3fa0",0,.35).box(.1,.7,.1,"#26365e",0,.7);for(let T of[-1,1])M.box(.5,.14,.12,"#ffcb55",T*.3,1.12+.1,0,0,0,T*.5).add(new Ze(.16,.26,4),"#ffcb55",T*.6,1.46,0,0,0,-T*1.05);for(let T=0;T<4;T++)I.box(.14,.08,.03,T%2?"#7dffc4":"#37a0ff",-.5+T*.32,.5,.39)},nas:(M,I)=>{M.box(1.25,1.2,.95,"#3c4d78").box(1.32,.1,1.02,"#26365e",0,1.2).cyl(.36,.36,.1,"#c9d3e4",0,.52,.5,24,pe/2),M.add(new Cn(.2,.04,8,18),"#ffcb55",0,.57,.58);for(let T=0;T<3;T++)M.box(.5,.04,.04,"#ffcb55",0,.55,.58,0,0,T*1.047);I.box(.08,.08,.03,"#7dffc4",.48,1.02,.48)},a_cpu:(M,I,T)=>{let O={4:1,8:2,16:3}[T.v]||1;M.box(1.3,.08,1.3,"#0f7556",0,.16).box(.95,.1,.95,"#c9d3e4",0,.24);for(let W=0;W<4+O*2;W++)M.box(1.05,.2+O*.12,.05,"#9fb0cc",0,.34,-.46+W*.92/(3+O*2));lt(M,0,.56+O*.12,0,.44,["#26365e","#2a62c4","#7a3fa0"][O-1]),I.box(.1,.05,.05,"#7dffc4",.56,.26,.56)},a_ram:(M,I,T)=>{let O={8:"#2f8f6a",16:"#2a62c4",32:"#7a3fa0",64:"#ff6a2b"}[T.v];for(let W of[-.24,.24]){M.box(.24,.14,1.5,"#26365e",W,.16).box(.07,.55,1.36,O,W,.3);for(let j=0;j<4;j++)M.box(.11,.24,.22,"#14264a",W,.42,-.5+j*.33);I.box(.09,.05,1.3,"#8fe3ea",W,.85)}},a_disk:(M,I,T)=>{if(T.lent)M.box(1.4,.3,1.05,"#c9d3e4",0,.16).cyl(.42,.42,.04,"#eef2fa",-.12,.46,0,26).cyl(.1,.1,.06,"#5d6a88",-.12,.48,0,14).box(.5,.03,.06,"#26365e",.25,.51,.2,.6);else{M.box(1.4,.16,1.05,"#26365e",0,.16).box(1.1,.02,.5,T.v>1?"#7a3fa0":"#2a62c4",0,.32,-.1);for(let O=0;O<T.v;O++)M.box(.18,.03,.18,"#ffcb55",-.4+O*.28,.33,.35)}I.box(.1,.05,.05,"#7dffc4",.58,.28,.54)},a_alim:(M,I,T)=>{M.box(1.35,.75,1.05,"#8e9ab5",0,.16).box(1.36,.2,1.06,{300:"#2f8f6a",500:"#2a62c4",750:"#d6383f"}[T.v],0,.5),lt(M,0,.9,0,.4),I.box(.12,.08,.04,"#ffcb55",.5,.3,.54)}},V=(M,I=Pn)=>{for(let[T,O]of[[-2.85,4],[2.85,4]]){M.box(O,.09,.06,I,T,.95,-4.33);for(let W of[-1.9,-.65,.65,1.9])M.box(.1,1.7,.06,I,T+W,0,-4.33);for(let W of[-1.27,1.27])M.box(.07,1,.05,I,T+W,.02,-4.33,0,0,.85*Math.sign(W))}for(let T=0;T<5;T++)M.box(.06,1.1,.1,I,-4.73,0,-3.4+T*1.9)},Q=(M,I,T,O,W="#26365e",j=0)=>{M.box(.95,2,.8,W,T,0,O,j);for(let J=0;J<6;J++){let wt=.14+J*.3;if(j){M.box(.05,.22,.66,"#4d649a",T+.48,wt,O);for(let L=0;L<4;L++)I.box(.03,.06,.06,(J+L)%3?"#7dffc4":"#37a0ff",T+.51,wt+.08,O-.2+L*.11)}else{M.box(.82,.22,.05,"#4d649a",T,wt,O+.4);for(let L=0;L<4;L++)I.box(.06,.06,.03,(J+L)%3?"#7dffc4":"#37a0ff",T-.05+L*.11,wt+.08,O+.43)}}},ht={usine:{f:["#e9d3b4","#dcc29e"],w:"#fff1dc",t:"#c0522f",bg:["#f3d9c0","#2c2233"],c:"#c0392f",d:(M,I)=>{V(M),M.box(2.5,.5,.7,"#8e9ab5",-3.1,0,-3.8).box(2.5,.08,.6,"#26365e",-3.1,.5,-3.8);for(let T=0;T<4;T++)A(M,-4+T*.6,.9,-3.7,.3);M.box(1.1,.9,.8,"#e9dcc8",3.6,0,-3.8,.15).box(.9,.5,.6,"#d9c6a6",2.5,0,-3.8,-.1),A(M,2.9,1.5,-4.28,.5,"#e0a03c")}},noel:{f:["#f4f8fe","#e6eef9"],w:"#8a4b2c",t:"#5d3826",bg:["#c9d9f2","#141f47"],c:"#d6383f",d:(M,I)=>{v(M,I,-3.7,0,-2.9,.75,4),M.box(3.9,.12,.34,_e,-2.85,1.86,-4.45).box(3.9,.12,.34,_e,2.85,1.86,-4.45),x(I,-4.7,1.7,-4.28,-1,1.7,-4.28,10,.3),x(I,1,1.7,-4.28,4.7,1.7,-4.28,10,.3);for(let[T,O,W,j]of[[-2.7,-3.5,"#d6383f",.55],[-2.2,-3.2,"#2a62c4",.4],[3.9,-3.3,"#2f8f6a",.5]])M.box(j,j*.8,j,W,T,0,O,.3).box(j*1.02,j*.82,j*.16,"#ffcb55",T,0,O,.3);for(let T=0;T<9;T++)M.sph(.35+T%3*.12,_e,-4.4+T*2.3%9,-.12,4.1-T%2*.3,1.5,.5,1)}},clinique:{f:["#e3f0f2","#d3e5ea"],w:"#f9fdfd",t:"#3f86c9",bg:["#d3e8f0","#17294a"],c:"#3f86c9",d:(M,I)=>{for(let T of[-3.9,-2.8]){M.box(.8,.5,.5,"#fff",T,.35,-3.7).box(.7,.16,.4,["#ffd9c7","#bfe0ef"][T>-3?1:0],T,.8,-3.7).sph(.13,"#f3cba5",T-.2,.98,-3.7);for(let O of[-.32,.32])M.box(.06,.35,.4,"#9fb0cc",T+O,0,-3.7)}u(M,3.4,.1,-3.7,1.15,-1),M.cyl(.5,.4,.14,"#8a6a4a",3.4,0,-3.7,12);for(let T=0;T<3;T++)M.box(.5,.5,.04,["#ffcb55","#bfe0ef","#ffd9c7"][T],1.9+T*.75,.95,-4.32)}},horloge:{f:["#f0d8cc","#e6c8ba"],w:"#e0aa98",t:"#b5745f",bg:["#f0d2c6","#2a1f3d"],c:"#c9974a",d:(M,I)=>{for(let T of[-4.4,-1.5,1.5,4.4])M.cyl(.18,.22,2,"#f3cfc0",T,0,-4.15,12).box(.5,.16,.5,"#f3cfc0",T,2,-4.15);_(M,I,-2.95,1.05,-4.3,.78);for(let[T,O,W]of[[2.5,.9,.5],[3.25,1.35,.32],[3.5,.65,.26]]){s(M,W,.08,"#c9974a",T,O,-4.2,0);for(let j=0;j<8;j++)M.box(.1,.1,.12,"#c9974a",T+Math.cos(j*pe/4)*(W+.1),O-.05+Math.sin(j*pe/4)*(W+.1),-4.2);M.cyl(.07,.07,.16,"#8a5a3c",T,O,-4.2,10,pe/2)}}},dc:{f:["#cfd8ea","#c2cde2"],w:"#eef3fc",t:"#ff6a2b",bg:["#d7e0f2","#121c3c"],c:"#ff6a2b",d:(M,I)=>{for(let T of[-4.1,-3.1,-2.1,2.1,3.1,4.1])Q(M,I,T,-3.9);for(let T of[-2.85,2.85])M.box(4,.1,.1,Pn,T,2,-4.4);for(let T=0;T<3;T++)M.box(.5,.02,.5,"#aab7d2",-4.2,.005,.5+T*.6)}},atelier:{f:["#d9b48a","#cda577"],w:"#fff0d2",t:"#ff6a2b",bg:["#f6dfbd","#241c33"],c:"#ff6a2b",sans:1,d:(M,I)=>{V(M),M.box(1.75,1.7,.2,"#fff0d2",0,0,-4.45).box(1.75,.2,.26,"#ff6a2b",0,1.7,-4.45),I.box(1.3,.8,.05,l()?"#2f3f7c":"#bfe0f5",0,.7,-4.33),M.box(1.5,.08,.1,Pn,0,.62,-4.32).box(.07,.9,.1,Pn,0,.66,-4.32).box(1.5,.08,.14,_e,0,.7,-4.28),M.box(8.4,.16,6.6,"#b98552",0,-.06,-.05).box(7.6,.06,5.9,"#5d6a88",0,.06,0).box(7.3,.04,5.6,"#0f7556",0,.14,0);for(let[T,O,W,j]of[[0,-2.95,7.6,.14],[0,2.95,7.6,.14],[-3.75,0,.14,5.9],[3.75,0,.14,5.9]])M.box(W,.75,j,"#8e9ab5",T,.06,O);for(let T=0;T<7;T++)M.box(.04,.02,4.6,"#38b58a",-2.9+T*.95,.18,0);for(let T=0;T<5;T++)M.box(6.4,.02,.04,"#38b58a",0,.18,-2+T);for(let T=0;T<9;T++)M.cyl(.07,.07,.2,["#26365e","#c9974a"][T%2],-3.2+T*.8,.16,2.5,8);[["#ff6a2b",-3.9],["#2a62c4",-3.4],["#ffcb55",-2.9],["#15936d",-2.4]].forEach(([T,O],W)=>M.box(.09,.55+W%2*.14,.06,T,O,.9,-4.27).box(.22,.12,.06,"#5d6a88",O,1.42+W%2*.14,-4.27));for(let T=0;T<3;T++)M.box(.6,.35,.3,["#d6383f","#ffcb55","#2f8f6a"][T],2.2+T*.75,1,-4.2)}}},xt=[[7.2,6],[8.4,6.6],[9.8,7.6],[11.2,8.6]],pt=[["#c79a68","#ba8c5a"],["#e0b988","#d4ab78"],["#cfd8ea","#c2cde2"],["#dbe4f5","#cbd7ee"]],nt=["#e9d8bd","#fff0d2","#f1f5fd","#ffffff"],yt=["#8a5a3c","#ff6a2b","#2a62c4","#ff6a2b"];function _t(M){let I=M.lvl,[T,O]=xt[I],W=new Dn,j=new Ee,J=l();W.add(j);let wt=document.createElement("canvas");wt.width=2,wt.height=8;let L=wt.getContext("2d");L.fillStyle=J?"#1b2a50":["#e6cfae","#fbdca6","#cfe0fb","#ffe0c9"][I],L.fillRect(0,0,2,8);let ft=new ui(wt);ft.colorSpace=Ce,W.background=ft,r(W,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-5,13,8);let $=new t,vt=new t,et=Math.round(O/.6);$.box(T+.5,.35,O+.5,nt[I],0,-.42);for(let it=0;it<et;it++)$.box(T,.07,O/et,pt[I][it%2],0,-.07,-O/2+O/et*(it+.5));$.box(T+.4,2.9,.2,nt[I],0,0,-O/2-.1).box(T+.46,.2,.28,yt[I],0,2.9,-O/2-.1).box(.2,1.8,O,nt[I],-T/2-.1,0,0).box(.28,.16,O,yt[I],-T/2-.1,1.8,0);for(let it=0;it<=Math.round(T/1.4);it++)$.box(.12,2.9,.08,Pn,-T/2+.08+it*(T-.16)/Math.round(T/1.4),0,-O/2+.03);$.box(T,.1,.08,Pn,0,1.45,-O/2+.03).box(T,.1,.08,Pn,0,.02,-O/2+.03);for(let it=0;it<3;it++)$.box(.08,1.8,.1,Pn,-T/2+.03,0,-O/2+1.2+it*(O-2)/2);for(let it of I>1?[-T/2+2.1,0,T/2-2.1]:[T/2-1.75])$.box(1.15,.95,.06,"#fff",it,1.65,-O/2+.07),vt.box(1,.8,.05,J?"#2f3f7c":"#cfe6f7",it,1.72,-O/2+.1),$.box(.05,.8,.08,Pn,it,1.72,-O/2+.12).box(1.2,.07,.14,_e,it,1.6,-O/2+.14);if(I===0&&$.box(.7,.55,.6,"#c78a5a",T/2-.8,0,O/2-.9,.3).box(.55,.45,.5,"#d99b68",T/2-.85,.55,O/2-.9,-.2),I>1)for(let it=0;it<5;it++)vt.box(T-2.4,.015,.05,it%2?"#8fd6ff":"#bfe6ff",0,.01,-O/2+2.5+it*.09);let Pt=[1,2,3,5][I],Rt=M.serveurs||[];for(let it=0;it<Pt;it++){let k=-T/2+.85+it*1.12,mt=-O/2+.6;$.box(1,2.15,.85,"#1b2a50",k,0,mt).box(1.04,.08,.9,"#26365e",k,2.15,mt);for(let at=0;at<3;at++){let At=Rt[it*1+at*Pt],Nt=.2+at*.62;if(At){$.box(.88,.46,.07,At,k,Nt,mt+.42);for(let Vt=0;Vt<4;Vt++)vt.box(.07,.07,.03,Vt%3?"#7dffc4":"#fff",k-.28+Vt*.13,Nt+.28,mt+.47),$.box(.12,.1,.03,"#14264a",k-.28+Vt*.17,Nt+.08,mt+.46)}else $.box(.88,.46,.04,"#26365e",k,Nt,mt+.42)}}$.box(2,.1,.9,"#c98d58",.6,.72,.1);for(let it of[-.9,.9])for(let k of[-.36,.36])$.box(.1,.72,.1,"#8a5a3c",.6+it,0,.1+k);$.box(1.05,.16,.65,"#5d6a88",.45,.82,.1).box(.95,.03,.55,"#0f7556",.45,.98,.1),lt($,.25,1,.05,.16),$.box(.07,.16,.42,"#2a62c4",.62,1,.1).box(.07,.16,.42,"#2a62c4",.75,1,.1).box(.1,.05,.36,"#ff6a2b",1.3,.82,.2,.5),j.add($.mesh()),vt.p.length&&j.add(vt.mesh(a,0));let E=e("#ff6a2b","#ffcb55");E.position.set(-.75,0,.35),E.rotation.y=.5,j.add(E);let b={malo:["#ff6a2b",1.9,1.5],ines:["#2a62c4",-1.5,1.6],sacha:["#15936d",2.2,-.7]},X=M.team.map(it=>{let k=e(b[it][0],it==="ines"?"#fff":"#ffcb55");return k.position.set(b[it][1],0,b[it][2]),j.add(k),k});return{s:W,g:j,W:T,D:O,air:1.9,lvl:I,o:{},gens:[E,...X],fx:[],night:J,team:M.team.join()}}let Lt=(M,I="#26365e")=>M.box(.7,.62,.7,"#f4f7fb").box(.8,.07,.8,I,0,.62),ct={u1:{p:(M,I)=>[M/2-.75,-I/2+1.1],r:-pe/2,f:(M,I)=>{M.box(1,.2,.75,"#5d3826").box(.95,1.5,.7,"#2f8f6a",0,.2).box(1.06,.12,.8,"#26735a",0,1.7).box(.6,.25,.5,"#2f8f6a",0,1.82);for(let T=0;T<9;T++)M.box(.24,.24,.04,T%2?"#48b58c":"#e8f5ee",-.28+T%3*.28,.82+(T/3|0)*.28,.36);M.box(.5,.36,.05,"#26365e",0,.36,.36),I.box(.4,.26,.04,"#ffab45",0,.41,.38)}},u2:{p:(M,I)=>[M/2-3.1,-I/2+.16],f:(M,I)=>{A(M,0,2.2,.06,.6,"#e0a03c")}},n1:{p:(M,I)=>[-M/2+1,I/2-1.1],f:(M,I)=>{v(M,I,0,0,0,.62,4),M.box(.4,.3,.4,"#d6383f",.75,0,.35,.3).box(.42,.31,.08,"#ffcb55",.75,0,.35,.3)}},n2:{p:(M,I)=>[M/2-.7,.35],f:(M,I)=>{Lt(M,"#d6383f");for(let T=0;T<3;T++){M.cyl(.36-T*.1,.36-T*.1,.04,"#c98d58",0,.75+T*.3,0,18);for(let O=0;O<4;O++)M.cyl(.02,.02,.3,"#8a5a3c",Math.cos(O*1.57)*(.3-T*.1),.75+T*.3,Math.sin(O*1.57)*(.3-T*.1),5);M.sph(.06,["#d6383f","#fff","#ffcb55"][T],.12,.86+T*.3,.08)}for(let T=0;T<5;T++)M.box(.75,.02,.12,"#e8c27a",0,1.66,0,T*pe/5,.12);I.sph(.06,"#ffcf5a",.36,.8,.2).sph(.06,"#ffcf5a",-.36,.8,.2)}},c1:{p:(M,I)=>[-M/2+.75,-.6],f:(M,I)=>{M.cyl(.4,.32,.16,"#8a6a4a",0,0,0,12),u(M,0,.12,0,1.05,1)}},c2:{p:(M,I)=>[M/2-2.1,-I/2+.6],f:(M,I)=>{St.nas(M,I)}},z1:{p:(M,I)=>[M/2-.7,I/2-.9],f:(M,I)=>{Lt(M,"#4b2a86"),M.box(.46,.38,.2,"#ffcb55",0,.7),s(M,.15,.04,"#9fb0cc",0,1.1,0),M.box(.08,.14,.04,"#1a1140",0,.82,.1)}},h1b:{p:(M,I)=>[1.35,-I/2+.2],f:(M,I)=>{_(M,I,0,2.15,0,.55,i.minuit())}},h2b:{p:(M,I)=>[-.2,I/2-.95],f:(M,I)=>{Lt(M,"#ff6a2b"),M.cyl(.32,.36,.14,"#8a5a3c",0,.7,0,18).sph(.36,"#d8ecfa",0,1.14,0),I.sph(.05,"#ffd75e",0,1.56,0),M.cyl(.02,.1,.36,"#d99a86",0,1.46,0,8)}},clim:{p:(M,I)=>[-M/2+.55,-I/2+2.1],r:pe/2,f:(M,I)=>{M.box(1.1,1.5,.6,"#eef3fc").box(.9,.5,.05,"#9fb0cc",0,.15,.3);for(let T=0;T<4;T++)M.box(.84,.03,.06,"#5d6a88",0,.22+T*.11,.32);M.add(new ln(.3,.3,.06,22),"#26365e",0,1.05,.3,pe/2),I.box(.3,.1,.03,"#8fe3ea",0,1.36,.32)}},ondu:{p:(M,I)=>[M/2-.65,-I/2+2.5],r:-pe/2,f:(M,I)=>{M.box(.8,1.15,.65,"#26365e").box(.84,.1,.69,"#ffcb55",0,1.15),I.box(.14,.3,.03,"#ffcb55",.04,.78,.34,0,0,-.35).box(.14,.3,.03,"#ffcb55",-.04,.52,.34,0,0,-.35);for(let T=0;T<4;T++)I.box(.1,.06,.03,"#7dffc4",-.2+T*.13,.28,.34)}},fibre:{p:(M,I)=>[-M/2+.2,1.2],r:pe/2,f:(M,I)=>{M.box(.9,.6,.12,"#fff",0,1).box(.96,.08,.14,"#ff6a2b",0,1.6);for(let T=0;T<2;T++)M.box(.07,1,.07,["#ff6a2b","#2a62c4"][T],-.2+T*.4,0,0),I.box(.24,.12,.03,["#ffab45","#37a0ff"][T],-.2+T*.4,1.25,.07)}}};return{ville:q,K:S,pieces:ht,appareils:St,salle:_t,objets:ct}}window.makeG3=function(i){let t=g=>new ae(g),e=(g,y,C)=>new H(g,y,C),n=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,s=!1,r=!1,o=()=>{if(s)return!0;let g=document.documentElement.dataset.theme;return g?g==="dark":matchMedia("(prefers-color-scheme:dark)").matches},a=new Us({antialias:!0,powerPreference:"high-performance"}),c=g=>{try{return localStorage.getItem(g)}catch{return null}},l=(g,y)=>{try{localStorage.setItem(g,y)}catch{}},h=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4,f=Math.min(devicePixelRatio||1,h?1.35:1.6),d=c("topolab-leger")==="1",m=+c("topolab-qualite")||1;m>.4&&m<=1||(m=1);let x=()=>a.setPixelRatio(d?Math.min(1,devicePixelRatio||1):Math.max(1,f*m));x(),a.shadowMap.enabled=!0,a.shadowMap.type=ia,a.shadowMap.autoUpdate=!1;let v=a.domElement;v.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",v.setAttribute("aria-hidden","true");let p=document.createElement("div");p.className="labs";let u=new tn(30,1,.5,120),A=new os({vertexColors:!0}),_=new ue({vertexColors:!0});class w{constructor(y=0){this.p=[],this.n=[],this.c=[],this.m=y}add(y,C,U=0,N=0,ut=0,G=0,Y=0,Z=0){y=y.index?y.toNonIndexed():y,y.applyMatrix4(new ye().compose(e(U,N,ut),new In().setFromEuler(new is(G,Y,Z)),e(1,1,1))),y.computeVertexNormals();let Ct=y.attributes,Ht=t(C);this.m&&Ht.lerp(t("#8ea3c4"),this.m);for(let fe=0;fe<Ct.position.array.length;fe++)this.p.push(Ct.position.array[fe]),this.n.push(Ct.normal.array[fe]);for(let fe=0;fe<Ct.position.count;fe++)this.c.push(Ht.r,Ht.g,Ht.b);return y.dispose(),this}box(y,C,U,N,ut=0,G=0,Y=0,Z=0,Ct=0,Ht=0){return this.add(new cn(y,C,U),N,ut,G+C/2,Y,Ct,Z,Ht)}cyl(y,C,U,N,ut=0,G=0,Y=0,Z=14,Ct=0,Ht=0){return this.add(new ln(y,C,U,Z),N,ut,G+U/2,Y,Ct,Z===4?Math.PI/4:0,Ht)}sph(y,C,U=0,N=0,ut=0,G=1,Y=1,Z=1){return this.add(new jr(y,y<.4?1:2).scale(G,Y,Z),C,U,N,ut)}roof(y,C,U,N,ut,G,Y,Z=0){let Ct=new Bs;return Ct.moveTo(-y/2,0),Ct.lineTo(y/2,0),Ct.lineTo(0,C),this.add(new Kr(Ct,{depth:U,bevelEnabled:!1}).translate(0,0,-U/2),N,ut,G,Y,0,Z)}mesh(y=A,C=1){let U=new Pe;for(let[ut,G]of[["position",this.p],["normal",this.n],["color",this.c]])U.setAttribute(ut,new oe(G,3));let N=new he(U,y);return C&&(N.castShadow=N.receiveShadow=!0),N}}let z=g=>{g.traverse(y=>{y.geometry&&y.geometry.dispose(),y.userData.own&&(y.material.map&&y.material.map.dispose(),y.material.dispose()),y.isInstancedMesh&&y.dispose()}),g.parent&&g.parent.remove(g)},B=[],D=0,tt=g=>1+2.7*Math.pow(g-1,3)+1.7*Math.pow(g-1,2),S=g=>1-Math.pow(1-g,3),P=g=>g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2,q=(g,y,C={})=>new Promise(U=>{if(n())return y(1),lt(),U();B.push({s:performance.now()+(C.wait||0),d:g,f:y,e:C.e||S,r:U,sh:C.sh}),C.wait&&y(0)}),lt=()=>{a.shadowMap.needsUpdate=!0};function St(g,y,C){let U=new ta(C?"#8fa6e8":"#ffffff",C?"#2a2f55":"#d9c3a4",C?1.3:2),N=new ea(C?"#b9c8ff":"#fff1d6",C?1.1:2.5);return N.castShadow=!0,N.shadow.mapSize.set(1024,1024),N.shadow.bias=-6e-4,N.shadow.normalBias=.03,Object.assign(N.shadow.camera,y),g.add(U,N,N.target),g.userData.sun=N,N}let V=g=>{z(g.g);let y=g.s.userData.sun;y&&y.dispose();let C=g.s.background;C&&C.dispose&&C.dispose(),g.s.clear()};function Q(g,y,C="#e9b48c"){let U=new Ee,N=new w;N.cyl(.1,.11,.3,"#26365e",-.1).cyl(.1,.11,.3,"#26365e",.1).cyl(.17,.25,.48,g,0,.28).sph(.21,C,0,.95).sph(.07,C,-.27,.5).sph(.07,C,.27,.5),y?N.add(new fi(.23,12,6,0,6.3,0,1.5),y,0,.98).cyl(.15,.15,.03,y,0,.98,.17):N.add(new fi(.23,12,6,0,6.3,0,1.4),"#5a2b23",0,.97,-.03);let ut=N.mesh(A,0),G=new he(new Jr(.3,16),ht);return G.rotation.x=-Math.PI/2,G.position.y=.015,U.add(ut,G),U.body=ut,U}let ht=new ue({color:"#14264a",transparent:!0,opacity:.22,depthWrite:!1}),xt=[0,6.6,12.6,18.8,26],pt=[3,5.2,5.1,6.6,7.6],nt=null,yt=0,_t=0,Lt=1,ct=0,M="",I=1,T=1,O=g=>(T===2?Xt.K:pt)[g],W=g=>T+"|"+g+"|"+o()+"|"+r;function j(g,y,C,U,N,ut,G,Y,Z,Ct,Ht,fe="#fff",De=0){for(let Me=0;Me<ut;Me++)for(let $e=0;$e<G;$e++){let Se=C+(Me-(ut-1)/2)*Y,Ge=U+$e*Z;De?(g.box(.06,Ht+.14,Ct+.14,fe,N,Ge-.07,Se),y.box(.1,Ht,Ct,"#fff",N,Ge,Se)):(g.box(Ct+.14,Ht+.14,.06,fe,Se,Ge-.07,N),y.box(Ct,Ht,.1,"#fff",Se,Ge,N),g.box(.04,Ht,.13,fe,Se,Ge,N),g.box(Ct,.04,.13,fe,Se,Ge+Ht*.55,N))}}let J=(g,y,C,U=1)=>g.cyl(.09*U,.13*U,.9*U,"#6b3a2c",y,0,C,7).sph(.75*U,"#2f9a62",y,1.5*U,C).sph(.5*U,"#48b577",y+.3*U,1.95*U,C+.2*U),wt=[(g,y)=>{g.box(3.4,1.9,2.8,"#f7e6c6",0,.1),g.roof(4,1.3,3.2,"#c2403f",0,2,0),g.box(2,1.4,.1,"#2b3f6b",-.35,.1,1.4);for(let C=0;C<4;C++)g.box(2,.05,.14,"#5a74ad",-.35,.35+C*.3,1.42);y.box(.4,.4,.1,"#fff",1.15,1,1.4),g.box(1.5,.12,.5,"#8a5a3c",2.3,.5,1.2).box(.5,.4,.4,"#ff6a2b",2.1,.62,1.2)},(g,y)=>{g.box(3.6,2.9,2.8,"#37a0ab",0,.1),g.cyl(1.9,2.75,.9,"#b23c3f",0,3,0,4),j(g,y,0,1.95,1.41,3,1,1.05,0,.6,.7),g.box(3.8,.12,.9,"#ff6a2b",0,1.6,1.75,0,.25),y.box(1.8,1,.1,"#fff",-.6,.35,1.4),g.box(.7,1.4,.1,"#14264a",1.1,.1,1.42)},(g,y)=>{g.box(3.4,4.6,2.8,"#eef2fa",0,.1),g.box(3.6,.2,3,"#2a62c4",0,4.7),j(g,y,0,1.8,1.41,3,3,1,.95,.64,.66,"#2a62c4"),j(g,y,0,1.8,1.71,2,3,1,.95,.64,.66,"#2a62c4",1),y.box(1.7,.95,.1,"#fff",-.6,.3,1.4),g.box(.7,1.2,.1,"#2a62c4",1,.1,1.42).box(.9,.5,.7,"#9fb0cc",.7,4.9,-.4)},(g,y)=>{g.box(3.2,6.9,2.8,"#2a62c4",0,.1),g.cyl(.1,2.4,.9,"#ff6a2b",0,7,0,4),j(g,y,0,1.8,1.41,4,6,.74,.86,.5,.58,"#4d83df"),j(g,y,0,1.8,1.61,3,6,.8,.86,.5,.58,"#4d83df",1),y.box(2.6,1,.1,"#fff",0,.3,1.4),g.box(.08,1,.16,"#14264a",0,.3,1.4)}],L=[(g,y)=>{g.box(3.6,3.3,3,"#ffcb55",0,.1),g.roof(4.4,2.3,3.5,"#c2403f",0,3.4,0);let C="#6b3228";for(let U of[-1.75,-.6,.6,1.75])g.box(.14,1.7,.1,C,U,1.7,1.52);for(let U of[1.7,2.5,3.28])g.box(3.6,.14,.1,C,0,U,1.52);g.box(.12,1,.09,C,-1.2,1.65,1.52,0,0,.9).box(.12,1,.09,C,1.2,1.65,1.52,0,0,-.9),g.roof(3.5,1.8,.06,"#ffcb55",0,3.42,1.75),g.box(.12,1.7,.1,C,0,3.4,1.78),j(g,y,0,2.55,1.53,3,1,1.15,0,.5,.6,C),y.box(.3,.4,.1,"#fff",-.35,3.85,1.78).box(.3,.4,.1,"#fff",.35,3.85,1.78);for(let U=0;U<8;U++)g.box(.48,.09,.95,U%2?"#fff":"#d6383f",-1.68+U*.48,1.5,1.95,0,.35);y.box(2,1,.1,"#fff",-.55,.35,1.5),g.box(.75,1.35,.1,C,1.2,.1,1.52);for(let U of[-1.4,.2])g.cyl(.4,.4,.05,"#fff",U,.6,2.8).cyl(.04,.04,1.6,"#5a6a8a",U,0,2.8,6).cyl(.02,.75,.35,"#d6383f",U,1.45,2.8,8),g.box(.3,.35,.3,C,U-.6,0,2.8).box(.3,.35,.3,C,U+.6,0,2.8);g.box(.4,.9,.4,"#a3443f",1.1,4.2,-.6)},(g,y)=>{g.box(3.8,3.5,3,"#4a97dd",0,.1),g.cyl(2,2.9,1.2,"#44568a",0,3.6,0,4),g.box(4,.16,3.2,"#fff",0,3.55),j(g,y,0,2.25,1.51,3,1,1.1,0,.6,.9),g.box(3.6,1.75,.1,"#14264a",0,.1,1.5).box(2.6,.42,.16,"#d6383f",0,1.75,1.56),y.box(1.9,1.2,.1,"#fff",-.6,.35,1.53).box(.75,1.4,.1,"#fff",1.15,.2,1.53);for(let[C,U]of[[-1.1,"#d6383f"],[-.5,"#ffcb55"],[0,"#2f9a62"]])g.cyl(.1,.22,.55,U,C,.5,1.68,8).sph(.1,"#e9b48c",C,1.17,1.68);for(let C=0;C<8;C++)g.box(.45,.08,.7,C%2?"#fff":"#4a97dd",-1.58+C*.45,1.62,1.9,0,.35);g.box(.7,.35,.35,"#8a5a3c",1.9,0,2.2).sph(.28,"#48b577",1.75,.5,2.2).sph(.25,"#d6383f",2.05,.48,2.2)},(g,y)=>{g.box(4,5.3,3,"#f1f6f1",0,.1);for(let C=0;C<5;C++)g.box(4.2,.12,3.2,"#15936d",0,1.4+C*.99);j(g,y,0,1.62,1.51,4,4,.94,.99,.7,.64,"#15936d"),j(g,y,0,1.62,2.01,3,4,.94,.99,.7,.64,"#15936d",1),y.box(2.2,1,.1,"#fff",-.5,.25,1.5),g.box(.1,1,.15,"#15936d",-.5,.25,1.5).box(.8,1.2,.1,"#15936d",1.3,.1,1.52).box(1,.5,.8,"#9fb0cc",-1,5.5,-.5).sph(.4,"#48b577",1,5.75,.6).sph(.3,"#2f9a62",1.5,5.65,.8)},(g,y)=>{g.box(5,.2,3.8,"#f4c9cd",0,0,.2).box(4.7,.2,3.5,"#e9b3b9",0,.2,.15),g.box(4.4,5.4,2.8,"#e9a7b0",0,.3),g.box(4.8,.25,3.2,"#f9dde0",0,5.6).roof(4.9,1.4,3.2,"#d58f9a",0,5.85,0),g.roof(3.9,1.05,.1,"#f4c9cd",0,5.95,1.62),g.add(new ln(.3,.3,.12,20),"#ffcb55",0,6.3,1.7,Math.PI/2),j(g,y,0,2.75,1.41,5,3,.84,.95,.42,.62,"#f9dde0"),j(g,y,0,2.75,2.21,3,3,.84,.95,.42,.62,"#f9dde0",1),g.box(4.8,.2,.9,"#f9dde0",0,2.2,1.75);for(let C of[-2.1,-1.25,1.25,2.1])g.cyl(.17,.2,1.8,"#fdf0f1",C,.4,1.95,12).box(.5,.12,.5,"#fdf0f1",C,.4,1.95).box(.5,.12,.5,"#fdf0f1",C,2.1,1.95);g.box(1.2,1.5,.12,"#5b2336",0,.4,1.42).box(.05,1.5,.16,"#ffcb55",0,.4,1.42)}],ft=document.createElement("canvas");ft.width=2,ft.height=128;function $(g){let y=o();if(nt&&V(nt),T===2)return nt=Xt.ville(g),lt();let C=new Dn,U=new Ee;C.add(U);let N=ft.getContext("2d"),ut=N.createLinearGradient(0,0,0,128);(y?["#14264a","#3c4f8f"]:["#7fd0da","#dff5ea"]).forEach((ce,Fe)=>ut.addColorStop(Fe,ce)),N.fillStyle=ut,N.fillRect(0,0,2,128);let G=new ui(ft);G.colorSpace=Ce,C.background=G,C.fog=new rs(y?"#34467f":"#c9ecea",26,62);let Y=St(C,{left:-24,right:24,top:16,bottom:-12,near:1,far:60},y);Y.position.set(4,17,15),Y.target.position.set(13,0,0),Y.target.updateMatrixWorld();let Z=new w;Z.box(90,.4,14,y?"#4d7a68":"#93d19c",13,-.42,-7),Z.box(90,.4,3.8,"#dbe1ec",13,-.36,1.7),Z.box(90,.3,4.6,"#5d6a88",13,-.36,5.9),Z.box(90,.4,9,"#dbe1ec",13,-.36,12.7);for(let ce=-16;ce<32;ce++)Z.box(.8,.02,.1,"#fff",ce*1.8,-.05,5.9);for(let ce of[4.4,5.1])Z.box(90,.03,.06,"#2d3858",13,-.06,ce);for(let[ce,Fe,Ke]of[[-3.6,0,1],[3.2,-1.2,1.1],[9.7,-1,.9],[15.6,-1.2,1.2],[22.4,-.8,1.1],[29.8,.4,1.2],[32,-1,1],[-6,-1,1.2]])J(Z,ce,Fe,Ke);let Ct=y?"#2b3d72":"#9fd9c9",Ht=y?"#344a86":"#b6e0dc";for(let[ce,Fe]of[[-12,9],[2,7],[14,10],[29,8],[41,10]])Z.sph(Fe,Ct,ce,-3.4,-22,1.4,.75,.5);for(let ce=0;ce<15;ce++){let Fe=2.6+ce*37%5*.45,Ke=-13+ce*3.6;Z.box(2.7,Fe,2,Ht,Ke,0,-11).roof(3,1.5,2.2,y?"#42579a":"#8fc7c9",Ke,Fe,-11)}Z.box(3,6,3,Ht,10,0,-14).box(1.4,3.5,1.4,Ht,9.3,6,-13.6).cyl(.02,.85,4.4,y?"#42579a":"#8fc7c9",9.3,9.5,-13.6,8);let fe=new w;for(let ce of[3.5,9.6,15.8,22.3])Z.cyl(.05,.07,2.1,"#26365e",ce,0,3.1,7),fe.sph(.17,"#fff",ce,2.2,3.1);U.add(Z.mesh());let De=[];[wt[g],...L].forEach((ce,Fe)=>{let Ke=Fe&&g<Fe-1,en=new Ee,Jn=new w(Ke?.62:0),Zo=new w(Ke?.5:0);ce(Jn,Zo);let nh=new ue({vertexColors:!0,color:y?Ke?"#4a5f96":"#ffd873":Ke?"#b3c4dc":"#c9effa"}),Jo=Zo.mesh(nh,0);Jo.userData.own=1,en.add(Jn.mesh(),Jo);let Zs=new he(new cn(4.6,pt[Fe]+1,5),new ue({visible:!1}));Zs.position.set(0,pt[Fe]/2,.5),Zs.userData.i=Fe,en.add(Zs),en.position.x=xt[Fe],en.hit=Zs,U.add(en),De.push(en)});let Me=new ue({vertexColors:!0,color:y?"#ffd873":"#fff4cf"}),$e=fe.mesh(Me,0);$e.userData.own=1,U.add($e);let Se=new w,Ge=new w;for(let ce=0;ce<3;ce++)Se.box(2.5,1.25,1.1,"#f4f7fb",ce*2.65,.25).box(2.52,.35,1.14,"#15936d",ce*2.65,.25).box(2.3,.1,.9,"#9fb0cc",ce*2.65,1.5),Ge.box(2.1,.5,1.16,"#fff",ce*2.65,.8),ce&&Se.box(.2,1.1,.9,"#26365e",ce*2.65-1.32,.3);Se.box(.12,.9,.95,"#26365e",6.6,.55);let Zn=new Ee;Zn.add(Se.mesh(A,0),Ge.mesh(vt(y),0)),Zn.position.set(-30,0,4.75);let la=new w;la.box(1.6,.4,.8,"#ff6a2b",0,.18).box(.9,.38,.72,"#ffd9c7",-.05,.56);for(let ce of[-.5,.5])la.cyl(.17,.17,.86,"#14264a",ce,-.26,0,10,Math.PI/2);let Ys=new Ee;Ys.add(la.mesh(A,0)),Ys.position.set(20,.02,7.1);let th=[["#d6383f",-3,.5],["#2a62c4",9,-.4],["#ffcb55",17,.35],["#15936d",27,-.5]].map(([ce,Fe,Ke],en)=>{let Jn=Q(ce,0,["#e9b48c","#8a5a3c","#f3cba5","#b87c55"][en]);return Jn.position.set(Fe,0,3.3-en%2*.3),Jn.v=Ke,Jn.rotation.y=Ke>0?1.5:-1.5,U.add(Jn),Jn}),eh=[-8,3,13,22,33].map((ce,Fe)=>{let Ke=new w;Ke.sph(1,"#fff",0,0,0,1.3,.7,.8).sph(.8,"#fff",1.2,-.1,0,1.2,.7,.8).sph(.7,"#fff",-1.2,-.15,0,1.2,.6,.8);let en=Ke.mesh(new ue({color:y?"#5a70b5":"#fff",fog:!1}),0);return en.userData.own=1,en.position.set(ce,9.2+Fe%3*.9,-9),U.add(en),en}),ha=new w;ha.cyl(.16,.11,.5,"#fff",0,.2,.3,10).sph(.12,"#fff",0,.05,.32),ha.sph(.55,"#ff6a2b",0,.28,0,1,1,.6).add(new Ze(.3,.5,14),"#ff6a2b",0,-.36,0,Math.PI);let Yo=ha.mesh(_,0);U.add(Zn,Ys,Yo),nt={s:C,g:U,G:De,tram:Zn,car:Ys,ppl:th,cl:eh,mark:Yo},lt()}let vt=g=>new ue({color:g?"#ffd873":"#bfe9f5"}),et=g=>({x:(g.x-180)/40,z:(g.y-250)/40}),Pt=(g,y="#fff",C="#8a5a3c")=>{g.box(1.5,.09,.85,y,0,.55);for(let U of[-.65,.65])for(let N of[-.32,.32])g.box(.08,.55,.08,C,U,0,N)},Rt="#ff6a2b",E={pir:(g,y)=>{g.box(1,.42,.7,"#1a1140",0,.02).box(1.04,.06,.74,"#4b2a86",0,.2);for(let C of[-.35,0,.35])g.cyl(.03,.04,.6,"#1a1140",C,.42,-.2,6);y.box(.16,.16,.04,"#ff4d5a",-.2,.2,.36).box(.16,.16,.04,"#ff4d5a",.2,.2,.36).box(.5,.05,.04,"#ff4d5a",0,.08,.36)},net:g=>{g.sph(.75,"#fff",0,1.7).sph(.52,"#eaf6ff",.8,1.55).sph(.48,"#eaf6ff",-.8,1.52).sph(.42,"#fff",.35,2.05)},box:(g,y)=>{g.box(1.3,.5,.8,"#c78a5a",0).box(1.36,.07,.86,"#a56c42",0,.5).box(1.05,.2,.62,"#2a62c4",0,.6);for(let C of[-.4,.4])g.cyl(.03,.04,.6,"#14264a",C,.75,-.22,7);for(let C of[-.3,-.1,.1])y.box(.09,.06,.04,C>0?"#ffcb55":"#7dffc4",C,.68,.31)},fw:(g,y)=>{g.box(1.4,.35,.8,"#5d6a88",0);for(let C=0;C<4;C++)for(let U=0;U<3;U++)g.box(.4,.17,.5,(C+U)%2?"#d6383f":"#b92c35",-.43+U*.43+(C%2?.08:-.05),.37+C*.19);y.box(.24,.2,.04,"#ffcb55",0,.6,.28)},sw:(g,y,C)=>{g.box(1.75,.3,.75,"#5d6a88",0).box(1.8,.3,.7,C.q>2?"#26365e":C.q>1?"#2a62c4":"#15936d",0,.32).box(1.8,.06,.72,C.q>2?Rt:C.q>1?"#1d4790":"#0f7556",0,.32);for(let U=0;U<C.max;U++){let N=1.6/C.max;g.box(N*.72,.11,.04,"#14264a",-.8+N*(U+.5),.39,.35)}},ap:(g,y,C)=>{if(C.rep){g.box(.6,.75,.4,"#fff",0,.5).box(.5,.5,.5,"#c78a5a",0);for(let U of[-.2,.2])g.cyl(.03,.03,.4,"#14264a",U,1.2,0,6);y.box(.1,.1,.04,"#ffcb55",0,.8,.2);return}C.q>1&&g.add(new Cn(.4,.05,6,24),C.q>2?Rt:"#2a62c4",0,1.36,0,Math.PI/2),g.cyl(.3,.36,.08,"#5d6a88",0).cyl(.045,.045,1.25,"#9fb0cc",0,.05,0,8).cyl(.42,.34,.16,"#fff",0,1.3,0,20),y.sph(.07,"#37a0ff",0,1.49)},pc:(g,y)=>{Pt(g,"#f4e0c2"),g.box(.95,.6,.07,"#14264a",0,.78,-.12).box(.12,.2,.08,"#5d6a88",0,.62,-.16).box(.42,.03,.26,"#5d6a88",0,.64,-.14).box(.6,.04,.2,"#e8edf6",-.04,.64,.22).box(.11,.04,.16,"#e8edf6",.42,.64,.22),y.box(.85,.5,.02,"#8fe3ea",0,.83,-.075).box(.4,.05,.025,"#fff",-.16,1.17,-.07).box(.6,.05,.025,"#d3f7fa",-.06,1.05,-.07).box(.3,.05,.025,"#ffcb55",-.2,.93,-.07)},caisse:(g,y)=>{g.box(1.5,.6,.8,"#d6383f",0).box(1.6,.08,.9,"#fff",0,.6).box(.75,.18,.5,"#5d6a88",-.1,.68).box(.62,.48,.07,"#14264a",-.1,.86,-.05,0,-.3).box(.22,.1,.3,"#14264a",.52,.68,.1),y.box(.52,.36,.02,"#8fe3ea",-.1,.92,0,0,-.3)},print:(g,y)=>{g.box(1.1,.5,.75,"#c78a5a",0).box(.95,.4,.66,"#eef2fa",0,.5).box(.97,.1,.68,"#5d6a88",0,.72).box(.55,.4,.04,"#fff",0,.85,-.2,0,-.25).box(.55,.02,.4,"#fff",0,.62,.42),y.box(.08,.05,.03,"#7dffc4",.34,.8,.34)},srv:(g,y)=>{g.box(.95,1.7,.8,"#26365e",0);for(let C=0;C<5;C++){g.box(.8,.22,.04,"#4d649a",0,.18+C*.29,.4);for(let U=0;U<3;U++)y.box(.06,.06,.03,U?"#7dffc4":"#37a0ff",.12+U*.1,.26+C*.29,.425)}},tel:(g,y)=>{g.cyl(.48,.48,.07,"#fff",0,.6,0,20).cyl(.06,.06,.6,"#5d6a88",0,0,0,8).cyl(.3,.34,.05,"#5d6a88",0).box(.34,.6,.06,"#14264a",0,.68,0,0,-.35),y.box(.28,.48,.02,"#ffcb55",0,.74,.035,0,-.35)},tab:(g,y)=>{g.cyl(.55,.55,.07,"#fff",0,.6,0,20).cyl(.06,.06,.6,"#5d6a88",0).cyl(.32,.36,.05,"#5d6a88",0).box(.78,.56,.06,"#14264a",0,.68,0,0,-.4),y.box(.68,.46,.02,"#ffcb55",0,.73,.035,0,-.4)}},b=(g,y,C,U=1)=>g.cyl(.24*U,.18*U,.35*U,"#e0744c",y,0,C,12).sph(.34*U,"#2f9a62",y,.65*U,C).sph(.24*U,"#48b577",y+.16*U,.92*U,C),X={resto:{f:["#e8b878","#dca565"],w:"#fff3da",t:"#d6383f",bg:["#fbdca6","#2a2540"],d:g=>{g.box(1.9,.9,.8,"#dbe1ec",-3.4,0,-3.75).box(1.9,.08,.86,"#26365e",-3.4,.9,-3.75).cyl(.28,.24,.3,"#d6383f",-3.8,.98,-3.75).cyl(.24,.2,.25,"#5d6a88",-3,.98,-3.75).box(1.5,.5,.5,"#9fb0cc",-3.4,1.75,-3.95),g.box(1.7,1.6,.4,"#8a5a3c",3.2,0,-4);for(let y=0;y<3;y++)for(let C=0;C<6;C++)g.cyl(.06,.08,.32,["#2f7a52","#8c2a40","#d9a13b"][(y+C)%3],2.55+C*.26,.12+y*.5,-3.78,8);b(g,-4.1,-.2),b(g,4.2,-2.6,.8)}},shop:{f:["#cfe3ee","#bcd6e6"],w:"#f2f8ff",t:"#4a97dd",bg:["#bfe4f2","#1b2a50"],d:g=>{for(let y of[-3.3,3.1]){g.box(1.9,.05,.05,"#5d6a88",y,1.35,-3.6).box(.05,1.35,.05,"#5d6a88",y-.9,0,-3.6).box(.05,1.35,.05,"#5d6a88",y+.9,0,-3.6);for(let C=0;C<7;C++)g.box(.07,.7,.45,["#d6383f","#ffcb55","#15936d","#4a97dd","#ff6a2b","#7a3fa0","#fff"][C],y-.72+C*.24,.62,-3.6)}b(g,4.2,-1.4)}},bur:{f:["#d9c7a8","#cdb893"],w:"#f3f7ee",t:"#15936d",bg:["#cfe8c8","#1c3038"],d:g=>{g.box(2,1.7,.4,"#f4e0c2",-3.2,0,-4);for(let y=0;y<3;y++){g.box(1.9,.05,.42,"#a56c42",-3.2,.5*y+.06,-3.98);for(let C=0;C<8;C++)g.box(.14,.34,.3,["#d6383f","#2a62c4","#ffcb55","#15936d"][(C*3+y)%4],-4+C*.2,.12+y*.5,-3.86)}g.box(1.7,1,.06,"#fff",3.1,.75,-4.15).box(1.1,.05,.07,"#2a62c4",2.95,1.4,-4.13).box(.7,.05,.07,"#d6383f",2.8,1.2,-4.13),b(g,1.7,-3.8),b(g,4.2,-2.4)}},bank:{f:["#ecdfe6","#dccbd6"],w:"#fbeff2",t:"#b5566a",bg:["#f1cdd6","#2c2040"],d:g=>{g.box(2.2,2,.3,"#9fb0cc",-3.1,0,-4.05),g.add(new ln(.8,.8,.25,24),"#c9d3e4",-3.1,1.02,-3.8,Math.PI/2).add(new Cn(.35,.05,8,20),"#ffcb55",-3.1,1.02,-3.6);for(let y=0;y<3;y++)g.box(.95,.06,.06,"#ffcb55",-3.1,.99,-3.6,0,0,y*1.047);for(let y of[2.1,4])g.cyl(.2,.24,1.9,"#fdf0f1",y,0,-3.8,14).box(.6,.15,.6,"#fdf0f1",y,0,-3.8);for(let y=0;y<3;y++)g.box(.4-.06*y,.12,.26,"#ffcb55",3.05,.12*y,-3.8);b(g,-4.2,-1.6)}}},it=["#ff6a2b","#2a62c4","#d6383f","#8a48b8","#f0a92b","#14264a"],k=null,mt=0,at={x:0,z:0,d:1,tx:0,tz:0,td:1,fit:20};function At(g,y){k&&V(k);let C=X[g],U=o(),N=new Dn,ut=new Ee;N.add(ut),N.background=t(C.bg[U?1:0]),St(N,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-6,13,8);let G=new w;G.box(10,.35,9.7,C.w,0,-.42,.07);for(let Me=0;Me<14;Me++)G.box(9.4,.07,.65,C.f[Me%2],0,-.07,-4.02+Me*.645);for(let[Me,$e]of[[-2.85,4],[2.85,4]])G.box($e,1.7,.2,C.w,Me,0,-4.45).box($e,.2,.26,C.t,Me,1.7,-4.45).box($e,.3,.24,C.t,Me,0,-4.43);G.box(.2,1.1,9.2,C.w,-4.85,0,.1).box(.26,.16,9.2,C.t,-4.85,1.1,.1),(()=>{let Me=new w;C.d(G,Me),Me.p.length&&ut.add(Me.mesh(_,0))})(),ut.add(G.mesh());let Y=Q("#ff6a2b","#ffcb55");Y.position.set(-1.7,0,-3.2);let Z=Q(C.c||{resto:"#d6383f",shop:"#4a97dd",bur:"#15936d",bank:"#26365e"}[g],0);Z.visible=!C.sans,Z.position.set(1.5,0,-3.4),ut.add(Y,Z);let Ct=new he(new Hs(.95,1.1,40),new ue({color:"#ff6a2b",transparent:!0,side:2}));Ct.rotation.x=-Math.PI/2,Ct.position.y=.03,Ct.visible=!1,ut.add(Ct);let Ht=new Ee,fe=new w;fe.box(.62,.42,.1,"#fff").add(new Ze(.3,.26,3),"#ffcb55",0,.3,.06,0,0,Math.PI).box(.66,.05,.12,"#14264a",0,-.03),Ht.add(fe.mesh(A,0)),Ht.rotation.x=-.6,Ht.visible=!1,ut.add(Ht);let De=new he(new Pe,new ue({color:"#ff6a2b"}));De.visible=!1,ut.add(De),k={s:N,g:ut,site:g,key:y,dv:{},ln:{},tech:Y,cli:Z,ring:Ct,pk:Ht,pre:De,fx:[],night:U,fresh:1},mt=0,lt(),at.tx=at.tz=at.x=at.z=0,at.td=1,at.d=n()?1:1.35}function Nt(g,y,C){let U=et(g),N=et(y);if(C)return new Ei(e(U.x,.9,U.z),e((U.x+N.x)/2,2.2,(U.z+N.z)/2),e(N.x,1.4,N.z));let ut=De=>De.t==="net"?1.5:.4,G=N.x-U.x,Y=N.z-U.z,Z=Math.hypot(G,Y)||1,Ct=-Y/Z*.18,Ht=G/Z*.18,fe=(De,Me,$e)=>e(U.x+G*De+Ct*$e,Me,U.z+Y*De+Ht*$e);return new Fs([e(U.x,ut(g),U.z),fe(.16,.1,.4),fe(.5,.07,1),fe(.84,.1,.4),e(N.x,ut(y),N.z)],!1,"catmullrom",.35)}let Vt=t("#b6ff9e"),Zt=t("#0c5c44"),bt=(g,y)=>{for(let C=0;C<g.led.count;C++)g.led.setColorAt(C,C<g.n&&Math.sin(y*9+C*2.3)>-.75?Vt:Zt);g.led.instanceColor.needsUpdate=!0};function ie(g,y){let C=new w,U=new w,N=new Ee;E[g.t](C,U,g),N.add(C.mesh()),U.p.length&&N.add(U.mesh(_,0));let ut=et(g);if(N.position.set(ut.x,0,ut.z),N.k=g.t+g.max+(g.q||"")+(g.rep||""),N.leds=[],g.t==="sw"){let Y=new Ns(new cn(.08,.06,.04),new ue,g.max),Z=new ye;for(let Ct=0;Ct<g.max;Ct++)Y.setMatrixAt(Ct,Z.makeTranslation(-.8+1.6/g.max*(Ct+.5),.55,.36)),Y.setColorAt(Ct,t("#0f7556"));Y.userData.own=1,N.add(Y),N.led=Y,N.n=0}g.t==="ap"&&!g.rep&&(N.w=[0,1,2].map(()=>{let Y=new he(new Cn(1,.025,6,40),new ue({color:"#37a0ff",transparent:!0}));return Y.userData.own=1,Y.rotation.x=Math.PI/2,Y.position.y=1.4,N.add(Y),Y})),N.bx=new Tn().setFromObject(N).expandByScalar(.1),k.g.add(N);let G=k.fresh;return N.scale.setScalar(.001),G||setTimeout(()=>i.snd("pose"),200),q(G?420:560,Y=>{G?N.scale.setScalar(Math.max(.001,Y)):(N.scale.setScalar(1),N.position.y=(1-Y)*3.5)},{wait:G?120+y*55:0,e:G?tt:Y=>Y<1/2.75?7.56*Y*Y:Y<2/2.75?7.56*(Y-=1.5/2.75)*Y+.75:Y<2.5/2.75?7.56*(Y-=2.25/2.75)*Y+.94:7.56*(Y-=2.625/2.75)*Y+.984,sh:1}).then(()=>{G||qt(ut.x,ut.z,"#fff",8)}),N}function Kt(g,y,C,U){let N=Nt(y,C,g[2]),ut=new Ee;if(ut.c=N,ut.a=g[0],ut.b=g[1],g[2]){let Y=new Pe().setFromPoints(N.getPoints(14)),Z=new hi(Y,new Xn({color:"#37a0ff",size:.13}));Z.userData.own=1,ut.add(Z)}else{let Y=new he(new as(N,30,.06,6),new os({color:it[mt++%6]}));Y.userData.own=1,ut.add(Y);let Z=Y.geometry.index.count;Y.geometry.setDrawRange(0,0),q(420,Ct=>Y.geometry.setDrawRange(0,Math.round(Z*Ct/36)*36),{wait:k.fresh?500+U*60:0})}let G=new he(new fi(.09,8,6),new ue({color:"#fff"}));return G.userData.own=1,G.visible=!n(),ut.dot=G,ut.ph=Math.random(),ut.add(G),k.g.add(ut),ut}function qt(g,y,C,U=14,N=.3){if(!(n()||!k))for(let ut=0;ut<U;ut++){let G=new he(new Gs(.1),new ue({color:C}));G.userData.own=1,G.position.set(g,N,y),G.v=e((Math.random()-.5)*3.4,1.6+Math.random()*2.4,(Math.random()-.5)*3.4),G.l=1,k.g.add(G),k.fx.push(G)}}function Gt(g,y){if(!k||n())return;let C=et(g),U=new he(new Hs(.85,1,40),new ue({color:y,transparent:!0,side:2}));U.userData.own=1,U.rotation.x=-Math.PI/2,U.position.set(C.x,.05,C.z),k.g.add(U),q(650,N=>{U.scale.setScalar(.6+N),U.material.opacity=1-N}).then(()=>z(U))}function Ft(g){if(!k||!g||g.t==="net")return;let y=et(g),C=k.tech,U=C.position.clone(),N=y.x+(y.x>3.2?-1.05:1.05),ut=y.z+.25,G=Math.hypot(N-U.x,ut-U.z);if(G<.2)return;let Y=C.id3=(C.id3||0)+1;C.rotation.y=Math.atan2(N-U.x,ut-U.z),q(Math.min(900,250+G*110),Z=>{C.id3===Y&&(C.position.set(U.x+(N-U.x)*Z,0,U.z+(ut-U.z)*Z),C.body.position.y=Math.abs(Math.sin(Z*G*3.2))*.14,Z===1&&(C.rotation.y=-.5))},{e:P})}let kt=null,se=null,Mt=null,Et=[];function gt(g){ge=!1,de(900),(!k||k.key!==g.key||k.night!==o())&&At(g.site,g.key),kt=g.net,se=g.sel,Mt=g.slots||(g.slot?[{...g.slot,id:"_slot"}]:[]);let y=0;for(let G in k.dv){let Y=kt.dev.find(Z=>Z.id===G);(!Y||k.dv[G].k!==Y.t+Y.max+(Y.q||"")+(Y.rep||""))&&(z(k.dv[G]),delete k.dv[G],lt())}for(let G of kt.dev)k.dv[G.id]||(k.dv[G.id]=ie(G,y++));let C=new Set,U=0;for(let G of g.links){let Y=G[0]+"-"+G[1];C.add(Y),k.ln[Y]||(k.ln[Y]=Kt(G,kt.dev.find(Z=>Z.id===G[0]),kt.dev.find(Z=>Z.id===G[1]),U++))}for(let G in k.ln)C.has(G)||(z(k.ln[G]),delete k.ln[G]);for(let G of kt.dev){let Y=k.dv[G.id];Y.led&&(Y.n=g.used(G.id),bt(Y,9))}k.slots=k.slots||{};for(let G of Mt)if(!k.slots[G.id]){let Y=new he(new cn(G.w||1.6,.5,G.d||.8),new ue({color:G.col||"#fff",transparent:!0,opacity:.5})),Z=et(G);Y.userData.own=1,Y.position.set(Z.x,G.d?.42:.3,Z.z),k.g.add(Y),k.slots[G.id]=Y}for(let G in k.slots)Mt.some(Y=>Y.id===G)||(z(k.slots[G]),delete k.slots[G]);k.fresh=0;let N=kt.dev.map(G=>({id:G.id,n:G.name,...g.info(G),...et(G),y:0,dz:G.t==="net"?.3:.62}));for(let G of Mt)N.push({id:G.id,n:G.n||"Emplacement vide",c:"free",...et(G),y:0,dz:.62});let ut=JSON.stringify(N)+se;if(ut!==p.q||p.kind!=="room"){p.q=ut,p.kind="room";let G=document.activeElement&&document.activeElement.dataset.d;p.innerHTML="",Et=N.map(Y=>{let Z=document.createElement("button");Z.type="button",Z.dataset.d=Y.id,Z.className="l3"+(Y.id===se?" s":"")+(Y.c?" "+Y.c:"")+(Y.t&&!Y.ic?" two":""),Y.ic&&(Z.innerHTML=Y.ic);let Ct=document.createElement("b");if(Ct.textContent=Y.n,Z.append(Ct),Y.t){let Ht=document.createElement("span");Ht.textContent=Y.t,Z.append(Ht)}return p.append(Z),G===Y.id&&Z.focus(),{e:Z,...Y}})}{let G=(g.croix||[]).join();(G!==p.k||!p.croix||p.croix.some(Y=>!Y.e.isConnected))&&(p.k=G,(p.croix||[]).forEach(Y=>Y.e.remove()),p.croix=(g.croix||[]).map(Y=>{let Z=document.createElement("button");return Z.type="button",Z.className="cx",Z.dataset.a="coupe:"+Y,Z.setAttribute("aria-label","D\xE9brancher ce c\xE2ble"),Z.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 3l10 10M13 3 3 13"/></svg>',p.append(Z),{e:Z,k:Y}}))}if(se){let G=et(kt.dev.find(Y=>Y.id===se));k.ring.position.set(G.x,.03,G.z)}k.ring.visible=!!se}async function F(g,y,C){if(!k||n())return;let U=k,N=U.pk;N.visible=!0;for(let G=0;G+1<g.length;G++){let Y=U.ln[g[G]+"-"+g[G+1]]||U.ln[g[G+1]+"-"+g[G]];if(!Y)break;i.snd("saut");let Z=Y.a!==g[G];if(await q(C,Ct=>{let Ht=Y.c.getPoint(Z?1-Ct:Ct);N.position.set(Ht.x,Math.max(Ht.y,.3)+.35+Math.sin(Ct*Math.PI)*.35,Ht.z)},{e:Ct=>Ct}),U!==k)return}let ut=kt.dev.find(G=>G.id===g[g.length-1]);if(g.length<2&&ut){let G=et(ut);await q(250,Y=>N.position.set(G.x,.8+Y*.8,G.z))}ut&&U===k&&(y?Gt(ut,"#15b884"):(qt(N.position.x,N.position.z,"#ff4d5a",12,N.position.y),await q(260,G=>{N.scale.setScalar(1-G*.99)}))),N.visible=!1,N.scale.setScalar(1)}let dt=[[6.6,5.6],[7.8,6.4],[9.2,7.4],[10.4,8.4]],Tt=[["#b7bfcc","#adb6c4"],["#e8b878","#dca565"],["#c9d6ea","#bccbe2"],["#f3dfc2","#ead2af"]],Bt=["#dfe4ec","#fff3da","#eef4ff","#ffffff"],zt=["#8a93a6","#37a0ab","#2a62c4","#ff6a2b"],jt=(g,y,C,U,N,ut,G,Y=0)=>g.add(new Cn(y,C,8,20),U,N,ut,G,Y),ne=(g,y="#26365e")=>{g.box(.7,.8,.7,"#f4f7fb").box(.8,.07,.8,y,0,.8)},Ae={r1:{p:(g,y)=>[-g/2+1.35,-y/2+.6],f:(g,y)=>{g.box(2,.1,.8,"#c78a5a",0,.75);for(let C of[-.9,.9])g.box(.1,.75,.7,"#8a5a3c",C);g.box(.6,.5,.6,"#d6383f",.5,.2).box(1.9,.95,.06,"#a56c42",0,1.1,-.36),[["#ff6a2b",-.7],["#2a62c4",-.4],["#ffcb55",-.1],["#15936d",.2],["#d6383f",.5],["#26365e",.8]].forEach(([C,U],N)=>g.box(.07,.4+N%3*.12,.05,C,U,1.3,-.31).box(.18,.1,.05,"#5d6a88",U,1.68+N%3*.06,-.31)),jt(g,.17,.05,"#2a62c4",-.55,.9,.1,Math.PI/2),jt(g,.17,.05,"#ff6a2b",-.1,.9,.15,Math.PI/2)}},r2:{p:(g,y)=>[g/2-1.3,-y/2+.55],f:(g,y)=>{for(let C of[-.95,.95])g.box(.08,2.1,.55,"#5d6a88",C);for(let C=0;C<4;C++)g.box(1.9,.07,.55,"#9fb0cc",0,.15+C*.6);for(let C=0;C<3;C++)g.box(.5,.16,.4,["#15936d","#2a62c4","#26365e"][C],-.55+C*.02,.22+C*.6).box(.5,.16,.4,["#15936d","#15936d","#2a62c4"][C],-.55,.4+C*.6);for(let C=0;C<3;C++)for(let U=0;U<2;U++)g.cyl(.17,.17,.3,["#ff6a2b","#ffcb55","#d6383f","#8a48b8","#37a0ab","#2a62c4"][C*2+U],.2+U*.42,.22+C*.6,0,14)}},r3:{p:(g,y)=>[0,-y/2+.16],f:(g,y,C)=>{g.box(2.5,.8,.06,"#1b2a50",0,1.72);let U=document.createElement("canvas");U.width=512,U.height=160;let N=U.getContext("2d");N.font='800 116px Gabarito,"Trebuchet MS",sans-serif',N.textAlign="center",N.textBaseline="middle",N.shadowColor="#ff6a2b",N.shadowBlur=26,N.fillStyle="#ffd9c7",N.fillText("TopoLab",256,86),N.fillText("TopoLab",256,86);let ut=new ui(U);ut.colorSpace=Ce;let G=new he(new wi(2.4,.75),new ue({map:ut,transparent:!0}));G.userData.own=1,G.position.set(0,2.12,.05),C.add(G)}},s1:{p:(g,y)=>[-g/2+.75,.55],r:Math.PI/2,f:g=>{g.box(2.1,.4,.85,"#37a0ab",0,.12).box(2.1,.55,.22,"#2f8f9b",0,.5,-.34).box(.22,.35,.85,"#2f8f9b",-1,.45).box(.22,.35,.85,"#2f8f9b",1,.45).box(.42,.36,.14,"#ffcb55",-.55,.55,-.12,.2,-.25).box(.42,.36,.14,"#ff6a2b",.5,.55,-.12,-.2,-.25)}},s2:{p:(g,y)=>[g/2-.75,-.35],r:-Math.PI/2,f:(g,y)=>{g.box(1.1,.85,.65,"#f4f7fb").box(1.2,.07,.75,"#8a5a3c",0,.85).box(.5,.62,.42,"#d6383f",-.2,.92).box(.36,.1,.1,"#26365e",-.2,1.2,.24).cyl(.07,.06,.14,"#fff",-.2,.93,.28,12).cyl(.07,.06,.14,"#fff",.25,.93,.1,12).cyl(.07,.06,.14,"#ffcb55",.42,.93,.1,12),y.box(.1,.06,.03,"#7dffc4",-.32,1.42,.22)}},b1:{p:(g,y)=>[-g/2+3.15,-y/2+.6],f:(g,y)=>{g.box(.95,1.85,.8,"#26365e");for(let C=0;C<5;C++){g.box(.82,.24,.05,C%2?"#15936d":"#4d649a",0,.18+C*.32,.4);for(let U=0;U<4;U++)y.box(.06,.06,.03,U%2?"#7dffc4":"#37a0ff",-.05+U*.1,.27+C*.32,.43)}}},b2:{p:(g,y)=>[-1.85,1.55],f:(g,y)=>{Pt(g,"#f4e0c2"),g.box(.6,.42,.05,"#14264a",-.3,.8,-.12).box(.6,.42,.05,"#14264a",.36,.8,-.12).box(.6,.04,.2,"#e8edf6",0,.64,.2).cyl(.24,.2,.1,"#2a62c4",0,.42,.8,14).cyl(.04,.04,.4,"#5d6a88",0,0,.8,8).box(.46,.5,.08,"#2a62c4",0,.5,1.02),y.box(.52,.34,.02,"#8fe3ea",-.3,.84,-.085).box(.52,.34,.02,"#ffd9c7",.36,.84,-.085)}},b3:{p:(g,y)=>[1.95,-y/2+.16],f:(g,y)=>{g.box(1.75,1.05,.08,"#14264a",0,1.1),y.box(1.62,.92,.02,"#1d4fa8",0,1.165,.045);for(let C=0;C<6;C++)y.box(.14,.18+[.3,.12,.45,.26,.5,.38][C],.02,C===4?"#ff6a2b":"#8fe3ea",-.6+C*.22,1.24,.06);y.box(.22,.22,.02,"#7dffc4",.62,1.75,.06)}},k1:{p:(g,y)=>[2.35,1.5],f:g=>{g.cyl(.95,.95,.09,"#fff",0,.68,0,26).cyl(.1,.1,.68,"#5d6a88").cyl(.5,.55,.06,"#5d6a88");for(let y=0;y<4;y++){let C=y*Math.PI/2+.5,U=Math.cos(C)*1.3,N=Math.sin(C)*1.3;g.cyl(.26,.22,.1,["#ff6a2b","#2a62c4","#15936d","#ffcb55"][y],U,.42,N,14).cyl(.05,.05,.42,"#5d6a88",U,0,N,8)}g.box(.4,.02,.3,"#8fd6dc",.2,.77,.1,.4).box(.3,.02,.4,"#ffd9c7",-.3,.77,-.2,.2)}},k2:{p:(g,y)=>[-g/2+4.3,-y/2+.6],f:(g,y)=>{g.box(.95,1.85,.8,"#1d3a6e");for(let C=0;C<5;C++){g.box(.82,.24,.05,"#ff6a2b",0,.18+C*.32,.4);for(let U=0;U<4;U++)y.box(.06,.06,.03,"#fff3c2",-.05+U*.1,.27+C*.32,.43)}}},k3:{p:(g,y)=>[-.1,y/2-1.05],f:(g,y)=>{ne(g,"#ff6a2b"),g.box(1.05,.26,.45,"#ffcb55",0,1.1).cyl(.1,.2,.25,"#e6a52d",0,.87);for(let C=0;C<6;C++)y.box(.09,.08,.03,"#fff",-.38+C*.15,1.18,.23)}},h1:{p:(g,y)=>[g/2-.75,y/2-.8],f:(g,y)=>{ne(g,"#4b2a86"),g.box(.5,.2,.35,"#1a1140",0,.9);for(let C of[-.15,.15])g.cyl(.02,.02,.28,"#1a1140",C,1.1,-.08,6);y.box(.08,.08,.03,"#ff4d5a",-.1,.96,.18).box(.08,.08,.03,"#ff4d5a",.1,.96,.18)}},h2:{p:(g,y)=>[g/2-1.75,y/2-.8],f:g=>{ne(g,"#4b2a86"),jt(g,.17,.045,"#ffcb55",0,1.1,0),g.cyl(.035,.035,.4,"#ffcb55",.17,1.1,0,8),g.box(.34,.24,.05,"#fff",-.08,1.28,.02,.3)}},h3:{p:(g,y)=>[g/2-2.75,y/2-.8],f:g=>{ne(g,"#4b2a86"),g.cyl(.3,.05,.5,"#ffcb55",0,.9,0,6).cyl(.3,.3,.08,"#e6a52d",0,1.38,0,6).box(.1,.3,.1,"#fff",0,1.05,.2)}}},Wt=null,me={malo:["#ff6a2b",1.2,.75],ines:["#2a62c4",-.75,.85],sacha:["#15936d",.35,-1.15]};function Ne(g,y){let C=Wt.obj[g];if(!C||Wt.o[g])return;let U=new w,N=new w,ut=new Ee;C.f(U,N,ut),ut.add(U.mesh()),N.p.length&&ut.add(N.mesh(_,0));let[G,Y]=C.p(Wt.W,Wt.D);ut.position.set(G,0,Y),ut.rotation.y=C.r||0,Wt.g.add(ut),Wt.o[g]=ut,lt(),y&&(ut.visible=!1,at.tx=G*.75,at.tz=Y*.7,at.td=.62,de(4200),setTimeout(()=>{!Wt||!ut.parent||(ut.visible=!0,setTimeout(()=>i.snd("pose"),210),q(620,Z=>{ut.position.y=(1-Z)*3.6},{e:Z=>Z<1/2.75?7.56*Z*Z:Z<2/2.75?7.56*(Z-=1.5/2.75)*Z+.75:Z<2.5/2.75?7.56*(Z-=2.25/2.75)*Z+.94:7.56*(Z-=2.625/2.75)*Z+.984,sh:1}).then(()=>{Wt&&hn(Wt,G,Y)}))},n()?0:700),setTimeout(()=>{Oe==="local"&&(at.tx=at.tz=0,at.td=1)},n()?0:2700))}function hn(g,y,C){if(!n())for(let U=0;U<14;U++){let N=new he(new Gs(.1),new ue({color:["#ffcb55","#ff6a2b","#fff"][U%3]}));N.userData.own=1,N.position.set(y,.3,C),N.v=e((Math.random()-.5)*3.4,1.8+Math.random()*2.4,(Math.random()-.5)*3.4),N.l=1,g.g.add(N),g.fx.push(N)}}let Xs=(g,y)=>{g.fx=g.fx.filter(C=>(C.v.y-=9*y,C.position.addScaledVector(C.v,y),C.rotation.x+=y*8,C.l-=y*1.5,C.scale.setScalar(Math.max(.01,C.l)),C.l<=0?(z(C),!1):!0))};function ca(g){Wt&&V(Wt);let y=o(),[C,U]=dt[g.lvl],N=g.lvl,ut=new Dn,G=new Ee;ut.add(G),ut.background=t(y?"#1b2a50":["#cfdbe6","#fbdca6","#cfe0fb","#ffe0c9"][N]),St(ut,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-5,13,8);let Y=new w,Z=new w;Y.box(C+.5,.35,U+.5,Bt[N],0,-.42);let Ct=Math.round(U/.6);for(let Se=0;Se<Ct;Se++)Y.box(C,.07,U/Ct,Tt[N][Se%2],0,-.07,-U/2+U/Ct*(Se+.5));if(Y.box(C+.4,2.75,.2,Bt[N],0,0,-U/2-.1).box(C+.46,.2,.27,zt[N],0,2.75,-U/2-.1).box(C+.4,.26,.24,zt[N],0,0,-U/2-.09).box(.2,1.7,U,Bt[N],-C/2-.1,0,0).box(.27,.16,U,zt[N],-C/2-.1,1.7,0),N===0)for(let Se=0;Se<7;Se++)Y.box(2.5,.02,.06,"#9aa5b8",0,.35+Se*.32,-U/2+.02);if(N===1&&(Y.box(1.3,1,.06,"#fff",2,1.35,-U/2+.02),Z.box(1.1,.8,.05,y?"#31437a":"#bfe9f5",2,1.45,-U/2+.05)),N>1){let Se=y?"#31437a":"#bfe9f5";for(let Ge of N===2?[-.1]:[-C/2+1.5,.1,C/2-1.5])Y.box(1.5,.75,.06,"#fff",Ge,N===2?1.75:1.85,-U/2+.01),Z.box(1.36,.6,.05,Se,Ge,N===2?1.83:1.93,-U/2+.03)}N===0&&Y.box(.7,.55,.6,"#c78a5a",2.5,0,1.9,.3).box(.55,.45,.5,"#d99b68",2.4,.55,1.9,-.2).box(.6,.5,.5,"#c78a5a",1.75,0,2.15,-.15),N>0&&(b(Y,-C/2+.6,-U/2+2.2,1.1),b(Y,C/2-.5,1.3,.9)),N>2&&Y.cyl(1.5,1.5,.03,"#ffd9c7",-.1,.005,U/2-1.1,26);let Ht=new w,fe=new w;Pt(Ht,"#fff"),Ht.box(.62,.04,.4,"#5d6a88",0,.65).box(.62,.42,.04,"#5d6a88",0,.68,-.2,0,-.2).cyl(.22,.18,.1,"#ff6a2b",0,.42,.85,14).cyl(.04,.04,.42,"#5d6a88",0,0,.85,8),fe.box(.54,.34,.02,"#8fe3ea",0,.73,-.175,0,-.2);let De=new Ee;De.add(Ht.mesh(),fe.mesh(_,0)),De.position.set(.35,0,-.35),G.add(Y.mesh(),De),Z.p.length&&G.add(Z.mesh(_,0));let Me=Q("#ff6a2b","#ffcb55");Me.position.set(-.7,0,-.6),Me.rotation.y=.5,G.add(Me);let $e=g.team.map(Se=>{let Ge=me[Se],Zn=Q(Ge[0],Se==="ines"?"#fff":"#ffcb55");return Zn.position.set(Ge[1],0,Ge[2]),G.add(Zn),Zn});Wt={s:ut,g:G,W:C,D:U,lvl:N,o:{},gens:[Me,...$e],fx:[],night:y,team:g.team.join()},lt()}let qn=!1;v.addEventListener("webglcontextlost",g=>{g.preventDefault(),qn=!0}),v.addEventListener("webglcontextrestored",()=>{qn=!1,_n=0,lt()});let Ri=0,xn=null,Oe="",_n=1,vn=1,us=0,fs=e(0,0,0);function R(){if(!xn)return;let g=xn.clientWidth,y=xn.clientHeight;g&&y&&(g!==_n||y!==vn)&&(_n=g,vn=y,a.setSize(g,y,!1),u.aspect=g/y,u.updateProjectionMatrix())}let K=1.03,rt=.05;function ot(){let g=Math.tan(u.fov*Math.PI/360),y=Oe==="local"&&Wt,C=(y?y.W/2+.35:4.75)/(g*u.aspect)+(y?y.D*.28:2.6),U=(y?y.D/2+(y.air||.9):5.3)/g+.8;at.fit=Math.max(C,U),Oe==="room"&&k&&k.site==="atelier"&&(at.fit*=.83);let N=at.fit*at.d;u.position.set(at.x+Math.sin(rt)*Math.cos(K)*N,Math.sin(K)*N+.2,at.z-.15+Math.cos(rt)*Math.cos(K)*N),u.lookAt(at.x,.2,at.z-.15)}function st(){let g=Math.tan(u.fov*Math.PI/360),y=Math.max(22,4.1/(g*u.aspect))*Lt;u.position.set(yt+1.6,3.4+2.6*Lt,y),u.lookAt(yt,3.6+(Lt-1),0)}let Ut=(g,y,C)=>(fs.set(g,y,C).project(u),{x:(fs.x+1)/2*_n,y:(1-fs.y)/2*vn}),Ot={n:0,s:0,prev:0,off:0,hold:40};function Yt(g){if(Ot.off||d||g>250||g<1||Ot.hold-- >0||(Ot.s+=g,++Ot.n<50))return;let y=Ot.s/Ot.n;if(Ot.n=Ot.s=0,Ot.prev&&y>Ot.prev*.9)m=Math.min(1,m/.8),Ot.off=1,l("topolab-qualite",m);else if(y>21&&f*m>1.05)Ot.prev=y,m*=.8,Ot.hold=12,l("topolab-qualite",m);else{Ot.prev=0,Ot.hold=240;return}x(),_n=0}let Xt=jl({minuit:()=>r,S:w,ft:Q,U:Pt,N:jt,H:St,m:A,f:_,dt:b,calme:n,nuit:o,b:q,X:P,Nt:vt});Object.assign(X,Xt.pieces),Object.assign(E,Xt.appareils);let Qt=0,Jt=0,$t=0,ge=!1,de=(g=2500)=>{Qt=Math.max(Qt,performance.now()+g)};function Le(g){requestAnimationFrame(Le);let y=g<Qt||B.length>0||He.size>0,C=g-$t;if($t=g,!y&&g-Jt<(d?48:31)||y&&g-Jt<14)return;if(!B.length&&!He.size&&i.cache&&i.cache()){if(ge){Jt=g,us=g;return}ge=!0}else ge=!1;Jt=g,Ri++,y&&Yt(C);let U=Math.min(.05,(g-us)/1e3||0);if(us=g,D=g/1e3,B.length){let G=B;B=[];for(let Y of G){let Z=Math.max(0,Math.min(1,(g-Y.s)/Y.d));g>=Y.s&&Y.f(Z===1?1:Y.e(Z)),Y.sh&&(Z===1||!d&&Ri%5===0)&&lt(),Z<1?B.push(Y):Y.r()}}if(qn||!xn||!xn.isConnected||document.hidden||window.__pause)return;R();let N=n(),ut=N?1:1-Math.pow(8e-4,U);if(Oe==="city"){ve||(_t+=ct*U,ct*=Math.pow(.02,U));let G=Math.min(13,u.aspect*4.6);if(_t=Math.max(Math.min(G-2.4,13),Math.min(Math.max(28.4-G,13),_t)),yt+=(_t-yt)*ut,st(),!N){nt.anim&&nt.anim(D,U),nt.tram&&(nt.tram.position.x=D*3.2%78-34,nt.car.position.x=44-D*4.4%64,nt.car.rotation.y=Math.PI);for(let Y of nt.ppl)Y.position.x+=Y.v*U,(Y.position.x>31||Y.position.x<-6)&&(Y.v*=-1,Y.rotation.y*=-1),Y.body.position.y=Math.abs(Math.sin(D*6+Y.id))*.07;(nt.cl||[]).forEach((Y,Z)=>{Y.position.x+=U*(.12+Z*.03),Y.position.x>44&&(Y.position.x=-18)})}nt.mark.visible=I>0,I>0&&(nt.mark.position.set(xt[I],Math.min(T===2?9.4:8.3,O(I)+1.25)+(N?0:Math.abs(Math.sin(D*2.6))*.4),.6),nt.mark.rotation.y=N?0:Math.sin(D*1.6)*.5);for(let Y of Et){let Z=Ut(Y.x,-.1,3.4);Y.e.style.transform=`translate(${Z.x}px,${Math.min(Z.y,vn-54)}px) translate(-50%,0)`}a.render(nt.s,u)}else if(Oe==="local"&&Wt)at.x+=(at.tx-at.x)*ut*.7,at.z+=(at.tz-at.z)*ut*.7,at.d+=(at.td-at.d)*ut*.45,ot(),N||Wt.gens.forEach((G,Y)=>{G.body.position.y=Wt.joy>D?Math.abs(Math.sin(D*9+Y))*.4:Math.abs(Math.sin(D*2+Y*1.7))*.03,G.rotation.y=.4+Math.sin(D*.6+Y*2)*.6}),Xs(Wt,U),a.render(Wt.s,u);else if(Oe==="room"&&k){if(at.x+=(at.tx-at.x)*ut,at.z+=(at.tz-at.z)*ut,at.d+=(at.td-at.d)*ut*.6,ot(),!N){k.ring.scale.setScalar(1+Math.sin(D*6)*.06),k.cli.body.position.y=k.joy>D?Math.abs(Math.sin(D*9))*.5:Math.sin(D*2.2)*.015,k.cli.rotation.y=Math.sin(D*.7)*.35,k.joy>D&&(k.tech.body.position.y=Math.abs(Math.cos(D*9))*.5);for(let Z in k.ln){let Ct=k.ln[Z],Ht=(D*.35+Ct.ph)%1;Ct.dot.position.copy(Ct.c.getPoint(Ht)),Ct.dot.position.y+=.05}for(let Z in k.dv){let Ct=k.dv[Z];Ct.led&&Ri%6===0&&bt(Ct,D),Ct.w&&Ct.w.forEach((Ht,fe)=>{let De=(D*.5+fe/3)%1;Ht.scale.setScalar(.35+De*1.1),Ht.material.opacity=1-De}),Z==="net"&&(Ct.position.y=Math.sin(D*1.4)*.08)}Object.values(k.slots||{}).forEach(Z=>Z.material.opacity=.4+Math.sin(D*4)*.2),k.fx=k.fx.filter(Z=>(Z.v.y-=9*U,Z.position.addScaledVector(Z.v,U),Z.rotation.x+=U*8,Z.l-=U*1.5,Z.scale.setScalar(Math.max(.01,Z.l)),Z.l<=0?(z(Z),!1):!0))}let G=[];for(let Z of Et){Z.w=Z.w||Z.e.offsetWidth,Z.h=Z.h||Z.e.offsetHeight;let Ct=Ut(Z.x,Z.id==="net"?1.05:0,Z.z+Z.dz);Z.p=Ct}let Y=[...Et].sort((Z,Ct)=>Z.z-Ct.z||Z.x-Ct.x);Y.forEach((Z,Ct)=>Z.rk=Ct&&Y[Ct-1].z===Z.z?Y[Ct-1].rk+1:0);for(let Z of Y.sort((Ct,Ht)=>Ct.z-Ht.z||Ct.rk%2-Ht.rk%2||Ct.x-Ht.x)){let Ct=Z.p.y;for(let Ht of G)Math.abs(Ht.x-Z.p.x)<(Ht.w+Z.w)/2-3&&Ct<Ht.y+Ht.h&&Ct+Z.h>Ht.y&&(Ct=Ht.y+Ht.h+2);Z.oy=(Z.oy??Ct)+(Ct-(Z.oy??Ct))*(N?1:.25),Math.abs(Ct-Z.oy)>40&&(Z.oy=Ct),G.push({x:Z.p.x,y:Ct,w:Z.w,h:Z.h}),Z.tf=`translate3d(${(Z.p.x-Z.w/2).toFixed(1)}px,${Z.oy.toFixed(1)}px,0)`,Z.tf!==Z.of&&(Z.e.style.transform=Z.of=Z.tf)}for(let Z of p.croix||[]){let Ct=k.ln[Z.k];if(Ct){let Ht=Ct.c.getPoint(.5),fe=Ut(Ht.x,Ht.y+.1,Ht.z);Z.e.style.transform=`translate(${fe.x-19}px,${fe.y-19}px)`}}k.gh&&(k.gh.material.opacity=.35+Math.sin(D*5)*.3),a.render(k.s,u)}}let un=(g,y)=>{let C=kt.dev.find(G=>G.id===g);if(!C)return;let U=et(C),N=gs(y),ut=N&&N!==g&&!N.startsWith("_slot")?(G=>e(G.x,0,G.z))(et(kt.dev.find(G=>G.id===N))):di(y);k.pre.geometry.dispose(),k.pre.geometry=new as(new Ei(e(U.x,.5,U.z),e((U.x+ut.x)/2,1.1,(U.z+ut.z)/2),e(ut.x,N&&N!==g?.45:.2,ut.z)),14,.06,6),k.pre.visible=!0,Et.forEach(G=>G.e.classList.toggle("s",G.id===g||G.id===N))};function be(g,y){if(k&&k.gh&&(z(k.gh),k.gh=null),!g||!k||!kt)return;de(9e3);let C=kt.dev.find(ut=>ut.id===g),U=kt.dev.find(ut=>ut.id===y);if(!C||!U)return;let N=new he(new as(Nt(C,U),30,.1,6),new ue({color:"#ff6a2b",transparent:!0,opacity:.6}));N.userData.own=1,k.g.add(N),k.gh=N}function te(g,y){ge=!1,y!=="room"&&p.croix&&(p.croix.forEach(C=>C.e.remove()),p.croix=null,p.k=""),de(3e3),xn=g,Oe=y,g.append(v,p),_n=vn=0,v.style.touchAction=y==="city"?"pan-y":"none",R()}let He=new Map,ve=0,le=null,ds=0,Yn=new na,ps=new wn(e(0,1,0),0),Ie=g=>{let y=v.getBoundingClientRect();return{x:g.clientX-y.left,y:g.clientY-y.top}},yn=g=>(Yn.setFromCamera(new It(g.x/_n*2-1,1-g.y/vn*2),u),Yn),di=g=>yn(g).ray.intersectPlane(ps,e(0,0,0))||e(0,0,0),Je=()=>vn/(2*at.fit*at.d*Math.tan(u.fov*Math.PI/360)),ms=new H;function gs(g){if(Oe!=="room")return null;let y=null,C=1e9,U=yn(g).ray;for(let N in k.dv){let ut=U.intersectBox(k.dv[N].bx,ms);if(ut){let G=ut.distanceTo(U.origin);G<C&&(C=G,y=N)}}if(y)return y;if(Mt){for(let N of Mt)if(N.w){let ut=et(N),G=di(g);if(Math.abs(G.x-ut.x)<N.w/2+.1&&Math.abs(G.z-ut.z)<N.d/2+.1)return N.id}}for(let N of Et)if(N.p&&Math.abs(g.x-N.p.x)<N.w/2+6&&g.y>N.oy-5&&g.y<N.oy+N.h+7)return N.id;C=Math.max(44,Je()*.75);for(let N of Et){let ut=Ut(N.x,N.id==="net"?1.6:.45,N.z),G=Math.hypot(ut.x-g.x,ut.y-g.y);G<C&&(C=G,y=N.id)}return y}function qs(g){let y=null,C=Math.max(16,Je()*.16);for(let U in k.ln){let N=k.ln[U];if(N.dot&&!N.children[0].isPoints)for(let ut=2;ut<=18;ut++){let G=N.c.getPoint(ut/20),Y=Ut(G.x,G.y,G.z),Z=Math.hypot(Y.x-g.x,Y.y-g.y);Z<C&&(C=Z,y=U)}}return y}v.addEventListener("pointerdown",g=>{de();try{v.setPointerCapture(g.pointerId)}catch{}let y=Ie(g);if(He.set(g.pointerId,y),Oe==="city")ve=1,ct=0,le={p:y,x:_t,m:0,lx:y.x,t:g.timeStamp};else{let C=He.size===1?gs(y):null;if(le={p:y,m:0,id:C,x:at.tx,z:at.tz,w:di(y)},He.size===2){let[U,N]=[...He.values()];ds=Math.hypot(U.x-N.x,U.y-N.y),le={m:1,d:at.td},k&&(k.pre.visible=!1)}}}),v.addEventListener("pointermove",g=>{if(!He.size&&Oe==="room"&&g.pointerType==="mouse"){let U=i.depart&&i.depart();U?(de(500),un(U,Ie(g))):k.pre.visible&&(k.pre.visible=!1);return}if(!He.has(g.pointerId)||!le)return;let y=Ie(g);if(He.set(g.pointerId,y),He.size===2&&Oe!=="city"){let[U,N]=[...He.values()];at.td=Math.max(.35,Math.min(1.25,le.d*ds/Math.max(20,Math.hypot(U.x-N.x,U.y-N.y))));return}if(!le.p||(Math.hypot(y.x-le.p.x,y.y-le.p.y)>9&&(le.m=1),!le.m))return;if(Oe==="city"){let U=44*Math.tan(u.fov*Math.PI/360)/vn;_t=le.x-(y.x-le.p.x)*U;let N=(g.timeStamp-le.t)/1e3;N>0&&(ct=ct*.6-(y.x-le.lx)*U/N*.4),le.lx=y.x,le.t=g.timeStamp;return}if(le.id&&!le.id.startsWith("_slot")&&i.canDrag())return un(le.id,y);let C=2*at.fit*at.d*Math.tan(u.fov*Math.PI/360)/vn;at.tx=Math.max(-4.5,Math.min(4.5,le.x-(y.x-le.p.x)*C)),at.tz=Math.max(-4.5,Math.min(4.5,le.z-(y.y-le.p.y)*C/Math.sin(K)))});let Xo=g=>{if(de(),!He.delete(g.pointerId))return;let y=le,C=Ie(g);if(ve=0,He.size){le=null;return}if(le=null,k&&(k.pre.visible=!1),!y||!y.p||g.type==="pointercancel")return;if(Oe==="city"){if(!y.m){let N=yn(C).intersectObjects(nt.G.map(ut=>ut.hit))[0];N&&i.site(N.object.userData.i)}return}if(y.m){if(y.id&&i.canDrag()){let N=gs(C);if(N===y.id)return i.tap(y.id);N&&N!==y.id&&!N.startsWith("_slot")&&!y.id.startsWith("_slot")&&i.join(y.id,N),Et.forEach(ut=>ut.e.classList.toggle("s",ut.id===se))}return}if(y.id)return i.tap(y.id);if(Oe!=="room")return;let U=qs(C);i.cable(U)};v.addEventListener("pointerup",Xo),v.addEventListener("pointercancel",Xo),v.addEventListener("wheel",g=>{de(900),Oe!=="city"?(g.preventDefault(),at.td=Math.max(.35,Math.min(1.25,at.td*(1+Math.sign(g.deltaY)*.1)))):Math.abs(g.deltaX)>Math.abs(g.deltaY)&&(g.preventDefault(),_t+=g.deltaX*.02)},{passive:!1}),requestAnimationFrame(Le),$(0),M=W(0),a.compile(nt.s,u);let Ql=()=>{let g=new Dn;St(g,{left:-1,right:1,top:1,bottom:-1,near:1,far:2},!1);let y=new cn(1,1,1),C=new oe(new Float32Array(72).fill(1),3);y.setAttribute("color",C);let U=[A,_,new os,new ue,new ue({transparent:!0,side:2}),new ue({transparent:!0})];for(let ut of U){let G=new he(y,ut);G.receiveShadow=G.castShadow=ut===A,g.add(G)}let N=new Ns(y,new ue,1);N.setColorAt(0,t("#fff")),g.add(N,new hi(y,new Xn({size:.1}))),a.compile(g,u),g.userData.sun.dispose(),N.dispose(),y.dispose()};setTimeout(()=>{try{Ql()}catch{}},1600);let qo=0;return{leger(g){if(g===void 0)return d;d=g,l("topolab-leger",g?"1":"0"),g||(m=1,Ot={n:0,s:0,prev:0,off:0,hold:40},l("topolab-qualite",1)),x(),_n=0,ge=!1},mem:()=>({...a.info.memory}),perdre:()=>{let g=a.getContext().getExtension("WEBGL_lose_context");g.loseContext(),setTimeout(()=>g.restoreContext(),400)},info:()=>({...a.info.render,dpr:a.getPixelRatio()}),mount:te,sync:gt,fly:F,walk:g=>Ft(kt&&kt.dev.find(y=>y.id===g)),dark:o,nuit:g=>{s=!!g},city(g,y){let C=!qo;T=y.monde||1,r=!!y.minuit;let U=W(y.lvl);qo=1,U!==M&&($(y.lvl),M=U),I=y.next,p.kind="city",p.q="",p.innerHTML="",Et=y.labels.map((N,ut)=>{let G=document.createElement("button");G.type="button",G.className="l3 c",G.dataset.a=N.a;let Y=document.createElement("b"),Z=document.createElement("span");return Y.textContent=N.n,Z.textContent=N.t,G.append(Y,Z),G.onfocus=()=>{de(1200),_t=xt[ut],ct=0},p.append(G),{e:G,x:xt[ut]}}),te(g,"city"),y.go!=null&&(_t=y.go===1?3.2:xt[y.go],C&&!n()&&(yt=26,Lt=1.25,q(1900,N=>Lt=1.25-.25*N,{e:P})))},zoom(g){return q(520,y=>{Lt=1-.5*y,_t=xt[g]},{e:P}).then(()=>setTimeout(()=>Lt=1,400))},pointe:g=>{let y=v.getBoundingClientRect(),C=N=>[N.x+y.left,N.y+y.top];if(g.includes("-")){let N=k.ln[g];if(!N)return null;let ut=N.c.getPoint(.5);return C(Ut(ut.x,ut.y+.1,ut.z))}let U=Et.find(N=>N.id===g);return U?C(Ut(U.x,U.id==="net"?1.6:.45,U.z)):null},fantome:be,local(g,y){let C=y.team.join(),U=(y.monde||1)+"|"+(y.serveurs||[]).join();(!Wt||Wt.lvl!==y.lvl||Wt.night!==o()||Wt.team!==C||Wt.cle!==U||y.neuf==="lvl")&&(y.monde===2?(Wt&&V(Wt),Wt=Xt.salle(y),lt()):ca(y),Wt.cle=U,Wt.obj=y.monde===2?Xt.objets:Ae);for(let N in Wt.o)(!y.a.includes(N)||N===y.neuf)&&(z(Wt.o[N]),delete Wt.o[N]);if(p.innerHTML="",p.q="",p.kind="local",Et=[],at.tx=at.tz=0,at.td=1,te(g,"local"),n()||(at.d=1.3,at.x=at.z=0),y.neuf==="lvl"&&!n())y.a.forEach((N,ut)=>{Ne(N);let G=Wt.o[N];G&&(G.scale.setScalar(.001),q(420,Y=>G.scale.setScalar(Math.max(.001,Y)),{wait:500+ut*130,e:tt,sh:1}))}),Wt.joy=D+4,de(4500);else{for(let N of y.a)N!==y.neuf&&Ne(N);y.neuf&&(Ne(y.neuf,1),Wt.joy=D+3.5)}},async transforme(g){if(!nt)return;de(5e3),_t=0,ct=0;let y=nt.G[0];n()||(await new Promise(U=>setTimeout(U,700)),i.snd("boum"),await q(750,U=>{y.scale.y=Math.max(.01,1-U),y.position.x=Math.sin(U*40)*.06},{e:P,sh:1})),$(g),M=W(g);let C=nt.G[0];n()||(C.scale.y=.01,i.snd("gagne"),await q(1e3,U=>C.scale.y=Math.max(.01,U),{e:tt,sh:1})),C.scale.y=1,lt()},rise(){let g=nt&&nt.G[0];g&&(_t=0,q(900,y=>g.scale.y=Math.max(.01,y),{e:tt,sh:1}).then(()=>g.scale.y=1))},depart:()=>0,view(g){de(900),g==="0"?(at.tx=at.tz=0,at.td=1):at.td=Math.max(.35,Math.min(1.25,at.td*(g==="+"?.75:1.33)))},joy(){de(3200),k&&(k.joy=D+3)},fusee:()=>nt&&nt.fusee&&(de(4e3),nt.fusee(yt)),signe:(g,y)=>{let C=kt&&kt.dev.find(U=>U.id===g);C&&(de(1500),Gt(C,y?"#15b884":"#ff4d5a"),y||qt(et(C).x,et(C).z,"#ff4d5a",8,.6))},kind:()=>Oe,loco:()=>Wt&&{lvl:Wt.lvl,o:Object.keys(Wt.o)},pos:g=>{let y=Et.find(N=>N.id===g),C=Ut(y.x,y.id==="net"?1.6:.5,y.z),U=v.getBoundingClientRect();return[C.x+U.left,C.y+U.top]},rc:at,cam:()=>[_t,yt]}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
