(()=>{var hh=0,ec=1,fh=2;var oo=1,uh=2,Hn=3,li=0,ln=1,Gn=2;var ri=0,as=1,tc=2,nc=3,ic=4,dh=5,bi=100,ph=101,mh=102,sc=103,rc=104,gh=200,xh=201,_h=202,yh=203,$o=204,Ko=205,vh=206,bh=207,Mh=208,Sh=209,wh=210,Eh=211,Ah=212,Th=213,Ch=214,Rh=0,Ph=1,Lh=2,Tr=3,Ih=4,Dh=5,Uh=6,Nh=7,ka=0,Oh=1,Fh=2,oi=0,Bh=1,zh=2,kh=3,Vh=4,Hh=5,Gh=6;var Dl=300,hs=301,fs=302,jo=303,Qo=304,ao=306,ea=1e3,wn=1001,ta=1002,nn=1003,oc=1004;var mo=1005;var gn=1006,Wh=1007;var Ds=1008;var ai=1009,Xh=1010,qh=1011,Va=1012,Ul=1013,ii=1014,si=1015,Us=1016,Nl=1017,Ol=1018,Si=1020,Yh=1021,En=1023,Zh=1024,Jh=1025,wi=1026,us=1027,$h=1028,Fl=1029,Kh=1030,Bl=1031,zl=1033,go=33776,xo=33777,_o=33778,yo=33779,ac=35840,cc=35841,lc=35842,hc=35843,kl=36196,fc=37492,uc=37496,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,yc=37814,vc=37815,bc=37816,Mc=37817,Sc=37818,wc=37819,Ec=37820,Ac=37821,vo=36492,Tc=36494,Cc=36495,jh=36283,Rc=36284,Pc=36285,Lc=36286;var Cr=2300,Rr=2301,bo=2302,Ic=2400,Dc=2401,Uc=2402;var Vl=3e3,Ei=3001,Qh=3200,ef=3201,Hl=0,tf=1,xn="",wt="srgb",Xn="srgb-linear",Ha="display-p3",co="display-p3-linear",Pr="linear",Pt="srgb",Lr="rec709",Ir="p3";var ki=7680;var Nc=519,nf=512,sf=513,rf=514,Gl=515,of=516,af=517,cf=518,lf=519,Oc=35044;var Fc="300 es",na=1035,Wn=2e3,Dr=2001,hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mo=Math.PI/180,ia=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function hf(i,e){return(i%e+e)%e}function So(i,e,t){return(1-t)*i+t*e}function Bc(i){return(i&i-1)===0&&i!==0}function sa(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ms(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ft=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],x=n[8],v=s[0],p=s[3],f=s[6],E=s[1],y=s[4],A=s[7],W=s[2],V=s[5],O=s[8];return r[0]=a*v+o*E+c*W,r[3]=a*p+o*y+c*V,r[6]=a*f+o*A+c*O,r[1]=l*v+h*E+u*W,r[4]=l*p+h*y+u*V,r[7]=l*f+h*A+u*O,r[2]=d*v+m*E+x*W,r[5]=d*p+m*y+x*V,r[8]=d*f+m*A+x*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,m=l*r-a*c,x=t*u+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wo.makeScale(e,t)),this}rotate(e){return this.premultiply(wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wo=new ft;function Wl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ff(){let i=Ur("canvas");return i.style.display="block",i}var zc={};function Rs(i){i in zc||(zc[i]=!0,console.warn(i))}var kc=new ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vc=new ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),js={[Xn]:{transfer:Pr,primaries:Lr,toReference:i=>i,fromReference:i=>i},[wt]:{transfer:Pt,primaries:Lr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[co]:{transfer:Pr,primaries:Ir,toReference:i=>i.applyMatrix3(Vc),fromReference:i=>i.applyMatrix3(kc)},[Ha]:{transfer:Pt,primaries:Ir,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Vc),fromReference:i=>i.applyMatrix3(kc).convertLinearToSRGB()}},uf=new Set([Xn,co]),bt={enabled:!0,_workingColorSpace:Xn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!uf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=js[e].toReference,s=js[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return js[i].primaries},getTransfer:function(i){return i===xn?Pr:js[i].transfer}};function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,Nr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=Ur("canvas")),Vi.width=e.width,Vi.height=e.height;let n=Vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},df=0,Or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=_s(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pf=0,_n=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wn,s=wn,r=gn,a=Ds,o=En,c=ai,l=i.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=_s(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ei?wt:xn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ea:e.x=e.x-Math.floor(e.x);break;case wn:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ea:e.y=e.y-Math.floor(e.y);break;case wn:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===wt?Ei:Vl}set encoding(e){Rs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ei?wt:xn}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Dl;_n.DEFAULT_ANISOTROPY=1;var qt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],x=c[9],v=c[2],p=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,A=(m+1)/2,W=(f+1)/2,V=(h+d)/4,O=(u+v)/4,re=(x+p)/4;return y>A&&y>W?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=V/n,r=O/n):A>W?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=V/s,r=re/s):W<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),n=O/r,s=re/r),this.set(n,s,r,t),this}let E=Math.sqrt((p-x)*(p-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(p-x)/E,this.y=(u-v)/E,this.z=(d-h)/E,this.w=Math.acos((l+m+f-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);let s={width:e,height:t,depth:1};n.encoding!==void 0&&(Rs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ei?wt:xn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Or(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fr=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oa=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],m=r[a+1],x=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=x,e[t+3]=v;return}if(u!==v||c!==d||l!==m||h!==x){let p=1-o,f=c*d+l*m+h*x+u*v,E=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let W=Math.sqrt(y),V=Math.atan2(W,f*E);p=Math.sin(p*V)/W,o=Math.sin(o*V)/W}let A=o*E;if(c=c*p+d*A,l=l*p+m*A,h=h*p+x*A,u=u*p+v*A,p===1-o){let W=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=W,l*=W,h*=W,u*=W}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],m=r[a+2],x=r[a+3];return e[t]=o*x+h*u+c*m-l*d,e[t+1]=c*x+h*d+l*u-o*m,e[t+2]=l*x+h*m+o*d-c*u,e[t+3]=h*x-o*u-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u-d*m*x;break;case"YXZ":this._x=d*h*u+l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u+d*m*x;break;case"ZXY":this._x=d*h*u-l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u-d*m*x;break;case"ZYX":this._x=d*h*u-l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u+d*m*x;break;case"YZX":this._x=d*h*u+l*m*x,this._y=l*m*u+d*h*x,this._z=l*h*x-d*m*u,this._w=l*h*u-d*m*x;break;case"XZY":this._x=d*h*u-l*m*x,this._y=l*m*u-d*h*x,this._z=l*h*x+d*m*u,this._w=l*h*u+d*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new $,Hc=new Un,An=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),er.subVectors(this.max,Ss),Hi.subVectors(e.a,Ss),Gi.subVectors(e.b,Ss),Wi.subVectors(e.c,Ss),jn.subVectors(Gi,Hi),Qn.subVectors(Wi,Gi),gi.subVectors(Hi,Wi);let t=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-gi.z,gi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,gi.z,0,-gi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-gi.y,gi.x,0];return!Co(t,Hi,Gi,Wi,er)||(t=[1,0,0,0,1,0,0,0,1],!Co(t,Hi,Gi,Wi,er))?!1:(tr.crossVectors(jn,Qn),t=[tr.x,tr.y,tr.z],Co(t,Hi,Gi,Wi,er))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fn=[new $,new $,new $,new $,new $,new $,new $,new $],vn=new $,Qs=new An,Hi=new $,Gi=new $,Wi=new $,jn=new $,Qn=new $,gi=new $,Ss=new $,er=new $,tr=new $,xi=new $;function Co(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xi.fromArray(i,r);let o=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),c=e.dot(xi),l=t.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var mf=new An,ws=new $,Ro=new $,fi=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Ro)),this.expandByPoint(ws.copy(e.center).sub(Ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new $,Po=new $,nr=new $,ei=new $,Lo=new $,ir=new $,Io=new $,Ns=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Po.copy(e).add(t).multiplyScalar(.5),nr.copy(t).sub(e).normalize(),ei.copy(this.origin).sub(Po);let r=e.distanceTo(t)*.5,a=-this.direction.dot(nr),o=ei.dot(this.direction),c=-ei.dot(nr),l=ei.lengthSq(),h=Math.abs(1-a*a),u,d,m,x;if(h>0)if(u=a*c-o,d=a*o-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,m=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Po).addScaledVector(nr,d),m}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){Lo.subVectors(t,e),ir.subVectors(n,e),Io.crossVectors(Lo,ir);let a=this.direction.dot(Io),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,e);let c=o*this.direction.dot(ir.crossVectors(ei,ir));if(c<0)return null;let l=o*this.direction.dot(Lo.cross(ei));if(l<0||c+l>a)return null;let h=-o*ei.dot(Io);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,s,r,a,o,c,l,h,u,d,m,x,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,m,x,v,p)}set(e,t,n,s,r,a,o,c,l,h,u,d,m,x,v,p){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=m,f[7]=x,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Xi.setFromMatrixColumn(e,0).length(),r=1/Xi.setFromMatrixColumn(e,1).length(),a=1/Xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,m=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+x*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=x+m*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,m=c*u,x=l*h,v=l*u;t[0]=d+v*o,t[4]=x*o-m,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-x,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,m=c*u,x=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,m=a*u,x=o*h,v=o*u;t[0]=c*h,t[4]=x*l-m,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=m*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,m=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=x*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*u+x,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,m=a*l,x=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=m*u-x,t[2]=x*u-m,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gf,e,xf)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ti.crossVectors(n,hn),ti.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ti.crossVectors(n,hn)),ti.normalize(),sr.crossVectors(hn,ti),s[0]=ti.x,s[4]=sr.x,s[8]=hn.x,s[1]=ti.y,s[5]=sr.y,s[9]=hn.y,s[2]=ti.z,s[6]=sr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],x=n[2],v=n[6],p=n[10],f=n[14],E=n[3],y=n[7],A=n[11],W=n[15],V=s[0],O=s[4],re=s[8],T=s[12],I=s[1],ee=s[5],me=s[9],Re=s[13],X=s[2],se=s[6],ue=s[10],Ae=s[14],we=s[3],C=s[7],Z=s[11],U=s[15];return r[0]=a*V+o*I+c*X+l*we,r[4]=a*O+o*ee+c*se+l*C,r[8]=a*re+o*me+c*ue+l*Z,r[12]=a*T+o*Re+c*Ae+l*U,r[1]=h*V+u*I+d*X+m*we,r[5]=h*O+u*ee+d*se+m*C,r[9]=h*re+u*me+d*ue+m*Z,r[13]=h*T+u*Re+d*Ae+m*U,r[2]=x*V+v*I+p*X+f*we,r[6]=x*O+v*ee+p*se+f*C,r[10]=x*re+v*me+p*ue+f*Z,r[14]=x*T+v*Re+p*Ae+f*U,r[3]=E*V+y*I+A*X+W*we,r[7]=E*O+y*ee+A*se+W*C,r[11]=E*re+y*me+A*ue+W*Z,r[15]=E*T+y*Re+A*Ae+W*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],m=e[14],x=e[3],v=e[7],p=e[11],f=e[15];return x*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*m-n*c*m)+v*(+t*c*m-t*l*d+r*a*d-s*a*m+s*l*h-r*c*h)+p*(+t*l*u-t*o*m-r*a*u+n*a*m+r*o*h-n*l*h)+f*(-s*o*h-t*c*u+t*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],m=e[11],x=e[12],v=e[13],p=e[14],f=e[15],E=u*p*l-v*d*l+v*c*m-o*p*m-u*c*f+o*d*f,y=x*d*l-h*p*l-x*c*m+a*p*m+h*c*f-a*d*f,A=h*v*l-x*u*l+x*o*m-a*v*m-h*o*f+a*u*f,W=x*u*c-h*v*c-x*o*d+a*v*d+h*o*p-a*u*p,V=t*E+n*y+s*A+r*W;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/V;return e[0]=E*O,e[1]=(v*d*r-u*p*r-v*s*m+n*p*m+u*s*f-n*d*f)*O,e[2]=(o*p*r-v*c*r+v*s*l-n*p*l-o*s*f+n*c*f)*O,e[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*m-n*c*m)*O,e[4]=y*O,e[5]=(h*p*r-x*d*r+x*s*m-t*p*m-h*s*f+t*d*f)*O,e[6]=(x*c*r-a*p*r-x*s*l+t*p*l+a*s*f-t*c*f)*O,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*m+t*c*m)*O,e[8]=A*O,e[9]=(x*u*r-h*v*r-x*n*m+t*v*m+h*n*f-t*u*f)*O,e[10]=(a*v*r-x*o*r+x*n*l-t*v*l-a*n*f+t*o*f)*O,e[11]=(h*o*r-a*u*r-h*n*l+t*u*l+a*n*m-t*o*m)*O,e[12]=W*O,e[13]=(h*v*s-x*u*s+x*n*d-t*v*d-h*n*p+t*u*p)*O,e[14]=(x*o*s-a*v*s-x*n*c+t*v*c+a*n*p-t*o*p)*O,e[15]=(a*u*s-h*o*s+h*n*c-t*u*c-a*n*d+t*o*d)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,m=r*h,x=r*u,v=a*h,p=a*u,f=o*u,E=c*l,y=c*h,A=c*u,W=n.x,V=n.y,O=n.z;return s[0]=(1-(v+f))*W,s[1]=(m+A)*W,s[2]=(x-y)*W,s[3]=0,s[4]=(m-A)*V,s[5]=(1-(d+f))*V,s[6]=(p+E)*V,s[7]=0,s[8]=(x+y)*O,s[9]=(p-E)*O,s[10]=(1-(d+v))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Xi.set(s[0],s[1],s[2]).length(),a=Xi.set(s[4],s[5],s[6]).length(),o=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let l=1/r,h=1/a,u=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Wn){let c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(o===Wn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Dr)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn){let c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*l,m=(n+s)*h,x,v;if(o===Wn)x=(a+r)*u,v=-2*u;else if(o===Dr)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xi=new $,bn=new Et,gf=new $(0,0,0),xf=new $(1,1,1),ti=new $,sr=new $,hn=new $,Gc=new Et,Wc=new Un,ds=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_f=0,Xc=new $,qi=new Un,zn=new Et,rr=new $,Es=new $,yf=new $,vf=new Un,qc=new $(1,0,0),Yc=new $(0,1,0),Zc=new $(0,0,1),bf={type:"added"},Mf={type:"removed"},jt=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new ds,n=new Un,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new ft}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.multiply(qi),this}rotateOnWorldAxis(e,t){return qi.setFromAxisAngle(e,t),this.quaternion.premultiply(qi),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(Zc,e)}translateOnAxis(e,t){return Xc.copy(e).applyQuaternion(this.quaternion),this.position.add(Xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(Zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rr.copy(e):rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Es,rr,this.up):zn.lookAt(rr,Es,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(zn),this.quaternion.premultiply(qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(bf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,yf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};jt.DEFAULT_UP=new $(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new $,kn=new $,Do=new $,Vn=new $,Yi=new $,Zi=new $,Jc=new $,Uo=new $,No=new $,Oo=new $,or=!1,is=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),kn.subVectors(n,t),Do.subVectors(e,t);let a=Mn.dot(Mn),o=Mn.dot(kn),c=Mn.dot(Do),l=kn.dot(kn),h=kn.dot(Do),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-o*h)*d,x=(a*h-o*c)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getUV(e,t,n,s,r,a,o,c){return or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),or=!0),this.getInterpolation(e,t,n,s,r,a,o,c)}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(a,Vn.y),c.addScaledVector(o,Vn.z),c)}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),kn.subVectors(e,t),Mn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Mn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return or===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),or=!0),i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Yi.subVectors(s,n),Zi.subVectors(r,n),Uo.subVectors(e,n);let c=Yi.dot(Uo),l=Zi.dot(Uo);if(c<=0&&l<=0)return t.copy(n);No.subVectors(e,s);let h=Yi.dot(No),u=Zi.dot(No);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Yi,a);Oo.subVectors(e,r);let m=Yi.dot(Oo),x=Zi.dot(Oo);if(x>=0&&m<=x)return t.copy(r);let v=m*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Zi,o);let p=h*x-m*u;if(p<=0&&u-h>=0&&m-x>=0)return Jc.subVectors(r,s),o=(u-h)/(u-h+(m-x)),t.copy(s).addScaledVector(Jc,o);let f=1/(p+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(Yi,a).addScaledVector(Zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Fo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ut=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=hf(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Fo(a,r,e+1/3),this.g=Fo(a,r,e),this.b=Fo(a,r,e-1/3)}return bt.toWorkingColorSpace(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=Xl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return bt.fromWorkingColorSpace($t.copy(this),e),Math.round(Kt($t.r*255,0,255))*65536+Math.round(Kt($t.g*255,0,255))*256+Math.round(Kt($t.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.fromWorkingColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=wt){bt.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ni),this.setHSL(ni.h+e,ni.s+t,ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ni),e.getHSL(ar);let n=So(ni.h,ar.h,t),s=So(ni.s,ar.s,t),r=So(ni.l,ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new ut;ut.NAMES=Xl;var Sf=0,ui=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=as,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Ko,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$o&&(n.blendSrc=this.blendSrc),this.blendDst!==Ko&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ot=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Bt=new $,cr=new Ue,un=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Oc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ms(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=cn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ms(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ms(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ms(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ms(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),n=cn(n,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oc&&(e.usage=this.usage),e}};var Br=class extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}};var wf=0,mn=new Et,Bo=new jt,Ji=new $,fn=new An,As=new An,Xt=new $,At=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wl(e)?zr:Br)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Bo.lookAt(e),Bo.updateMatrix(),this.applyMatrix4(Bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){let t=[];for(let n=0,s=e.length;n<s;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new rt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(fn.min,As.min),fn.expandByPoint(Xt),Xt.addVectors(fn.max,As.max),fn.expandByPoint(Xt)):(fn.expandByPoint(As.min),fn.expandByPoint(As.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Xt.fromBufferAttribute(o,l),c&&(Ji.fromBufferAttribute(e,l),Xt.add(Ji)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let I=0;I<o;I++)l[I]=new $,h[I]=new $;let u=new $,d=new $,m=new $,x=new Ue,v=new Ue,p=new Ue,f=new $,E=new $;function y(I,ee,me){u.fromArray(s,I*3),d.fromArray(s,ee*3),m.fromArray(s,me*3),x.fromArray(a,I*2),v.fromArray(a,ee*2),p.fromArray(a,me*2),d.sub(u),m.sub(u),v.sub(x),p.sub(x);let Re=1/(v.x*p.y-p.x*v.y);isFinite(Re)&&(f.copy(d).multiplyScalar(p.y).addScaledVector(m,-v.y).multiplyScalar(Re),E.copy(m).multiplyScalar(v.x).addScaledVector(d,-p.x).multiplyScalar(Re),l[I].add(f),l[ee].add(f),l[me].add(f),h[I].add(E),h[ee].add(E),h[me].add(E))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let I=0,ee=A.length;I<ee;++I){let me=A[I],Re=me.start,X=me.count;for(let se=Re,ue=Re+X;se<ue;se+=3)y(n[se+0],n[se+1],n[se+2])}let W=new $,V=new $,O=new $,re=new $;function T(I){O.fromArray(r,I*3),re.copy(O);let ee=l[I];W.copy(ee),W.sub(O.multiplyScalar(O.dot(ee))).normalize(),V.crossVectors(re,ee);let Re=V.dot(h[I])<0?-1:1;c[I*4]=W.x,c[I*4+1]=W.y,c[I*4+2]=W.z,c[I*4+3]=Re}for(let I=0,ee=A.length;I<ee;++I){let me=A[I],Re=me.start,X=me.count;for(let se=Re,ue=Re+X;se<ue;se+=3)T(n[se+0]),T(n[se+1]),T(n[se+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,h=new $,u=new $;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),m=0,x=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*h;for(let f=0;f<h;f++)d[x++]=l[m++]}return new un(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=e(d,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new Et,_i=new Ns,lr=new fi,Kc=new $,$i=new $,Ki=new $,ji=new $,zo=new $,hr=new $,fr=new Ue,ur=new Ue,dr=new Ue,jc=new $,Qc=new $,el=new $,pr=new $,mr=new $,lt=class extends jt{constructor(e=new At,t=new ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(zo.fromBufferAttribute(u,e),a?hr.addScaledVector(zo,h):hr.addScaledVector(zo.sub(t),h))}t.add(hr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(lr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(lr,Kc)===null||_i.origin.distanceToSquared(Kc)>(e.far-e.near)**2))&&($c.copy(r).invert(),_i.copy(e.ray).applyMatrix4($c),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],f=a[p.materialIndex],E=Math.max(p.start,m.start),y=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,W=y;A<W;A+=3){let V=o.getX(A),O=o.getX(A+1),re=o.getX(A+2);s=gr(this,f,e,n,l,h,u,V,O,re),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=x,f=v;p<f;p+=3){let E=o.getX(p),y=o.getX(p+1),A=o.getX(p+2);s=gr(this,a,e,n,l,h,u,E,y,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let p=d[x],f=a[p.materialIndex],E=Math.max(p.start,m.start),y=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let A=E,W=y;A<W;A+=3){let V=A,O=A+1,re=A+2;s=gr(this,f,e,n,l,h,u,V,O,re),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=x,f=v;p<f;p+=3){let E=p,y=p+1,A=p+2;s=gr(this,a,e,n,l,h,u,E,y,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Ef(i,e,t,n,s,r,a,o){let c;if(e.side===ln?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===li,o),c===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(mr);return l<t.near||l>t.far?null:{distance:l,point:mr.clone(),object:i}}function gr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,$i),i.getVertexPosition(c,Ki),i.getVertexPosition(l,ji);let h=Ef(i,e,t,n,$i,Ki,ji,pr);if(h){s&&(fr.fromBufferAttribute(s,o),ur.fromBufferAttribute(s,c),dr.fromBufferAttribute(s,l),h.uv=is.getInterpolation(pr,$i,Ki,ji,fr,ur,dr,new Ue)),r&&(fr.fromBufferAttribute(r,o),ur.fromBufferAttribute(r,c),dr.fromBufferAttribute(r,l),h.uv1=is.getInterpolation(pr,$i,Ki,ji,fr,ur,dr,new Ue),h.uv2=h.uv1),a&&(jc.fromBufferAttribute(a,o),Qc.fromBufferAttribute(a,c),el.fromBufferAttribute(a,l),h.normal=is.getInterpolation(pr,$i,Ki,ji,jc,Qc,el,new $),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new $,materialIndex:0};is.getNormal($i,Ki,ji,u.normal),h.face=u}return h}var zt=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,m=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function x(v,p,f,E,y,A,W,V,O,re,T){let I=A/O,ee=W/re,me=A/2,Re=W/2,X=V/2,se=O+1,ue=re+1,Ae=0,we=0,C=new $;for(let Z=0;Z<ue;Z++){let U=Z*ee-Re;for(let H=0;H<se;H++){let k=H*I-me;C[v]=k*E,C[p]=U*y,C[f]=X,l.push(C.x,C.y,C.z),C[v]=0,C[p]=0,C[f]=V>0?1:-1,h.push(C.x,C.y,C.z),u.push(H/O),u.push(1-Z/re),Ae+=1}}for(let Z=0;Z<re;Z++)for(let U=0;U<O;U++){let H=d+U+se*Z,k=d+U+se*(Z+1),_=d+(U+1)+se*(Z+1),R=d+(U+1)+se*Z;c.push(H,k,R),c.push(k,_,R),we+=6}o.addGroup(m,we,T),m+=we,d+=Ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ps(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=ps(i[t]);for(let s in n)e[s]=n[s]}return e}function Af(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ql(i){return i.getRenderTarget()===null?i.outputColorSpace:bt.workingColorSpace}var Tf={clone:ps,merge:tn},Cf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cf,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=Af(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},kr=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},sn=class extends kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qi=-90,es=1,aa=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Qi,es,e,t);s.layers=this.layers,this.add(s);let r=new sn(Qi,es,e,t);r.layers=this.layers,this.add(r);let a=new sn(Qi,es,e,t);a.layers=this.layers,this.add(a);let o=new sn(Qi,es,e,t);o.layers=this.layers,this.add(o);let c=new sn(Qi,es,e,t);c.layers=this.layers,this.add(c);let l=new sn(Qi,es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Vr=class extends _n{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:hs,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(Rs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ei?wt:xn),this.texture=new Vr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zt(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ri});r.uniforms.tEquirect.value=t;let a=new lt(s,r),o=t.minFilter;return t.minFilter===Ds&&(t.minFilter=gn),new aa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ko=new $,Pf=new $,Lf=new ft,Sn=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ko.subVectors(n,t).cross(Pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Lf.getNormalMatrix(e),s=this.coplanarPoint(ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yi=new fi,xr=new $,Fs=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],m=s[8],x=s[9],v=s[10],p=s[11],f=s[12],E=s[13],y=s[14],A=s[15];if(n[0].setComponents(c-r,d-l,p-m,A-f).normalize(),n[1].setComponents(c+r,d+l,p+m,A+f).normalize(),n[2].setComponents(c+a,d+h,p+x,A+E).normalize(),n[3].setComponents(c-a,d-h,p-x,A-E).normalize(),n[4].setComponents(c-o,d-u,p-v,A-y).normalize(),t===Wn)n[5].setComponents(c+o,d+u,p+v,A+y).normalize();else if(t===Dr)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xr.x=s.normal.x>0?e.max.x:e.min.x,xr.y=s.normal.y>0?e.max.y:e.min.y,xr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yl(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function If(i,e){let t=e.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,m=u.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,u,d),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,u){let d=h.array,m=h._updateRange,x=h.updateRanges;if(i.bindBuffer(u,l),m.count===-1&&x.length===0&&i.bufferSubData(u,0,d),x.length!==0){for(let v=0,p=x.length;v<p;v++){let f=x[v];t?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(t?i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):i.bufferSubData(u,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Ai=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,m=[],x=[],v=[],p=[];for(let f=0;f<h;f++){let E=f*d-a;for(let y=0;y<l;y++){let A=y*u-r;x.push(A,-E,0),v.push(0,0,1),p.push(y/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<o;E++){let y=E+l*f,A=E+l*(f+1),W=E+1+l*(f+1),V=E+1+l*f;m.push(y,A,V),m.push(A,W,V)}this.setIndex(m),this.setAttribute("position",new rt(x,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uf=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ff=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vf=`#ifdef USE_BATCHING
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
#endif`,Hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,Yf=`#ifdef USE_BUMPMAP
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,nu=`#define PI 3.141592653589793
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
} // validated`,iu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,su=`vec3 transformedNormal = objectNormal;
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
#endif`,ru=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,au=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lu="gl_FragColor = linearToOutputTexel( gl_FragColor );",hu=`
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
}`,fu=`#ifdef USE_ENVMAP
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
#endif`,uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,du=`#ifdef USE_ENVMAP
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
#endif`,pu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mu=`#ifdef USE_ENVMAP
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
#endif`,gu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vu=`#ifdef USE_GRADIENTMAP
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
}`,bu=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Mu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Su=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eu=`uniform bool receiveShadow;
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
#endif`,Au=`#ifdef USE_ENVMAP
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
#endif`,Tu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ru=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lu=`PhysicalMaterial material;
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
#endif`,Iu=`struct PhysicalMaterial {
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
}`,Du=`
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
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ou=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,zu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ku=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gu=`#if defined( USE_POINTS_UV )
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
#endif`,Wu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yu=`#ifdef USE_MORPHNORMALS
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
#endif`,Zu=`#ifdef USE_MORPHTARGETS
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
#endif`,Ju=`#ifdef USE_MORPHTARGETS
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
#endif`,$u=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ku=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ju=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ed=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,td=`#ifdef USE_NORMALMAP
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
#endif`,nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,id=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,od=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ad=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ld=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xd=`float getShadowMask() {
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
}`,_d=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yd=`#ifdef USE_SKINNING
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
#endif`,vd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bd=`#ifdef USE_SKINNING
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
#endif`,Md=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ed=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ad=`#ifdef USE_TRANSMISSION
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
#endif`,Td=`#ifdef USE_TRANSMISSION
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
#endif`,Cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ld=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Id=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dd=`uniform sampler2D t2D;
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
}`,Ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bd=`#include <common>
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
}`,zd=`#if DEPTH_PACKING == 3200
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
}`,kd=`#define DISTANCE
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
}`,Vd=`#define DISTANCE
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wd=`uniform float scale;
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
}`,Xd=`uniform vec3 diffuse;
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
}`,qd=`#include <common>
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
}`,Yd=`uniform vec3 diffuse;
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
}`,Zd=`#define LAMBERT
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
}`,Jd=`#define LAMBERT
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
}`,$d=`#define MATCAP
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
}`,Kd=`#define MATCAP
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
}`,jd=`#define NORMAL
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
}`,Qd=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,o0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,f0=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Df,alphahash_pars_fragment:Uf,alphamap_fragment:Nf,alphamap_pars_fragment:Of,alphatest_fragment:Ff,alphatest_pars_fragment:Bf,aomap_fragment:zf,aomap_pars_fragment:kf,batching_pars_vertex:Vf,batching_vertex:Hf,begin_vertex:Gf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:Yf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:$f,clipping_planes_vertex:Kf,color_fragment:jf,color_pars_fragment:Qf,color_pars_vertex:eu,color_vertex:tu,common:nu,cube_uv_reflection_fragment:iu,defaultnormal_vertex:su,displacementmap_pars_vertex:ru,displacementmap_vertex:ou,emissivemap_fragment:au,emissivemap_pars_fragment:cu,colorspace_fragment:lu,colorspace_pars_fragment:hu,envmap_fragment:fu,envmap_common_pars_fragment:uu,envmap_pars_fragment:du,envmap_pars_vertex:pu,envmap_physical_pars_fragment:Au,envmap_vertex:mu,fog_vertex:gu,fog_pars_vertex:xu,fog_fragment:_u,fog_pars_fragment:yu,gradientmap_pars_fragment:vu,lightmap_fragment:bu,lightmap_pars_fragment:Mu,lights_lambert_fragment:Su,lights_lambert_pars_fragment:wu,lights_pars_begin:Eu,lights_toon_fragment:Tu,lights_toon_pars_fragment:Cu,lights_phong_fragment:Ru,lights_phong_pars_fragment:Pu,lights_physical_fragment:Lu,lights_physical_pars_fragment:Iu,lights_fragment_begin:Du,lights_fragment_maps:Uu,lights_fragment_end:Nu,logdepthbuf_fragment:Ou,logdepthbuf_pars_fragment:Fu,logdepthbuf_pars_vertex:Bu,logdepthbuf_vertex:zu,map_fragment:ku,map_pars_fragment:Vu,map_particle_fragment:Hu,map_particle_pars_fragment:Gu,metalnessmap_fragment:Wu,metalnessmap_pars_fragment:Xu,morphcolor_vertex:qu,morphnormal_vertex:Yu,morphtarget_pars_vertex:Zu,morphtarget_vertex:Ju,normal_fragment_begin:$u,normal_fragment_maps:Ku,normal_pars_fragment:ju,normal_pars_vertex:Qu,normal_vertex:ed,normalmap_pars_fragment:td,clearcoat_normal_fragment_begin:nd,clearcoat_normal_fragment_maps:id,clearcoat_pars_fragment:sd,iridescence_pars_fragment:rd,opaque_fragment:od,packing:ad,premultiplied_alpha_fragment:cd,project_vertex:ld,dithering_fragment:hd,dithering_pars_fragment:fd,roughnessmap_fragment:ud,roughnessmap_pars_fragment:dd,shadowmap_pars_fragment:pd,shadowmap_pars_vertex:md,shadowmap_vertex:gd,shadowmask_pars_fragment:xd,skinbase_vertex:_d,skinning_pars_vertex:yd,skinning_vertex:vd,skinnormal_vertex:bd,specularmap_fragment:Md,specularmap_pars_fragment:Sd,tonemapping_fragment:wd,tonemapping_pars_fragment:Ed,transmission_fragment:Ad,transmission_pars_fragment:Td,uv_pars_fragment:Cd,uv_pars_vertex:Rd,uv_vertex:Pd,worldpos_vertex:Ld,background_vert:Id,background_frag:Dd,backgroundCube_vert:Ud,backgroundCube_frag:Nd,cube_vert:Od,cube_frag:Fd,depth_vert:Bd,depth_frag:zd,distanceRGBA_vert:kd,distanceRGBA_frag:Vd,equirect_vert:Hd,equirect_frag:Gd,linedashed_vert:Wd,linedashed_frag:Xd,meshbasic_vert:qd,meshbasic_frag:Yd,meshlambert_vert:Zd,meshlambert_frag:Jd,meshmatcap_vert:$d,meshmatcap_frag:Kd,meshnormal_vert:jd,meshnormal_frag:Qd,meshphong_vert:e0,meshphong_frag:t0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:o0,points_frag:a0,shadow_vert:c0,shadow_frag:l0,sprite_vert:h0,sprite_frag:f0},Fe={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Dn={basic:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ut(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:tn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:tn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:tn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ut(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:tn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:tn([Fe.points,Fe.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:tn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:tn([Fe.common,Fe.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:tn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:tn([Fe.sprite,Fe.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:tn([Fe.common,Fe.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:tn([Fe.lights,Fe.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Dn.physical={uniforms:tn([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var _r={r:0,b:0,g:0};function u0(i,e,t,n,s,r,a){let o=new ut(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function x(p,f){let E=!1,y=f.isScene===!0?f.background:null;y&&y.isTexture&&(y=(f.backgroundBlurriness>0?t:e).get(y)),y===null?v(o,c):y&&y.isColor&&(v(y,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ao)?(h===void 0&&(h=new lt(new zt(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ps(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(W,V,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=bt.getTransfer(y.colorSpace)!==Pt,(u!==y||d!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new lt(new Ai(2,2),new Yn({name:"BackgroundMaterial",uniforms:ps(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=bt.getTransfer(y.colorSpace)!==Pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,f){p.getRGB(_r,ql(i)),n.buffers.color.setClear(_r.r,_r.g,_r.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(p,f=1){o.set(p),c=f,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,v(o,c)},render:x}}function d0(i,e,t,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function u(X,se,ue,Ae,we){let C=!1;if(a){let Z=v(Ae,ue,se);l!==Z&&(l=Z,m(l.object)),C=f(X,Ae,ue,we),C&&E(X,Ae,ue,we)}else{let Z=se.wireframe===!0;(l.geometry!==Ae.id||l.program!==ue.id||l.wireframe!==Z)&&(l.geometry=Ae.id,l.program=ue.id,l.wireframe=Z,C=!0)}we!==null&&t.update(we,i.ELEMENT_ARRAY_BUFFER),(C||h)&&(h=!1,re(X,se,ue,Ae),we!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(we).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(X){return n.isWebGL2?i.bindVertexArray(X):r.bindVertexArrayOES(X)}function x(X){return n.isWebGL2?i.deleteVertexArray(X):r.deleteVertexArrayOES(X)}function v(X,se,ue){let Ae=ue.wireframe===!0,we=o[X.id];we===void 0&&(we={},o[X.id]=we);let C=we[se.id];C===void 0&&(C={},we[se.id]=C);let Z=C[Ae];return Z===void 0&&(Z=p(d()),C[Ae]=Z),Z}function p(X){let se=[],ue=[],Ae=[];for(let we=0;we<s;we++)se[we]=0,ue[we]=0,Ae[we]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:se,enabledAttributes:ue,attributeDivisors:Ae,object:X,attributes:{},index:null}}function f(X,se,ue,Ae){let we=l.attributes,C=se.attributes,Z=0,U=ue.getAttributes();for(let H in U)if(U[H].location>=0){let _=we[H],R=C[H];if(R===void 0&&(H==="instanceMatrix"&&X.instanceMatrix&&(R=X.instanceMatrix),H==="instanceColor"&&X.instanceColor&&(R=X.instanceColor)),_===void 0||_.attribute!==R||R&&_.data!==R.data)return!0;Z++}return l.attributesNum!==Z||l.index!==Ae}function E(X,se,ue,Ae){let we={},C=se.attributes,Z=0,U=ue.getAttributes();for(let H in U)if(U[H].location>=0){let _=C[H];_===void 0&&(H==="instanceMatrix"&&X.instanceMatrix&&(_=X.instanceMatrix),H==="instanceColor"&&X.instanceColor&&(_=X.instanceColor));let R={};R.attribute=_,_&&_.data&&(R.data=_.data),we[H]=R,Z++}l.attributes=we,l.attributesNum=Z,l.index=Ae}function y(){let X=l.newAttributes;for(let se=0,ue=X.length;se<ue;se++)X[se]=0}function A(X){W(X,0)}function W(X,se){let ue=l.newAttributes,Ae=l.enabledAttributes,we=l.attributeDivisors;ue[X]=1,Ae[X]===0&&(i.enableVertexAttribArray(X),Ae[X]=1),we[X]!==se&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](X,se),we[X]=se)}function V(){let X=l.newAttributes,se=l.enabledAttributes;for(let ue=0,Ae=se.length;ue<Ae;ue++)se[ue]!==X[ue]&&(i.disableVertexAttribArray(ue),se[ue]=0)}function O(X,se,ue,Ae,we,C,Z){Z===!0?i.vertexAttribIPointer(X,se,ue,we,C):i.vertexAttribPointer(X,se,ue,Ae,we,C)}function re(X,se,ue,Ae){if(n.isWebGL2===!1&&(X.isInstancedMesh||Ae.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let we=Ae.attributes,C=ue.getAttributes(),Z=se.defaultAttributeValues;for(let U in C){let H=C[U];if(H.location>=0){let k=we[U];if(k===void 0&&(U==="instanceMatrix"&&X.instanceMatrix&&(k=X.instanceMatrix),U==="instanceColor"&&X.instanceColor&&(k=X.instanceColor)),k!==void 0){let _=k.normalized,R=k.itemSize,w=t.get(k);if(w===void 0)continue;let N=w.buffer,G=w.type,j=w.bytesPerElement,q=n.isWebGL2===!0&&(G===i.INT||G===i.UNSIGNED_INT||k.gpuType===Ul);if(k.isInterleavedBufferAttribute){let Ce=k.data,D=Ce.stride,xe=k.offset;if(Ce.isInstancedInterleavedBuffer){for(let te=0;te<H.locationSize;te++)W(H.location+te,Ce.meshPerAttribute);X.isInstancedMesh!==!0&&Ae._maxInstanceCount===void 0&&(Ae._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let te=0;te<H.locationSize;te++)A(H.location+te);i.bindBuffer(i.ARRAY_BUFFER,N);for(let te=0;te<H.locationSize;te++)O(H.location+te,R/H.locationSize,G,_,D*j,(xe+R/H.locationSize*te)*j,q)}else{if(k.isInstancedBufferAttribute){for(let Ce=0;Ce<H.locationSize;Ce++)W(H.location+Ce,k.meshPerAttribute);X.isInstancedMesh!==!0&&Ae._maxInstanceCount===void 0&&(Ae._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Ce=0;Ce<H.locationSize;Ce++)A(H.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Ce=0;Ce<H.locationSize;Ce++)O(H.location+Ce,R/H.locationSize,G,_,R*j,R/H.locationSize*Ce*j,q)}}else if(Z!==void 0){let _=Z[U];if(_!==void 0)switch(_.length){case 2:i.vertexAttrib2fv(H.location,_);break;case 3:i.vertexAttrib3fv(H.location,_);break;case 4:i.vertexAttrib4fv(H.location,_);break;default:i.vertexAttrib1fv(H.location,_)}}}}V()}function T(){me();for(let X in o){let se=o[X];for(let ue in se){let Ae=se[ue];for(let we in Ae)x(Ae[we].object),delete Ae[we];delete se[ue]}delete o[X]}}function I(X){if(o[X.id]===void 0)return;let se=o[X.id];for(let ue in se){let Ae=se[ue];for(let we in Ae)x(Ae[we].object),delete Ae[we];delete se[ue]}delete o[X.id]}function ee(X){for(let se in o){let ue=o[se];if(ue[X.id]===void 0)continue;let Ae=ue[X.id];for(let we in Ae)x(Ae[we].object),delete Ae[we];delete ue[X.id]}}function me(){Re(),h=!0,l!==c&&(l=c,m(l.object))}function Re(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:me,resetDefaultState:Re,dispose:T,releaseStatesOfGeometry:I,releaseStatesOfProgram:ee,initAttributes:y,enableAttribute:A,disableUnusedAttributes:V}}function p0(i,e,t,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,d){if(d===0)return;let m,x;if(s)m=i,x="drawArraysInstanced";else if(m=e.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[x](r,h,u,d),t.update(u,r,d)}function l(h,u,d){if(d===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{m.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let v=0;v<d;v++)x+=u[v];t.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function m0(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,A=a||e.has("OES_texture_float"),W=y&&A,V=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:E,vertexTextures:y,floatFragmentTextures:A,floatVertexTextures:W,maxSamples:V}}function g0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let x=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let E=r?0:n,y=E*4,A=f.clippingState||null;c.value=A,A=h(x,d,y,m);for(let W=0;W!==y;++W)A[W]=t[W];f.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,x){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,x!==!0||p===null){let f=m+v*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,A=m;y!==v;++y,A+=4)a.copy(u[y]).applyMatrix4(E,o),a.normal.toArray(p,A),p[A+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function x0(i){let e=new WeakMap;function t(a,o){return o===jo?a.mapping=hs:o===Qo&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===jo||o===Qo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ca(c.height/2);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Hr=class extends kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ss=4,tl=[.125,.215,.35,.446,.526,.582],Mi=20,Vo=new Hr,nl=new ut,Ho=null,Go=0,Wo=0,vi=(1+Math.sqrt(5))/2,ts=1/vi,il=[new $(1,1,1),new $(-1,1,1),new $(1,1,-1),new $(-1,1,-1),new $(0,vi,ts),new $(0,vi,-ts),new $(ts,0,vi),new $(-ts,0,vi),new $(vi,ts,0),new $(-vi,ts,0)],Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ho,Go,Wo),e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Us,format:En,colorSpace:Xn,depthBuffer:!1},s=sl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sl(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_0(r)),this._blurMaterial=y0(r,e,t)}return s}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Vo)}_sceneToCubeUV(e,t,n,s){let o=new sn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(nl),h.toneMapping=oi,h.autoClear=!1;let m=new ot({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new lt(new zt,m),v=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(nl),v=!0);for(let f=0;f<6;f++){let E=f%3;E===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):E===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let y=this._cubeSize;yr(s,E*y,f>2?y:0,y,y),h.setRenderTarget(s),v&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hs||e.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;yr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=il[(s-1)%il.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new lt(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Mi-1),v=r/x,p=isFinite(r)?1+Math.floor(h*v):Mi;p>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mi}`);let f=[],E=0;for(let O=0;O<Mi;++O){let re=O/v,T=Math.exp(-re*re/2);f.push(T),O===0?E+=T:O<p&&(E+=2*T)}for(let O=0;O<f.length;O++)f[O]=f[O]/E;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-n;let A=this._sizeLods[s],W=3*A*(s>y-ss?s-y+ss:0),V=4*(this._cubeSize-A);yr(t,W,V,3*A,2*A),c.setRenderTarget(t),c.render(u,Vo)}};function _0(i){let e=[],t=[],n=[],s=i,r=i-ss+1+tl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-ss?c=tl[a-i+ss-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,x=6,v=3,p=2,f=1,E=new Float32Array(v*x*m),y=new Float32Array(p*x*m),A=new Float32Array(f*x*m);for(let V=0;V<m;V++){let O=V%3*2/3-1,re=V>2?0:-1,T=[O,re,0,O+2/3,re,0,O+2/3,re+1,0,O,re,0,O+2/3,re+1,0,O,re+1,0];E.set(T,v*x*V),y.set(d,p*x*V);let I=[V,V,V,V,V,V];A.set(I,f*x*V)}let W=new At;W.setAttribute("position",new un(E,v)),W.setAttribute("uv",new un(y,p)),W.setAttribute("faceIndex",new un(A,f)),e.push(W),s>ss&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sl(i,e,t){let n=new qn(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function y0(i,e,t){let n=new Float32Array(Mi),s=new $(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function rl(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function ol(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Ga(){return`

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
	`}function v0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===jo||c===Qo,h=c===hs||c===fs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Gr(i)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Gr(i));let d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function b0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function M0(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let p=0,f=v.length;p<f;p++)e.remove(v[p])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let x in m){let v=m[x];for(let p=0,f=v.length;p<f;p++)e.update(v[p],i.ARRAY_BUFFER)}}function l(u){let d=[],m=u.index,x=u.attributes.position,v=0;if(m!==null){let E=m.array;v=m.version;for(let y=0,A=E.length;y<A;y+=3){let W=E[y+0],V=E[y+1],O=E[y+2];d.push(W,V,V,O,O,W)}}else if(x!==void 0){let E=x.array;v=x.version;for(let y=0,A=E.length/3-1;y<A;y+=3){let W=y+0,V=y+1,O=y+2;d.push(W,V,V,O,O,W)}}else return;let p=new(Wl(d)?zr:Br)(d,1);p.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,p)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function S0(i,e,t,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function h(m,x){i.drawElements(r,x,o,m*c),t.update(x,r,1)}function u(m,x,v){if(v===0)return;let p,f;if(s)p=i,f="drawElementsInstanced";else if(p=e.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](r,x,o,m*c,v),t.update(x,r,v)}function d(m,x,v){if(v===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<v;f++)this.render(m[f]/c,x[f]);else{p.multiDrawElementsWEBGL(r,x,0,o,m,0,v);let f=0;for(let E=0;E<v;E++)f+=x[E];t.update(f,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function w0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function E0(i,e){return i[0]-e[0]}function A0(i,e){return Math.abs(e[1])-Math.abs(i[1])}function T0(i,e,t){let n={},s=new Float32Array(8),r=new WeakMap,a=new qt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,v=r.get(h);if(v===void 0||v.count!==x){let X=function(){me.dispose(),r.delete(h),h.removeEventListener("dispose",X)};v!==void 0&&v.texture.dispose();let E=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,W=h.morphAttributes.position||[],V=h.morphAttributes.normal||[],O=h.morphAttributes.color||[],re=0;E===!0&&(re=1),y===!0&&(re=2),A===!0&&(re=3);let T=h.attributes.position.count*re,I=1;T>e.maxTextureSize&&(I=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let ee=new Float32Array(T*I*4*x),me=new Fr(ee,T,I,x);me.type=si,me.needsUpdate=!0;let Re=re*4;for(let se=0;se<x;se++){let ue=W[se],Ae=V[se],we=O[se],C=T*I*4*se;for(let Z=0;Z<ue.count;Z++){let U=Z*Re;E===!0&&(a.fromBufferAttribute(ue,Z),ee[C+U+0]=a.x,ee[C+U+1]=a.y,ee[C+U+2]=a.z,ee[C+U+3]=0),y===!0&&(a.fromBufferAttribute(Ae,Z),ee[C+U+4]=a.x,ee[C+U+5]=a.y,ee[C+U+6]=a.z,ee[C+U+7]=0),A===!0&&(a.fromBufferAttribute(we,Z),ee[C+U+8]=a.x,ee[C+U+9]=a.y,ee[C+U+10]=a.z,ee[C+U+11]=we.itemSize===4?a.w:1)}}v={count:x,texture:me,size:new Ue(T,I)},r.set(h,v),h.addEventListener("dispose",X)}let p=0;for(let E=0;E<d.length;E++)p+=d[E];let f=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==m){x=[];for(let y=0;y<m;y++)x[y]=[y,0];n[h.id]=x}for(let y=0;y<m;y++){let A=x[y];A[0]=y,A[1]=d[y]}x.sort(A0);for(let y=0;y<8;y++)y<m&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(E0);let v=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let y=0;y<8;y++){let A=o[y],W=A[0],V=A[1];W!==Number.MAX_SAFE_INTEGER&&V?(v&&h.getAttribute("morphTarget"+y)!==v[W]&&h.setAttribute("morphTarget"+y,v[W]),p&&h.getAttribute("morphNormal"+y)!==p[W]&&h.setAttribute("morphNormal"+y,p[W]),s[y]=V,f+=V):(v&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),p&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let E=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",E),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function C0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Wr=class extends _n{constructor(e,t,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:wi,h!==wi&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=ii),n===void 0&&h===us&&(n=Si),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zl=new _n,Jl=new Wr(1,1);Jl.compareFunction=Gl;var $l=new Fr,Kl=new oa,jl=new Vr,al=[],cl=[],ll=new Float32Array(16),hl=new Float32Array(9),fl=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=al[s];if(r===void 0&&(r=new Float32Array(s),al[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lo(i,e){let t=cl[e];t===void 0&&(t=new Int32Array(e),cl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function D0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;fl.set(n),i.uniformMatrix2fv(this.addr,!1,fl),Gt(t,n)}}function U0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;hl.set(n),i.uniformMatrix3fv(this.addr,!1,hl),Gt(t,n)}}function N0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;ll.set(n),i.uniformMatrix4fv(this.addr,!1,ll),Gt(t,n)}}function O0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function k0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function W0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Jl:Zl;t.setTexture2D(e||r,s)}function X0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kl,s)}function q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||jl,s)}function Y0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||$l,s)}function Z0(i){switch(i){case 5126:return R0;case 35664:return P0;case 35665:return L0;case 35666:return I0;case 35674:return D0;case 35675:return U0;case 35676:return N0;case 5124:case 35670:return O0;case 35667:case 35671:return F0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return V0;case 36295:return H0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function J0(i,e){i.uniform1fv(this.addr,e)}function $0(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function K0(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function j0(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Q0(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ep(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tp(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function np(i,e){i.uniform1iv(this.addr,e)}function ip(i,e){i.uniform2iv(this.addr,e)}function sp(i,e){i.uniform3iv(this.addr,e)}function rp(i,e){i.uniform4iv(this.addr,e)}function op(i,e){i.uniform1uiv(this.addr,e)}function ap(i,e){i.uniform2uiv(this.addr,e)}function cp(i,e){i.uniform3uiv(this.addr,e)}function lp(i,e){i.uniform4uiv(this.addr,e)}function hp(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zl,r[a])}function fp(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kl,r[a])}function up(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||jl,r[a])}function dp(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$l,r[a])}function pp(i){switch(i){case 5126:return J0;case 35664:return $0;case 35665:return K0;case 35666:return j0;case 35674:return Q0;case 35675:return ep;case 35676:return tp;case 5124:case 35670:return np;case 35667:case 35671:return ip;case 35668:case 35672:return sp;case 35669:case 35673:return rp;case 5125:return op;case 36294:return ap;case 36295:return cp;case 36296:return lp;case 35678:case 36198:case 36298:case 36306:case 35682:return hp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return dp}}var la=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}},ha=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pp(t.type)}},fa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xo=/(\w+)(\])?(\[|\.)?/g;function ul(i,e){i.seq.push(e),i.map[e.id]=e}function mp(i,e,t){let n=i.name,s=n.length;for(Xo.lastIndex=0;;){let r=Xo.exec(n),a=Xo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ul(t,l===void 0?new la(o,i,e):new ha(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new fa(o),ul(t,u)),t=u}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);mp(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function dl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gp=37297,xp=0;function _p(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function yp(i){let e=bt.getPrimaries(bt.workingColorSpace),t=bt.getPrimaries(i),n;switch(e===t?n="":e===Ir&&t===Lr?n="LinearDisplayP3ToLinearSRGB":e===Lr&&t===Ir&&(n="LinearSRGBToLinearDisplayP3"),i){case Xn:case co:return[n,"LinearTransferOETF"];case wt:case Ha:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function pl(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_p(i.getShaderSource(e),a)}else return s}function vp(i,e){let t=yp(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function bp(i,e){let t;switch(e){case Bh:t="Linear";break;case zh:t="Reinhard";break;case kh:t="OptimizedCineon";break;case Vh:t="ACESFilmic";break;case Gh:t="AgX";break;case Hh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Mp(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(rs).join(`
`)}function Sp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(rs).join(`
`)}function wp(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ep(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rs(i){return i!==""}function ml(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ap=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(i){return i.replace(Ap,Cp)}var Tp=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Cp(i,e){let t=ct[e];if(t===void 0){let n=Tp.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ua(t)}var Rp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xl(i){return i.replace(Rp,Pp)}function Pp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _l(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Lp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===oo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function Ip(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case fs:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:e="ENVMAP_MODE_REFRACTION";break}return e}function Up(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ka:e="ENVMAP_BLENDING_MULTIPLY";break;case Oh:e="ENVMAP_BLENDING_MIX";break;case Fh:e="ENVMAP_BLENDING_ADD";break}return e}function Np(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Op(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Lp(t),l=Ip(t),h=Dp(t),u=Up(t),d=Np(t),m=t.isWebGL2?"":Mp(t),x=Sp(t),v=wp(r),p=s.createProgram(),f,E,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(rs).join(`
`),f.length>0&&(f+=`
`),E=[m,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(rs).join(`
`),E.length>0&&(E+=`
`)):(f=[_l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),E=[m,_l(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?ct.tonemapping_pars_fragment:"",t.toneMapping!==oi?bp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,vp("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rs).join(`
`)),a=ua(a),a=ml(a,t),a=gl(a,t),o=ua(o),o=ml(o,t),o=gl(o,t),a=xl(a),o=xl(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,E=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);let A=y+f+a,W=y+E+o,V=dl(s,s.VERTEX_SHADER,A),O=dl(s,s.FRAGMENT_SHADER,W);s.attachShader(p,V),s.attachShader(p,O),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function re(me){if(i.debug.checkShaderErrors){let Re=s.getProgramInfoLog(p).trim(),X=s.getShaderInfoLog(V).trim(),se=s.getShaderInfoLog(O).trim(),ue=!0,Ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ue=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,V,O);else{let we=pl(s,V,"vertex"),C=pl(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Re+`
`+we+`
`+C)}else Re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Re):(X===""||se==="")&&(Ae=!1);Ae&&(me.diagnostics={runnable:ue,programLog:Re,vertexShader:{log:X,prefix:f},fragmentShader:{log:se,prefix:E}})}s.deleteShader(V),s.deleteShader(O),T=new ls(s,p),I=Ep(s,p)}let T;this.getUniforms=function(){return T===void 0&&re(this),T};let I;this.getAttributes=function(){return I===void 0&&re(this),I};let ee=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=s.getProgramParameter(p,gp)),ee},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xp++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=V,this.fragmentShader=O,this}var Fp=0,da=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pa(e),t.set(e,n)),n}},pa=class{constructor(e){this.id=Fp++,this.code=e,this.usedTimes=0}};function Bp(i,e,t,n,s,r,a){let o=new Os,c=new da,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return T===0?"uv":`uv${T}`}function p(T,I,ee,me,Re){let X=me.fog,se=Re.geometry,ue=T.isMeshStandardMaterial?me.environment:null,Ae=(T.isMeshStandardMaterial?t:e).get(T.envMap||ue),we=Ae&&Ae.mapping===ao?Ae.image.height:null,C=x[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let Z=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,U=Z!==void 0?Z.length:0,H=0;se.morphAttributes.position!==void 0&&(H=1),se.morphAttributes.normal!==void 0&&(H=2),se.morphAttributes.color!==void 0&&(H=3);let k,_,R,w;if(C){let mt=Dn[C];k=mt.vertexShader,_=mt.fragmentShader}else k=T.vertexShader,_=T.fragmentShader,c.update(T),R=c.getVertexShaderID(T),w=c.getFragmentShaderID(T);let N=i.getRenderTarget(),G=Re.isInstancedMesh===!0,j=Re.isBatchedMesh===!0,q=!!T.map,Ce=!!T.matcap,D=!!Ae,xe=!!T.aoMap,te=!!T.lightMap,Se=!!T.bumpMap,ce=!!T.normalMap,Ie=!!T.displacementMap,be=!!T.emissiveMap,S=!!T.metalnessMap,M=!!T.roughnessMap,Q=T.anisotropy>0,oe=T.clearcoat>0,de=T.iridescence>0,Ee=T.sheen>0,Ne=T.transmission>0,J=Q&&!!T.anisotropyMap,Be=oe&&!!T.clearcoatMap,Me=oe&&!!T.clearcoatNormalMap,Je=oe&&!!T.clearcoatRoughnessMap,Te=de&&!!T.iridescenceMap,tt=de&&!!T.iridescenceThicknessMap,et=Ee&&!!T.sheenColorMap,Ze=Ee&&!!T.sheenRoughnessMap,Ge=!!T.specularMap,Ve=!!T.specularColorMap,_e=!!T.specularIntensityMap,De=Ne&&!!T.transmissionMap,ae=Ne&&!!T.thicknessMap,ve=!!T.gradientMap,pe=!!T.alphaMap,F=T.alphaTest>0,he=!!T.alphaHash,Le=!!T.extensions,ze=!!se.attributes.uv1,He=!!se.attributes.uv2,it=!!se.attributes.uv3,at=oi;return T.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(at=i.toneMapping),{isWebGL2:h,shaderID:C,shaderType:T.type,shaderName:T.name,vertexShader:k,fragmentShader:_,defines:T.defines,customVertexShaderID:R,customFragmentShaderID:w,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:j,instancing:G,instancingColor:G&&Re.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Xn,map:q,matcap:Ce,envMap:D,envMapMode:D&&Ae.mapping,envMapCubeUVHeight:we,aoMap:xe,lightMap:te,bumpMap:Se,normalMap:ce,displacementMap:d&&Ie,emissiveMap:be,normalMapObjectSpace:ce&&T.normalMapType===tf,normalMapTangentSpace:ce&&T.normalMapType===Hl,metalnessMap:S,roughnessMap:M,anisotropy:Q,anisotropyMap:J,clearcoat:oe,clearcoatMap:Be,clearcoatNormalMap:Me,clearcoatRoughnessMap:Je,iridescence:de,iridescenceMap:Te,iridescenceThicknessMap:tt,sheen:Ee,sheenColorMap:et,sheenRoughnessMap:Ze,specularMap:Ge,specularColorMap:Ve,specularIntensityMap:_e,transmission:Ne,transmissionMap:De,thicknessMap:ae,gradientMap:ve,opaque:T.transparent===!1&&T.blending===as,alphaMap:pe,alphaTest:F,alphaHash:he,combine:T.combine,mapUv:q&&v(T.map.channel),aoMapUv:xe&&v(T.aoMap.channel),lightMapUv:te&&v(T.lightMap.channel),bumpMapUv:Se&&v(T.bumpMap.channel),normalMapUv:ce&&v(T.normalMap.channel),displacementMapUv:Ie&&v(T.displacementMap.channel),emissiveMapUv:be&&v(T.emissiveMap.channel),metalnessMapUv:S&&v(T.metalnessMap.channel),roughnessMapUv:M&&v(T.roughnessMap.channel),anisotropyMapUv:J&&v(T.anisotropyMap.channel),clearcoatMapUv:Be&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:Me&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Je&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:et&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&v(T.sheenRoughnessMap.channel),specularMapUv:Ge&&v(T.specularMap.channel),specularColorMapUv:Ve&&v(T.specularColorMap.channel),specularIntensityMapUv:_e&&v(T.specularIntensityMap.channel),transmissionMapUv:De&&v(T.transmissionMap.channel),thicknessMapUv:ae&&v(T.thicknessMap.channel),alphaMapUv:pe&&v(T.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(ce||Q),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,vertexUv1s:ze,vertexUv2s:He,vertexUv3s:it,pointsUvs:Re.isPoints===!0&&!!se.attributes.uv&&(q||pe),fog:!!X,useFog:T.fog===!0,fogExp2:X&&X.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Re.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:H,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&ee.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,useLegacyLights:i._useLegacyLights,decodeVideoTexture:q&&T.map.isVideoTexture===!0&&bt.getTransfer(T.map.colorSpace)===Pt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Gn,flipSided:T.side===ln,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionDerivatives:Le&&T.extensions.derivatives===!0,extensionFragDepth:Le&&T.extensions.fragDepth===!0,extensionDrawBuffers:Le&&T.extensions.drawBuffers===!0,extensionShaderTextureLOD:Le&&T.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Le&&T.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()}}function f(T){let I=[];if(T.shaderID?I.push(T.shaderID):(I.push(T.customVertexShaderID),I.push(T.customFragmentShaderID)),T.defines!==void 0)for(let ee in T.defines)I.push(ee),I.push(T.defines[ee]);return T.isRawShaderMaterial===!1&&(E(I,T),y(I,T),I.push(i.outputColorSpace)),I.push(T.customProgramCacheKey),I.join()}function E(T,I){T.push(I.precision),T.push(I.outputColorSpace),T.push(I.envMapMode),T.push(I.envMapCubeUVHeight),T.push(I.mapUv),T.push(I.alphaMapUv),T.push(I.lightMapUv),T.push(I.aoMapUv),T.push(I.bumpMapUv),T.push(I.normalMapUv),T.push(I.displacementMapUv),T.push(I.emissiveMapUv),T.push(I.metalnessMapUv),T.push(I.roughnessMapUv),T.push(I.anisotropyMapUv),T.push(I.clearcoatMapUv),T.push(I.clearcoatNormalMapUv),T.push(I.clearcoatRoughnessMapUv),T.push(I.iridescenceMapUv),T.push(I.iridescenceThicknessMapUv),T.push(I.sheenColorMapUv),T.push(I.sheenRoughnessMapUv),T.push(I.specularMapUv),T.push(I.specularColorMapUv),T.push(I.specularIntensityMapUv),T.push(I.transmissionMapUv),T.push(I.thicknessMapUv),T.push(I.combine),T.push(I.fogExp2),T.push(I.sizeAttenuation),T.push(I.morphTargetsCount),T.push(I.morphAttributeCount),T.push(I.numDirLights),T.push(I.numPointLights),T.push(I.numSpotLights),T.push(I.numSpotLightMaps),T.push(I.numHemiLights),T.push(I.numRectAreaLights),T.push(I.numDirLightShadows),T.push(I.numPointLightShadows),T.push(I.numSpotLightShadows),T.push(I.numSpotLightShadowsWithMaps),T.push(I.numLightProbes),T.push(I.shadowMapType),T.push(I.toneMapping),T.push(I.numClippingPlanes),T.push(I.numClipIntersection),T.push(I.depthPacking)}function y(T,I){o.disableAll(),I.isWebGL2&&o.enable(0),I.supportsVertexTextures&&o.enable(1),I.instancing&&o.enable(2),I.instancingColor&&o.enable(3),I.matcap&&o.enable(4),I.envMap&&o.enable(5),I.normalMapObjectSpace&&o.enable(6),I.normalMapTangentSpace&&o.enable(7),I.clearcoat&&o.enable(8),I.iridescence&&o.enable(9),I.alphaTest&&o.enable(10),I.vertexColors&&o.enable(11),I.vertexAlphas&&o.enable(12),I.vertexUv1s&&o.enable(13),I.vertexUv2s&&o.enable(14),I.vertexUv3s&&o.enable(15),I.vertexTangents&&o.enable(16),I.anisotropy&&o.enable(17),I.alphaHash&&o.enable(18),I.batching&&o.enable(19),T.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.skinning&&o.enable(4),I.morphTargets&&o.enable(5),I.morphNormals&&o.enable(6),I.morphColors&&o.enable(7),I.premultipliedAlpha&&o.enable(8),I.shadowMapEnabled&&o.enable(9),I.useLegacyLights&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),T.push(o.mask)}function A(T){let I=x[T.type],ee;if(I){let me=Dn[I];ee=Tf.clone(me.uniforms)}else ee=T.uniforms;return ee}function W(T,I){let ee;for(let me=0,Re=l.length;me<Re;me++){let X=l[me];if(X.cacheKey===I){ee=X,++ee.usedTimes;break}}return ee===void 0&&(ee=new Op(i,I,T,r),l.push(ee)),ee}function V(T){if(--T.usedTimes===0){let I=l.indexOf(T);l[I]=l[l.length-1],l.pop(),T.destroy()}}function O(T){c.remove(T)}function re(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:A,acquireProgram:W,releaseProgram:V,releaseShaderCache:O,programs:l,dispose:re}}function zp(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function kp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vl(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,m,x,v,p){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:m,groupOrder:x,renderOrder:u.renderOrder,z:v,group:p},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=m,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=p),e++,f}function o(u,d,m,x,v,p){let f=a(u,d,m,x,v,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):t.push(f)}function c(u,d,m,x,v,p){let f=a(u,d,m,x,v,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||kp),n.length>1&&n.sort(d||yl),s.length>1&&s.sort(d||yl)}function h(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Vp(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new vl,i.set(n,[a])):s>=r.length?(a=new vl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new $,color:new ut};break;case"SpotLight":t={position:new $,direction:new $,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function Gp(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wp=0;function Xp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qp(i,e){let t=new Hp,n=Gp(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new $);let r=new $,a=new Et,o=new Et;function c(h,u){let d=0,m=0,x=0;for(let me=0;me<9;me++)s.probe[me].set(0,0,0);let v=0,p=0,f=0,E=0,y=0,A=0,W=0,V=0,O=0,re=0,T=0;h.sort(Xp);let I=u===!0?Math.PI:1;for(let me=0,Re=h.length;me<Re;me++){let X=h[me],se=X.color,ue=X.intensity,Ae=X.distance,we=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)d+=se.r*ue*I,m+=se.g*ue*I,x+=se.b*ue*I;else if(X.isLightProbe){for(let C=0;C<9;C++)s.probe[C].addScaledVector(X.sh.coefficients[C],ue);T++}else if(X.isDirectionalLight){let C=t.get(X);if(C.color.copy(X.color).multiplyScalar(X.intensity*I),X.castShadow){let Z=X.shadow,U=n.get(X);U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,s.directionalShadow[v]=U,s.directionalShadowMap[v]=we,s.directionalShadowMatrix[v]=X.shadow.matrix,A++}s.directional[v]=C,v++}else if(X.isSpotLight){let C=t.get(X);C.position.setFromMatrixPosition(X.matrixWorld),C.color.copy(se).multiplyScalar(ue*I),C.distance=Ae,C.coneCos=Math.cos(X.angle),C.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),C.decay=X.decay,s.spot[f]=C;let Z=X.shadow;if(X.map&&(s.spotLightMap[O]=X.map,O++,Z.updateMatrices(X),X.castShadow&&re++),s.spotLightMatrix[f]=Z.matrix,X.castShadow){let U=n.get(X);U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,s.spotShadow[f]=U,s.spotShadowMap[f]=we,V++}f++}else if(X.isRectAreaLight){let C=t.get(X);C.color.copy(se).multiplyScalar(ue),C.halfWidth.set(X.width*.5,0,0),C.halfHeight.set(0,X.height*.5,0),s.rectArea[E]=C,E++}else if(X.isPointLight){let C=t.get(X);if(C.color.copy(X.color).multiplyScalar(X.intensity*I),C.distance=X.distance,C.decay=X.decay,X.castShadow){let Z=X.shadow,U=n.get(X);U.shadowBias=Z.bias,U.shadowNormalBias=Z.normalBias,U.shadowRadius=Z.radius,U.shadowMapSize=Z.mapSize,U.shadowCameraNear=Z.camera.near,U.shadowCameraFar=Z.camera.far,s.pointShadow[p]=U,s.pointShadowMap[p]=we,s.pointShadowMatrix[p]=X.shadow.matrix,W++}s.point[p]=C,p++}else if(X.isHemisphereLight){let C=t.get(X);C.skyColor.copy(X.color).multiplyScalar(ue*I),C.groundColor.copy(X.groundColor).multiplyScalar(ue*I),s.hemi[y]=C,y++}}E>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Fe.LTC_FLOAT_1,s.rectAreaLTC2=Fe.LTC_FLOAT_2):(s.rectAreaLTC1=Fe.LTC_HALF_1,s.rectAreaLTC2=Fe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Fe.LTC_FLOAT_1,s.rectAreaLTC2=Fe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Fe.LTC_HALF_1,s.rectAreaLTC2=Fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=x;let ee=s.hash;(ee.directionalLength!==v||ee.pointLength!==p||ee.spotLength!==f||ee.rectAreaLength!==E||ee.hemiLength!==y||ee.numDirectionalShadows!==A||ee.numPointShadows!==W||ee.numSpotShadows!==V||ee.numSpotMaps!==O||ee.numLightProbes!==T)&&(s.directional.length=v,s.spot.length=f,s.rectArea.length=E,s.point.length=p,s.hemi.length=y,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=W,s.pointShadowMap.length=W,s.spotShadow.length=V,s.spotShadowMap.length=V,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=W,s.spotLightMatrix.length=V+O-re,s.spotLightMap.length=O,s.numSpotLightShadowsWithMaps=re,s.numLightProbes=T,ee.directionalLength=v,ee.pointLength=p,ee.spotLength=f,ee.rectAreaLength=E,ee.hemiLength=y,ee.numDirectionalShadows=A,ee.numPointShadows=W,ee.numSpotShadows=V,ee.numSpotMaps=O,ee.numLightProbes=T,s.version=Wp++)}function l(h,u){let d=0,m=0,x=0,v=0,p=0,f=u.matrixWorldInverse;for(let E=0,y=h.length;E<y;E++){let A=h[E];if(A.isDirectionalLight){let W=s.directional[d];W.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),W.direction.sub(r),W.direction.transformDirection(f),d++}else if(A.isSpotLight){let W=s.spot[x];W.position.setFromMatrixPosition(A.matrixWorld),W.position.applyMatrix4(f),W.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),W.direction.sub(r),W.direction.transformDirection(f),x++}else if(A.isRectAreaLight){let W=s.rectArea[v];W.position.setFromMatrixPosition(A.matrixWorld),W.position.applyMatrix4(f),o.identity(),a.copy(A.matrixWorld),a.premultiply(f),o.extractRotation(a),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),W.halfWidth.applyMatrix4(o),W.halfHeight.applyMatrix4(o),v++}else if(A.isPointLight){let W=s.point[m];W.position.setFromMatrixPosition(A.matrixWorld),W.position.applyMatrix4(f),m++}else if(A.isHemisphereLight){let W=s.hemi[p];W.direction.setFromMatrixPosition(A.matrixWorld),W.direction.transformDirection(f),p++}}}return{setup:c,setupView:l,state:s}}function bl(i,e){let t=new qp(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){t.setup(n,u)}function l(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Yp(i,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),c;return o===void 0?(c=new bl(i,e),t.set(r,[c])):a>=o.length?(c=new bl(i,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:n,dispose:s}}var ma=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ga=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Zp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jp=`uniform sampler2D shadow_pass;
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
}`;function $p(i,e,t){let n=new Fs,s=new Ue,r=new Ue,a=new qt,o=new ma({depthPacking:ef}),c=new ga,l={},h=t.maxTextureSize,u={[li]:ln,[ln]:li,[Gn]:Gn},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Zp,fragmentShader:Jp}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new At;x.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new lt(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oo;let f=this.type;this.render=function(V,O,re){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||V.length===0)return;let T=i.getRenderTarget(),I=i.getActiveCubeFace(),ee=i.getActiveMipmapLevel(),me=i.state;me.setBlending(ri),me.buffers.color.setClear(1,1,1,1),me.buffers.depth.setTest(!0),me.setScissorTest(!1);let Re=f!==Hn&&this.type===Hn,X=f===Hn&&this.type!==Hn;for(let se=0,ue=V.length;se<ue;se++){let Ae=V[se],we=Ae.shadow;if(we===void 0){console.warn("THREE.WebGLShadowMap:",Ae,"has no shadow.");continue}if(we.autoUpdate===!1&&we.needsUpdate===!1)continue;s.copy(we.mapSize);let C=we.getFrameExtents();if(s.multiply(C),r.copy(we.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,we.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,we.mapSize.y=r.y)),we.map===null||Re===!0||X===!0){let U=this.type!==Hn?{minFilter:nn,magFilter:nn}:{};we.map!==null&&we.map.dispose(),we.map=new qn(s.x,s.y,U),we.map.texture.name=Ae.name+".shadowMap",we.camera.updateProjectionMatrix()}i.setRenderTarget(we.map),i.clear();let Z=we.getViewportCount();for(let U=0;U<Z;U++){let H=we.getViewport(U);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),me.viewport(a),we.updateMatrices(Ae,U),n=we.getFrustum(),A(O,re,we.camera,Ae,this.type)}we.isPointLightShadow!==!0&&this.type===Hn&&E(we,re),we.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(T,I,ee)};function E(V,O){let re=e.update(v);d.defines.VSM_SAMPLES!==V.blurSamples&&(d.defines.VSM_SAMPLES=V.blurSamples,m.defines.VSM_SAMPLES=V.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),V.mapPass===null&&(V.mapPass=new qn(s.x,s.y)),d.uniforms.shadow_pass.value=V.map.texture,d.uniforms.resolution.value=V.mapSize,d.uniforms.radius.value=V.radius,i.setRenderTarget(V.mapPass),i.clear(),i.renderBufferDirect(O,null,re,d,v,null),m.uniforms.shadow_pass.value=V.mapPass.texture,m.uniforms.resolution.value=V.mapSize,m.uniforms.radius.value=V.radius,i.setRenderTarget(V.map),i.clear(),i.renderBufferDirect(O,null,re,m,v,null)}function y(V,O,re,T){let I=null,ee=re.isPointLight===!0?V.customDistanceMaterial:V.customDepthMaterial;if(ee!==void 0)I=ee;else if(I=re.isPointLight===!0?c:o,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let me=I.uuid,Re=O.uuid,X=l[me];X===void 0&&(X={},l[me]=X);let se=X[Re];se===void 0&&(se=I.clone(),X[Re]=se,O.addEventListener("dispose",W)),I=se}if(I.visible=O.visible,I.wireframe=O.wireframe,T===Hn?I.side=O.shadowSide!==null?O.shadowSide:O.side:I.side=O.shadowSide!==null?O.shadowSide:u[O.side],I.alphaMap=O.alphaMap,I.alphaTest=O.alphaTest,I.map=O.map,I.clipShadows=O.clipShadows,I.clippingPlanes=O.clippingPlanes,I.clipIntersection=O.clipIntersection,I.displacementMap=O.displacementMap,I.displacementScale=O.displacementScale,I.displacementBias=O.displacementBias,I.wireframeLinewidth=O.wireframeLinewidth,I.linewidth=O.linewidth,re.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let me=i.properties.get(I);me.light=re}return I}function A(V,O,re,T,I){if(V.visible===!1)return;if(V.layers.test(O.layers)&&(V.isMesh||V.isLine||V.isPoints)&&(V.castShadow||V.receiveShadow&&I===Hn)&&(!V.frustumCulled||n.intersectsObject(V))){V.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,V.matrixWorld);let Re=e.update(V),X=V.material;if(Array.isArray(X)){let se=Re.groups;for(let ue=0,Ae=se.length;ue<Ae;ue++){let we=se[ue],C=X[we.materialIndex];if(C&&C.visible){let Z=y(V,C,T,I);V.onBeforeShadow(i,V,O,re,Re,Z,we),i.renderBufferDirect(re,null,Re,Z,V,we),V.onAfterShadow(i,V,O,re,Re,Z,we)}}}else if(X.visible){let se=y(V,X,T,I);V.onBeforeShadow(i,V,O,re,Re,se,null),i.renderBufferDirect(re,null,Re,se,V,null),V.onAfterShadow(i,V,O,re,Re,se,null)}}let me=V.children;for(let Re=0,X=me.length;Re<X;Re++)A(me[Re],O,re,T,I)}function W(V){V.target.removeEventListener("dispose",W);for(let re in l){let T=l[re],I=V.target.uuid;I in T&&(T[I].dispose(),delete T[I])}}}function Kp(i,e,t){let n=t.isWebGL2;function s(){let F=!1,he=new qt,Le=null,ze=new qt(0,0,0,0);return{setMask:function(He){Le!==He&&!F&&(i.colorMask(He,He,He,He),Le=He)},setLocked:function(He){F=He},setClear:function(He,it,at,yt,mt){mt===!0&&(He*=yt,it*=yt,at*=yt),he.set(He,it,at,yt),ze.equals(he)===!1&&(i.clearColor(He,it,at,yt),ze.copy(he))},reset:function(){F=!1,Le=null,ze.set(-1,0,0,0)}}}function r(){let F=!1,he=null,Le=null,ze=null;return{setTest:function(He){He?j(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(He){he!==He&&!F&&(i.depthMask(He),he=He)},setFunc:function(He){if(Le!==He){switch(He){case Rh:i.depthFunc(i.NEVER);break;case Ph:i.depthFunc(i.ALWAYS);break;case Lh:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case Ih:i.depthFunc(i.EQUAL);break;case Dh:i.depthFunc(i.GEQUAL);break;case Uh:i.depthFunc(i.GREATER);break;case Nh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=He}},setLocked:function(He){F=He},setClear:function(He){ze!==He&&(i.clearDepth(He),ze=He)},reset:function(){F=!1,he=null,Le=null,ze=null}}}function a(){let F=!1,he=null,Le=null,ze=null,He=null,it=null,at=null,yt=null,mt=null;return{setTest:function(pt){F||(pt?j(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(pt){he!==pt&&!F&&(i.stencilMask(pt),he=pt)},setFunc:function(pt,Dt,$e){(Le!==pt||ze!==Dt||He!==$e)&&(i.stencilFunc(pt,Dt,$e),Le=pt,ze=Dt,He=$e)},setOp:function(pt,Dt,$e){(it!==pt||at!==Dt||yt!==$e)&&(i.stencilOp(pt,Dt,$e),it=pt,at=Dt,yt=$e)},setLocked:function(pt){F=pt},setClear:function(pt){mt!==pt&&(i.clearStencil(pt),mt=pt)},reset:function(){F=!1,he=null,Le=null,ze=null,He=null,it=null,at=null,yt=null,mt=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},m={},x=new WeakMap,v=[],p=null,f=!1,E=null,y=null,A=null,W=null,V=null,O=null,re=null,T=new ut(0,0,0),I=0,ee=!1,me=null,Re=null,X=null,se=null,ue=null,Ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),we=!1,C=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(Z)[1]),we=C>=1):Z.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),we=C>=2);let U=null,H={},k=i.getParameter(i.SCISSOR_BOX),_=i.getParameter(i.VIEWPORT),R=new qt().fromArray(k),w=new qt().fromArray(_);function N(F,he,Le,ze){let He=new Uint8Array(4),it=i.createTexture();i.bindTexture(F,it),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<Le;at++)n&&(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)?i.texImage3D(he,0,i.RGBA,1,1,ze,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(he+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return it}let G={};G[i.TEXTURE_2D]=N(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=N(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(G[i.TEXTURE_2D_ARRAY]=N(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=N(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),j(i.DEPTH_TEST),c.setFunc(Tr),be(!1),S(ec),j(i.CULL_FACE),ce(ri);function j(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function q(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function Ce(F,he){return m[F]!==he?(i.bindFramebuffer(F,he),m[F]=he,n&&(F===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=he),F===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=he)),!0):!1}function D(F,he){let Le=v,ze=!1;if(F)if(Le=x.get(he),Le===void 0&&(Le=[],x.set(he,Le)),F.isWebGLMultipleRenderTargets){let He=F.texture;if(Le.length!==He.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let it=0,at=He.length;it<at;it++)Le[it]=i.COLOR_ATTACHMENT0+it;Le.length=He.length,ze=!0}}else Le[0]!==i.COLOR_ATTACHMENT0&&(Le[0]=i.COLOR_ATTACHMENT0,ze=!0);else Le[0]!==i.BACK&&(Le[0]=i.BACK,ze=!0);ze&&(t.isWebGL2?i.drawBuffers(Le):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Le))}function xe(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let te={[bi]:i.FUNC_ADD,[ph]:i.FUNC_SUBTRACT,[mh]:i.FUNC_REVERSE_SUBTRACT};if(n)te[sc]=i.MIN,te[rc]=i.MAX;else{let F=e.get("EXT_blend_minmax");F!==null&&(te[sc]=F.MIN_EXT,te[rc]=F.MAX_EXT)}let Se={[gh]:i.ZERO,[xh]:i.ONE,[_h]:i.SRC_COLOR,[$o]:i.SRC_ALPHA,[wh]:i.SRC_ALPHA_SATURATE,[Mh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[Ko]:i.ONE_MINUS_SRC_ALPHA,[Sh]:i.ONE_MINUS_DST_COLOR,[bh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[Th]:i.CONSTANT_ALPHA,[Ch]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(F,he,Le,ze,He,it,at,yt,mt,pt){if(F===ri){f===!0&&(q(i.BLEND),f=!1);return}if(f===!1&&(j(i.BLEND),f=!0),F!==dh){if(F!==E||pt!==ee){if((y!==bi||V!==bi)&&(i.blendEquation(i.FUNC_ADD),y=bi,V=bi),pt)switch(F){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}A=null,W=null,O=null,re=null,T.set(0,0,0),I=0,E=F,ee=pt}return}He=He||he,it=it||Le,at=at||ze,(he!==y||He!==V)&&(i.blendEquationSeparate(te[he],te[He]),y=he,V=He),(Le!==A||ze!==W||it!==O||at!==re)&&(i.blendFuncSeparate(Se[Le],Se[ze],Se[it],Se[at]),A=Le,W=ze,O=it,re=at),(yt.equals(T)===!1||mt!==I)&&(i.blendColor(yt.r,yt.g,yt.b,mt),T.copy(yt),I=mt),E=F,ee=!1}function Ie(F,he){F.side===Gn?q(i.CULL_FACE):j(i.CULL_FACE);let Le=F.side===ln;he&&(Le=!Le),be(Le),F.blending===as&&F.transparent===!1?ce(ri):ce(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),c.setFunc(F.depthFunc),c.setTest(F.depthTest),c.setMask(F.depthWrite),o.setMask(F.colorWrite);let ze=F.stencilWrite;l.setTest(ze),ze&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Q(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(F){me!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),me=F)}function S(F){F!==hh?(j(i.CULL_FACE),F!==Re&&(F===ec?i.cullFace(i.BACK):F===fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),Re=F}function M(F){F!==X&&(we&&i.lineWidth(F),X=F)}function Q(F,he,Le){F?(j(i.POLYGON_OFFSET_FILL),(se!==he||ue!==Le)&&(i.polygonOffset(he,Le),se=he,ue=Le)):q(i.POLYGON_OFFSET_FILL)}function oe(F){F?j(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function de(F){F===void 0&&(F=i.TEXTURE0+Ae-1),U!==F&&(i.activeTexture(F),U=F)}function Ee(F,he,Le){Le===void 0&&(U===null?Le=i.TEXTURE0+Ae-1:Le=U);let ze=H[Le];ze===void 0&&(ze={type:void 0,texture:void 0},H[Le]=ze),(ze.type!==F||ze.texture!==he)&&(U!==Le&&(i.activeTexture(Le),U=Le),i.bindTexture(F,he||G[F]),ze.type=F,ze.texture=he)}function Ne(){let F=H[U];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Be(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Je(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ze(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ge(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ve(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _e(F){R.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),R.copy(F))}function De(F){w.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),w.copy(F))}function ae(F,he){let Le=u.get(he);Le===void 0&&(Le=new WeakMap,u.set(he,Le));let ze=Le.get(F);ze===void 0&&(ze=i.getUniformBlockIndex(he,F.name),Le.set(F,ze))}function ve(F,he){let ze=u.get(he).get(F);h.get(he)!==ze&&(i.uniformBlockBinding(he,ze,F.__bindingPointIndex),h.set(he,ze))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},U=null,H={},m={},x=new WeakMap,v=[],p=null,f=!1,E=null,y=null,A=null,W=null,V=null,O=null,re=null,T=new ut(0,0,0),I=0,ee=!1,me=null,Re=null,X=null,se=null,ue=null,R.set(0,0,i.canvas.width,i.canvas.height),w.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:j,disable:q,bindFramebuffer:Ce,drawBuffers:D,useProgram:xe,setBlending:ce,setMaterial:Ie,setFlipSided:be,setCullFace:S,setLineWidth:M,setPolygonOffset:Q,setScissorTest:oe,activeTexture:de,bindTexture:Ee,unbindTexture:Ne,compressedTexImage2D:J,compressedTexImage3D:Be,texImage2D:Ge,texImage3D:Ve,updateUBOMapping:ae,uniformBlockBinding:ve,texStorage2D:et,texStorage3D:Ze,texSubImage2D:Me,texSubImage3D:Je,compressedTexSubImage2D:Te,compressedTexSubImage3D:tt,scissor:_e,viewport:De,reset:pe}}function jp(i,e,t,n,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(S,M){return m?new OffscreenCanvas(S,M):Ur("canvas")}function v(S,M,Q,oe){let de=1;if((S.width>oe||S.height>oe)&&(de=oe/Math.max(S.width,S.height)),de<1||M===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let Ee=M?sa:Math.floor,Ne=Ee(de*S.width),J=Ee(de*S.height);u===void 0&&(u=x(Ne,J));let Be=Q?x(Ne,J):u;return Be.width=Ne,Be.height=J,Be.getContext("2d").drawImage(S,0,0,Ne,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Ne+"x"+J+")."),Be}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function p(S){return Bc(S.width)&&Bc(S.height)}function f(S){return o?!1:S.wrapS!==wn||S.wrapT!==wn||S.minFilter!==nn&&S.minFilter!==gn}function E(S,M){return S.generateMipmaps&&M&&S.minFilter!==nn&&S.minFilter!==gn}function y(S){i.generateMipmap(S)}function A(S,M,Q,oe,de=!1){if(o===!1)return M;if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Ee=M;if(M===i.RED&&(Q===i.FLOAT&&(Ee=i.R32F),Q===i.HALF_FLOAT&&(Ee=i.R16F),Q===i.UNSIGNED_BYTE&&(Ee=i.R8)),M===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(Ee=i.R8UI),Q===i.UNSIGNED_SHORT&&(Ee=i.R16UI),Q===i.UNSIGNED_INT&&(Ee=i.R32UI),Q===i.BYTE&&(Ee=i.R8I),Q===i.SHORT&&(Ee=i.R16I),Q===i.INT&&(Ee=i.R32I)),M===i.RG&&(Q===i.FLOAT&&(Ee=i.RG32F),Q===i.HALF_FLOAT&&(Ee=i.RG16F),Q===i.UNSIGNED_BYTE&&(Ee=i.RG8)),M===i.RGBA){let Ne=de?Pr:bt.getTransfer(oe);Q===i.FLOAT&&(Ee=i.RGBA32F),Q===i.HALF_FLOAT&&(Ee=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(Ee=Ne===Pt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(Ee=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(Ee=i.RGB5_A1)}return(Ee===i.R16F||Ee===i.R32F||Ee===i.RG16F||Ee===i.RG32F||Ee===i.RGBA16F||Ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Ee}function W(S,M,Q){return E(S,Q)===!0||S.isFramebufferTexture&&S.minFilter!==nn&&S.minFilter!==gn?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function V(S){return S===nn||S===oc||S===mo?i.NEAREST:i.LINEAR}function O(S){let M=S.target;M.removeEventListener("dispose",O),T(M),M.isVideoTexture&&h.delete(M)}function re(S){let M=S.target;M.removeEventListener("dispose",re),ee(M)}function T(S){let M=n.get(S);if(M.__webglInit===void 0)return;let Q=S.source,oe=d.get(Q);if(oe){let de=oe[M.__cacheKey];de.usedTimes--,de.usedTimes===0&&I(S),Object.keys(oe).length===0&&d.delete(Q)}n.remove(S)}function I(S){let M=n.get(S);i.deleteTexture(M.__webglTexture);let Q=S.source,oe=d.get(Q);delete oe[M.__cacheKey],a.memory.textures--}function ee(S){let M=S.texture,Q=n.get(S),oe=n.get(M);if(oe.__webglTexture!==void 0&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(Q.__webglFramebuffer[de]))for(let Ee=0;Ee<Q.__webglFramebuffer[de].length;Ee++)i.deleteFramebuffer(Q.__webglFramebuffer[de][Ee]);else i.deleteFramebuffer(Q.__webglFramebuffer[de]);Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer[de])}else{if(Array.isArray(Q.__webglFramebuffer))for(let de=0;de<Q.__webglFramebuffer.length;de++)i.deleteFramebuffer(Q.__webglFramebuffer[de]);else i.deleteFramebuffer(Q.__webglFramebuffer);if(Q.__webglDepthbuffer&&i.deleteRenderbuffer(Q.__webglDepthbuffer),Q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Q.__webglMultisampledFramebuffer),Q.__webglColorRenderbuffer)for(let de=0;de<Q.__webglColorRenderbuffer.length;de++)Q.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(Q.__webglColorRenderbuffer[de]);Q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Q.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let de=0,Ee=M.length;de<Ee;de++){let Ne=n.get(M[de]);Ne.__webglTexture&&(i.deleteTexture(Ne.__webglTexture),a.memory.textures--),n.remove(M[de])}n.remove(M),n.remove(S)}let me=0;function Re(){me=0}function X(){let S=me;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),me+=1,S}function se(S){let M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function ue(S,M){let Q=n.get(S);if(S.isVideoTexture&&Ie(S),S.isRenderTargetTexture===!1&&S.version>0&&Q.__version!==S.version){let oe=S.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(Q,S,M);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+M)}function Ae(S,M){let Q=n.get(S);if(S.version>0&&Q.__version!==S.version){R(Q,S,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+M)}function we(S,M){let Q=n.get(S);if(S.version>0&&Q.__version!==S.version){R(Q,S,M);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+M)}function C(S,M){let Q=n.get(S);if(S.version>0&&Q.__version!==S.version){w(Q,S,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+M)}let Z={[ea]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},U={[nn]:i.NEAREST,[oc]:i.NEAREST_MIPMAP_NEAREST,[mo]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Wh]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},H={[nf]:i.NEVER,[lf]:i.ALWAYS,[sf]:i.LESS,[Gl]:i.LEQUAL,[rf]:i.EQUAL,[cf]:i.GEQUAL,[of]:i.GREATER,[af]:i.NOTEQUAL};function k(S,M,Q){if(Q?(i.texParameteri(S,i.TEXTURE_WRAP_S,Z[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Z[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Z[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,U[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,U[M.minFilter])):(i.texParameteri(S,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(S,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==wn||M.wrapT!==wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(S,i.TEXTURE_MAG_FILTER,V(M.magFilter)),i.texParameteri(S,i.TEXTURE_MIN_FILTER,V(M.minFilter)),M.minFilter!==nn&&M.minFilter!==gn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,H[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let oe=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===nn||M.minFilter!==mo&&M.minFilter!==Ds||M.type===si&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===Us&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(S,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function _(S,M){let Q=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",O));let oe=M.source,de=d.get(oe);de===void 0&&(de={},d.set(oe,de));let Ee=se(M);if(Ee!==S.__cacheKey){de[Ee]===void 0&&(de[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),de[Ee].usedTimes++;let Ne=de[S.__cacheKey];Ne!==void 0&&(de[S.__cacheKey].usedTimes--,Ne.usedTimes===0&&I(M)),S.__cacheKey=Ee,S.__webglTexture=de[Ee].texture}return Q}function R(S,M,Q){let oe=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=i.TEXTURE_3D);let de=_(S,M),Ee=M.source;t.bindTexture(oe,S.__webglTexture,i.TEXTURE0+Q);let Ne=n.get(Ee);if(Ee.version!==Ne.__version||de===!0){t.activeTexture(i.TEXTURE0+Q);let J=bt.getPrimaries(bt.workingColorSpace),Be=M.colorSpace===xn?null:bt.getPrimaries(M.colorSpace),Me=M.colorSpace===xn||J===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Je=f(M)&&p(M.image)===!1,Te=v(M.image,Je,!1,s.maxTextureSize);Te=be(M,Te);let tt=p(Te)||o,et=r.convert(M.format,M.colorSpace),Ze=r.convert(M.type),Ge=A(M.internalFormat,et,Ze,M.colorSpace,M.isVideoTexture);k(oe,M,tt);let Ve,_e=M.mipmaps,De=o&&M.isVideoTexture!==!0&&Ge!==kl,ae=Ne.__version===void 0||de===!0,ve=W(M,Te,tt);if(M.isDepthTexture)Ge=i.DEPTH_COMPONENT,o?M.type===si?Ge=i.DEPTH_COMPONENT32F:M.type===ii?Ge=i.DEPTH_COMPONENT24:M.type===Si?Ge=i.DEPTH24_STENCIL8:Ge=i.DEPTH_COMPONENT16:M.type===si&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===wi&&Ge===i.DEPTH_COMPONENT&&M.type!==Va&&M.type!==ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ii,Ze=r.convert(M.type)),M.format===us&&Ge===i.DEPTH_COMPONENT&&(Ge=i.DEPTH_STENCIL,M.type!==Si&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Si,Ze=r.convert(M.type))),ae&&(De?t.texStorage2D(i.TEXTURE_2D,1,Ge,Te.width,Te.height):t.texImage2D(i.TEXTURE_2D,0,Ge,Te.width,Te.height,0,et,Ze,null));else if(M.isDataTexture)if(_e.length>0&&tt){De&&ae&&t.texStorage2D(i.TEXTURE_2D,ve,Ge,_e[0].width,_e[0].height);for(let pe=0,F=_e.length;pe<F;pe++)Ve=_e[pe],De?t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ve.width,Ve.height,et,Ze,Ve.data):t.texImage2D(i.TEXTURE_2D,pe,Ge,Ve.width,Ve.height,0,et,Ze,Ve.data);M.generateMipmaps=!1}else De?(ae&&t.texStorage2D(i.TEXTURE_2D,ve,Ge,Te.width,Te.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te.width,Te.height,et,Ze,Te.data)):t.texImage2D(i.TEXTURE_2D,0,Ge,Te.width,Te.height,0,et,Ze,Te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){De&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ge,_e[0].width,_e[0].height,Te.depth);for(let pe=0,F=_e.length;pe<F;pe++)Ve=_e[pe],M.format!==En?et!==null?De?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Ve.width,Ve.height,Te.depth,et,Ve.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,Ge,Ve.width,Ve.height,Te.depth,0,Ve.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,Ve.width,Ve.height,Te.depth,et,Ze,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,Ge,Ve.width,Ve.height,Te.depth,0,et,Ze,Ve.data)}else{De&&ae&&t.texStorage2D(i.TEXTURE_2D,ve,Ge,_e[0].width,_e[0].height);for(let pe=0,F=_e.length;pe<F;pe++)Ve=_e[pe],M.format!==En?et!==null?De?t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,Ve.width,Ve.height,et,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,Ge,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Ve.width,Ve.height,et,Ze,Ve.data):t.texImage2D(i.TEXTURE_2D,pe,Ge,Ve.width,Ve.height,0,et,Ze,Ve.data)}else if(M.isDataArrayTexture)De?(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ge,Te.width,Te.height,Te.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,et,Ze,Te.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,Te.width,Te.height,Te.depth,0,et,Ze,Te.data);else if(M.isData3DTexture)De?(ae&&t.texStorage3D(i.TEXTURE_3D,ve,Ge,Te.width,Te.height,Te.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,et,Ze,Te.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,Te.width,Te.height,Te.depth,0,et,Ze,Te.data);else if(M.isFramebufferTexture){if(ae)if(De)t.texStorage2D(i.TEXTURE_2D,ve,Ge,Te.width,Te.height);else{let pe=Te.width,F=Te.height;for(let he=0;he<ve;he++)t.texImage2D(i.TEXTURE_2D,he,Ge,pe,F,0,et,Ze,null),pe>>=1,F>>=1}}else if(_e.length>0&&tt){De&&ae&&t.texStorage2D(i.TEXTURE_2D,ve,Ge,_e[0].width,_e[0].height);for(let pe=0,F=_e.length;pe<F;pe++)Ve=_e[pe],De?t.texSubImage2D(i.TEXTURE_2D,pe,0,0,et,Ze,Ve):t.texImage2D(i.TEXTURE_2D,pe,Ge,et,Ze,Ve);M.generateMipmaps=!1}else De?(ae&&t.texStorage2D(i.TEXTURE_2D,ve,Ge,Te.width,Te.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,et,Ze,Te)):t.texImage2D(i.TEXTURE_2D,0,Ge,et,Ze,Te);E(M,tt)&&y(oe),Ne.__version=Ee.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function w(S,M,Q){if(M.image.length!==6)return;let oe=_(S,M),de=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+Q);let Ee=n.get(de);if(de.version!==Ee.__version||oe===!0){t.activeTexture(i.TEXTURE0+Q);let Ne=bt.getPrimaries(bt.workingColorSpace),J=M.colorSpace===xn?null:bt.getPrimaries(M.colorSpace),Be=M.colorSpace===xn||Ne===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Me=M.isCompressedTexture||M.image[0].isCompressedTexture,Je=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let pe=0;pe<6;pe++)!Me&&!Je?Te[pe]=v(M.image[pe],!1,!0,s.maxCubemapSize):Te[pe]=Je?M.image[pe].image:M.image[pe],Te[pe]=be(M,Te[pe]);let tt=Te[0],et=p(tt)||o,Ze=r.convert(M.format,M.colorSpace),Ge=r.convert(M.type),Ve=A(M.internalFormat,Ze,Ge,M.colorSpace),_e=o&&M.isVideoTexture!==!0,De=Ee.__version===void 0||oe===!0,ae=W(M,tt,et);k(i.TEXTURE_CUBE_MAP,M,et);let ve;if(Me){_e&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ve,tt.width,tt.height);for(let pe=0;pe<6;pe++){ve=Te[pe].mipmaps;for(let F=0;F<ve.length;F++){let he=ve[F];M.format!==En?Ze!==null?_e?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F,0,0,he.width,he.height,Ze,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F,Ve,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F,0,0,he.width,he.height,Ze,Ge,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F,Ve,he.width,he.height,0,Ze,Ge,he.data)}}}else{ve=M.mipmaps,_e&&De&&(ve.length>0&&ae++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ve,Te[0].width,Te[0].height));for(let pe=0;pe<6;pe++)if(Je){_e?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Te[pe].width,Te[pe].height,Ze,Ge,Te[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ve,Te[pe].width,Te[pe].height,0,Ze,Ge,Te[pe].data);for(let F=0;F<ve.length;F++){let Le=ve[F].image[pe].image;_e?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F+1,0,0,Le.width,Le.height,Ze,Ge,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F+1,Ve,Le.width,Le.height,0,Ze,Ge,Le.data)}}else{_e?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ze,Ge,Te[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ve,Ze,Ge,Te[pe]);for(let F=0;F<ve.length;F++){let he=ve[F];_e?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F+1,0,0,Ze,Ge,he.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,F+1,Ve,Ze,Ge,he.image[pe])}}}E(M,et)&&y(i.TEXTURE_CUBE_MAP),Ee.__version=de.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function N(S,M,Q,oe,de,Ee){let Ne=r.convert(Q.format,Q.colorSpace),J=r.convert(Q.type),Be=A(Q.internalFormat,Ne,J,Q.colorSpace);if(!n.get(M).__hasExternalTextures){let Je=Math.max(1,M.width>>Ee),Te=Math.max(1,M.height>>Ee);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Ee,Be,Je,Te,M.depth,0,Ne,J,null):t.texImage2D(de,Ee,Be,Je,Te,0,Ne,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ce(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,de,n.get(Q).__webglTexture,0,Se(M)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,de,n.get(Q).__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(S,M,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer&&!M.stencilBuffer){let oe=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Q||ce(M)){let de=M.depthTexture;de&&de.isDepthTexture&&(de.type===si?oe=i.DEPTH_COMPONENT32F:de.type===ii&&(oe=i.DEPTH_COMPONENT24));let Ee=Se(M);ce(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,oe,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,oe,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,oe,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,S)}else if(M.depthBuffer&&M.stencilBuffer){let oe=Se(M);Q&&ce(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,i.DEPTH24_STENCIL8,M.width,M.height):ce(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,S)}else{let oe=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let de=0;de<oe.length;de++){let Ee=oe[de],Ne=r.convert(Ee.format,Ee.colorSpace),J=r.convert(Ee.type),Be=A(Ee.internalFormat,Ne,J,Ee.colorSpace),Me=Se(M);Q&&ce(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,Be,M.width,M.height):ce(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,Be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ue(M.depthTexture,0);let oe=n.get(M.depthTexture).__webglTexture,de=Se(M);if(M.depthTexture.format===wi)ce(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(M.depthTexture.format===us)ce(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function q(S){let M=n.get(S),Q=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");j(M.__webglFramebuffer,S)}else if(Q){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]=i.createRenderbuffer(),G(M.__webglDepthbuffer[oe],S,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),G(M.__webglDepthbuffer,S,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(S,M,Q){let oe=n.get(S);M!==void 0&&N(oe.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&q(S)}function D(S){let M=S.texture,Q=n.get(S),oe=n.get(M);S.addEventListener("dispose",re),S.isWebGLMultipleRenderTargets!==!0&&(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=M.version,a.memory.textures++);let de=S.isWebGLCubeRenderTarget===!0,Ee=S.isWebGLMultipleRenderTargets===!0,Ne=p(S)||o;if(de){Q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(o&&M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer[J]=[];for(let Be=0;Be<M.mipmaps.length;Be++)Q.__webglFramebuffer[J][Be]=i.createFramebuffer()}else Q.__webglFramebuffer[J]=i.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){Q.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)Q.__webglFramebuffer[J]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ee)if(s.drawBuffers){let J=S.texture;for(let Be=0,Me=J.length;Be<Me;Be++){let Je=n.get(J[Be]);Je.__webglTexture===void 0&&(Je.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&ce(S)===!1){let J=Ee?M:[M];Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Be=0;Be<J.length;Be++){let Me=J[Be];Q.__webglColorRenderbuffer[Be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[Be]);let Je=r.convert(Me.format,Me.colorSpace),Te=r.convert(Me.type),tt=A(Me.internalFormat,Je,Te,Me.colorSpace,S.isXRRenderTarget===!0),et=Se(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,tt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Q.__webglColorRenderbuffer[Be])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),G(Q.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),k(i.TEXTURE_CUBE_MAP,M,Ne);for(let J=0;J<6;J++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)N(Q.__webglFramebuffer[J][Be],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Be);else N(Q.__webglFramebuffer[J],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);E(M,Ne)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){let J=S.texture;for(let Be=0,Me=J.length;Be<Me;Be++){let Je=J[Be],Te=n.get(Je);t.bindTexture(i.TEXTURE_2D,Te.__webglTexture),k(i.TEXTURE_2D,Je,Ne),N(Q.__webglFramebuffer,S,Je,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,0),E(Je,Ne)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?J=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(J,oe.__webglTexture),k(J,M,Ne),o&&M.mipmaps&&M.mipmaps.length>0)for(let Be=0;Be<M.mipmaps.length;Be++)N(Q.__webglFramebuffer[Be],S,M,i.COLOR_ATTACHMENT0,J,Be);else N(Q.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,J,0);E(M,Ne)&&y(J),t.unbindTexture()}S.depthBuffer&&q(S)}function xe(S){let M=p(S)||o,Q=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let oe=0,de=Q.length;oe<de;oe++){let Ee=Q[oe];if(E(Ee,M)){let Ne=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,J=n.get(Ee).__webglTexture;t.bindTexture(Ne,J),y(Ne),t.unbindTexture()}}}function te(S){if(o&&S.samples>0&&ce(S)===!1){let M=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],Q=S.width,oe=S.height,de=i.COLOR_BUFFER_BIT,Ee=[],Ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=n.get(S),Be=S.isWebGLMultipleRenderTargets===!0;if(Be)for(let Me=0;Me<M.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let Me=0;Me<M.length;Me++){Ee.push(i.COLOR_ATTACHMENT0+Me),S.depthBuffer&&Ee.push(Ne);let Je=J.__ignoreDepthValues!==void 0?J.__ignoreDepthValues:!1;if(Je===!1&&(S.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),Be&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,J.__webglColorRenderbuffer[Me]),Je===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ne]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ne])),Be){let Te=n.get(M[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,Q,oe,0,0,Q,oe,de,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ee)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Be)for(let Me=0;Me<M.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,J.__webglColorRenderbuffer[Me]);let Je=n.get(M[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,J.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}}function Se(S){return Math.min(s.maxSamples,S.samples)}function ce(S){let M=n.get(S);return o&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ie(S){let M=a.render.frame;h.get(S)!==M&&(h.set(S,M),S.update())}function be(S,M){let Q=S.colorSpace,oe=S.format,de=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===na||Q!==Xn&&Q!==xn&&(bt.getTransfer(Q)===Pt?o===!1?e.has("EXT_sRGB")===!0&&oe===En?(S.format=na,S.minFilter=gn,S.generateMipmaps=!1):M=Nr.sRGBToLinear(M):(oe!==En||de!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),M}this.allocateTextureUnit=X,this.resetTextureUnits=Re,this.setTexture2D=ue,this.setTexture2DArray=Ae,this.setTexture3D=we,this.setTextureCube=C,this.rebindTextures=Ce,this.setupRenderTarget=D,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=N,this.useMultisampledRTT=ce}function Qp(i,e,t){let n=t.isWebGL2;function s(r,a=xn){let o,c=bt.getTransfer(a);if(r===ai)return i.UNSIGNED_BYTE;if(r===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Xh)return i.BYTE;if(r===qh)return i.SHORT;if(r===Va)return i.UNSIGNED_SHORT;if(r===Ul)return i.INT;if(r===ii)return i.UNSIGNED_INT;if(r===si)return i.FLOAT;if(r===Us)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Yh)return i.ALPHA;if(r===En)return i.RGBA;if(r===Zh)return i.LUMINANCE;if(r===Jh)return i.LUMINANCE_ALPHA;if(r===wi)return i.DEPTH_COMPONENT;if(r===us)return i.DEPTH_STENCIL;if(r===na)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===$h)return i.RED;if(r===Fl)return i.RED_INTEGER;if(r===Kh)return i.RG;if(r===Bl)return i.RG_INTEGER;if(r===zl)return i.RGBA_INTEGER;if(r===go||r===xo||r===_o||r===yo)if(c===Pt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===go)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===_o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===go)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===xo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===_o)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===yo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ac||r===cc||r===lc||r===hc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ac)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===cc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===kl)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===fc||r===uc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===fc)return c===Pt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===uc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===dc||r===pc||r===mc||r===gc||r===xc||r===_c||r===yc||r===vc||r===bc||r===Mc||r===Sc||r===wc||r===Ec||r===Ac)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===dc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===pc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===mc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===gc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===xc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_c)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===yc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===vc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Sc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===wc)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ec)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ac)return c===Pt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vo||r===Tc||r===Cc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===vo)return c===Pt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Tc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Cc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===jh||r===Rc||r===Pc||r===Lc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===vo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Rc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Si?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var xa=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xt=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},em={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),f=this._getHandJoint(l,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(em)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_a=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,x=null,v=t.getContextAttributes(),p=null,f=null,E=[],y=[],A=new Ue,W=null,V=new sn;V.layers.enable(1),V.viewport=new qt;let O=new sn;O.layers.enable(2),O.viewport=new qt;let re=[V,O],T=new xa;T.layers.enable(1),T.layers.enable(2);let I=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let _=E[k];return _===void 0&&(_=new Ps,E[k]=_),_.getTargetRaySpace()},this.getControllerGrip=function(k){let _=E[k];return _===void 0&&(_=new Ps,E[k]=_),_.getGripSpace()},this.getHand=function(k){let _=E[k];return _===void 0&&(_=new Ps,E[k]=_),_.getHandSpace()};function me(k){let _=y.indexOf(k.inputSource);if(_===-1)return;let R=E[_];R!==void 0&&(R.update(k.inputSource,k.frame,l||a),R.dispatchEvent({type:k.type,data:k.inputSource}))}function Re(){s.removeEventListener("select",me),s.removeEventListener("selectstart",me),s.removeEventListener("selectend",me),s.removeEventListener("squeeze",me),s.removeEventListener("squeezestart",me),s.removeEventListener("squeezeend",me),s.removeEventListener("end",Re),s.removeEventListener("inputsourceschange",X);for(let k=0;k<E.length;k++){let _=y[k];_!==null&&(y[k]=null,E[k].disconnect(_))}I=null,ee=null,e.setRenderTarget(p),m=null,d=null,u=null,s=null,f=null,H.stop(),n.isPresenting=!1,e.setPixelRatio(W),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",me),s.addEventListener("selectstart",me),s.addEventListener("selectend",me),s.addEventListener("squeeze",me),s.addEventListener("squeezestart",me),s.addEventListener("squeezeend",me),s.addEventListener("end",Re),s.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(A),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let _={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,_),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new qn(m.framebufferWidth,m.framebufferHeight,{format:En,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let _=null,R=null,w=null;v.depth&&(w=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_=v.stencil?us:wi,R=v.stencil?Si:ii);let N={colorFormat:t.RGBA8,depthFormat:w,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(N),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new qn(d.textureWidth,d.textureHeight,{format:En,type:ai,depthTexture:new Wr(d.textureWidth,d.textureHeight,R,void 0,void 0,void 0,void 0,void 0,void 0,_),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let G=e.properties.get(f);G.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function X(k){for(let _=0;_<k.removed.length;_++){let R=k.removed[_],w=y.indexOf(R);w>=0&&(y[w]=null,E[w].disconnect(R))}for(let _=0;_<k.added.length;_++){let R=k.added[_],w=y.indexOf(R);if(w===-1){for(let G=0;G<E.length;G++)if(G>=y.length){y.push(R),w=G;break}else if(y[G]===null){y[G]=R,w=G;break}if(w===-1)break}let N=E[w];N&&N.connect(R)}}let se=new $,ue=new $;function Ae(k,_,R){se.setFromMatrixPosition(_.matrixWorld),ue.setFromMatrixPosition(R.matrixWorld);let w=se.distanceTo(ue),N=_.projectionMatrix.elements,G=R.projectionMatrix.elements,j=N[14]/(N[10]-1),q=N[14]/(N[10]+1),Ce=(N[9]+1)/N[5],D=(N[9]-1)/N[5],xe=(N[8]-1)/N[0],te=(G[8]+1)/G[0],Se=j*xe,ce=j*te,Ie=w/(-xe+te),be=Ie*-xe;_.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(be),k.translateZ(Ie),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let S=j+Ie,M=q+Ie,Q=Se-be,oe=ce+(w-be),de=Ce*q/M*S,Ee=D*q/M*S;k.projectionMatrix.makePerspective(Q,oe,de,Ee,S,M),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function we(k,_){_===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(_.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;T.near=O.near=V.near=k.near,T.far=O.far=V.far=k.far,(I!==T.near||ee!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),I=T.near,ee=T.far);let _=k.parent,R=T.cameras;we(T,_);for(let w=0;w<R.length;w++)we(R[w],_);R.length===2?Ae(T,V,O):T.projectionMatrix.copy(V.projectionMatrix),C(k,T,_)};function C(k,_,R){R===null?k.matrix.copy(_.matrixWorld):(k.matrix.copy(R.matrixWorld),k.matrix.invert(),k.matrix.multiply(_.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(_.projectionMatrix),k.projectionMatrixInverse.copy(_.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ia*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)};let Z=null;function U(k,_){if(h=_.getViewerPose(l||a),x=_,h!==null){let R=h.views;m!==null&&(e.setRenderTargetFramebuffer(f,m.framebuffer),e.setRenderTarget(f));let w=!1;R.length!==T.cameras.length&&(T.cameras.length=0,w=!0);for(let N=0;N<R.length;N++){let G=R[N],j=null;if(m!==null)j=m.getViewport(G);else{let Ce=u.getViewSubImage(d,G);j=Ce.viewport,N===0&&(e.setRenderTargetTextures(f,Ce.colorTexture,d.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(f))}let q=re[N];q===void 0&&(q=new sn,q.layers.enable(N),q.viewport=new qt,re[N]=q),q.matrix.fromArray(G.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(G.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(j.x,j.y,j.width,j.height),N===0&&(T.matrix.copy(q.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),w===!0&&T.cameras.push(q)}}for(let R=0;R<E.length;R++){let w=y[R],N=E[R];w!==null&&N!==void 0&&N.update(w,_,l||a)}Z&&Z(k,_),_.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_}),x=null}let H=new Yl;H.setAnimationLoop(U),this.setAnimationLoop=function(k){Z=k},this.dispose=function(){}}};function tm(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,ql(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,E,y,A){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,A)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),v(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,E,y):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===ln&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===ln&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let E=e.get(f).envMap;if(E&&(p.envMap.value=E,p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let y=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*y,t(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,E,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*E,p.scale.value=y*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),e.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,E){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ln&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){let E=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nm(i,e,t,n){let s={},r={},a=[],o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(E,y){let A=y.program;n.uniformBlockBinding(E,A)}function l(E,y){let A=s[E.id];A===void 0&&(x(E),A=h(E),s[E.id]=A,E.addEventListener("dispose",p));let W=y.program;n.updateUBOMapping(E,W);let V=e.render.frame;r[E.id]!==V&&(d(E),r[E.id]=V)}function h(E){let y=u();E.__bindingPointIndex=y;let A=i.createBuffer(),W=E.__size,V=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,W,V),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,A),A}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let y=s[E.id],A=E.uniforms,W=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let V=0,O=A.length;V<O;V++){let re=Array.isArray(A[V])?A[V]:[A[V]];for(let T=0,I=re.length;T<I;T++){let ee=re[T];if(m(ee,V,T,W)===!0){let me=ee.__offset,Re=Array.isArray(ee.value)?ee.value:[ee.value],X=0;for(let se=0;se<Re.length;se++){let ue=Re[se],Ae=v(ue);typeof ue=="number"||typeof ue=="boolean"?(ee.__data[0]=ue,i.bufferSubData(i.UNIFORM_BUFFER,me+X,ee.__data)):ue.isMatrix3?(ee.__data[0]=ue.elements[0],ee.__data[1]=ue.elements[1],ee.__data[2]=ue.elements[2],ee.__data[3]=0,ee.__data[4]=ue.elements[3],ee.__data[5]=ue.elements[4],ee.__data[6]=ue.elements[5],ee.__data[7]=0,ee.__data[8]=ue.elements[6],ee.__data[9]=ue.elements[7],ee.__data[10]=ue.elements[8],ee.__data[11]=0):(ue.toArray(ee.__data,X),X+=Ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,me,ee.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,y,A,W){let V=E.value,O=y+"_"+A;if(W[O]===void 0)return typeof V=="number"||typeof V=="boolean"?W[O]=V:W[O]=V.clone(),!0;{let re=W[O];if(typeof V=="number"||typeof V=="boolean"){if(re!==V)return W[O]=V,!0}else if(re.equals(V)===!1)return re.copy(V),!0}return!1}function x(E){let y=E.uniforms,A=0,W=16;for(let O=0,re=y.length;O<re;O++){let T=Array.isArray(y[O])?y[O]:[y[O]];for(let I=0,ee=T.length;I<ee;I++){let me=T[I],Re=Array.isArray(me.value)?me.value:[me.value];for(let X=0,se=Re.length;X<se;X++){let ue=Re[X],Ae=v(ue),we=A%W;we!==0&&W-we<Ae.boundary&&(A+=W-we),me.__data=new Float32Array(Ae.storage/Float32Array.BYTES_PER_ELEMENT),me.__offset=A,A+=Ae.storage}}}let V=A%W;return V>0&&(A+=W-V),E.__size=A,E.__cache={},this}function v(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function p(E){let y=E.target;y.removeEventListener("dispose",p);let A=a.indexOf(y.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Bs=class{constructor(e={}){let{canvas:t=ff(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let m=new Uint32Array(4),x=new Int32Array(4),v=null,p=null,f=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wt,this._useLegacyLights=!1,this.toneMapping=oi,this.toneMappingExposure=1;let y=this,A=!1,W=0,V=0,O=null,re=-1,T=null,I=new qt,ee=new qt,me=null,Re=new ut(0),X=0,se=t.width,ue=t.height,Ae=1,we=null,C=null,Z=new qt(0,0,se,ue),U=new qt(0,0,se,ue),H=!1,k=new Fs,_=!1,R=!1,w=null,N=new Et,G=new Ue,j=new $,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ce(){return O===null?Ae:1}let D=n;function xe(L,ne){for(let fe=0;fe<L.length;fe++){let ge=L[fe],le=t.getContext(ge,ne);if(le!==null)return le}return null}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){let ne=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&ne.shift(),D=xe(ne,L),D===null)throw xe(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let te,Se,ce,Ie,be,S,M,Q,oe,de,Ee,Ne,J,Be,Me,Je,Te,tt,et,Ze,Ge,Ve,_e,De;function ae(){te=new b0(D),Se=new m0(D,te,e),te.init(Se),Ve=new Qp(D,te,Se),ce=new Kp(D,te,Se),Ie=new w0(D),be=new zp,S=new jp(D,te,ce,be,Se,Ve,Ie),M=new x0(y),Q=new v0(y),oe=new If(D,Se),_e=new d0(D,te,oe,Se),de=new M0(D,oe,Ie,_e),Ee=new C0(D,de,oe,Ie),et=new T0(D,Se,S),Je=new g0(be),Ne=new Bp(y,M,Q,te,Se,_e,Je),J=new tm(y,be),Be=new Vp,Me=new Yp(te,Se),tt=new u0(y,M,Q,ce,Ee,d,c),Te=new $p(y,Ee,Se),De=new nm(D,Ie,Se,ce),Ze=new p0(D,te,Ie,Se),Ge=new S0(D,te,Ie,Se),Ie.programs=Ne.programs,y.capabilities=Se,y.extensions=te,y.properties=be,y.renderLists=Be,y.shadowMap=Te,y.state=ce,y.info=Ie}ae();let ve=new _a(y,D);this.xr=ve,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=te.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=te.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(L){L!==void 0&&(Ae=L,this.setSize(se,ue,!1))},this.getSize=function(L){return L.set(se,ue)},this.setSize=function(L,ne,fe=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=L,ue=ne,t.width=Math.floor(L*Ae),t.height=Math.floor(ne*Ae),fe===!0&&(t.style.width=L+"px",t.style.height=ne+"px"),this.setViewport(0,0,L,ne)},this.getDrawingBufferSize=function(L){return L.set(se*Ae,ue*Ae).floor()},this.setDrawingBufferSize=function(L,ne,fe){se=L,ue=ne,Ae=fe,t.width=Math.floor(L*fe),t.height=Math.floor(ne*fe),this.setViewport(0,0,L,ne)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(Z)},this.setViewport=function(L,ne,fe,ge){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,ne,fe,ge),ce.viewport(I.copy(Z).multiplyScalar(Ae).floor())},this.getScissor=function(L){return L.copy(U)},this.setScissor=function(L,ne,fe,ge){L.isVector4?U.set(L.x,L.y,L.z,L.w):U.set(L,ne,fe,ge),ce.scissor(ee.copy(U).multiplyScalar(Ae).floor())},this.getScissorTest=function(){return H},this.setScissorTest=function(L){ce.setScissorTest(H=L)},this.setOpaqueSort=function(L){we=L},this.setTransparentSort=function(L){C=L},this.getClearColor=function(L){return L.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(L=!0,ne=!0,fe=!0){let ge=0;if(L){let le=!1;if(O!==null){let ke=O.texture.format;le=ke===zl||ke===Bl||ke===Fl}if(le){let ke=O.texture.type,We=ke===ai||ke===ii||ke===Va||ke===Si||ke===Nl||ke===Ol,Ke=tt.getClearColor(),qe=tt.getClearAlpha(),Xe=Ke.r,nt=Ke.g,je=Ke.b;We?(m[0]=Xe,m[1]=nt,m[2]=je,m[3]=qe,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Xe,x[1]=nt,x[2]=je,x[3]=qe,D.clearBufferiv(D.COLOR,0,x))}else ge|=D.COLOR_BUFFER_BIT}ne&&(ge|=D.DEPTH_BUFFER_BIT),fe&&(ge|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Be.dispose(),Me.dispose(),be.dispose(),M.dispose(),Q.dispose(),Ee.dispose(),_e.dispose(),De.dispose(),Ne.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",mt),ve.removeEventListener("sessionend",pt),w&&(w.dispose(),w=null),Dt.stop()};function pe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let L=Ie.autoReset,ne=Te.enabled,fe=Te.autoUpdate,ge=Te.needsUpdate,le=Te.type;ae(),Ie.autoReset=L,Te.enabled=ne,Te.autoUpdate=fe,Te.needsUpdate=ge,Te.type=le}function he(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Le(L){let ne=L.target;ne.removeEventListener("dispose",Le),ze(ne)}function ze(L){He(L),be.remove(L)}function He(L){let ne=be.get(L).programs;ne!==void 0&&(ne.forEach(function(fe){Ne.releaseProgram(fe)}),L.isShaderMaterial&&Ne.releaseShaderCache(L))}this.renderBufferDirect=function(L,ne,fe,ge,le,ke){ne===null&&(ne=q);let We=le.isMesh&&le.matrixWorld.determinant()<0,Ke=Zn(L,ne,fe,ge,le);ce.setMaterial(ge,We);let qe=fe.index,Xe=1;if(ge.wireframe===!0){if(qe=de.getWireframeAttribute(fe),qe===void 0)return;Xe=2}let nt=fe.drawRange,je=fe.attributes.position,Mt=nt.start*Xe,Yt=(nt.start+nt.count)*Xe;ke!==null&&(Mt=Math.max(Mt,ke.start*Xe),Yt=Math.min(Yt,(ke.start+ke.count)*Xe)),qe!==null?(Mt=Math.max(Mt,0),Yt=Math.min(Yt,qe.count)):je!=null&&(Mt=Math.max(Mt,0),Yt=Math.min(Yt,je.count));let Ut=Yt-Mt;if(Ut<0||Ut===1/0)return;_e.setup(le,ge,Ke,fe,qe);let pn,_t=Ze;if(qe!==null&&(pn=oe.get(qe),_t=Ge,_t.setIndex(pn)),le.isMesh)ge.wireframe===!0?(ce.setLineWidth(ge.wireframeLinewidth*Ce()),_t.setMode(D.LINES)):_t.setMode(D.TRIANGLES);else if(le.isLine){let Ye=ge.linewidth;Ye===void 0&&(Ye=1),ce.setLineWidth(Ye*Ce()),le.isLineSegments?_t.setMode(D.LINES):le.isLineLoop?_t.setMode(D.LINE_LOOP):_t.setMode(D.LINE_STRIP)}else le.isPoints?_t.setMode(D.POINTS):le.isSprite&&_t.setMode(D.TRIANGLES);if(le.isBatchedMesh)_t.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else if(le.isInstancedMesh)_t.renderInstances(Mt,Ut,le.count);else if(fe.isInstancedBufferGeometry){let Ye=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Oi=Math.min(fe.instanceCount,Ye);_t.renderInstances(Mt,Ut,Oi)}else _t.render(Mt,Ut)};function it(L,ne,fe){L.transparent===!0&&L.side===Gn&&L.forceSinglePass===!1?(L.side=ln,L.needsUpdate=!0,Di(L,ne,fe),L.side=li,L.needsUpdate=!0,Di(L,ne,fe),L.side=Gn):Di(L,ne,fe)}this.compile=function(L,ne,fe=null){fe===null&&(fe=L),p=Me.get(fe),p.init(),E.push(p),fe.traverseVisible(function(le){le.isLight&&le.layers.test(ne.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),L!==fe&&L.traverseVisible(function(le){le.isLight&&le.layers.test(ne.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights(y._useLegacyLights);let ge=new Set;return L.traverse(function(le){let ke=le.material;if(ke)if(Array.isArray(ke))for(let We=0;We<ke.length;We++){let Ke=ke[We];it(Ke,fe,le),ge.add(Ke)}else it(ke,fe,le),ge.add(ke)}),E.pop(),p=null,ge},this.compileAsync=function(L,ne,fe=null){let ge=this.compile(L,ne,fe);return new Promise(le=>{function ke(){if(ge.forEach(function(We){be.get(We).currentProgram.isReady()&&ge.delete(We)}),ge.size===0){le(L);return}setTimeout(ke,10)}te.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let at=null;function yt(L){at&&at(L)}function mt(){Dt.stop()}function pt(){Dt.start()}let Dt=new Yl;Dt.setAnimationLoop(yt),typeof self<"u"&&Dt.setContext(self),this.setAnimationLoop=function(L){at=L,ve.setAnimationLoop(L),L===null?Dt.stop():Dt.start()},ve.addEventListener("sessionstart",mt),ve.addEventListener("sessionend",pt),this.render=function(L,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(ne),ne=ve.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,ne,O),p=Me.get(L,E.length),p.init(),E.push(p),N.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),k.setFromProjectionMatrix(N),R=this.localClippingEnabled,_=Je.init(this.clippingPlanes,R),v=Be.get(L,f.length),v.init(),f.push(v),$e(L,ne,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(we,C),this.info.render.frame++,_===!0&&Je.beginShadows();let fe=p.state.shadowsArray;if(Te.render(fe,L,ne),_===!0&&Je.endShadows(),this.info.autoReset===!0&&this.info.reset(),tt.render(v,L),p.setupLights(y._useLegacyLights),ne.isArrayCamera){let ge=ne.cameras;for(let le=0,ke=ge.length;le<ke;le++){let We=ge[le];Zs(v,L,We,We.viewport)}}else Zs(v,L,ne);O!==null&&(S.updateMultisampleRenderTarget(O),S.updateRenderTargetMipmap(O)),L.isScene===!0&&L.onAfterRender(y,L,ne),_e.resetDefaultState(),re=-1,T=null,E.pop(),E.length>0?p=E[E.length-1]:p=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function $e(L,ne,fe,ge){if(L.visible===!1)return;if(L.layers.test(ne.layers)){if(L.isGroup)fe=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ne);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||k.intersectsSprite(L)){ge&&j.setFromMatrixPosition(L.matrixWorld).applyMatrix4(N);let We=Ee.update(L),Ke=L.material;Ke.visible&&v.push(L,We,Ke,fe,j.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||k.intersectsObject(L))){let We=Ee.update(L),Ke=L.material;if(ge&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),j.copy(L.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),j.copy(We.boundingSphere.center)),j.applyMatrix4(L.matrixWorld).applyMatrix4(N)),Array.isArray(Ke)){let qe=We.groups;for(let Xe=0,nt=qe.length;Xe<nt;Xe++){let je=qe[Xe],Mt=Ke[je.materialIndex];Mt&&Mt.visible&&v.push(L,We,Mt,fe,j.z,je)}}else Ke.visible&&v.push(L,We,Ke,fe,j.z,null)}}let ke=L.children;for(let We=0,Ke=ke.length;We<Ke;We++)$e(ke[We],ne,fe,ge)}function Zs(L,ne,fe,ge){let le=L.opaque,ke=L.transmissive,We=L.transparent;p.setupLightsView(fe),_===!0&&Je.setGlobalState(y.clippingPlanes,fe),ke.length>0&&vs(le,ke,ne,fe),ge&&ce.viewport(I.copy(ge)),le.length>0&&Ii(le,ne,fe),ke.length>0&&Ii(ke,ne,fe),We.length>0&&Ii(We,ne,fe),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function vs(L,ne,fe,ge){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;let ke=Se.isWebGL2;w===null&&(w=new qn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")?Us:ai,minFilter:Ds,samples:ke?4:0})),y.getDrawingBufferSize(G),ke?w.setSize(G.x,G.y):w.setSize(sa(G.x),sa(G.y));let We=y.getRenderTarget();y.setRenderTarget(w),y.getClearColor(Re),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear();let Ke=y.toneMapping;y.toneMapping=oi,Ii(L,fe,ge),S.updateMultisampleRenderTarget(w),S.updateRenderTargetMipmap(w);let qe=!1;for(let Xe=0,nt=ne.length;Xe<nt;Xe++){let je=ne[Xe],Mt=je.object,Yt=je.geometry,Ut=je.material,pn=je.group;if(Ut.side===Gn&&Mt.layers.test(ge.layers)){let _t=Ut.side;Ut.side=ln,Ut.needsUpdate=!0,Js(Mt,fe,ge,Yt,Ut,pn),Ut.side=_t,Ut.needsUpdate=!0,qe=!0}}qe===!0&&(S.updateMultisampleRenderTarget(w),S.updateRenderTargetMipmap(w)),y.setRenderTarget(We),y.setClearColor(Re,X),y.toneMapping=Ke}function Ii(L,ne,fe){let ge=ne.isScene===!0?ne.overrideMaterial:null;for(let le=0,ke=L.length;le<ke;le++){let We=L[le],Ke=We.object,qe=We.geometry,Xe=ge===null?We.material:ge,nt=We.group;Ke.layers.test(fe.layers)&&Js(Ke,ne,fe,qe,Xe,nt)}}function Js(L,ne,fe,ge,le,ke){L.onBeforeRender(y,ne,fe,ge,le,ke),L.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),le.onBeforeRender(y,ne,fe,ge,L,ke),le.transparent===!0&&le.side===Gn&&le.forceSinglePass===!1?(le.side=ln,le.needsUpdate=!0,y.renderBufferDirect(fe,ne,ge,le,L,ke),le.side=li,le.needsUpdate=!0,y.renderBufferDirect(fe,ne,ge,le,L,ke),le.side=Gn):y.renderBufferDirect(fe,ne,ge,le,L,ke),L.onAfterRender(y,ne,fe,ge,le,ke)}function Di(L,ne,fe){ne.isScene!==!0&&(ne=q);let ge=be.get(L),le=p.state.lights,ke=p.state.shadowsArray,We=le.state.version,Ke=Ne.getParameters(L,le.state,ke,ne,fe),qe=Ne.getProgramCacheKey(Ke),Xe=ge.programs;ge.environment=L.isMeshStandardMaterial?ne.environment:null,ge.fog=ne.fog,ge.envMap=(L.isMeshStandardMaterial?Q:M).get(L.envMap||ge.environment),Xe===void 0&&(L.addEventListener("dispose",Le),Xe=new Map,ge.programs=Xe);let nt=Xe.get(qe);if(nt!==void 0){if(ge.currentProgram===nt&&ge.lightsStateVersion===We)return Ni(L,Ke),nt}else Ke.uniforms=Ne.getUniforms(L),L.onBuild(fe,Ke,y),L.onBeforeCompile(Ke,y),nt=Ne.acquireProgram(Ke,qe),Xe.set(qe,nt),ge.uniforms=Ke.uniforms;let je=ge.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(je.clippingPlanes=Je.uniform),Ni(L,Ke),ge.needsLights=Ln(L),ge.lightsStateVersion=We,ge.needsLights&&(je.ambientLightColor.value=le.state.ambient,je.lightProbe.value=le.state.probe,je.directionalLights.value=le.state.directional,je.directionalLightShadows.value=le.state.directionalShadow,je.spotLights.value=le.state.spot,je.spotLightShadows.value=le.state.spotShadow,je.rectAreaLights.value=le.state.rectArea,je.ltc_1.value=le.state.rectAreaLTC1,je.ltc_2.value=le.state.rectAreaLTC2,je.pointLights.value=le.state.point,je.pointLightShadows.value=le.state.pointShadow,je.hemisphereLights.value=le.state.hemi,je.directionalShadowMap.value=le.state.directionalShadowMap,je.directionalShadowMatrix.value=le.state.directionalShadowMatrix,je.spotShadowMap.value=le.state.spotShadowMap,je.spotLightMatrix.value=le.state.spotLightMatrix,je.spotLightMap.value=le.state.spotLightMap,je.pointShadowMap.value=le.state.pointShadowMap,je.pointShadowMatrix.value=le.state.pointShadowMatrix),ge.currentProgram=nt,ge.uniformsList=null,nt}function Ui(L){if(L.uniformsList===null){let ne=L.currentProgram.getUniforms();L.uniformsList=ls.seqWithValue(ne.seq,L.uniforms)}return L.uniformsList}function Ni(L,ne){let fe=be.get(L);fe.outputColorSpace=ne.outputColorSpace,fe.batching=ne.batching,fe.instancing=ne.instancing,fe.instancingColor=ne.instancingColor,fe.skinning=ne.skinning,fe.morphTargets=ne.morphTargets,fe.morphNormals=ne.morphNormals,fe.morphColors=ne.morphColors,fe.morphTargetsCount=ne.morphTargetsCount,fe.numClippingPlanes=ne.numClippingPlanes,fe.numIntersection=ne.numClipIntersection,fe.vertexAlphas=ne.vertexAlphas,fe.vertexTangents=ne.vertexTangents,fe.toneMapping=ne.toneMapping}function Zn(L,ne,fe,ge,le){ne.isScene!==!0&&(ne=q),S.resetTextureUnits();let ke=ne.fog,We=ge.isMeshStandardMaterial?ne.environment:null,Ke=O===null?y.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Xn,qe=(ge.isMeshStandardMaterial?Q:M).get(ge.envMap||We),Xe=ge.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,nt=!!fe.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),je=!!fe.morphAttributes.position,Mt=!!fe.morphAttributes.normal,Yt=!!fe.morphAttributes.color,Ut=oi;ge.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ut=y.toneMapping);let pn=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,_t=pn!==void 0?pn.length:0,Ye=be.get(ge),Oi=p.state.lights;if(_===!0&&(R===!0||L!==T)){let on=L===T&&ge.id===re;Je.setState(ge,L,on)}let Tt=!1;ge.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Oi.state.version||Ye.outputColorSpace!==Ke||le.isBatchedMesh&&Ye.batching===!1||!le.isBatchedMesh&&Ye.batching===!0||le.isInstancedMesh&&Ye.instancing===!1||!le.isInstancedMesh&&Ye.instancing===!0||le.isSkinnedMesh&&Ye.skinning===!1||!le.isSkinnedMesh&&Ye.skinning===!0||le.isInstancedMesh&&Ye.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ye.instancingColor===!1&&le.instanceColor!==null||Ye.envMap!==qe||ge.fog===!0&&Ye.fog!==ke||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==Je.numPlanes||Ye.numIntersection!==Je.numIntersection)||Ye.vertexAlphas!==Xe||Ye.vertexTangents!==nt||Ye.morphTargets!==je||Ye.morphNormals!==Mt||Ye.morphColors!==Yt||Ye.toneMapping!==Ut||Se.isWebGL2===!0&&Ye.morphTargetsCount!==_t)&&(Tt=!0):(Tt=!0,Ye.__version=ge.version);let On=Ye.currentProgram;Tt===!0&&(On=Di(ge,ne,le));let Fi=!1,kt=!1,mi=!1,st=On.getUniforms(),In=Ye.uniforms;if(ce.useProgram(On.program)&&(Fi=!0,kt=!0,mi=!0),ge.id!==re&&(re=ge.id,kt=!0),Fi||T!==L){st.setValue(D,"projectionMatrix",L.projectionMatrix),st.setValue(D,"viewMatrix",L.matrixWorldInverse);let on=st.map.cameraPosition;on!==void 0&&on.setValue(D,j.setFromMatrixPosition(L.matrixWorld)),Se.logarithmicDepthBuffer&&st.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&st.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),T!==L&&(T=L,kt=!0,mi=!0)}if(le.isSkinnedMesh){st.setOptional(D,le,"bindMatrix"),st.setOptional(D,le,"bindMatrixInverse");let on=le.skeleton;on&&(Se.floatVertexTextures?(on.boneTexture===null&&on.computeBoneTexture(),st.setValue(D,"boneTexture",on.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}le.isBatchedMesh&&(st.setOptional(D,le,"batchingTexture"),st.setValue(D,"batchingTexture",le._matricesTexture,S));let Bi=fe.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0&&Se.isWebGL2===!0)&&et.update(le,fe,On),(kt||Ye.receiveShadow!==le.receiveShadow)&&(Ye.receiveShadow=le.receiveShadow,st.setValue(D,"receiveShadow",le.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(In.envMap.value=qe,In.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),kt&&(st.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&Wt(In,mi),ke&&ge.fog===!0&&J.refreshFogUniforms(In,ke),J.refreshMaterialUniforms(In,ge,Ae,ue,w),ls.upload(D,Ui(Ye),In,S)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(ls.upload(D,Ui(Ye),In,S),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&st.setValue(D,"center",le.center),st.setValue(D,"modelViewMatrix",le.modelViewMatrix),st.setValue(D,"normalMatrix",le.normalMatrix),st.setValue(D,"modelMatrix",le.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let on=ge.uniformsGroups;for(let Jn=0,bs=on.length;Jn<bs;Jn++)if(Se.isWebGL2){let zi=on[Jn];De.update(zi,On),De.bind(zi,On)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return On}function Wt(L,ne){L.ambientLightColor.needsUpdate=ne,L.lightProbe.needsUpdate=ne,L.directionalLights.needsUpdate=ne,L.directionalLightShadows.needsUpdate=ne,L.pointLights.needsUpdate=ne,L.pointLightShadows.needsUpdate=ne,L.spotLights.needsUpdate=ne,L.spotLightShadows.needsUpdate=ne,L.rectAreaLights.needsUpdate=ne,L.hemisphereLights.needsUpdate=ne}function Ln(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(L,ne,fe){be.get(L.texture).__webglTexture=ne,be.get(L.depthTexture).__webglTexture=fe;let ge=be.get(L);ge.__hasExternalTextures=!0,ge.__hasExternalTextures&&(ge.__autoAllocateDepthBuffer=fe===void 0,ge.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(L,ne){let fe=be.get(L);fe.__webglFramebuffer=ne,fe.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(L,ne=0,fe=0){O=L,W=ne,V=fe;let ge=!0,le=null,ke=!1,We=!1;if(L){let qe=be.get(L);qe.__useDefaultFramebuffer!==void 0?(ce.bindFramebuffer(D.FRAMEBUFFER,null),ge=!1):qe.__webglFramebuffer===void 0?S.setupRenderTarget(L):qe.__hasExternalTextures&&S.rebindTextures(L,be.get(L.texture).__webglTexture,be.get(L.depthTexture).__webglTexture);let Xe=L.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(We=!0);let nt=be.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(nt[ne])?le=nt[ne][fe]:le=nt[ne],ke=!0):Se.isWebGL2&&L.samples>0&&S.useMultisampledRTT(L)===!1?le=be.get(L).__webglMultisampledFramebuffer:Array.isArray(nt)?le=nt[fe]:le=nt,I.copy(L.viewport),ee.copy(L.scissor),me=L.scissorTest}else I.copy(Z).multiplyScalar(Ae).floor(),ee.copy(U).multiplyScalar(Ae).floor(),me=H;if(ce.bindFramebuffer(D.FRAMEBUFFER,le)&&Se.drawBuffers&&ge&&ce.drawBuffers(L,le),ce.viewport(I),ce.scissor(ee),ce.setScissorTest(me),ke){let qe=be.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+ne,qe.__webglTexture,fe)}else if(We){let qe=be.get(L.texture),Xe=ne||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,fe||0,Xe)}re=-1},this.readRenderTargetPixels=function(L,ne,fe,ge,le,ke,We){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ke=be.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&We!==void 0&&(Ke=Ke[We]),Ke){ce.bindFramebuffer(D.FRAMEBUFFER,Ke);try{let qe=L.texture,Xe=qe.format,nt=qe.type;if(Xe!==En&&Ve.convert(Xe)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let je=nt===Us&&(te.has("EXT_color_buffer_half_float")||Se.isWebGL2&&te.has("EXT_color_buffer_float"));if(nt!==ai&&Ve.convert(nt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(nt===si&&(Se.isWebGL2||te.has("OES_texture_float")||te.has("WEBGL_color_buffer_float")))&&!je){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=L.width-ge&&fe>=0&&fe<=L.height-le&&D.readPixels(ne,fe,ge,le,Ve.convert(Xe),Ve.convert(nt),ke)}finally{let qe=O!==null?be.get(O).__webglFramebuffer:null;ce.bindFramebuffer(D.FRAMEBUFFER,qe)}}},this.copyFramebufferToTexture=function(L,ne,fe=0){let ge=Math.pow(2,-fe),le=Math.floor(ne.image.width*ge),ke=Math.floor(ne.image.height*ge);S.setTexture2D(ne,0),D.copyTexSubImage2D(D.TEXTURE_2D,fe,0,0,L.x,L.y,le,ke),ce.unbindTexture()},this.copyTextureToTexture=function(L,ne,fe,ge=0){let le=ne.image.width,ke=ne.image.height,We=Ve.convert(fe.format),Ke=Ve.convert(fe.type);S.setTexture2D(fe,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,fe.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,fe.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,fe.unpackAlignment),ne.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ge,L.x,L.y,le,ke,We,Ke,ne.image.data):ne.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ge,L.x,L.y,ne.mipmaps[0].width,ne.mipmaps[0].height,We,ne.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,ge,L.x,L.y,We,Ke,ne.image),ge===0&&fe.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(L,ne,fe,ge,le=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ke=L.max.x-L.min.x+1,We=L.max.y-L.min.y+1,Ke=L.max.z-L.min.z+1,qe=Ve.convert(ge.format),Xe=Ve.convert(ge.type),nt;if(ge.isData3DTexture)S.setTexture3D(ge,0),nt=D.TEXTURE_3D;else if(ge.isDataArrayTexture||ge.isCompressedArrayTexture)S.setTexture2DArray(ge,0),nt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,ge.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ge.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,ge.unpackAlignment);let je=D.getParameter(D.UNPACK_ROW_LENGTH),Mt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Yt=D.getParameter(D.UNPACK_SKIP_PIXELS),Ut=D.getParameter(D.UNPACK_SKIP_ROWS),pn=D.getParameter(D.UNPACK_SKIP_IMAGES),_t=fe.isCompressedTexture?fe.mipmaps[le]:fe.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,_t.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_t.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,L.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,L.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,L.min.z),fe.isDataTexture||fe.isData3DTexture?D.texSubImage3D(nt,le,ne.x,ne.y,ne.z,ke,We,Ke,qe,Xe,_t.data):fe.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(nt,le,ne.x,ne.y,ne.z,ke,We,Ke,qe,_t.data)):D.texSubImage3D(nt,le,ne.x,ne.y,ne.z,ke,We,Ke,qe,Xe,_t),D.pixelStorei(D.UNPACK_ROW_LENGTH,je),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Mt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ut),D.pixelStorei(D.UNPACK_SKIP_IMAGES,pn),le===0&&ge.generateMipmaps&&D.generateMipmap(nt),ce.unbindTexture()},this.initTexture=function(L){L.isCubeTexture?S.setTextureCube(L,0):L.isData3DTexture?S.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?S.setTexture2DArray(L,0):S.setTexture2D(L,0),ce.unbindTexture()},this.resetState=function(){W=0,V=0,O=null,ce.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ha?"display-p3":"srgb",t.unpackColorSpace=bt.workingColorSpace===co?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===wt?Ei:Vl}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ei?wt:Xn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ya=class extends Bs{};ya.prototype.isWebGL1Renderer=!0;var di=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ut(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},dn=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Xr=class extends un{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ns=new Et,Ml=new Et,vr=[],Sl=new An,im=new Et,Ts=new lt,Cs=new fi,zs=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Sl.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(Sl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Cs.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Ml.multiplyMatrices(n,ns),Ts.matrixWorld=Ml,Ts.raycast(e,vr);for(let a=0,o=vr.length;a<o;a++){let c=vr[a];c.instanceId=r,c.object=this,t.push(c)}vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Tn=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wl=new Et,va=new Ns,br=new fi,Mr=new $,Nn=class extends jt{constructor(e=new At,t=new Tn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(s),br.radius+=r,e.ray.intersectsSphere(br)===!1)return;wl.copy(s).invert(),va.copy(e.ray).applyMatrix4(wl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let x=d,v=m;x<v;x++){let p=l.getX(x);Mr.fromBufferAttribute(u,p),El(Mr,p,c,s,e,t,this)}}else{let d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=d,v=m;x<v;x++)Mr.fromBufferAttribute(u,x),El(Mr,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function El(i,e,t,n,s,r,a){let o=va.distanceSqToPoint(i);if(o<t){let c=new $;va.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var Cn=class extends _n{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(a-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ue:new $);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new $,s=[],r=[],a=[],o=new $,c=new Et;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new $)}r[0]=new $,a[0]=new $;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Kt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,x))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Kt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ks=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let n=t||new Ue,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*u+this.aX,l=d*u+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ba=class extends ks{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wa(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,m*=h,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sr=new $,qo=new Wa,Yo=new Wa,Zo=new Wa,Vs=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),l=Sr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),m),v=Math.pow(u.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),qo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,v,p),Yo.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,v,p),Zo.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,v,p)}else this.curveType==="catmullrom"&&(qo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Yo.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Zo.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(qo.calc(c),Yo.calc(c),Zo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Al(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function sm(i,e){let t=1-i;return t*t*e}function rm(i,e){return 2*(1-i)*i*e}function om(i,e){return i*i*e}function Ls(i,e,t,n){return sm(i,e)+rm(i,t)+om(i,n)}function am(i,e){let t=1-i;return t*t*t*e}function cm(i,e){let t=1-i;return 3*t*t*i*e}function lm(i,e){return 3*(1-i)*i*i*e}function hm(i,e){return i*i*i*e}function Is(i,e,t,n,s){return am(i,e)+cm(i,t)+lm(i,n)+hm(i,s)}var qr=class extends yn{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(e,s.x,r.x,a.x,o.x),Is(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends yn{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Is(e,s.x,r.x,a.x,o.x),Is(e,s.y,r.y,a.y,o.y),Is(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yr=class extends yn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends yn{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends yn{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ti=class extends yn{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ls(e,s.x,r.x,a.x),Ls(e,s.y,r.y,a.y),Ls(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Al(o,c.x,l.x,h.x,u.x),Al(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}},$r=Object.freeze({__proto__:null,ArcCurve:ba,CatmullRomCurve3:Vs,CubicBezierCurve:qr,CubicBezierCurve3:Ma,EllipseCurve:ks,LineCurve:Yr,LineCurve3:Sa,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:Ti,SplineCurve:Jr}),wa=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $r[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $r[s.type]().fromJSON(s))}return this}},Kr=class extends wa{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yr(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zr(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new qr(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ks(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ci=class i extends At{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new $,h=new Ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let m=n+u/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},It=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],x=0,v=[],p=n/2,f=0;E(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(m,2));function E(){let A=new $,W=new $,V=0,O=(t-e)/n;for(let re=0;re<=r;re++){let T=[],I=re/r,ee=I*(t-e)+e;for(let me=0;me<=s;me++){let Re=me/s,X=Re*c+o,se=Math.sin(X),ue=Math.cos(X);W.x=ee*se,W.y=-I*n+p,W.z=ee*ue,u.push(W.x,W.y,W.z),A.set(se,O,ue).normalize(),d.push(A.x,A.y,A.z),m.push(Re,1-I),T.push(x++)}v.push(T)}for(let re=0;re<s;re++)for(let T=0;T<r;T++){let I=v[T][re],ee=v[T+1][re],me=v[T+1][re+1],Re=v[T][re+1];h.push(I,ee,Re),h.push(ee,me,Re),V+=6}l.addGroup(f,V,0),f+=V}function y(A){let W=x,V=new Ue,O=new $,re=0,T=A===!0?e:t,I=A===!0?1:-1;for(let me=1;me<=s;me++)u.push(0,p*I,0),d.push(0,I,0),m.push(.5,.5),x++;let ee=x;for(let me=0;me<=s;me++){let X=me/s*c+o,se=Math.cos(X),ue=Math.sin(X);O.x=T*ue,O.y=p*I,O.z=T*se,u.push(O.x,O.y,O.z),d.push(0,I,0),V.x=se*.5+.5,V.y=ue*.5*I+.5,m.push(V.x,V.y),x++}for(let me=0;me<s;me++){let Re=W+me,X=ee+me;A===!0?h.push(X,X+1,Re):h.push(X+1,X,Re),re+=3}l.addGroup(f,re,A===!0?1:2),f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gt=class i extends It{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let y=new $,A=new $,W=new $;for(let V=0;V<t.length;V+=3)m(t[V+0],y),m(t[V+1],A),m(t[V+2],W),c(y,A,W,E)}function c(E,y,A,W){let V=W+1,O=[];for(let re=0;re<=V;re++){O[re]=[];let T=E.clone().lerp(A,re/V),I=y.clone().lerp(A,re/V),ee=V-re;for(let me=0;me<=ee;me++)me===0&&re===V?O[re][me]=T:O[re][me]=T.clone().lerp(I,me/ee)}for(let re=0;re<V;re++)for(let T=0;T<2*(V-re)-1;T++){let I=Math.floor(T/2);T%2===0?(d(O[re][I+1]),d(O[re+1][I]),d(O[re][I])):(d(O[re][I+1]),d(O[re+1][I+1]),d(O[re+1][I]))}}function l(E){let y=new $;for(let A=0;A<r.length;A+=3)y.x=r[A+0],y.y=r[A+1],y.z=r[A+2],y.normalize().multiplyScalar(E),r[A+0]=y.x,r[A+1]=y.y,r[A+2]=y.z}function h(){let E=new $;for(let y=0;y<r.length;y+=3){E.x=r[y+0],E.y=r[y+1],E.z=r[y+2];let A=p(E)/2/Math.PI+.5,W=f(E)/Math.PI+.5;a.push(A,1-W)}x(),u()}function u(){for(let E=0;E<a.length;E+=6){let y=a[E+0],A=a[E+2],W=a[E+4],V=Math.max(y,A,W),O=Math.min(y,A,W);V>.9&&O<.1&&(y<.2&&(a[E+0]+=1),A<.2&&(a[E+2]+=1),W<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function m(E,y){let A=E*3;y.x=e[A+0],y.y=e[A+1],y.z=e[A+2]}function x(){let E=new $,y=new $,A=new $,W=new $,V=new Ue,O=new Ue,re=new Ue;for(let T=0,I=0;T<r.length;T+=9,I+=6){E.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),A.set(r[T+6],r[T+7],r[T+8]),V.set(a[I+0],a[I+1]),O.set(a[I+2],a[I+3]),re.set(a[I+4],a[I+5]),W.copy(E).add(y).add(A).divideScalar(3);let ee=p(W);v(V,I+0,E,ee),v(O,I+2,y,ee),v(re,I+4,A,ee)}}function v(E,y,A,W){W<0&&E.x===1&&(a[y]=E.x-1),A.x===0&&A.z===0&&(a[y]=W/2/Math.PI+.5)}function p(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var pi=class extends Kr{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Kr().fromJSON(s))}return this}},fm={triangulate:function(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ql(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,m;if(n&&(r=gm(i,e,r,t)),i.length>80*t){o=l=i[0],c=h=i[1];for(let x=t;x<s;x+=t)u=i[x],d=i[x+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);m=Math.max(l-o,h-c),m=m!==0?32767/m:0}return Hs(r,a,t,o,c,m,0),a}};function Ql(i,e,t,n,s){let r,a;if(s===Tm(i,e,t,n)>0)for(r=e;r<t;r+=n)a=Tl(r,i[r],i[r+1],a);else for(r=t-n;r>=e;r-=n)a=Tl(r,i[r],i[r+1],a);return a&&ho(a,a.next)&&(Ws(a),a=a.next),a}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ho(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ws(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&bm(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?dm(i,n,s,r):um(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Ws(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=pm(Ri(i),e,t),Hs(i,e,t,n,s,r,2)):a===2&&mm(i,e,t,n,s,r):Hs(Ri(i),e,t,n,s,r,1);break}}}function um(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,m=o>c?o>l?o:l:c>l?c:l,x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=m&&os(s,o,r,c,a,l,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function dm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,m=o<c?o<l?o:l:c<l?c:l,x=h<u?h<d?h:d:u<d?u:d,v=o>c?o>l?o:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,f=Ea(m,x,e,t,n),E=Ea(v,p,e,t,n),y=i.prevZ,A=i.nextZ;for(;y&&y.z>=f&&A&&A.z<=E;){if(y.x>=m&&y.x<=v&&y.y>=x&&y.y<=p&&y!==s&&y!==a&&os(o,h,c,u,l,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,A.x>=m&&A.x<=v&&A.y>=x&&A.y<=p&&A!==s&&A!==a&&os(o,h,c,u,l,d,A.x,A.y)&&Nt(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;y&&y.z>=f;){if(y.x>=m&&y.x<=v&&y.y>=x&&y.y<=p&&y!==s&&y!==a&&os(o,h,c,u,l,d,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;A&&A.z<=E;){if(A.x>=m&&A.x<=v&&A.y>=x&&A.y<=p&&A!==s&&A!==a&&os(o,h,c,u,l,d,A.x,A.y)&&Nt(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function pm(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!ho(s,r)&&eh(s,n,n.next,r)&&Gs(s,r)&&Gs(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Ws(n),Ws(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function mm(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wm(a,o)){let c=th(a,o);a=Ri(a,a.next),c=Ri(c,c.next),Hs(a,e,t,n,s,r,0),Hs(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function gm(i,e,t,n){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Ql(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Sm(l));for(s.sort(xm),r=0;r<s.length;r++)t=_m(s[r],t);return t}function xm(i,e){return i.x-e.x}function _m(i,e){let t=ym(i,e);if(!t)return e;let n=th(t,i);return Ri(n,n.next),Ri(t,t.next)}function ym(i,e){let t=e,n=-1/0,s,r=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&os(a<l?r:n,a,c,l,a<l?n:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Gs(t,i)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&vm(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function vm(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function bm(i,e,t,n){let s=i;do s.z===0&&(s.z=Ea(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mm(s)}function Mm(i){let e,t,n,s,r,a,o,c,l=1;do{for(t=i,i=null,r=null,a=0;t;){for(a++,n=t,o=0,e=0;e<l&&(o++,n=n.nextZ,!!n);e++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(a>1);return i}function Ea(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function os(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function wm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Em(i,e)&&(Gs(i,e)&&Gs(e,i)&&Am(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||ho(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ho(i,e){return i.x===e.x&&i.y===e.y}function eh(i,e,t,n){let s=Er(Nt(i,e,t)),r=Er(Nt(i,e,n)),a=Er(Nt(t,n,i)),o=Er(Nt(t,n,e));return!!(s!==r&&a!==o||s===0&&wr(i,t,e)||r===0&&wr(i,n,e)||a===0&&wr(t,i,n)||o===0&&wr(t,e,n))}function wr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Er(i){return i>0?1:i<0?-1:0}function Em(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&eh(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Gs(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Am(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function th(i,e){let t=new Aa(i.i,i.x,i.y),n=new Aa(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Tl(i,e,t,n){let s=new Aa(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ws(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Aa(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Tm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ci=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cl(e),Rl(n,e);let a=e.length;t.forEach(Cl);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Rl(n,t[c]);let o=fm.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Cl(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Rl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qr=class i extends At{constructor(e=new pi([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:Cm,y,A=!1,W,V,O,re;f&&(y=f.getSpacedPoints(h),A=!0,d=!1,W=f.computeFrenetFrames(h,!1),V=new $,O=new $,re=new $),d||(p=0,m=0,x=0,v=0);let T=o.extractPoints(l),I=T.shape,ee=T.holes;if(!ci.isClockWise(I)){I=I.reverse();for(let D=0,xe=ee.length;D<xe;D++){let te=ee[D];ci.isClockWise(te)&&(ee[D]=te.reverse())}}let Re=ci.triangulateShape(I,ee),X=I;for(let D=0,xe=ee.length;D<xe;D++){let te=ee[D];I=I.concat(te)}function se(D,xe,te){return xe||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(xe,te)}let ue=I.length,Ae=Re.length;function we(D,xe,te){let Se,ce,Ie,be=D.x-xe.x,S=D.y-xe.y,M=te.x-D.x,Q=te.y-D.y,oe=be*be+S*S,de=be*Q-S*M;if(Math.abs(de)>Number.EPSILON){let Ee=Math.sqrt(oe),Ne=Math.sqrt(M*M+Q*Q),J=xe.x-S/Ee,Be=xe.y+be/Ee,Me=te.x-Q/Ne,Je=te.y+M/Ne,Te=((Me-J)*Q-(Je-Be)*M)/(be*Q-S*M);Se=J+be*Te-D.x,ce=Be+S*Te-D.y;let tt=Se*Se+ce*ce;if(tt<=2)return new Ue(Se,ce);Ie=Math.sqrt(tt/2)}else{let Ee=!1;be>Number.EPSILON?M>Number.EPSILON&&(Ee=!0):be<-Number.EPSILON?M<-Number.EPSILON&&(Ee=!0):Math.sign(S)===Math.sign(Q)&&(Ee=!0),Ee?(Se=-S,ce=be,Ie=Math.sqrt(oe)):(Se=be,ce=S,Ie=Math.sqrt(oe/2))}return new Ue(Se/Ie,ce/Ie)}let C=[];for(let D=0,xe=X.length,te=xe-1,Se=D+1;D<xe;D++,te++,Se++)te===xe&&(te=0),Se===xe&&(Se=0),C[D]=we(X[D],X[te],X[Se]);let Z=[],U,H=C.concat();for(let D=0,xe=ee.length;D<xe;D++){let te=ee[D];U=[];for(let Se=0,ce=te.length,Ie=ce-1,be=Se+1;Se<ce;Se++,Ie++,be++)Ie===ce&&(Ie=0),be===ce&&(be=0),U[Se]=we(te[Se],te[Ie],te[be]);Z.push(U),H=H.concat(U)}for(let D=0;D<p;D++){let xe=D/p,te=m*Math.cos(xe*Math.PI/2),Se=x*Math.sin(xe*Math.PI/2)+v;for(let ce=0,Ie=X.length;ce<Ie;ce++){let be=se(X[ce],C[ce],Se);N(be.x,be.y,-te)}for(let ce=0,Ie=ee.length;ce<Ie;ce++){let be=ee[ce];U=Z[ce];for(let S=0,M=be.length;S<M;S++){let Q=se(be[S],U[S],Se);N(Q.x,Q.y,-te)}}}let k=x+v;for(let D=0;D<ue;D++){let xe=d?se(I[D],H[D],k):I[D];A?(O.copy(W.normals[0]).multiplyScalar(xe.x),V.copy(W.binormals[0]).multiplyScalar(xe.y),re.copy(y[0]).add(O).add(V),N(re.x,re.y,re.z)):N(xe.x,xe.y,0)}for(let D=1;D<=h;D++)for(let xe=0;xe<ue;xe++){let te=d?se(I[xe],H[xe],k):I[xe];A?(O.copy(W.normals[D]).multiplyScalar(te.x),V.copy(W.binormals[D]).multiplyScalar(te.y),re.copy(y[D]).add(O).add(V),N(re.x,re.y,re.z)):N(te.x,te.y,u/h*D)}for(let D=p-1;D>=0;D--){let xe=D/p,te=m*Math.cos(xe*Math.PI/2),Se=x*Math.sin(xe*Math.PI/2)+v;for(let ce=0,Ie=X.length;ce<Ie;ce++){let be=se(X[ce],C[ce],Se);N(be.x,be.y,u+te)}for(let ce=0,Ie=ee.length;ce<Ie;ce++){let be=ee[ce];U=Z[ce];for(let S=0,M=be.length;S<M;S++){let Q=se(be[S],U[S],Se);A?N(Q.x,Q.y+y[h-1].y,y[h-1].x+te):N(Q.x,Q.y,u+te)}}}_(),R();function _(){let D=s.length/3;if(d){let xe=0,te=ue*xe;for(let Se=0;Se<Ae;Se++){let ce=Re[Se];G(ce[2]+te,ce[1]+te,ce[0]+te)}xe=h+p*2,te=ue*xe;for(let Se=0;Se<Ae;Se++){let ce=Re[Se];G(ce[0]+te,ce[1]+te,ce[2]+te)}}else{for(let xe=0;xe<Ae;xe++){let te=Re[xe];G(te[2],te[1],te[0])}for(let xe=0;xe<Ae;xe++){let te=Re[xe];G(te[0]+ue*h,te[1]+ue*h,te[2]+ue*h)}}n.addGroup(D,s.length/3-D,0)}function R(){let D=s.length/3,xe=0;w(X,xe),xe+=X.length;for(let te=0,Se=ee.length;te<Se;te++){let ce=ee[te];w(ce,xe),xe+=ce.length}n.addGroup(D,s.length/3-D,1)}function w(D,xe){let te=D.length;for(;--te>=0;){let Se=te,ce=te-1;ce<0&&(ce=D.length-1);for(let Ie=0,be=h+p*2;Ie<be;Ie++){let S=ue*Ie,M=ue*(Ie+1),Q=xe+Se+S,oe=xe+ce+S,de=xe+ce+M,Ee=xe+Se+M;j(Q,oe,de,Ee)}}}function N(D,xe,te){c.push(D),c.push(xe),c.push(te)}function G(D,xe,te){q(D),q(xe),q(te);let Se=s.length/3,ce=E.generateTopUV(n,s,Se-3,Se-2,Se-1);Ce(ce[0]),Ce(ce[1]),Ce(ce[2])}function j(D,xe,te,Se){q(D),q(xe),q(Se),q(xe),q(te),q(Se);let ce=s.length/3,Ie=E.generateSideWallUV(n,s,ce-6,ce-3,ce-2,ce-1);Ce(Ie[0]),Ce(Ie[1]),Ce(Ie[3]),Ce(Ie[1]),Ce(Ie[2]),Ce(Ie[3])}function q(D){s.push(c[D*3+0]),s.push(c[D*3+1]),s.push(c[D*3+2])}function Ce(D){r.push(D.x),r.push(D.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Rm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $r[s.type]().fromJSON(s)),new i(n,e.options)}},Cm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ue(r,a),new Ue(o,c),new Ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],m=e[s*3+1],x=e[s*3+2],v=e[r*3],p=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Ue(a,1-c),new Ue(l,1-u),new Ue(d,1-x),new Ue(v,1-f)]:[new Ue(o,1-c),new Ue(h,1-u),new Ue(m,1-x),new Ue(p,1-f)]}};function Rm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var eo=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Xs=class i extends At{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,m=new $,x=new Ue;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let f=r+p/n*a;m.x=u*Math.cos(f),m.y=u*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let p=v*(n+1);for(let f=0;f<n;f++){let E=f+p,y=E,A=E+n+1,W=E+n+2,V=E+1;o.push(y,A,V),o.push(A,W,V)}}this.setIndex(o),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},to=class i extends At{constructor(e=new pi([new Ue(0,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(r,3)),this.setAttribute("uv",new rt(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),m=d.shape,x=d.holes;ci.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,f=x.length;p<f;p++){let E=x[p];ci.isClockWise(E)===!0&&(x[p]=E.reverse())}let v=ci.triangulateShape(m,x);for(let p=0,f=x.length;p<f;p++){let E=x[p];m=m.concat(E)}for(let p=0,f=m.length;p<f;p++){let E=m[p];s.push(E.x,E.y,0),r.push(0,0,1),a.push(E.x,E.y)}for(let p=0,f=v.length;p<f;p++){let E=v[p],y=E[0]+u,A=E[1]+u,W=E[2]+u;n.push(y,A,W),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Pm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Pm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var rn=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new $,d=new $,m=[],x=[],v=[],p=[];for(let f=0;f<=n;f++){let E=[],y=f/n,A=0;f===0&&a===0?A=.5/t:f===n&&c===Math.PI&&(A=-.5/t);for(let W=0;W<=t;W++){let V=W/t;u.x=-e*Math.cos(s+V*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+V*r)*Math.sin(a+y*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(V+A,1-y),E.push(l++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<t;E++){let y=h[f][E+1],A=h[f][E],W=h[f+1][E],V=h[f+1][E+1];(f!==0||a>0)&&m.push(y,A,V),(f!==n-1||c<Math.PI)&&m.push(A,W,V)}this.setIndex(m),this.setAttribute("position",new rt(x,3)),this.setAttribute("normal",new rt(v,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qs=class i extends jr{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ot=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new $,u=new $,d=new $;for(let m=0;m<=n;m++)for(let x=0;x<=s;x++){let v=x/s*r,p=m/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=s;x++){let v=(s+1)*m+x-1,p=(s+1)*(m-1)+x-1,f=(s+1)*(m-1)+x,E=(s+1)*m+x;a.push(v,p,E),a.push(p,f,E)}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ms=class i extends At{constructor(e=new Ti(new $(-1,-1,0),new $(-1,1,0),new $(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new $,c=new $,l=new Ue,h=new $,u=[],d=[],m=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(m,2));function v(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),E(),f()}function p(y){h=e.getPointAt(y/t,h);let A=a.normals[y],W=a.binormals[y];for(let V=0;V<=s;V++){let O=V/s*Math.PI*2,re=Math.sin(O),T=-Math.cos(O);c.x=T*A.x+re*W.x,c.y=T*A.y+re*W.y,c.z=T*A.z+re*W.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function f(){for(let y=1;y<=t;y++)for(let A=1;A<=s;A++){let W=(s+1)*(y-1)+(A-1),V=(s+1)*y+(A-1),O=(s+1)*y+A,re=(s+1)*(y-1)+A;x.push(W,V,re),x.push(V,O,re)}}function E(){for(let y=0;y<=t;y++)for(let A=0;A<=s;A++)l.x=y/t,l.y=A/s,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $r[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var gs=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ar(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ta=class extends xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=e,o=2*t-n;break;case Uc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Dc:a=e,c=2*n-t;break;case Uc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),v=x*x,p=v*x,f=-d*p+2*d*v-d*x,E=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*x+1,y=(-1-m)*p+(1.5+m)*v+.5*x,A=m*p-m*v;for(let W=0;W!==o;++W)r[W]=f*a[h+W]+E*a[l+W]+y*a[c+W]+A*a[u+W];return r}},Ca=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ra=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case Rr:t=this.InterpolantFactoryMethodLinear;break;case bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Lm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,m=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[d+x]||v!==t[m+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Rr;var Pi=class extends Rn{};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Cr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Rn{};Pa.prototype.ValueTypeName="color";var La=class extends Rn{};La.prototype.ValueTypeName="number";var Ia=class extends xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Un.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ys=class extends Rn{InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.DefaultInterpolation=Rr;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Rn{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Cr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Rn{};Da.prototype.ValueTypeName="vector";var Ua=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],x=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}},Im=new Ua,Na=class{constructor(e){this.manager=e!==void 0?e:Im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var no=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},io=class extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jo=new Et,Pl=new $,Ll=new $,Oa=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Pl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pl),Ll.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ll),t.updateMatrixWorld(),Jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Fa=class extends Oa{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new Fa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xa="\\[\\]\\.:\\/",Dm=new RegExp("["+Xa+"]","g"),qa="[^"+Xa+"]",Um="[^"+Xa.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",qa),Om=/(WCOD+)?/.source.replace("WCOD",Um),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qa),Bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qa),zm=new RegExp("^"+Nm+Om+Fm+Bm+"$"),km=["material","materials","bones","map"],Ba=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dm,"")}static parseTrackName(e){let t=zm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Ba;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hm=new Float32Array(1);var ro=class{constructor(e,t,n=0,s=1/0){this.ray=new Ns(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return za(e,this,n,t),n.sort(Il),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)za(e[s],this,n,t);return n.sort(Il),n}};function Il(i,e){return i.distance-e.distance}function za(i,e,t,n){if(i.layers.test(e.layers)&&i.raycast(e,t),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)za(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var vt=Math.PI,St="#f7fbff",Pn="#6b3a28",Ya=["#ffcf5a","#ff5a4d","#5fd38a","#5aa9ff"];function nh(i){let{S:e,ft:t,U:n,N:s,H:r,m:a,f:o,calme:c,nuit:l,b:h,X:u}=i,d=(_,R,w,N,G,j,q,Ce,D=0,xe,te=Pn)=>{_.roof(R,w,N,G,j,q,Ce),_.roof(R*.94,w*.94,N+.1,St,j,q+w*.14,Ce).box(R*.98,.1,N+.16,St,j,q-.03,Ce);for(let Se=0;Se<D;Se++){let ce=j+(Se-(D-1)/2)*1.15,Ie=q+w*.24;_.box(.5,.55,.7,"#fff3dc",ce,Ie,Ce+N/2-.12).roof(.72,.36,.9,St,ce,Ie+.55,Ce+N/2-.1),xe.box(.28,.32,.06,"#fff",ce,Ie+.12,Ce+N/2+.24),_.box(.04,.34,.08,te,ce,Ie+.11,Ce+N/2+.25)}},m=(_,R,{x:w=0,y:N=.1,z:G=0,w:j=3.6,h:q=1.1,n:Ce=3,d:D=2.8,mur:xe="#fff3dc",bois:te=Pn,volet:Se="#2f8f6a",sous:ce=.22})=>{let Ie=G+D/2;_.box(j,q*Ce,D,xe,w,N,G);for(let M=0;M<=Ce;M++)_.box(j+.08,.13,.1,te,w,N+M*q-.06,Ie+.02);for(let M of[-1,1])_.box(.14,q*Ce,.12,te,w+M*(j-.1)/2,N,Ie+.02);let be=Math.max(2,Math.round(j/1.15)),S=(j-.2)/be;for(let M=0;M<Ce;M++){let Q=N+M*q;for(let oe=1;oe<be;oe++)_.box(.1,q,.09,te,w-j/2+.1+oe*S,Q,Ie+.02);for(let oe=0;oe<be;oe++){let de=w-j/2+.1+(oe+.5)*S;if((oe===0||oe===be-1)&&be>2)for(let Ne of[-1,1])_.box(.07,Math.hypot(S*.8,q*.86),.06,te,de,Q+.02,Ie+.02,0,0,Ne*Math.atan2(S*.8,q*.86));else{let Ne=Math.min(.46,S*.5);R.box(Ne,q*.5,.06,"#fff",de,Q+q*.3,Ie+.03),_.box(.04,q*.5,.08,te,de,Q+q*.3,Ie+.04).box(Ne+.06,.04,.08,te,de,Q+q*.55,Ie+.04);for(let J of[-1,1])_.box(.13,q*.54,.05,Se,de+J*(Ne/2+.1),Q+q*.28,Ie+.07);_.box(Ne+.2,.1,.16,"#c0392f",de,Q+q*.18,Ie+.1).box(Ne+.22,.05,.18,St,de,Q+q*.27,Ie+.1)}}}ce&&_.box(j+.12,.1,.1,te,w,N,Ie+.06)},x=(_,R,w,N,G,j,q,Ce=9,D=.35)=>{for(let xe=0;xe<=Ce;xe++){let te=xe/Ce;_.sph(.07,Ya[xe%4],R+(G-R)*te,w+(j-w)*te-Math.sin(te*vt)*D,N+(q-N)*te)}},v=(_,R,w,N,G,j=1,q=4,Ce=1)=>{_.cyl(.16*j,.2*j,.6*j,"#5d3826",w,N,G,8);for(let D=0;D<q;D++){let xe=(1.35-D*(1/q))*j*(1-D*.04),te=1.15*j,Se=N+(.5+D*.72)*j;if(_.add(new gt(xe,te,12),D%2?"#23734f":"#1e6646",w,Se+te/2,G),_.add(new gt(xe*.62,te*.5,12),St,w,Se+te*.79,G),Ce)for(let ce=0;ce<7;ce++){let Ie=ce/7*vt*2+D*.5;R.sph(.085*j,Ya[(ce+D)%4],w+Math.cos(Ie)*xe*.86,Se+te*.13,G+Math.sin(Ie)*xe*.86)}}if(Ce){let D=N+(.5+q*.72+.55)*j;for(let xe=0;xe<5;xe++)R.box(.09*j,.62*j,.07*j,"#ffd75e",w,D-.31*j,G,0,0,xe*vt/5)}},p=(_,R,w,N,G,j="#d6383f",q=1,Ce=0)=>{_.box(1.7*q,.75*q,1.1*q,"#9a5f38",N,Ce,G).box(1.78*q,.09*q,1.35*q,"#c98d58",N,Ce+.75*q,G+.06*q);for(let D of[-.8,.8])_.box(.1*q,.75*q,1*q,"#7d4a2b",N+D*q,Ce+.8*q,G);R.box(1.5*q,.66*q,.08*q,"#fff",N,Ce+.84*q,G-.4*q),_.roof(2.15*q,.75*q,1.6*q,"#8a4b2c",N,Ce+1.52*q,G).roof(2.05*q,.72*q,1.68*q,St,N,Ce+1.62*q,G);for(let D=0;D<5;D++)_.box(.36*q,.2*q,.06*q,D%2?"#fff":j,N+(D-2)*.36*q,Ce+1.38*q,G+.78*q);x(w,N-1*q,Ce+1.56*q,G+.86*q,N+1*q,Ce+1.56*q,G+.86*q,7,.12);for(let D=0;D<4;D++)_.sph(.1*q,["#e0a04a","#c0392f","#e8c27a","#7a3b1e"][D],N-.55*q+D*.36*q,Ce+.92*q,G+.4*q)},f=(_,R,w,N,G=1,j=1)=>{_.cyl(.03*G,.03*G,.5*G,"#e0582f",R,w,N,6).sph(.24*G,"#fff",R,w+.65*G,N,1.35,.85,.8).sph(.17*G,"#26365e",R-.22*G*j,w+.6*G,N,1.2,.6,.8),_.cyl(.05*G,.07*G,.4*G,"#fff",R+.24*G*j,w+.72*G,N,8,0,-.35*j).sph(.12*G,"#fff",R+.33*G*j,w+1.14*G,N).add(new gt(.045*G,.42*G,8),"#e0582f",R+.6*G*j,w+1.1*G,N,0,0,-1.7*j)},E=(_,R,w,N,G=1,j="#c98232")=>{s(_,.36*G,.1*G,j,R-.33*G,w+.12*G,N,0),s(_,.36*G,.1*G,j,R+.33*G,w+.12*G,N,0),_.box(.16*G,.85*G,.16*G,j,R,w-.72*G,N,0,0,.75).box(.16*G,.85*G,.16*G,j,R,w-.72*G,N+.03*G,0,0,-.75);for(let q=0;q<6;q++)_.box(.07*G,.07*G,.07*G,"#fff",R+[-.6,-.35,-.1,.15,.42,.62][q]*G,w+[.3,.45,.2,.4,.42,.15][q]*G,N+.1*G)},y=(_,R,w,N,G,j,q)=>{let Ce=(D,xe,te,Se)=>_.add(new It(D,D,xe,40),te,w,N,G+Se,vt/2);Ce(j*1.14,.16,"#c9974a",0),Ce(j,.2,"#1c2f66",.02),Ce(j*.6,.22,"#26418a",.03),Ce(j*.2,.28,"#e7b85a",.04),R.box(.08*j,.78*j,.05,"#fff6dc",w,N,G+.2,0,0,0).box(.1*j,.5*j,.05,"#fff6dc",w-(q?0:.13*j),N-(q?0:.06*j),G+.22,0,0,q?0:.5);for(let D=0;D<12;D++){let xe=D*vt/6;R.box(D%3?.05*j:.09*j,.2*j,.06,"#ffe08a",w+Math.sin(xe)*j*.82,N+Math.cos(xe)*j*.82-.1*j,G+.14,0,0,-xe)}},A=(_,R,w,N=1.7,G=1,j="#26365e",q=1.42)=>{_.box(N+.14,G+.14,.08,j,w,.18,q),R.box(N,G,.1,"#fff",w,.25,q+.01)},W=(_,R,w,N,G)=>{_.box(N,.1,.5,"#8a5a3c",R,w,G);for(let j=0;j<=8;j++)_.box(.07,.5,.07,"#8a5a3c",R-N/2+j*N/8,w,G+.22);_.box(N,.08,.1,"#8a5a3c",R,w+.48,G+.22).box(N,.06,.14,St,R,w+.56,G+.22)},V={c:"#a8443a"},O=[(_,R,w)=>{_.box(3.6,1.1,2.8,"#d9cbb8",0,.1),m(_,R,{y:1.2,n:1,h:1.15,mur:"#f3e2c2",volet:"#7d5a43"}),W(_,0,2.5,3.6,1.35),_.box(3.5,.6,2.5,"#8f6a4c",0,2.35),d(_,4.2,1.5,3.3,"#8a5242",0,3,0,0,R),_.box(1.2,.95,.1,"#5d3826",-.7,.1,1.42),R.box(.5,.42,.08,"#fff",.9,.5,1.42),_.box(.7,.55,.6,"#a86f45",2.3,0,1.4,.3).box(.72,.08,.62,St,2.3,.55,1.4,.3)},(_,R,w)=>{_.box(3.8,1.2,2.8,"#e9dcc8",0,.1),A(_,R,-.6,1.9,.95,"#ff6a2b"),_.box(.7,1.05,.1,"#ff6a2b",1.25,.1,1.42),m(_,R,{w:3.8,y:1.3,n:2,h:1.05,mur:"#fff0d2",volet:"#ff6a2b"}),d(_,4.4,1.7,3.3,V.c,0,3.4,0,2,R),x(w,-1.9,1.4,1.62,1.9,1.4,1.62,11,.16)},(_,R,w)=>{_.box(2.6,1.2,2.8,"#e9dcc8",-.75,.1),A(_,R,-1,1.2,.95,"#ff6a2b"),m(_,R,{x:-.75,w:2.6,y:1.3,n:2,h:1.1,mur:"#fff0d2",volet:"#ff6a2b"}),d(_,3.1,1.7,3.3,V.c,-.75,3.5,0,1,R),_.box(1.7,3,2.5,"#26365e",1.35,.1,-.1);for(let N=0;N<3;N++)for(let G=0;G<2;G++)R.box(.7,.8,.08,"#fff",.98+G*.76,.3+N*.95,1.17);_.box(1.85,.14,2.7,St,1.35,3.1,-.1).box(.9,.45,.7,"#9fb0cc",1.35,3.22,-.3);for(let N=0;N<8;N++)w.box(.08,.05,.05,N%3?"#7dffc4":"#5aa9ff",.75+N%4*.4,.42+(N>>2)*.95,1.24);x(w,-2,1.4,1.62,.5,1.4,1.62,8,.14)},(_,R,w)=>{_.box(3.2,6.6,1.9,"#1d3a6e",.35,.1,-.9);for(let N=0;N<6;N++)for(let G=0;G<4;G++)R.box(.56,.7,.08,"#fff",-.8+G*.76,.6+N*.98,.07);for(let N=0;N<14;N++)w.box(.09,.05,.05,N%3?"#7dffc4":"#5aa9ff",-.95+N%4*.76,3.55+(N>>2)*.98-(N>11?.98:0),.14);_.box(3.4,.18,2.1,St,.35,6.7,-.9).box(1,.55,.8,"#9fb0cc",-.3,6.88,-.9).box(1,.55,.8,"#9fb0cc",1,6.88,-.9).cyl(.03,.05,1.5,"#26365e",1.75,6.88,-.6,6),w.sph(.1,"#ff5a4d",1.75,8.45,-.6),_.box(3.2,1.15,2,"#e9dcc8",-.5,.1,.5),A(_,R,-.8,1.5,.9,"#ff6a2b",1.52),m(_,R,{x:-.5,z:.5,d:2,w:3.2,y:1.25,n:1,h:1.15,mur:"#fff0d2",volet:"#ff6a2b"}),d(_,3.8,1.5,2.5,V.c,-.5,2.4,.5,2,R),x(w,-2.1,1.35,1.72,1.1,1.35,1.72,10,.16)}],re=[(_,R,w)=>{_.box(4.2,2.1,2.9,"#c96f52",0,.1);for(let N=0;N<14;N++)_.box(.5,.05,.04,"#b05a40",-1.8+N%7*.6,.4+(N>6?1.45:0)+N%2*.14,1.46);for(let N of[-1.4,0,1.4])_.roof(1.4,.95,2.9,"#7f8aa3",N,2.2,0).roof(1.3,.9,2.98,St,N,2.31,0),R.box(.75,.75,.1,"#fff",N,.95,1.43),_.box(.05,.78,.12,"#4d3226",N,.94,1.44).box(.8,.05,.12,"#4d3226",N,1.3,1.44);_.cyl(.28,.36,3.6,"#b05a40",1.75,1.6,-.9,12).cyl(.33,.33,.16,St,1.75,5.2,-.9,12),_.box(1.2,.8,.12,"#4d3226",-.02,.1,1.47),_.cyl(.05,.05,1.2,"#4d3226",0,2.9,.6,6),E(_,0,4.4,.7,1.15,"#e0a03c")},(_,R,w)=>{v(_,w,.1,0,-.5,1.25,4),p(_,R,w,-1.45,1,"#d6383f",.95),p(_,R,w,1.55,1,"#2f8f6a",.95);for(let N of[-2.45,2.55])_.cyl(.05,.06,3,"#26365e",N,0,1.9,7),w.sph(.15,"#ffe2a0",N,3.1,1.9);x(w,-2.45,3,1.9,2.55,3,1.9,15,.8)},(_,R,w)=>{_.box(4.2,1.2,2.9,"#eaf3f4",0,.1),A(_,R,.9,1.6,.9,"#3f86c9",1.47),_.box(.95,1.1,.1,"#3f86c9",-.9,.1,1.48).box(1.5,.12,.8,"#3f86c9",-.9,1.25,1.8).box(1.55,.07,.85,St,-.9,1.37,1.8),m(_,R,{w:4.2,d:2.9,y:1.3,n:2,h:1.1,mur:"#f7fbfb",bois:"#4a7ba8",volet:"#8fc4e0"}),d(_,4.8,1.9,3.4,"#5c7396",0,3.5,0,2,R,"#4a7ba8"),_.cyl(.62,.4,.3,"#8a6a4a",1.5,4.9,-.2,12).box(.7,.9,.7,"#c9b8a8",1.5,4.1,-.2),f(_,1.35,5.1,-.2,1.1,-1),f(_,1.75,5.05,-.1,.75,1)},(_,R,w)=>{let N="#d99a86",G="#c98672",j="#efc0ae";_.box(4.6,.3,3.6,G,0,0,.1).box(4.4,2.5,2.8,N,0,.3);for(let q of[-1.6,1.6])_.box(.5,3.2,.5,G,q,.3,1.5).add(new gt(.4,1.1,4),j,q,4,1.5,0,vt/4).add(new gt(.22,.4,4),St,q,4.45,1.5,0,vt/4),R.box(.5,1.1,.08,"#fff",q*.6,.9,1.41),_.roof(.7,.5,.12,j,q*.6,2,1.45);_.box(.95,1.4,.1,"#5b2f2a",0,.3,1.42).roof(1.3,.8,.14,j,0,1.7,1.46),_.box(4.6,.16,3,St,0,2.8,0),_.box(2.9,3.2,2.5,N,0,2.9,0);for(let q of[-1.4,1.4])for(let Ce of[-1.15,1.2])_.box(.34,3.5,.34,G,q,2.9,Ce).add(new gt(.26,.9,4),j,q,6.85,Ce,0,vt/4);y(_,w,0,4.55,1.3,1.08,i.minuit()),_.box(3.1,.16,2.7,St,0,6.1,0),_.add(new gt(1.55,2.6,4),"#6f8f86",0,7.5,0,0,vt/4).add(new gt(.75,1.2,4),St,0,8.3,0,0,vt/4),w.sph(.14,"#ffd75e",0,8.95,0)}],T=[4.6,5.4,5.2,6.2,8.6],I=[0,6.6,12.6,18.8,26];function ee(_){let R=l(),w=new dn,N=new xt;w.add(N);let G=document.createElement("canvas");G.width=2,G.height=128;let j=G.getContext("2d"),q=j.createLinearGradient(0,0,0,128);(R?[[0,"#0d1737"],[.6,"#2a3b7d"],[1,"#6a5c9a"]]:[[0,"#5f8fd0"],[.5,"#a9c5ea"],[1,"#ffdcc4"]]).forEach(ae=>q.addColorStop(...ae)),j.fillStyle=q,j.fillRect(0,0,2,128);let Ce=new Cn(G);Ce.colorSpace=wt,w.background=Ce,w.fog=new di(R?"#3d4585":"#d8dcf0",27,60);let D=r(w,{left:-24,right:24,top:16,bottom:-12,near:1,far:60},R);D.position.set(4,17,15),D.target.position.set(13,0,0),D.target.updateMatrixWorld(),R||(D.color.set("#ffe2c8"),D.intensity=2.1);let xe=new e,te=new e,Se=new e;xe.box(90,.4,18,R?"#c3d0f0":"#f2f7fe",13,-.42,-5.4).box(90,.12,.5,St,13,-.02,3.9).box(90,1,.45,"#b9a797",13,-1.02,4).box(90,.5,.6,"#b9a797",13,-.75,10.4).box(90,.14,8,St,13,-.26,14.3);for(let ae=-14;ae<34;ae++)xe.box(.05,.02,.5,"#a39182",ae*1.85,-.5,4.21);let ce=new lt(new Ai(90,7),new ot({color:R?"#25397a":"#6f9fcb"}));ce.userData.own=1,ce.rotation.x=-vt/2,ce.position.set(13,-.62,7.3),N.add(ce);for(let ae=0;ae<26;ae++)Se.box(.9+ae%4*.5,.01,.07,R?"#ffcf7a":"#e6f1fb",-14+ae*2.1,-.6,4.9+ae*7%10*.5);for(let[ae,ve,pe]of[[3.3,-1.1,1],[9.7,-1.2,.8],[15.7,-1.2,1.05],[22.3,-.9,.95],[30,.2,1.2],[-3.9,0,1.1],[33,-1,.9]])v(xe,te,ae,0,ve,pe*.62,4,0);let Ie=R?["#4b5690","#5a5288","#46608f","#5d5a92"]:["#e8cdbf","#f0dfc2","#cfdcea","#e2d0dd"];for(let ae=0;ae<17;ae++){let ve=2.5+ae*37%5*.42,pe=-15+ae*3.3,F=2.7;xe.box(F,ve,2,Ie[ae%4],pe,0,-9.5);for(let he of[-1.2,-.4,.4,1.2])xe.box(.07,ve,.06,R?"#2d3768":"#a98876",pe+he,0,-8.48);for(let he=1;he<3;he++)xe.box(F,.07,.06,R?"#2d3768":"#a98876",pe,he*ve/3,-8.48);xe.roof(F+.4,2.1,2.3,R?"#7f8cc4":"#eef4fc",pe,ve,-9.5);for(let he=0;he<2;he++)(ae+he)%3&&te.box(.3,.42,.06,R?"#ffd27a":"#ffe2a6",pe-.8+he*1.6,ve*.42,-8.45)}let be=R?"#5d5587":"#d9b3ac",S=R?"#524b7c":"#cba39d",M=9.6;xe.box(6,6.2,3,be,M,0,-14).box(2.3,4,2.4,be,M-1.8,6.2,-14).box(2.5,1.4,2.5,be,M+1.8,6.2,-14);for(let ae of[-2.9,-.6,.6,3])xe.box(.3,8,.3,S,M+ae,0,-12.4);xe.add(new Ot(.95,.14,8,24),S,M,4.6,-12.45),te.add(new It(.8,.8,.05,24),R?"#ffcf7a":"#f6ddc8",M,4.6,-12.5,vt/2);for(let ae=0;ae<4;ae++)xe.cyl(.95-ae*.22,1.1-ae*.22,1.3,ae%2?S:be,M-1.8,10.2+ae*1.15,-14,8);xe.cyl(.02,.3,2.2,S,M-1.8,14.7,-14,8);let Q=[-2.6,3.4,9.6,15.7,22.3,29.4];for(let ae of Q)xe.cyl(.05,.07,2.5,"#26365e",ae,0,3.5,7).box(.34,.06,.34,St,ae,2.86,3.5),te.sph(.18,"#ffe6ae",ae,2.65,3.5);for(let ae=0;ae+1<Q.length;ae++)x(te,Q[ae],2.45,3.5,Q[ae+1],2.45,3.5,13,.75);N.add(xe.mesh());let oe=[O[_],...re].map((ae,ve)=>{let pe=ve&&_<ve-1,F=new xt,he=new e(pe?.55:0),Le=new e(pe?.4:0),ze=new e(pe?.6:0);ae(he,Le,ze);let He=new ot({vertexColors:!0,color:pe?R?"#56669c":"#c3cfe2":R?"#ffd27a":"#ffe3a8"}),it=Le.mesh(He,0);it.userData.own=1,F.add(he.mesh(),it),ze.p.length&&F.add(ze.mesh(o,0));let at=new lt(new zt(4.9,T[ve]+1,5),new ot({visible:!1}));return at.position.set(0,T[ve]/2,.5),at.userData.i=ve,F.add(at),F.position.x=I[ve],F.hit=at,N.add(F),F});N.add(te.mesh(o,0),Se.mesh(o,0));let de=new e,Ee=new e;de.box(4.6,.4,1.3,"#8a4b2c",0,0).box(.8,.3,.9,"#8a4b2c",2.6,.1).box(4.7,.08,1.4,"#c98d58",0,.4).box(3,.08,1.2,"#d6383f",-.2,1.45).box(3.05,.07,1.25,St,-.2,1.53);for(let ae of[-1.6,1.2])for(let ve of[-.5,.5])de.cyl(.04,.04,1.1,"#5d3826",ae,.42,ve,6);for(let ae of[-1.1,-.2,.7])de.cyl(.14,.2,.42,["#2a62c4","#ffcb55","#15936d"][Math.round(ae+1.1)]||"#ff6a2b",ae,.5,.15).sph(.15,"#e9b48c",ae,1.05,.15);x(Ee,-1.75,1.45,.66,1.35,1.45,.66,10,.14);let Ne=new xt;Ne.add(de.mesh(a,0),Ee.mesh(o,0)),Ne.position.set(6,-.6,7.2),N.add(Ne);let J=new xt;for(let[ae,ve]of[[0,0],[1.1,.5],[-.9,.7]]){let pe=new e;pe.sph(.26,"#fff",ae,0,ve,1.5,.8,.9).cyl(.05,.06,.42,"#fff",ae+.3,.1,ve,7).sph(.09,"#fff",ae+.34,.55,ve).box(.14,.05,.05,"#ff8a3c",ae+.45,.52,ve),J.add(pe.mesh(a,0))}J.position.set(17,-.55,8.2),N.add(J);let Be=[["#d6383f",-2,.45],["#2a62c4",8.6,-.35],["#8a48b8",14,.3],["#15936d",20.4,-.42],["#ffcb55",28,.36]].map(([ae,ve,pe],F)=>{let he=t(ae,["#d6383f","#fff","#2f8f6a","#ffcb55","#2a62c4"][F],["#e9b48c","#8a5a3c","#f3cba5","#b87c55","#e9b48c"][F]),Le=new e;return Le.add(new Ot(.17,.07,6,14),["#fff","#ffcb55","#ff6a2b","#fff","#d6383f"][F],0,.76,0,vt/2).sph(.07,"#fff",0,1.24,0),he.body.add(Le.mesh(a,0)),he.position.set(ve,0,3.05-F%2*.35),he.v=pe,he.rotation.y=pe>0?1.5:-1.5,N.add(he),he}),Me=[[I[1]+1.75,5.6,-.9],[-.4,4.6,-.6]].flatMap(([ae,ve,pe])=>[0,1,2].map(F=>{let he=new lt(new rn(.3,8,6),new ot({color:R?"#8790bd":"#ffffff",transparent:!0,opacity:.6}));return he.userData.own=1,he.b=[ae,ve,pe,F/3],he.position.set(ae,ve+F*.5,pe),N.add(he),he})),Je=320,Te=new Float32Array(Je*3);for(let ae=0;ae<Je;ae++)Te[ae*3]=Math.random()*46-10,Te[ae*3+1]=Math.random()*13,Te[ae*3+2]=Math.random()*14-4;let tt=new At;tt.setAttribute("position",new rt(Te,3));let et=new Nn(tt,new Tn({color:"#ffffff",size:.11,fog:!1}));et.userData.own=1,et.frustumCulled=!1,N.add(et);let Ze=new e;Ze.sph(.62,"#e0312f",0,.1).cyl(.14,.16,.16,"#ffd75e",0,.66,0,10).cyl(.15,.1,.46,"#fff",0,.02,.5,10).sph(.12,"#fff",0,-.2,.56).add(new gt(.26,.44,12),"#e0312f",0,-.62,0,vt);let Ge=Ze.mesh(o,0);N.add(Ge);let Ve=[];return{s:w,g:N,G:oe,mark:Ge,ppl:Be,anim:(ae,ve)=>{Ne.position.x=ae*1.1%60-18,Ne.position.y=-.6+Math.sin(ae*1.6)*.04,Ne.rotation.z=Math.sin(ae*1.3)*.015,J.position.x=17+Math.sin(ae*.12)*6,J.position.y=-.55+Math.sin(ae*2)*.02,J.rotation.y=Math.cos(ae*.12)>0?0:vt;let pe=tt.attributes.position.array;for(let F=0;F<Je;F++)pe[F*3+1]-=ve*(.7+F%5*.16),pe[F*3]+=Math.sin(ae+F)*ve*.25,pe[F*3+1]<-.4&&(pe[F*3+1]=13);tt.attributes.position.needsUpdate=!0;for(let F of Me){let he=(ae*.22+F.b[3])%1;F.position.set(F.b[0]+he*.7,F.b[1]+he*2.1,F.b[2]),F.scale.setScalar(.5+he*1.3),F.material.opacity=.6*(1-he)}for(let F=Ve.length-1;F>=0;F--){let he=Ve[F];he.l-=ve*.75;let Le=he.geometry.attributes.position.array;for(let ze=0;ze<he.v.length;ze+=3)he.v[ze+1]-=ve*1.6,Le[ze]+=he.v[ze]*ve,Le[ze+1]+=he.v[ze+1]*ve,Le[ze+2]+=he.v[ze+2]*ve;he.geometry.attributes.position.needsUpdate=!0,he.material.opacity=Math.max(0,he.l),he.l<=0&&(N.remove(he),he.geometry.dispose(),he.material.dispose(),Ve.splice(F,1))}},fusee:ae=>{if(c())return;let ve=90,pe=new Float32Array(ve*3),F=new Float32Array(ve*3),he=6.5+Math.random()*3,Le=ae+(Math.random()-.5)*12;for(let it=0;it<ve;it++){let at=Math.random()*vt*2,yt=Math.acos(2*Math.random()-1),mt=2+Math.random()*1.2;pe[it*3]=Le,pe[it*3+1]=he,pe[it*3+2]=-4,F[it*3]=Math.sin(yt)*Math.cos(at)*mt,F[it*3+1]=Math.cos(yt)*mt,F[it*3+2]=Math.sin(yt)*Math.sin(at)*mt}let ze=new At;ze.setAttribute("position",new rt(pe,3));let He=new Nn(ze,new Tn({color:[...Ya,"#ffffff","#ff8ad0"][Math.random()*6|0],size:.2,transparent:!0,fog:!1}));He.userData.own=1,He.frustumCulled=!1,He.v=F,He.l=1.15,N.add(He),Ve.push(He)},K:T}}let me=(_,R,w,N,G,j="#26365e")=>{_.cyl(G,G,.08,j,R,w,N,18);for(let q=0;q<5;q++)_.box(G*1.5,.03,G*.26,"#cfd8e8",R,w+.08,N,q*vt/5);_.cyl(G*.24,G*.24,.06,"#ff6a2b",R,w+.08,N,12)},Re={robot:(_,R)=>{_.cyl(.5,.58,.28,"#26365e").cyl(.26,.32,.3,"#ff6a2b",0,.28).box(.24,.95,.26,"#ff6a2b",-.12,.55,0,0,0,.35).sph(.2,"#26365e",-.42,1.4).box(.2,.85,.22,"#ff6a2b",-.02,1.2,0,0,0,-1.15).sph(.14,"#26365e",.38,1.6).cyl(.06,.06,.3,"#9fb0cc",.42,1.28).box(.3,.06,.12,"#9fb0cc",.42,1.24),E(_,.42,1.12,.04,.32),R.box(.1,.07,.04,"#7dffc4",.1,.4,.31)},four:(_,R)=>{_.box(1.5,1.35,.95,"#b9553d").box(1.58,.1,1.02,"#5d3826",0,1.35).box(1.15,.62,.08,"#26365e",0,.45,.46).cyl(.14,.16,.7,"#5d3826",.5,1.45,-.2),R.box(1,.46,.06,"#ffab45",0,.53,.49).box(.3,.1,.04,"#7dffc4",-.4,1.17,.49),E(_,0,.82,.55,.24,"#8a5424")},tpe:(_,R)=>{_.box(1.5,.7,.8,"#9a5f38").box(1.6,.08,.9,"#c98d58",0,.7).box(1.64,.05,.94,St,0,.02),_.box(.42,.14,.62,"#26365e",.2,.78,.05,.25,-.18),R.box(.3,.03,.2,"#8fe3ea",.17,.91,-.08,.25,-.18),_.cyl(.14,.11,.28,"#d6383f",-.45,.78,.1,12).cyl(.15,.15,.04,"#fff",-.45,1.04,.1,12)},moni:(_,R)=>{_.cyl(.36,.42,.08,"#9fb0cc").cyl(.05,.05,1,"#9fb0cc",0,.08).box(.95,.66,.16,"#f7fbfb",0,.95).box(1,.06,.2,"#3f86c9",0,1.61),R.box(.8,.48,.03,"#12345a",0,1.04,.09);for(let w=0;w<7;w++)R.box(.09,[.05,.05,.26,.05,.34,.05,.05][w],.03,"#7dffc4",-.33+w*.11,1.24-[0,0,.08,0,.14,0,0][w],.11);R.box(.16,.08,.03,"#ffcb55",.26,1.1,.11)},ecran:(_,R)=>{_.box(.9,.1,.5,"#26365e").box(.12,.6,.12,"#26365e",0,.1).box(1.7,1.05,.12,"#26365e",0,.65),R.box(1.56,.9,.03,"#1c2f66",0,.73,.07).add(new It(.34,.34,.03,24),"#ffe08a",0,1.18,.09,vt/2).add(new It(.28,.28,.04,24),"#26418a",0,1.18,.1,vt/2).box(.04,.22,.03,"#fff",0,1.18,.13).box(.04,.16,.03,"#fff",-.05,1.12,.13,0,0,.8)},lb:(_,R)=>{_.box(1.5,.35,.8,"#5d6a88").box(1.56,.36,.76,"#7a3fa0",0,.35).box(.1,.7,.1,"#26365e",0,.7);for(let w of[-1,1])_.box(.5,.14,.12,"#ffcb55",w*.3,1.12+.1,0,0,0,w*.5).add(new gt(.16,.26,4),"#ffcb55",w*.6,1.46,0,0,0,-w*1.05);for(let w=0;w<4;w++)R.box(.14,.08,.03,w%2?"#7dffc4":"#37a0ff",-.5+w*.32,.5,.39)},nas:(_,R)=>{_.box(1.25,1.2,.95,"#3c4d78").box(1.32,.1,1.02,"#26365e",0,1.2).cyl(.36,.36,.1,"#c9d3e4",0,.52,.5,24,vt/2),_.add(new Ot(.2,.04,8,18),"#ffcb55",0,.57,.58);for(let w=0;w<3;w++)_.box(.5,.04,.04,"#ffcb55",0,.55,.58,0,0,w*1.047);R.box(.08,.08,.03,"#7dffc4",.48,1.02,.48)},a_cpu:(_,R,w)=>{let N={4:1,8:2,16:3}[w.v]||1;_.box(1.3,.08,1.3,"#0f7556",0,.16).box(.95,.1,.95,"#c9d3e4",0,.24);for(let G=0;G<4+N*2;G++)_.box(1.05,.2+N*.12,.05,"#9fb0cc",0,.34,-.46+G*.92/(3+N*2));me(_,0,.56+N*.12,0,.44,["#26365e","#2a62c4","#7a3fa0"][N-1]),R.box(.1,.05,.05,"#7dffc4",.56,.26,.56)},a_ram:(_,R,w)=>{let N={8:"#2f8f6a",16:"#2a62c4",32:"#7a3fa0",64:"#ff6a2b"}[w.v];for(let G of[-.24,.24]){_.box(.24,.14,1.5,"#26365e",G,.16).box(.07,.55,1.36,N,G,.3);for(let j=0;j<4;j++)_.box(.11,.24,.22,"#14264a",G,.42,-.5+j*.33);R.box(.09,.05,1.3,"#8fe3ea",G,.85)}},a_disk:(_,R,w)=>{if(w.lent)_.box(1.4,.3,1.05,"#c9d3e4",0,.16).cyl(.42,.42,.04,"#eef2fa",-.12,.46,0,26).cyl(.1,.1,.06,"#5d6a88",-.12,.48,0,14).box(.5,.03,.06,"#26365e",.25,.51,.2,.6);else{_.box(1.4,.16,1.05,"#26365e",0,.16).box(1.1,.02,.5,w.v>1?"#7a3fa0":"#2a62c4",0,.32,-.1);for(let N=0;N<w.v;N++)_.box(.18,.03,.18,"#ffcb55",-.4+N*.28,.33,.35)}R.box(.1,.05,.05,"#7dffc4",.58,.28,.54)},a_alim:(_,R,w)=>{_.box(1.35,.75,1.05,"#8e9ab5",0,.16).box(1.36,.2,1.06,{300:"#2f8f6a",500:"#2a62c4",750:"#d6383f"}[w.v],0,.5),me(_,0,.9,0,.4),R.box(.12,.08,.04,"#ffcb55",.5,.3,.54)}},X=(_,R=Pn)=>{for(let[w,N]of[[-2.85,4],[2.85,4]]){_.box(N,.09,.06,R,w,.95,-4.33);for(let G of[-1.9,-.65,.65,1.9])_.box(.1,1.7,.06,R,w+G,0,-4.33);for(let G of[-1.27,1.27])_.box(.07,1,.05,R,w+G,.02,-4.33,0,0,.85*Math.sign(G))}for(let w=0;w<5;w++)_.box(.06,1.1,.1,R,-4.73,0,-3.4+w*1.9)},se=(_,R,w,N,G="#26365e",j=0)=>{_.box(.95,2,.8,G,w,0,N,j);for(let q=0;q<6;q++){let Ce=.14+q*.3;if(j){_.box(.05,.22,.66,"#4d649a",w+.48,Ce,N);for(let D=0;D<4;D++)R.box(.03,.06,.06,(q+D)%3?"#7dffc4":"#37a0ff",w+.51,Ce+.08,N-.2+D*.11)}else{_.box(.82,.22,.05,"#4d649a",w,Ce,N+.4);for(let D=0;D<4;D++)R.box(.06,.06,.03,(q+D)%3?"#7dffc4":"#37a0ff",w-.05+D*.11,Ce+.08,N+.43)}}},ue={usine:{f:["#e9d3b4","#dcc29e"],w:"#fff1dc",t:"#c0522f",bg:["#f3d9c0","#2c2233"],c:"#c0392f",d:(_,R)=>{X(_),_.box(2.5,.5,.7,"#8e9ab5",-3.1,0,-3.8).box(2.5,.08,.6,"#26365e",-3.1,.5,-3.8);for(let w=0;w<4;w++)E(_,-4+w*.6,.9,-3.7,.3);_.box(1.1,.9,.8,"#e9dcc8",3.6,0,-3.8,.15).box(.9,.5,.6,"#d9c6a6",2.5,0,-3.8,-.1),E(_,2.9,1.5,-4.28,.5,"#e0a03c")}},noel:{f:["#f4f8fe","#e6eef9"],w:"#8a4b2c",t:"#5d3826",bg:["#c9d9f2","#141f47"],c:"#d6383f",d:(_,R)=>{v(_,R,-3.7,0,-2.9,.75,4),_.box(3.9,.12,.34,St,-2.85,1.86,-4.45).box(3.9,.12,.34,St,2.85,1.86,-4.45),x(R,-4.7,1.7,-4.28,-1,1.7,-4.28,10,.3),x(R,1,1.7,-4.28,4.7,1.7,-4.28,10,.3);for(let[w,N,G,j]of[[-2.7,-3.5,"#d6383f",.55],[-2.2,-3.2,"#2a62c4",.4],[3.9,-3.3,"#2f8f6a",.5]])_.box(j,j*.8,j,G,w,0,N,.3).box(j*1.02,j*.82,j*.16,"#ffcb55",w,0,N,.3);for(let w=0;w<9;w++)_.sph(.35+w%3*.12,St,-4.4+w*2.3%9,-.12,4.1-w%2*.3,1.5,.5,1)}},clinique:{f:["#e3f0f2","#d3e5ea"],w:"#f9fdfd",t:"#3f86c9",bg:["#d3e8f0","#17294a"],c:"#3f86c9",d:(_,R)=>{for(let w of[-3.9,-2.8]){_.box(.8,.5,.5,"#fff",w,.35,-3.7).box(.7,.16,.4,["#ffd9c7","#bfe0ef"][w>-3?1:0],w,.8,-3.7).sph(.13,"#f3cba5",w-.2,.98,-3.7);for(let N of[-.32,.32])_.box(.06,.35,.4,"#9fb0cc",w+N,0,-3.7)}f(_,3.4,.1,-3.7,1.15,-1),_.cyl(.5,.4,.14,"#8a6a4a",3.4,0,-3.7,12);for(let w=0;w<3;w++)_.box(.5,.5,.04,["#ffcb55","#bfe0ef","#ffd9c7"][w],1.9+w*.75,.95,-4.32)}},horloge:{f:["#f0d8cc","#e6c8ba"],w:"#e0aa98",t:"#b5745f",bg:["#f0d2c6","#2a1f3d"],c:"#c9974a",d:(_,R)=>{for(let w of[-4.4,-1.5,1.5,4.4])_.cyl(.18,.22,2,"#f3cfc0",w,0,-4.15,12).box(.5,.16,.5,"#f3cfc0",w,2,-4.15);y(_,R,-2.95,1.05,-4.3,.78);for(let[w,N,G]of[[2.5,.9,.5],[3.25,1.35,.32],[3.5,.65,.26]]){s(_,G,.08,"#c9974a",w,N,-4.2,0);for(let j=0;j<8;j++)_.box(.1,.1,.12,"#c9974a",w+Math.cos(j*vt/4)*(G+.1),N-.05+Math.sin(j*vt/4)*(G+.1),-4.2);_.cyl(.07,.07,.16,"#8a5a3c",w,N,-4.2,10,vt/2)}}},dc:{f:["#cfd8ea","#c2cde2"],w:"#eef3fc",t:"#ff6a2b",bg:["#d7e0f2","#121c3c"],c:"#ff6a2b",d:(_,R)=>{for(let w of[-4.1,-3.1,-2.1,2.1,3.1,4.1])se(_,R,w,-3.9);for(let w of[-2.85,2.85])_.box(4,.1,.1,Pn,w,2,-4.4);for(let w=0;w<3;w++)_.box(.5,.02,.5,"#aab7d2",-4.2,.005,.5+w*.6)}},atelier:{f:["#d9b48a","#cda577"],w:"#fff0d2",t:"#ff6a2b",bg:["#f6dfbd","#241c33"],c:"#ff6a2b",sans:1,d:(_,R)=>{X(_),_.box(1.75,1.7,.2,"#fff0d2",0,0,-4.45).box(1.75,.2,.26,"#ff6a2b",0,1.7,-4.45),R.box(1.3,.8,.05,l()?"#2f3f7c":"#bfe0f5",0,.7,-4.33),_.box(1.5,.08,.1,Pn,0,.62,-4.32).box(.07,.9,.1,Pn,0,.66,-4.32).box(1.5,.08,.14,St,0,.7,-4.28),_.box(8.4,.16,6.6,"#b98552",0,-.06,-.05).box(7.6,.06,5.9,"#5d6a88",0,.06,0).box(7.3,.04,5.6,"#0f7556",0,.14,0);for(let[w,N,G,j]of[[0,-2.95,7.6,.14],[0,2.95,7.6,.14],[-3.75,0,.14,5.9],[3.75,0,.14,5.9]])_.box(G,.75,j,"#8e9ab5",w,.06,N);for(let w=0;w<7;w++)_.box(.04,.02,4.6,"#38b58a",-2.9+w*.95,.18,0);for(let w=0;w<5;w++)_.box(6.4,.02,.04,"#38b58a",0,.18,-2+w);for(let w=0;w<9;w++)_.cyl(.07,.07,.2,["#26365e","#c9974a"][w%2],-3.2+w*.8,.16,2.5,8);[["#ff6a2b",-3.9],["#2a62c4",-3.4],["#ffcb55",-2.9],["#15936d",-2.4]].forEach(([w,N],G)=>_.box(.09,.55+G%2*.14,.06,w,N,.9,-4.27).box(.22,.12,.06,"#5d6a88",N,1.42+G%2*.14,-4.27));for(let w=0;w<3;w++)_.box(.6,.35,.3,["#d6383f","#ffcb55","#2f8f6a"][w],2.2+w*.75,1,-4.2)}}},Ae=[[7.2,6],[8.4,6.6],[9.8,7.6],[11.2,8.6]],we=[["#c79a68","#ba8c5a"],["#e0b988","#d4ab78"],["#cfd8ea","#c2cde2"],["#dbe4f5","#cbd7ee"]],C=["#e9d8bd","#fff0d2","#f1f5fd","#ffffff"],Z=["#8a5a3c","#ff6a2b","#2a62c4","#ff6a2b"];function U(_){let R=_.lvl,[w,N]=Ae[R],G=new dn,j=new xt,q=l();G.add(j);let Ce=document.createElement("canvas");Ce.width=2,Ce.height=8;let D=Ce.getContext("2d");D.fillStyle=q?"#1b2a50":["#e6cfae","#fbdca6","#cfe0fb","#ffe0c9"][R],D.fillRect(0,0,2,8);let xe=new Cn(Ce);xe.colorSpace=wt,G.background=xe,r(G,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-5,13,8);let te=new e,Se=new e,ce=Math.round(N/.6);te.box(w+.5,.35,N+.5,C[R],0,-.42);for(let oe=0;oe<ce;oe++)te.box(w,.07,N/ce,we[R][oe%2],0,-.07,-N/2+N/ce*(oe+.5));te.box(w+.4,2.9,.2,C[R],0,0,-N/2-.1).box(w+.46,.2,.28,Z[R],0,2.9,-N/2-.1).box(.2,1.8,N,C[R],-w/2-.1,0,0).box(.28,.16,N,Z[R],-w/2-.1,1.8,0);for(let oe=0;oe<=Math.round(w/1.4);oe++)te.box(.12,2.9,.08,Pn,-w/2+.08+oe*(w-.16)/Math.round(w/1.4),0,-N/2+.03);te.box(w,.1,.08,Pn,0,1.45,-N/2+.03).box(w,.1,.08,Pn,0,.02,-N/2+.03);for(let oe=0;oe<3;oe++)te.box(.08,1.8,.1,Pn,-w/2+.03,0,-N/2+1.2+oe*(N-2)/2);for(let oe of R>1?[-w/2+2.1,0,w/2-2.1]:[w/2-1.75])te.box(1.15,.95,.06,"#fff",oe,1.65,-N/2+.07),Se.box(1,.8,.05,q?"#2f3f7c":"#cfe6f7",oe,1.72,-N/2+.1),te.box(.05,.8,.08,Pn,oe,1.72,-N/2+.12).box(1.2,.07,.14,St,oe,1.6,-N/2+.14);if(R===0&&te.box(.7,.55,.6,"#c78a5a",w/2-.8,0,N/2-.9,.3).box(.55,.45,.5,"#d99b68",w/2-.85,.55,N/2-.9,-.2),R>1)for(let oe=0;oe<5;oe++)Se.box(w-2.4,.015,.05,oe%2?"#8fd6ff":"#bfe6ff",0,.01,-N/2+2.5+oe*.09);let Ie=[1,2,3,5][R],be=_.serveurs||[];for(let oe=0;oe<Ie;oe++){let de=-w/2+.85+oe*1.12,Ee=-N/2+.6;te.box(1,2.15,.85,"#1b2a50",de,0,Ee).box(1.04,.08,.9,"#26365e",de,2.15,Ee);for(let Ne=0;Ne<3;Ne++){let J=be[oe*1+Ne*Ie],Be=.2+Ne*.62;if(J){te.box(.88,.46,.07,J,de,Be,Ee+.42);for(let Me=0;Me<4;Me++)Se.box(.07,.07,.03,Me%3?"#7dffc4":"#fff",de-.28+Me*.13,Be+.28,Ee+.47),te.box(.12,.1,.03,"#14264a",de-.28+Me*.17,Be+.08,Ee+.46)}else te.box(.88,.46,.04,"#26365e",de,Be,Ee+.42)}}te.box(2,.1,.9,"#c98d58",.6,.72,.1);for(let oe of[-.9,.9])for(let de of[-.36,.36])te.box(.1,.72,.1,"#8a5a3c",.6+oe,0,.1+de);te.box(1.05,.16,.65,"#5d6a88",.45,.82,.1).box(.95,.03,.55,"#0f7556",.45,.98,.1),me(te,.25,1,.05,.16),te.box(.07,.16,.42,"#2a62c4",.62,1,.1).box(.07,.16,.42,"#2a62c4",.75,1,.1).box(.1,.05,.36,"#ff6a2b",1.3,.82,.2,.5),j.add(te.mesh()),Se.p.length&&j.add(Se.mesh(o,0));let S=t("#ff6a2b","#ffcb55");S.position.set(-.75,0,.35),S.rotation.y=.5,j.add(S);let M={malo:["#ff6a2b",1.9,1.5],ines:["#2a62c4",-1.5,1.6],sacha:["#15936d",2.2,-.7]},Q=_.team.map(oe=>{let de=t(M[oe][0],oe==="ines"?"#fff":"#ffcb55");return de.position.set(M[oe][1],0,M[oe][2]),j.add(de),de});return{s:G,g:j,W:w,D:N,air:1.9,lvl:R,o:{},gens:[S,...Q],fx:[],night:q,team:_.team.join()}}let H=(_,R="#26365e")=>_.box(.7,.62,.7,"#f4f7fb").box(.8,.07,.8,R,0,.62),k={u1:{p:(_,R)=>[_/2-.75,-R/2+1.1],r:-vt/2,f:(_,R)=>{_.box(1,.2,.75,"#5d3826").box(.95,1.5,.7,"#2f8f6a",0,.2).box(1.06,.12,.8,"#26735a",0,1.7).box(.6,.25,.5,"#2f8f6a",0,1.82);for(let w=0;w<9;w++)_.box(.24,.24,.04,w%2?"#48b58c":"#e8f5ee",-.28+w%3*.28,.82+(w/3|0)*.28,.36);_.box(.5,.36,.05,"#26365e",0,.36,.36),R.box(.4,.26,.04,"#ffab45",0,.41,.38)}},u2:{p:(_,R)=>[_/2-3.1,-R/2+.16],f:(_,R)=>{E(_,0,2.2,.06,.6,"#e0a03c")}},n1:{p:(_,R)=>[-_/2+1,R/2-1.1],f:(_,R)=>{v(_,R,0,0,0,.62,4),_.box(.4,.3,.4,"#d6383f",.75,0,.35,.3).box(.42,.31,.08,"#ffcb55",.75,0,.35,.3)}},n2:{p:(_,R)=>[_/2-.7,.35],f:(_,R)=>{H(_,"#d6383f");for(let w=0;w<3;w++){_.cyl(.36-w*.1,.36-w*.1,.04,"#c98d58",0,.75+w*.3,0,18);for(let N=0;N<4;N++)_.cyl(.02,.02,.3,"#8a5a3c",Math.cos(N*1.57)*(.3-w*.1),.75+w*.3,Math.sin(N*1.57)*(.3-w*.1),5);_.sph(.06,["#d6383f","#fff","#ffcb55"][w],.12,.86+w*.3,.08)}for(let w=0;w<5;w++)_.box(.75,.02,.12,"#e8c27a",0,1.66,0,w*vt/5,.12);R.sph(.06,"#ffcf5a",.36,.8,.2).sph(.06,"#ffcf5a",-.36,.8,.2)}},c1:{p:(_,R)=>[-_/2+.75,-.6],f:(_,R)=>{_.cyl(.4,.32,.16,"#8a6a4a",0,0,0,12),f(_,0,.12,0,1.05,1)}},c2:{p:(_,R)=>[_/2-2.1,-R/2+.6],f:(_,R)=>{Re.nas(_,R)}},z1:{p:(_,R)=>[_/2-.7,R/2-.9],f:(_,R)=>{H(_,"#4b2a86"),_.box(.46,.38,.2,"#ffcb55",0,.7),s(_,.15,.04,"#9fb0cc",0,1.1,0),_.box(.08,.14,.04,"#1a1140",0,.82,.1)}},h1b:{p:(_,R)=>[1.35,-R/2+.2],f:(_,R)=>{y(_,R,0,2.15,0,.55,i.minuit())}},h2b:{p:(_,R)=>[-.2,R/2-.95],f:(_,R)=>{H(_,"#ff6a2b"),_.cyl(.32,.36,.14,"#8a5a3c",0,.7,0,18).sph(.36,"#d8ecfa",0,1.14,0),R.sph(.05,"#ffd75e",0,1.56,0),_.cyl(.02,.1,.36,"#d99a86",0,1.46,0,8)}},clim:{p:(_,R)=>[-_/2+.55,-R/2+2.1],r:vt/2,f:(_,R)=>{_.box(1.1,1.5,.6,"#eef3fc").box(.9,.5,.05,"#9fb0cc",0,.15,.3);for(let w=0;w<4;w++)_.box(.84,.03,.06,"#5d6a88",0,.22+w*.11,.32);_.add(new It(.3,.3,.06,22),"#26365e",0,1.05,.3,vt/2),R.box(.3,.1,.03,"#8fe3ea",0,1.36,.32)}},ondu:{p:(_,R)=>[_/2-.65,-R/2+2.5],r:-vt/2,f:(_,R)=>{_.box(.8,1.15,.65,"#26365e").box(.84,.1,.69,"#ffcb55",0,1.15),R.box(.14,.3,.03,"#ffcb55",.04,.78,.34,0,0,-.35).box(.14,.3,.03,"#ffcb55",-.04,.52,.34,0,0,-.35);for(let w=0;w<4;w++)R.box(.1,.06,.03,"#7dffc4",-.2+w*.13,.28,.34)}},fibre:{p:(_,R)=>[-_/2+.2,1.2],r:vt/2,f:(_,R)=>{_.box(.9,.6,.12,"#fff",0,1).box(.96,.08,.14,"#ff6a2b",0,1.6);for(let w=0;w<2;w++)_.box(.07,1,.07,["#ff6a2b","#2a62c4"][w],-.2+w*.4,0,0),R.box(.24,.12,.03,["#ffab45","#37a0ff"][w],-.2+w*.4,1.25,.07)}}};return{ville:ee,K:T,pieces:ue,appareils:Re,salle:U,objets:k}}var Qe=Math.PI,Vm={str:"#c0522f",bal:"#d6383f",mil:"#2f8f6a",vie:"#7a4fb0",pra:"#c9974a",ber:"#3f86c9",cop:"#2f9fb0"};function ih(i){let{S:e,ft:t,H:n,m:s,f:r,calme:a,nuit:o,N:c}=i,l=[-1.4,7.6,14.6,21.8,29.2,36.2,43.2,50.6],h=[3.6,5.4,6.2,6.4,7.2,6.8,8.2,6.4],u=[0,0,1,1,2,2,3],d=(C,Z,U,H,k="#1f5a48")=>{C.cyl(.1*H,.14*H,.4*H,"#4a3428",Z,0,U,6);for(let _=0;_<3;_++)C.add(new gt((.85-_*.22)*H,.95*H,8),k,Z,(.75+_*.5)*H,U)},m=(C,Z,U,H,k=.34,_=.5)=>C.box(k,_,.07,"#fff",Z,U,H),x=(C,Z,U,H,k,_,R,w)=>{Z.box(_,R,.08,"#fff",U,H,k),Z.add(new Ci(_/2,16,0,Qe),"#fff",U,H+R,k+.04),C.add(new Ot(_/2+.05,.06,6,14,Qe),w,U,H+R,k),C.box(.1,R,.12,w,U-_/2-.05,H,k).box(.1,R,.12,w,U+_/2+.05,H,k)},v=(C,Z,U,H,k,_)=>{C.add(new It(_*1.15,_*1.15,.1,22),"#26365e",U,H,k,Qe/2),Z.add(new It(_,_,.12,22),"#fff3cf",U,H,k+.02,Qe/2).box(.04,_*.75,.04,"#26365e",U,H,k+.09).box(.04,_*.5,.04,"#26365e",U+_*.2,H-.02,k+.09,0,0,-1.1)},p=C=>C.box(5.6,.32,1.5,"#8e94ad",0,0,1.55).box(5.6,.04,.16,"#ffcb55",0,.32,2.2),f=(C,Z,U=.3)=>{for(let H of[-.62,.62])C.cyl(U,U,.12,"#2b3350",Z,U-.06,H,14,Qe/2).cyl(U*.45,U*.45,.16,"#9fb0cc",Z,U-.08,H,10,Qe/2)},E=(C,Z,U,H)=>{let k=H?"#e7b85a":"#ff6a2b",_=H?"#b9862f":"#d9501a";C.box(4.2,.3,1.35,"#2b3350",0,.36).box(1.5,1.45,1.4,k,-1.2,.66).box(1.66,.12,1.56,"#26365e",-1.2,2.11).cyl(.58,.58,2.3,k,.85,.66-.02+.6-1.15,0,20,0,0).box(.01,.01,.01,k,0,0),C.add(new It(.6,.6,2.4,20),k,.75,1.24,0,0,0,Qe/2).add(new It(.63,.63,.14,20),_,.1,1.24,0,0,0,Qe/2).add(new It(.63,.63,.14,20),_,1.1,1.24,0,0,0,Qe/2).add(new It(.5,.6,.2,20),"#26365e",2.05,1.24,0,0,0,-Qe/2).cyl(.24,.17,.6,"#26365e",1.45,1.75,0,12).cyl(.2,.26,.28,"#ffcb55",.55,1.8,0,12).box(.5,.35,1.5,"#d6383f",2.2,.12,0,0,0,0),U.sph(.2,"#fff3b8",2.2,1.62,0);for(let R of[-.72,.72])Z.box(.62,.55,.06,"#fff",-1.2,1.3,R);for(let R of[-1.6,-.5,.55,1.5])f(C,R,R>0?.36:.3)},y=(C,Z,U,H=0)=>{C.box(4.5,.24,1.3,"#2b3350",0,.38).box(4.4,1.55,1.4,U,0,.62).box(4.44,.16,1.44,"#fff3dc",0,1.02-.16).box(4.6,.14,1.56,"#26365e",0,2.17).box(4.2,.12,1.1,"#3a4a78",0,2.31).box(.5,.12,.3,"#2b3350",2.4,.4);for(let k of[-1.7,-1,1,1.7])f(C,k,.27);for(let k=0;k<5;k++)for(let _ of[-.72,.72])H!=="obs"&&Z.box(.56,.6,.06,"#fff",-1.72+k*.86,1.22,_);if(H==="resto"){C.cyl(.16,.2,.5,"#8a4b2c",1.5,2.4,0,10);for(let k=0;k<6;k++)C.box(.36,.06,.4,k%2?"#fff":"#d6383f",-1+k*.4,1.92,.85,0,.5)}if(H==="jardin")for(let k=0;k<6;k++)C.sph(.3+k%2*.1,["#3aa06a","#2f8f6a"][k%2],-1.7+k*.68,2.6,0).sph(.08,"#e0312f",-1.55+k*.68,2.8,.25);if(H==="cine"&&(C.box(1.7,.75,.1,"#26365e",0,2.42,.3),Z.box(1.5,.6,.05,"#fff",0,2.5,.36)),H==="obs"){Z.add(new rn(1,18,10,0,Qe*2,0,Qe/2).scale(1.9,.9,.66),"#fff",0,2.2,0);for(let k=0;k<4;k++)C.box(.06,.06,1.4,"#26365e",-1.35+k*.9,2.28);C.cyl(.1,.13,.9,"#9fb0cc",.5,2.5,0,10,0,-.7)}H==="tete"&&(C.cyl(.04,.04,.9,"#9fb0cc",-1.4,2.4,0,6).add(new Ot(.3,.04,6,14,Qe),"#9fb0cc",-1.4,3.1,0),C.box(.9,.35,.9,"#8e9ab5",.8,2.4))},A={resto:"#c0522f",jardin:"#2f8f6a",cine:"#7a4fb0",obs:"#3f86c9"},W=["#2a62c4","#15936d","#8a48b8"];function V(C,Z){let U=[["#1d4fa8",0]];for(let H=0;H<C;H++)U.push([W[H],H===1?"tete":0]);for(let H of Z)A[H]&&U.push([A[H],H]);return U}let O=[(C,Z,U)=>{p(C),C.box(4.8,2.6,2.4,"#e3b9a4",0,.1,-.4).box(5,.16,2.6,"#c98f7a",0,2.7,-.4).roof(5,1.1,2.6,"#7a4a42",0,2.86,-.4);for(let H=0;H<5;H++)x(C,Z,-1.9+H*.95,.45,.83,.5,.95,"#c98f7a");C.box(1.4,1.5,1.5,"#e3b9a4",0,2.6,.1).roof(1.7,.8,1.7,"#7a4a42",0,4.1,.1),v(C,U,0,3.35,.88,.42);for(let H=0;H<6;H++)C.box(.07,1.35,.07,"#9fc7d8",-2.2+H*.88,.32,2,0,-.35);C.box(4.9,.05,1.25,"#b9d9e6",0,1.95,1.62,0,.28)},(C,Z,U)=>{p(C),C.box(4.6,2.1,2.3,"#f1e6d4",0,.1,-.3).box(4.8,.14,2.5,"#b0413a",0,2.2,-.3);for(let H of[-1,1]){C.box(1.05,3.6,1.2,"#f1e6d4",H*1.75,.1,.1).roof(1.5,1.1,1.5,"#b0413a",H*1.75,3.7,.1);for(let k=0;k<3;k++)m(Z,H*1.75,.8+k*.9,.74,.4,.5)}for(let H=0;H<3;H++)x(C,Z,-.72+H*.72,.4,.88,.42,.75,"#b0413a");C.box(.95,.95,.12,"#d6383f",0,2.5,.75).box(.62,.18,.06,"#fff",0,2.89,.84).box(.18,.62,.06,"#fff",0,2.67,.84),v(C,U,1.75,3.2,.74,.26)},(C,Z,U)=>{p(C),C.box(5,2.7,2.3,"#efe3dc",0,.1,-.4).box(5.2,.2,2.5,"#d8c4bb",0,2.8,-.4).box(2.4,1.4,2.2,"#efe3dc",0,3,-.4).box(2.6,.16,2.4,"#d8c4bb",0,4.4,-.4),x(C,Z,0,.4,.85,1.5,1.5,"#d8c4bb");for(let H of[-1,1])for(let k=0;k<2;k++)x(C,Z,H*(1.35+k*.75),.4,.82,.42,1,"#d8c4bb");for(let H=0;H<7;H++){let k=-2.4+H*.8,_=.7+(3-Math.abs(H-3))*.22,R=Math.abs(k)<1.3?4.5:2.95;C.add(new gt(.13,_,8),"#f7efe9",k,R+_/2,.5)}v(C,U,0,3.7,.74,.4)},(C,Z,U)=>{p(C),C.box(3.4,2.3,2.3,"#f3dfa8",-.8,.1,-.2).box(3.6,.18,2.5,"#cfb36c",-.8,2.4,-.2).roof(3.6,.7,2.5,"#4f8a78",-.8,2.58,-.2);for(let R=0;R<4;R++)x(C,Z,-2+R*.8,.4,.98,.42,.9,"#cfb36c");for(let R=0;R<5;R++)C.cyl(.07,.08,1.9,"#fff7df",-2.4+R*.8,.4,1.1,8);let H=2,k=1.75,_=3.2;C.add(new Ot(H,.07,6,40),"#c0392f",k,_,-.9).add(new Ot(H*.78,.04,6,36),"#c0392f",k,_,-.9);for(let R=0;R<12;R++){let w=R*Qe/6;R<6&&C.box(.05,H*2,.05,"#e5cdb0",k,_-H,-.9,0,0,0,0).add(new zt(.05,H*2,.05),"#e5cdb0",k,_,-.9,0,0,w),C.box(.42,.36,.4,"#d6383f",k+Math.cos(w)*H,_+Math.sin(w)*H-.4,-.9),U.sph(.07,R%2?"#ffcf5a":"#fff",k+Math.cos(w)*(H+.02),_+Math.sin(w)*(H+.02),-.78)}for(let R of[-1,1])C.box(.12,3.5,.12,"#8a4b3c",k+R*.62,0,-.9,0,0,R*.36)},(C,Z,U)=>{p(C),C.box(4.9,1.5,2,"#d9c6a3",0,.1,-.3).box(5,.14,2.1,"#a98c63",0,1.6,-.3);for(let H of[-1,1]){C.box(1.15,3.9,1.5,"#cdb58c",H*1.5,.1,0),C.add(new gt(.95,2,4),"#2f3b52",H*1.5,5,0,0,Qe/4);for(let k of[-.48,.48])C.add(new gt(.16,.8,8),"#2f3b52",H*1.5+k,4.4,.6);U.sph(.08,"#ffcf5a",H*1.5,6.1,0);for(let k=0;k<3;k++)m(Z,H*1.5,1.1+k*.85,.78,.3,.5)}x(C,Z,0,.35,.74,.95,.75,"#a98c63");for(let H=0;H<4;H++){let k=[-2.3,-.75,.75,2.3][H];C.box(.26,.3,.26,"#a98c63",k,1.74,.4).cyl(.07,.13,.5,"#8d8f96",k,2.04,.4,8).sph(.09,"#8d8f96",k,2.62,.4)}},(C,Z,U)=>{p(C),C.box(4.8,.2,2.4,"#5d6a88",0,.1,-.2).box(4.9,.16,2.5,"#3c4d78",0,2.4,-.2),Z.box(4.5,2.1,2.1,"#fff",0,.3,-.2);for(let H=0;H<7;H++)C.box(.09,2.2,2.2,"#3c4d78",-2.25+H*.75,.25,-.18);C.box(4.6,.07,2.2,"#3c4d78",0,1.3,-.18),C.cyl(.16,.34,5.6,"#b9c3d6",1.5,.1,-2,12).sph(.62,"#9fb0cc",1.5,5.6,-2).cyl(.03,.09,1.9,"#d6383f",1.5,6.1,-2,6),U.add(new Ot(.63,.05,6,24),"#ff5a8a",1.5,5.6,-2,Qe/2).box(1.9,.09,.06,"#37d0ff",-.9,2.7,1.02).box(1.4,.09,.06,"#ff5a8a",-.9,2.9,1.02),v(C,U,-2,3.05,.9,.3)},(C,Z,U)=>{p(C),["#d6383f","#f0a92b","#3f86c9","#e8d9c0","#2f8f6a"].forEach((H,k)=>{let _=-2.3+k*.88,R=2+k%3*.35;C.box(.84,R,1.7,H,_,.1,-.2).roof(.96,.75,1.8,"#5d3b3b",_,.1+R,-.2);for(let w=0;w<2;w++)for(let N of[-.19,.19])m(Z,_+N,.65+w*.8,.68,.22,.4)}),C.cyl(.3,.48,3.6,"#f7fbff",2.4,0,.1,16).cyl(.36,.4,.6,"#d6383f",2.4,.9,.1,16).cyl(.32,.35,.6,"#d6383f",2.4,2.3,.1,16).cyl(.46,.46,.1,"#26365e",2.4,3.6,.1,16).cyl(.05,.36,.4,"#d6383f",2.4,4.2,.1,14),U.cyl(.24,.24,.5,"#fff3b8",2.4,3.7,.1,12)}];function re(C,Z={}){let U=o(),H=new dn,k=new xt,_=l.at(-1);H.add(k);let R=document.createElement("canvas");R.width=2,R.height=128;let w=R.getContext("2d"),N=w.createLinearGradient(0,0,0,128);(U?[[0,"#070d24"],[.55,"#1a2660"],[1,"#4a3f86"]]:[[0,"#2f3f86"],[.45,"#7a6bb5"],[.78,"#f0a08c"],[1,"#ffd9a0"]]).forEach(_e=>N.addColorStop(..._e)),w.fillStyle=N,w.fillRect(0,0,2,128);let G=new Cn(R);G.colorSpace=wt,H.background=G,H.fog=new di(U?"#2a3270":"#c39bb5",30,70);let j=n(H,{left:-44,right:44,top:16,bottom:-12,near:1,far:60},U);j.position.set(16,17,15),j.target.position.set(24,0,0),j.target.updateMatrixWorld(),U||(j.color.set("#ffd2b0"),j.intensity=2);let q=new e,Ce=new e,D=new e,xe=U?"#22385a":"#5f8f7a",te=U?"#3c466e":"#a59aa3";q.box(230,.4,22,xe,10,-.42,-6).box(230,.1,3,te,10,-.06,3.4).box(230,.1,3,te,10,-.06,7.6).box(230,.4,9,U?"#1c2f4e":"#6f9f82",10,-.42,9.5);for(let _e=-62;_e<62;_e++)q.box(.2,.08,1.9,U?"#4a4460":"#7d5f52",_e*.95-2,.02,3.4);for(let _e=-62;_e<62;_e++)q.box(.2,.08,1.9,U?"#4a4460":"#7d5f52",_e*.95-2,.02,7.6);for(let _e of[2.8,4,7,8.2])q.box(230,.1,.1,"#c9d3e4",10,.09,_e);for(let _e=-9;_e<10;_e++){let De=_e*7+3.6;q.cyl(.06,.08,4.3,"#5d6a88",De,0,5.4,6).box(.07,.07,2.4,"#5d6a88",De,4,4.4),Ce.sph(.1,"#ffe6ae",De,3.95,3.4)}let Se=U?["#3a4684","#323d76"]:["#8e86b8","#a08fb5"];for(let _e=-9;_e<16;_e++){let De=-16+_e*4.1,ae=4.5+(_e+14)*53%7*.75;_e>14||(q.add(new gt(3.6+_e%3*.6,ae,5),Se[_e&1],De,ae/2-.3,-15-(_e&1)*2,0,_e),ae>6&&q.add(new gt(1.15,ae*.28,5),U?"#c3cef2":"#fff1ec",De,ae-.3-ae*.13,-15-(_e&1)*2,0,_e))}for(let _e=0;_e<66;_e++){let De=-53+_e*1.65+_e*7%5*.2;De>50||l.slice(1).some(ae=>Math.abs(ae-De)<2.9)&&_e%4||d(q,De,-3.4-_e*13%6*.8,.8+_e*31%5*.16,U?["#1c4a52","#21434f"][_e%2]:["#2f7a62","#3a8468"][_e%2])}q.box(60,.1,30,U?"#25407a":"#8fa6cf",83.5,0,-6);for(let _e=0;_e<14;_e++)D.box(1+_e%3*.6,.02,.08,U?"#8fb4e8":"#ffe6cc",55+_e*2.7%15,.07,-10+_e*1.3);for(let _e=0;_e<4;_e++){let De=55.5+_e*3;q.cyl(.07,.12,4,"#e8edf6",De,0,-9-_e%2*2,8)}Ce.add(new rn(1.15,20,14),U?"#fff3cf":"#ffe9b8",12,12.4,-24),k.add(q.mesh());let ce=260,Ie=new Float32Array(ce*3);for(let _e=0;_e<ce;_e++)Ie[_e*3]=Math.random()*130-54,Ie[_e*3+1]=5+Math.random()*14,Ie[_e*3+2]=-26;let be=new At;be.setAttribute("position",new rt(Ie,3));let S=new Nn(be,new Tn({color:"#ffffff",size:U?.13:.08,fog:!1,transparent:!0,opacity:U?.95:.5}));S.userData.own=1,S.frustumCulled=!1,k.add(S);let M=[];for(let _e=0;_e<4;_e++){let De=new e;for(let ve=0;ve<3;ve++)De.add(new zt(.12,1.5,.05),"#fff",Math.sin(ve*2.094)*.75,Math.cos(ve*2.094)*.75,0,0,0,-ve*2.094);let ae=De.mesh(s,0);ae.position.set(55.5+_e*3,4,-8.8-_e%2*2),k.add(ae),M.push(ae)}let Q=Z.wag||[],oe=Q.includes("or"),de=V(C,Q),Ee=2.4+de.length*4.75,Ne=(_e,De)=>{let ae=De&&C<u[De-1],ve=new xt,pe=new e(ae?.5:0),F=new e(ae?.4:0),he=new e(ae?.6:0);_e(pe,F,he);let Le=F.mesh(new ot({vertexColors:!0,color:ae?U?"#5566a0":"#a9a6c9":U?"#ffd27a":"#ffe09a"}),0);Le.userData.own=1,ve.add(pe.mesh(),Le),he.p.length&&ve.add(he.mesh(r,0));let ze=new lt(new zt(De?5.6:4.6+de.length*4.75,h[De]+1,De?5:3),new ot({visible:!1}));return ze.position.set(De?0:-de.length*2.4,h[De]/2,De?.5:3.4),ze.userData.i=De,ve.add(ze),ve.position.x=l[De],ve.hit=ze,k.add(ve),ve},J=[Ne((_e,De,ae)=>{let ve=new e,pe=new e,F=new e;E(_e,De,ae,oe),de.forEach(([he,Le],ze)=>{let He=new e,it=new e;y(He,it,he,Le);let at=-4.75*(ze+1)+.1,yt=(mt,pt)=>{for(let Dt=0;Dt<mt.p.length;Dt+=3)pt.p.push(mt.p[Dt]+at,mt.p[Dt+1],mt.p[Dt+2]);pt.n.push(...mt.n),pt.c.push(...mt.c)};yt(He,_e),yt(it,De)});for(let he of[_e,De,ae])for(let Le=2;Le<he.p.length;Le+=3)he.p[Le]+=3.4,he.p[Le-1]+=.1},0),...O.map((_e,De)=>Ne(_e,De+1))];k.add(Ce.mesh(r,0),D.mesh(r,0));let Be=[0,1,2,3].map(_e=>{let De=new lt(new rn(.34,8,6),new ot({color:U?"#9aa6d6":"#fff4ec",transparent:!0,opacity:.6}));return De.userData.own=1,De.b=_e/4,k.add(De),De}),Me=new xt;{let _e=new e,De=new e;for(let ve=0;ve<5;ve++){let pe=-ve*4.3;_e.box(4.2,1.5,1.3,"#eef2fa",pe,.45).box(4.22,.3,1.32,"#2f9fb0",pe,.62).box(4.2,.12,1.2,"#26365e",pe,1.95);for(let F=0;F<4;F++)De.box(.6,.45,1.34,"#fff",pe-1.5+F,1.15)}_e.box(1.1,1.1,1.24,"#eef2fa",2.4,.45,0,0,0,-.35);let ae=De.mesh(new ot({vertexColors:!0,color:"#ffe09a"}),0);ae.userData.own=1,Me.add(_e.mesh(s,0),ae)}Me.position.set(-60,.1,7.6),k.add(Me);let Je=[];for(let _e of[4,18,33]){let De=new lt(new rn(.13,10,8),new ot({color:"#ff5a4d"}));De.userData.own=1,De.position.set(_e,2.35,5.7);let ae=new e;ae.cyl(.05,.05,2.1,"#26365e",_e,0,5.6,6).box(.36,.8,.2,"#26365e",_e,2,5.58),k.add(ae.mesh(s,0),De),Je.push(De)}let Te=new lt(new gt(1.5,9,14,1,!0),new ot({color:"#fff3b8",transparent:!0,opacity:.1,depthWrite:!1,side:2}));Te.userData.own=1,Te.rotation.z=Qe/2;let tt=new xt;Te.position.x=4.5,tt.add(Te),tt.position.set(_+2.4,3.95,.1),tt.visible=C>=3,k.add(tt);let et=[["#2a62c4",6,.3],["#d6383f",13.2,-.28],["#15936d",22.6,.32],["#8a48b8",30,-.34],["#ffcb55",37,.28],["#ff6a2b",49,-.3]].map(([_e,De,ae],ve)=>{let pe=t(_e,["#26365e","#d6383f","#26365e","#ffcb55","#26365e","#fff"][ve],["#e9b48c","#8a5a3c","#f3cba5","#b87c55","#e9b48c","#8a5a3c"][ve]);return pe.position.set(De,.34,1.75),pe.v=ae,pe.rotation.y=ae>0?1.5:-1.5,pe.a0=De,k.add(pe),pe}),Ze=new e;Ze.add(new Ot(.42,.14,10,22),"#ffcb55",0,.55,0).box(.2,1.25,.2,"#ffcb55",0,-1.05).box(.42,.16,.18,"#ffcb55",.26,-.98).box(.32,.16,.18,"#ffcb55",.22,-.66);let Ge=Ze.mesh(r,0);return k.add(Ge),{s:H,g:k,G:J,mark:Ge,ppl:et,anim:(_e,De)=>{for(let ae of Be){let ve=(_e*.35+ae.b)%1;ae.position.set(l[0]+1.45-ve*1.6,2.5+ve*2.2,3.4),ae.scale.setScalar(.5+ve*1.5),ae.material.opacity=.6*(1-ve)}Me.position.x=_e*13%560-90,M.forEach((ae,ve)=>{ae.rotation.z=_e*(.9+ve*.1)}),Je.forEach((ae,ve)=>{let pe=(_e*.25+ve*.3)%1<.5;ae.material.color.set(pe?"#5fd38a":"#ff5a4d"),ae.position.y=pe?2.2:2.6}),tt.rotation.y=_e*.8,S.material.opacity=(U?.85:.45)+Math.sin(_e*1.7)*.1;for(let ae of et)Math.abs(ae.position.x-ae.a0)>1.9&&(ae.v=ae.position.x>ae.a0?-Math.abs(ae.v):Math.abs(ae.v),ae.rotation.y=ae.v>0?1.5:-1.5)},K:h,W:l,deb:-Ee-1.2,fin:_+2.8,bord:999}}let T={rtr:(C,Z)=>{C.box(.16,.5,.6,"#26365e",-.6).box(.16,.5,.6,"#26365e",.6).box(1.7,.42,.95,"#2a62c4",0,.5).box(1.72,.07,.97,"#173f86",0,.9).cyl(.32,.32,.05,"#fff",0,.97,0,22);for(let[U,H]of[[0,0],[Qe/2,0],[Qe,0],[-Qe/2,0]])C.add(new gt(.09,.16,4),"#2a62c4",Math.cos(U)*.2,1.04,Math.sin(U)*.2,0,-U,-Qe/2+H);for(let U=0;U<3;U++)C.box(.22,.18,.04,"#14264a",-.5+U*.32,.6,.48),Z.box(.08,.05,.03,"#7dffc4",-.5+U*.32,.82,.49);Z.box(.14,.07,.03,"#ffcb55",.58,.66,.49)},gare:(C,Z,U)=>{let H=Vm[U.id]||"#2a62c4";C.box(1.75,.1,1.15,"#8e94ad").box(1.3,.62,.72,"#f7efe0",0,.1,-.05).roof(1.6,.5,.95,H,0,.72,-.05).box(.42,1.2,.42,"#f7efe0",0,.1,.02).add(new gt(.4,.42,4),H,0,1.5,.02,0,Qe/4);for(let k of[-.45,.45])C.box(.22,.4,.04,"#8a5a3c",k,.1,.32),Z.box(.2,.16,.03,"#ffd98a",k,.34,.34);Z.add(new It(.14,.14,.03,18),"#fff3cf",0,1.06,.25,Qe/2);for(let k of[-.75,.75])C.cyl(.03,.03,.55,"#26365e",k,.1,.42,6),Z.sph(.07,"#7dffc4",k,.7,.42)}},I=(C,Z,U,H)=>{let k=new pi;Z.forEach(([_,R],w)=>w?k.lineTo(_,-R):k.moveTo(_,-R)),C.add(new to(k),U,0,H,0,-Qe/2)},ee={quai:{f:["#c9cede","#bcc2d6"],w:"#6b4a5c",t:"#e7b85a",bg:["#d9c3cf","#171b3a"],c:"#26365e",d:(C,Z)=>{for(let U of[-4.2,-3.1,-2,2,3.1,4.2])Z.box(.72,.85,.05,o()?"#2b3a78":"#ffd9b0",U,.45,-4.33).add(new Ci(.36,18,0,Qe),o()?"#2b3a78":"#ffd9b0",U,1.3,-4.3),C.add(new Ot(.38,.05,6,16,Qe),"#e7b85a",U,1.3,-4.31).box(.06,.85,.08,"#e7b85a",U-.38,.45,-4.31).box(.06,.85,.08,"#e7b85a",U+.38,.45,-4.31);C.box(1.5,.12,.45,"#8a5a3c",-3.4,.36,-3.6).box(1.5,.4,.08,"#8a5a3c",-3.4,.5,-3.82);for(let U of[-4,-2.8])C.box(.08,.36,.4,"#26365e",U,0,-3.6);v(C,Z,3.4,1.15,-4.1,.34),C.box(.07,.9,.07,"#26365e",3.4,0,-4.1).box(9.4,.02,.16,"#ffcb55",0,.01,4.1);for(let[U,H,k]of[[-4.2,-2.6,"#c0522f"],[-3.8,-2.3,"#2a62c4"]])C.box(.55,.42,.3,k,U,0,H,.4).box(.2,.08,.06,"#26365e",U,.42,H,.4)}},carte:{f:["#7fb0cf","#78a9ca"],w:"#4a3a5e",t:"#e7b85a",bg:["#cdbfdc","#141a38"],c:"#ffcb55",sans:1,ici:[0,-3.95],d:(C,Z)=>{let U=o(),H=U?"#4f7f78":"#a8cfa0",k=U?"#44716d":"#97c292";I(C,[[-4.6,-1.6],[-4.1,-2.5],[-3.2,-2.7],[-2.7,-3.6],[-1.6,-3.4],[-1.2,-2.8],[-.4,-3.2],[.8,-3.1],[1.6,-3.8],[3.2,-3.7],[4.7,-3.2],[4.7,4.2],[3.4,4.3],[2.6,3.7],[1.4,4.3],[.6,3.6],[-.4,4.4],[-1.5,4.5],[-2.3,3.8],[-3.6,4.2],[-4.6,3.4],[-4.3,1.8],[-4.7,.4]],H,.045),I(C,[[-2.4,-1],[-.6,-1.6],[1.4,-.9],[2.7,-1.5],[3.9,.2],[3,1.6],[3.7,3],[1.6,3.1],[.2,2.2],[-1.8,2.9],[-3.4,1.9],[-3.1,.2]],k,.05);let R=U?"#3d6f9a":"#7fb0cf",w=-2.6,N=-3.4;for(let[G,j]of[[-2.1,-2],[-2.5,-.9],[-1.9,.3],[-2.2,1.3]]){let q=Math.hypot(G-w,j-N);C.add(new zt(.13,.012,q+.08),R,(G+w)/2,.06,(j+N)/2,0,Math.atan2(G-w,j-N)),w=G,N=j}for(let[G,j,q]of[[-.9,1.35,.5],[-.35,1.55,.7],[.3,1.35,.55],[.9,1.6,.42],[-1.4,1.65,.36]])C.add(new gt(q*.62,q,5),U?"#7f89b0":"#b9b3c4",G,q/2+.04,j,0,G*3).add(new gt(q*.24,q*.38,5),"#fff",G,q*.83+.04,j,0,G*3);for(let G=0;G<22;G++){let j=-3.9+G*2.37%8,q=-2.4+G*1.71%6;C.add(new gt(.11,.3,6),U?"#2f5f57":"#5c9a6c",j,.2,q)}for(let[G,j,q,Ce]of[[0,-4.28,9.5,.12],[4.72,.1,.12,8.8],[0,4.5,9.5,.12]])C.box(q,.12,Ce,"#8a5a3c",G,0,j);C.add(new It(.55,.55,.03,24),"#f7efe0",-3.85,.07,3.75);for(let G=0;G<4;G++)C.add(new gt(.1,.46,3),G?"#26365e":"#d6383f",-3.85+Math.sin(G*Qe/2)*.24,.1,3.75-Math.cos(G*Qe/2)*.24,-Qe/2,0,-(G*Qe)/2);for(let G of[-3.2,3.2]){C.box(1.5,.9,.06,"#f7efe0",G,.55,-4.3);for(let j=0;j<4;j++)C.box(1.1-j%2*.4,.06,.03,["#d6383f","#2a62c4","#2f8f6a","#c9974a"][j],G,.72+j*.17,-4.26)}}}},me=[[9.2,4.6],[10.2,4.8],[11.4,5.2],[12.6,5.6]],Re=["#8a5a3c","#9a6238","#7d5238","#6f4733"];function X(C){let Z=C.lvl,[U,H]=me[Z],k=new dn,_=new xt,R=o();k.add(_);let w=document.createElement("canvas");w.width=2,w.height=8;let N=w.getContext("2d");N.fillStyle=R?"#141a38":["#d6c0cf","#d9c9b8","#c3cfe8","#e0cdb0"][Z],N.fillRect(0,0,2,8);let G=new Cn(w);G.colorSpace=wt,k.background=G,n(k,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-5,13,8);let j=new e,q=new e,Ce=Math.round(U/.5),D=["#7a2f3a","#1f4a6b","#24506b","#5a2f4a"][Z];j.box(U+.5,.5,H+.5,"#2b3350",0,-.57);for(let be=0;be<Ce;be++)j.box(U/Ce,.07,H,be%2?"#c79a68":"#ba8c5a",-U/2+U/Ce*(be+.5),-.07,0);j.box(U*.86,.02,1,"#b0413a",0,0,.2).box(U*.86,.022,.08,"#e7b85a",0,0,-.26).box(U*.86,.022,.08,"#e7b85a",0,0,.66),j.box(U+.4,2.7,.18,D,0,0,-H/2-.1).box(U+.44,.9,.22,Re[Z],0,0,-H/2-.1).box(U+.5,.2,.3,"#e7b85a",0,2.7,-H/2-.1).box(U+.46,.06,.26,"#e7b85a",0,.9,-H/2-.1).box(.18,1.9,H,D,-U/2-.1,0,0).box(.22,.9,H,Re[Z],-U/2-.1,0,0).box(.3,.16,H,"#e7b85a",-U/2-.1,1.9,0);let xe=Math.round(U/2.1),te=[];for(let be=0;be<xe;be++){let S=-U/2+U/xe*(be+.5);j.box(1.4,1.2,.06,"#e7b85a",S,1.15,-H/2+.02),q.box(1.24,1.04,.04,R?"#0d1638":"#3b4a92",S,1.23,-H/2+.05);for(let Q=0;Q<3;Q++){let oe=new lt(new gt(.22,.4,4),new ot({color:R?"#1f3566":"#5a6bb5"}));oe.userData.own=1,oe.position.set(S,1.42,-H/2+.09),oe.a0=S,oe.b=Q/3+be*.13,_.add(oe),te.push(oe)}let M=new e;j.box(.12,.3,.16,"#e7b85a",S+U/xe/2,1.9,-H/2+.06),be<xe-1&&q.sph(.11,"#ffe6ae",S+U/xe/2,2.28,-H/2+.16)}j.box(2.3,.1,.8,"#c98d58",.1,.74,-H/2+.75);for(let be of[-.95,1.15])j.box(.1,.74,.7,"#8a5a3c",be,0,-H/2+.75);for(let be of[-.45,.65]){j.box(.8,.52,.08,"#26365e",be,.98,-H/2+.6).box(.12,.16,.12,"#26365e",be,.84,-H/2+.6),q.box(.7,.42,.03,"#0d1730",be,1.03,-H/2+.65);for(let S=0;S<4;S++)q.box(.46-S%3*.12,.035,.02,["#7dffc4","#ffcb55","#9fd0ff","#7dffc4"][S],be-.08-S%3*.05,1.12+S*.075,-H/2+.67)}if(Z>1){j.box(2.1,1.15,.08,"#26365e",U/2-3.1,1.2,-H/2+.1),q.box(1.95,1,.03,"#0d1730",U/2-3.1,1.28,-H/2+.16);for(let be=0;be<7;be++)q.sph(.06,be%3?"#7dffc4":"#ffcb55",U/2-3.9+be*.27,1.55+Math.sin(be*1.7)*.26+.2,-H/2+.2)}for(let[be,S]of[[-U/2+1.5,0],[U/2-1.4,0]])j.box(1.5,.4,.6,"#b0413a",be,.12,H/2-.45).box(1.5,.75,.16,"#c9564c",be,.4,H/2-.18).box(1.56,.1,.2,"#e7b85a",be,1.12,H/2-.18);_.add(j.mesh(),q.mesh(r,0));let Se=t("#ff6a2b","#ffcb55");Se.position.set(.1,0,-H/2+1.65),Se.rotation.y=Qe,_.add(Se);let ce={malo:["#ff6a2b",-2.4,.9],ines:["#2a62c4",2.2,.8],sacha:["#15936d",1.1,1.35]},Ie=(C.team||[]).map(be=>{let S=t(ce[be][0],be==="ines"?"#fff":"#ffcb55");return S.position.set(ce[be][1],0,ce[be][2]),_.add(S),S});return{s:k,g:_,W:U,D:H,air:1.5,lvl:Z,o:{},gens:[Se,...Ie],fx:[],night:R,team:(C.team||[]).join(),anim:be=>{for(let S of te){let M=(be*.22+S.b)%1;S.position.x=S.a0+.5-M*1,S.visible=M>.02&&M<.98}_.position.y=Math.abs(Math.sin(be*3.4))*.012}}}let se=(C,Z="#26365e")=>C.box(.62,.56,.62,"#f4f7fb").box(.7,.07,.7,Z,0,.56),ue=C=>(Z,U)=>[-Z/2+.55+C*.86,U/2-1.45],Ae=(C,Z)=>(U,H)=>[C*U/2,-H/2+.12],we={t1:{p:(C,Z)=>[-C/2+.5,-Z/2+.5],f:(C,Z)=>{C.cyl(.05,.07,1.5,"#26365e").box(.3,.08,.3,"#26365e",0,1.5).box(.34,.08,.34,"#26365e",0,1.98),Z.box(.24,.4,.24,"#ffe6ae",0,1.58)}},t2:{p:Ae(-.36),f:(C,Z)=>{C.box(.5,.62,.05,"#e7b85a",0,1.95,0).box(.4,.5,.03,"#e9dcc0",0,2.01,.03).sph(.1,"#e9b48c",0,2.3,.05,1,1,.4).box(.24,.14,.03,"#26365e",0,2.06,.05).box(.24,.06,.04,"#26365e",0,2.38,.06)}},t3:{p:Ae(.02),f:(C,Z)=>{C.box(.5,.5,.2,"#8a5a3c",0,2.02,.08).roof(.75,.34,.3,"#5d3826",0,2.52,.08).box(.04,.5,.04,"#5d3826",-.1,1.5,.1).box(.04,.4,.04,"#5d3826",.1,1.6,.1).sph(.06,"#c9974a",-.1,1.5,.1).sph(.07,"#ffcb55",0,2.5,.22),Z.add(new It(.16,.16,.03,16),"#fff3cf",0,2.22,.2,Qe/2)}},t4:{p:(C,Z)=>[-C/2+.08,-.2],r:Qe/2,f:(C,Z)=>{C.box(1.5,.95,.05,"#e7b85a",0,.98).box(1.4,.85,.03,"#a8cfa0",0,1.03,.03);let U=[[-.5,.1],[-.3,-.1],[-.1,-.22],[.15,-.1],[.2,.12],[.1,.28],[.45,.3]];U.forEach(([H,k],_)=>{if(C.sph(.045,"#d6383f",H,1.45+k,.07),_){let[R,w]=U[_-1],N=Math.hypot(H-R,k-w);C.add(new zt(N,.025,.02),"#26365e",(H+R)/2,1.45+(k+w)/2,.06,0,0,Math.atan2(k-w,H-R))}})}},t5:{p:ue(0),f:(C,Z)=>{se(C,"#2f8f6a");for(let U=0;U<4;U++){let H=U*Qe/2+Qe/4;C.cyl(.22,.17,.3,"#d99b4e",Math.cos(H)*.12,.63,Math.sin(H)*.12,10).sph(.2,"#b06a2c",Math.cos(H)*.12,.96,Math.sin(H)*.12,1,.5,1)}}},t6:{p:ue(1),f:(C,Z)=>{C.cyl(.04,.05,1.8,"#5d6a88"),[["#2f8f6a",.2,1.5],["#d6383f",-.2,1.2],["#2a62c4",.16,.9]].forEach(([U,H,k])=>C.box(.72,.2,.06,U,H,k,.05).box(.4,.05,.07,"#fff",H,k+.08,.06))}},t7:{p:ue(2),f:(C,Z)=>{se(C,"#7a4fb0"),C.sph(.17,"#a5532a",0,.82,0,1,1,.4).sph(.13,"#a5532a",0,1.04,0,1,1,.4).box(.05,.42,.05,"#26365e",0,1.1,.02).box(.02,.85,.02,"#f7efe0",.2,.66,.06,0,0,.16)}},t8:{p:ue(3),f:(C,Z)=>{C.cyl(.05,.05,1.75,"#8a5a3c").cyl(.26,.3,.06,"#8a5a3c").cyl(.1,.34,.95,"#b0413a",.12,.7,.1,12).sph(.14,"#b0413a",.12,1.66,.1).box(.5,.05,.05,"#8a5a3c",0,1.62)}},z3:{p:ue(4),f:(C,Z)=>{se(C,"#4b2a86"),C.cyl(.26,.28,.16,"#26365e",0,.66,0,18).cyl(.32,.3,.08,"#26365e",0,.82,0,18).box(.4,.03,.22,"#14182c",0,.68,.28).box(.12,.1,.03,"#e7b85a",0,.74,.28)}},t9:{p:ue(5),f:(C,Z)=>{C.box(.42,.2,.42,"#a98c63").cyl(.06,.1,1.1,"#2f3b52",0,.2,0,8).box(.32,.06,.32,"#2f3b52",0,1.3).add(new gt(.26,.24,4),"#2f3b52",0,1.82,0,0,Qe/4),Z.box(.24,.34,.24,"#ffcf5a",0,1.36)}},t10:{p:ue(6),f:(C,Z)=>{C.box(.6,.14,.4,"#5d6a88").cyl(.04,.05,1.2,"#9fb0cc",.1,.12,0,8,0,-.3).sph(.1,"#d6383f",.46,1.26,0).box(.3,.3,.06,"#ffcb55",-.16,.14,.18)}},t11:{p:ue(7),f:(C,Z)=>{se(C,"#3f86c9");for(let U=0;U<4;U++){let H=U*Qe/2;C.box(.14,.2,.12,["#d6383f","#ffcb55","#2f8f6a","#2a62c4"][U],Math.cos(H)*.18,.63,Math.sin(H)*.18,H),Z.box(.06,.05,.13,"#fff",Math.cos(H)*.18,.74,Math.sin(H)*.18,H)}C.add(new Ot(.18,.015,5,20),"#26365e",0,.9,0,Qe/2)}},t12:{p:ue(8),f:(C,Z)=>{C.box(.95,.16,.6,"#5c9a6c").add(new rn(.42,14,8,0,Qe*2,0,Qe/2).scale(1.05,1.15,.68),"#8d8f96",0,.15,0).add(new It(.17,.17,.64,14),"#14182c",0,.3,0,Qe/2),Z.box(.1,.08,.04,"#ffcb55",0,.28,.33)}},t13:{p:(C,Z)=>[C/2-.55,-.1],f:(C,Z)=>{c(C,.34,.11,"#d6383f",0,.75,0,0);for(let U=0;U<4;U++)C.add(new zt(.16,.24,.24),"#fff",Math.cos(U*Qe/2+Qe/4)*.34,.75,Math.sin(U*Qe/2+Qe/4)*0,0,0,U*Qe/2+Qe/4);C.box(.5,.3,.4,"#8a5a3c")}},t14:{p:Ae(.42),f:(C,Z)=>{C.box(.95,.75,.06,"#26365e",0,1.25,0).box(1.02,.08,.1,"#e7b85a",0,2,0);for(let U=0;U<6;U++){let H=-.36+U*.145;Z.add(new Ot(.05,.018,6,12),"#ffcb55",H,1.86,.06).box(.03,.28,.03,"#ffcb55",H,1.52,.06).box(.07,.03,.03,"#ffcb55",H+.03,1.54,.06)}}}};return{ville:re,K:h,pieces:ee,appareils:T,salle:X,objets:we}}window.makeG3=function(i){let e=g=>new ut(g),t=(g,b,P)=>new $(g,b,P),n=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,s=!1,r=!1,a=()=>{if(s)return!0;let g=document.documentElement.dataset.theme;return g?g==="dark":matchMedia("(prefers-color-scheme:dark)").matches},o=new Bs({antialias:!0,powerPreference:"high-performance"}),c=g=>{try{return localStorage.getItem(g)}catch{return null}},l=(g,b)=>{try{localStorage.setItem(g,b)}catch{}},h=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4,u=Math.min(devicePixelRatio||1,h?1.35:1.6),d=c("topolab-leger")==="1",m=+c("topolab-qualite")||1;m>.4&&m<=1||(m=1);let x=()=>o.setPixelRatio(d?Math.min(1,devicePixelRatio||1):Math.max(1,u*m));x(),o.shadowMap.enabled=!0,o.shadowMap.type=oo,o.shadowMap.autoUpdate=!1;let v=o.domElement;v.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",v.setAttribute("aria-hidden","true");let p=document.createElement("div");p.className="labs";let f=new sn(30,1,.5,120),E=new gs({vertexColors:!0}),y=new ot({vertexColors:!0});class A{constructor(b=0){this.p=[],this.n=[],this.c=[],this.m=b}add(b,P,B=0,z=0,ye=0,K=0,ie=0,Y=0){b=b.index?b.toNonIndexed():b,b.applyMatrix4(new Et().compose(t(B,z,ye),new Un().setFromEuler(new ds(K,ie,Y)),t(1,1,1))),b.computeVertexNormals();let Pe=b.attributes,Oe=e(P);this.m&&Oe.lerp(e("#8ea3c4"),this.m);for(let ht=0;ht<Pe.position.array.length;ht++)this.p.push(Pe.position.array[ht]),this.n.push(Pe.normal.array[ht]);for(let ht=0;ht<Pe.position.count;ht++)this.c.push(Oe.r,Oe.g,Oe.b);return b.dispose(),this}box(b,P,B,z,ye=0,K=0,ie=0,Y=0,Pe=0,Oe=0){return this.add(new zt(b,P,B),z,ye,K+P/2,ie,Pe,Y,Oe)}cyl(b,P,B,z,ye=0,K=0,ie=0,Y=14,Pe=0,Oe=0){return this.add(new It(b,P,B,Y),z,ye,K+B/2,ie,Pe,Y===4?Math.PI/4:0,Oe)}sph(b,P,B=0,z=0,ye=0,K=1,ie=1,Y=1){return this.add(new eo(b,b<.4?1:2).scale(K,ie,Y),P,B,z,ye)}roof(b,P,B,z,ye,K,ie,Y=0){let Pe=new pi;return Pe.moveTo(-b/2,0),Pe.lineTo(b/2,0),Pe.lineTo(0,P),this.add(new Qr(Pe,{depth:B,bevelEnabled:!1}).translate(0,0,-B/2),z,ye,K,ie,0,Y)}mesh(b=E,P=1){let B=new At;for(let[ye,K]of[["position",this.p],["normal",this.n],["color",this.c]])B.setAttribute(ye,new rt(K,3));let z=new lt(B,b);return P&&(z.castShadow=z.receiveShadow=!0),z}}let W=g=>{g.traverse(b=>{b.geometry&&b.geometry.dispose(),b.userData.own&&(b.material.map&&b.material.map.dispose(),b.material.dispose()),b.isInstancedMesh&&b.dispose()}),g.parent&&g.parent.remove(g)},V=[],O=0,re=g=>1+2.7*Math.pow(g-1,3)+1.7*Math.pow(g-1,2),T=g=>1-Math.pow(1-g,3),I=g=>g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2,ee=(g,b,P={})=>new Promise(B=>{if(n())return b(1),me(),B();V.push({s:performance.now()+(P.wait||0),d:g,f:b,e:P.e||T,r:B,sh:P.sh}),P.wait&&b(0)}),me=()=>{o.shadowMap.needsUpdate=!0};function Re(g,b,P){let B=new io(P?"#8fa6e8":"#ffffff",P?"#2a2f55":"#d9c3a4",P?1.3:2),z=new so(P?"#b9c8ff":"#fff1d6",P?1.1:2.5);return z.castShadow=!0,z.shadow.mapSize.set(1024,1024),z.shadow.bias=-6e-4,z.shadow.normalBias=.03,Object.assign(z.shadow.camera,b),g.add(B,z,z.target),g.userData.sun=z,z}let X=g=>{W(g.g);let b=g.s.userData.sun;b&&b.dispose();let P=g.s.background;P&&P.dispose&&P.dispose(),g.s.clear()};function se(g,b,P="#e9b48c"){let B=new xt,z=new A;z.cyl(.1,.11,.3,"#26365e",-.1).cyl(.1,.11,.3,"#26365e",.1).cyl(.17,.25,.48,g,0,.28).sph(.21,P,0,.95).sph(.07,P,-.27,.5).sph(.07,P,.27,.5),b?z.add(new rn(.23,12,6,0,6.3,0,1.5),b,0,.98).cyl(.15,.15,.03,b,0,.98,.17):z.add(new rn(.23,12,6,0,6.3,0,1.4),"#5a2b23",0,.97,-.03);let ye=z.mesh(E,0),K=new lt(new Ci(.3,16),ue);return K.rotation.x=-Math.PI/2,K.position.y=.015,B.add(ye,K),B.body=ye,B}let ue=new ot({color:"#14264a",transparent:!0,opacity:.22,depthWrite:!1}),Ae=[0,6.6,12.6,18.8,26],we=[3,5.2,5.1,6.6,7.6],C=null,Z=0,U=0,H=1,k=0,_="",R=1,w=1,N=[],G=()=>w===3?Mt:w===2?je:null,j=g=>(C&&C.W||Ae)[g],q=g=>(G()?G().K:we)[g],Ce=g=>w+"|"+g+"|"+a()+"|"+r+"|"+(w===3?N.join():"");function D(g,b,P,B,z,ye,K,ie,Y,Pe,Oe,ht="#fff",Ft=0){for(let Ct=0;Ct<ye;Ct++)for(let Qt=0;Qt<K;Qt++){let Rt=P+(Ct-(ye-1)/2)*ie,Zt=B+Qt*Y;Ft?(g.box(.06,Oe+.14,Pe+.14,ht,z,Zt-.07,Rt),b.box(.1,Oe,Pe,"#fff",z,Zt,Rt)):(g.box(Pe+.14,Oe+.14,.06,ht,Rt,Zt-.07,z),b.box(Pe,Oe,.1,"#fff",Rt,Zt,z),g.box(.04,Oe,.13,ht,Rt,Zt,z),g.box(Pe,.04,.13,ht,Rt,Zt+Oe*.55,z))}}let xe=(g,b,P,B=1)=>g.cyl(.09*B,.13*B,.9*B,"#6b3a2c",b,0,P,7).sph(.75*B,"#2f9a62",b,1.5*B,P).sph(.5*B,"#48b577",b+.3*B,1.95*B,P+.2*B),te=[(g,b)=>{g.box(3.4,1.9,2.8,"#f7e6c6",0,.1),g.roof(4,1.3,3.2,"#c2403f",0,2,0),g.box(2,1.4,.1,"#2b3f6b",-.35,.1,1.4);for(let P=0;P<4;P++)g.box(2,.05,.14,"#5a74ad",-.35,.35+P*.3,1.42);b.box(.4,.4,.1,"#fff",1.15,1,1.4),g.box(1.5,.12,.5,"#8a5a3c",2.3,.5,1.2).box(.5,.4,.4,"#ff6a2b",2.1,.62,1.2)},(g,b)=>{g.box(3.6,2.9,2.8,"#37a0ab",0,.1),g.cyl(1.9,2.75,.9,"#b23c3f",0,3,0,4),D(g,b,0,1.95,1.41,3,1,1.05,0,.6,.7),g.box(3.8,.12,.9,"#ff6a2b",0,1.6,1.75,0,.25),b.box(1.8,1,.1,"#fff",-.6,.35,1.4),g.box(.7,1.4,.1,"#14264a",1.1,.1,1.42)},(g,b)=>{g.box(3.4,4.6,2.8,"#eef2fa",0,.1),g.box(3.6,.2,3,"#2a62c4",0,4.7),D(g,b,0,1.8,1.41,3,3,1,.95,.64,.66,"#2a62c4"),D(g,b,0,1.8,1.71,2,3,1,.95,.64,.66,"#2a62c4",1),b.box(1.7,.95,.1,"#fff",-.6,.3,1.4),g.box(.7,1.2,.1,"#2a62c4",1,.1,1.42).box(.9,.5,.7,"#9fb0cc",.7,4.9,-.4)},(g,b)=>{g.box(3.2,6.9,2.8,"#2a62c4",0,.1),g.cyl(.1,2.4,.9,"#ff6a2b",0,7,0,4),D(g,b,0,1.8,1.41,4,6,.74,.86,.5,.58,"#4d83df"),D(g,b,0,1.8,1.61,3,6,.8,.86,.5,.58,"#4d83df",1),b.box(2.6,1,.1,"#fff",0,.3,1.4),g.box(.08,1,.16,"#14264a",0,.3,1.4)}],Se=[(g,b)=>{g.box(3.6,3.3,3,"#ffcb55",0,.1),g.roof(4.4,2.3,3.5,"#c2403f",0,3.4,0);let P="#6b3228";for(let B of[-1.75,-.6,.6,1.75])g.box(.14,1.7,.1,P,B,1.7,1.52);for(let B of[1.7,2.5,3.28])g.box(3.6,.14,.1,P,0,B,1.52);g.box(.12,1,.09,P,-1.2,1.65,1.52,0,0,.9).box(.12,1,.09,P,1.2,1.65,1.52,0,0,-.9),g.roof(3.5,1.8,.06,"#ffcb55",0,3.42,1.75),g.box(.12,1.7,.1,P,0,3.4,1.78),D(g,b,0,2.55,1.53,3,1,1.15,0,.5,.6,P),b.box(.3,.4,.1,"#fff",-.35,3.85,1.78).box(.3,.4,.1,"#fff",.35,3.85,1.78);for(let B=0;B<8;B++)g.box(.48,.09,.95,B%2?"#fff":"#d6383f",-1.68+B*.48,1.5,1.95,0,.35);b.box(2,1,.1,"#fff",-.55,.35,1.5),g.box(.75,1.35,.1,P,1.2,.1,1.52);for(let B of[-1.4,.2])g.cyl(.4,.4,.05,"#fff",B,.6,2.8).cyl(.04,.04,1.6,"#5a6a8a",B,0,2.8,6).cyl(.02,.75,.35,"#d6383f",B,1.45,2.8,8),g.box(.3,.35,.3,P,B-.6,0,2.8).box(.3,.35,.3,P,B+.6,0,2.8);g.box(.4,.9,.4,"#a3443f",1.1,4.2,-.6)},(g,b)=>{g.box(3.8,3.5,3,"#4a97dd",0,.1),g.cyl(2,2.9,1.2,"#44568a",0,3.6,0,4),g.box(4,.16,3.2,"#fff",0,3.55),D(g,b,0,2.25,1.51,3,1,1.1,0,.6,.9),g.box(3.6,1.75,.1,"#14264a",0,.1,1.5).box(2.6,.42,.16,"#d6383f",0,1.75,1.56),b.box(1.9,1.2,.1,"#fff",-.6,.35,1.53).box(.75,1.4,.1,"#fff",1.15,.2,1.53);for(let[P,B]of[[-1.1,"#d6383f"],[-.5,"#ffcb55"],[0,"#2f9a62"]])g.cyl(.1,.22,.55,B,P,.5,1.68,8).sph(.1,"#e9b48c",P,1.17,1.68);for(let P=0;P<8;P++)g.box(.45,.08,.7,P%2?"#fff":"#4a97dd",-1.58+P*.45,1.62,1.9,0,.35);g.box(.7,.35,.35,"#8a5a3c",1.9,0,2.2).sph(.28,"#48b577",1.75,.5,2.2).sph(.25,"#d6383f",2.05,.48,2.2)},(g,b)=>{g.box(4,5.3,3,"#f1f6f1",0,.1);for(let P=0;P<5;P++)g.box(4.2,.12,3.2,"#15936d",0,1.4+P*.99);D(g,b,0,1.62,1.51,4,4,.94,.99,.7,.64,"#15936d"),D(g,b,0,1.62,2.01,3,4,.94,.99,.7,.64,"#15936d",1),b.box(2.2,1,.1,"#fff",-.5,.25,1.5),g.box(.1,1,.15,"#15936d",-.5,.25,1.5).box(.8,1.2,.1,"#15936d",1.3,.1,1.52).box(1,.5,.8,"#9fb0cc",-1,5.5,-.5).sph(.4,"#48b577",1,5.75,.6).sph(.3,"#2f9a62",1.5,5.65,.8)},(g,b)=>{g.box(5,.2,3.8,"#f4c9cd",0,0,.2).box(4.7,.2,3.5,"#e9b3b9",0,.2,.15),g.box(4.4,5.4,2.8,"#e9a7b0",0,.3),g.box(4.8,.25,3.2,"#f9dde0",0,5.6).roof(4.9,1.4,3.2,"#d58f9a",0,5.85,0),g.roof(3.9,1.05,.1,"#f4c9cd",0,5.95,1.62),g.add(new It(.3,.3,.12,20),"#ffcb55",0,6.3,1.7,Math.PI/2),D(g,b,0,2.75,1.41,5,3,.84,.95,.42,.62,"#f9dde0"),D(g,b,0,2.75,2.21,3,3,.84,.95,.42,.62,"#f9dde0",1),g.box(4.8,.2,.9,"#f9dde0",0,2.2,1.75);for(let P of[-2.1,-1.25,1.25,2.1])g.cyl(.17,.2,1.8,"#fdf0f1",P,.4,1.95,12).box(.5,.12,.5,"#fdf0f1",P,.4,1.95).box(.5,.12,.5,"#fdf0f1",P,2.1,1.95);g.box(1.2,1.5,.12,"#5b2336",0,.4,1.42).box(.05,1.5,.16,"#ffcb55",0,.4,1.42)}],ce=document.createElement("canvas");ce.width=2,ce.height=128;function Ie(g){let b=a();if(C&&X(C),G())return C=G().ville(g,{wag:N}),me();let P=new dn,B=new xt;P.add(B);let z=ce.getContext("2d"),ye=z.createLinearGradient(0,0,0,128);(b?["#14264a","#3c4f8f"]:["#7fd0da","#dff5ea"]).forEach((dt,Vt)=>ye.addColorStop(Vt,dt)),z.fillStyle=ye,z.fillRect(0,0,2,128);let K=new Cn(ce);K.colorSpace=wt,P.background=K,P.fog=new di(b?"#34467f":"#c9ecea",26,62);let ie=Re(P,{left:-24,right:24,top:16,bottom:-12,near:1,far:60},b);ie.position.set(4,17,15),ie.target.position.set(13,0,0),ie.target.updateMatrixWorld();let Y=new A;Y.box(90,.4,14,b?"#4d7a68":"#93d19c",13,-.42,-7),Y.box(90,.4,3.8,"#dbe1ec",13,-.36,1.7),Y.box(90,.3,4.6,"#5d6a88",13,-.36,5.9),Y.box(90,.4,9,"#dbe1ec",13,-.36,12.7);for(let dt=-16;dt<32;dt++)Y.box(.8,.02,.1,"#fff",dt*1.8,-.05,5.9);for(let dt of[4.4,5.1])Y.box(90,.03,.06,"#2d3858",13,-.06,dt);for(let[dt,Vt,en]of[[-3.6,0,1],[3.2,-1.2,1.1],[9.7,-1,.9],[15.6,-1.2,1.2],[22.4,-.8,1.1],[29.8,.4,1.2],[32,-1,1],[-6,-1,1.2]])xe(Y,dt,Vt,en);let Pe=b?"#2b3d72":"#9fd9c9",Oe=b?"#344a86":"#b6e0dc";for(let[dt,Vt]of[[-12,9],[2,7],[14,10],[29,8],[41,10]])Y.sph(Vt,Pe,dt,-3.4,-22,1.4,.75,.5);for(let dt=0;dt<15;dt++){let Vt=2.6+dt*37%5*.45,en=-13+dt*3.6;Y.box(2.7,Vt,2,Oe,en,0,-11).roof(3,1.5,2.2,b?"#42579a":"#8fc7c9",en,Vt,-11)}Y.box(3,6,3,Oe,10,0,-14).box(1.4,3.5,1.4,Oe,9.3,6,-13.6).cyl(.02,.85,4.4,b?"#42579a":"#8fc7c9",9.3,9.5,-13.6,8);let ht=new A;for(let dt of[3.5,9.6,15.8,22.3])Y.cyl(.05,.07,2.1,"#26365e",dt,0,3.1,7),ht.sph(.17,"#fff",dt,2.2,3.1);B.add(Y.mesh());let Ft=[];[te[g],...Se].forEach((dt,Vt)=>{let en=Vt&&g<Vt-1,an=new xt,Kn=new A(en?.62:0),ja=new A(en?.5:0);dt(Kn,ja);let lh=new ot({vertexColors:!0,color:b?en?"#4a5f96":"#ffd873":en?"#b3c4dc":"#c9effa"}),Qa=ja.mesh(lh,0);Qa.userData.own=1,an.add(Kn.mesh(),Qa);let Ks=new lt(new zt(4.6,we[Vt]+1,5),new ot({visible:!1}));Ks.position.set(0,we[Vt]/2,.5),Ks.userData.i=Vt,an.add(Ks),an.position.x=Ae[Vt],an.hit=Ks,B.add(an),Ft.push(an)});let Ct=new ot({vertexColors:!0,color:b?"#ffd873":"#fff4cf"}),Qt=ht.mesh(Ct,0);Qt.userData.own=1,B.add(Qt);let Rt=new A,Zt=new A;for(let dt=0;dt<3;dt++)Rt.box(2.5,1.25,1.1,"#f4f7fb",dt*2.65,.25).box(2.52,.35,1.14,"#15936d",dt*2.65,.25).box(2.3,.1,.9,"#9fb0cc",dt*2.65,1.5),Zt.box(2.1,.5,1.16,"#fff",dt*2.65,.8),dt&&Rt.box(.2,1.1,.9,"#26365e",dt*2.65-1.32,.3);Rt.box(.12,.9,.95,"#26365e",6.6,.55);let $n=new xt;$n.add(Rt.mesh(E,0),Zt.mesh(be(b),0)),$n.position.set(-30,0,4.75);let uo=new A;uo.box(1.6,.4,.8,"#ff6a2b",0,.18).box(.9,.38,.72,"#ffd9c7",-.05,.56);for(let dt of[-.5,.5])uo.cyl(.17,.17,.86,"#14264a",dt,-.26,0,10,Math.PI/2);let $s=new xt;$s.add(uo.mesh(E,0)),$s.position.set(20,.02,7.1);let ah=[["#d6383f",-3,.5],["#2a62c4",9,-.4],["#ffcb55",17,.35],["#15936d",27,-.5]].map(([dt,Vt,en],an)=>{let Kn=se(dt,0,["#e9b48c","#8a5a3c","#f3cba5","#b87c55"][an]);return Kn.position.set(Vt,0,3.3-an%2*.3),Kn.v=en,Kn.rotation.y=en>0?1.5:-1.5,B.add(Kn),Kn}),ch=[-8,3,13,22,33].map((dt,Vt)=>{let en=new A;en.sph(1,"#fff",0,0,0,1.3,.7,.8).sph(.8,"#fff",1.2,-.1,0,1.2,.7,.8).sph(.7,"#fff",-1.2,-.15,0,1.2,.6,.8);let an=en.mesh(new ot({color:b?"#5a70b5":"#fff",fog:!1}),0);return an.userData.own=1,an.position.set(dt,9.2+Vt%3*.9,-9),B.add(an),an}),po=new A;po.cyl(.16,.11,.5,"#fff",0,.2,.3,10).sph(.12,"#fff",0,.05,.32),po.sph(.55,"#ff6a2b",0,.28,0,1,1,.6).add(new gt(.3,.5,14),"#ff6a2b",0,-.36,0,Math.PI);let Ka=po.mesh(y,0);B.add($n,$s,Ka),C={s:P,g:B,G:Ft,tram:$n,car:$s,ppl:ah,cl:ch,mark:Ka},me()}let be=g=>new ot({color:g?"#ffd873":"#bfe9f5"}),S=g=>({x:(g.x-180)/40,z:(g.y-250)/40}),M=(g,b="#fff",P="#8a5a3c")=>{g.box(1.5,.09,.85,b,0,.55);for(let B of[-.65,.65])for(let z of[-.32,.32])g.box(.08,.55,.08,P,B,0,z)},Q="#ff6a2b",oe={pir:(g,b)=>{g.box(1,.42,.7,"#1a1140",0,.02).box(1.04,.06,.74,"#4b2a86",0,.2);for(let P of[-.35,0,.35])g.cyl(.03,.04,.6,"#1a1140",P,.42,-.2,6);b.box(.16,.16,.04,"#ff4d5a",-.2,.2,.36).box(.16,.16,.04,"#ff4d5a",.2,.2,.36).box(.5,.05,.04,"#ff4d5a",0,.08,.36)},net:g=>{g.sph(.75,"#fff",0,1.7).sph(.52,"#eaf6ff",.8,1.55).sph(.48,"#eaf6ff",-.8,1.52).sph(.42,"#fff",.35,2.05)},box:(g,b)=>{g.box(1.3,.5,.8,"#c78a5a",0).box(1.36,.07,.86,"#a56c42",0,.5).box(1.05,.2,.62,"#2a62c4",0,.6);for(let P of[-.4,.4])g.cyl(.03,.04,.6,"#14264a",P,.75,-.22,7);for(let P of[-.3,-.1,.1])b.box(.09,.06,.04,P>0?"#ffcb55":"#7dffc4",P,.68,.31)},fw:(g,b)=>{g.box(1.4,.35,.8,"#5d6a88",0);for(let P=0;P<4;P++)for(let B=0;B<3;B++)g.box(.4,.17,.5,(P+B)%2?"#d6383f":"#b92c35",-.43+B*.43+(P%2?.08:-.05),.37+P*.19);b.box(.24,.2,.04,"#ffcb55",0,.6,.28)},sw:(g,b,P)=>{g.box(1.75,.3,.75,"#5d6a88",0).box(1.8,.3,.7,P.q>2?"#26365e":P.q>1?"#2a62c4":"#15936d",0,.32).box(1.8,.06,.72,P.q>2?Q:P.q>1?"#1d4790":"#0f7556",0,.32);for(let B=0;B<P.max;B++){let z=1.6/P.max;g.box(z*.72,.11,.04,"#14264a",-.8+z*(B+.5),.39,.35)}},ap:(g,b,P)=>{if(P.rep){g.box(.6,.75,.4,"#fff",0,.5).box(.5,.5,.5,"#c78a5a",0);for(let B of[-.2,.2])g.cyl(.03,.03,.4,"#14264a",B,1.2,0,6);b.box(.1,.1,.04,"#ffcb55",0,.8,.2);return}P.q>1&&g.add(new Ot(.4,.05,6,24),P.q>2?Q:"#2a62c4",0,1.36,0,Math.PI/2),g.cyl(.3,.36,.08,"#5d6a88",0).cyl(.045,.045,1.25,"#9fb0cc",0,.05,0,8).cyl(.42,.34,.16,"#fff",0,1.3,0,20),b.sph(.07,"#37a0ff",0,1.49)},pc:(g,b)=>{M(g,"#f4e0c2"),g.box(.95,.6,.07,"#14264a",0,.78,-.12).box(.12,.2,.08,"#5d6a88",0,.62,-.16).box(.42,.03,.26,"#5d6a88",0,.64,-.14).box(.6,.04,.2,"#e8edf6",-.04,.64,.22).box(.11,.04,.16,"#e8edf6",.42,.64,.22),b.box(.85,.5,.02,"#8fe3ea",0,.83,-.075).box(.4,.05,.025,"#fff",-.16,1.17,-.07).box(.6,.05,.025,"#d3f7fa",-.06,1.05,-.07).box(.3,.05,.025,"#ffcb55",-.2,.93,-.07)},caisse:(g,b)=>{g.box(1.5,.6,.8,"#d6383f",0).box(1.6,.08,.9,"#fff",0,.6).box(.75,.18,.5,"#5d6a88",-.1,.68).box(.62,.48,.07,"#14264a",-.1,.86,-.05,0,-.3).box(.22,.1,.3,"#14264a",.52,.68,.1),b.box(.52,.36,.02,"#8fe3ea",-.1,.92,0,0,-.3)},print:(g,b)=>{g.box(1.1,.5,.75,"#c78a5a",0).box(.95,.4,.66,"#eef2fa",0,.5).box(.97,.1,.68,"#5d6a88",0,.72).box(.55,.4,.04,"#fff",0,.85,-.2,0,-.25).box(.55,.02,.4,"#fff",0,.62,.42),b.box(.08,.05,.03,"#7dffc4",.34,.8,.34)},srv:(g,b)=>{g.box(.95,1.7,.8,"#26365e",0);for(let P=0;P<5;P++){g.box(.8,.22,.04,"#4d649a",0,.18+P*.29,.4);for(let B=0;B<3;B++)b.box(.06,.06,.03,B?"#7dffc4":"#37a0ff",.12+B*.1,.26+P*.29,.425)}},tel:(g,b)=>{g.cyl(.48,.48,.07,"#fff",0,.6,0,20).cyl(.06,.06,.6,"#5d6a88",0,0,0,8).cyl(.3,.34,.05,"#5d6a88",0).box(.34,.6,.06,"#14264a",0,.68,0,0,-.35),b.box(.28,.48,.02,"#ffcb55",0,.74,.035,0,-.35)},tab:(g,b)=>{g.cyl(.55,.55,.07,"#fff",0,.6,0,20).cyl(.06,.06,.6,"#5d6a88",0).cyl(.32,.36,.05,"#5d6a88",0).box(.78,.56,.06,"#14264a",0,.68,0,0,-.4),b.box(.68,.46,.02,"#ffcb55",0,.73,.035,0,-.4)}},de=(g,b,P,B=1)=>g.cyl(.24*B,.18*B,.35*B,"#e0744c",b,0,P,12).sph(.34*B,"#2f9a62",b,.65*B,P).sph(.24*B,"#48b577",b+.16*B,.92*B,P),Ee={resto:{f:["#e8b878","#dca565"],w:"#fff3da",t:"#d6383f",bg:["#fbdca6","#2a2540"],d:g=>{g.box(1.9,.9,.8,"#dbe1ec",-3.4,0,-3.75).box(1.9,.08,.86,"#26365e",-3.4,.9,-3.75).cyl(.28,.24,.3,"#d6383f",-3.8,.98,-3.75).cyl(.24,.2,.25,"#5d6a88",-3,.98,-3.75).box(1.5,.5,.5,"#9fb0cc",-3.4,1.75,-3.95),g.box(1.7,1.6,.4,"#8a5a3c",3.2,0,-4);for(let b=0;b<3;b++)for(let P=0;P<6;P++)g.cyl(.06,.08,.32,["#2f7a52","#8c2a40","#d9a13b"][(b+P)%3],2.55+P*.26,.12+b*.5,-3.78,8);de(g,-4.1,-.2),de(g,4.2,-2.6,.8)}},shop:{f:["#cfe3ee","#bcd6e6"],w:"#f2f8ff",t:"#4a97dd",bg:["#bfe4f2","#1b2a50"],d:g=>{for(let b of[-3.3,3.1]){g.box(1.9,.05,.05,"#5d6a88",b,1.35,-3.6).box(.05,1.35,.05,"#5d6a88",b-.9,0,-3.6).box(.05,1.35,.05,"#5d6a88",b+.9,0,-3.6);for(let P=0;P<7;P++)g.box(.07,.7,.45,["#d6383f","#ffcb55","#15936d","#4a97dd","#ff6a2b","#7a3fa0","#fff"][P],b-.72+P*.24,.62,-3.6)}de(g,4.2,-1.4)}},bur:{f:["#d9c7a8","#cdb893"],w:"#f3f7ee",t:"#15936d",bg:["#cfe8c8","#1c3038"],d:g=>{g.box(2,1.7,.4,"#f4e0c2",-3.2,0,-4);for(let b=0;b<3;b++){g.box(1.9,.05,.42,"#a56c42",-3.2,.5*b+.06,-3.98);for(let P=0;P<8;P++)g.box(.14,.34,.3,["#d6383f","#2a62c4","#ffcb55","#15936d"][(P*3+b)%4],-4+P*.2,.12+b*.5,-3.86)}g.box(1.7,1,.06,"#fff",3.1,.75,-4.15).box(1.1,.05,.07,"#2a62c4",2.95,1.4,-4.13).box(.7,.05,.07,"#d6383f",2.8,1.2,-4.13),de(g,1.7,-3.8),de(g,4.2,-2.4)}},bank:{f:["#ecdfe6","#dccbd6"],w:"#fbeff2",t:"#b5566a",bg:["#f1cdd6","#2c2040"],d:g=>{g.box(2.2,2,.3,"#9fb0cc",-3.1,0,-4.05),g.add(new It(.8,.8,.25,24),"#c9d3e4",-3.1,1.02,-3.8,Math.PI/2).add(new Ot(.35,.05,8,20),"#ffcb55",-3.1,1.02,-3.6);for(let b=0;b<3;b++)g.box(.95,.06,.06,"#ffcb55",-3.1,.99,-3.6,0,0,b*1.047);for(let b of[2.1,4])g.cyl(.2,.24,1.9,"#fdf0f1",b,0,-3.8,14).box(.6,.15,.6,"#fdf0f1",b,0,-3.8);for(let b=0;b<3;b++)g.box(.4-.06*b,.12,.26,"#ffcb55",3.05,.12*b,-3.8);de(g,-4.2,-1.6)}}},Ne=["#ff6a2b","#2a62c4","#d6383f","#8a48b8","#f0a92b","#14264a"],J=null,Be=0,Me={x:0,z:0,d:1,tx:0,tz:0,td:1,fit:20};function Je(g,b){J&&X(J);let P=Ee[g],B=a(),z=new dn,ye=new xt;z.add(ye),z.background=e(P.bg[B?1:0]),Re(z,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-6,13,8);let K=new A;K.box(10,.35,9.7,P.w,0,-.42,.07);for(let Ct=0;Ct<14;Ct++)K.box(9.4,.07,.65,P.f[Ct%2],0,-.07,-4.02+Ct*.645);for(let[Ct,Qt]of[[-2.85,4],[2.85,4]])K.box(Qt,1.7,.2,P.w,Ct,0,-4.45).box(Qt,.2,.26,P.t,Ct,1.7,-4.45).box(Qt,.3,.24,P.t,Ct,0,-4.43);K.box(.2,1.1,9.2,P.w,-4.85,0,.1).box(.26,.16,9.2,P.t,-4.85,1.1,.1),(()=>{let Ct=new A;P.d(K,Ct),Ct.p.length&&ye.add(Ct.mesh(y,0))})(),ye.add(K.mesh());let ie=se("#ff6a2b","#ffcb55");P.ici?ie.position.set(P.ici[0],0,P.ici[1]):ie.position.set(-1.7,0,-3.2);let Y=se(P.c||{resto:"#d6383f",shop:"#4a97dd",bur:"#15936d",bank:"#26365e"}[g],0);Y.visible=!P.sans,Y.position.set(1.5,0,-3.4),ye.add(ie,Y);let Pe=new lt(new Xs(.95,1.1,40),new ot({color:"#ff6a2b",transparent:!0,side:2}));Pe.rotation.x=-Math.PI/2,Pe.position.y=.03,Pe.visible=!1,ye.add(Pe);let Oe=new xt,ht=new A;ht.box(.62,.42,.1,"#fff").add(new gt(.3,.26,3),"#ffcb55",0,.3,.06,0,0,Math.PI).box(.66,.05,.12,"#14264a",0,-.03),Oe.add(ht.mesh(E,0)),Oe.rotation.x=-.6,Oe.visible=!1,ye.add(Oe);let Ft=new lt(new At,new ot({color:"#ff6a2b"}));Ft.visible=!1,ye.add(Ft),J={s:z,g:ye,site:g,key:b,dv:{},ln:{},tech:ie,cli:Y,ring:Pe,pk:Oe,pre:Ft,fx:[],night:B,fresh:1},Be=0,me(),Me.tx=Me.tz=Me.x=Me.z=0,Me.td=1,Me.d=n()?1:1.35}function Te(g,b,P){let B=S(g),z=S(b);if(P)return new Ti(t(B.x,.9,B.z),t((B.x+z.x)/2,2.2,(B.z+z.z)/2),t(z.x,1.4,z.z));let ye=Ft=>Ft.t==="net"?1.5:.4,K=z.x-B.x,ie=z.z-B.z,Y=Math.hypot(K,ie)||1,Pe=-ie/Y*.18,Oe=K/Y*.18,ht=(Ft,Ct,Qt)=>t(B.x+K*Ft+Pe*Qt,Ct,B.z+ie*Ft+Oe*Qt);return new Vs([t(B.x,ye(g),B.z),ht(.16,.1,.4),ht(.5,.07,1),ht(.84,.1,.4),t(z.x,ye(b),z.z)],!1,"catmullrom",.35)}let tt=e("#b6ff9e"),et=e("#0c5c44"),Ze=(g,b)=>{for(let P=0;P<g.led.count;P++)g.led.setColorAt(P,P<g.n&&Math.sin(b*9+P*2.3)>-.75?tt:et);g.led.instanceColor.needsUpdate=!0};function Ge(g,b){let P=new A,B=new A,z=new xt;oe[g.t](P,B,g),z.add(P.mesh()),B.p.length&&z.add(B.mesh(y,0));let ye=S(g);if(z.position.set(ye.x,0,ye.z),z.k=g.t+g.max+(g.q||"")+(g.rep||""),z.leds=[],g.t==="sw"){let ie=new zs(new zt(.08,.06,.04),new ot,g.max),Y=new Et;for(let Pe=0;Pe<g.max;Pe++)ie.setMatrixAt(Pe,Y.makeTranslation(-.8+1.6/g.max*(Pe+.5),.55,.36)),ie.setColorAt(Pe,e("#0f7556"));ie.userData.own=1,z.add(ie),z.led=ie,z.n=0}g.t==="ap"&&!g.rep&&(z.w=[0,1,2].map(()=>{let ie=new lt(new Ot(1,.025,6,40),new ot({color:"#37a0ff",transparent:!0}));return ie.userData.own=1,ie.rotation.x=Math.PI/2,ie.position.y=1.4,z.add(ie),ie})),z.bx=new An().setFromObject(z).expandByScalar(.1),J.g.add(z);let K=J.fresh;return z.scale.setScalar(.001),K||setTimeout(()=>i.snd("pose"),200),ee(K?420:560,ie=>{K?z.scale.setScalar(Math.max(.001,ie)):(z.scale.setScalar(1),z.position.y=(1-ie)*3.5)},{wait:K?120+b*55:0,e:K?re:ie=>ie<1/2.75?7.56*ie*ie:ie<2/2.75?7.56*(ie-=1.5/2.75)*ie+.75:ie<2.5/2.75?7.56*(ie-=2.25/2.75)*ie+.94:7.56*(ie-=2.625/2.75)*ie+.984,sh:1}).then(()=>{K||_e(ye.x,ye.z,"#fff",8)}),z}function Ve(g,b,P,B){let z=Te(b,P,g[2]),ye=new xt;if(ye.c=z,ye.a=g[0],ye.b=g[1],g[2]){let ie=new At().setFromPoints(z.getPoints(14)),Y=new Nn(ie,new Tn({color:"#37a0ff",size:.13}));Y.userData.own=1,ye.add(Y)}else{let ie=new lt(new ms(z,30,.06,6),new gs({color:Ne[Be++%6]}));ie.userData.own=1,ye.add(ie);let Y=ie.geometry.index.count;ie.geometry.setDrawRange(0,0),ee(420,Pe=>ie.geometry.setDrawRange(0,Math.round(Y*Pe/36)*36),{wait:J.fresh?500+B*60:0})}let K=new lt(new rn(.09,8,6),new ot({color:"#fff"}));return K.userData.own=1,K.visible=!n(),ye.dot=K,ye.ph=Math.random(),ye.add(K),J.g.add(ye),ye}function _e(g,b,P,B=14,z=.3){if(!(n()||!J))for(let ye=0;ye<B;ye++){let K=new lt(new qs(.1),new ot({color:P}));K.userData.own=1,K.position.set(g,z,b),K.v=t((Math.random()-.5)*3.4,1.6+Math.random()*2.4,(Math.random()-.5)*3.4),K.l=1,J.g.add(K),J.fx.push(K)}}function De(g,b){if(!J||n())return;let P=S(g),B=new lt(new Xs(.85,1,40),new ot({color:b,transparent:!0,side:2}));B.userData.own=1,B.rotation.x=-Math.PI/2,B.position.set(P.x,.05,P.z),J.g.add(B),ee(650,z=>{B.scale.setScalar(.6+z),B.material.opacity=1-z}).then(()=>W(B))}function ae(g){if(!J||!g||g.t==="net")return;let b=S(g),P=J.tech,B=P.position.clone(),z=b.x+(b.x>3.2?-1.05:1.05),ye=b.z+.25,K=Math.hypot(z-B.x,ye-B.z);if(K<.2)return;let ie=P.id3=(P.id3||0)+1;P.rotation.y=Math.atan2(z-B.x,ye-B.z),ee(Math.min(900,250+K*110),Y=>{P.id3===ie&&(P.position.set(B.x+(z-B.x)*Y,0,B.z+(ye-B.z)*Y),P.body.position.y=Math.abs(Math.sin(Y*K*3.2))*.14,Y===1&&(P.rotation.y=-.5))},{e:I})}let ve=null,pe=null,F=null,he=[];function Le(g){_t=!1,Ye(900),(!J||J.key!==g.key||J.night!==a())&&Je(g.site,g.key),ve=g.net,pe=g.sel,F=g.slots||(g.slot?[{...g.slot,id:"_slot"}]:[]);let b=0;for(let K in J.dv){let ie=ve.dev.find(Y=>Y.id===K);(!ie||J.dv[K].k!==ie.t+ie.max+(ie.q||"")+(ie.rep||""))&&(W(J.dv[K]),delete J.dv[K],me())}for(let K of ve.dev)J.dv[K.id]||(J.dv[K.id]=Ge(K,b++));let P=new Set,B=0;for(let K of g.links){let ie=K[0]+"-"+K[1];P.add(ie),J.ln[ie]||(J.ln[ie]=Ve(K,ve.dev.find(Y=>Y.id===K[0]),ve.dev.find(Y=>Y.id===K[1]),B++))}for(let K in J.ln)P.has(K)||(W(J.ln[K]),delete J.ln[K]);for(let K of ve.dev){let ie=J.dv[K.id];ie.led&&(ie.n=g.used(K.id),Ze(ie,9))}J.slots=J.slots||{};for(let K of F)if(!J.slots[K.id]){let ie=new lt(new zt(K.w||1.6,.5,K.d||.8),new ot({color:K.col||"#fff",transparent:!0,opacity:.5})),Y=S(K);ie.userData.own=1,ie.position.set(Y.x,K.d?.42:.3,Y.z),J.g.add(ie),J.slots[K.id]=ie}for(let K in J.slots)F.some(ie=>ie.id===K)||(W(J.slots[K]),delete J.slots[K]);J.fresh=0;let z=ve.dev.map(K=>({id:K.id,n:K.name,...g.info(K),...S(K),y:0,dz:K.t==="net"?.3:.62}));for(let K of F)z.push({id:K.id,n:K.n||"Emplacement vide",c:"free",...S(K),y:0,dz:.62});let ye=JSON.stringify(z)+pe;if(ye!==p.q||p.kind!=="room"){p.q=ye,p.kind="room";let K=document.activeElement&&document.activeElement.dataset.d;p.innerHTML="",he=z.map(ie=>{let Y=document.createElement("button");Y.type="button",Y.dataset.d=ie.id,Y.className="l3"+(ie.id===pe?" s":"")+(ie.c?" "+ie.c:"")+(ie.t&&!ie.ic?" two":""),ie.ic&&(Y.innerHTML=ie.ic);let Pe=document.createElement("b");if(Pe.textContent=ie.n,Y.append(Pe),ie.t){let Oe=document.createElement("span");Oe.textContent=ie.t,Y.append(Oe)}return p.append(Y),K===ie.id&&Y.focus(),{e:Y,...ie}})}{let K=(g.croix||[]).join();(K!==p.k||!p.croix||p.croix.some(ie=>!ie.e.isConnected))&&(p.k=K,(p.croix||[]).forEach(ie=>ie.e.remove()),p.croix=(g.croix||[]).map(ie=>{let Y=document.createElement("button");return Y.type="button",Y.className="cx",Y.dataset.a="coupe:"+ie,Y.setAttribute("aria-label","D\xE9brancher ce c\xE2ble"),Y.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 3l10 10M13 3 3 13"/></svg>',p.append(Y),{e:Y,k:ie}}))}{let K=JSON.stringify(g.bouts||[]);(K!==p.bq||(p.bouts||[]).some(Y=>!Y.e.isConnected))&&(p.bq=K,(p.bouts||[]).forEach(Y=>Y.e.remove()),p.bouts=(g.bouts||[]).filter(Y=>J.ln[Y.k]).map(Y=>{let Pe=document.createElement("i");return Pe.className="bt "+(Y.c==="up"?"":"no"),Pe.textContent=Y.t+(Y.e?" "+Y.e:""),p.append(Pe),{e:Pe,k:Y.k,z:Y.z}})),J.rg=J.rg||{};let ie=new Set((g.rouge||[]).filter(Y=>J.ln[Y]));for(let Y of ie)if(!J.rg[Y]){let Pe=new lt(new rn(.15,12,8),new ot({color:"#ff4d5a"})),Oe=J.ln[Y].c.getPoint(.5);Pe.userData.own=1,Pe.position.set(Oe.x,.3,Oe.z),J.g.add(Pe),J.rg[Y]=Pe}for(let Y in J.rg)ie.has(Y)||(W(J.rg[Y]),delete J.rg[Y]);if(ie.size||J.rgu)for(let Y in J.ln)J.ln[Y].dot&&(J.ln[Y].dot.visible=!ie.has(Y)&&!n());J.rgu=ie.size}if(pe){let K=S(ve.dev.find(ie=>ie.id===pe));J.ring.position.set(K.x,.03,K.z)}J.ring.visible=!!pe}async function ze(g,b,P){if(!J||n())return;let B=J,z=B.pk;z.visible=!0;for(let K=0;K+1<g.length;K++){let ie=B.ln[g[K]+"-"+g[K+1]]||B.ln[g[K+1]+"-"+g[K]];if(!ie)break;i.snd("saut");let Y=ie.a!==g[K];if(await ee(P,Pe=>{let Oe=ie.c.getPoint(Y?1-Pe:Pe);z.position.set(Oe.x,Math.max(Oe.y,.3)+.35+Math.sin(Pe*Math.PI)*.35,Oe.z)},{e:Pe=>Pe}),B!==J)return}let ye=ve.dev.find(K=>K.id===g[g.length-1]);if(g.length<2&&ye){let K=S(ye);await ee(250,ie=>z.position.set(K.x,.8+ie*.8,K.z))}ye&&B===J&&(b?De(ye,"#15b884"):(_e(z.position.x,z.position.z,"#ff4d5a",12,z.position.y),await ee(260,K=>{z.scale.setScalar(1-K*.99)}))),z.visible=!1,z.scale.setScalar(1)}let He=[[6.6,5.6],[7.8,6.4],[9.2,7.4],[10.4,8.4]],it=[["#b7bfcc","#adb6c4"],["#e8b878","#dca565"],["#c9d6ea","#bccbe2"],["#f3dfc2","#ead2af"]],at=["#dfe4ec","#fff3da","#eef4ff","#ffffff"],yt=["#8a93a6","#37a0ab","#2a62c4","#ff6a2b"],mt=(g,b,P,B,z,ye,K,ie=0)=>g.add(new Ot(b,P,8,20),B,z,ye,K,ie),pt=(g,b="#26365e")=>{g.box(.7,.8,.7,"#f4f7fb").box(.8,.07,.8,b,0,.8)},Dt={r1:{p:(g,b)=>[-g/2+1.35,-b/2+.6],f:(g,b)=>{g.box(2,.1,.8,"#c78a5a",0,.75);for(let P of[-.9,.9])g.box(.1,.75,.7,"#8a5a3c",P);g.box(.6,.5,.6,"#d6383f",.5,.2).box(1.9,.95,.06,"#a56c42",0,1.1,-.36),[["#ff6a2b",-.7],["#2a62c4",-.4],["#ffcb55",-.1],["#15936d",.2],["#d6383f",.5],["#26365e",.8]].forEach(([P,B],z)=>g.box(.07,.4+z%3*.12,.05,P,B,1.3,-.31).box(.18,.1,.05,"#5d6a88",B,1.68+z%3*.06,-.31)),mt(g,.17,.05,"#2a62c4",-.55,.9,.1,Math.PI/2),mt(g,.17,.05,"#ff6a2b",-.1,.9,.15,Math.PI/2)}},r2:{p:(g,b)=>[g/2-1.3,-b/2+.55],f:(g,b)=>{for(let P of[-.95,.95])g.box(.08,2.1,.55,"#5d6a88",P);for(let P=0;P<4;P++)g.box(1.9,.07,.55,"#9fb0cc",0,.15+P*.6);for(let P=0;P<3;P++)g.box(.5,.16,.4,["#15936d","#2a62c4","#26365e"][P],-.55+P*.02,.22+P*.6).box(.5,.16,.4,["#15936d","#15936d","#2a62c4"][P],-.55,.4+P*.6);for(let P=0;P<3;P++)for(let B=0;B<2;B++)g.cyl(.17,.17,.3,["#ff6a2b","#ffcb55","#d6383f","#8a48b8","#37a0ab","#2a62c4"][P*2+B],.2+B*.42,.22+P*.6,0,14)}},r3:{p:(g,b)=>[0,-b/2+.16],f:(g,b,P)=>{g.box(2.5,.8,.06,"#1b2a50",0,1.72);let B=document.createElement("canvas");B.width=512,B.height=160;let z=B.getContext("2d");z.font='800 116px Gabarito,"Trebuchet MS",sans-serif',z.textAlign="center",z.textBaseline="middle",z.shadowColor="#ff6a2b",z.shadowBlur=26,z.fillStyle="#ffd9c7",z.fillText("TopoLab",256,86),z.fillText("TopoLab",256,86);let ye=new Cn(B);ye.colorSpace=wt;let K=new lt(new Ai(2.4,.75),new ot({map:ye,transparent:!0}));K.userData.own=1,K.position.set(0,2.12,.05),P.add(K)}},s1:{p:(g,b)=>[-g/2+.75,.55],r:Math.PI/2,f:g=>{g.box(2.1,.4,.85,"#37a0ab",0,.12).box(2.1,.55,.22,"#2f8f9b",0,.5,-.34).box(.22,.35,.85,"#2f8f9b",-1,.45).box(.22,.35,.85,"#2f8f9b",1,.45).box(.42,.36,.14,"#ffcb55",-.55,.55,-.12,.2,-.25).box(.42,.36,.14,"#ff6a2b",.5,.55,-.12,-.2,-.25)}},s2:{p:(g,b)=>[g/2-.75,-.35],r:-Math.PI/2,f:(g,b)=>{g.box(1.1,.85,.65,"#f4f7fb").box(1.2,.07,.75,"#8a5a3c",0,.85).box(.5,.62,.42,"#d6383f",-.2,.92).box(.36,.1,.1,"#26365e",-.2,1.2,.24).cyl(.07,.06,.14,"#fff",-.2,.93,.28,12).cyl(.07,.06,.14,"#fff",.25,.93,.1,12).cyl(.07,.06,.14,"#ffcb55",.42,.93,.1,12),b.box(.1,.06,.03,"#7dffc4",-.32,1.42,.22)}},b1:{p:(g,b)=>[-g/2+3.15,-b/2+.6],f:(g,b)=>{g.box(.95,1.85,.8,"#26365e");for(let P=0;P<5;P++){g.box(.82,.24,.05,P%2?"#15936d":"#4d649a",0,.18+P*.32,.4);for(let B=0;B<4;B++)b.box(.06,.06,.03,B%2?"#7dffc4":"#37a0ff",-.05+B*.1,.27+P*.32,.43)}}},b2:{p:(g,b)=>[-1.85,1.55],f:(g,b)=>{M(g,"#f4e0c2"),g.box(.6,.42,.05,"#14264a",-.3,.8,-.12).box(.6,.42,.05,"#14264a",.36,.8,-.12).box(.6,.04,.2,"#e8edf6",0,.64,.2).cyl(.24,.2,.1,"#2a62c4",0,.42,.8,14).cyl(.04,.04,.4,"#5d6a88",0,0,.8,8).box(.46,.5,.08,"#2a62c4",0,.5,1.02),b.box(.52,.34,.02,"#8fe3ea",-.3,.84,-.085).box(.52,.34,.02,"#ffd9c7",.36,.84,-.085)}},b3:{p:(g,b)=>[1.95,-b/2+.16],f:(g,b)=>{g.box(1.75,1.05,.08,"#14264a",0,1.1),b.box(1.62,.92,.02,"#1d4fa8",0,1.165,.045);for(let P=0;P<6;P++)b.box(.14,.18+[.3,.12,.45,.26,.5,.38][P],.02,P===4?"#ff6a2b":"#8fe3ea",-.6+P*.22,1.24,.06);b.box(.22,.22,.02,"#7dffc4",.62,1.75,.06)}},k1:{p:(g,b)=>[2.35,1.5],f:g=>{g.cyl(.95,.95,.09,"#fff",0,.68,0,26).cyl(.1,.1,.68,"#5d6a88").cyl(.5,.55,.06,"#5d6a88");for(let b=0;b<4;b++){let P=b*Math.PI/2+.5,B=Math.cos(P)*1.3,z=Math.sin(P)*1.3;g.cyl(.26,.22,.1,["#ff6a2b","#2a62c4","#15936d","#ffcb55"][b],B,.42,z,14).cyl(.05,.05,.42,"#5d6a88",B,0,z,8)}g.box(.4,.02,.3,"#8fd6dc",.2,.77,.1,.4).box(.3,.02,.4,"#ffd9c7",-.3,.77,-.2,.2)}},k2:{p:(g,b)=>[-g/2+4.3,-b/2+.6],f:(g,b)=>{g.box(.95,1.85,.8,"#1d3a6e");for(let P=0;P<5;P++){g.box(.82,.24,.05,"#ff6a2b",0,.18+P*.32,.4);for(let B=0;B<4;B++)b.box(.06,.06,.03,"#fff3c2",-.05+B*.1,.27+P*.32,.43)}}},k3:{p:(g,b)=>[-.1,b/2-1.05],f:(g,b)=>{pt(g,"#ff6a2b"),g.box(1.05,.26,.45,"#ffcb55",0,1.1).cyl(.1,.2,.25,"#e6a52d",0,.87);for(let P=0;P<6;P++)b.box(.09,.08,.03,"#fff",-.38+P*.15,1.18,.23)}},h1:{p:(g,b)=>[g/2-.75,b/2-.8],f:(g,b)=>{pt(g,"#4b2a86"),g.box(.5,.2,.35,"#1a1140",0,.9);for(let P of[-.15,.15])g.cyl(.02,.02,.28,"#1a1140",P,1.1,-.08,6);b.box(.08,.08,.03,"#ff4d5a",-.1,.96,.18).box(.08,.08,.03,"#ff4d5a",.1,.96,.18)}},h2:{p:(g,b)=>[g/2-1.75,b/2-.8],f:g=>{pt(g,"#4b2a86"),mt(g,.17,.045,"#ffcb55",0,1.1,0),g.cyl(.035,.035,.4,"#ffcb55",.17,1.1,0,8),g.box(.34,.24,.05,"#fff",-.08,1.28,.02,.3)}},h3:{p:(g,b)=>[g/2-2.75,b/2-.8],f:g=>{pt(g,"#4b2a86"),g.cyl(.3,.05,.5,"#ffcb55",0,.9,0,6).cyl(.3,.3,.08,"#e6a52d",0,1.38,0,6).box(.1,.3,.1,"#fff",0,1.05,.2)}}},$e=null,Zs={malo:["#ff6a2b",1.2,.75],ines:["#2a62c4",-.75,.85],sacha:["#15936d",.35,-1.15]};function vs(g,b){let P=$e.obj[g];if(!P||$e.o[g])return;let B=new A,z=new A,ye=new xt;P.f(B,z,ye),ye.add(B.mesh()),z.p.length&&ye.add(z.mesh(y,0));let[K,ie]=P.p($e.W,$e.D);ye.position.set(K,0,ie),ye.rotation.y=P.r||0,$e.g.add(ye),$e.o[g]=ye,me(),b&&(ye.visible=!1,Me.tx=K*.75,Me.tz=ie*.7,Me.td=.62,Ye(4200),setTimeout(()=>{!$e||!ye.parent||(ye.visible=!0,setTimeout(()=>i.snd("pose"),210),ee(620,Y=>{ye.position.y=(1-Y)*3.6},{e:Y=>Y<1/2.75?7.56*Y*Y:Y<2/2.75?7.56*(Y-=1.5/2.75)*Y+.75:Y<2.5/2.75?7.56*(Y-=2.25/2.75)*Y+.94:7.56*(Y-=2.625/2.75)*Y+.984,sh:1}).then(()=>{$e&&Ii($e,K,ie)}))},n()?0:700),setTimeout(()=>{Wt==="local"&&(Me.tx=Me.tz=0,Me.td=1)},n()?0:2700))}function Ii(g,b,P){if(!n())for(let B=0;B<14;B++){let z=new lt(new qs(.1),new ot({color:["#ffcb55","#ff6a2b","#fff"][B%3]}));z.userData.own=1,z.position.set(b,.3,P),z.v=t((Math.random()-.5)*3.4,1.8+Math.random()*2.4,(Math.random()-.5)*3.4),z.l=1,g.g.add(z),g.fx.push(z)}}let Js=(g,b)=>{g.fx=g.fx.filter(P=>(P.v.y-=9*b,P.position.addScaledVector(P.v,b),P.rotation.x+=b*8,P.l-=b*1.5,P.scale.setScalar(Math.max(.01,P.l)),P.l<=0?(W(P),!1):!0))};function Di(g){$e&&X($e);let b=a(),[P,B]=He[g.lvl],z=g.lvl,ye=new dn,K=new xt;ye.add(K),ye.background=e(b?"#1b2a50":["#cfdbe6","#fbdca6","#cfe0fb","#ffe0c9"][z]),Re(ye,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-5,13,8);let ie=new A,Y=new A;ie.box(P+.5,.35,B+.5,at[z],0,-.42);let Pe=Math.round(B/.6);for(let Rt=0;Rt<Pe;Rt++)ie.box(P,.07,B/Pe,it[z][Rt%2],0,-.07,-B/2+B/Pe*(Rt+.5));if(ie.box(P+.4,2.75,.2,at[z],0,0,-B/2-.1).box(P+.46,.2,.27,yt[z],0,2.75,-B/2-.1).box(P+.4,.26,.24,yt[z],0,0,-B/2-.09).box(.2,1.7,B,at[z],-P/2-.1,0,0).box(.27,.16,B,yt[z],-P/2-.1,1.7,0),z===0)for(let Rt=0;Rt<7;Rt++)ie.box(2.5,.02,.06,"#9aa5b8",0,.35+Rt*.32,-B/2+.02);if(z===1&&(ie.box(1.3,1,.06,"#fff",2,1.35,-B/2+.02),Y.box(1.1,.8,.05,b?"#31437a":"#bfe9f5",2,1.45,-B/2+.05)),z>1){let Rt=b?"#31437a":"#bfe9f5";for(let Zt of z===2?[-.1]:[-P/2+1.5,.1,P/2-1.5])ie.box(1.5,.75,.06,"#fff",Zt,z===2?1.75:1.85,-B/2+.01),Y.box(1.36,.6,.05,Rt,Zt,z===2?1.83:1.93,-B/2+.03)}z===0&&ie.box(.7,.55,.6,"#c78a5a",2.5,0,1.9,.3).box(.55,.45,.5,"#d99b68",2.4,.55,1.9,-.2).box(.6,.5,.5,"#c78a5a",1.75,0,2.15,-.15),z>0&&(de(ie,-P/2+.6,-B/2+2.2,1.1),de(ie,P/2-.5,1.3,.9)),z>2&&ie.cyl(1.5,1.5,.03,"#ffd9c7",-.1,.005,B/2-1.1,26);let Oe=new A,ht=new A;M(Oe,"#fff"),Oe.box(.62,.04,.4,"#5d6a88",0,.65).box(.62,.42,.04,"#5d6a88",0,.68,-.2,0,-.2).cyl(.22,.18,.1,"#ff6a2b",0,.42,.85,14).cyl(.04,.04,.42,"#5d6a88",0,0,.85,8),ht.box(.54,.34,.02,"#8fe3ea",0,.73,-.175,0,-.2);let Ft=new xt;Ft.add(Oe.mesh(),ht.mesh(y,0)),Ft.position.set(.35,0,-.35),K.add(ie.mesh(),Ft),Y.p.length&&K.add(Y.mesh(y,0));let Ct=se("#ff6a2b","#ffcb55");Ct.position.set(-.7,0,-.6),Ct.rotation.y=.5,K.add(Ct);let Qt=g.team.map(Rt=>{let Zt=Zs[Rt],$n=se(Zt[0],Rt==="ines"?"#fff":"#ffcb55");return $n.position.set(Zt[1],0,Zt[2]),K.add($n),$n});$e={s:ye,g:K,W:P,D:B,lvl:z,o:{},gens:[Ct,...Qt],fx:[],night:b,team:g.team.join()},me()}let Ui=!1;v.addEventListener("webglcontextlost",g=>{g.preventDefault(),Ui=!0}),v.addEventListener("webglcontextrestored",()=>{Ui=!1,Ln=0,me()});let Ni=0,Zn=null,Wt="",Ln=1,L=1,ne=0,fe=t(0,0,0);function ge(){if(!Zn)return;let g=Zn.clientWidth,b=Zn.clientHeight;g&&b&&(g!==Ln||b!==L)&&(Ln=g,L=b,o.setSize(g,b,!1),f.aspect=g/b,f.updateProjectionMatrix())}let le=1.03,ke=.05;function We(){let g=Math.tan(f.fov*Math.PI/360),b=Wt==="local"&&$e,P=(b?b.W/2+.35:4.75)/(g*f.aspect)+(b?b.D*.28:2.6),B=(b?b.D/2+(b.air||.9):5.3)/g+.8;Me.fit=Math.max(P,B),Wt==="room"&&J&&J.site==="atelier"&&(Me.fit*=.83);let z=Me.fit*Me.d;f.position.set(Me.x+Math.sin(ke)*Math.cos(le)*z,Math.sin(le)*z+.2,Me.z-.15+Math.cos(ke)*Math.cos(le)*z),f.lookAt(Me.x,.2,Me.z-.15)}function Ke(){let g=Math.tan(f.fov*Math.PI/360),b=Math.max(22,4.1/(g*f.aspect))*H;f.position.set(Z+1.6,3.4+2.6*H,b),f.lookAt(Z,3.6+(H-1),0)}let qe=(g,b,P)=>(fe.set(g,b,P).project(f),{x:(fe.x+1)/2*Ln,y:(1-fe.y)/2*L}),Xe={n:0,s:0,prev:0,off:0,hold:40};function nt(g){if(Xe.off||d||g>250||g<1||Xe.hold-- >0||(Xe.s+=g,++Xe.n<50))return;let b=Xe.s/Xe.n;if(Xe.n=Xe.s=0,Xe.prev&&b>Xe.prev*.9)m=Math.min(1,m/.8),Xe.off=1,l("topolab-qualite",m);else if(b>21&&u*m>1.05)Xe.prev=b,m*=.8,Xe.hold=12,l("topolab-qualite",m);else{Xe.prev=0,Xe.hold=240;return}x(),Ln=0}let je=nh({minuit:()=>r,S:A,ft:se,U:M,N:mt,H:Re,m:E,f:y,dt:de,calme:n,nuit:a,b:ee,X:I,Nt:be}),Mt=ih({S:A,ft:se,U:M,N:mt,H:Re,m:E,f:y,dt:de,calme:n,nuit:a,b:ee,X:I,Nt:be});Object.assign(Ee,je.pieces,Mt.pieces),Object.assign(oe,je.appareils,Mt.appareils);let Yt=0,Ut=0,pn=0,_t=!1,Ye=(g=2500)=>{Yt=Math.max(Yt,performance.now()+g)};function Oi(g){requestAnimationFrame(Oi);let b=g<Yt||V.length>0||kt.size>0,P=g-pn;if(pn=g,!b&&g-Ut<(d?48:31)||b&&g-Ut<14)return;if(!V.length&&!kt.size&&i.cache&&i.cache()){if(_t){Ut=g,ne=g;return}_t=!0}else _t=!1;Ut=g,Ni++,b&&nt(P);let B=Math.min(.05,(g-ne)/1e3||0);if(ne=g,O=g/1e3,V.length){let K=V;V=[];for(let ie of K){let Y=Math.max(0,Math.min(1,(g-ie.s)/ie.d));g>=ie.s&&ie.f(Y===1?1:ie.e(Y)),ie.sh&&(Y===1||!d&&Ni%5===0)&&me(),Y<1?V.push(ie):ie.r()}}if(Ui||!Zn||!Zn.isConnected||document.hidden||window.__pause)return;ge();let z=n(),ye=z?1:1-Math.pow(8e-4,B);if(Wt==="city"){mi||(U+=k*B,k*=Math.pow(.02,B));let K=Math.min(13,f.aspect*4.6),ie=C.deb??-2.4,Y=C.fin??28.4,Pe=(ie+Y)/2;if(U=Math.max(Math.min(K+ie,Pe),Math.min(Math.max(Y-K,Pe),U)),Z+=(U-Z)*ye,Ke(),!z){C.anim&&C.anim(O,B),C.tram&&(C.tram.position.x=O*3.2%78-34,C.car.position.x=44-O*4.4%64,C.car.rotation.y=Math.PI);for(let Oe of C.ppl)Oe.position.x+=Oe.v*B,(Oe.position.x>(C.bord||31)||Oe.position.x<-6)&&(Oe.v*=-1,Oe.rotation.y*=-1),Oe.body.position.y=Math.abs(Math.sin(O*6+Oe.id))*.07;(C.cl||[]).forEach((Oe,ht)=>{Oe.position.x+=B*(.12+ht*.03),Oe.position.x>44&&(Oe.position.x=-18)})}C.mark.visible=R>0,R>0&&(C.mark.position.set(j(R),Math.min(w>1?9.4:8.3,q(R)+1.25)+(z?0:Math.abs(Math.sin(O*2.6))*.4),.6),C.mark.rotation.y=z?0:Math.sin(O*1.6)*.5);for(let Oe of he){let ht=qe(Oe.x,-.1,3.4);Oe.e.style.transform=`translate(${ht.x}px,${Math.min(ht.y,L-54)}px) translate(-50%,0)`}o.render(C.s,f)}else if(Wt==="local"&&$e)Me.x+=(Me.tx-Me.x)*ye*.7,Me.z+=(Me.tz-Me.z)*ye*.7,Me.d+=(Me.td-Me.d)*ye*.45,We(),z||!$e.anim||$e.anim(O),z||$e.gens.forEach((K,ie)=>{K.body.position.y=$e.joy>O?Math.abs(Math.sin(O*9+ie))*.4:Math.abs(Math.sin(O*2+ie*1.7))*.03,K.rotation.y=.4+Math.sin(O*.6+ie*2)*.6}),Js($e,B),o.render($e.s,f);else if(Wt==="room"&&J){if(Me.x+=(Me.tx-Me.x)*ye,Me.z+=(Me.tz-Me.z)*ye,Me.d+=(Me.td-Me.d)*ye*.6,We(),!z){J.ring.scale.setScalar(1+Math.sin(O*6)*.06),J.cli.body.position.y=J.joy>O?Math.abs(Math.sin(O*9))*.5:Math.sin(O*2.2)*.015,J.cli.rotation.y=Math.sin(O*.7)*.35,J.joy>O&&(J.tech.body.position.y=Math.abs(Math.cos(O*9))*.5);for(let Y in J.ln){let Pe=J.ln[Y],Oe=(O*.35+Pe.ph)%1;Pe.dot.position.copy(Pe.c.getPoint(Oe)),Pe.dot.position.y+=.05}for(let Y in J.dv){let Pe=J.dv[Y];Pe.led&&Ni%6===0&&Ze(Pe,O),Pe.w&&Pe.w.forEach((Oe,ht)=>{let Ft=(O*.5+ht/3)%1;Oe.scale.setScalar(.35+Ft*1.1),Oe.material.opacity=1-Ft}),Y==="net"&&(Pe.position.y=Math.sin(O*1.4)*.08)}Object.values(J.slots||{}).forEach(Y=>Y.material.opacity=.4+Math.sin(O*4)*.2),J.fx=J.fx.filter(Y=>(Y.v.y-=9*B,Y.position.addScaledVector(Y.v,B),Y.rotation.x+=B*8,Y.l-=B*1.5,Y.scale.setScalar(Math.max(.01,Y.l)),Y.l<=0?(W(Y),!1):!0))}let K=[];for(let Y of he){Y.w=Y.w||Y.e.offsetWidth,Y.h=Y.h||Y.e.offsetHeight;let Pe=qe(Y.x,Y.id==="net"?1.05:0,Y.z+Y.dz);Y.p=Pe}let ie=[...he].sort((Y,Pe)=>Y.z-Pe.z||Y.x-Pe.x);ie.forEach((Y,Pe)=>Y.rk=Pe&&ie[Pe-1].z===Y.z?ie[Pe-1].rk+1:0);for(let Y of ie.sort((Pe,Oe)=>Pe.z-Oe.z||Pe.rk%2-Oe.rk%2||Pe.x-Oe.x)){let Pe=Y.p.y;for(let Oe of K)Math.abs(Oe.x-Y.p.x)<(Oe.w+Y.w)/2-3&&Pe<Oe.y+Oe.h&&Pe+Y.h>Oe.y&&(Pe=Oe.y+Oe.h+2);Y.oy=(Y.oy??Pe)+(Pe-(Y.oy??Pe))*(z?1:.25),Math.abs(Pe-Y.oy)>40&&(Y.oy=Pe),K.push({x:Y.p.x,y:Pe,w:Y.w,h:Y.h}),Y.tf=`translate3d(${(Y.p.x-Y.w/2).toFixed(1)}px,${Y.oy.toFixed(1)}px,0)`,Y.tf!==Y.of&&(Y.e.style.transform=Y.of=Y.tf)}for(let Y of p.bouts||[]){let Pe=J.ln[Y.k];if(Pe){let Oe=Pe.c.getPoint(Y.z?.8:.2),ht=qe(Oe.x,.2,Oe.z);Y.e.style.transform=`translate(${ht.x.toFixed(1)}px,${ht.y.toFixed(1)}px) translate(-50%,-50%)`}}for(let Y in J.rg||{})J.rg[Y].scale.setScalar(z?1:1+Math.sin(O*6)*.25);for(let Y of p.croix||[]){let Pe=J.ln[Y.k];if(Pe){let Oe=Pe.c.getPoint(.5),ht=qe(Oe.x,Oe.y+.1,Oe.z);Y.e.style.transform=`translate(${ht.x-19}px,${ht.y-19}px)`}}J.gh&&(J.gh.material.opacity=.35+Math.sin(O*5)*.3),o.render(J.s,f)}}let Tt=(g,b)=>{let P=ve.dev.find(K=>K.id===g);if(!P)return;let B=S(P),z=fo(b),ye=z&&z!==g&&!z.startsWith("_slot")?(K=>t(K.x,0,K.z))(S(ve.dev.find(K=>K.id===z))):zi(b);J.pre.geometry.dispose(),J.pre.geometry=new ms(new Ti(t(B.x,.5,B.z),t((B.x+ye.x)/2,1.1,(B.z+ye.z)/2),t(ye.x,z&&z!==g?.45:.2,ye.z)),14,.06,6),J.pre.visible=!0,he.forEach(K=>K.e.classList.toggle("s",K.id===g||K.id===z))};function On(g,b){if(J&&J.gh&&(W(J.gh),J.gh=null),!g||!J||!ve)return;Ye(9e3);let P=ve.dev.find(ye=>ye.id===g),B=ve.dev.find(ye=>ye.id===b);if(!P||!B)return;let z=new lt(new ms(Te(P,B),30,.1,6),new ot({color:"#ff6a2b",transparent:!0,opacity:.6}));z.userData.own=1,J.g.add(z),J.gh=z}function Fi(g,b){_t=!1,b!=="room"&&p.croix&&(p.croix.forEach(P=>P.e.remove()),p.croix=null,p.k=""),Ye(3e3),Zn=g,Wt=b,g.append(v,p),Ln=L=0,v.style.touchAction=b==="city"?"pan-y":"none",ge()}let kt=new Map,mi=0,st=null,In=0,Bi=new ro,on=new Sn(t(0,1,0),0),Jn=g=>{let b=v.getBoundingClientRect();return{x:g.clientX-b.left,y:g.clientY-b.top}},bs=g=>(Bi.setFromCamera(new Ue(g.x/Ln*2-1,1-g.y/L*2),f),Bi),zi=g=>bs(g).ray.intersectPlane(on,t(0,0,0))||t(0,0,0),Za=()=>L/(2*Me.fit*Me.d*Math.tan(f.fov*Math.PI/360)),sh=new $;function fo(g){if(Wt!=="room")return null;let b=null,P=1e9,B=bs(g).ray;for(let z in J.dv){let ye=B.intersectBox(J.dv[z].bx,sh);if(ye){let K=ye.distanceTo(B.origin);K<P&&(P=K,b=z)}}if(b)return b;if(F){for(let z of F)if(z.w){let ye=S(z),K=zi(g);if(Math.abs(K.x-ye.x)<z.w/2+.1&&Math.abs(K.z-ye.z)<z.d/2+.1)return z.id}}for(let z of he)if(z.p&&Math.abs(g.x-z.p.x)<z.w/2+6&&g.y>z.oy-5&&g.y<z.oy+z.h+7)return z.id;P=Math.max(44,Za()*.75);for(let z of he){let ye=qe(z.x,z.id==="net"?1.6:.45,z.z),K=Math.hypot(ye.x-g.x,ye.y-g.y);K<P&&(P=K,b=z.id)}return b}function rh(g){let b=null,P=Math.max(16,Za()*.16);for(let B in J.ln){let z=J.ln[B];if(z.dot&&!z.children[0].isPoints)for(let ye=2;ye<=18;ye++){let K=z.c.getPoint(ye/20),ie=qe(K.x,K.y,K.z),Y=Math.hypot(ie.x-g.x,ie.y-g.y);Y<P&&(P=Y,b=B)}}return b}v.addEventListener("pointerdown",g=>{Ye();try{v.setPointerCapture(g.pointerId)}catch{}let b=Jn(g);if(kt.set(g.pointerId,b),Wt==="city")mi=1,k=0,st={p:b,x:U,m:0,lx:b.x,t:g.timeStamp};else{let P=kt.size===1?fo(b):null;if(st={p:b,m:0,id:P,x:Me.tx,z:Me.tz,w:zi(b)},kt.size===2){let[B,z]=[...kt.values()];In=Math.hypot(B.x-z.x,B.y-z.y),st={m:1,d:Me.td},J&&(J.pre.visible=!1)}}}),v.addEventListener("pointermove",g=>{if(!kt.size&&Wt==="room"&&g.pointerType==="mouse"){let B=i.depart&&i.depart();B?(Ye(500),Tt(B,Jn(g))):J.pre.visible&&(J.pre.visible=!1);return}if(!kt.has(g.pointerId)||!st)return;let b=Jn(g);if(kt.set(g.pointerId,b),kt.size===2&&Wt!=="city"){let[B,z]=[...kt.values()];Me.td=Math.max(.35,Math.min(1.25,st.d*In/Math.max(20,Math.hypot(B.x-z.x,B.y-z.y))));return}if(!st.p||(Math.hypot(b.x-st.p.x,b.y-st.p.y)>9&&(st.m=1),!st.m))return;if(Wt==="city"){let B=44*Math.tan(f.fov*Math.PI/360)/L;U=st.x-(b.x-st.p.x)*B;let z=(g.timeStamp-st.t)/1e3;z>0&&(k=k*.6-(b.x-st.lx)*B/z*.4),st.lx=b.x,st.t=g.timeStamp;return}if(st.id&&!st.id.startsWith("_slot")&&i.canDrag())return Tt(st.id,b);let P=2*Me.fit*Me.d*Math.tan(f.fov*Math.PI/360)/L;Me.tx=Math.max(-4.5,Math.min(4.5,st.x-(b.x-st.p.x)*P)),Me.tz=Math.max(-4.5,Math.min(4.5,st.z-(b.y-st.p.y)*P/Math.sin(le)))});let Ja=g=>{if(Ye(),!kt.delete(g.pointerId))return;let b=st,P=Jn(g);if(mi=0,kt.size){st=null;return}if(st=null,J&&(J.pre.visible=!1),!b||!b.p||g.type==="pointercancel")return;if(Wt==="city"){if(!b.m){let z=bs(P).intersectObjects(C.G.map(ye=>ye.hit))[0];z&&i.site(z.object.userData.i)}return}if(b.m){if(b.id&&i.canDrag()){let z=fo(P);if(z===b.id)return i.tap(b.id);z&&z!==b.id&&!z.startsWith("_slot")&&!b.id.startsWith("_slot")&&i.join(b.id,z),he.forEach(ye=>ye.e.classList.toggle("s",ye.id===pe))}return}if(b.id)return i.tap(b.id);if(Wt!=="room")return;let B=rh(P);i.cable(B)};v.addEventListener("pointerup",Ja),v.addEventListener("pointercancel",Ja),v.addEventListener("wheel",g=>{Ye(900),Wt!=="city"?(g.preventDefault(),Me.td=Math.max(.35,Math.min(1.25,Me.td*(1+Math.sign(g.deltaY)*.1)))):Math.abs(g.deltaX)>Math.abs(g.deltaY)&&(g.preventDefault(),U+=g.deltaX*.02)},{passive:!1}),requestAnimationFrame(Oi),Ie(0),_=Ce(0),o.compile(C.s,f);let oh=()=>{let g=new dn;Re(g,{left:-1,right:1,top:1,bottom:-1,near:1,far:2},!1);let b=new zt(1,1,1),P=new rt(new Float32Array(72).fill(1),3);b.setAttribute("color",P);let B=[E,y,new gs,new ot,new ot({transparent:!0,side:2}),new ot({transparent:!0})];for(let ye of B){let K=new lt(b,ye);K.receiveShadow=K.castShadow=ye===E,g.add(K)}let z=new zs(b,new ot,1);z.setColorAt(0,e("#fff")),g.add(z,new Nn(b,new Tn({size:.1}))),o.compile(g,f),g.userData.sun.dispose(),z.dispose(),b.dispose()};setTimeout(()=>{try{oh()}catch{}},1600);let $a=0;return{leger(g){if(g===void 0)return d;d=g,l("topolab-leger",g?"1":"0"),g||(m=1,Xe={n:0,s:0,prev:0,off:0,hold:40},l("topolab-qualite",1)),x(),Ln=0,_t=!1},mem:()=>({...o.info.memory}),perdre:()=>{let g=o.getContext().getExtension("WEBGL_lose_context");g.loseContext(),setTimeout(()=>g.restoreContext(),400)},info:()=>({...o.info.render,dpr:o.getPixelRatio()}),mount:Fi,sync:Le,fly:ze,walk:g=>ae(ve&&ve.dev.find(b=>b.id===g)),dark:a,nuit:g=>{s=!!g},city(g,b){let P=!$a;w=b.monde||1,N=b.wag||[],r=!!b.minuit;let B=Ce(b.lvl);$a=1,B!==_&&(Ie(b.lvl),_=B),R=b.next,p.kind="city",p.q="",p.innerHTML="",he=b.labels.map((z,ye)=>{let K=document.createElement("button");K.type="button",K.className="l3 c",K.dataset.a=z.a;let ie=document.createElement("b"),Y=document.createElement("span");return ie.textContent=z.n,Y.textContent=z.t,K.append(ie,Y),K.onfocus=()=>{Ye(1200),U=j(ye),k=0},p.append(K),{e:K,x:j(ye)}}),Fi(g,"city"),b.go!=null&&(U=b.go===1?3.2:j(b.go),P&&!n()&&(Z=w===3?-12:26,H=1.25,ee(1900,z=>H=1.25-.25*z,{e:I})))},zoom(g){return ee(520,b=>{H=1-.5*b,U=j(g)},{e:I}).then(()=>setTimeout(()=>H=1,400))},pointe:g=>{let b=v.getBoundingClientRect(),P=z=>[z.x+b.left,z.y+b.top];if(g.includes("-")){let z=J.ln[g];if(!z)return null;let ye=z.c.getPoint(.5);return P(qe(ye.x,ye.y+.1,ye.z))}let B=he.find(z=>z.id===g);return B?P(qe(B.x,B.id==="net"?1.6:.45,B.z)):null},fantome:On,local(g,b){let P=b.team.join(),B=(b.monde||1)+"|"+(b.serveurs||[]).join();(!$e||$e.lvl!==b.lvl||$e.night!==a()||$e.team!==P||$e.cle!==B||b.neuf==="lvl")&&(b.monde>1?($e&&X($e),$e=(b.monde===3?Mt:je).salle(b),me()):Di(b),$e.cle=B,$e.obj=b.monde===3?Mt.objets:b.monde===2?je.objets:Dt);for(let z in $e.o)(!b.a.includes(z)||z===b.neuf)&&(W($e.o[z]),delete $e.o[z]);if(p.innerHTML="",p.q="",p.kind="local",he=[],Me.tx=Me.tz=0,Me.td=1,Fi(g,"local"),n()||(Me.d=1.3,Me.x=Me.z=0),b.neuf==="lvl"&&!n())b.a.forEach((z,ye)=>{vs(z);let K=$e.o[z];K&&(K.scale.setScalar(.001),ee(420,ie=>K.scale.setScalar(Math.max(.001,ie)),{wait:500+ye*130,e:re,sh:1}))}),$e.joy=O+4,Ye(4500);else{for(let z of b.a)z!==b.neuf&&vs(z);b.neuf&&(vs(b.neuf,1),$e.joy=O+3.5)}},async transforme(g){if(!C)return;Ye(5e3),U=0,k=0;let b=C.G[0];n()||(await new Promise(B=>setTimeout(B,700)),i.snd("boum"),await ee(750,B=>{b.scale.y=Math.max(.01,1-B),b.position.x=Math.sin(B*40)*.06},{e:I,sh:1})),Ie(g),_=Ce(g);let P=C.G[0];n()||(P.scale.y=.01,i.snd("gagne"),await ee(1e3,B=>P.scale.y=Math.max(.01,B),{e:re,sh:1})),P.scale.y=1,me()},rise(){let g=C&&C.G[0];g&&(U=0,ee(900,b=>g.scale.y=Math.max(.01,b),{e:re,sh:1}).then(()=>g.scale.y=1))},depart:()=>0,view(g){Ye(900),g==="0"?(Me.tx=Me.tz=0,Me.td=1):Me.td=Math.max(.35,Math.min(1.25,Me.td*(g==="+"?.75:1.33)))},joy(){Ye(3200),J&&(J.joy=O+3)},fusee:()=>C&&C.fusee&&(Ye(4e3),C.fusee(Z)),signe:(g,b)=>{let P=ve&&ve.dev.find(B=>B.id===g);P&&(Ye(1500),De(P,b?"#15b884":"#ff4d5a"),b||_e(S(P).x,S(P).z,"#ff4d5a",8,.6))},kind:()=>Wt,loco:()=>$e&&{lvl:$e.lvl,o:Object.keys($e.o)},pos:g=>{let b=he.find(z=>z.id===g),P=qe(b.x,b.id==="net"?1.6:.5,b.z),B=v.getBoundingClientRect();return[P.x+B.left,P.y+B.top]},rc:Me,cam:()=>[U,Z]}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
