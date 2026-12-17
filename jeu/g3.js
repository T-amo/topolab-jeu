(()=>{var eh=0,Jo=1,nh=2;var sa=1,ih=2,kn=3,ri=0,nn=1,Vn=2;var ni=0,ji=1,$o=2,Ko=3,jo=4,sh=5,_i=100,rh=101,ah=102,Qo=103,tc=104,oh=200,ch=201,lh=202,hh=203,qa=204,Ya=205,uh=206,fh=207,dh=208,ph=209,mh=210,gh=211,xh=212,_h=213,vh=214,yh=0,bh=1,Mh=2,Er=3,Sh=4,wh=5,Eh=6,Ah=7,Fo=0,Th=1,Ch=2,ii=0,Rh=1,Ph=2,Lh=3,Ih=4,Dh=5,Uh=6;var Cl=300,es=301,ns=302,Za=303,Ja=304,ra=306,$a=1e3,Sn=1001,Ka=1002,je=1003,ec=1004;var ua=1005;var pn=1006,Nh=1007;var Cs=1008;var si=1009,Oh=1010,Fh=1011,Bo=1012,Rl=1013,ti=1014,ei=1015,Rs=1016,Pl=1017,Ll=1018,yi=1020,Bh=1021,wn=1023,zh=1024,kh=1025,bi=1026,is=1027,Vh=1028,Il=1029,Hh=1030,Dl=1031,Ul=1033,fa=33776,da=33777,pa=33778,ma=33779,nc=35840,ic=35841,sc=35842,rc=35843,Nl=36196,ac=37492,oc=37496,cc=37808,lc=37809,hc=37810,uc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,xc=37817,_c=37818,vc=37819,yc=37820,bc=37821,ga=36492,Mc=36494,Sc=36495,Gh=36283,wc=36284,Ec=36285,Ac=36286;var Ar=2300,Tr=2301,xa=2302,Tc=2400,Cc=2401,Rc=2402;var Ol=3e3,Mi=3001,Wh=3200,Xh=3201,Fl=0,qh=1,mn="",Te="srgb",Gn="srgb-linear",zo="display-p3",aa="display-p3-linear",Cr="linear",be="srgb",Rr="rec709",Pr="p3";var Li=7680;var Pc=519,Yh=512,Zh=513,Jh=514,Bl=515,$h=516,Kh=517,jh=518,Qh=519,Lc=35044;var Ic="300 es",ja=1035,Hn=2e3,Lr=2001,ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _a=Math.PI/180,Qa=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function tu(i,t){return(i%t+t)%t}function va(i,t,e){return(1-e)*i+e*t}function Dc(i){return(i&i-1)===0&&i!==0}function to(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],v=s[0],m=s[3],f=s[6],w=s[1],_=s[4],C=s[7],z=s[2],B=s[5],k=s[8];return r[0]=o*v+a*w+c*z,r[3]=o*m+a*_+c*B,r[6]=o*f+a*C+c*k,r[1]=l*v+h*w+u*z,r[4]=l*m+h*_+u*B,r[7]=l*f+h*C+u*k,r[2]=d*v+p*w+x*z,r[5]=d*m+p*_+x*B,r[8]=d*f+p*C+x*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,x=e*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ya=new se;function zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eu(){let i=Ir("canvas");return i.style.display="block",i}var Uc={};function Ss(i){i in Uc||(Uc[i]=!0,console.warn(i))}var Nc=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Oc=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),$s={[Gn]:{transfer:Cr,primaries:Rr,toReference:i=>i,fromReference:i=>i},[Te]:{transfer:be,primaries:Rr,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[aa]:{transfer:Cr,primaries:Pr,toReference:i=>i.applyMatrix3(Oc),fromReference:i=>i.applyMatrix3(Nc)},[zo]:{transfer:be,primaries:Pr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Oc),fromReference:i=>i.applyMatrix3(Nc).convertLinearToSRGB()}},nu=new Set([Gn,aa]),me={enabled:!0,_workingColorSpace:Gn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!nu.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=$s[t].toReference,s=$s[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return $s[i].primaries},getTransfer:function(i){return i===mn?Cr:$s[i].transfer}};function Qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ba(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,Dr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ii===void 0&&(Ii=Ir("canvas")),Ii.width=t.width,Ii.height=t.height;let n=Ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},iu=0,Ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=hs(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ma(s[o].image)):r.push(Ma(s[o]))}else r=Ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var su=0,gn=class i extends ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=pn,o=Cs,a=wn,c=si,l=i.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=hs(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Mi?Te:mn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $a:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $a:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Te?Mi:Ol}set encoding(t){Ss("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Mi?Te:mn}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Cl;gn.DEFAULT_ANISOTROPY=1;var ze=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],x=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,C=(p+1)/2,z=(f+1)/2,B=(h+d)/4,k=(u+v)/4,Q=(x+m)/4;return _>C&&_>z?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=B/n,r=k/n):C>z?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=B/s,r=Q/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=k/r,s=Q/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eo=class extends ai{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Ss("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Mi?Te:mn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ur(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Nr=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var no=class extends gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(u!==v||c!==d||l!==p||h!==x){let m=1-a,f=c*d+l*p+h*x+u*v,w=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let z=Math.sqrt(_),B=Math.atan2(z,f*w);m=Math.sin(m*B)/z,a=Math.sin(a*B)/z}let C=a*w;if(c=c*m+d*C,l=l*m+p*C,h=h*m+x*C,u=u*m+v*C,m===1-a){let z=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=z,l*=z,h*=z,u*=z}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*p-l*d,t[e+1]=c*x+h*d+l*u-a*p,t[e+2]=l*x+h*p+a*d-c*u,t[e+3]=h*x-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u+d*p*x;break;case"YZX":this._x=d*h*u+l*p*x,this._y=l*p*u+d*h*x,this._z=l*h*x-d*p*u,this._w=l*h*u-d*p*x;break;case"XZY":this._x=d*h*u-l*p*x,this._y=l*p*u-d*h*x,this._z=l*h*x+d*p*u,this._w=l*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sa=new H,Fc=new Dn,En=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ks.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ks.copy(n.boundingBox)),Ks.applyMatrix4(t.matrixWorld),this.union(Ks)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),js.subVectors(this.max,xs),Di.subVectors(t.a,xs),Ui.subVectors(t.b,xs),Ni.subVectors(t.c,xs),Jn.subVectors(Ui,Di),$n.subVectors(Ni,Ui),di.subVectors(Di,Ni);let e=[0,-Jn.z,Jn.y,0,-$n.z,$n.y,0,-di.z,di.y,Jn.z,0,-Jn.x,$n.z,0,-$n.x,di.z,0,-di.x,-Jn.y,Jn.x,0,-$n.y,$n.x,0,-di.y,di.x,0];return!wa(e,Di,Ui,Ni,js)||(e=[1,0,0,0,1,0,0,0,1],!wa(e,Di,Ui,Ni,js))?!1:(Qs.crossVectors(Jn,$n),e=[Qs.x,Qs.y,Qs.z],wa(e,Di,Ui,Ni,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Nn=[new H,new H,new H,new H,new H,new H,new H,new H],vn=new H,Ks=new En,Di=new H,Ui=new H,Ni=new H,Jn=new H,$n=new H,di=new H,xs=new H,js=new H,Qs=new H,pi=new H;function wa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){pi.fromArray(i,r);let a=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=t.dot(pi),l=e.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ru=new En,_s=new H,Ea=new H,oi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ru.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(Ea)),this.expandByPoint(_s.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new H,Aa=new H,tr=new H,Kn=new H,Ta=new H,er=new H,Ca=new H,Ps=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),tr.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Aa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(tr),a=Kn.dot(this.direction),c=-Kn.dot(tr),l=Kn.lengthSq(),h=Math.abs(1-o*o),u,d,p,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Aa).addScaledVector(tr,d),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){Ta.subVectors(e,t),er.subVectors(n,t),Ca.crossVectors(Ta,er);let o=this.direction.dot(Ca),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);let c=a*this.direction.dot(er.crossVectors(Kn,er));if(c<0)return null;let l=a*this.direction.dot(Ta.cross(Kn));if(l<0||c+l>o)return null;let h=-a*Kn.dot(Ca);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,x,v,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,x,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Oi.setFromMatrixColumn(t,0).length(),r=1/Oi.setFromMatrixColumn(t,1).length(),o=1/Oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,x=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+x*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,x=l*h,v=l*u;e[0]=d+v*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,x=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,x=a*h,v=a*u;e[0]=c*h,e[4]=x*l-p,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=x*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+x,e[10]=d-v*u}else if(t.order==="XZY"){let d=o*c,p=o*l,x=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(au,t,ou)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),jn.crossVectors(n,an),jn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),jn.crossVectors(n,an)),jn.normalize(),nr.crossVectors(an,jn),s[0]=jn.x,s[4]=nr.x,s[8]=an.x,s[1]=jn.y,s[5]=nr.y,s[9]=an.y,s[2]=jn.z,s[6]=nr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],v=n[6],m=n[10],f=n[14],w=n[3],_=n[7],C=n[11],z=n[15],B=s[0],k=s[4],Q=s[8],S=s[12],R=s[1],K=s[5],ut=s[9],Mt=s[13],V=s[2],tt=s[6],at=s[10],lt=s[14],pt=s[3],ct=s[7],_t=s[11],vt=s[15];return r[0]=o*B+a*R+c*V+l*pt,r[4]=o*k+a*K+c*tt+l*ct,r[8]=o*Q+a*ut+c*at+l*_t,r[12]=o*S+a*Mt+c*lt+l*vt,r[1]=h*B+u*R+d*V+p*pt,r[5]=h*k+u*K+d*tt+p*ct,r[9]=h*Q+u*ut+d*at+p*_t,r[13]=h*S+u*Mt+d*lt+p*vt,r[2]=x*B+v*R+m*V+f*pt,r[6]=x*k+v*K+m*tt+f*ct,r[10]=x*Q+v*ut+m*at+f*_t,r[14]=x*S+v*Mt+m*lt+f*vt,r[3]=w*B+_*R+C*V+z*pt,r[7]=w*k+_*K+C*tt+z*ct,r[11]=w*Q+_*ut+C*at+z*_t,r[15]=w*S+_*Mt+C*lt+z*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],v=t[7],m=t[11],f=t[15];return x*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+v*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],v=t[13],m=t[14],f=t[15],w=u*m*l-v*d*l+v*c*p-a*m*p-u*c*f+a*d*f,_=x*d*l-h*m*l-x*c*p+o*m*p+h*c*f-o*d*f,C=h*v*l-x*u*l+x*a*p-o*v*p-h*a*f+o*u*f,z=x*u*c-h*v*c-x*a*d+o*v*d+h*a*m-o*u*m,B=e*w+n*_+s*C+r*z;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return t[0]=w*k,t[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*k,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*f+n*c*f)*k,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*k,t[4]=_*k,t[5]=(h*m*r-x*d*r+x*s*p-e*m*p-h*s*f+e*d*f)*k,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*f-e*c*f)*k,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*k,t[8]=C*k,t[9]=(x*u*r-h*v*r-x*n*p+e*v*p+h*n*f-e*u*f)*k,t[10]=(o*v*r-x*a*r+x*n*l-e*v*l-o*n*f+e*a*f)*k,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*k,t[12]=z*k,t[13]=(h*v*s-x*u*s+x*n*d-e*v*d-h*n*m+e*u*m)*k,t[14]=(x*a*s-o*v*s-x*n*c+e*v*c+o*n*m-e*a*m)*k,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,x=r*u,v=o*h,m=o*u,f=a*u,w=c*l,_=c*h,C=c*u,z=n.x,B=n.y,k=n.z;return s[0]=(1-(v+f))*z,s[1]=(p+C)*z,s[2]=(x-_)*z,s[3]=0,s[4]=(p-C)*B,s[5]=(1-(d+f))*B,s[6]=(m+w)*B,s[7]=0,s[8]=(x+_)*k,s[9]=(m-w)*k,s[10]=(1-(d+v))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Oi.set(s[0],s[1],s[2]).length(),o=Oi.set(s[4],s[5],s[6]).length(),a=Oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],yn.copy(this);let l=1/r,h=1/o,u=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Hn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,x;if(a===Hn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Lr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Hn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,p=(n+s)*h,x,v;if(a===Hn)x=(o+r)*u,v=-2*u;else if(a===Lr)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Oi=new H,yn=new xe,au=new H(0,0,0),ou=new H(1,1,1),jn=new H,nr=new H,an=new H,Bc=new xe,zc=new Dn,ss=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zc.setFromEuler(this),this.setFromQuaternion(zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cu=0,kc=new H,Fi=new Dn,Fn=new xe,ir=new H,vs=new H,lu=new H,hu=new Dn,Vc=new H(1,0,0),Hc=new H(0,1,0),Gc=new H(0,0,1),uu={type:"added"},fu={type:"removed"},Ye=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new ss,n=new Dn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new se}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ir.copy(t):ir.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(vs,ir,this.up):Fn.lookAt(ir,vs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Fi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(uu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fu)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new H(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new H,Bn=new H,Ra=new H,zn=new H,Bi=new H,zi=new H,Wc=new H,Pa=new H,La=new H,Ia=new H,sr=!1,Zi=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Bn.subVectors(n,e),Ra.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(Bn),c=bn.dot(Ra),l=Bn.dot(Bn),h=Bn.dot(Ra),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getUV(t,e,n,s,r,o,a,c){return sr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sr=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Bn.subVectors(t,e),bn.cross(Bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),bn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return sr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sr=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Bi.subVectors(s,n),zi.subVectors(r,n),Pa.subVectors(t,n);let c=Bi.dot(Pa),l=zi.dot(Pa);if(c<=0&&l<=0)return e.copy(n);La.subVectors(t,s);let h=Bi.dot(La),u=zi.dot(La);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Bi,o);Ia.subVectors(t,r);let p=Bi.dot(Ia),x=zi.dot(Ia);if(x>=0&&p<=x)return e.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(zi,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Wc.subVectors(r,s),a=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Wc,a);let f=1/(m+v+d);return o=v*f,a=d*f,e.copy(n).addScaledVector(Bi,o).addScaledVector(zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var re=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=tu(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Da(o,r,t+1/3),this.g=Da(o,r,t),this.b=Da(o,r,t-1/3)}return me.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=kl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=ba(t.r),this.g=ba(t.g),this.b=ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return me.fromWorkingColorSpace(Xe.copy(this),t),Math.round(qe(Xe.r*255,0,255))*65536+Math.round(qe(Xe.g*255,0,255))*256+Math.round(qe(Xe.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Te){me.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(rr);let n=va(Qn.h,rr.h,e),s=va(Qn.s,rr.s,e),r=va(Qn.l,rr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new re;re.NAMES=kl;var du=0,ci=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=ji,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Ya,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ya&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Er&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},he=class extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new H,ar=new Pt,cn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lc&&(t.usage=this.usage),t}};var Or=class extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var pu=0,dn=new xe,Ua=new Ye,ki=new H,on=new En,ys=new En,Be=new H,Re=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zl(t)?Fr:Or)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ae(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(on.min,ys.min),on.expandByPoint(Be),Be.addVectors(on.max,ys.max),on.expandByPoint(Be)):(on.expandByPoint(ys.min),on.expandByPoint(ys.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(ki.fromBufferAttribute(t,l),Be.add(ki)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let R=0;R<a;R++)l[R]=new H,h[R]=new H;let u=new H,d=new H,p=new H,x=new Pt,v=new Pt,m=new Pt,f=new H,w=new H;function _(R,K,ut){u.fromArray(s,R*3),d.fromArray(s,K*3),p.fromArray(s,ut*3),x.fromArray(o,R*2),v.fromArray(o,K*2),m.fromArray(o,ut*2),d.sub(u),p.sub(u),v.sub(x),m.sub(x);let Mt=1/(v.x*m.y-m.x*v.y);isFinite(Mt)&&(f.copy(d).multiplyScalar(m.y).addScaledVector(p,-v.y).multiplyScalar(Mt),w.copy(p).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(Mt),l[R].add(f),l[K].add(f),l[ut].add(f),h[R].add(w),h[K].add(w),h[ut].add(w))}let C=this.groups;C.length===0&&(C=[{start:0,count:n.length}]);for(let R=0,K=C.length;R<K;++R){let ut=C[R],Mt=ut.start,V=ut.count;for(let tt=Mt,at=Mt+V;tt<at;tt+=3)_(n[tt+0],n[tt+1],n[tt+2])}let z=new H,B=new H,k=new H,Q=new H;function S(R){k.fromArray(r,R*3),Q.copy(k);let K=l[R];z.copy(K),z.sub(k.multiplyScalar(k.dot(K))).normalize(),B.crossVectors(Q,K);let Mt=B.dot(h[R])<0?-1:1;c[R*4]=z.x,c[R*4+1]=z.y,c[R*4+2]=z.z,c[R*4+3]=Mt}for(let R=0,K=C.length;R<K;++R){let ut=C[R],Mt=ut.start,V=ut.count;for(let tt=Mt,at=Mt+V;tt<at;tt+=3)S(n[tt+0]),S(n[tt+1]),S(n[tt+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let f=0;f<h;f++)d[x++]=l[p++]}return new cn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new xe,mi=new Ps,or=new oi,qc=new H,Vi=new H,Hi=new H,Gi=new H,Na=new H,cr=new H,lr=new Pt,hr=new Pt,ur=new Pt,Yc=new H,Zc=new H,Jc=new H,fr=new H,dr=new H,le=class extends Ye{constructor(t=new Re,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){cr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Na.fromBufferAttribute(u,t),o?cr.addScaledVector(Na,h):cr.addScaledVector(Na.sub(e),h))}e.add(cr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(r),mi.copy(t.ray).recast(t.near),!(or.containsPoint(mi.origin)===!1&&(mi.intersectSphere(or,qc)===null||mi.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),mi.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=o[m.materialIndex],w=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let C=w,z=_;C<z;C+=3){let B=a.getX(C),k=a.getX(C+1),Q=a.getX(C+2);s=pr(this,f,t,n,l,h,u,B,k,Q),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let w=a.getX(m),_=a.getX(m+1),C=a.getX(m+2);s=pr(this,o,t,n,l,h,u,w,_,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=o[m.materialIndex],w=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let C=w,z=_;C<z;C+=3){let B=C,k=C+1,Q=C+2;s=pr(this,f,t,n,l,h,u,B,k,Q),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let w=m,_=m+1,C=m+2;s=pr(this,o,t,n,l,h,u,w,_,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function mu(i,t,e,n,s,r,o,a){let c;if(t.side===nn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ri,a),c===null)return null;dr.copy(a),dr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(dr);return l<e.near||l>e.far?null:{distance:l,point:dr.clone(),object:i}}function pr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Vi),i.getVertexPosition(c,Hi),i.getVertexPosition(l,Gi);let h=mu(i,t,e,n,Vi,Hi,Gi,fr);if(h){s&&(lr.fromBufferAttribute(s,a),hr.fromBufferAttribute(s,c),ur.fromBufferAttribute(s,l),h.uv=Zi.getInterpolation(fr,Vi,Hi,Gi,lr,hr,ur,new Pt)),r&&(lr.fromBufferAttribute(r,a),hr.fromBufferAttribute(r,c),ur.fromBufferAttribute(r,l),h.uv1=Zi.getInterpolation(fr,Vi,Hi,Gi,lr,hr,ur,new Pt),h.uv2=h.uv1),o&&(Yc.fromBufferAttribute(o,a),Zc.fromBufferAttribute(o,c),Jc.fromBufferAttribute(o,l),h.normal=Zi.getInterpolation(fr,Vi,Hi,Gi,Yc,Zc,Jc,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new H,materialIndex:0};Zi.getNormal(Vi,Hi,Gi,u.normal),h.face=u}return h}var ln=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function x(v,m,f,w,_,C,z,B,k,Q,S){let R=C/k,K=z/Q,ut=C/2,Mt=z/2,V=B/2,tt=k+1,at=Q+1,lt=0,pt=0,ct=new H;for(let _t=0;_t<at;_t++){let vt=_t*K-Mt;for(let Lt=0;Lt<tt;Lt++){let ot=Lt*R-ut;ct[v]=ot*w,ct[m]=vt*_,ct[f]=V,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[f]=B>0?1:-1,h.push(ct.x,ct.y,ct.z),u.push(Lt/k),u.push(1-_t/Q),lt+=1}}for(let _t=0;_t<Q;_t++)for(let vt=0;vt<k;vt++){let Lt=d+vt+tt*_t,ot=d+vt+tt*(_t+1),b=d+(vt+1)+tt*(_t+1),I=d+(vt+1)+tt*_t;c.push(Lt,ot,I),c.push(ot,b,I),pt+=6}a.addGroup(p,pt,S),p+=pt,d+=lt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function gu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vl(i){return i.getRenderTarget()===null?i.outputColorSpace:me.workingColorSpace}var xu={clone:rs,merge:Ke},_u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_u,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=gu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Br=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qe=class extends Br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_a*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wi=-90,Xi=1,io=class extends Ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Wi,Xi,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Wi,Xi,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Wi,Xi,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Wi,Xi,t,e);a.layers=this.layers,this.add(a);let c=new Qe(Wi,Xi,t,e);c.layers=this.layers,this.add(c);let l=new Qe(Wi,Xi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},zr=class extends gn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},so=class extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Ss("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Mi?Te:mn),this.texture=new zr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ni});r.uniforms.tEquirect.value=e;let o=new le(s,r),a=e.minFilter;return e.minFilter===Cs&&(e.minFilter=pn),new io(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Oa=new H,yu=new H,bu=new se,Mn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Oa.subVectors(n,e).cross(yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bu.getNormalMatrix(t),s=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new oi,mr=new H,Is=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,o=new Mn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],v=s[10],m=s[11],f=s[12],w=s[13],_=s[14],C=s[15];if(n[0].setComponents(c-r,d-l,m-p,C-f).normalize(),n[1].setComponents(c+r,d+l,m+p,C+f).normalize(),n[2].setComponents(c+o,d+h,m+x,C+w).normalize(),n[3].setComponents(c-o,d-h,m-x,C-w).normalize(),n[4].setComponents(c-a,d-u,m-v,C-_).normalize(),e===Hn)n[5].setComponents(c+a,d+u,m+v,C+_).normalize();else if(e===Lr)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mr.x=s.normal.x>0?t.max.x:t.min.x,mr.y=s.normal.y>0?t.max.y:t.min.y,mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hl(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mu(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,p=u.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,u,d),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function r(l,h,u){let d=h.array,p=h._updateRange,x=h.updateRanges;if(i.bindBuffer(u,l),p.count===-1&&x.length===0&&i.bufferSubData(u,0,d),x.length!==0){for(let v=0,m=x.length;v<m;v++){let f=x[v];e?i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count):i.bufferSubData(u,f.start*d.BYTES_PER_ELEMENT,d.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):i.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:o,remove:a,update:c}}var Si=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],x=[],v=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let _=0;_<l;_++){let C=_*u-r;x.push(C,-w,0),v.push(0,0,1),m.push(_/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let _=w+l*f,C=w+l*(f+1),z=w+1+l*(f+1),B=w+1+l*f;p.push(_,C,B),p.push(C,z,B)}this.setIndex(p),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Su=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wu=`#ifdef USE_ALPHAHASH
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
#endif`,Eu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ru=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Du=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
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
#endif`,Fu=`#ifdef USE_BUMPMAP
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,qu=`#define PI 3.141592653589793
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
} // validated`,Yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zu=`vec3 transformedNormal = objectNormal;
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
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",tf=`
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
}`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,ff=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gf=`uniform bool receiveShadow;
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
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,Sf=`struct PhysicalMaterial {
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
}`,wf=`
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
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
#endif`,Af=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Pf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,If=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bf=`#ifdef USE_MORPHNORMALS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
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
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,td=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ed=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,id=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ad=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cd=`float getShadowMask() {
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
}`,ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hd=`#ifdef USE_SKINNING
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
#endif`,ud=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fd=`#ifdef USE_SKINNING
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
#endif`,dd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,md=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xd=`#ifdef USE_TRANSMISSION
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
#endif`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Md=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wd=`uniform sampler2D t2D;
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
}`,Ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ad=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Td=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rd=`#include <common>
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
}`,Pd=`#if DEPTH_PACKING == 3200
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
}`,Ld=`#define DISTANCE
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
}`,Id=`#define DISTANCE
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
}`,Dd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ud=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nd=`uniform float scale;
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
}`,Od=`uniform vec3 diffuse;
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
}`,Fd=`#include <common>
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
}`,Bd=`uniform vec3 diffuse;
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
}`,zd=`#define LAMBERT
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
}`,kd=`#define LAMBERT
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
}`,Vd=`#define MATCAP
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
}`,Hd=`#define MATCAP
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
}`,Gd=`#define NORMAL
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
}`,Wd=`#define NORMAL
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
}`,Xd=`#define PHONG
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
}`,qd=`#define PHONG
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
}`,Yd=`#define STANDARD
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
}`,Zd=`#define STANDARD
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
}`,Jd=`#define TOON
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
}`,$d=`#define TOON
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
}`,Kd=`uniform float size;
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
}`,jd=`uniform vec3 diffuse;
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
}`,Qd=`#include <common>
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
}`,tp=`uniform vec3 color;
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
}`,ep=`uniform float rotation;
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
}`,np=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Su,alphahash_pars_fragment:wu,alphamap_fragment:Eu,alphamap_pars_fragment:Au,alphatest_fragment:Tu,alphatest_pars_fragment:Cu,aomap_fragment:Ru,aomap_pars_fragment:Pu,batching_pars_vertex:Lu,batching_vertex:Iu,begin_vertex:Du,beginnormal_vertex:Uu,bsdfs:Nu,iridescence_fragment:Ou,bumpmap_pars_fragment:Fu,clipping_planes_fragment:Bu,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:ku,clipping_planes_vertex:Vu,color_fragment:Hu,color_pars_fragment:Gu,color_pars_vertex:Wu,color_vertex:Xu,common:qu,cube_uv_reflection_fragment:Yu,defaultnormal_vertex:Zu,displacementmap_pars_vertex:Ju,displacementmap_vertex:$u,emissivemap_fragment:Ku,emissivemap_pars_fragment:ju,colorspace_fragment:Qu,colorspace_pars_fragment:tf,envmap_fragment:ef,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:xf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:cf,fog_fragment:lf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_fragment:ff,lightmap_pars_fragment:df,lights_lambert_fragment:pf,lights_lambert_pars_fragment:mf,lights_pars_begin:gf,lights_toon_fragment:_f,lights_toon_pars_fragment:vf,lights_phong_fragment:yf,lights_phong_pars_fragment:bf,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:wf,lights_fragment_maps:Ef,lights_fragment_end:Af,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:Cf,logdepthbuf_pars_vertex:Rf,logdepthbuf_vertex:Pf,map_fragment:Lf,map_pars_fragment:If,map_particle_fragment:Df,map_particle_pars_fragment:Uf,metalnessmap_fragment:Nf,metalnessmap_pars_fragment:Of,morphcolor_vertex:Ff,morphnormal_vertex:Bf,morphtarget_pars_vertex:zf,morphtarget_vertex:kf,normal_fragment_begin:Vf,normal_fragment_maps:Hf,normal_pars_fragment:Gf,normal_pars_vertex:Wf,normal_vertex:Xf,normalmap_pars_fragment:qf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Zf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:$f,opaque_fragment:Kf,packing:jf,premultiplied_alpha_fragment:Qf,project_vertex:td,dithering_fragment:ed,dithering_pars_fragment:nd,roughnessmap_fragment:id,roughnessmap_pars_fragment:sd,shadowmap_pars_fragment:rd,shadowmap_pars_vertex:ad,shadowmap_vertex:od,shadowmask_pars_fragment:cd,skinbase_vertex:ld,skinning_pars_vertex:hd,skinning_vertex:ud,skinnormal_vertex:fd,specularmap_fragment:dd,specularmap_pars_fragment:pd,tonemapping_fragment:md,tonemapping_pars_fragment:gd,transmission_fragment:xd,transmission_pars_fragment:_d,uv_pars_fragment:vd,uv_pars_vertex:yd,uv_vertex:bd,worldpos_vertex:Md,background_vert:Sd,background_frag:wd,backgroundCube_vert:Ed,backgroundCube_frag:Ad,cube_vert:Td,cube_frag:Cd,depth_vert:Rd,depth_frag:Pd,distanceRGBA_vert:Ld,distanceRGBA_frag:Id,equirect_vert:Dd,equirect_frag:Ud,linedashed_vert:Nd,linedashed_frag:Od,meshbasic_vert:Fd,meshbasic_frag:Bd,meshlambert_vert:zd,meshlambert_frag:kd,meshmatcap_vert:Vd,meshmatcap_frag:Hd,meshnormal_vert:Gd,meshnormal_frag:Wd,meshphong_vert:Xd,meshphong_frag:qd,meshphysical_vert:Yd,meshphysical_frag:Zd,meshtoon_vert:Jd,meshtoon_frag:$d,points_vert:Kd,points_frag:jd,shadow_vert:Qd,shadow_frag:tp,sprite_vert:ep,sprite_frag:np},Dt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},In={basic:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new re(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ke([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ke([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ke([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new re(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ke([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ke([Dt.points,Dt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ke([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ke([Dt.common,Dt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ke([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ke([Dt.sprite,Dt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Ke([Dt.common,Dt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Ke([Dt.lights,Dt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};In.physical={uniforms:Ke([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var gr={r:0,b:0,g:0};function ip(i,t,e,n,s,r,o){let a=new re(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function x(m,f){let w=!1,_=f.isScene===!0?f.background:null;_&&_.isTexture&&(_=(f.backgroundBlurriness>0?e:t).get(_)),_===null?v(a,c):_&&_.isColor&&(v(_,1),w=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===ra)?(h===void 0&&(h=new le(new ln(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:rs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=me.getTransfer(_.colorSpace)!==be,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new le(new Si(2,2),new Xn({name:"BackgroundMaterial",uniforms:rs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=me.getTransfer(_.colorSpace)!==be,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,f){m.getRGB(gr,Vl(i)),n.buffers.color.setClear(gr.r,gr.g,gr.b,f,o)}return{getClearColor:function(){return a},setClearColor:function(m,f=1){a.set(m),c=f,v(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,v(a,c)},render:x}}function sp(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function u(V,tt,at,lt,pt){let ct=!1;if(o){let _t=v(lt,at,tt);l!==_t&&(l=_t,p(l.object)),ct=f(V,lt,at,pt),ct&&w(V,lt,at,pt)}else{let _t=tt.wireframe===!0;(l.geometry!==lt.id||l.program!==at.id||l.wireframe!==_t)&&(l.geometry=lt.id,l.program=at.id,l.wireframe=_t,ct=!0)}pt!==null&&e.update(pt,i.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,Q(V,tt,at,lt),pt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p(V){return n.isWebGL2?i.bindVertexArray(V):r.bindVertexArrayOES(V)}function x(V){return n.isWebGL2?i.deleteVertexArray(V):r.deleteVertexArrayOES(V)}function v(V,tt,at){let lt=at.wireframe===!0,pt=a[V.id];pt===void 0&&(pt={},a[V.id]=pt);let ct=pt[tt.id];ct===void 0&&(ct={},pt[tt.id]=ct);let _t=ct[lt];return _t===void 0&&(_t=m(d()),ct[lt]=_t),_t}function m(V){let tt=[],at=[],lt=[];for(let pt=0;pt<s;pt++)tt[pt]=0,at[pt]=0,lt[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:tt,enabledAttributes:at,attributeDivisors:lt,object:V,attributes:{},index:null}}function f(V,tt,at,lt){let pt=l.attributes,ct=tt.attributes,_t=0,vt=at.getAttributes();for(let Lt in vt)if(vt[Lt].location>=0){let b=pt[Lt],I=ct[Lt];if(I===void 0&&(Lt==="instanceMatrix"&&V.instanceMatrix&&(I=V.instanceMatrix),Lt==="instanceColor"&&V.instanceColor&&(I=V.instanceColor)),b===void 0||b.attribute!==I||I&&b.data!==I.data)return!0;_t++}return l.attributesNum!==_t||l.index!==lt}function w(V,tt,at,lt){let pt={},ct=tt.attributes,_t=0,vt=at.getAttributes();for(let Lt in vt)if(vt[Lt].location>=0){let b=ct[Lt];b===void 0&&(Lt==="instanceMatrix"&&V.instanceMatrix&&(b=V.instanceMatrix),Lt==="instanceColor"&&V.instanceColor&&(b=V.instanceColor));let I={};I.attribute=b,b&&b.data&&(I.data=b.data),pt[Lt]=I,_t++}l.attributes=pt,l.attributesNum=_t,l.index=lt}function _(){let V=l.newAttributes;for(let tt=0,at=V.length;tt<at;tt++)V[tt]=0}function C(V){z(V,0)}function z(V,tt){let at=l.newAttributes,lt=l.enabledAttributes,pt=l.attributeDivisors;at[V]=1,lt[V]===0&&(i.enableVertexAttribArray(V),lt[V]=1),pt[V]!==tt&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](V,tt),pt[V]=tt)}function B(){let V=l.newAttributes,tt=l.enabledAttributes;for(let at=0,lt=tt.length;at<lt;at++)tt[at]!==V[at]&&(i.disableVertexAttribArray(at),tt[at]=0)}function k(V,tt,at,lt,pt,ct,_t){_t===!0?i.vertexAttribIPointer(V,tt,at,pt,ct):i.vertexAttribPointer(V,tt,at,lt,pt,ct)}function Q(V,tt,at,lt){if(n.isWebGL2===!1&&(V.isInstancedMesh||lt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let pt=lt.attributes,ct=at.getAttributes(),_t=tt.defaultAttributeValues;for(let vt in ct){let Lt=ct[vt];if(Lt.location>=0){let ot=pt[vt];if(ot===void 0&&(vt==="instanceMatrix"&&V.instanceMatrix&&(ot=V.instanceMatrix),vt==="instanceColor"&&V.instanceColor&&(ot=V.instanceColor)),ot!==void 0){let b=ot.normalized,I=ot.itemSize,T=e.get(ot);if(T===void 0)continue;let U=T.buffer,G=T.type,et=T.bytesPerElement,Z=n.isWebGL2===!0&&(G===i.INT||G===i.UNSIGNED_INT||ot.gpuType===Rl);if(ot.isInterleavedBufferAttribute){let bt=ot.data,L=bt.stride,dt=ot.offset;if(bt.isInstancedInterleavedBuffer){for(let q=0;q<Lt.locationSize;q++)z(Lt.location+q,bt.meshPerAttribute);V.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let q=0;q<Lt.locationSize;q++)C(Lt.location+q);i.bindBuffer(i.ARRAY_BUFFER,U);for(let q=0;q<Lt.locationSize;q++)k(Lt.location+q,I/Lt.locationSize,G,b,L*et,(dt+I/Lt.locationSize*q)*et,Z)}else{if(ot.isInstancedBufferAttribute){for(let bt=0;bt<Lt.locationSize;bt++)z(Lt.location+bt,ot.meshPerAttribute);V.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let bt=0;bt<Lt.locationSize;bt++)C(Lt.location+bt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let bt=0;bt<Lt.locationSize;bt++)k(Lt.location+bt,I/Lt.locationSize,G,b,I*et,I/Lt.locationSize*bt*et,Z)}}else if(_t!==void 0){let b=_t[vt];if(b!==void 0)switch(b.length){case 2:i.vertexAttrib2fv(Lt.location,b);break;case 3:i.vertexAttrib3fv(Lt.location,b);break;case 4:i.vertexAttrib4fv(Lt.location,b);break;default:i.vertexAttrib1fv(Lt.location,b)}}}}B()}function S(){ut();for(let V in a){let tt=a[V];for(let at in tt){let lt=tt[at];for(let pt in lt)x(lt[pt].object),delete lt[pt];delete tt[at]}delete a[V]}}function R(V){if(a[V.id]===void 0)return;let tt=a[V.id];for(let at in tt){let lt=tt[at];for(let pt in lt)x(lt[pt].object),delete lt[pt];delete tt[at]}delete a[V.id]}function K(V){for(let tt in a){let at=a[tt];if(at[V.id]===void 0)continue;let lt=at[V.id];for(let pt in lt)x(lt[pt].object),delete lt[pt];delete at[V.id]}}function ut(){Mt(),h=!0,l!==c&&(l=c,p(l.object))}function Mt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:ut,resetDefaultState:Mt,dispose:S,releaseStatesOfGeometry:R,releaseStatesOfProgram:K,initAttributes:_,enableAttribute:C,disableUnusedAttributes:B}}function rp(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let p,x;if(s)p=i,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let v=0;v<d;v++)x+=u[v];e.update(x,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function ap(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),f=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,C=o||t.has("OES_texture_float"),z=_&&C,B=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:m,maxVaryings:f,maxFragmentUniforms:w,vertexTextures:_,floatFragmentTextures:C,floatVertexTextures:z,maxSamples:B}}function op(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Mn,a=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,_=w*4,C=f.clippingState||null;c.value=C,C=h(x,d,_,p);for(let z=0;z!==_;++z)C[z]=e[z];f.clippingState=C,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let f=p+v*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,C=p;_!==v;++_,C+=4)o.copy(u[_]).applyMatrix4(w,a),o.normal.toArray(m,C),m[C+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function cp(i){let t=new WeakMap;function e(o,a){return a===Za?o.mapping=es:a===Ja&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Za||a===Ja)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new so(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var kr=class extends Br{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ji=4,$c=[.125,.215,.35,.446,.526,.582],vi=20,Fa=new kr,Kc=new re,Ba=null,za=0,ka=0,xi=(1+Math.sqrt(5))/2,qi=1/xi,jc=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,xi,qi),new H(0,xi,-qi),new H(qi,0,xi),new H(-qi,0,xi),new H(xi,qi,0),new H(-xi,qi,0)],Vr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=el(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ba,za,ka),t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ba=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:Rs,format:wn,colorSpace:Gn,depthBuffer:!1},s=Qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lp(r)),this._blurMaterial=hp(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s){let a=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kc),h.toneMapping=ii,h.autoClear=!1;let p=new he({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),x=new le(new ln,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Kc),v=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let _=this._cubeSize;xr(s,w*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=el()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;xr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Fa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jc[(s-1)%jc.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new le(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vi-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);let f=[],w=0;for(let k=0;k<vi;++k){let Q=k/v,S=Math.exp(-Q*Q/2);f.push(S),k===0?w+=S:k<m&&(w+=2*S)}for(let k=0;k<f.length;k++)f[k]=f[k]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;let C=this._sizeLods[s],z=3*C*(s>_-Ji?s-_+Ji:0),B=4*(this._cubeSize-C);xr(e,z,B,3*C,2*C),c.setRenderTarget(e),c.render(u,Fa)}};function lp(i){let t=[],e=[],n=[],s=i,r=i-Ji+1+$c.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ji?c=$c[o-i+Ji-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,f=1,w=new Float32Array(v*x*p),_=new Float32Array(m*x*p),C=new Float32Array(f*x*p);for(let B=0;B<p;B++){let k=B%3*2/3-1,Q=B>2?0:-1,S=[k,Q,0,k+2/3,Q,0,k+2/3,Q+1,0,k,Q,0,k+2/3,Q+1,0,k,Q+1,0];w.set(S,v*x*B),_.set(d,m*x*B);let R=[B,B,B,B,B,B];C.set(R,f*x*B)}let z=new Re;z.setAttribute("position",new cn(w,v)),z.setAttribute("uv",new cn(_,m)),z.setAttribute("faceIndex",new cn(C,f)),t.push(z),s>Ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qc(i,t,e){let n=new Wn(i,t,e);return n.texture.mapping=ra,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hp(i,t,e){let n=new Float32Array(vi),s=new H(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ko(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function tl(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ko(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function el(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function ko(){return`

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
	`}function up(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Za||c===Ja,h=c===es||c===ns;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new Vr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Vr(i));let d=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dp(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let m=0,f=v.length;m<f;m++)t.remove(v[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let v=p[x];for(let m=0,f=v.length;m<f;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let _=0,C=w.length;_<C;_+=3){let z=w[_+0],B=w[_+1],k=w[_+2];d.push(z,B,B,k,k,z)}}else if(x!==void 0){let w=x.array;v=x.version;for(let _=0,C=w.length/3-1;_<C;_+=3){let z=_+0,B=_+1,k=_+2;d.push(z,B,B,k,k,z)}}else return;let m=new(zl(d)?Fr:Or)(d,1);m.version=v;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function pp(i,t,e,n){let s=n.isWebGL2,r;function o(p){r=p}let a,c;function l(p){a=p.type,c=p.bytesPerElement}function h(p,x){i.drawElements(r,x,a,p*c),e.update(x,r,1)}function u(p,x,v){if(v===0)return;let m,f;if(s)m=i,f="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[f](r,x,a,p*c,v),e.update(x,r,v)}function d(p,x,v){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<v;f++)this.render(p[f]/c,x[f]);else{m.multiDrawElementsWEBGL(r,x,0,a,p,0,v);let f=0;for(let w=0;w<v;w++)f+=x[w];e.update(f,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function mp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gp(i,t){return i[0]-t[0]}function xp(i,t){return Math.abs(t[1])-Math.abs(i[1])}function _p(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new ze,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,v=r.get(h);if(v===void 0||v.count!==x){let V=function(){ut.dispose(),r.delete(h),h.removeEventListener("dispose",V)};v!==void 0&&v.texture.dispose();let w=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,C=h.morphAttributes.color!==void 0,z=h.morphAttributes.position||[],B=h.morphAttributes.normal||[],k=h.morphAttributes.color||[],Q=0;w===!0&&(Q=1),_===!0&&(Q=2),C===!0&&(Q=3);let S=h.attributes.position.count*Q,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let K=new Float32Array(S*R*4*x),ut=new Nr(K,S,R,x);ut.type=ei,ut.needsUpdate=!0;let Mt=Q*4;for(let tt=0;tt<x;tt++){let at=z[tt],lt=B[tt],pt=k[tt],ct=S*R*4*tt;for(let _t=0;_t<at.count;_t++){let vt=_t*Mt;w===!0&&(o.fromBufferAttribute(at,_t),K[ct+vt+0]=o.x,K[ct+vt+1]=o.y,K[ct+vt+2]=o.z,K[ct+vt+3]=0),_===!0&&(o.fromBufferAttribute(lt,_t),K[ct+vt+4]=o.x,K[ct+vt+5]=o.y,K[ct+vt+6]=o.z,K[ct+vt+7]=0),C===!0&&(o.fromBufferAttribute(pt,_t),K[ct+vt+8]=o.x,K[ct+vt+9]=o.y,K[ct+vt+10]=o.z,K[ct+vt+11]=pt.itemSize===4?o.w:1)}}v={count:x,texture:ut,size:new Pt(S,R)},r.set(h,v),h.addEventListener("dispose",V)}let m=0;for(let w=0;w<d.length;w++)m+=d[w];let f=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let p=d===void 0?0:d.length,x=n[h.id];if(x===void 0||x.length!==p){x=[];for(let _=0;_<p;_++)x[_]=[_,0];n[h.id]=x}for(let _=0;_<p;_++){let C=x[_];C[0]=_,C[1]=d[_]}x.sort(xp);for(let _=0;_<8;_++)_<p&&x[_][1]?(a[_][0]=x[_][0],a[_][1]=x[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(gp);let v=h.morphAttributes.position,m=h.morphAttributes.normal,f=0;for(let _=0;_<8;_++){let C=a[_],z=C[0],B=C[1];z!==Number.MAX_SAFE_INTEGER&&B?(v&&h.getAttribute("morphTarget"+_)!==v[z]&&h.setAttribute("morphTarget"+_,v[z]),m&&h.getAttribute("morphNormal"+_)!==m[z]&&h.setAttribute("morphNormal"+_,m[z]),s[_]=B,f+=B):(v&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let w=h.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",w),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function vp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Hr=class extends gn{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:bi,h!==bi&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bi&&(n=ti),n===void 0&&h===is&&(n=yi),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=c!==void 0?c:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Gl=new gn,Wl=new Hr(1,1);Wl.compareFunction=Bl;var Xl=new Nr,ql=new no,Yl=new zr,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),al=new Float32Array(4);function us(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nl[s];if(r===void 0&&(r=new Float32Array(s),nl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oa(i,t){let e=il[t];e===void 0&&(e=new Int32Array(t),il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function yp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Mp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function Sp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;al.set(n),i.uniformMatrix2fv(this.addr,!1,al),Oe(e,n)}}function Ep(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;rl.set(n),i.uniformMatrix3fv(this.addr,!1,rl),Oe(e,n)}}function Ap(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;sl.set(n),i.uniformMatrix4fv(this.addr,!1,sl),Oe(e,n)}}function Tp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Lp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ip(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Np(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Wl:Gl;e.setTexture2D(t||r,s)}function Op(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ql,s)}function Fp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yl,s)}function Bp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xl,s)}function zp(i){switch(i){case 5126:return yp;case 35664:return bp;case 35665:return Mp;case 35666:return Sp;case 35674:return wp;case 35675:return Ep;case 35676:return Ap;case 5124:case 35670:return Tp;case 35667:case 35671:return Cp;case 35668:case 35672:return Rp;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Ip;case 36295:return Dp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Op;case 35680:case 36300:case 36308:case 36293:return Fp;case 36289:case 36303:case 36311:case 36292:return Bp}}function kp(i,t){i.uniform1fv(this.addr,t)}function Vp(i,t){let e=us(t,this.size,2);i.uniform2fv(this.addr,e)}function Hp(i,t){let e=us(t,this.size,3);i.uniform3fv(this.addr,e)}function Gp(i,t){let e=us(t,this.size,4);i.uniform4fv(this.addr,e)}function Wp(i,t){let e=us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xp(i,t){let e=us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qp(i,t){let e=us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yp(i,t){i.uniform1iv(this.addr,t)}function Zp(i,t){i.uniform2iv(this.addr,t)}function Jp(i,t){i.uniform3iv(this.addr,t)}function $p(i,t){i.uniform4iv(this.addr,t)}function Kp(i,t){i.uniform1uiv(this.addr,t)}function jp(i,t){i.uniform2uiv(this.addr,t)}function Qp(i,t){i.uniform3uiv(this.addr,t)}function t0(i,t){i.uniform4uiv(this.addr,t)}function e0(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Gl,r[o])}function n0(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ql,r[o])}function i0(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yl,r[o])}function s0(i,t,e){let n=this.cache,s=t.length,r=oa(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xl,r[o])}function r0(i){switch(i){case 5126:return kp;case 35664:return Vp;case 35665:return Hp;case 35666:return Gp;case 35674:return Wp;case 35675:return Xp;case 35676:return qp;case 5124:case 35670:return Yp;case 35667:case 35671:return Zp;case 35668:case 35672:return Jp;case 35669:case 35673:return $p;case 5125:return Kp;case 36294:return jp;case 36295:return Qp;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}var ro=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zp(e.type)}},ao=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r0(e.type)}},oo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Va=/(\w+)(\])?(\[|\.)?/g;function ol(i,t){i.seq.push(t),i.map[t.id]=t}function a0(i,t,e){let n=i.name,s=n.length;for(Va.lastIndex=0;;){let r=Va.exec(n),o=Va.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ol(e,l===void 0?new ro(a,i,t):new ao(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new oo(a),ol(e,u)),e=u}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);a0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var o0=37297,c0=0;function l0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function h0(i){let t=me.getPrimaries(me.workingColorSpace),e=me.getPrimaries(i),n;switch(t===e?n="":t===Pr&&e===Rr?n="LinearDisplayP3ToLinearSRGB":t===Rr&&e===Pr&&(n="LinearSRGBToLinearDisplayP3"),i){case Gn:case aa:return[n,"LinearTransferOETF"];case Te:case zo:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ll(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+l0(i.getShaderSource(t),o)}else return s}function u0(i,t){let e=h0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function f0(i,t){let e;switch(t){case Rh:e="Linear";break;case Ph:e="Reinhard";break;case Lh:e="OptimizedCineon";break;case Ih:e="ACESFilmic";break;case Uh:e="AgX";break;case Dh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function d0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter($i).join(`
`)}function p0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter($i).join(`
`)}function m0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $i(i){return i!==""}function hl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ul(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var x0=/^[ \t]*#include +<([\w\d./]+)>/gm;function co(i){return i.replace(x0,v0)}var _0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function v0(i,t){let e=ie[t];if(e===void 0){let n=_0.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return co(e)}var y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(i){return i.replace(y0,b0)}function b0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dl(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function S0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function E0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fo:t="ENVMAP_BLENDING_MULTIPLY";break;case Th:t="ENVMAP_BLENDING_MIX";break;case Ch:t="ENVMAP_BLENDING_ADD";break}return t}function A0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function T0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=M0(e),l=S0(e),h=w0(e),u=E0(e),d=A0(e),p=e.isWebGL2?"":d0(e),x=p0(e),v=m0(r),m=s.createProgram(),f,w,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($i).join(`
`),f.length>0&&(f+=`
`),w=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter($i).join(`
`),w.length>0&&(w+=`
`)):(f=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($i).join(`
`),w=[p,dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ie.tonemapping_pars_fragment:"",e.toneMapping!==ii?f0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,u0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($i).join(`
`)),o=co(o),o=hl(o,e),o=ul(o,e),a=co(a),a=hl(a,e),a=ul(a,e),o=fl(o),a=fl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,f=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,w=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let C=_+f+o,z=_+w+a,B=cl(s,s.VERTEX_SHADER,C),k=cl(s,s.FRAGMENT_SHADER,z);s.attachShader(m,B),s.attachShader(m,k),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function Q(ut){if(i.debug.checkShaderErrors){let Mt=s.getProgramInfoLog(m).trim(),V=s.getShaderInfoLog(B).trim(),tt=s.getShaderInfoLog(k).trim(),at=!0,lt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,B,k);else{let pt=ll(s,B,"vertex"),ct=ll(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+Mt+`
`+pt+`
`+ct)}else Mt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Mt):(V===""||tt==="")&&(lt=!1);lt&&(ut.diagnostics={runnable:at,programLog:Mt,vertexShader:{log:V,prefix:f},fragmentShader:{log:tt,prefix:w}})}s.deleteShader(B),s.deleteShader(k),S=new ts(s,m),R=g0(s,m)}let S;this.getUniforms=function(){return S===void 0&&Q(this),S};let R;this.getAttributes=function(){return R===void 0&&Q(this),R};let K=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(m,o0)),K},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=B,this.fragmentShader=k,this}var C0=0,lo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ho(t),e.set(t,n)),n}},ho=class{constructor(t){this.id=C0++,this.code=t,this.usedTimes=0}};function R0(i,t,e,n,s,r,o){let a=new Ls,c=new lo,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return S===0?"uv":`uv${S}`}function m(S,R,K,ut,Mt){let V=ut.fog,tt=Mt.geometry,at=S.isMeshStandardMaterial?ut.environment:null,lt=(S.isMeshStandardMaterial?e:t).get(S.envMap||at),pt=lt&&lt.mapping===ra?lt.image.height:null,ct=x[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let _t=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,vt=_t!==void 0?_t.length:0,Lt=0;tt.morphAttributes.position!==void 0&&(Lt=1),tt.morphAttributes.normal!==void 0&&(Lt=2),tt.morphAttributes.color!==void 0&&(Lt=3);let ot,b,I,T;if(ct){let Ae=In[ct];ot=Ae.vertexShader,b=Ae.fragmentShader}else ot=S.vertexShader,b=S.fragmentShader,c.update(S),I=c.getVertexShaderID(S),T=c.getFragmentShaderID(S);let U=i.getRenderTarget(),G=Mt.isInstancedMesh===!0,et=Mt.isBatchedMesh===!0,Z=!!S.map,bt=!!S.matcap,L=!!lt,dt=!!S.aoMap,q=!!S.lightMap,xt=!!S.bumpMap,rt=!!S.normalMap,Ct=!!S.displacementMap,wt=!!S.emissiveMap,E=!!S.metalnessMap,M=!!S.roughnessMap,D=S.anisotropy>0,nt=S.clearcoat>0,X=S.iridescence>0,gt=S.sheen>0,Rt=S.transmission>0,At=D&&!!S.anisotropyMap,Nt=nt&&!!S.clearcoatMap,Ht=nt&&!!S.clearcoatNormalMap,Jt=nt&&!!S.clearcoatRoughnessMap,yt=X&&!!S.iridescenceMap,ee=X&&!!S.iridescenceThicknessMap,Kt=gt&&!!S.sheenColorMap,Zt=gt&&!!S.sheenRoughnessMap,Ot=!!S.specularMap,Ut=!!S.specularColorMap,$t=!!S.specularIntensityMap,jt=Rt&&!!S.transmissionMap,St=Rt&&!!S.thicknessMap,It=!!S.gradientMap,mt=!!S.alphaMap,O=S.alphaTest>0,ft=!!S.alphaHash,Et=!!S.extensions,zt=!!tt.attributes.uv1,kt=!!tt.attributes.uv2,ne=!!tt.attributes.uv3,Ft=ii;return S.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ft=i.toneMapping),{isWebGL2:h,shaderID:ct,shaderType:S.type,shaderName:S.name,vertexShader:ot,fragmentShader:b,defines:S.defines,customVertexShaderID:I,customFragmentShaderID:T,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:et,instancing:G,instancingColor:G&&Mt.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:U===null?i.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Gn,map:Z,matcap:bt,envMap:L,envMapMode:L&&lt.mapping,envMapCubeUVHeight:pt,aoMap:dt,lightMap:q,bumpMap:xt,normalMap:rt,displacementMap:d&&Ct,emissiveMap:wt,normalMapObjectSpace:rt&&S.normalMapType===qh,normalMapTangentSpace:rt&&S.normalMapType===Fl,metalnessMap:E,roughnessMap:M,anisotropy:D,anisotropyMap:At,clearcoat:nt,clearcoatMap:Nt,clearcoatNormalMap:Ht,clearcoatRoughnessMap:Jt,iridescence:X,iridescenceMap:yt,iridescenceThicknessMap:ee,sheen:gt,sheenColorMap:Kt,sheenRoughnessMap:Zt,specularMap:Ot,specularColorMap:Ut,specularIntensityMap:$t,transmission:Rt,transmissionMap:jt,thicknessMap:St,gradientMap:It,opaque:S.transparent===!1&&S.blending===ji,alphaMap:mt,alphaTest:O,alphaHash:ft,combine:S.combine,mapUv:Z&&v(S.map.channel),aoMapUv:dt&&v(S.aoMap.channel),lightMapUv:q&&v(S.lightMap.channel),bumpMapUv:xt&&v(S.bumpMap.channel),normalMapUv:rt&&v(S.normalMap.channel),displacementMapUv:Ct&&v(S.displacementMap.channel),emissiveMapUv:wt&&v(S.emissiveMap.channel),metalnessMapUv:E&&v(S.metalnessMap.channel),roughnessMapUv:M&&v(S.roughnessMap.channel),anisotropyMapUv:At&&v(S.anisotropyMap.channel),clearcoatMapUv:Nt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Ht&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Jt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&v(S.sheenRoughnessMap.channel),specularMapUv:Ot&&v(S.specularMap.channel),specularColorMapUv:Ut&&v(S.specularColorMap.channel),specularIntensityMapUv:$t&&v(S.specularIntensityMap.channel),transmissionMapUv:jt&&v(S.transmissionMap.channel),thicknessMapUv:St&&v(S.thicknessMap.channel),alphaMapUv:mt&&v(S.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&(rt||D),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,vertexUv1s:zt,vertexUv2s:kt,vertexUv3s:ne,pointsUvs:Mt.isPoints===!0&&!!tt.attributes.uv&&(Z||mt),fog:!!V,useFog:S.fog===!0,fogExp2:V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:Mt.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Z&&S.map.isVideoTexture===!0&&me.getTransfer(S.map.colorSpace)===be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Vn,flipSided:S.side===nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:Et&&S.extensions.derivatives===!0,extensionFragDepth:Et&&S.extensions.fragDepth===!0,extensionDrawBuffers:Et&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:Et&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Et&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function f(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let K in S.defines)R.push(K),R.push(S.defines[K]);return S.isRawShaderMaterial===!1&&(w(R,S),_(R,S),R.push(i.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function w(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function _(S,R){a.disableAll(),R.isWebGL2&&a.enable(0),R.supportsVertexTextures&&a.enable(1),R.instancing&&a.enable(2),R.instancingColor&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),S.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.skinning&&a.enable(4),R.morphTargets&&a.enable(5),R.morphNormals&&a.enable(6),R.morphColors&&a.enable(7),R.premultipliedAlpha&&a.enable(8),R.shadowMapEnabled&&a.enable(9),R.useLegacyLights&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function C(S){let R=x[S.type],K;if(R){let ut=In[R];K=xu.clone(ut.uniforms)}else K=S.uniforms;return K}function z(S,R){let K;for(let ut=0,Mt=l.length;ut<Mt;ut++){let V=l[ut];if(V.cacheKey===R){K=V,++K.usedTimes;break}}return K===void 0&&(K=new T0(i,R,S,r),l.push(K)),K}function B(S){if(--S.usedTimes===0){let R=l.indexOf(S);l[R]=l[l.length-1],l.pop(),S.destroy()}}function k(S){c.remove(S)}function Q(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:C,acquireProgram:z,releaseProgram:B,releaseShaderCache:k,programs:l,dispose:Q}}function P0(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function L0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ml(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,x,v,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function a(u,d,p,x,v,m){let f=o(u,d,p,x,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,x,v,m){let f=o(u,d,p,x,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||L0),n.length>1&&n.sort(d||pl),s.length>1&&s.sort(d||pl)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function I0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ml,i.set(n,[o])):s>=r.length?(o=new ml,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function D0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new re};break;case"SpotLight":e={position:new H,direction:new H,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function U0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var N0=0;function O0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F0(i,t){let e=new D0,n=U0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new H);let r=new H,o=new xe,a=new xe;function c(h,u){let d=0,p=0,x=0;for(let ut=0;ut<9;ut++)s.probe[ut].set(0,0,0);let v=0,m=0,f=0,w=0,_=0,C=0,z=0,B=0,k=0,Q=0,S=0;h.sort(O0);let R=u===!0?Math.PI:1;for(let ut=0,Mt=h.length;ut<Mt;ut++){let V=h[ut],tt=V.color,at=V.intensity,lt=V.distance,pt=V.shadow&&V.shadow.map?V.shadow.map.texture:null;if(V.isAmbientLight)d+=tt.r*at*R,p+=tt.g*at*R,x+=tt.b*at*R;else if(V.isLightProbe){for(let ct=0;ct<9;ct++)s.probe[ct].addScaledVector(V.sh.coefficients[ct],at);S++}else if(V.isDirectionalLight){let ct=e.get(V);if(ct.color.copy(V.color).multiplyScalar(V.intensity*R),V.castShadow){let _t=V.shadow,vt=n.get(V);vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,s.directionalShadow[v]=vt,s.directionalShadowMap[v]=pt,s.directionalShadowMatrix[v]=V.shadow.matrix,C++}s.directional[v]=ct,v++}else if(V.isSpotLight){let ct=e.get(V);ct.position.setFromMatrixPosition(V.matrixWorld),ct.color.copy(tt).multiplyScalar(at*R),ct.distance=lt,ct.coneCos=Math.cos(V.angle),ct.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ct.decay=V.decay,s.spot[f]=ct;let _t=V.shadow;if(V.map&&(s.spotLightMap[k]=V.map,k++,_t.updateMatrices(V),V.castShadow&&Q++),s.spotLightMatrix[f]=_t.matrix,V.castShadow){let vt=n.get(V);vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,s.spotShadow[f]=vt,s.spotShadowMap[f]=pt,B++}f++}else if(V.isRectAreaLight){let ct=e.get(V);ct.color.copy(tt).multiplyScalar(at),ct.halfWidth.set(V.width*.5,0,0),ct.halfHeight.set(0,V.height*.5,0),s.rectArea[w]=ct,w++}else if(V.isPointLight){let ct=e.get(V);if(ct.color.copy(V.color).multiplyScalar(V.intensity*R),ct.distance=V.distance,ct.decay=V.decay,V.castShadow){let _t=V.shadow,vt=n.get(V);vt.shadowBias=_t.bias,vt.shadowNormalBias=_t.normalBias,vt.shadowRadius=_t.radius,vt.shadowMapSize=_t.mapSize,vt.shadowCameraNear=_t.camera.near,vt.shadowCameraFar=_t.camera.far,s.pointShadow[m]=vt,s.pointShadowMap[m]=pt,s.pointShadowMatrix[m]=V.shadow.matrix,z++}s.point[m]=ct,m++}else if(V.isHemisphereLight){let ct=e.get(V);ct.skyColor.copy(V.color).multiplyScalar(at*R),ct.groundColor.copy(V.groundColor).multiplyScalar(at*R),s.hemi[_]=ct,_++}}w>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Dt.LTC_FLOAT_1,s.rectAreaLTC2=Dt.LTC_FLOAT_2):(s.rectAreaLTC1=Dt.LTC_HALF_1,s.rectAreaLTC2=Dt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Dt.LTC_FLOAT_1,s.rectAreaLTC2=Dt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Dt.LTC_HALF_1,s.rectAreaLTC2=Dt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=x;let K=s.hash;(K.directionalLength!==v||K.pointLength!==m||K.spotLength!==f||K.rectAreaLength!==w||K.hemiLength!==_||K.numDirectionalShadows!==C||K.numPointShadows!==z||K.numSpotShadows!==B||K.numSpotMaps!==k||K.numLightProbes!==S)&&(s.directional.length=v,s.spot.length=f,s.rectArea.length=w,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=C,s.directionalShadowMap.length=C,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=B,s.spotShadowMap.length=B,s.directionalShadowMatrix.length=C,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=B+k-Q,s.spotLightMap.length=k,s.numSpotLightShadowsWithMaps=Q,s.numLightProbes=S,K.directionalLength=v,K.pointLength=m,K.spotLength=f,K.rectAreaLength=w,K.hemiLength=_,K.numDirectionalShadows=C,K.numPointShadows=z,K.numSpotShadows=B,K.numSpotMaps=k,K.numLightProbes=S,s.version=N0++)}function l(h,u){let d=0,p=0,x=0,v=0,m=0,f=u.matrixWorldInverse;for(let w=0,_=h.length;w<_;w++){let C=h[w];if(C.isDirectionalLight){let z=s.directional[d];z.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(f),d++}else if(C.isSpotLight){let z=s.spot[x];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(f),z.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),z.direction.sub(r),z.direction.transformDirection(f),x++}else if(C.isRectAreaLight){let z=s.rectArea[v];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(f),a.identity(),o.copy(C.matrixWorld),o.premultiply(f),a.extractRotation(o),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),z.halfWidth.applyMatrix4(a),z.halfHeight.applyMatrix4(a),v++}else if(C.isPointLight){let z=s.point[p];z.position.setFromMatrixPosition(C.matrixWorld),z.position.applyMatrix4(f),p++}else if(C.isHemisphereLight){let z=s.hemi[m];z.direction.setFromMatrixPosition(C.matrixWorld),z.direction.transformDirection(f),m++}}}return{setup:c,setupView:l,state:s}}function gl(i,t){let e=new F0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function B0(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new gl(i,t),e.set(r,[c])):o>=a.length?(c=new gl(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var uo=class extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},z0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k0=`uniform sampler2D shadow_pass;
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
}`;function V0(i,t,e){let n=new Is,s=new Pt,r=new Pt,o=new ze,a=new uo({depthPacking:Xh}),c=new fo,l={},h=e.maxTextureSize,u={[ri]:nn,[nn]:ri,[Vn]:Vn},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:z0,fragmentShader:k0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Re;x.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let f=this.type;this.render=function(B,k,Q){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||B.length===0)return;let S=i.getRenderTarget(),R=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),ut=i.state;ut.setBlending(ni),ut.buffers.color.setClear(1,1,1,1),ut.buffers.depth.setTest(!0),ut.setScissorTest(!1);let Mt=f!==kn&&this.type===kn,V=f===kn&&this.type!==kn;for(let tt=0,at=B.length;tt<at;tt++){let lt=B[tt],pt=lt.shadow;if(pt===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(pt.autoUpdate===!1&&pt.needsUpdate===!1)continue;s.copy(pt.mapSize);let ct=pt.getFrameExtents();if(s.multiply(ct),r.copy(pt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,pt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,pt.mapSize.y=r.y)),pt.map===null||Mt===!0||V===!0){let vt=this.type!==kn?{minFilter:je,magFilter:je}:{};pt.map!==null&&pt.map.dispose(),pt.map=new Wn(s.x,s.y,vt),pt.map.texture.name=lt.name+".shadowMap",pt.camera.updateProjectionMatrix()}i.setRenderTarget(pt.map),i.clear();let _t=pt.getViewportCount();for(let vt=0;vt<_t;vt++){let Lt=pt.getViewport(vt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),ut.viewport(o),pt.updateMatrices(lt,vt),n=pt.getFrustum(),C(k,Q,pt.camera,lt,this.type)}pt.isPointLightShadow!==!0&&this.type===kn&&w(pt,Q),pt.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,R,K)};function w(B,k){let Q=t.update(v);d.defines.VSM_SAMPLES!==B.blurSamples&&(d.defines.VSM_SAMPLES=B.blurSamples,p.defines.VSM_SAMPLES=B.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=B.map.texture,d.uniforms.resolution.value=B.mapSize,d.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(k,null,Q,d,v,null),p.uniforms.shadow_pass.value=B.mapPass.texture,p.uniforms.resolution.value=B.mapSize,p.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(k,null,Q,p,v,null)}function _(B,k,Q,S){let R=null,K=Q.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(K!==void 0)R=K;else if(R=Q.isPointLight===!0?c:a,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){let ut=R.uuid,Mt=k.uuid,V=l[ut];V===void 0&&(V={},l[ut]=V);let tt=V[Mt];tt===void 0&&(tt=R.clone(),V[Mt]=tt,k.addEventListener("dispose",z)),R=tt}if(R.visible=k.visible,R.wireframe=k.wireframe,S===kn?R.side=k.shadowSide!==null?k.shadowSide:k.side:R.side=k.shadowSide!==null?k.shadowSide:u[k.side],R.alphaMap=k.alphaMap,R.alphaTest=k.alphaTest,R.map=k.map,R.clipShadows=k.clipShadows,R.clippingPlanes=k.clippingPlanes,R.clipIntersection=k.clipIntersection,R.displacementMap=k.displacementMap,R.displacementScale=k.displacementScale,R.displacementBias=k.displacementBias,R.wireframeLinewidth=k.wireframeLinewidth,R.linewidth=k.linewidth,Q.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let ut=i.properties.get(R);ut.light=Q}return R}function C(B,k,Q,S,R){if(B.visible===!1)return;if(B.layers.test(k.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&R===kn)&&(!B.frustumCulled||n.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,B.matrixWorld);let Mt=t.update(B),V=B.material;if(Array.isArray(V)){let tt=Mt.groups;for(let at=0,lt=tt.length;at<lt;at++){let pt=tt[at],ct=V[pt.materialIndex];if(ct&&ct.visible){let _t=_(B,ct,S,R);B.onBeforeShadow(i,B,k,Q,Mt,_t,pt),i.renderBufferDirect(Q,null,Mt,_t,B,pt),B.onAfterShadow(i,B,k,Q,Mt,_t,pt)}}}else if(V.visible){let tt=_(B,V,S,R);B.onBeforeShadow(i,B,k,Q,Mt,tt,null),i.renderBufferDirect(Q,null,Mt,tt,B,null),B.onAfterShadow(i,B,k,Q,Mt,tt,null)}}let ut=B.children;for(let Mt=0,V=ut.length;Mt<V;Mt++)C(ut[Mt],k,Q,S,R)}function z(B){B.target.removeEventListener("dispose",z);for(let Q in l){let S=l[Q],R=B.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function H0(i,t,e){let n=e.isWebGL2;function s(){let O=!1,ft=new ze,Et=null,zt=new ze(0,0,0,0);return{setMask:function(kt){Et!==kt&&!O&&(i.colorMask(kt,kt,kt,kt),Et=kt)},setLocked:function(kt){O=kt},setClear:function(kt,ne,Ft,Se,Ae){Ae===!0&&(kt*=Se,ne*=Se,Ft*=Se),ft.set(kt,ne,Ft,Se),zt.equals(ft)===!1&&(i.clearColor(kt,ne,Ft,Se),zt.copy(ft))},reset:function(){O=!1,Et=null,zt.set(-1,0,0,0)}}}function r(){let O=!1,ft=null,Et=null,zt=null;return{setTest:function(kt){kt?et(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(kt){ft!==kt&&!O&&(i.depthMask(kt),ft=kt)},setFunc:function(kt){if(Et!==kt){switch(kt){case yh:i.depthFunc(i.NEVER);break;case bh:i.depthFunc(i.ALWAYS);break;case Mh:i.depthFunc(i.LESS);break;case Er:i.depthFunc(i.LEQUAL);break;case Sh:i.depthFunc(i.EQUAL);break;case wh:i.depthFunc(i.GEQUAL);break;case Eh:i.depthFunc(i.GREATER);break;case Ah:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=kt}},setLocked:function(kt){O=kt},setClear:function(kt){zt!==kt&&(i.clearDepth(kt),zt=kt)},reset:function(){O=!1,ft=null,Et=null,zt=null}}}function o(){let O=!1,ft=null,Et=null,zt=null,kt=null,ne=null,Ft=null,Se=null,Ae=null;return{setTest:function(pe){O||(pe?et(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(pe){ft!==pe&&!O&&(i.stencilMask(pe),ft=pe)},setFunc:function(pe,ke,un){(Et!==pe||zt!==ke||kt!==un)&&(i.stencilFunc(pe,ke,un),Et=pe,zt=ke,kt=un)},setOp:function(pe,ke,un){(ne!==pe||Ft!==ke||Se!==un)&&(i.stencilOp(pe,ke,un),ne=pe,Ft=ke,Se=un)},setLocked:function(pe){O=pe},setClear:function(pe){Ae!==pe&&(i.clearStencil(pe),Ae=pe)},reset:function(){O=!1,ft=null,Et=null,zt=null,kt=null,ne=null,Ft=null,Se=null,Ae=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,u=new WeakMap,d={},p={},x=new WeakMap,v=[],m=null,f=!1,w=null,_=null,C=null,z=null,B=null,k=null,Q=null,S=new re(0,0,0),R=0,K=!1,ut=null,Mt=null,V=null,tt=null,at=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),pt=!1,ct=0,_t=i.getParameter(i.VERSION);_t.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(_t)[1]),pt=ct>=1):_t.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(_t)[1]),pt=ct>=2);let vt=null,Lt={},ot=i.getParameter(i.SCISSOR_BOX),b=i.getParameter(i.VIEWPORT),I=new ze().fromArray(ot),T=new ze().fromArray(b);function U(O,ft,Et,zt){let kt=new Uint8Array(4),ne=i.createTexture();i.bindTexture(O,ne),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<Et;Ft++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(ft,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,kt):i.texImage2D(ft+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,kt);return ne}let G={};G[i.TEXTURE_2D]=U(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=U(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(G[i.TEXTURE_2D_ARRAY]=U(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=U(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),et(i.DEPTH_TEST),c.setFunc(Er),wt(!1),E(Jo),et(i.CULL_FACE),rt(ni);function et(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function Z(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function bt(O,ft){return p[O]!==ft?(i.bindFramebuffer(O,ft),p[O]=ft,n&&(O===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=ft),O===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=ft)),!0):!1}function L(O,ft){let Et=v,zt=!1;if(O)if(Et=x.get(ft),Et===void 0&&(Et=[],x.set(ft,Et)),O.isWebGLMultipleRenderTargets){let kt=O.texture;if(Et.length!==kt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,Ft=kt.length;ne<Ft;ne++)Et[ne]=i.COLOR_ATTACHMENT0+ne;Et.length=kt.length,zt=!0}}else Et[0]!==i.COLOR_ATTACHMENT0&&(Et[0]=i.COLOR_ATTACHMENT0,zt=!0);else Et[0]!==i.BACK&&(Et[0]=i.BACK,zt=!0);zt&&(e.isWebGL2?i.drawBuffers(Et):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Et))}function dt(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let q={[_i]:i.FUNC_ADD,[rh]:i.FUNC_SUBTRACT,[ah]:i.FUNC_REVERSE_SUBTRACT};if(n)q[Qo]=i.MIN,q[tc]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(q[Qo]=O.MIN_EXT,q[tc]=O.MAX_EXT)}let xt={[oh]:i.ZERO,[ch]:i.ONE,[lh]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[mh]:i.SRC_ALPHA_SATURATE,[dh]:i.DST_COLOR,[uh]:i.DST_ALPHA,[hh]:i.ONE_MINUS_SRC_COLOR,[Ya]:i.ONE_MINUS_SRC_ALPHA,[ph]:i.ONE_MINUS_DST_COLOR,[fh]:i.ONE_MINUS_DST_ALPHA,[gh]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[_h]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(O,ft,Et,zt,kt,ne,Ft,Se,Ae,pe){if(O===ni){f===!0&&(Z(i.BLEND),f=!1);return}if(f===!1&&(et(i.BLEND),f=!0),O!==sh){if(O!==w||pe!==K){if((_!==_i||B!==_i)&&(i.blendEquation(i.FUNC_ADD),_=_i,B=_i),pe)switch(O){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}C=null,z=null,k=null,Q=null,S.set(0,0,0),R=0,w=O,K=pe}return}kt=kt||ft,ne=ne||Et,Ft=Ft||zt,(ft!==_||kt!==B)&&(i.blendEquationSeparate(q[ft],q[kt]),_=ft,B=kt),(Et!==C||zt!==z||ne!==k||Ft!==Q)&&(i.blendFuncSeparate(xt[Et],xt[zt],xt[ne],xt[Ft]),C=Et,z=zt,k=ne,Q=Ft),(Se.equals(S)===!1||Ae!==R)&&(i.blendColor(Se.r,Se.g,Se.b,Ae),S.copy(Se),R=Ae),w=O,K=!1}function Ct(O,ft){O.side===Vn?Z(i.CULL_FACE):et(i.CULL_FACE);let Et=O.side===nn;ft&&(Et=!Et),wt(Et),O.blending===ji&&O.transparent===!1?rt(ni):rt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),a.setMask(O.colorWrite);let zt=O.stencilWrite;l.setTest(zt),zt&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),D(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(O){ut!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),ut=O)}function E(O){O!==eh?(et(i.CULL_FACE),O!==Mt&&(O===Jo?i.cullFace(i.BACK):O===nh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),Mt=O}function M(O){O!==V&&(pt&&i.lineWidth(O),V=O)}function D(O,ft,Et){O?(et(i.POLYGON_OFFSET_FILL),(tt!==ft||at!==Et)&&(i.polygonOffset(ft,Et),tt=ft,at=Et)):Z(i.POLYGON_OFFSET_FILL)}function nt(O){O?et(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function X(O){O===void 0&&(O=i.TEXTURE0+lt-1),vt!==O&&(i.activeTexture(O),vt=O)}function gt(O,ft,Et){Et===void 0&&(vt===null?Et=i.TEXTURE0+lt-1:Et=vt);let zt=Lt[Et];zt===void 0&&(zt={type:void 0,texture:void 0},Lt[Et]=zt),(zt.type!==O||zt.texture!==ft)&&(vt!==Et&&(i.activeTexture(Et),vt=Et),i.bindTexture(O,ft||G[O]),zt.type=O,zt.texture=ft)}function Rt(){let O=Lt[vt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function At(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $t(O){I.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),I.copy(O))}function jt(O){T.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),T.copy(O))}function St(O,ft){let Et=u.get(ft);Et===void 0&&(Et=new WeakMap,u.set(ft,Et));let zt=Et.get(O);zt===void 0&&(zt=i.getUniformBlockIndex(ft,O.name),Et.set(O,zt))}function It(O,ft){let zt=u.get(ft).get(O);h.get(ft)!==zt&&(i.uniformBlockBinding(ft,zt,O.__bindingPointIndex),h.set(ft,zt))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},vt=null,Lt={},p={},x=new WeakMap,v=[],m=null,f=!1,w=null,_=null,C=null,z=null,B=null,k=null,Q=null,S=new re(0,0,0),R=0,K=!1,ut=null,Mt=null,V=null,tt=null,at=null,I.set(0,0,i.canvas.width,i.canvas.height),T.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:et,disable:Z,bindFramebuffer:bt,drawBuffers:L,useProgram:dt,setBlending:rt,setMaterial:Ct,setFlipSided:wt,setCullFace:E,setLineWidth:M,setPolygonOffset:D,setScissorTest:nt,activeTexture:X,bindTexture:gt,unbindTexture:Rt,compressedTexImage2D:At,compressedTexImage3D:Nt,texImage2D:Ot,texImage3D:Ut,updateUBOMapping:St,uniformBlockBinding:It,texStorage2D:Kt,texStorage3D:Zt,texSubImage2D:Ht,texSubImage3D:Jt,compressedTexSubImage2D:yt,compressedTexSubImage3D:ee,scissor:$t,viewport:jt,reset:mt}}function G0(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return p?new OffscreenCanvas(E,M):Ir("canvas")}function v(E,M,D,nt){let X=1;if((E.width>nt||E.height>nt)&&(X=nt/Math.max(E.width,E.height)),X<1||M===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let gt=M?to:Math.floor,Rt=gt(X*E.width),At=gt(X*E.height);u===void 0&&(u=x(Rt,At));let Nt=D?x(Rt,At):u;return Nt.width=Rt,Nt.height=At,Nt.getContext("2d").drawImage(E,0,0,Rt,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Rt+"x"+At+")."),Nt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function m(E){return Dc(E.width)&&Dc(E.height)}function f(E){return a?!1:E.wrapS!==Sn||E.wrapT!==Sn||E.minFilter!==je&&E.minFilter!==pn}function w(E,M){return E.generateMipmaps&&M&&E.minFilter!==je&&E.minFilter!==pn}function _(E){i.generateMipmap(E)}function C(E,M,D,nt,X=!1){if(a===!1)return M;if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let gt=M;if(M===i.RED&&(D===i.FLOAT&&(gt=i.R32F),D===i.HALF_FLOAT&&(gt=i.R16F),D===i.UNSIGNED_BYTE&&(gt=i.R8)),M===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(gt=i.R8UI),D===i.UNSIGNED_SHORT&&(gt=i.R16UI),D===i.UNSIGNED_INT&&(gt=i.R32UI),D===i.BYTE&&(gt=i.R8I),D===i.SHORT&&(gt=i.R16I),D===i.INT&&(gt=i.R32I)),M===i.RG&&(D===i.FLOAT&&(gt=i.RG32F),D===i.HALF_FLOAT&&(gt=i.RG16F),D===i.UNSIGNED_BYTE&&(gt=i.RG8)),M===i.RGBA){let Rt=X?Cr:me.getTransfer(nt);D===i.FLOAT&&(gt=i.RGBA32F),D===i.HALF_FLOAT&&(gt=i.RGBA16F),D===i.UNSIGNED_BYTE&&(gt=Rt===be?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function z(E,M,D){return w(E,D)===!0||E.isFramebufferTexture&&E.minFilter!==je&&E.minFilter!==pn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function B(E){return E===je||E===ec||E===ua?i.NEAREST:i.LINEAR}function k(E){let M=E.target;M.removeEventListener("dispose",k),S(M),M.isVideoTexture&&h.delete(M)}function Q(E){let M=E.target;M.removeEventListener("dispose",Q),K(M)}function S(E){let M=n.get(E);if(M.__webglInit===void 0)return;let D=E.source,nt=d.get(D);if(nt){let X=nt[M.__cacheKey];X.usedTimes--,X.usedTimes===0&&R(E),Object.keys(nt).length===0&&d.delete(D)}n.remove(E)}function R(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let D=E.source,nt=d.get(D);delete nt[M.__cacheKey],o.memory.textures--}function K(E){let M=E.texture,D=n.get(E),nt=n.get(M);if(nt.__webglTexture!==void 0&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(D.__webglFramebuffer[X]))for(let gt=0;gt<D.__webglFramebuffer[X].length;gt++)i.deleteFramebuffer(D.__webglFramebuffer[X][gt]);else i.deleteFramebuffer(D.__webglFramebuffer[X]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[X])}else{if(Array.isArray(D.__webglFramebuffer))for(let X=0;X<D.__webglFramebuffer.length;X++)i.deleteFramebuffer(D.__webglFramebuffer[X]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let X=0;X<D.__webglColorRenderbuffer.length;X++)D.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[X]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let X=0,gt=M.length;X<gt;X++){let Rt=n.get(M[X]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),o.memory.textures--),n.remove(M[X])}n.remove(M),n.remove(E)}let ut=0;function Mt(){ut=0}function V(){let E=ut;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),ut+=1,E}function tt(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function at(E,M){let D=n.get(E);if(E.isVideoTexture&&Ct(E),E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){let nt=E.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{I(D,E,M);return}}e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+M)}function lt(E,M){let D=n.get(E);if(E.version>0&&D.__version!==E.version){I(D,E,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+M)}function pt(E,M){let D=n.get(E);if(E.version>0&&D.__version!==E.version){I(D,E,M);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+M)}function ct(E,M){let D=n.get(E);if(E.version>0&&D.__version!==E.version){T(D,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+M)}let _t={[$a]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},vt={[je]:i.NEAREST,[ec]:i.NEAREST_MIPMAP_NEAREST,[ua]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Nh]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},Lt={[Yh]:i.NEVER,[Qh]:i.ALWAYS,[Zh]:i.LESS,[Bl]:i.LEQUAL,[Jh]:i.EQUAL,[jh]:i.GEQUAL,[$h]:i.GREATER,[Kh]:i.NOTEQUAL};function ot(E,M,D){if(D?(i.texParameteri(E,i.TEXTURE_WRAP_S,_t[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,_t[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,_t[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,vt[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,vt[M.minFilter])):(i.texParameteri(E,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(E,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(M.wrapS!==Sn||M.wrapT!==Sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(E,i.TEXTURE_MAG_FILTER,B(M.magFilter)),i.texParameteri(E,i.TEXTURE_MIN_FILTER,B(M.minFilter)),M.minFilter!==je&&M.minFilter!==pn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let nt=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===je||M.minFilter!==ua&&M.minFilter!==Cs||M.type===ei&&t.has("OES_texture_float_linear")===!1||a===!1&&M.type===Rs&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(i.texParameterf(E,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function b(E,M){let D=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",k));let nt=M.source,X=d.get(nt);X===void 0&&(X={},d.set(nt,X));let gt=tt(M);if(gt!==E.__cacheKey){X[gt]===void 0&&(X[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),X[gt].usedTimes++;let Rt=X[E.__cacheKey];Rt!==void 0&&(X[E.__cacheKey].usedTimes--,Rt.usedTimes===0&&R(M)),E.__cacheKey=gt,E.__webglTexture=X[gt].texture}return D}function I(E,M,D){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let X=b(E,M),gt=M.source;e.bindTexture(nt,E.__webglTexture,i.TEXTURE0+D);let Rt=n.get(gt);if(gt.version!==Rt.__version||X===!0){e.activeTexture(i.TEXTURE0+D);let At=me.getPrimaries(me.workingColorSpace),Nt=M.colorSpace===mn?null:me.getPrimaries(M.colorSpace),Ht=M.colorSpace===mn||At===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let Jt=f(M)&&m(M.image)===!1,yt=v(M.image,Jt,!1,s.maxTextureSize);yt=wt(M,yt);let ee=m(yt)||a,Kt=r.convert(M.format,M.colorSpace),Zt=r.convert(M.type),Ot=C(M.internalFormat,Kt,Zt,M.colorSpace,M.isVideoTexture);ot(nt,M,ee);let Ut,$t=M.mipmaps,jt=a&&M.isVideoTexture!==!0&&Ot!==Nl,St=Rt.__version===void 0||X===!0,It=z(M,yt,ee);if(M.isDepthTexture)Ot=i.DEPTH_COMPONENT,a?M.type===ei?Ot=i.DEPTH_COMPONENT32F:M.type===ti?Ot=i.DEPTH_COMPONENT24:M.type===yi?Ot=i.DEPTH24_STENCIL8:Ot=i.DEPTH_COMPONENT16:M.type===ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===bi&&Ot===i.DEPTH_COMPONENT&&M.type!==Bo&&M.type!==ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=ti,Zt=r.convert(M.type)),M.format===is&&Ot===i.DEPTH_COMPONENT&&(Ot=i.DEPTH_STENCIL,M.type!==yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=yi,Zt=r.convert(M.type))),St&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Ot,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,yt.width,yt.height,0,Kt,Zt,null));else if(M.isDataTexture)if($t.length>0&&ee){jt&&St&&e.texStorage2D(i.TEXTURE_2D,It,Ot,$t[0].width,$t[0].height);for(let mt=0,O=$t.length;mt<O;mt++)Ut=$t[mt],jt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Ut.width,Ut.height,Kt,Zt,Ut.data):e.texImage2D(i.TEXTURE_2D,mt,Ot,Ut.width,Ut.height,0,Kt,Zt,Ut.data);M.generateMipmaps=!1}else jt?(St&&e.texStorage2D(i.TEXTURE_2D,It,Ot,yt.width,yt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Kt,Zt,yt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,yt.width,yt.height,0,Kt,Zt,yt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){jt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ot,$t[0].width,$t[0].height,yt.depth);for(let mt=0,O=$t.length;mt<O;mt++)Ut=$t[mt],M.format!==wn?Kt!==null?jt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,Ut.width,Ut.height,yt.depth,Kt,Ut.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,Ot,Ut.width,Ut.height,yt.depth,0,Ut.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,Ut.width,Ut.height,yt.depth,Kt,Zt,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,Ot,Ut.width,Ut.height,yt.depth,0,Kt,Zt,Ut.data)}else{jt&&St&&e.texStorage2D(i.TEXTURE_2D,It,Ot,$t[0].width,$t[0].height);for(let mt=0,O=$t.length;mt<O;mt++)Ut=$t[mt],M.format!==wn?Kt!==null?jt?e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,Ut.width,Ut.height,Kt,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,Ot,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Ut.width,Ut.height,Kt,Zt,Ut.data):e.texImage2D(i.TEXTURE_2D,mt,Ot,Ut.width,Ut.height,0,Kt,Zt,Ut.data)}else if(M.isDataArrayTexture)jt?(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,Ot,yt.width,yt.height,yt.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Kt,Zt,yt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,yt.width,yt.height,yt.depth,0,Kt,Zt,yt.data);else if(M.isData3DTexture)jt?(St&&e.texStorage3D(i.TEXTURE_3D,It,Ot,yt.width,yt.height,yt.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Kt,Zt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,yt.width,yt.height,yt.depth,0,Kt,Zt,yt.data);else if(M.isFramebufferTexture){if(St)if(jt)e.texStorage2D(i.TEXTURE_2D,It,Ot,yt.width,yt.height);else{let mt=yt.width,O=yt.height;for(let ft=0;ft<It;ft++)e.texImage2D(i.TEXTURE_2D,ft,Ot,mt,O,0,Kt,Zt,null),mt>>=1,O>>=1}}else if($t.length>0&&ee){jt&&St&&e.texStorage2D(i.TEXTURE_2D,It,Ot,$t[0].width,$t[0].height);for(let mt=0,O=$t.length;mt<O;mt++)Ut=$t[mt],jt?e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Kt,Zt,Ut):e.texImage2D(i.TEXTURE_2D,mt,Ot,Kt,Zt,Ut);M.generateMipmaps=!1}else jt?(St&&e.texStorage2D(i.TEXTURE_2D,It,Ot,yt.width,yt.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,Zt,yt)):e.texImage2D(i.TEXTURE_2D,0,Ot,Kt,Zt,yt);w(M,ee)&&_(nt),Rt.__version=gt.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function T(E,M,D){if(M.image.length!==6)return;let nt=b(E,M),X=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+D);let gt=n.get(X);if(X.version!==gt.__version||nt===!0){e.activeTexture(i.TEXTURE0+D);let Rt=me.getPrimaries(me.workingColorSpace),At=M.colorSpace===mn?null:me.getPrimaries(M.colorSpace),Nt=M.colorSpace===mn||Rt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Ht=M.isCompressedTexture||M.image[0].isCompressedTexture,Jt=M.image[0]&&M.image[0].isDataTexture,yt=[];for(let mt=0;mt<6;mt++)!Ht&&!Jt?yt[mt]=v(M.image[mt],!1,!0,s.maxCubemapSize):yt[mt]=Jt?M.image[mt].image:M.image[mt],yt[mt]=wt(M,yt[mt]);let ee=yt[0],Kt=m(ee)||a,Zt=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),Ut=C(M.internalFormat,Zt,Ot,M.colorSpace),$t=a&&M.isVideoTexture!==!0,jt=gt.__version===void 0||nt===!0,St=z(M,ee,Kt);ot(i.TEXTURE_CUBE_MAP,M,Kt);let It;if(Ht){$t&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Ut,ee.width,ee.height);for(let mt=0;mt<6;mt++){It=yt[mt].mipmaps;for(let O=0;O<It.length;O++){let ft=It[O];M.format!==wn?Zt!==null?$t?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,O,0,0,ft.width,ft.height,Zt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,O,Ut,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,O,0,0,ft.width,ft.height,Zt,Ot,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,O,Ut,ft.width,ft.height,0,Zt,Ot,ft.data)}}}else{It=M.mipmaps,$t&&jt&&(It.length>0&&St++,e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Ut,yt[0].width,yt[0].height));for(let mt=0;mt<6;mt++)if(Jt){$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,yt[mt].width,yt[mt].height,Zt,Ot,yt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Ut,yt[mt].width,yt[mt].height,0,Zt,Ot,yt[mt].data);for(let O=0;O<It.length;O++){let Et=It[O].image[mt].image;$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,O+1,0,0,Et.width,Et.height,Zt,Ot,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,O+1,Ut,Et.width,Et.height,0,Zt,Ot,Et.data)}}else{$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Zt,Ot,yt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Ut,Zt,Ot,yt[mt]);for(let O=0;O<It.length;O++){let ft=It[O];$t?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,O+1,0,0,Zt,Ot,ft.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,O+1,Ut,Zt,Ot,ft.image[mt])}}}w(M,Kt)&&_(i.TEXTURE_CUBE_MAP),gt.__version=X.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function U(E,M,D,nt,X,gt){let Rt=r.convert(D.format,D.colorSpace),At=r.convert(D.type),Nt=C(D.internalFormat,Rt,At,D.colorSpace);if(!n.get(M).__hasExternalTextures){let Jt=Math.max(1,M.width>>gt),yt=Math.max(1,M.height>>gt);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,gt,Nt,Jt,yt,M.depth,0,Rt,At,null):e.texImage2D(X,gt,Nt,Jt,yt,0,Rt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),rt(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,X,n.get(D).__webglTexture,0,xt(M)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,X,n.get(D).__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(E,M,D){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer&&!M.stencilBuffer){let nt=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(D||rt(M)){let X=M.depthTexture;X&&X.isDepthTexture&&(X.type===ei?nt=i.DEPTH_COMPONENT32F:X.type===ti&&(nt=i.DEPTH_COMPONENT24));let gt=xt(M);rt(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,nt,M.width,M.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,nt,M.width,M.height)}else i.renderbufferStorage(i.RENDERBUFFER,nt,M.width,M.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,E)}else if(M.depthBuffer&&M.stencilBuffer){let nt=xt(M);D&&rt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,i.DEPTH24_STENCIL8,M.width,M.height):rt(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,i.DEPTH24_STENCIL8,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,E)}else{let nt=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let X=0;X<nt.length;X++){let gt=nt[X],Rt=r.convert(gt.format,gt.colorSpace),At=r.convert(gt.type),Nt=C(gt.internalFormat,Rt,At,gt.colorSpace),Ht=xt(M);D&&rt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Nt,M.width,M.height):rt(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,Nt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),at(M.depthTexture,0);let nt=n.get(M.depthTexture).__webglTexture,X=xt(M);if(M.depthTexture.format===bi)rt(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(M.depthTexture.format===is)rt(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Z(E){let M=n.get(E),D=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");et(M.__webglFramebuffer,E)}else if(D){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]=i.createRenderbuffer(),G(M.__webglDepthbuffer[nt],E,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=i.createRenderbuffer(),G(M.__webglDepthbuffer,E,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(E,M,D){let nt=n.get(E);M!==void 0&&U(nt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Z(E)}function L(E){let M=E.texture,D=n.get(E),nt=n.get(M);E.addEventListener("dispose",Q),E.isWebGLMultipleRenderTargets!==!0&&(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,o.memory.textures++);let X=E.isWebGLCubeRenderTarget===!0,gt=E.isWebGLMultipleRenderTargets===!0,Rt=m(E)||a;if(X){D.__webglFramebuffer=[];for(let At=0;At<6;At++)if(a&&M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer[At]=[];for(let Nt=0;Nt<M.mipmaps.length;Nt++)D.__webglFramebuffer[At][Nt]=i.createFramebuffer()}else D.__webglFramebuffer[At]=i.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){D.__webglFramebuffer=[];for(let At=0;At<M.mipmaps.length;At++)D.__webglFramebuffer[At]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(gt)if(s.drawBuffers){let At=E.texture;for(let Nt=0,Ht=At.length;Nt<Ht;Nt++){let Jt=n.get(At[Nt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&E.samples>0&&rt(E)===!1){let At=gt?M:[M];D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let Nt=0;Nt<At.length;Nt++){let Ht=At[Nt];D.__webglColorRenderbuffer[Nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[Nt]);let Jt=r.convert(Ht.format,Ht.colorSpace),yt=r.convert(Ht.type),ee=C(Ht.internalFormat,Jt,yt,Ht.colorSpace,E.isXRRenderTarget===!0),Kt=xt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,ee,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,D.__webglColorRenderbuffer[Nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),G(D.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),ot(i.TEXTURE_CUBE_MAP,M,Rt);for(let At=0;At<6;At++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let Nt=0;Nt<M.mipmaps.length;Nt++)U(D.__webglFramebuffer[At][Nt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Nt);else U(D.__webglFramebuffer[At],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);w(M,Rt)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){let At=E.texture;for(let Nt=0,Ht=At.length;Nt<Ht;Nt++){let Jt=At[Nt],yt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),ot(i.TEXTURE_2D,Jt,Rt),U(D.__webglFramebuffer,E,Jt,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,0),w(Jt,Rt)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(a?At=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(At,nt.__webglTexture),ot(At,M,Rt),a&&M.mipmaps&&M.mipmaps.length>0)for(let Nt=0;Nt<M.mipmaps.length;Nt++)U(D.__webglFramebuffer[Nt],E,M,i.COLOR_ATTACHMENT0,At,Nt);else U(D.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,At,0);w(M,Rt)&&_(At),e.unbindTexture()}E.depthBuffer&&Z(E)}function dt(E){let M=m(E)||a,D=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let nt=0,X=D.length;nt<X;nt++){let gt=D[nt];if(w(gt,M)){let Rt=E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,At=n.get(gt).__webglTexture;e.bindTexture(Rt,At),_(Rt),e.unbindTexture()}}}function q(E){if(a&&E.samples>0&&rt(E)===!1){let M=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],D=E.width,nt=E.height,X=i.COLOR_BUFFER_BIT,gt=[],Rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),Nt=E.isWebGLMultipleRenderTargets===!0;if(Nt)for(let Ht=0;Ht<M.length;Ht++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ht=0;Ht<M.length;Ht++){gt.push(i.COLOR_ATTACHMENT0+Ht),E.depthBuffer&&gt.push(Rt);let Jt=At.__ignoreDepthValues!==void 0?At.__ignoreDepthValues:!1;if(Jt===!1&&(E.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),Nt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ht]),Jt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Rt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Rt])),Nt){let yt=n.get(M[Ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,D,nt,0,0,D,nt,X,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Nt)for(let Ht=0;Ht<M.length;Ht++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ht]);let Jt=n.get(M[Ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ht,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}}function xt(E){return Math.min(s.maxSamples,E.samples)}function rt(E){let M=n.get(E);return a&&E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ct(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function wt(E,M){let D=E.colorSpace,nt=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===ja||D!==Gn&&D!==mn&&(me.getTransfer(D)===be?a===!1?t.has("EXT_sRGB")===!0&&nt===wn?(E.format=ja,E.minFilter=pn,E.generateMipmaps=!1):M=Dr.sRGBToLinear(M):(nt!==wn||X!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),M}this.allocateTextureUnit=V,this.resetTextureUnits=Mt,this.setTexture2D=at,this.setTexture2DArray=lt,this.setTexture3D=pt,this.setTextureCube=ct,this.rebindTextures=bt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=U,this.useMultisampledRTT=rt}function W0(i,t,e){let n=e.isWebGL2;function s(r,o=mn){let a,c=me.getTransfer(o);if(r===si)return i.UNSIGNED_BYTE;if(r===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Oh)return i.BYTE;if(r===Fh)return i.SHORT;if(r===Bo)return i.UNSIGNED_SHORT;if(r===Rl)return i.INT;if(r===ti)return i.UNSIGNED_INT;if(r===ei)return i.FLOAT;if(r===Rs)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Bh)return i.ALPHA;if(r===wn)return i.RGBA;if(r===zh)return i.LUMINANCE;if(r===kh)return i.LUMINANCE_ALPHA;if(r===bi)return i.DEPTH_COMPONENT;if(r===is)return i.DEPTH_STENCIL;if(r===ja)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Vh)return i.RED;if(r===Il)return i.RED_INTEGER;if(r===Hh)return i.RG;if(r===Dl)return i.RG_INTEGER;if(r===Ul)return i.RGBA_INTEGER;if(r===fa||r===da||r===pa||r===ma)if(c===be)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===fa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ma)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===fa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===da)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===pa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ma)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===nc||r===ic||r===sc||r===rc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===nc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ic)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===sc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===rc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Nl)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ac||r===oc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===ac)return c===be?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===oc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===cc||r===lc||r===hc||r===uc||r===fc||r===dc||r===pc||r===mc||r===gc||r===xc||r===_c||r===vc||r===yc||r===bc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===cc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===lc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===hc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===uc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===fc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===pc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===mc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===gc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===xc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===_c)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===vc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===yc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===bc)return c===be?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ga||r===Mc||r===Sc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ga)return c===be?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Mc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Gh||r===wc||r===Ec||r===Ac)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ga)return a.COMPRESSED_RED_RGTC1_EXT;if(r===wc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ec)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ac)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===yi?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var po=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},X0={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mo=class extends ai{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,x=null,v=e.getContextAttributes(),m=null,f=null,w=[],_=[],C=new Pt,z=null,B=new Qe;B.layers.enable(1),B.viewport=new ze;let k=new Qe;k.layers.enable(2),k.viewport=new ze;let Q=[B,k],S=new po;S.layers.enable(1),S.layers.enable(2);let R=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let b=w[ot];return b===void 0&&(b=new ws,w[ot]=b),b.getTargetRaySpace()},this.getControllerGrip=function(ot){let b=w[ot];return b===void 0&&(b=new ws,w[ot]=b),b.getGripSpace()},this.getHand=function(ot){let b=w[ot];return b===void 0&&(b=new ws,w[ot]=b),b.getHandSpace()};function ut(ot){let b=_.indexOf(ot.inputSource);if(b===-1)return;let I=w[b];I!==void 0&&(I.update(ot.inputSource,ot.frame,l||o),I.dispatchEvent({type:ot.type,data:ot.inputSource}))}function Mt(){s.removeEventListener("select",ut),s.removeEventListener("selectstart",ut),s.removeEventListener("selectend",ut),s.removeEventListener("squeeze",ut),s.removeEventListener("squeezestart",ut),s.removeEventListener("squeezeend",ut),s.removeEventListener("end",Mt),s.removeEventListener("inputsourceschange",V);for(let ot=0;ot<w.length;ot++){let b=_[ot];b!==null&&(_[ot]=null,w[ot].disconnect(b))}R=null,K=null,t.setRenderTarget(m),p=null,d=null,u=null,s=null,f=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(z),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",ut),s.addEventListener("selectstart",ut),s.addEventListener("selectend",ut),s.addEventListener("squeeze",ut),s.addEventListener("squeezestart",ut),s.addEventListener("squeezeend",ut),s.addEventListener("end",Mt),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),z=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let b={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,b),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new Wn(p.framebufferWidth,p.framebufferHeight,{format:wn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let b=null,I=null,T=null;v.depth&&(T=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,b=v.stencil?is:bi,I=v.stencil?yi:ti);let U={colorFormat:e.RGBA8,depthFormat:T,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(U),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),f=new Wn(d.textureWidth,d.textureHeight,{format:wn,type:si,depthTexture:new Hr(d.textureWidth,d.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,b),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let G=t.properties.get(f);G.__ignoreDepthValues=d.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function V(ot){for(let b=0;b<ot.removed.length;b++){let I=ot.removed[b],T=_.indexOf(I);T>=0&&(_[T]=null,w[T].disconnect(I))}for(let b=0;b<ot.added.length;b++){let I=ot.added[b],T=_.indexOf(I);if(T===-1){for(let G=0;G<w.length;G++)if(G>=_.length){_.push(I),T=G;break}else if(_[G]===null){_[G]=I,T=G;break}if(T===-1)break}let U=w[T];U&&U.connect(I)}}let tt=new H,at=new H;function lt(ot,b,I){tt.setFromMatrixPosition(b.matrixWorld),at.setFromMatrixPosition(I.matrixWorld);let T=tt.distanceTo(at),U=b.projectionMatrix.elements,G=I.projectionMatrix.elements,et=U[14]/(U[10]-1),Z=U[14]/(U[10]+1),bt=(U[9]+1)/U[5],L=(U[9]-1)/U[5],dt=(U[8]-1)/U[0],q=(G[8]+1)/G[0],xt=et*dt,rt=et*q,Ct=T/(-dt+q),wt=Ct*-dt;b.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(wt),ot.translateZ(Ct),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert();let E=et+Ct,M=Z+Ct,D=xt-wt,nt=rt+(T-wt),X=bt*Z/M*E,gt=L*Z/M*E;ot.projectionMatrix.makePerspective(D,nt,X,gt,E,M),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}function pt(ot,b){b===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(b.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;S.near=k.near=B.near=ot.near,S.far=k.far=B.far=ot.far,(R!==S.near||K!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,K=S.far);let b=ot.parent,I=S.cameras;pt(S,b);for(let T=0;T<I.length;T++)pt(I[T],b);I.length===2?lt(S,B,k):S.projectionMatrix.copy(B.projectionMatrix),ct(ot,S,b)};function ct(ot,b,I){I===null?ot.matrix.copy(b.matrixWorld):(ot.matrix.copy(I.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(b.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(b.projectionMatrix),ot.projectionMatrixInverse.copy(b.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=Qa*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ot){c=ot,d!==null&&(d.fixedFoveation=ot),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ot)};let _t=null;function vt(ot,b){if(h=b.getViewerPose(l||o),x=b,h!==null){let I=h.views;p!==null&&(t.setRenderTargetFramebuffer(f,p.framebuffer),t.setRenderTarget(f));let T=!1;I.length!==S.cameras.length&&(S.cameras.length=0,T=!0);for(let U=0;U<I.length;U++){let G=I[U],et=null;if(p!==null)et=p.getViewport(G);else{let bt=u.getViewSubImage(d,G);et=bt.viewport,U===0&&(t.setRenderTargetTextures(f,bt.colorTexture,d.ignoreDepthValues?void 0:bt.depthStencilTexture),t.setRenderTarget(f))}let Z=Q[U];Z===void 0&&(Z=new Qe,Z.layers.enable(U),Z.viewport=new ze,Q[U]=Z),Z.matrix.fromArray(G.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(G.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(et.x,et.y,et.width,et.height),U===0&&(S.matrix.copy(Z.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),T===!0&&S.cameras.push(Z)}}for(let I=0;I<w.length;I++){let T=_[I],U=w[I];T!==null&&U!==void 0&&U.update(T,b,l||o)}_t&&_t(ot,b),b.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:b}),x=null}let Lt=new Hl;Lt.setAnimationLoop(vt),this.setAnimationLoop=function(ot){_t=ot},this.dispose=function(){}}};function q0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Vl(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,_,C){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,C)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,_):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===nn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===nn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f).envMap;if(w&&(m.envMap.value=w,m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap){m.lightMap.value=f.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=f.lightMapIntensity*_,e(f.lightMap,m.lightMapTransform)}f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=_*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),t.get(f).envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===nn&&m.clearcoatNormalScale.value.negate())),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Y0(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,_){let C=_.program;n.uniformBlockBinding(w,C)}function l(w,_){let C=s[w.id];C===void 0&&(x(w),C=h(w),s[w.id]=C,w.addEventListener("dispose",m));let z=_.program;n.updateUBOMapping(w,z);let B=t.render.frame;r[w.id]!==B&&(d(w),r[w.id]=B)}function h(w){let _=u();w.__bindingPointIndex=_;let C=i.createBuffer(),z=w.__size,B=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,z,B),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,C),C}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let _=s[w.id],C=w.uniforms,z=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let B=0,k=C.length;B<k;B++){let Q=Array.isArray(C[B])?C[B]:[C[B]];for(let S=0,R=Q.length;S<R;S++){let K=Q[S];if(p(K,B,S,z)===!0){let ut=K.__offset,Mt=Array.isArray(K.value)?K.value:[K.value],V=0;for(let tt=0;tt<Mt.length;tt++){let at=Mt[tt],lt=v(at);typeof at=="number"||typeof at=="boolean"?(K.__data[0]=at,i.bufferSubData(i.UNIFORM_BUFFER,ut+V,K.__data)):at.isMatrix3?(K.__data[0]=at.elements[0],K.__data[1]=at.elements[1],K.__data[2]=at.elements[2],K.__data[3]=0,K.__data[4]=at.elements[3],K.__data[5]=at.elements[4],K.__data[6]=at.elements[5],K.__data[7]=0,K.__data[8]=at.elements[6],K.__data[9]=at.elements[7],K.__data[10]=at.elements[8],K.__data[11]=0):(at.toArray(K.__data,V),V+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ut,K.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,_,C,z){let B=w.value,k=_+"_"+C;if(z[k]===void 0)return typeof B=="number"||typeof B=="boolean"?z[k]=B:z[k]=B.clone(),!0;{let Q=z[k];if(typeof B=="number"||typeof B=="boolean"){if(Q!==B)return z[k]=B,!0}else if(Q.equals(B)===!1)return Q.copy(B),!0}return!1}function x(w){let _=w.uniforms,C=0,z=16;for(let k=0,Q=_.length;k<Q;k++){let S=Array.isArray(_[k])?_[k]:[_[k]];for(let R=0,K=S.length;R<K;R++){let ut=S[R],Mt=Array.isArray(ut.value)?ut.value:[ut.value];for(let V=0,tt=Mt.length;V<tt;V++){let at=Mt[V],lt=v(at),pt=C%z;pt!==0&&z-pt<lt.boundary&&(C+=z-pt),ut.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),ut.__offset=C,C+=lt.storage}}}let B=C%z;return B>0&&(C+=z-B),w.__size=C,w.__cache={},this}function v(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function m(w){let _=w.target;_.removeEventListener("dispose",m);let C=o.indexOf(_.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Ds=class{constructor(t={}){let{canvas:e=eu(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),x=new Int32Array(4),v=null,m=null,f=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this._useLegacyLights=!1,this.toneMapping=ii,this.toneMappingExposure=1;let _=this,C=!1,z=0,B=0,k=null,Q=-1,S=null,R=new ze,K=new ze,ut=null,Mt=new re(0),V=0,tt=e.width,at=e.height,lt=1,pt=null,ct=null,_t=new ze(0,0,tt,at),vt=new ze(0,0,tt,at),Lt=!1,ot=new Is,b=!1,I=!1,T=null,U=new xe,G=new Pt,et=new H,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function bt(){return k===null?lt:1}let L=n;function dt(P,$){for(let st=0;st<P.length;st++){let it=P[st],j=e.getContext(it,$);if(j!==null)return j}return null}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",ft,!1),L===null){let $=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&$.shift(),L=dt($,P),L===null)throw dt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let q,xt,rt,Ct,wt,E,M,D,nt,X,gt,Rt,At,Nt,Ht,Jt,yt,ee,Kt,Zt,Ot,Ut,$t,jt;function St(){q=new fp(L),xt=new ap(L,q,t),q.init(xt),Ut=new W0(L,q,xt),rt=new H0(L,q,xt),Ct=new mp(L),wt=new P0,E=new G0(L,q,rt,wt,xt,Ut,Ct),M=new cp(_),D=new up(_),nt=new Mu(L,xt),$t=new sp(L,q,nt,xt),X=new dp(L,nt,Ct,$t),gt=new vp(L,X,nt,Ct),Kt=new _p(L,xt,E),Jt=new op(wt),Rt=new R0(_,M,D,q,xt,$t,Jt),At=new q0(_,wt),Nt=new I0,Ht=new B0(q,xt),ee=new ip(_,M,D,rt,gt,d,c),yt=new V0(_,gt,xt),jt=new Y0(L,Ct,xt,rt),Zt=new rp(L,q,Ct,xt),Ot=new pp(L,q,Ct,xt),Ct.programs=Rt.programs,_.capabilities=xt,_.extensions=q,_.properties=wt,_.renderLists=Nt,_.shadowMap=yt,_.state=rt,_.info=Ct}St();let It=new mo(_,L);this.xr=It,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(P){P!==void 0&&(lt=P,this.setSize(tt,at,!1))},this.getSize=function(P){return P.set(tt,at)},this.setSize=function(P,$,st=!0){if(It.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=P,at=$,e.width=Math.floor(P*lt),e.height=Math.floor($*lt),st===!0&&(e.style.width=P+"px",e.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(tt*lt,at*lt).floor()},this.setDrawingBufferSize=function(P,$,st){tt=P,at=$,lt=st,e.width=Math.floor(P*st),e.height=Math.floor($*st),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(_t)},this.setViewport=function(P,$,st,it){P.isVector4?_t.set(P.x,P.y,P.z,P.w):_t.set(P,$,st,it),rt.viewport(R.copy(_t).multiplyScalar(lt).floor())},this.getScissor=function(P){return P.copy(vt)},this.setScissor=function(P,$,st,it){P.isVector4?vt.set(P.x,P.y,P.z,P.w):vt.set(P,$,st,it),rt.scissor(K.copy(vt).multiplyScalar(lt).floor())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(P){rt.setScissorTest(Lt=P)},this.setOpaqueSort=function(P){pt=P},this.setTransparentSort=function(P){ct=P},this.getClearColor=function(P){return P.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(P=!0,$=!0,st=!0){let it=0;if(P){let j=!1;if(k!==null){let Bt=k.texture.format;j=Bt===Ul||Bt===Dl||Bt===Il}if(j){let Bt=k.texture.type,Vt=Bt===si||Bt===ti||Bt===Bo||Bt===yi||Bt===Pl||Bt===Ll,Xt=ee.getClearColor(),qt=ee.getClearAlpha(),Qt=Xt.r,Yt=Xt.g,Wt=Xt.b;Vt?(p[0]=Qt,p[1]=Yt,p[2]=Wt,p[3]=qt,L.clearBufferuiv(L.COLOR,0,p)):(x[0]=Qt,x[1]=Yt,x[2]=Wt,x[3]=qt,L.clearBufferiv(L.COLOR,0,x))}else it|=L.COLOR_BUFFER_BIT}$&&(it|=L.DEPTH_BUFFER_BIT),st&&(it|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Nt.dispose(),Ht.dispose(),wt.dispose(),M.dispose(),D.dispose(),gt.dispose(),$t.dispose(),jt.dispose(),Rt.dispose(),It.dispose(),It.removeEventListener("sessionstart",Ae),It.removeEventListener("sessionend",pe),T&&(T.dispose(),T=null),ke.stop()};function mt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let P=Ct.autoReset,$=yt.enabled,st=yt.autoUpdate,it=yt.needsUpdate,j=yt.type;St(),Ct.autoReset=P,yt.enabled=$,yt.autoUpdate=st,yt.needsUpdate=it,yt.type=j}function ft(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Et(P){let $=P.target;$.removeEventListener("dispose",Et),zt($)}function zt(P){kt(P),wt.remove(P)}function kt(P){let $=wt.get(P).programs;$!==void 0&&($.forEach(function(st){Rt.releaseProgram(st)}),P.isShaderMaterial&&Rt.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,st,it,j,Bt){$===null&&($=Z);let Vt=j.isMesh&&j.matrixWorld.determinant()<0,Xt=ds(P,$,st,it,j);rt.setMaterial(it,Vt);let qt=st.index,Qt=1;if(it.wireframe===!0){if(qt=X.getWireframeAttribute(st),qt===void 0)return;Qt=2}let Yt=st.drawRange,Wt=st.attributes.position,we=Yt.start*Qt,Ve=(Yt.start+Yt.count)*Qt;Bt!==null&&(we=Math.max(we,Bt.start*Qt),Ve=Math.min(Ve,(Bt.start+Bt.count)*Qt)),qt!==null?(we=Math.max(we,0),Ve=Math.min(Ve,qt.count)):Wt!=null&&(we=Math.max(we,0),Ve=Math.min(Ve,Wt.count));let Pe=Ve-we;if(Pe<0||Pe===1/0)return;$t.setup(j,it,Xt,st,qt);let rn,oe=Zt;if(qt!==null&&(rn=nt.get(qt),oe=Ot,oe.setIndex(rn)),j.isMesh)it.wireframe===!0?(rt.setLineWidth(it.wireframeLinewidth*bt()),oe.setMode(L.LINES)):oe.setMode(L.TRIANGLES);else if(j.isLine){let te=it.linewidth;te===void 0&&(te=1),rt.setLineWidth(te*bt()),j.isLineSegments?oe.setMode(L.LINES):j.isLineLoop?oe.setMode(L.LINE_LOOP):oe.setMode(L.LINE_STRIP)}else j.isPoints?oe.setMode(L.POINTS):j.isSprite&&oe.setMode(L.TRIANGLES);if(j.isBatchedMesh)oe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)oe.renderInstances(we,Pe,j.count);else if(st.isInstancedBufferGeometry){let te=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,ue=Math.min(st.instanceCount,te);oe.renderInstances(we,Pe,ue)}else oe.render(we,Pe)};function ne(P,$,st){P.transparent===!0&&P.side===Vn&&P.forceSinglePass===!1?(P.side=nn,P.needsUpdate=!0,sn(P,$,st),P.side=ri,P.needsUpdate=!0,sn(P,$,st),P.side=Vn):sn(P,$,st)}this.compile=function(P,$,st=null){st===null&&(st=P),m=Ht.get(st),m.init(),w.push(m),st.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),P!==st&&P.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights(_._useLegacyLights);let it=new Set;return P.traverse(function(j){let Bt=j.material;if(Bt)if(Array.isArray(Bt))for(let Vt=0;Vt<Bt.length;Vt++){let Xt=Bt[Vt];ne(Xt,st,j),it.add(Xt)}else ne(Bt,st,j),it.add(Bt)}),w.pop(),m=null,it},this.compileAsync=function(P,$,st=null){let it=this.compile(P,$,st);return new Promise(j=>{function Bt(){if(it.forEach(function(Vt){wt.get(Vt).currentProgram.isReady()&&it.delete(Vt)}),it.size===0){j(P);return}setTimeout(Bt,10)}q.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let Ft=null;function Se(P){Ft&&Ft(P)}function Ae(){ke.stop()}function pe(){ke.start()}let ke=new Hl;ke.setAnimationLoop(Se),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(P){Ft=P,It.setAnimationLoop(P),P===null?ke.stop():ke.start()},It.addEventListener("sessionstart",Ae),It.addEventListener("sessionend",pe),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(It.cameraAutoUpdate===!0&&It.updateCamera($),$=It.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,$,k),m=Ht.get(P,w.length),m.init(),w.push(m),U.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ot.setFromProjectionMatrix(U),I=this.localClippingEnabled,b=Jt.init(this.clippingPlanes,I),v=Nt.get(P,f.length),v.init(),f.push(v),un(P,$,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(pt,ct),this.info.render.frame++,b===!0&&Jt.beginShadows();let st=m.state.shadowsArray;if(yt.render(st,P,$),b===!0&&Jt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ee.render(v,P),m.setupLights(_._useLegacyLights),$.isArrayCamera){let it=$.cameras;for(let j=0,Bt=it.length;j<Bt;j++){let Vt=it[j];Ci(v,P,Vt,Vt.viewport)}}else Ci(v,P,$);k!==null&&(E.updateMultisampleRenderTarget(k),E.updateRenderTargetMipmap(k)),P.isScene===!0&&P.onAfterRender(_,P,$),$t.resetDefaultState(),Q=-1,S=null,w.pop(),w.length>0?m=w[w.length-1]:m=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function un(P,$,st,it){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)st=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ot.intersectsSprite(P)){it&&et.setFromMatrixPosition(P.matrixWorld).applyMatrix4(U);let Vt=gt.update(P),Xt=P.material;Xt.visible&&v.push(P,Vt,Xt,st,et.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ot.intersectsObject(P))){let Vt=gt.update(P),Xt=P.material;if(it&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),et.copy(P.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),et.copy(Vt.boundingSphere.center)),et.applyMatrix4(P.matrixWorld).applyMatrix4(U)),Array.isArray(Xt)){let qt=Vt.groups;for(let Qt=0,Yt=qt.length;Qt<Yt;Qt++){let Wt=qt[Qt],we=Xt[Wt.materialIndex];we&&we.visible&&v.push(P,Vt,we,st,et.z,Wt)}}else Xt.visible&&v.push(P,Vt,Xt,st,et.z,null)}}let Bt=P.children;for(let Vt=0,Xt=Bt.length;Vt<Xt;Vt++)un(Bt[Vt],$,st,it)}function Ci(P,$,st,it){let j=P.opaque,Bt=P.transmissive,Vt=P.transparent;m.setupLightsView(st),b===!0&&Jt.setGlobalState(_.clippingPlanes,st),Bt.length>0&&fs(j,Bt,$,st),it&&rt.viewport(R.copy(it)),j.length>0&&_n(j,$,st),Bt.length>0&&_n(Bt,$,st),Vt.length>0&&_n(Vt,$,st),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function fs(P,$,st,it){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;let Bt=xt.isWebGL2;T===null&&(T=new Wn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")?Rs:si,minFilter:Cs,samples:Bt?4:0})),_.getDrawingBufferSize(G),Bt?T.setSize(G.x,G.y):T.setSize(to(G.x),to(G.y));let Vt=_.getRenderTarget();_.setRenderTarget(T),_.getClearColor(Mt),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear();let Xt=_.toneMapping;_.toneMapping=ii,_n(P,st,it),E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T);let qt=!1;for(let Qt=0,Yt=$.length;Qt<Yt;Qt++){let Wt=$[Qt],we=Wt.object,Ve=Wt.geometry,Pe=Wt.material,rn=Wt.group;if(Pe.side===Vn&&we.layers.test(it.layers)){let oe=Pe.side;Pe.side=nn,Pe.needsUpdate=!0,Fe(we,st,it,Ve,Pe,rn),Pe.side=oe,Pe.needsUpdate=!0,qt=!0}}qt===!0&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),_.setRenderTarget(Vt),_.setClearColor(Mt,V),_.toneMapping=Xt}function _n(P,$,st){let it=$.isScene===!0?$.overrideMaterial:null;for(let j=0,Bt=P.length;j<Bt;j++){let Vt=P[j],Xt=Vt.object,qt=Vt.geometry,Qt=it===null?Vt.material:it,Yt=Vt.group;Xt.layers.test(st.layers)&&Fe(Xt,$,st,qt,Qt,Yt)}}function Fe(P,$,st,it,j,Bt){P.onBeforeRender(_,$,st,it,j,Bt),P.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(_,$,st,it,P,Bt),j.transparent===!0&&j.side===Vn&&j.forceSinglePass===!1?(j.side=nn,j.needsUpdate=!0,_.renderBufferDirect(st,$,it,j,P,Bt),j.side=ri,j.needsUpdate=!0,_.renderBufferDirect(st,$,it,j,P,Bt),j.side=Vn):_.renderBufferDirect(st,$,it,j,P,Bt),P.onAfterRender(_,$,st,it,j,Bt)}function sn(P,$,st){$.isScene!==!0&&($=Z);let it=wt.get(P),j=m.state.lights,Bt=m.state.shadowsArray,Vt=j.state.version,Xt=Rt.getParameters(P,j.state,Bt,$,st),qt=Rt.getProgramCacheKey(Xt),Qt=it.programs;it.environment=P.isMeshStandardMaterial?$.environment:null,it.fog=$.fog,it.envMap=(P.isMeshStandardMaterial?D:M).get(P.envMap||it.environment),Qt===void 0&&(P.addEventListener("dispose",Et),Qt=new Map,it.programs=Qt);let Yt=Qt.get(qt);if(Yt!==void 0){if(it.currentProgram===Yt&&it.lightsStateVersion===Vt)return Ri(P,Xt),Yt}else Xt.uniforms=Rt.getUniforms(P),P.onBuild(st,Xt,_),P.onBeforeCompile(Xt,_),Yt=Rt.acquireProgram(Xt,qt),Qt.set(qt,Yt),it.uniforms=Xt.uniforms;let Wt=it.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Wt.clippingPlanes=Jt.uniform),Ri(P,Xt),it.needsLights=Pi(P),it.lightsStateVersion=Vt,it.needsLights&&(Wt.ambientLightColor.value=j.state.ambient,Wt.lightProbe.value=j.state.probe,Wt.directionalLights.value=j.state.directional,Wt.directionalLightShadows.value=j.state.directionalShadow,Wt.spotLights.value=j.state.spot,Wt.spotLightShadows.value=j.state.spotShadow,Wt.rectAreaLights.value=j.state.rectArea,Wt.ltc_1.value=j.state.rectAreaLTC1,Wt.ltc_2.value=j.state.rectAreaLTC2,Wt.pointLights.value=j.state.point,Wt.pointLightShadows.value=j.state.pointShadow,Wt.hemisphereLights.value=j.state.hemi,Wt.directionalShadowMap.value=j.state.directionalShadowMap,Wt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Wt.spotShadowMap.value=j.state.spotShadowMap,Wt.spotLightMatrix.value=j.state.spotLightMatrix,Wt.spotLightMap.value=j.state.spotLightMap,Wt.pointShadowMap.value=j.state.pointShadowMap,Wt.pointShadowMatrix.value=j.state.pointShadowMatrix),it.currentProgram=Yt,it.uniformsList=null,Yt}function fn(P){if(P.uniformsList===null){let $=P.currentProgram.getUniforms();P.uniformsList=ts.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function Ri(P,$){let st=wt.get(P);st.outputColorSpace=$.outputColorSpace,st.batching=$.batching,st.instancing=$.instancing,st.instancingColor=$.instancingColor,st.skinning=$.skinning,st.morphTargets=$.morphTargets,st.morphNormals=$.morphNormals,st.morphColors=$.morphColors,st.morphTargetsCount=$.morphTargetsCount,st.numClippingPlanes=$.numClippingPlanes,st.numIntersection=$.numClipIntersection,st.vertexAlphas=$.vertexAlphas,st.vertexTangents=$.vertexTangents,st.toneMapping=$.toneMapping}function ds(P,$,st,it,j){$.isScene!==!0&&($=Z),E.resetTextureUnits();let Bt=$.fog,Vt=it.isMeshStandardMaterial?$.environment:null,Xt=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Gn,qt=(it.isMeshStandardMaterial?D:M).get(it.envMap||Vt),Qt=it.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Yt=!!st.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Wt=!!st.morphAttributes.position,we=!!st.morphAttributes.normal,Ve=!!st.morphAttributes.color,Pe=ii;it.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Pe=_.toneMapping);let rn=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,oe=rn!==void 0?rn.length:0,te=wt.get(it),ue=m.state.lights;if(b===!0&&(I===!0||P!==S)){let He=P===S&&it.id===Q;Jt.setState(it,P,He)}let _e=!1;it.version===te.__version?(te.needsLights&&te.lightsStateVersion!==ue.state.version||te.outputColorSpace!==Xt||j.isBatchedMesh&&te.batching===!1||!j.isBatchedMesh&&te.batching===!0||j.isInstancedMesh&&te.instancing===!1||!j.isInstancedMesh&&te.instancing===!0||j.isSkinnedMesh&&te.skinning===!1||!j.isSkinnedMesh&&te.skinning===!0||j.isInstancedMesh&&te.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&te.instancingColor===!1&&j.instanceColor!==null||te.envMap!==qt||it.fog===!0&&te.fog!==Bt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Jt.numPlanes||te.numIntersection!==Jt.numIntersection)||te.vertexAlphas!==Qt||te.vertexTangents!==Yt||te.morphTargets!==Wt||te.morphNormals!==we||te.morphColors!==Ve||te.toneMapping!==Pe||xt.isWebGL2===!0&&te.morphTargetsCount!==oe)&&(_e=!0):(_e=!0,te.__version=it.version);let Rn=te.currentProgram;_e===!0&&(Rn=sn(it,$,j));let Xs=!1,Pn=!1,fi=!1,De=Rn.getUniforms(),Ln=te.uniforms;if(rt.useProgram(Rn.program)&&(Xs=!0,Pn=!0,fi=!0),it.id!==Q&&(Q=it.id,Pn=!0),Xs||S!==P){De.setValue(L,"projectionMatrix",P.projectionMatrix),De.setValue(L,"viewMatrix",P.matrixWorldInverse);let He=De.map.cameraPosition;He!==void 0&&He.setValue(L,et.setFromMatrixPosition(P.matrixWorld)),xt.logarithmicDepthBuffer&&De.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&De.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Pn=!0,fi=!0)}if(j.isSkinnedMesh){De.setOptional(L,j,"bindMatrix"),De.setOptional(L,j,"bindMatrixInverse");let He=j.skeleton;He&&(xt.floatVertexTextures?(He.boneTexture===null&&He.computeBoneTexture(),De.setValue(L,"boneTexture",He.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(De.setOptional(L,j,"batchingTexture"),De.setValue(L,"batchingTexture",j._matricesTexture,E));let ps=st.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0&&xt.isWebGL2===!0)&&Kt.update(j,st,Rn),(Pn||te.receiveShadow!==j.receiveShadow)&&(te.receiveShadow=j.receiveShadow,De.setValue(L,"receiveShadow",j.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Ln.envMap.value=qt,Ln.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),Pn&&(De.setValue(L,"toneMappingExposure",_.toneMappingExposure),te.needsLights&&Ws(Ln,fi),Bt&&it.fog===!0&&At.refreshFogUniforms(Ln,Bt),At.refreshMaterialUniforms(Ln,it,lt,at,T),ts.upload(L,fn(te),Ln,E)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(ts.upload(L,fn(te),Ln,E),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&De.setValue(L,"center",j.center),De.setValue(L,"modelViewMatrix",j.modelViewMatrix),De.setValue(L,"normalMatrix",j.normalMatrix),De.setValue(L,"modelMatrix",j.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let He=it.uniformsGroups;for(let ms=0,qs=He.length;ms<qs;ms++)if(xt.isWebGL2){let Ys=He[ms];jt.update(Ys,Rn),jt.bind(Ys,Rn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Rn}function Ws(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function Pi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(P,$,st){wt.get(P.texture).__webglTexture=$,wt.get(P.depthTexture).__webglTexture=st;let it=wt.get(P);it.__hasExternalTextures=!0,it.__hasExternalTextures&&(it.__autoAllocateDepthBuffer=st===void 0,it.__autoAllocateDepthBuffer||q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),it.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(P,$){let st=wt.get(P);st.__webglFramebuffer=$,st.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,st=0){k=P,z=$,B=st;let it=!0,j=null,Bt=!1,Vt=!1;if(P){let qt=wt.get(P);qt.__useDefaultFramebuffer!==void 0?(rt.bindFramebuffer(L.FRAMEBUFFER,null),it=!1):qt.__webglFramebuffer===void 0?E.setupRenderTarget(P):qt.__hasExternalTextures&&E.rebindTextures(P,wt.get(P.texture).__webglTexture,wt.get(P.depthTexture).__webglTexture);let Qt=P.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Vt=!0);let Yt=wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Yt[$])?j=Yt[$][st]:j=Yt[$],Bt=!0):xt.isWebGL2&&P.samples>0&&E.useMultisampledRTT(P)===!1?j=wt.get(P).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[st]:j=Yt,R.copy(P.viewport),K.copy(P.scissor),ut=P.scissorTest}else R.copy(_t).multiplyScalar(lt).floor(),K.copy(vt).multiplyScalar(lt).floor(),ut=Lt;if(rt.bindFramebuffer(L.FRAMEBUFFER,j)&&xt.drawBuffers&&it&&rt.drawBuffers(P,j),rt.viewport(R),rt.scissor(K),rt.setScissorTest(ut),Bt){let qt=wt.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+$,qt.__webglTexture,st)}else if(Vt){let qt=wt.get(P.texture),Qt=$||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,qt.__webglTexture,st||0,Qt)}Q=-1},this.readRenderTargetPixels=function(P,$,st,it,j,Bt,Vt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Vt!==void 0&&(Xt=Xt[Vt]),Xt){rt.bindFramebuffer(L.FRAMEBUFFER,Xt);try{let qt=P.texture,Qt=qt.format,Yt=qt.type;if(Qt!==wn&&Ut.convert(Qt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Wt=Yt===Rs&&(q.has("EXT_color_buffer_half_float")||xt.isWebGL2&&q.has("EXT_color_buffer_float"));if(Yt!==si&&Ut.convert(Yt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Yt===ei&&(xt.isWebGL2||q.has("OES_texture_float")||q.has("WEBGL_color_buffer_float")))&&!Wt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-it&&st>=0&&st<=P.height-j&&L.readPixels($,st,it,j,Ut.convert(Qt),Ut.convert(Yt),Bt)}finally{let qt=k!==null?wt.get(k).__webglFramebuffer:null;rt.bindFramebuffer(L.FRAMEBUFFER,qt)}}},this.copyFramebufferToTexture=function(P,$,st=0){let it=Math.pow(2,-st),j=Math.floor($.image.width*it),Bt=Math.floor($.image.height*it);E.setTexture2D($,0),L.copyTexSubImage2D(L.TEXTURE_2D,st,0,0,P.x,P.y,j,Bt),rt.unbindTexture()},this.copyTextureToTexture=function(P,$,st,it=0){let j=$.image.width,Bt=$.image.height,Vt=Ut.convert(st.format),Xt=Ut.convert(st.type);E.setTexture2D(st,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,st.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,st.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,st.unpackAlignment),$.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,it,P.x,P.y,j,Bt,Vt,Xt,$.image.data):$.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,it,P.x,P.y,$.mipmaps[0].width,$.mipmaps[0].height,Vt,$.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,it,P.x,P.y,Vt,Xt,$.image),it===0&&st.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),rt.unbindTexture()},this.copyTextureToTexture3D=function(P,$,st,it,j=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Bt=P.max.x-P.min.x+1,Vt=P.max.y-P.min.y+1,Xt=P.max.z-P.min.z+1,qt=Ut.convert(it.format),Qt=Ut.convert(it.type),Yt;if(it.isData3DTexture)E.setTexture3D(it,0),Yt=L.TEXTURE_3D;else if(it.isDataArrayTexture||it.isCompressedArrayTexture)E.setTexture2DArray(it,0),Yt=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,it.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,it.unpackAlignment);let Wt=L.getParameter(L.UNPACK_ROW_LENGTH),we=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ve=L.getParameter(L.UNPACK_SKIP_PIXELS),Pe=L.getParameter(L.UNPACK_SKIP_ROWS),rn=L.getParameter(L.UNPACK_SKIP_IMAGES),oe=st.isCompressedTexture?st.mipmaps[j]:st.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,oe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,oe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,P.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,P.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,P.min.z),st.isDataTexture||st.isData3DTexture?L.texSubImage3D(Yt,j,$.x,$.y,$.z,Bt,Vt,Xt,qt,Qt,oe.data):st.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),L.compressedTexSubImage3D(Yt,j,$.x,$.y,$.z,Bt,Vt,Xt,qt,oe.data)):L.texSubImage3D(Yt,j,$.x,$.y,$.z,Bt,Vt,Xt,qt,Qt,oe),L.pixelStorei(L.UNPACK_ROW_LENGTH,Wt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,we),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),L.pixelStorei(L.UNPACK_SKIP_ROWS,Pe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,rn),j===0&&it.generateMipmaps&&L.generateMipmap(Yt),rt.unbindTexture()},this.initTexture=function(P){P.isCubeTexture?E.setTextureCube(P,0):P.isData3DTexture?E.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?E.setTexture2DArray(P,0):E.setTexture2D(P,0),rt.unbindTexture()},this.resetState=function(){z=0,B=0,k=null,rt.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===zo?"display-p3":"srgb",e.unpackColorSpace=me.workingColorSpace===aa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Te?Mi:Ol}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Mi?Te:Gn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},go=class extends Ds{};go.prototype.isWebGL1Renderer=!0;var as=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Un=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Gr=class extends cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yi=new xe,xl=new xe,_r=[],_l=new En,Z0=new xe,bs=new le,Ms=new oi,Us=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Z0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new En),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),_l.copy(t.boundingBox).applyMatrix4(Yi),this.boundingBox.union(_l)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Yi),Ms.copy(t.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),t.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yi),xl.multiplyMatrices(n,Yi),bs.matrixWorld=xl,bs.raycast(t,_r);for(let o=0,a=_r.length;o<a;o++){let c=_r[o];c.instanceId=r,c.object=this,e.push(c)}_r.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var qn=class extends ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vl=new xe,xo=new Ps,vr=new oi,yr=new H,li=class extends Ye{constructor(t=new Re,e=new qn){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(s),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;vl.copy(s).invert(),xo.copy(t.ray).applyMatrix4(vl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=d,v=p;x<v;x++){let m=l.getX(x);yr.fromBufferAttribute(u,m),yl(yr,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,v=p;x<v;x++)yr.fromBufferAttribute(u,x),yl(yr,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yl(i,t,e,n,s,r,o){let a=xo.distanceSqToPoint(i);if(a<e){let c=new H;xo.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var hi=class extends gn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Pt:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new H,s=[],r=[],o=[],a=new H,c=new xe;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ns=class extends xn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e){let n=e||new Pt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_o=class extends Ns{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vo(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var br=new H,Ha=new Vo,Ga=new Vo,Wa=new Vo,Os=class extends xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(br.subVectors(s[0],s[1]).add(s[0]),l=br);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Ha.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,v,m),Ga.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,v,m),Wa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ga.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Wa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ha.calc(c),Ga.calc(c),Wa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bl(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function J0(i,t){let e=1-i;return e*e*t}function $0(i,t){return 2*(1-i)*i*t}function K0(i,t){return i*i*t}function Es(i,t,e,n){return J0(i,t)+$0(i,e)+K0(i,n)}function j0(i,t){let e=1-i;return e*e*e*t}function Q0(i,t){let e=1-i;return 3*e*e*i*t}function tm(i,t){return 3*(1-i)*i*i*t}function em(i,t){return i*i*i*t}function As(i,t,e,n,s){return j0(i,t)+Q0(i,e)+tm(i,n)+em(i,s)}var Wr=class extends xn{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(As(t,s.x,r.x,o.x,a.x),As(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends xn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(As(t,s.x,r.x,o.x,a.x),As(t,s.y,r.y,o.y,a.y),As(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends xn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends xn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends xn{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,s.x,r.x,o.x),Es(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wi=class extends xn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Es(t,s.x,r.x,o.x),Es(t,s.y,r.y,o.y),Es(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(bl(a,c.x,l.x,h.x,u.x),bl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Zr=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:Os,CubicBezierCurve:Wr,CubicBezierCurve3:vo,EllipseCurve:Ns,LineCurve:Xr,LineCurve3:yo,QuadraticBezierCurve:qr,QuadraticBezierCurve3:wi,SplineCurve:Yr}),bo=class extends xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zr[s.type]().fromJSON(s))}return this}},Jr=class extends bo{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qr(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Wr(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Ns(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var $r=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new H,h=new Pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hn=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,v=[],m=n/2,f=0;w(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function w(){let C=new H,z=new H,B=0,k=(e-t)/n;for(let Q=0;Q<=r;Q++){let S=[],R=Q/r,K=R*(e-t)+t;for(let ut=0;ut<=s;ut++){let Mt=ut/s,V=Mt*c+a,tt=Math.sin(V),at=Math.cos(V);z.x=K*tt,z.y=-R*n+m,z.z=K*at,u.push(z.x,z.y,z.z),C.set(tt,k,at).normalize(),d.push(C.x,C.y,C.z),p.push(Mt,1-R),S.push(x++)}v.push(S)}for(let Q=0;Q<s;Q++)for(let S=0;S<r;S++){let R=v[S][Q],K=v[S+1][Q],ut=v[S+1][Q+1],Mt=v[S][Q+1];h.push(R,K,Mt),h.push(K,ut,Mt),B+=6}l.addGroup(f,B,0),f+=B}function _(C){let z=x,B=new Pt,k=new H,Q=0,S=C===!0?t:e,R=C===!0?1:-1;for(let ut=1;ut<=s;ut++)u.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),x++;let K=x;for(let ut=0;ut<=s;ut++){let V=ut/s*c+a,tt=Math.cos(V),at=Math.sin(V);k.x=S*at,k.y=m*R,k.z=S*tt,u.push(k.x,k.y,k.z),d.push(0,R,0),B.x=tt*.5+.5,B.y=at*.5*R+.5,p.push(B.x,B.y),x++}for(let ut=0;ut<s;ut++){let Mt=z+ut,V=K+ut;C===!0?h.push(V,V+1,Mt):h.push(V+1,V,Mt),Q+=3}l.addGroup(f,Q,C===!0?1:2),f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ze=class i extends hn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kr=class i extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let _=new H,C=new H,z=new H;for(let B=0;B<e.length;B+=3)p(e[B+0],_),p(e[B+1],C),p(e[B+2],z),c(_,C,z,w)}function c(w,_,C,z){let B=z+1,k=[];for(let Q=0;Q<=B;Q++){k[Q]=[];let S=w.clone().lerp(C,Q/B),R=_.clone().lerp(C,Q/B),K=B-Q;for(let ut=0;ut<=K;ut++)ut===0&&Q===B?k[Q][ut]=S:k[Q][ut]=S.clone().lerp(R,ut/K)}for(let Q=0;Q<B;Q++)for(let S=0;S<2*(B-Q)-1;S++){let R=Math.floor(S/2);S%2===0?(d(k[Q][R+1]),d(k[Q+1][R]),d(k[Q][R])):(d(k[Q][R+1]),d(k[Q+1][R+1]),d(k[Q+1][R]))}}function l(w){let _=new H;for(let C=0;C<r.length;C+=3)_.x=r[C+0],_.y=r[C+1],_.z=r[C+2],_.normalize().multiplyScalar(w),r[C+0]=_.x,r[C+1]=_.y,r[C+2]=_.z}function h(){let w=new H;for(let _=0;_<r.length;_+=3){w.x=r[_+0],w.y=r[_+1],w.z=r[_+2];let C=m(w)/2/Math.PI+.5,z=f(w)/Math.PI+.5;o.push(C,1-z)}x(),u()}function u(){for(let w=0;w<o.length;w+=6){let _=o[w+0],C=o[w+2],z=o[w+4],B=Math.max(_,C,z),k=Math.min(_,C,z);B>.9&&k<.1&&(_<.2&&(o[w+0]+=1),C<.2&&(o[w+2]+=1),z<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function p(w,_){let C=w*3;_.x=t[C+0],_.y=t[C+1],_.z=t[C+2]}function x(){let w=new H,_=new H,C=new H,z=new H,B=new Pt,k=new Pt,Q=new Pt;for(let S=0,R=0;S<r.length;S+=9,R+=6){w.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),C.set(r[S+6],r[S+7],r[S+8]),B.set(o[R+0],o[R+1]),k.set(o[R+2],o[R+3]),Q.set(o[R+4],o[R+5]),z.copy(w).add(_).add(C).divideScalar(3);let K=m(z);v(B,R+0,w,K),v(k,R+2,_,K),v(Q,R+4,C,K)}}function v(w,_,C,z){z<0&&w.x===1&&(o[_]=w.x-1),C.x===0&&C.z===0&&(o[_]=z/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function f(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Fs=class extends Jr{constructor(t){super(t),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jr().fromJSON(s))}return this}},nm={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zl(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(n&&(r=om(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let x=e;x<s;x+=e)u=i[x],d=i[x+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Bs(r,o,e,a,c,p,0),o}};function Zl(i,t,e,n,s){let r,o;if(s===_m(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Ml(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Ml(r,i[r],i[r+1],o);return o&&ca(o,o.next)&&(ks(o),o=o.next),o}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ca(e,e.next)||Ce(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&fm(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?sm(i,n,s,r):im(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),ks(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=rm(Ei(i),t,e),Bs(i,t,e,n,s,r,2)):o===2&&am(i,t,e,n,s,r):Bs(Ei(i),t,e,n,s,r,1);break}}}function im(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&Ki(s,a,r,c,o,l,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function sm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,x=h<u?h<d?h:d:u<d?u:d,v=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=Mo(p,x,t,e,n),w=Mo(v,m,t,e,n),_=i.prevZ,C=i.nextZ;for(;_&&_.z>=f&&C&&C.z<=w;){if(_.x>=p&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Ki(a,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0||(_=_.prevZ,C.x>=p&&C.x<=v&&C.y>=x&&C.y<=m&&C!==s&&C!==o&&Ki(a,h,c,u,l,d,C.x,C.y)&&Ce(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=v&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Ki(a,h,c,u,l,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;C&&C.z<=w;){if(C.x>=p&&C.x<=v&&C.y>=x&&C.y<=m&&C!==s&&C!==o&&Ki(a,h,c,u,l,d,C.x,C.y)&&Ce(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function rm(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ca(s,r)&&Jl(s,n,n.next,r)&&zs(s,r)&&zs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ks(n),ks(n.next),n=i=r),n=n.next}while(n!==i);return Ei(n)}function am(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mm(o,a)){let c=$l(o,a);o=Ei(o,o.next),c=Ei(c,c.next),Bs(o,t,e,n,s,r,0),Bs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function om(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Zl(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(pm(l));for(s.sort(cm),r=0;r<s.length;r++)e=lm(s[r],e);return e}function cm(i,t){return i.x-t.x}function lm(i,t){let e=hm(i,t);if(!e)return t;let n=$l(e,i);return Ei(n,n.next),Ei(e,e.next)}function hm(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ki(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),zs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&um(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function um(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function fm(i,t,e,n){let s=i;do s.z===0&&(s.z=Mo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dm(s)}function dm(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Mo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ki(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gm(i,t)&&(zs(i,t)&&zs(t,i)&&xm(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||ca(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ca(i,t){return i.x===t.x&&i.y===t.y}function Jl(i,t,e,n){let s=Sr(Ce(i,t,e)),r=Sr(Ce(i,t,n)),o=Sr(Ce(e,n,i)),a=Sr(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&Mr(i,e,t)||r===0&&Mr(i,n,t)||o===0&&Mr(e,i,n)||a===0&&Mr(e,t,n))}function Mr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sr(i){return i>0?1:i<0?-1:0}function gm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jl(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function xm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $l(i,t){let e=new So(i.i,i.x,i.y),n=new So(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ml(i,t,e,n){let s=new So(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function So(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _m(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ts=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Sl(t),wl(n,t);let o=t.length;e.forEach(Sl);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,wl(n,e[c]);let a=nm.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Sl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function wl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var jr=class i extends Re{constructor(t=new Fs([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:vm,_,C=!1,z,B,k,Q;f&&(_=f.getSpacedPoints(h),C=!0,d=!1,z=f.computeFrenetFrames(h,!1),B=new H,k=new H,Q=new H),d||(m=0,p=0,x=0,v=0);let S=a.extractPoints(l),R=S.shape,K=S.holes;if(!Ts.isClockWise(R)){R=R.reverse();for(let L=0,dt=K.length;L<dt;L++){let q=K[L];Ts.isClockWise(q)&&(K[L]=q.reverse())}}let Mt=Ts.triangulateShape(R,K),V=R;for(let L=0,dt=K.length;L<dt;L++){let q=K[L];R=R.concat(q)}function tt(L,dt,q){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(dt,q)}let at=R.length,lt=Mt.length;function pt(L,dt,q){let xt,rt,Ct,wt=L.x-dt.x,E=L.y-dt.y,M=q.x-L.x,D=q.y-L.y,nt=wt*wt+E*E,X=wt*D-E*M;if(Math.abs(X)>Number.EPSILON){let gt=Math.sqrt(nt),Rt=Math.sqrt(M*M+D*D),At=dt.x-E/gt,Nt=dt.y+wt/gt,Ht=q.x-D/Rt,Jt=q.y+M/Rt,yt=((Ht-At)*D-(Jt-Nt)*M)/(wt*D-E*M);xt=At+wt*yt-L.x,rt=Nt+E*yt-L.y;let ee=xt*xt+rt*rt;if(ee<=2)return new Pt(xt,rt);Ct=Math.sqrt(ee/2)}else{let gt=!1;wt>Number.EPSILON?M>Number.EPSILON&&(gt=!0):wt<-Number.EPSILON?M<-Number.EPSILON&&(gt=!0):Math.sign(E)===Math.sign(D)&&(gt=!0),gt?(xt=-E,rt=wt,Ct=Math.sqrt(nt)):(xt=wt,rt=E,Ct=Math.sqrt(nt/2))}return new Pt(xt/Ct,rt/Ct)}let ct=[];for(let L=0,dt=V.length,q=dt-1,xt=L+1;L<dt;L++,q++,xt++)q===dt&&(q=0),xt===dt&&(xt=0),ct[L]=pt(V[L],V[q],V[xt]);let _t=[],vt,Lt=ct.concat();for(let L=0,dt=K.length;L<dt;L++){let q=K[L];vt=[];for(let xt=0,rt=q.length,Ct=rt-1,wt=xt+1;xt<rt;xt++,Ct++,wt++)Ct===rt&&(Ct=0),wt===rt&&(wt=0),vt[xt]=pt(q[xt],q[Ct],q[wt]);_t.push(vt),Lt=Lt.concat(vt)}for(let L=0;L<m;L++){let dt=L/m,q=p*Math.cos(dt*Math.PI/2),xt=x*Math.sin(dt*Math.PI/2)+v;for(let rt=0,Ct=V.length;rt<Ct;rt++){let wt=tt(V[rt],ct[rt],xt);U(wt.x,wt.y,-q)}for(let rt=0,Ct=K.length;rt<Ct;rt++){let wt=K[rt];vt=_t[rt];for(let E=0,M=wt.length;E<M;E++){let D=tt(wt[E],vt[E],xt);U(D.x,D.y,-q)}}}let ot=x+v;for(let L=0;L<at;L++){let dt=d?tt(R[L],Lt[L],ot):R[L];C?(k.copy(z.normals[0]).multiplyScalar(dt.x),B.copy(z.binormals[0]).multiplyScalar(dt.y),Q.copy(_[0]).add(k).add(B),U(Q.x,Q.y,Q.z)):U(dt.x,dt.y,0)}for(let L=1;L<=h;L++)for(let dt=0;dt<at;dt++){let q=d?tt(R[dt],Lt[dt],ot):R[dt];C?(k.copy(z.normals[L]).multiplyScalar(q.x),B.copy(z.binormals[L]).multiplyScalar(q.y),Q.copy(_[L]).add(k).add(B),U(Q.x,Q.y,Q.z)):U(q.x,q.y,u/h*L)}for(let L=m-1;L>=0;L--){let dt=L/m,q=p*Math.cos(dt*Math.PI/2),xt=x*Math.sin(dt*Math.PI/2)+v;for(let rt=0,Ct=V.length;rt<Ct;rt++){let wt=tt(V[rt],ct[rt],xt);U(wt.x,wt.y,u+q)}for(let rt=0,Ct=K.length;rt<Ct;rt++){let wt=K[rt];vt=_t[rt];for(let E=0,M=wt.length;E<M;E++){let D=tt(wt[E],vt[E],xt);C?U(D.x,D.y+_[h-1].y,_[h-1].x+q):U(D.x,D.y,u+q)}}}b(),I();function b(){let L=s.length/3;if(d){let dt=0,q=at*dt;for(let xt=0;xt<lt;xt++){let rt=Mt[xt];G(rt[2]+q,rt[1]+q,rt[0]+q)}dt=h+m*2,q=at*dt;for(let xt=0;xt<lt;xt++){let rt=Mt[xt];G(rt[0]+q,rt[1]+q,rt[2]+q)}}else{for(let dt=0;dt<lt;dt++){let q=Mt[dt];G(q[2],q[1],q[0])}for(let dt=0;dt<lt;dt++){let q=Mt[dt];G(q[0]+at*h,q[1]+at*h,q[2]+at*h)}}n.addGroup(L,s.length/3-L,0)}function I(){let L=s.length/3,dt=0;T(V,dt),dt+=V.length;for(let q=0,xt=K.length;q<xt;q++){let rt=K[q];T(rt,dt),dt+=rt.length}n.addGroup(L,s.length/3-L,1)}function T(L,dt){let q=L.length;for(;--q>=0;){let xt=q,rt=q-1;rt<0&&(rt=L.length-1);for(let Ct=0,wt=h+m*2;Ct<wt;Ct++){let E=at*Ct,M=at*(Ct+1),D=dt+xt+E,nt=dt+rt+E,X=dt+rt+M,gt=dt+xt+M;et(D,nt,X,gt)}}}function U(L,dt,q){c.push(L),c.push(dt),c.push(q)}function G(L,dt,q){Z(L),Z(dt),Z(q);let xt=s.length/3,rt=w.generateTopUV(n,s,xt-3,xt-2,xt-1);bt(rt[0]),bt(rt[1]),bt(rt[2])}function et(L,dt,q,xt){Z(L),Z(dt),Z(xt),Z(dt),Z(q),Z(xt);let rt=s.length/3,Ct=w.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);bt(Ct[0]),bt(Ct[1]),bt(Ct[3]),bt(Ct[1]),bt(Ct[2]),bt(Ct[3])}function Z(L){s.push(c[L*3+0]),s.push(c[L*3+1]),s.push(c[L*3+2])}function bt(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ym(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zr[s.type]().fromJSON(s)),new i(n,t.options)}},vm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Pt(r,o),new Pt(a,c),new Pt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],x=t[s*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Pt(o,1-c),new Pt(l,1-u),new Pt(d,1-x),new Pt(v,1-f)]:[new Pt(a,1-c),new Pt(h,1-u),new Pt(p,1-x),new Pt(m,1-f)]}};function ym(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qr=class i extends Kr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Vs=class i extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,p=new H,x=new Pt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let w=f+m,_=w,C=w+n+1,z=w+n+2,B=w+1;a.push(_,C,B),a.push(C,z,B)}}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ui=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,p=[],x=[],v=[],m=[];for(let f=0;f<=n;f++){let w=[],_=f/n,C=0;f===0&&o===0?C=.5/e:f===n&&c===Math.PI&&(C=-.5/e);for(let z=0;z<=e;z++){let B=z/e;u.x=-t*Math.cos(s+B*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+B*r)*Math.sin(o+_*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(B+C,1-_),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){let _=h[f][w+1],C=h[f][w],z=h[f+1][w],B=h[f+1][w+1];(f!==0||o>0)&&p.push(_,C,B),(f!==n-1||c<Math.PI)&&p.push(C,z,B)}this.setIndex(p),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(v,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Hs=class i extends Kr{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},An=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let v=x/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,w=(s+1)*p+x;o.push(v,m,w),o.push(m,f,w)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var os=class i extends Re{constructor(t=new wi(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new Pt,h=new H,u=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function v(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),w(),f()}function m(_){h=t.getPointAt(_/e,h);let C=o.normals[_],z=o.binormals[_];for(let B=0;B<=s;B++){let k=B/s*Math.PI*2,Q=Math.sin(k),S=-Math.cos(k);c.x=S*C.x+Q*z.x,c.y=S*C.y+Q*z.y,c.z=S*C.z+Q*z.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=e;_++)for(let C=1;C<=s;C++){let z=(s+1)*(_-1)+(C-1),B=(s+1)*_+(C-1),k=(s+1)*_+C,Q=(s+1)*(_-1)+C;x.push(z,B,Q),x.push(B,k,Q)}}function w(){for(let _=0;_<=e;_++)for(let C=0;C<=s;C++)l.x=_/e,l.y=C/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Zr[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var cs=class extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function wr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wo=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cc:r=t,a=2*e-n;break;case Rc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cc:o=t,c=2*n-e;break;case Rc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),v=x*x,m=v*x,f=-d*m+2*d*v-d*x,w=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,_=(-1-p)*m+(1.5+p)*v+.5*x,C=p*m-p*v;for(let z=0;z!==a;++z)r[z]=f*o[h+z]+w*o[l+z]+_*o[c+z]+C*o[u+z];return r}},Eo=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ao=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case Tr:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&bm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let v=e[u+x];if(v!==e[d+x]||v!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Tr;var Ai=class extends Tn{};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Ar;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Tn{};To.prototype.ValueTypeName="color";var Co=class extends Tn{};Co.prototype.ValueTypeName="number";var Ro=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Dn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Gs=class extends Tn{InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.DefaultInterpolation=Tr;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends Tn{};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ar;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Tn{};Po.prototype.ValueTypeName="vector";var Lo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},Mm=new Lo,Io=class{constructor(t){this.manager=t!==void 0?t:Mm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ea=class extends ta{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xa=new xe,El=new H,Al=new H,Do=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;El.setFromMatrixPosition(t.matrixWorld),e.position.copy(El),Al.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Al),e.updateMatrixWorld(),Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Uo=class extends Do{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Uo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ho="\\[\\]\\.:\\/",Sm=new RegExp("["+Ho+"]","g"),Go="[^"+Ho+"]",wm="[^"+Ho.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",Go),Am=/(WCOD+)?/.source.replace("WCOD",wm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Go),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Go),Rm=new RegExp("^"+Em+Am+Tm+Cm+"$"),Pm=["material","materials","bones","map"],No=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Rm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=No;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lm=new Float32Array(1);var ia=class{constructor(t,e,n=0,s=1/0){this.ray=new Ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Oo(t,this,n,e),n.sort(Tl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Oo(t[s],this,n,e);return n.sort(Tl),n}};function Tl(i,t){return i.distance-t.distance}function Oo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Oo(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var de=Math.PI,ge="#f7fbff",Cn="#6b3a28",Wo=["#ffcf5a","#ff5a4d","#5fd38a","#5aa9ff"];function Kl(i){let{S:t,ft:e,U:n,N:s,H:r,m:o,f:a,calme:c,nuit:l,b:h,X:u}=i,d=(b,I,T,U,G,et,Z,bt,L=0,dt,q=Cn)=>{b.roof(I,T,U,G,et,Z,bt),b.roof(I*.94,T*.94,U+.1,ge,et,Z+T*.14,bt).box(I*.98,.1,U+.16,ge,et,Z-.03,bt);for(let xt=0;xt<L;xt++){let rt=et+(xt-(L-1)/2)*1.15,Ct=Z+T*.24;b.box(.5,.55,.7,"#fff3dc",rt,Ct,bt+U/2-.12).roof(.72,.36,.9,ge,rt,Ct+.55,bt+U/2-.1),dt.box(.28,.32,.06,"#fff",rt,Ct+.12,bt+U/2+.24),b.box(.04,.34,.08,q,rt,Ct+.11,bt+U/2+.25)}},p=(b,I,{x:T=0,y:U=.1,z:G=0,w:et=3.6,h:Z=1.1,n:bt=3,d:L=2.8,mur:dt="#fff3dc",bois:q=Cn,volet:xt="#2f8f6a",sous:rt=.22})=>{let Ct=G+L/2;b.box(et,Z*bt,L,dt,T,U,G);for(let M=0;M<=bt;M++)b.box(et+.08,.13,.1,q,T,U+M*Z-.06,Ct+.02);for(let M of[-1,1])b.box(.14,Z*bt,.12,q,T+M*(et-.1)/2,U,Ct+.02);let wt=Math.max(2,Math.round(et/1.15)),E=(et-.2)/wt;for(let M=0;M<bt;M++){let D=U+M*Z;for(let nt=1;nt<wt;nt++)b.box(.1,Z,.09,q,T-et/2+.1+nt*E,D,Ct+.02);for(let nt=0;nt<wt;nt++){let X=T-et/2+.1+(nt+.5)*E;if((nt===0||nt===wt-1)&&wt>2)for(let Rt of[-1,1])b.box(.07,Math.hypot(E*.8,Z*.86),.06,q,X,D+.02,Ct+.02,0,0,Rt*Math.atan2(E*.8,Z*.86));else{let Rt=Math.min(.46,E*.5);I.box(Rt,Z*.5,.06,"#fff",X,D+Z*.3,Ct+.03),b.box(.04,Z*.5,.08,q,X,D+Z*.3,Ct+.04).box(Rt+.06,.04,.08,q,X,D+Z*.55,Ct+.04);for(let At of[-1,1])b.box(.13,Z*.54,.05,xt,X+At*(Rt/2+.1),D+Z*.28,Ct+.07);b.box(Rt+.2,.1,.16,"#c0392f",X,D+Z*.18,Ct+.1).box(Rt+.22,.05,.18,ge,X,D+Z*.27,Ct+.1)}}}rt&&b.box(et+.12,.1,.1,q,T,U,Ct+.06)},x=(b,I,T,U,G,et,Z,bt=9,L=.35)=>{for(let dt=0;dt<=bt;dt++){let q=dt/bt;b.sph(.07,Wo[dt%4],I+(G-I)*q,T+(et-T)*q-Math.sin(q*de)*L,U+(Z-U)*q)}},v=(b,I,T,U,G,et=1,Z=4,bt=1)=>{b.cyl(.16*et,.2*et,.6*et,"#5d3826",T,U,G,8);for(let L=0;L<Z;L++){let dt=(1.35-L*(1/Z))*et*(1-L*.04),q=1.15*et,xt=U+(.5+L*.72)*et;if(b.add(new Ze(dt,q,12),L%2?"#23734f":"#1e6646",T,xt+q/2,G),b.add(new Ze(dt*.62,q*.5,12),ge,T,xt+q*.79,G),bt)for(let rt=0;rt<7;rt++){let Ct=rt/7*de*2+L*.5;I.sph(.085*et,Wo[(rt+L)%4],T+Math.cos(Ct)*dt*.86,xt+q*.13,G+Math.sin(Ct)*dt*.86)}}if(bt){let L=U+(.5+Z*.72+.55)*et;for(let dt=0;dt<5;dt++)I.box(.09*et,.62*et,.07*et,"#ffd75e",T,L-.31*et,G,0,0,dt*de/5)}},m=(b,I,T,U,G,et="#d6383f",Z=1,bt=0)=>{b.box(1.7*Z,.75*Z,1.1*Z,"#9a5f38",U,bt,G).box(1.78*Z,.09*Z,1.35*Z,"#c98d58",U,bt+.75*Z,G+.06*Z);for(let L of[-.8,.8])b.box(.1*Z,.75*Z,1*Z,"#7d4a2b",U+L*Z,bt+.8*Z,G);I.box(1.5*Z,.66*Z,.08*Z,"#fff",U,bt+.84*Z,G-.4*Z),b.roof(2.15*Z,.75*Z,1.6*Z,"#8a4b2c",U,bt+1.52*Z,G).roof(2.05*Z,.72*Z,1.68*Z,ge,U,bt+1.62*Z,G);for(let L=0;L<5;L++)b.box(.36*Z,.2*Z,.06*Z,L%2?"#fff":et,U+(L-2)*.36*Z,bt+1.38*Z,G+.78*Z);x(T,U-1*Z,bt+1.56*Z,G+.86*Z,U+1*Z,bt+1.56*Z,G+.86*Z,7,.12);for(let L=0;L<4;L++)b.sph(.1*Z,["#e0a04a","#c0392f","#e8c27a","#7a3b1e"][L],U-.55*Z+L*.36*Z,bt+.92*Z,G+.4*Z)},f=(b,I,T,U,G=1,et=1)=>{b.cyl(.03*G,.03*G,.5*G,"#e0582f",I,T,U,6).sph(.24*G,"#fff",I,T+.65*G,U,1.35,.85,.8).sph(.17*G,"#26365e",I-.22*G*et,T+.6*G,U,1.2,.6,.8),b.cyl(.05*G,.07*G,.4*G,"#fff",I+.24*G*et,T+.72*G,U,8,0,-.35*et).sph(.12*G,"#fff",I+.33*G*et,T+1.14*G,U).add(new Ze(.045*G,.42*G,8),"#e0582f",I+.6*G*et,T+1.1*G,U,0,0,-1.7*et)},w=(b,I,T,U,G=1,et="#c98232")=>{s(b,.36*G,.1*G,et,I-.33*G,T+.12*G,U,0),s(b,.36*G,.1*G,et,I+.33*G,T+.12*G,U,0),b.box(.16*G,.85*G,.16*G,et,I,T-.72*G,U,0,0,.75).box(.16*G,.85*G,.16*G,et,I,T-.72*G,U+.03*G,0,0,-.75);for(let Z=0;Z<6;Z++)b.box(.07*G,.07*G,.07*G,"#fff",I+[-.6,-.35,-.1,.15,.42,.62][Z]*G,T+[.3,.45,.2,.4,.42,.15][Z]*G,U+.1*G)},_=(b,I,T,U,G,et)=>{let Z=(bt,L,dt,q)=>b.add(new hn(bt,bt,L,40),dt,T,U,G+q,de/2);Z(et*1.14,.16,"#c9974a",0),Z(et,.2,"#1c2f66",.02),Z(et*.6,.22,"#26418a",.03),Z(et*.2,.28,"#e7b85a",.04),I.box(.08*et,.78*et,.05,"#fff6dc",T,U,G+.2,0,0,0).box(.1*et,.5*et,.05,"#fff6dc",T-.13*et,U-.06*et,G+.22,0,0,.5);for(let bt=0;bt<12;bt++){let L=bt*de/6;I.box(bt%3?.05*et:.09*et,.2*et,.06,"#ffe08a",T+Math.sin(L)*et*.82,U+Math.cos(L)*et*.82-.1*et,G+.14,0,0,-L)}},C=(b,I,T,U=1.7,G=1,et="#26365e",Z=1.42)=>{b.box(U+.14,G+.14,.08,et,T,.18,Z),I.box(U,G,.1,"#fff",T,.25,Z+.01)},z=(b,I,T,U,G)=>{b.box(U,.1,.5,"#8a5a3c",I,T,G);for(let et=0;et<=8;et++)b.box(.07,.5,.07,"#8a5a3c",I-U/2+et*U/8,T,G+.22);b.box(U,.08,.1,"#8a5a3c",I,T+.48,G+.22).box(U,.06,.14,ge,I,T+.56,G+.22)},B={c:"#a8443a"},k=[(b,I,T)=>{b.box(3.6,1.1,2.8,"#d9cbb8",0,.1),p(b,I,{y:1.2,n:1,h:1.15,mur:"#f3e2c2",volet:"#7d5a43"}),z(b,0,2.5,3.6,1.35),b.box(3.5,.6,2.5,"#8f6a4c",0,2.35),d(b,4.2,1.5,3.3,"#8a5242",0,3,0,0,I),b.box(1.2,.95,.1,"#5d3826",-.7,.1,1.42),I.box(.5,.42,.08,"#fff",.9,.5,1.42),b.box(.7,.55,.6,"#a86f45",2.3,0,1.4,.3).box(.72,.08,.62,ge,2.3,.55,1.4,.3)},(b,I,T)=>{b.box(3.8,1.2,2.8,"#e9dcc8",0,.1),C(b,I,-.6,1.9,.95,"#ff6a2b"),b.box(.7,1.05,.1,"#ff6a2b",1.25,.1,1.42),p(b,I,{w:3.8,y:1.3,n:2,h:1.05,mur:"#fff0d2",volet:"#ff6a2b"}),d(b,4.4,1.7,3.3,B.c,0,3.4,0,2,I),x(T,-1.9,1.4,1.62,1.9,1.4,1.62,11,.16)},(b,I,T)=>{b.box(2.6,1.2,2.8,"#e9dcc8",-.75,.1),C(b,I,-1,1.2,.95,"#ff6a2b"),p(b,I,{x:-.75,w:2.6,y:1.3,n:2,h:1.1,mur:"#fff0d2",volet:"#ff6a2b"}),d(b,3.1,1.7,3.3,B.c,-.75,3.5,0,1,I),b.box(1.7,3,2.5,"#26365e",1.35,.1,-.1);for(let U=0;U<3;U++)for(let G=0;G<2;G++)I.box(.7,.8,.08,"#fff",.98+G*.76,.3+U*.95,1.17);b.box(1.85,.14,2.7,ge,1.35,3.1,-.1).box(.9,.45,.7,"#9fb0cc",1.35,3.22,-.3);for(let U=0;U<8;U++)T.box(.08,.05,.05,U%3?"#7dffc4":"#5aa9ff",.75+U%4*.4,.42+(U>>2)*.95,1.24);x(T,-2,1.4,1.62,.5,1.4,1.62,8,.14)},(b,I,T)=>{b.box(3.2,6.6,1.9,"#1d3a6e",.35,.1,-.9);for(let U=0;U<6;U++)for(let G=0;G<4;G++)I.box(.56,.7,.08,"#fff",-.8+G*.76,.6+U*.98,.07);for(let U=0;U<14;U++)T.box(.09,.05,.05,U%3?"#7dffc4":"#5aa9ff",-.95+U%4*.76,3.55+(U>>2)*.98-(U>11?.98:0),.14);b.box(3.4,.18,2.1,ge,.35,6.7,-.9).box(1,.55,.8,"#9fb0cc",-.3,6.88,-.9).box(1,.55,.8,"#9fb0cc",1,6.88,-.9).cyl(.03,.05,1.5,"#26365e",1.75,6.88,-.6,6),T.sph(.1,"#ff5a4d",1.75,8.45,-.6),b.box(3.2,1.15,2,"#e9dcc8",-.5,.1,.5),C(b,I,-.8,1.5,.9,"#ff6a2b",1.52),p(b,I,{x:-.5,z:.5,d:2,w:3.2,y:1.25,n:1,h:1.15,mur:"#fff0d2",volet:"#ff6a2b"}),d(b,3.8,1.5,2.5,B.c,-.5,2.4,.5,2,I),x(T,-2.1,1.35,1.72,1.1,1.35,1.72,10,.16)}],Q=[(b,I,T)=>{b.box(4.2,2.1,2.9,"#c96f52",0,.1);for(let U=0;U<14;U++)b.box(.5,.05,.04,"#b05a40",-1.8+U%7*.6,.4+(U>6?1.45:0)+U%2*.14,1.46);for(let U of[-1.4,0,1.4])b.roof(1.4,.95,2.9,"#7f8aa3",U,2.2,0).roof(1.3,.9,2.98,ge,U,2.31,0),I.box(.75,.75,.1,"#fff",U,.95,1.43),b.box(.05,.78,.12,"#4d3226",U,.94,1.44).box(.8,.05,.12,"#4d3226",U,1.3,1.44);b.cyl(.28,.36,3.6,"#b05a40",1.75,1.6,-.9,12).cyl(.33,.33,.16,ge,1.75,5.2,-.9,12),b.box(1.2,.8,.12,"#4d3226",-.02,.1,1.47),b.cyl(.05,.05,1.2,"#4d3226",0,2.9,.6,6),w(b,0,4.4,.7,1.15,"#e0a03c")},(b,I,T)=>{v(b,T,.1,0,-.5,1.25,4),m(b,I,T,-1.45,1,"#d6383f",.95),m(b,I,T,1.55,1,"#2f8f6a",.95);for(let U of[-2.45,2.55])b.cyl(.05,.06,3,"#26365e",U,0,1.9,7),T.sph(.15,"#ffe2a0",U,3.1,1.9);x(T,-2.45,3,1.9,2.55,3,1.9,15,.8)},(b,I,T)=>{b.box(4.2,1.2,2.9,"#eaf3f4",0,.1),C(b,I,.9,1.6,.9,"#3f86c9",1.47),b.box(.95,1.1,.1,"#3f86c9",-.9,.1,1.48).box(1.5,.12,.8,"#3f86c9",-.9,1.25,1.8).box(1.55,.07,.85,ge,-.9,1.37,1.8),p(b,I,{w:4.2,d:2.9,y:1.3,n:2,h:1.1,mur:"#f7fbfb",bois:"#4a7ba8",volet:"#8fc4e0"}),d(b,4.8,1.9,3.4,"#5c7396",0,3.5,0,2,I,"#4a7ba8"),b.cyl(.62,.4,.3,"#8a6a4a",1.5,4.9,-.2,12).box(.7,.9,.7,"#c9b8a8",1.5,4.1,-.2),f(b,1.35,5.1,-.2,1.1,-1),f(b,1.75,5.05,-.1,.75,1)},(b,I,T)=>{let U="#d99a86",G="#c98672",et="#efc0ae";b.box(4.6,.3,3.6,G,0,0,.1).box(4.4,2.5,2.8,U,0,.3);for(let Z of[-1.6,1.6])b.box(.5,3.2,.5,G,Z,.3,1.5).add(new Ze(.4,1.1,4),et,Z,4,1.5,0,de/4).add(new Ze(.22,.4,4),ge,Z,4.45,1.5,0,de/4),I.box(.5,1.1,.08,"#fff",Z*.6,.9,1.41),b.roof(.7,.5,.12,et,Z*.6,2,1.45);b.box(.95,1.4,.1,"#5b2f2a",0,.3,1.42).roof(1.3,.8,.14,et,0,1.7,1.46),b.box(4.6,.16,3,ge,0,2.8,0),b.box(2.9,3.2,2.5,U,0,2.9,0);for(let Z of[-1.4,1.4])for(let bt of[-1.15,1.2])b.box(.34,3.5,.34,G,Z,2.9,bt).add(new Ze(.26,.9,4),et,Z,6.85,bt,0,de/4);_(b,T,0,4.55,1.3,1.08),b.box(3.1,.16,2.7,ge,0,6.1,0),b.add(new Ze(1.55,2.6,4),"#6f8f86",0,7.5,0,0,de/4).add(new Ze(.75,1.2,4),ge,0,8.3,0,0,de/4),T.sph(.14,"#ffd75e",0,8.95,0)}],S=[4.6,5.4,5.2,6.2,8.6],R=[0,6.6,12.6,18.8,26];function K(b){let I=l(),T=new Un,U=new Me;T.add(U);let G=document.createElement("canvas");G.width=2,G.height=128;let et=G.getContext("2d"),Z=et.createLinearGradient(0,0,0,128);(I?[[0,"#0d1737"],[.6,"#2a3b7d"],[1,"#6a5c9a"]]:[[0,"#5f8fd0"],[.5,"#a9c5ea"],[1,"#ffdcc4"]]).forEach(St=>Z.addColorStop(...St)),et.fillStyle=Z,et.fillRect(0,0,2,128);let bt=new hi(G);bt.colorSpace=Te,T.background=bt,T.fog=new as(I?"#3d4585":"#d8dcf0",27,60);let L=r(T,{left:-24,right:24,top:16,bottom:-12,near:1,far:60},I);L.position.set(4,17,15),L.target.position.set(13,0,0),L.target.updateMatrixWorld(),I||(L.color.set("#ffe2c8"),L.intensity=2.1);let dt=new t,q=new t,xt=new t;dt.box(90,.4,18,I?"#c3d0f0":"#f2f7fe",13,-.42,-5.4).box(90,.12,.5,ge,13,-.02,3.9).box(90,1,.45,"#b9a797",13,-1.02,4).box(90,.5,.6,"#b9a797",13,-.75,10.4).box(90,.14,8,ge,13,-.26,14.3);for(let St=-14;St<34;St++)dt.box(.05,.02,.5,"#a39182",St*1.85,-.5,4.21);let rt=new le(new Si(90,7),new he({color:I?"#25397a":"#6f9fcb"}));rt.userData.own=1,rt.rotation.x=-de/2,rt.position.set(13,-.62,7.3),U.add(rt);for(let St=0;St<26;St++)xt.box(.9+St%4*.5,.01,.07,I?"#ffcf7a":"#e6f1fb",-14+St*2.1,-.6,4.9+St*7%10*.5);for(let[St,It,mt]of[[3.3,-1.1,1],[9.7,-1.2,.8],[15.7,-1.2,1.05],[22.3,-.9,.95],[30,.2,1.2],[-3.9,0,1.1],[33,-1,.9]])v(dt,q,St,0,It,mt*.62,4,0);let Ct=I?["#4b5690","#5a5288","#46608f","#5d5a92"]:["#e8cdbf","#f0dfc2","#cfdcea","#e2d0dd"];for(let St=0;St<17;St++){let It=2.5+St*37%5*.42,mt=-15+St*3.3,O=2.7;dt.box(O,It,2,Ct[St%4],mt,0,-9.5);for(let ft of[-1.2,-.4,.4,1.2])dt.box(.07,It,.06,I?"#2d3768":"#a98876",mt+ft,0,-8.48);for(let ft=1;ft<3;ft++)dt.box(O,.07,.06,I?"#2d3768":"#a98876",mt,ft*It/3,-8.48);dt.roof(O+.4,2.1,2.3,I?"#7f8cc4":"#eef4fc",mt,It,-9.5);for(let ft=0;ft<2;ft++)(St+ft)%3&&q.box(.3,.42,.06,I?"#ffd27a":"#ffe2a6",mt-.8+ft*1.6,It*.42,-8.45)}let wt=I?"#5d5587":"#d9b3ac",E=I?"#524b7c":"#cba39d",M=9.6;dt.box(6,6.2,3,wt,M,0,-14).box(2.3,4,2.4,wt,M-1.8,6.2,-14).box(2.5,1.4,2.5,wt,M+1.8,6.2,-14);for(let St of[-2.9,-.6,.6,3])dt.box(.3,8,.3,E,M+St,0,-12.4);dt.add(new An(.95,.14,8,24),E,M,4.6,-12.45),q.add(new hn(.8,.8,.05,24),I?"#ffcf7a":"#f6ddc8",M,4.6,-12.5,de/2);for(let St=0;St<4;St++)dt.cyl(.95-St*.22,1.1-St*.22,1.3,St%2?E:wt,M-1.8,10.2+St*1.15,-14,8);dt.cyl(.02,.3,2.2,E,M-1.8,14.7,-14,8);let D=[-2.6,3.4,9.6,15.7,22.3,29.4];for(let St of D)dt.cyl(.05,.07,2.5,"#26365e",St,0,3.5,7).box(.34,.06,.34,ge,St,2.86,3.5),q.sph(.18,"#ffe6ae",St,2.65,3.5);for(let St=0;St+1<D.length;St++)x(q,D[St],2.45,3.5,D[St+1],2.45,3.5,13,.75);U.add(dt.mesh());let nt=[k[b],...Q].map((St,It)=>{let mt=It&&b<It-1,O=new Me,ft=new t(mt?.55:0),Et=new t(mt?.4:0),zt=new t(mt?.6:0);St(ft,Et,zt);let kt=new he({vertexColors:!0,color:mt?I?"#56669c":"#c3cfe2":I?"#ffd27a":"#ffe3a8"}),ne=Et.mesh(kt,0);ne.userData.own=1,O.add(ft.mesh(),ne),zt.p.length&&O.add(zt.mesh(a,0));let Ft=new le(new ln(4.9,S[It]+1,5),new he({visible:!1}));return Ft.position.set(0,S[It]/2,.5),Ft.userData.i=It,O.add(Ft),O.position.x=R[It],O.hit=Ft,U.add(O),O});U.add(q.mesh(a,0),xt.mesh(a,0));let X=new t,gt=new t;X.box(4.6,.4,1.3,"#8a4b2c",0,0).box(.8,.3,.9,"#8a4b2c",2.6,.1).box(4.7,.08,1.4,"#c98d58",0,.4).box(3,.08,1.2,"#d6383f",-.2,1.45).box(3.05,.07,1.25,ge,-.2,1.53);for(let St of[-1.6,1.2])for(let It of[-.5,.5])X.cyl(.04,.04,1.1,"#5d3826",St,.42,It,6);for(let St of[-1.1,-.2,.7])X.cyl(.14,.2,.42,["#2a62c4","#ffcb55","#15936d"][Math.round(St+1.1)]||"#ff6a2b",St,.5,.15).sph(.15,"#e9b48c",St,1.05,.15);x(gt,-1.75,1.45,.66,1.35,1.45,.66,10,.14);let Rt=new Me;Rt.add(X.mesh(o,0),gt.mesh(a,0)),Rt.position.set(6,-.6,7.2),U.add(Rt);let At=new Me;for(let[St,It]of[[0,0],[1.1,.5],[-.9,.7]]){let mt=new t;mt.sph(.26,"#fff",St,0,It,1.5,.8,.9).cyl(.05,.06,.42,"#fff",St+.3,.1,It,7).sph(.09,"#fff",St+.34,.55,It).box(.14,.05,.05,"#ff8a3c",St+.45,.52,It),At.add(mt.mesh(o,0))}At.position.set(17,-.55,8.2),U.add(At);let Nt=[["#d6383f",-2,.45],["#2a62c4",8.6,-.35],["#8a48b8",14,.3],["#15936d",20.4,-.42],["#ffcb55",28,.36]].map(([St,It,mt],O)=>{let ft=e(St,["#d6383f","#fff","#2f8f6a","#ffcb55","#2a62c4"][O],["#e9b48c","#8a5a3c","#f3cba5","#b87c55","#e9b48c"][O]),Et=new t;return Et.add(new An(.17,.07,6,14),["#fff","#ffcb55","#ff6a2b","#fff","#d6383f"][O],0,.76,0,de/2).sph(.07,"#fff",0,1.24,0),ft.body.add(Et.mesh(o,0)),ft.position.set(It,0,3.05-O%2*.35),ft.v=mt,ft.rotation.y=mt>0?1.5:-1.5,U.add(ft),ft}),Ht=[[R[1]+1.75,5.6,-.9],[-.4,4.6,-.6]].flatMap(([St,It,mt])=>[0,1,2].map(O=>{let ft=new le(new ui(.3,8,6),new he({color:I?"#8790bd":"#ffffff",transparent:!0,opacity:.6}));return ft.userData.own=1,ft.b=[St,It,mt,O/3],ft.position.set(St,It+O*.5,mt),U.add(ft),ft})),Jt=320,yt=new Float32Array(Jt*3);for(let St=0;St<Jt;St++)yt[St*3]=Math.random()*46-10,yt[St*3+1]=Math.random()*13,yt[St*3+2]=Math.random()*14-4;let ee=new Re;ee.setAttribute("position",new ae(yt,3));let Kt=new li(ee,new qn({color:"#ffffff",size:.11,fog:!1}));Kt.userData.own=1,Kt.frustumCulled=!1,U.add(Kt);let Zt=new t;Zt.sph(.62,"#e0312f",0,.1).cyl(.14,.16,.16,"#ffd75e",0,.66,0,10).cyl(.15,.1,.46,"#fff",0,.02,.5,10).sph(.12,"#fff",0,-.2,.56).add(new Ze(.26,.44,12),"#e0312f",0,-.62,0,de);let Ot=Zt.mesh(a,0);U.add(Ot);let Ut=[];return{s:T,g:U,G:nt,mark:Ot,ppl:Nt,anim:(St,It)=>{Rt.position.x=St*1.1%60-18,Rt.position.y=-.6+Math.sin(St*1.6)*.04,Rt.rotation.z=Math.sin(St*1.3)*.015,At.position.x=17+Math.sin(St*.12)*6,At.position.y=-.55+Math.sin(St*2)*.02,At.rotation.y=Math.cos(St*.12)>0?0:de;let mt=ee.attributes.position.array;for(let O=0;O<Jt;O++)mt[O*3+1]-=It*(.7+O%5*.16),mt[O*3]+=Math.sin(St+O)*It*.25,mt[O*3+1]<-.4&&(mt[O*3+1]=13);ee.attributes.position.needsUpdate=!0;for(let O of Ht){let ft=(St*.22+O.b[3])%1;O.position.set(O.b[0]+ft*.7,O.b[1]+ft*2.1,O.b[2]),O.scale.setScalar(.5+ft*1.3),O.material.opacity=.6*(1-ft)}for(let O=Ut.length-1;O>=0;O--){let ft=Ut[O];ft.l-=It*.75;let Et=ft.geometry.attributes.position.array;for(let zt=0;zt<ft.v.length;zt+=3)ft.v[zt+1]-=It*1.6,Et[zt]+=ft.v[zt]*It,Et[zt+1]+=ft.v[zt+1]*It,Et[zt+2]+=ft.v[zt+2]*It;ft.geometry.attributes.position.needsUpdate=!0,ft.material.opacity=Math.max(0,ft.l),ft.l<=0&&(U.remove(ft),ft.geometry.dispose(),ft.material.dispose(),Ut.splice(O,1))}},fusee:St=>{if(c())return;let It=90,mt=new Float32Array(It*3),O=new Float32Array(It*3),ft=6.5+Math.random()*3,Et=St+(Math.random()-.5)*12;for(let ne=0;ne<It;ne++){let Ft=Math.random()*de*2,Se=Math.acos(2*Math.random()-1),Ae=2+Math.random()*1.2;mt[ne*3]=Et,mt[ne*3+1]=ft,mt[ne*3+2]=-4,O[ne*3]=Math.sin(Se)*Math.cos(Ft)*Ae,O[ne*3+1]=Math.cos(Se)*Ae,O[ne*3+2]=Math.sin(Se)*Math.sin(Ft)*Ae}let zt=new Re;zt.setAttribute("position",new ae(mt,3));let kt=new li(zt,new qn({color:[...Wo,"#ffffff","#ff8ad0"][Math.random()*6|0],size:.2,transparent:!0,fog:!1}));kt.userData.own=1,kt.frustumCulled=!1,kt.v=O,kt.l=1.15,U.add(kt),Ut.push(kt)},K:S}}let ut=(b,I,T,U,G,et="#26365e")=>{b.cyl(G,G,.08,et,I,T,U,18);for(let Z=0;Z<5;Z++)b.box(G*1.5,.03,G*.26,"#cfd8e8",I,T+.08,U,Z*de/5);b.cyl(G*.24,G*.24,.06,"#ff6a2b",I,T+.08,U,12)},Mt={robot:(b,I)=>{b.cyl(.5,.58,.28,"#26365e").cyl(.26,.32,.3,"#ff6a2b",0,.28).box(.24,.95,.26,"#ff6a2b",-.12,.55,0,0,0,.35).sph(.2,"#26365e",-.42,1.4).box(.2,.85,.22,"#ff6a2b",-.02,1.2,0,0,0,-1.15).sph(.14,"#26365e",.38,1.6).cyl(.06,.06,.3,"#9fb0cc",.42,1.28).box(.3,.06,.12,"#9fb0cc",.42,1.24),w(b,.42,1.12,.04,.32),I.box(.1,.07,.04,"#7dffc4",.1,.4,.31)},four:(b,I)=>{b.box(1.5,1.35,.95,"#b9553d").box(1.58,.1,1.02,"#5d3826",0,1.35).box(1.15,.62,.08,"#26365e",0,.45,.46).cyl(.14,.16,.7,"#5d3826",.5,1.45,-.2),I.box(1,.46,.06,"#ffab45",0,.53,.49).box(.3,.1,.04,"#7dffc4",-.4,1.17,.49),w(b,0,.82,.55,.24,"#8a5424")},tpe:(b,I)=>{b.box(1.5,.7,.8,"#9a5f38").box(1.6,.08,.9,"#c98d58",0,.7).box(1.64,.05,.94,ge,0,.02),b.box(.42,.14,.62,"#26365e",.2,.78,.05,.25,-.18),I.box(.3,.03,.2,"#8fe3ea",.17,.91,-.08,.25,-.18),b.cyl(.14,.11,.28,"#d6383f",-.45,.78,.1,12).cyl(.15,.15,.04,"#fff",-.45,1.04,.1,12)},moni:(b,I)=>{b.cyl(.36,.42,.08,"#9fb0cc").cyl(.05,.05,1,"#9fb0cc",0,.08).box(.95,.66,.16,"#f7fbfb",0,.95).box(1,.06,.2,"#3f86c9",0,1.61),I.box(.8,.48,.03,"#12345a",0,1.04,.09);for(let T=0;T<7;T++)I.box(.09,[.05,.05,.26,.05,.34,.05,.05][T],.03,"#7dffc4",-.33+T*.11,1.24-[0,0,.08,0,.14,0,0][T],.11);I.box(.16,.08,.03,"#ffcb55",.26,1.1,.11)},ecran:(b,I)=>{b.box(.9,.1,.5,"#26365e").box(.12,.6,.12,"#26365e",0,.1).box(1.7,1.05,.12,"#26365e",0,.65),I.box(1.56,.9,.03,"#1c2f66",0,.73,.07).add(new hn(.34,.34,.03,24),"#ffe08a",0,1.18,.09,de/2).add(new hn(.28,.28,.04,24),"#26418a",0,1.18,.1,de/2).box(.04,.22,.03,"#fff",0,1.18,.13).box(.04,.16,.03,"#fff",-.05,1.12,.13,0,0,.8)},lb:(b,I)=>{b.box(1.5,.35,.8,"#5d6a88").box(1.56,.36,.76,"#7a3fa0",0,.35).box(.1,.7,.1,"#26365e",0,.7);for(let T of[-1,1])b.box(.5,.14,.12,"#ffcb55",T*.3,1.12+.1,0,0,0,T*.5).add(new Ze(.16,.26,4),"#ffcb55",T*.6,1.46,0,0,0,-T*1.05);for(let T=0;T<4;T++)I.box(.14,.08,.03,T%2?"#7dffc4":"#37a0ff",-.5+T*.32,.5,.39)},nas:(b,I)=>{b.box(1.25,1.2,.95,"#3c4d78").box(1.32,.1,1.02,"#26365e",0,1.2).cyl(.36,.36,.1,"#c9d3e4",0,.52,.5,24,de/2),b.add(new An(.2,.04,8,18),"#ffcb55",0,.57,.58);for(let T=0;T<3;T++)b.box(.5,.04,.04,"#ffcb55",0,.55,.58,0,0,T*1.047);I.box(.08,.08,.03,"#7dffc4",.48,1.02,.48)},a_cpu:(b,I,T)=>{let U={4:1,8:2,16:3}[T.v]||1;b.box(1.3,.08,1.3,"#0f7556",0,.16).box(.95,.1,.95,"#c9d3e4",0,.24);for(let G=0;G<4+U*2;G++)b.box(1.05,.2+U*.12,.05,"#9fb0cc",0,.34,-.46+G*.92/(3+U*2));ut(b,0,.56+U*.12,0,.44,["#26365e","#2a62c4","#7a3fa0"][U-1]),I.box(.1,.05,.05,"#7dffc4",.56,.26,.56)},a_ram:(b,I,T)=>{let U={8:"#2f8f6a",16:"#2a62c4",32:"#7a3fa0",64:"#ff6a2b"}[T.v];for(let G of[-.24,.24]){b.box(.24,.14,1.5,"#26365e",G,.16).box(.07,.55,1.36,U,G,.3);for(let et=0;et<4;et++)b.box(.11,.24,.22,"#14264a",G,.42,-.5+et*.33);I.box(.09,.05,1.3,"#8fe3ea",G,.85)}},a_disk:(b,I,T)=>{if(T.lent)b.box(1.4,.3,1.05,"#c9d3e4",0,.16).cyl(.42,.42,.04,"#eef2fa",-.12,.46,0,26).cyl(.1,.1,.06,"#5d6a88",-.12,.48,0,14).box(.5,.03,.06,"#26365e",.25,.51,.2,.6);else{b.box(1.4,.16,1.05,"#26365e",0,.16).box(1.1,.02,.5,T.v>1?"#7a3fa0":"#2a62c4",0,.32,-.1);for(let U=0;U<T.v;U++)b.box(.18,.03,.18,"#ffcb55",-.4+U*.28,.33,.35)}I.box(.1,.05,.05,"#7dffc4",.58,.28,.54)},a_alim:(b,I,T)=>{b.box(1.35,.75,1.05,"#8e9ab5",0,.16).box(1.36,.2,1.06,{300:"#2f8f6a",500:"#2a62c4",750:"#d6383f"}[T.v],0,.5),ut(b,0,.9,0,.4),I.box(.12,.08,.04,"#ffcb55",.5,.3,.54)}},V=(b,I=Cn)=>{for(let[T,U]of[[-2.85,4],[2.85,4]]){b.box(U,.09,.06,I,T,.95,-4.33);for(let G of[-1.9,-.65,.65,1.9])b.box(.1,1.7,.06,I,T+G,0,-4.33);for(let G of[-1.27,1.27])b.box(.07,1,.05,I,T+G,.02,-4.33,0,0,.85*Math.sign(G))}for(let T=0;T<5;T++)b.box(.06,1.1,.1,I,-4.73,0,-3.4+T*1.9)},tt=(b,I,T,U,G="#26365e",et=0)=>{b.box(.95,2,.8,G,T,0,U,et);for(let Z=0;Z<6;Z++){let bt=.14+Z*.3;if(et){b.box(.05,.22,.66,"#4d649a",T+.48,bt,U);for(let L=0;L<4;L++)I.box(.03,.06,.06,(Z+L)%3?"#7dffc4":"#37a0ff",T+.51,bt+.08,U-.2+L*.11)}else{b.box(.82,.22,.05,"#4d649a",T,bt,U+.4);for(let L=0;L<4;L++)I.box(.06,.06,.03,(Z+L)%3?"#7dffc4":"#37a0ff",T-.05+L*.11,bt+.08,U+.43)}}},at={usine:{f:["#e9d3b4","#dcc29e"],w:"#fff1dc",t:"#c0522f",bg:["#f3d9c0","#2c2233"],c:"#c0392f",d:(b,I)=>{V(b),b.box(2.5,.5,.7,"#8e9ab5",-3.1,0,-3.8).box(2.5,.08,.6,"#26365e",-3.1,.5,-3.8);for(let T=0;T<4;T++)w(b,-4+T*.6,.9,-3.7,.3);b.box(1.1,.9,.8,"#e9dcc8",3.6,0,-3.8,.15).box(.9,.5,.6,"#d9c6a6",2.5,0,-3.8,-.1),w(b,2.9,1.5,-4.28,.5,"#e0a03c")}},noel:{f:["#f4f8fe","#e6eef9"],w:"#8a4b2c",t:"#5d3826",bg:["#c9d9f2","#141f47"],c:"#d6383f",d:(b,I)=>{v(b,I,-3.7,0,-2.9,.75,4),b.box(3.9,.12,.34,ge,-2.85,1.86,-4.45).box(3.9,.12,.34,ge,2.85,1.86,-4.45),x(I,-4.7,1.7,-4.28,-1,1.7,-4.28,10,.3),x(I,1,1.7,-4.28,4.7,1.7,-4.28,10,.3);for(let[T,U,G,et]of[[-2.7,-3.5,"#d6383f",.55],[-2.2,-3.2,"#2a62c4",.4],[3.9,-3.3,"#2f8f6a",.5]])b.box(et,et*.8,et,G,T,0,U,.3).box(et*1.02,et*.82,et*.16,"#ffcb55",T,0,U,.3);for(let T=0;T<9;T++)b.sph(.35+T%3*.12,ge,-4.4+T*2.3%9,-.12,4.1-T%2*.3,1.5,.5,1)}},clinique:{f:["#e3f0f2","#d3e5ea"],w:"#f9fdfd",t:"#3f86c9",bg:["#d3e8f0","#17294a"],c:"#3f86c9",d:(b,I)=>{for(let T of[-3.9,-2.8]){b.box(.8,.5,.5,"#fff",T,.35,-3.7).box(.7,.16,.4,["#ffd9c7","#bfe0ef"][T>-3?1:0],T,.8,-3.7).sph(.13,"#f3cba5",T-.2,.98,-3.7);for(let U of[-.32,.32])b.box(.06,.35,.4,"#9fb0cc",T+U,0,-3.7)}f(b,3.4,.1,-3.7,1.15,-1),b.cyl(.5,.4,.14,"#8a6a4a",3.4,0,-3.7,12);for(let T=0;T<3;T++)b.box(.5,.5,.04,["#ffcb55","#bfe0ef","#ffd9c7"][T],1.9+T*.75,.95,-4.32)}},horloge:{f:["#f0d8cc","#e6c8ba"],w:"#e0aa98",t:"#b5745f",bg:["#f0d2c6","#2a1f3d"],c:"#c9974a",d:(b,I)=>{for(let T of[-4.4,-1.5,1.5,4.4])b.cyl(.18,.22,2,"#f3cfc0",T,0,-4.15,12).box(.5,.16,.5,"#f3cfc0",T,2,-4.15);_(b,I,-2.95,1.05,-4.3,.78);for(let[T,U,G]of[[2.5,.9,.5],[3.25,1.35,.32],[3.5,.65,.26]]){s(b,G,.08,"#c9974a",T,U,-4.2,0);for(let et=0;et<8;et++)b.box(.1,.1,.12,"#c9974a",T+Math.cos(et*de/4)*(G+.1),U-.05+Math.sin(et*de/4)*(G+.1),-4.2);b.cyl(.07,.07,.16,"#8a5a3c",T,U,-4.2,10,de/2)}}},dc:{f:["#cfd8ea","#c2cde2"],w:"#eef3fc",t:"#ff6a2b",bg:["#d7e0f2","#121c3c"],c:"#ff6a2b",d:(b,I)=>{for(let T of[-4.1,-3.1,-2.1,2.1,3.1,4.1])tt(b,I,T,-3.9);for(let T of[-2.85,2.85])b.box(4,.1,.1,Cn,T,2,-4.4);for(let T=0;T<3;T++)b.box(.5,.02,.5,"#aab7d2",-4.2,.005,.5+T*.6)}},atelier:{f:["#d9b48a","#cda577"],w:"#fff0d2",t:"#ff6a2b",bg:["#f6dfbd","#241c33"],c:"#ff6a2b",sans:1,d:(b,I)=>{V(b),b.box(1.75,1.7,.2,"#fff0d2",0,0,-4.45).box(1.75,.2,.26,"#ff6a2b",0,1.7,-4.45),I.box(1.3,.8,.05,l()?"#2f3f7c":"#bfe0f5",0,.7,-4.33),b.box(1.5,.08,.1,Cn,0,.62,-4.32).box(.07,.9,.1,Cn,0,.66,-4.32).box(1.5,.08,.14,ge,0,.7,-4.28),b.box(8.4,.16,6.6,"#b98552",0,-.06,-.05).box(7.6,.06,5.9,"#5d6a88",0,.06,0).box(7.3,.04,5.6,"#0f7556",0,.14,0);for(let[T,U,G,et]of[[0,-2.95,7.6,.14],[0,2.95,7.6,.14],[-3.75,0,.14,5.9],[3.75,0,.14,5.9]])b.box(G,.75,et,"#8e9ab5",T,.06,U);for(let T=0;T<7;T++)b.box(.04,.02,4.6,"#38b58a",-2.9+T*.95,.18,0);for(let T=0;T<5;T++)b.box(6.4,.02,.04,"#38b58a",0,.18,-2+T);for(let T=0;T<9;T++)b.cyl(.07,.07,.2,["#26365e","#c9974a"][T%2],-3.2+T*.8,.16,2.5,8);[["#ff6a2b",-3.9],["#2a62c4",-3.4],["#ffcb55",-2.9],["#15936d",-2.4]].forEach(([T,U],G)=>b.box(.09,.55+G%2*.14,.06,T,U,.9,-4.27).box(.22,.12,.06,"#5d6a88",U,1.42+G%2*.14,-4.27));for(let T=0;T<3;T++)b.box(.6,.35,.3,["#d6383f","#ffcb55","#2f8f6a"][T],2.2+T*.75,1,-4.2)}}},lt=[[7.2,6],[8.4,6.6],[9.8,7.6],[11.2,8.6]],pt=[["#c79a68","#ba8c5a"],["#e0b988","#d4ab78"],["#cfd8ea","#c2cde2"],["#dbe4f5","#cbd7ee"]],ct=["#e9d8bd","#fff0d2","#f1f5fd","#ffffff"],_t=["#8a5a3c","#ff6a2b","#2a62c4","#ff6a2b"];function vt(b){let I=b.lvl,[T,U]=lt[I],G=new Un,et=new Me,Z=l();G.add(et);let bt=document.createElement("canvas");bt.width=2,bt.height=8;let L=bt.getContext("2d");L.fillStyle=Z?"#1b2a50":["#e6cfae","#fbdca6","#cfe0fb","#ffe0c9"][I],L.fillRect(0,0,2,8);let dt=new hi(bt);dt.colorSpace=Te,G.background=dt,r(G,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-5,13,8);let q=new t,xt=new t,rt=Math.round(U/.6);q.box(T+.5,.35,U+.5,ct[I],0,-.42);for(let nt=0;nt<rt;nt++)q.box(T,.07,U/rt,pt[I][nt%2],0,-.07,-U/2+U/rt*(nt+.5));q.box(T+.4,2.9,.2,ct[I],0,0,-U/2-.1).box(T+.46,.2,.28,_t[I],0,2.9,-U/2-.1).box(.2,1.8,U,ct[I],-T/2-.1,0,0).box(.28,.16,U,_t[I],-T/2-.1,1.8,0);for(let nt=0;nt<=Math.round(T/1.4);nt++)q.box(.12,2.9,.08,Cn,-T/2+.08+nt*(T-.16)/Math.round(T/1.4),0,-U/2+.03);q.box(T,.1,.08,Cn,0,1.45,-U/2+.03).box(T,.1,.08,Cn,0,.02,-U/2+.03);for(let nt=0;nt<3;nt++)q.box(.08,1.8,.1,Cn,-T/2+.03,0,-U/2+1.2+nt*(U-2)/2);for(let nt of I>1?[-T/2+2.1,0,T/2-2.1]:[T/2-1.75])q.box(1.15,.95,.06,"#fff",nt,1.65,-U/2+.07),xt.box(1,.8,.05,Z?"#2f3f7c":"#cfe6f7",nt,1.72,-U/2+.1),q.box(.05,.8,.08,Cn,nt,1.72,-U/2+.12).box(1.2,.07,.14,ge,nt,1.6,-U/2+.14);if(I===0&&q.box(.7,.55,.6,"#c78a5a",T/2-.8,0,U/2-.9,.3).box(.55,.45,.5,"#d99b68",T/2-.85,.55,U/2-.9,-.2),I>1)for(let nt=0;nt<5;nt++)xt.box(T-2.4,.015,.05,nt%2?"#8fd6ff":"#bfe6ff",0,.01,-U/2+2.5+nt*.09);let Ct=[1,2,3,5][I],wt=b.serveurs||[];for(let nt=0;nt<Ct;nt++){let X=-T/2+.85+nt*1.12,gt=-U/2+.6;q.box(1,2.15,.85,"#1b2a50",X,0,gt).box(1.04,.08,.9,"#26365e",X,2.15,gt);for(let Rt=0;Rt<3;Rt++){let At=wt[nt*1+Rt*Ct],Nt=.2+Rt*.62;if(At){q.box(.88,.46,.07,At,X,Nt,gt+.42);for(let Ht=0;Ht<4;Ht++)xt.box(.07,.07,.03,Ht%3?"#7dffc4":"#fff",X-.28+Ht*.13,Nt+.28,gt+.47),q.box(.12,.1,.03,"#14264a",X-.28+Ht*.17,Nt+.08,gt+.46)}else q.box(.88,.46,.04,"#26365e",X,Nt,gt+.42)}}q.box(2,.1,.9,"#c98d58",.6,.72,.1);for(let nt of[-.9,.9])for(let X of[-.36,.36])q.box(.1,.72,.1,"#8a5a3c",.6+nt,0,.1+X);q.box(1.05,.16,.65,"#5d6a88",.45,.82,.1).box(.95,.03,.55,"#0f7556",.45,.98,.1),ut(q,.25,1,.05,.16),q.box(.07,.16,.42,"#2a62c4",.62,1,.1).box(.07,.16,.42,"#2a62c4",.75,1,.1).box(.1,.05,.36,"#ff6a2b",1.3,.82,.2,.5),et.add(q.mesh()),xt.p.length&&et.add(xt.mesh(a,0));let E=e("#ff6a2b","#ffcb55");E.position.set(-.75,0,.35),E.rotation.y=.5,et.add(E);let M={malo:["#ff6a2b",1.9,1.5],ines:["#2a62c4",-1.5,1.6],sacha:["#15936d",2.2,-.7]},D=b.team.map(nt=>{let X=e(M[nt][0],nt==="ines"?"#fff":"#ffcb55");return X.position.set(M[nt][1],0,M[nt][2]),et.add(X),X});return{s:G,g:et,W:T,D:U,lvl:I,o:{},gens:[E,...D],fx:[],night:Z,team:b.team.join()}}let Lt=(b,I="#26365e")=>b.box(.7,.62,.7,"#f4f7fb").box(.8,.07,.8,I,0,.62),ot={u1:{p:(b,I)=>[b/2-.75,-I/2+1.1],r:-de/2,f:(b,I)=>{b.box(1,.2,.75,"#5d3826").box(.95,1.5,.7,"#2f8f6a",0,.2).box(1.06,.12,.8,"#26735a",0,1.7).box(.6,.25,.5,"#2f8f6a",0,1.82);for(let T=0;T<9;T++)b.box(.24,.24,.04,T%2?"#48b58c":"#e8f5ee",-.28+T%3*.28,.82+(T/3|0)*.28,.36);b.box(.5,.36,.05,"#26365e",0,.36,.36),I.box(.4,.26,.04,"#ffab45",0,.41,.38)}},u2:{p:(b,I)=>[b/2-3.1,-I/2+.16],f:(b,I)=>{w(b,0,2.2,.06,.6,"#e0a03c")}},n1:{p:(b,I)=>[-b/2+1,I/2-1.1],f:(b,I)=>{v(b,I,0,0,0,.62,4),b.box(.4,.3,.4,"#d6383f",.75,0,.35,.3).box(.42,.31,.08,"#ffcb55",.75,0,.35,.3)}},n2:{p:(b,I)=>[b/2-.7,.35],f:(b,I)=>{Lt(b,"#d6383f");for(let T=0;T<3;T++){b.cyl(.36-T*.1,.36-T*.1,.04,"#c98d58",0,.75+T*.3,0,18);for(let U=0;U<4;U++)b.cyl(.02,.02,.3,"#8a5a3c",Math.cos(U*1.57)*(.3-T*.1),.75+T*.3,Math.sin(U*1.57)*(.3-T*.1),5);b.sph(.06,["#d6383f","#fff","#ffcb55"][T],.12,.86+T*.3,.08)}for(let T=0;T<5;T++)b.box(.75,.02,.12,"#e8c27a",0,1.66,0,T*de/5,.12);I.sph(.06,"#ffcf5a",.36,.8,.2).sph(.06,"#ffcf5a",-.36,.8,.2)}},c1:{p:(b,I)=>[-b/2+.75,-.6],f:(b,I)=>{b.cyl(.4,.32,.16,"#8a6a4a",0,0,0,12),f(b,0,.12,0,1.05,1)}},c2:{p:(b,I)=>[b/2-2.1,-I/2+.6],f:(b,I)=>{Mt.nas(b,I)}},z1:{p:(b,I)=>[b/2-.7,I/2-.9],f:(b,I)=>{Lt(b,"#4b2a86"),b.box(.46,.38,.2,"#ffcb55",0,.7),s(b,.15,.04,"#9fb0cc",0,1.1,0),b.box(.08,.14,.04,"#1a1140",0,.82,.1)}},h1b:{p:(b,I)=>[1.35,-I/2+.2],f:(b,I)=>{_(b,I,0,2.15,0,.55)}},h2b:{p:(b,I)=>[-.2,I/2-.95],f:(b,I)=>{Lt(b,"#ff6a2b"),b.cyl(.32,.36,.14,"#8a5a3c",0,.7,0,18).sph(.36,"#d8ecfa",0,1.14,0),I.sph(.05,"#ffd75e",0,1.56,0),b.cyl(.02,.1,.36,"#d99a86",0,1.46,0,8)}},clim:{p:(b,I)=>[-b/2+.55,-I/2+2.1],r:de/2,f:(b,I)=>{b.box(1.1,1.5,.6,"#eef3fc").box(.9,.5,.05,"#9fb0cc",0,.15,.3);for(let T=0;T<4;T++)b.box(.84,.03,.06,"#5d6a88",0,.22+T*.11,.32);b.add(new hn(.3,.3,.06,22),"#26365e",0,1.05,.3,de/2),I.box(.3,.1,.03,"#8fe3ea",0,1.36,.32)}},ondu:{p:(b,I)=>[b/2-.65,-I/2+2.5],r:-de/2,f:(b,I)=>{b.box(.8,1.15,.65,"#26365e").box(.84,.1,.69,"#ffcb55",0,1.15),I.box(.14,.3,.03,"#ffcb55",.04,.78,.34,0,0,-.35).box(.14,.3,.03,"#ffcb55",-.04,.52,.34,0,0,-.35);for(let T=0;T<4;T++)I.box(.1,.06,.03,"#7dffc4",-.2+T*.13,.28,.34)}},fibre:{p:(b,I)=>[-b/2+.2,1.2],r:de/2,f:(b,I)=>{b.box(.9,.6,.12,"#fff",0,1).box(.96,.08,.14,"#ff6a2b",0,1.6);for(let T=0;T<2;T++)b.box(.07,1,.07,["#ff6a2b","#2a62c4"][T],-.2+T*.4,0,0),I.box(.24,.12,.03,["#ffab45","#37a0ff"][T],-.2+T*.4,1.25,.07)}}};return{ville:K,K:S,pieces:at,appareils:Mt,salle:vt,objets:ot}}window.makeG3=function(i){let t=g=>new re(g),e=(g,y,A)=>new H(g,y,A),n=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,s=()=>{let g=document.documentElement.dataset.theme;return g?g==="dark":matchMedia("(prefers-color-scheme:dark)").matches},r=new Ds({antialias:!0,powerPreference:"high-performance"}),o=g=>{try{return localStorage.getItem(g)}catch{return null}},a=(g,y)=>{try{localStorage.setItem(g,y)}catch{}},c=(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4,l=Math.min(devicePixelRatio||1,c?1.35:1.6),h=o("topolab-leger")==="1",u=+o("topolab-qualite")||1;u>.4&&u<=1||(u=1);let d=()=>r.setPixelRatio(h?Math.min(1,devicePixelRatio||1):Math.max(1,l*u));d(),r.shadowMap.enabled=!0,r.shadowMap.type=sa,r.shadowMap.autoUpdate=!1;let p=r.domElement;p.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block",p.setAttribute("aria-hidden","true");let x=document.createElement("div");x.className="labs";let v=new Qe(30,1,.5,120),m=new cs({vertexColors:!0}),f=new he({vertexColors:!0});class w{constructor(y=0){this.p=[],this.n=[],this.c=[],this.m=y}add(y,A,N=0,F=0,ht=0,W=0,Y=0,J=0){y=y.index?y.toNonIndexed():y,y.applyMatrix4(new xe().compose(e(N,F,ht),new Dn().setFromEuler(new ss(W,Y,J)),e(1,1,1))),y.computeVertexNormals();let Tt=y.attributes,Gt=t(A);this.m&&Gt.lerp(t("#8ea3c4"),this.m);for(let fe=0;fe<Tt.position.array.length;fe++)this.p.push(Tt.position.array[fe]),this.n.push(Tt.normal.array[fe]);for(let fe=0;fe<Tt.position.count;fe++)this.c.push(Gt.r,Gt.g,Gt.b);return y.dispose(),this}box(y,A,N,F,ht=0,W=0,Y=0,J=0,Tt=0,Gt=0){return this.add(new ln(y,A,N),F,ht,W+A/2,Y,Tt,J,Gt)}cyl(y,A,N,F,ht=0,W=0,Y=0,J=14,Tt=0,Gt=0){return this.add(new hn(y,A,N,J),F,ht,W+N/2,Y,Tt,J===4?Math.PI/4:0,Gt)}sph(y,A,N=0,F=0,ht=0,W=1,Y=1,J=1){return this.add(new Qr(y,y<.4?1:2).scale(W,Y,J),A,N,F,ht)}roof(y,A,N,F,ht,W,Y,J=0){let Tt=new Fs;return Tt.moveTo(-y/2,0),Tt.lineTo(y/2,0),Tt.lineTo(0,A),this.add(new jr(Tt,{depth:N,bevelEnabled:!1}).translate(0,0,-N/2),F,ht,W,Y,0,J)}mesh(y=m,A=1){let N=new Re;for(let[ht,W]of[["position",this.p],["normal",this.n],["color",this.c]])N.setAttribute(ht,new ae(W,3));let F=new le(N,y);return A&&(F.castShadow=F.receiveShadow=!0),F}}let _=g=>{g.traverse(y=>{y.geometry&&y.geometry.dispose(),y.userData.own&&(y.material.map&&y.material.map.dispose(),y.material.dispose()),y.isInstancedMesh&&y.dispose()}),g.parent&&g.parent.remove(g)},C=[],z=0,B=g=>1+2.7*Math.pow(g-1,3)+1.7*Math.pow(g-1,2),k=g=>1-Math.pow(1-g,3),Q=g=>g<.5?4*g*g*g:1-Math.pow(-2*g+2,3)/2,S=(g,y,A={})=>new Promise(N=>{if(n())return y(1),R(),N();C.push({s:performance.now()+(A.wait||0),d:g,f:y,e:A.e||k,r:N,sh:A.sh}),A.wait&&y(0)}),R=()=>{r.shadowMap.needsUpdate=!0};function K(g,y,A){let N=new ea(A?"#8fa6e8":"#ffffff",A?"#2a2f55":"#d9c3a4",A?1.3:2),F=new na(A?"#b9c8ff":"#fff1d6",A?1.1:2.5);return F.castShadow=!0,F.shadow.mapSize.set(1024,1024),F.shadow.bias=-6e-4,F.shadow.normalBias=.03,Object.assign(F.shadow.camera,y),g.add(N,F,F.target),g.userData.sun=F,F}let ut=g=>{_(g.g);let y=g.s.userData.sun;y&&y.dispose();let A=g.s.background;A&&A.dispose&&A.dispose(),g.s.clear()};function Mt(g,y,A="#e9b48c"){let N=new Me,F=new w;F.cyl(.1,.11,.3,"#26365e",-.1).cyl(.1,.11,.3,"#26365e",.1).cyl(.17,.25,.48,g,0,.28).sph(.21,A,0,.95).sph(.07,A,-.27,.5).sph(.07,A,.27,.5),y?F.add(new ui(.23,12,6,0,6.3,0,1.5),y,0,.98).cyl(.15,.15,.03,y,0,.98,.17):F.add(new ui(.23,12,6,0,6.3,0,1.4),"#5a2b23",0,.97,-.03);let ht=F.mesh(m,0),W=new le(new $r(.3,16),V);return W.rotation.x=-Math.PI/2,W.position.y=.015,N.add(ht,W),N.body=ht,N}let V=new he({color:"#14264a",transparent:!0,opacity:.22,depthWrite:!1}),tt=[0,6.6,12.6,18.8,26],at=[3,5.2,5.1,6.6,7.6],lt=null,pt=0,ct=0,_t=1,vt=0,Lt="",ot=1,b=1,I=g=>(b===2?Vt.K:at)[g],T=g=>b+"|"+g+"|"+s();function U(g,y,A,N,F,ht,W,Y,J,Tt,Gt,fe="#fff",Le=0){for(let ve=0;ve<ht;ve++)for(let Je=0;Je<W;Je++){let ye=A+(ve-(ht-1)/2)*Y,Ge=N+Je*J;Le?(g.box(.06,Gt+.14,Tt+.14,fe,F,Ge-.07,ye),y.box(.1,Gt,Tt,"#fff",F,Ge,ye)):(g.box(Tt+.14,Gt+.14,.06,fe,ye,Ge-.07,F),y.box(Tt,Gt,.1,"#fff",ye,Ge,F),g.box(.04,Gt,.13,fe,ye,Ge,F),g.box(Tt,.04,.13,fe,ye,Ge+Gt*.55,F))}}let G=(g,y,A,N=1)=>g.cyl(.09*N,.13*N,.9*N,"#6b3a2c",y,0,A,7).sph(.75*N,"#2f9a62",y,1.5*N,A).sph(.5*N,"#48b577",y+.3*N,1.95*N,A+.2*N),et=[(g,y)=>{g.box(3.4,1.9,2.8,"#f7e6c6",0,.1),g.roof(4,1.3,3.2,"#c2403f",0,2,0),g.box(2,1.4,.1,"#2b3f6b",-.35,.1,1.4);for(let A=0;A<4;A++)g.box(2,.05,.14,"#5a74ad",-.35,.35+A*.3,1.42);y.box(.4,.4,.1,"#fff",1.15,1,1.4),g.box(1.5,.12,.5,"#8a5a3c",2.3,.5,1.2).box(.5,.4,.4,"#ff6a2b",2.1,.62,1.2)},(g,y)=>{g.box(3.6,2.9,2.8,"#37a0ab",0,.1),g.cyl(1.9,2.75,.9,"#b23c3f",0,3,0,4),U(g,y,0,1.95,1.41,3,1,1.05,0,.6,.7),g.box(3.8,.12,.9,"#ff6a2b",0,1.6,1.75,0,.25),y.box(1.8,1,.1,"#fff",-.6,.35,1.4),g.box(.7,1.4,.1,"#14264a",1.1,.1,1.42)},(g,y)=>{g.box(3.4,4.6,2.8,"#eef2fa",0,.1),g.box(3.6,.2,3,"#2a62c4",0,4.7),U(g,y,0,1.8,1.41,3,3,1,.95,.64,.66,"#2a62c4"),U(g,y,0,1.8,1.71,2,3,1,.95,.64,.66,"#2a62c4",1),y.box(1.7,.95,.1,"#fff",-.6,.3,1.4),g.box(.7,1.2,.1,"#2a62c4",1,.1,1.42).box(.9,.5,.7,"#9fb0cc",.7,4.9,-.4)},(g,y)=>{g.box(3.2,6.9,2.8,"#2a62c4",0,.1),g.cyl(.1,2.4,.9,"#ff6a2b",0,7,0,4),U(g,y,0,1.8,1.41,4,6,.74,.86,.5,.58,"#4d83df"),U(g,y,0,1.8,1.61,3,6,.8,.86,.5,.58,"#4d83df",1),y.box(2.6,1,.1,"#fff",0,.3,1.4),g.box(.08,1,.16,"#14264a",0,.3,1.4)}],Z=[(g,y)=>{g.box(3.6,3.3,3,"#ffcb55",0,.1),g.roof(4.4,2.3,3.5,"#c2403f",0,3.4,0);let A="#6b3228";for(let N of[-1.75,-.6,.6,1.75])g.box(.14,1.7,.1,A,N,1.7,1.52);for(let N of[1.7,2.5,3.28])g.box(3.6,.14,.1,A,0,N,1.52);g.box(.12,1,.09,A,-1.2,1.65,1.52,0,0,.9).box(.12,1,.09,A,1.2,1.65,1.52,0,0,-.9),g.roof(3.5,1.8,.06,"#ffcb55",0,3.42,1.75),g.box(.12,1.7,.1,A,0,3.4,1.78),U(g,y,0,2.55,1.53,3,1,1.15,0,.5,.6,A),y.box(.3,.4,.1,"#fff",-.35,3.85,1.78).box(.3,.4,.1,"#fff",.35,3.85,1.78);for(let N=0;N<8;N++)g.box(.48,.09,.95,N%2?"#fff":"#d6383f",-1.68+N*.48,1.5,1.95,0,.35);y.box(2,1,.1,"#fff",-.55,.35,1.5),g.box(.75,1.35,.1,A,1.2,.1,1.52);for(let N of[-1.4,.2])g.cyl(.4,.4,.05,"#fff",N,.6,2.8).cyl(.04,.04,1.6,"#5a6a8a",N,0,2.8,6).cyl(.02,.75,.35,"#d6383f",N,1.45,2.8,8),g.box(.3,.35,.3,A,N-.6,0,2.8).box(.3,.35,.3,A,N+.6,0,2.8);g.box(.4,.9,.4,"#a3443f",1.1,4.2,-.6)},(g,y)=>{g.box(3.8,3.5,3,"#4a97dd",0,.1),g.cyl(2,2.9,1.2,"#44568a",0,3.6,0,4),g.box(4,.16,3.2,"#fff",0,3.55),U(g,y,0,2.25,1.51,3,1,1.1,0,.6,.9),g.box(3.6,1.75,.1,"#14264a",0,.1,1.5).box(2.6,.42,.16,"#d6383f",0,1.75,1.56),y.box(1.9,1.2,.1,"#fff",-.6,.35,1.53).box(.75,1.4,.1,"#fff",1.15,.2,1.53);for(let[A,N]of[[-1.1,"#d6383f"],[-.5,"#ffcb55"],[0,"#2f9a62"]])g.cyl(.1,.22,.55,N,A,.5,1.68,8).sph(.1,"#e9b48c",A,1.17,1.68);for(let A=0;A<8;A++)g.box(.45,.08,.7,A%2?"#fff":"#4a97dd",-1.58+A*.45,1.62,1.9,0,.35);g.box(.7,.35,.35,"#8a5a3c",1.9,0,2.2).sph(.28,"#48b577",1.75,.5,2.2).sph(.25,"#d6383f",2.05,.48,2.2)},(g,y)=>{g.box(4,5.3,3,"#f1f6f1",0,.1);for(let A=0;A<5;A++)g.box(4.2,.12,3.2,"#15936d",0,1.4+A*.99);U(g,y,0,1.62,1.51,4,4,.94,.99,.7,.64,"#15936d"),U(g,y,0,1.62,2.01,3,4,.94,.99,.7,.64,"#15936d",1),y.box(2.2,1,.1,"#fff",-.5,.25,1.5),g.box(.1,1,.15,"#15936d",-.5,.25,1.5).box(.8,1.2,.1,"#15936d",1.3,.1,1.52).box(1,.5,.8,"#9fb0cc",-1,5.5,-.5).sph(.4,"#48b577",1,5.75,.6).sph(.3,"#2f9a62",1.5,5.65,.8)},(g,y)=>{g.box(5,.2,3.8,"#f4c9cd",0,0,.2).box(4.7,.2,3.5,"#e9b3b9",0,.2,.15),g.box(4.4,5.4,2.8,"#e9a7b0",0,.3),g.box(4.8,.25,3.2,"#f9dde0",0,5.6).roof(4.9,1.4,3.2,"#d58f9a",0,5.85,0),g.roof(3.9,1.05,.1,"#f4c9cd",0,5.95,1.62),g.add(new hn(.3,.3,.12,20),"#ffcb55",0,6.3,1.7,Math.PI/2),U(g,y,0,2.75,1.41,5,3,.84,.95,.42,.62,"#f9dde0"),U(g,y,0,2.75,2.21,3,3,.84,.95,.42,.62,"#f9dde0",1),g.box(4.8,.2,.9,"#f9dde0",0,2.2,1.75);for(let A of[-2.1,-1.25,1.25,2.1])g.cyl(.17,.2,1.8,"#fdf0f1",A,.4,1.95,12).box(.5,.12,.5,"#fdf0f1",A,.4,1.95).box(.5,.12,.5,"#fdf0f1",A,2.1,1.95);g.box(1.2,1.5,.12,"#5b2336",0,.4,1.42).box(.05,1.5,.16,"#ffcb55",0,.4,1.42)}],bt=document.createElement("canvas");bt.width=2,bt.height=128;function L(g){let y=s();if(lt&&ut(lt),b===2)return lt=Vt.ville(g),R();let A=new Un,N=new Me;A.add(N);let F=bt.getContext("2d"),ht=F.createLinearGradient(0,0,0,128);(y?["#14264a","#3c4f8f"]:["#7fd0da","#dff5ea"]).forEach((ce,Ue)=>ht.addColorStop(Ue,ce)),F.fillStyle=ht,F.fillRect(0,0,2,128);let W=new hi(bt);W.colorSpace=Te,A.background=W,A.fog=new as(y?"#34467f":"#c9ecea",26,62);let Y=K(A,{left:-24,right:24,top:16,bottom:-12,near:1,far:60},y);Y.position.set(4,17,15),Y.target.position.set(13,0,0),Y.target.updateMatrixWorld();let J=new w;J.box(90,.4,14,y?"#4d7a68":"#93d19c",13,-.42,-7),J.box(90,.4,3.8,"#dbe1ec",13,-.36,1.7),J.box(90,.3,4.6,"#5d6a88",13,-.36,5.9),J.box(90,.4,9,"#dbe1ec",13,-.36,12.7);for(let ce=-16;ce<32;ce++)J.box(.8,.02,.1,"#fff",ce*1.8,-.05,5.9);for(let ce of[4.4,5.1])J.box(90,.03,.06,"#2d3858",13,-.06,ce);for(let[ce,Ue,$e]of[[-3.6,0,1],[3.2,-1.2,1.1],[9.7,-1,.9],[15.6,-1.2,1.2],[22.4,-.8,1.1],[29.8,.4,1.2],[32,-1,1],[-6,-1,1.2]])G(J,ce,Ue,$e);let Tt=y?"#2b3d72":"#9fd9c9",Gt=y?"#344a86":"#b6e0dc";for(let[ce,Ue]of[[-12,9],[2,7],[14,10],[29,8],[41,10]])J.sph(Ue,Tt,ce,-3.4,-22,1.4,.75,.5);for(let ce=0;ce<15;ce++){let Ue=2.6+ce*37%5*.45,$e=-13+ce*3.6;J.box(2.7,Ue,2,Gt,$e,0,-11).roof(3,1.5,2.2,y?"#42579a":"#8fc7c9",$e,Ue,-11)}J.box(3,6,3,Gt,10,0,-14).box(1.4,3.5,1.4,Gt,9.3,6,-13.6).cyl(.02,.85,4.4,y?"#42579a":"#8fc7c9",9.3,9.5,-13.6,8);let fe=new w;for(let ce of[3.5,9.6,15.8,22.3])J.cyl(.05,.07,2.1,"#26365e",ce,0,3.1,7),fe.sph(.17,"#fff",ce,2.2,3.1);N.add(J.mesh());let Le=[];[et[g],...Z].forEach((ce,Ue)=>{let $e=Ue&&g<Ue-1,tn=new Me,Zn=new w($e?.62:0),Yo=new w($e?.5:0);ce(Zn,Yo);let th=new he({vertexColors:!0,color:y?$e?"#4a5f96":"#ffd873":$e?"#b3c4dc":"#c9effa"}),Zo=Yo.mesh(th,0);Zo.userData.own=1,tn.add(Zn.mesh(),Zo);let Js=new le(new ln(4.6,at[Ue]+1,5),new he({visible:!1}));Js.position.set(0,at[Ue]/2,.5),Js.userData.i=Ue,tn.add(Js),tn.position.x=tt[Ue],tn.hit=Js,N.add(tn),Le.push(tn)});let ve=new he({vertexColors:!0,color:y?"#ffd873":"#fff4cf"}),Je=fe.mesh(ve,0);Je.userData.own=1,N.add(Je);let ye=new w,Ge=new w;for(let ce=0;ce<3;ce++)ye.box(2.5,1.25,1.1,"#f4f7fb",ce*2.65,.25).box(2.52,.35,1.14,"#15936d",ce*2.65,.25).box(2.3,.1,.9,"#9fb0cc",ce*2.65,1.5),Ge.box(2.1,.5,1.16,"#fff",ce*2.65,.8),ce&&ye.box(.2,1.1,.9,"#26365e",ce*2.65-1.32,.3);ye.box(.12,.9,.95,"#26365e",6.6,.55);let Yn=new Me;Yn.add(ye.mesh(m,0),Ge.mesh(dt(y),0)),Yn.position.set(-30,0,4.75);let la=new w;la.box(1.6,.4,.8,"#ff6a2b",0,.18).box(.9,.38,.72,"#ffd9c7",-.05,.56);for(let ce of[-.5,.5])la.cyl(.17,.17,.86,"#14264a",ce,-.26,0,10,Math.PI/2);let Zs=new Me;Zs.add(la.mesh(m,0)),Zs.position.set(20,.02,7.1);let jl=[["#d6383f",-3,.5],["#2a62c4",9,-.4],["#ffcb55",17,.35],["#15936d",27,-.5]].map(([ce,Ue,$e],tn)=>{let Zn=Mt(ce,0,["#e9b48c","#8a5a3c","#f3cba5","#b87c55"][tn]);return Zn.position.set(Ue,0,3.3-tn%2*.3),Zn.v=$e,Zn.rotation.y=$e>0?1.5:-1.5,N.add(Zn),Zn}),Ql=[-8,3,13,22,33].map((ce,Ue)=>{let $e=new w;$e.sph(1,"#fff",0,0,0,1.3,.7,.8).sph(.8,"#fff",1.2,-.1,0,1.2,.7,.8).sph(.7,"#fff",-1.2,-.15,0,1.2,.6,.8);let tn=$e.mesh(new he({color:y?"#5a70b5":"#fff",fog:!1}),0);return tn.userData.own=1,tn.position.set(ce,9.2+Ue%3*.9,-9),N.add(tn),tn}),ha=new w;ha.cyl(.16,.11,.5,"#fff",0,.2,.3,10).sph(.12,"#fff",0,.05,.32),ha.sph(.55,"#ff6a2b",0,.28,0,1,1,.6).add(new Ze(.3,.5,14),"#ff6a2b",0,-.36,0,Math.PI);let qo=ha.mesh(f,0);N.add(Yn,Zs,qo),lt={s:A,g:N,G:Le,tram:Yn,car:Zs,ppl:jl,cl:Ql,mark:qo},R()}let dt=g=>new he({color:g?"#ffd873":"#bfe9f5"}),q=g=>({x:(g.x-180)/40,z:(g.y-250)/40}),xt=(g,y="#fff",A="#8a5a3c")=>{g.box(1.5,.09,.85,y,0,.55);for(let N of[-.65,.65])for(let F of[-.32,.32])g.box(.08,.55,.08,A,N,0,F)},rt="#ff6a2b",Ct={pir:(g,y)=>{g.box(1,.42,.7,"#1a1140",0,.02).box(1.04,.06,.74,"#4b2a86",0,.2);for(let A of[-.35,0,.35])g.cyl(.03,.04,.6,"#1a1140",A,.42,-.2,6);y.box(.16,.16,.04,"#ff4d5a",-.2,.2,.36).box(.16,.16,.04,"#ff4d5a",.2,.2,.36).box(.5,.05,.04,"#ff4d5a",0,.08,.36)},net:g=>{g.sph(.75,"#fff",0,1.7).sph(.52,"#eaf6ff",.8,1.55).sph(.48,"#eaf6ff",-.8,1.52).sph(.42,"#fff",.35,2.05)},box:(g,y)=>{g.box(1.3,.5,.8,"#c78a5a",0).box(1.36,.07,.86,"#a56c42",0,.5).box(1.05,.2,.62,"#2a62c4",0,.6);for(let A of[-.4,.4])g.cyl(.03,.04,.6,"#14264a",A,.75,-.22,7);for(let A of[-.3,-.1,.1])y.box(.09,.06,.04,A>0?"#ffcb55":"#7dffc4",A,.68,.31)},fw:(g,y)=>{g.box(1.4,.35,.8,"#5d6a88",0);for(let A=0;A<4;A++)for(let N=0;N<3;N++)g.box(.4,.17,.5,(A+N)%2?"#d6383f":"#b92c35",-.43+N*.43+(A%2?.08:-.05),.37+A*.19);y.box(.24,.2,.04,"#ffcb55",0,.6,.28)},sw:(g,y,A)=>{g.box(1.75,.3,.75,"#5d6a88",0).box(1.8,.3,.7,A.q>2?"#26365e":A.q>1?"#2a62c4":"#15936d",0,.32).box(1.8,.06,.72,A.q>2?rt:A.q>1?"#1d4790":"#0f7556",0,.32);for(let N=0;N<A.max;N++){let F=1.6/A.max;g.box(F*.72,.11,.04,"#14264a",-.8+F*(N+.5),.39,.35)}},ap:(g,y,A)=>{if(A.rep){g.box(.6,.75,.4,"#fff",0,.5).box(.5,.5,.5,"#c78a5a",0);for(let N of[-.2,.2])g.cyl(.03,.03,.4,"#14264a",N,1.2,0,6);y.box(.1,.1,.04,"#ffcb55",0,.8,.2);return}A.q>1&&g.add(new An(.4,.05,6,24),A.q>2?rt:"#2a62c4",0,1.36,0,Math.PI/2),g.cyl(.3,.36,.08,"#5d6a88",0).cyl(.045,.045,1.25,"#9fb0cc",0,.05,0,8).cyl(.42,.34,.16,"#fff",0,1.3,0,20),y.sph(.07,"#37a0ff",0,1.49)},pc:(g,y)=>{xt(g,"#f4e0c2"),g.box(.95,.6,.07,"#14264a",0,.78,-.12).box(.12,.2,.08,"#5d6a88",0,.62,-.16).box(.42,.03,.26,"#5d6a88",0,.64,-.14).box(.6,.04,.2,"#e8edf6",-.04,.64,.22).box(.11,.04,.16,"#e8edf6",.42,.64,.22),y.box(.85,.5,.02,"#8fe3ea",0,.83,-.075).box(.4,.05,.025,"#fff",-.16,1.17,-.07).box(.6,.05,.025,"#d3f7fa",-.06,1.05,-.07).box(.3,.05,.025,"#ffcb55",-.2,.93,-.07)},caisse:(g,y)=>{g.box(1.5,.6,.8,"#d6383f",0).box(1.6,.08,.9,"#fff",0,.6).box(.75,.18,.5,"#5d6a88",-.1,.68).box(.62,.48,.07,"#14264a",-.1,.86,-.05,0,-.3).box(.22,.1,.3,"#14264a",.52,.68,.1),y.box(.52,.36,.02,"#8fe3ea",-.1,.92,0,0,-.3)},print:(g,y)=>{g.box(1.1,.5,.75,"#c78a5a",0).box(.95,.4,.66,"#eef2fa",0,.5).box(.97,.1,.68,"#5d6a88",0,.72).box(.55,.4,.04,"#fff",0,.85,-.2,0,-.25).box(.55,.02,.4,"#fff",0,.62,.42),y.box(.08,.05,.03,"#7dffc4",.34,.8,.34)},srv:(g,y)=>{g.box(.95,1.7,.8,"#26365e",0);for(let A=0;A<5;A++){g.box(.8,.22,.04,"#4d649a",0,.18+A*.29,.4);for(let N=0;N<3;N++)y.box(.06,.06,.03,N?"#7dffc4":"#37a0ff",.12+N*.1,.26+A*.29,.425)}},tel:(g,y)=>{g.cyl(.48,.48,.07,"#fff",0,.6,0,20).cyl(.06,.06,.6,"#5d6a88",0,0,0,8).cyl(.3,.34,.05,"#5d6a88",0).box(.34,.6,.06,"#14264a",0,.68,0,0,-.35),y.box(.28,.48,.02,"#ffcb55",0,.74,.035,0,-.35)},tab:(g,y)=>{g.cyl(.55,.55,.07,"#fff",0,.6,0,20).cyl(.06,.06,.6,"#5d6a88",0).cyl(.32,.36,.05,"#5d6a88",0).box(.78,.56,.06,"#14264a",0,.68,0,0,-.4),y.box(.68,.46,.02,"#ffcb55",0,.73,.035,0,-.4)}},wt=(g,y,A,N=1)=>g.cyl(.24*N,.18*N,.35*N,"#e0744c",y,0,A,12).sph(.34*N,"#2f9a62",y,.65*N,A).sph(.24*N,"#48b577",y+.16*N,.92*N,A),E={resto:{f:["#e8b878","#dca565"],w:"#fff3da",t:"#d6383f",bg:["#fbdca6","#2a2540"],d:g=>{g.box(1.9,.9,.8,"#dbe1ec",-3.4,0,-3.75).box(1.9,.08,.86,"#26365e",-3.4,.9,-3.75).cyl(.28,.24,.3,"#d6383f",-3.8,.98,-3.75).cyl(.24,.2,.25,"#5d6a88",-3,.98,-3.75).box(1.5,.5,.5,"#9fb0cc",-3.4,1.75,-3.95),g.box(1.7,1.6,.4,"#8a5a3c",3.2,0,-4);for(let y=0;y<3;y++)for(let A=0;A<6;A++)g.cyl(.06,.08,.32,["#2f7a52","#8c2a40","#d9a13b"][(y+A)%3],2.55+A*.26,.12+y*.5,-3.78,8);wt(g,-4.1,-.2),wt(g,4.2,-2.6,.8)}},shop:{f:["#cfe3ee","#bcd6e6"],w:"#f2f8ff",t:"#4a97dd",bg:["#bfe4f2","#1b2a50"],d:g=>{for(let y of[-3.3,3.1]){g.box(1.9,.05,.05,"#5d6a88",y,1.35,-3.6).box(.05,1.35,.05,"#5d6a88",y-.9,0,-3.6).box(.05,1.35,.05,"#5d6a88",y+.9,0,-3.6);for(let A=0;A<7;A++)g.box(.07,.7,.45,["#d6383f","#ffcb55","#15936d","#4a97dd","#ff6a2b","#7a3fa0","#fff"][A],y-.72+A*.24,.62,-3.6)}wt(g,4.2,-1.4)}},bur:{f:["#d9c7a8","#cdb893"],w:"#f3f7ee",t:"#15936d",bg:["#cfe8c8","#1c3038"],d:g=>{g.box(2,1.7,.4,"#f4e0c2",-3.2,0,-4);for(let y=0;y<3;y++){g.box(1.9,.05,.42,"#a56c42",-3.2,.5*y+.06,-3.98);for(let A=0;A<8;A++)g.box(.14,.34,.3,["#d6383f","#2a62c4","#ffcb55","#15936d"][(A*3+y)%4],-4+A*.2,.12+y*.5,-3.86)}g.box(1.7,1,.06,"#fff",3.1,.75,-4.15).box(1.1,.05,.07,"#2a62c4",2.95,1.4,-4.13).box(.7,.05,.07,"#d6383f",2.8,1.2,-4.13),wt(g,1.7,-3.8),wt(g,4.2,-2.4)}},bank:{f:["#ecdfe6","#dccbd6"],w:"#fbeff2",t:"#b5566a",bg:["#f1cdd6","#2c2040"],d:g=>{g.box(2.2,2,.3,"#9fb0cc",-3.1,0,-4.05),g.add(new hn(.8,.8,.25,24),"#c9d3e4",-3.1,1.02,-3.8,Math.PI/2).add(new An(.35,.05,8,20),"#ffcb55",-3.1,1.02,-3.6);for(let y=0;y<3;y++)g.box(.95,.06,.06,"#ffcb55",-3.1,.99,-3.6,0,0,y*1.047);for(let y of[2.1,4])g.cyl(.2,.24,1.9,"#fdf0f1",y,0,-3.8,14).box(.6,.15,.6,"#fdf0f1",y,0,-3.8);for(let y=0;y<3;y++)g.box(.4-.06*y,.12,.26,"#ffcb55",3.05,.12*y,-3.8);wt(g,-4.2,-1.6)}}},M=["#ff6a2b","#2a62c4","#d6383f","#8a48b8","#f0a92b","#14264a"],D=null,nt=0,X={x:0,z:0,d:1,tx:0,tz:0,td:1,fit:20};function gt(g,y){D&&ut(D);let A=E[g],N=s(),F=new Un,ht=new Me;F.add(ht),F.background=t(A.bg[N?1:0]),K(F,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-6,13,8);let W=new w;W.box(10,.35,9.7,A.w,0,-.42,.07);for(let ve=0;ve<14;ve++)W.box(9.4,.07,.65,A.f[ve%2],0,-.07,-4.02+ve*.645);for(let[ve,Je]of[[-2.85,4],[2.85,4]])W.box(Je,1.7,.2,A.w,ve,0,-4.45).box(Je,.2,.26,A.t,ve,1.7,-4.45).box(Je,.3,.24,A.t,ve,0,-4.43);W.box(.2,1.1,9.2,A.w,-4.85,0,.1).box(.26,.16,9.2,A.t,-4.85,1.1,.1),(()=>{let ve=new w;A.d(W,ve),ve.p.length&&ht.add(ve.mesh(f,0))})(),ht.add(W.mesh());let Y=Mt("#ff6a2b","#ffcb55");Y.position.set(-1.7,0,-3.2);let J=Mt(A.c||{resto:"#d6383f",shop:"#4a97dd",bur:"#15936d",bank:"#26365e"}[g],0);J.visible=!A.sans,J.position.set(1.5,0,-3.4),ht.add(Y,J);let Tt=new le(new Vs(.95,1.1,40),new he({color:"#ff6a2b",transparent:!0,side:2}));Tt.rotation.x=-Math.PI/2,Tt.position.y=.03,Tt.visible=!1,ht.add(Tt);let Gt=new Me,fe=new w;fe.box(.62,.42,.1,"#fff").add(new Ze(.3,.26,3),"#ffcb55",0,.3,.06,0,0,Math.PI).box(.66,.05,.12,"#14264a",0,-.03),Gt.add(fe.mesh(m,0)),Gt.rotation.x=-.6,Gt.visible=!1,ht.add(Gt);let Le=new le(new Re,new he({color:"#ff6a2b"}));Le.visible=!1,ht.add(Le),D={s:F,g:ht,key:y,dv:{},ln:{},tech:Y,cli:J,ring:Tt,pk:Gt,pre:Le,fx:[],night:N,fresh:1},nt=0,R(),X.tx=X.tz=X.x=X.z=0,X.td=1,X.d=n()?1:1.35}function Rt(g,y,A){let N=q(g),F=q(y);if(A)return new wi(e(N.x,.9,N.z),e((N.x+F.x)/2,2.2,(N.z+F.z)/2),e(F.x,1.4,F.z));let ht=Le=>Le.t==="net"?1.5:.4,W=F.x-N.x,Y=F.z-N.z,J=Math.hypot(W,Y)||1,Tt=-Y/J*.18,Gt=W/J*.18,fe=(Le,ve,Je)=>e(N.x+W*Le+Tt*Je,ve,N.z+Y*Le+Gt*Je);return new Os([e(N.x,ht(g),N.z),fe(.16,.1,.4),fe(.5,.07,1),fe(.84,.1,.4),e(F.x,ht(y),F.z)],!1,"catmullrom",.35)}let At=t("#b6ff9e"),Nt=t("#0c5c44"),Ht=(g,y)=>{for(let A=0;A<g.led.count;A++)g.led.setColorAt(A,A<g.n&&Math.sin(y*9+A*2.3)>-.75?At:Nt);g.led.instanceColor.needsUpdate=!0};function Jt(g,y){let A=new w,N=new w,F=new Me;Ct[g.t](A,N,g),F.add(A.mesh()),N.p.length&&F.add(N.mesh(f,0));let ht=q(g);if(F.position.set(ht.x,0,ht.z),F.k=g.t+g.max+(g.q||"")+(g.rep||""),F.leds=[],g.t==="sw"){let Y=new Us(new ln(.08,.06,.04),new he,g.max),J=new xe;for(let Tt=0;Tt<g.max;Tt++)Y.setMatrixAt(Tt,J.makeTranslation(-.8+1.6/g.max*(Tt+.5),.55,.36)),Y.setColorAt(Tt,t("#0f7556"));Y.userData.own=1,F.add(Y),F.led=Y,F.n=0}g.t==="ap"&&!g.rep&&(F.w=[0,1,2].map(()=>{let Y=new le(new An(1,.025,6,40),new he({color:"#37a0ff",transparent:!0}));return Y.userData.own=1,Y.rotation.x=Math.PI/2,Y.position.y=1.4,F.add(Y),Y})),F.bx=new En().setFromObject(F).expandByScalar(.1),D.g.add(F);let W=D.fresh;return F.scale.setScalar(.001),W||setTimeout(()=>i.snd("pose"),200),S(W?420:560,Y=>{W?F.scale.setScalar(Math.max(.001,Y)):(F.scale.setScalar(1),F.position.y=(1-Y)*3.5)},{wait:W?120+y*55:0,e:W?B:Y=>Y<1/2.75?7.56*Y*Y:Y<2/2.75?7.56*(Y-=1.5/2.75)*Y+.75:Y<2.5/2.75?7.56*(Y-=2.25/2.75)*Y+.94:7.56*(Y-=2.625/2.75)*Y+.984,sh:1}).then(()=>{W||ee(ht.x,ht.z,"#fff",8)}),F}function yt(g,y,A,N){let F=Rt(y,A,g[2]),ht=new Me;if(ht.c=F,ht.a=g[0],ht.b=g[1],g[2]){let Y=new Re().setFromPoints(F.getPoints(14)),J=new li(Y,new qn({color:"#37a0ff",size:.13}));J.userData.own=1,ht.add(J)}else{let Y=new le(new os(F,30,.06,6),new cs({color:M[nt++%6]}));Y.userData.own=1,ht.add(Y);let J=Y.geometry.index.count;Y.geometry.setDrawRange(0,0),S(420,Tt=>Y.geometry.setDrawRange(0,Math.round(J*Tt/36)*36),{wait:D.fresh?500+N*60:0})}let W=new le(new ui(.09,8,6),new he({color:"#fff"}));return W.userData.own=1,W.visible=!n(),ht.dot=W,ht.ph=Math.random(),ht.add(W),D.g.add(ht),ht}function ee(g,y,A,N=14,F=.3){if(!(n()||!D))for(let ht=0;ht<N;ht++){let W=new le(new Hs(.1),new he({color:A}));W.userData.own=1,W.position.set(g,F,y),W.v=e((Math.random()-.5)*3.4,1.6+Math.random()*2.4,(Math.random()-.5)*3.4),W.l=1,D.g.add(W),D.fx.push(W)}}function Kt(g,y){if(!D||n())return;let A=q(g),N=new le(new Vs(.85,1,40),new he({color:y,transparent:!0,side:2}));N.userData.own=1,N.rotation.x=-Math.PI/2,N.position.set(A.x,.05,A.z),D.g.add(N),S(650,F=>{N.scale.setScalar(.6+F),N.material.opacity=1-F}).then(()=>_(N))}function Zt(g){if(!D||!g||g.t==="net")return;let y=q(g),A=D.tech,N=A.position.clone(),F=y.x+(y.x>3.2?-1.05:1.05),ht=y.z+.25,W=Math.hypot(F-N.x,ht-N.z);if(W<.2)return;let Y=A.id3=(A.id3||0)+1;A.rotation.y=Math.atan2(F-N.x,ht-N.z),S(Math.min(900,250+W*110),J=>{A.id3===Y&&(A.position.set(N.x+(F-N.x)*J,0,N.z+(ht-N.z)*J),A.body.position.y=Math.abs(Math.sin(J*W*3.2))*.14,J===1&&(A.rotation.y=-.5))},{e:Q})}let Ot=null,Ut=null,$t=null,jt=[];function St(g){Yt=!1,Wt(900),(!D||D.key!==g.key||D.night!==s())&&gt(g.site,g.key),Ot=g.net,Ut=g.sel,$t=g.slots||(g.slot?[{...g.slot,id:"_slot"}]:[]);let y=0;for(let W in D.dv){let Y=Ot.dev.find(J=>J.id===W);(!Y||D.dv[W].k!==Y.t+Y.max+(Y.q||"")+(Y.rep||""))&&(_(D.dv[W]),delete D.dv[W],R())}for(let W of Ot.dev)D.dv[W.id]||(D.dv[W.id]=Jt(W,y++));let A=new Set,N=0;for(let W of g.links){let Y=W[0]+"-"+W[1];A.add(Y),D.ln[Y]||(D.ln[Y]=yt(W,Ot.dev.find(J=>J.id===W[0]),Ot.dev.find(J=>J.id===W[1]),N++))}for(let W in D.ln)A.has(W)||(_(D.ln[W]),delete D.ln[W]);for(let W of Ot.dev){let Y=D.dv[W.id];Y.led&&(Y.n=g.used(W.id),Ht(Y,9))}D.slots=D.slots||{};for(let W of $t)if(!D.slots[W.id]){let Y=new le(new ln(W.w||1.6,.5,W.d||.8),new he({color:W.col||"#fff",transparent:!0,opacity:.5})),J=q(W);Y.userData.own=1,Y.position.set(J.x,W.d?.42:.3,J.z),D.g.add(Y),D.slots[W.id]=Y}for(let W in D.slots)$t.some(Y=>Y.id===W)||(_(D.slots[W]),delete D.slots[W]);D.fresh=0;let F=Ot.dev.map(W=>({id:W.id,n:W.name,...g.info(W),...q(W),y:0,dz:W.t==="net"?.3:.62}));for(let W of $t)F.push({id:W.id,n:W.n||"Emplacement vide",c:"free",...q(W),y:0,dz:.62});let ht=JSON.stringify(F)+Ut;if(ht!==x.q||x.kind!=="room"){x.q=ht,x.kind="room";let W=document.activeElement&&document.activeElement.dataset.d;x.innerHTML="",jt=F.map(Y=>{let J=document.createElement("button");J.type="button",J.dataset.d=Y.id,J.className="l3"+(Y.id===Ut?" s":"")+(Y.c?" "+Y.c:"")+(Y.t&&!Y.ic?" two":""),Y.ic&&(J.innerHTML=Y.ic);let Tt=document.createElement("b");if(Tt.textContent=Y.n,J.append(Tt),Y.t){let Gt=document.createElement("span");Gt.textContent=Y.t,J.append(Gt)}return x.append(J),W===Y.id&&J.focus(),{e:J,...Y}})}{let W=(g.croix||[]).join();(W!==x.k||!x.croix||x.croix.some(Y=>!Y.e.isConnected))&&(x.k=W,(x.croix||[]).forEach(Y=>Y.e.remove()),x.croix=(g.croix||[]).map(Y=>{let J=document.createElement("button");return J.type="button",J.className="cx",J.dataset.a="coupe:"+Y,J.setAttribute("aria-label","D\xE9brancher ce c\xE2ble"),J.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M3 3l10 10M13 3 3 13"/></svg>',x.append(J),{e:J,k:Y}}))}if(Ut){let W=q(Ot.dev.find(Y=>Y.id===Ut));D.ring.position.set(W.x,.03,W.z)}D.ring.visible=!!Ut}async function It(g,y,A){if(!D||n())return;let N=D,F=N.pk;F.visible=!0;for(let W=0;W+1<g.length;W++){let Y=N.ln[g[W]+"-"+g[W+1]]||N.ln[g[W+1]+"-"+g[W]];if(!Y)break;i.snd("saut");let J=Y.a!==g[W];if(await S(A,Tt=>{let Gt=Y.c.getPoint(J?1-Tt:Tt);F.position.set(Gt.x,Math.max(Gt.y,.3)+.35+Math.sin(Tt*Math.PI)*.35,Gt.z)},{e:Tt=>Tt}),N!==D)return}let ht=Ot.dev.find(W=>W.id===g[g.length-1]);if(g.length<2&&ht){let W=q(ht);await S(250,Y=>F.position.set(W.x,.8+Y*.8,W.z))}ht&&N===D&&(y?Kt(ht,"#15b884"):(ee(F.position.x,F.position.z,"#ff4d5a",12,F.position.y),await S(260,W=>{F.scale.setScalar(1-W*.99)}))),F.visible=!1,F.scale.setScalar(1)}let mt=[[6.6,5.6],[7.8,6.4],[9.2,7.4],[10.4,8.4]],O=[["#b7bfcc","#adb6c4"],["#e8b878","#dca565"],["#c9d6ea","#bccbe2"],["#f3dfc2","#ead2af"]],ft=["#dfe4ec","#fff3da","#eef4ff","#ffffff"],Et=["#8a93a6","#37a0ab","#2a62c4","#ff6a2b"],zt=(g,y,A,N,F,ht,W,Y=0)=>g.add(new An(y,A,8,20),N,F,ht,W,Y),kt=(g,y="#26365e")=>{g.box(.7,.8,.7,"#f4f7fb").box(.8,.07,.8,y,0,.8)},ne={r1:{p:(g,y)=>[-g/2+1.35,-y/2+.6],f:(g,y)=>{g.box(2,.1,.8,"#c78a5a",0,.75);for(let A of[-.9,.9])g.box(.1,.75,.7,"#8a5a3c",A);g.box(.6,.5,.6,"#d6383f",.5,.2).box(1.9,.95,.06,"#a56c42",0,1.1,-.36),[["#ff6a2b",-.7],["#2a62c4",-.4],["#ffcb55",-.1],["#15936d",.2],["#d6383f",.5],["#26365e",.8]].forEach(([A,N],F)=>g.box(.07,.4+F%3*.12,.05,A,N,1.3,-.31).box(.18,.1,.05,"#5d6a88",N,1.68+F%3*.06,-.31)),zt(g,.17,.05,"#2a62c4",-.55,.9,.1,Math.PI/2),zt(g,.17,.05,"#ff6a2b",-.1,.9,.15,Math.PI/2)}},r2:{p:(g,y)=>[g/2-1.3,-y/2+.55],f:(g,y)=>{for(let A of[-.95,.95])g.box(.08,2.1,.55,"#5d6a88",A);for(let A=0;A<4;A++)g.box(1.9,.07,.55,"#9fb0cc",0,.15+A*.6);for(let A=0;A<3;A++)g.box(.5,.16,.4,["#15936d","#2a62c4","#26365e"][A],-.55+A*.02,.22+A*.6).box(.5,.16,.4,["#15936d","#15936d","#2a62c4"][A],-.55,.4+A*.6);for(let A=0;A<3;A++)for(let N=0;N<2;N++)g.cyl(.17,.17,.3,["#ff6a2b","#ffcb55","#d6383f","#8a48b8","#37a0ab","#2a62c4"][A*2+N],.2+N*.42,.22+A*.6,0,14)}},r3:{p:(g,y)=>[0,-y/2+.16],f:(g,y,A)=>{g.box(2.5,.8,.06,"#1b2a50",0,1.72);let N=document.createElement("canvas");N.width=512,N.height=160;let F=N.getContext("2d");F.font='800 116px Gabarito,"Trebuchet MS",sans-serif',F.textAlign="center",F.textBaseline="middle",F.shadowColor="#ff6a2b",F.shadowBlur=26,F.fillStyle="#ffd9c7",F.fillText("TopoLab",256,86),F.fillText("TopoLab",256,86);let ht=new hi(N);ht.colorSpace=Te;let W=new le(new Si(2.4,.75),new he({map:ht,transparent:!0}));W.userData.own=1,W.position.set(0,2.12,.05),A.add(W)}},s1:{p:(g,y)=>[-g/2+.75,.55],r:Math.PI/2,f:g=>{g.box(2.1,.4,.85,"#37a0ab",0,.12).box(2.1,.55,.22,"#2f8f9b",0,.5,-.34).box(.22,.35,.85,"#2f8f9b",-1,.45).box(.22,.35,.85,"#2f8f9b",1,.45).box(.42,.36,.14,"#ffcb55",-.55,.55,-.12,.2,-.25).box(.42,.36,.14,"#ff6a2b",.5,.55,-.12,-.2,-.25)}},s2:{p:(g,y)=>[g/2-.75,-.35],r:-Math.PI/2,f:(g,y)=>{g.box(1.1,.85,.65,"#f4f7fb").box(1.2,.07,.75,"#8a5a3c",0,.85).box(.5,.62,.42,"#d6383f",-.2,.92).box(.36,.1,.1,"#26365e",-.2,1.2,.24).cyl(.07,.06,.14,"#fff",-.2,.93,.28,12).cyl(.07,.06,.14,"#fff",.25,.93,.1,12).cyl(.07,.06,.14,"#ffcb55",.42,.93,.1,12),y.box(.1,.06,.03,"#7dffc4",-.32,1.42,.22)}},b1:{p:(g,y)=>[-g/2+3.15,-y/2+.6],f:(g,y)=>{g.box(.95,1.85,.8,"#26365e");for(let A=0;A<5;A++){g.box(.82,.24,.05,A%2?"#15936d":"#4d649a",0,.18+A*.32,.4);for(let N=0;N<4;N++)y.box(.06,.06,.03,N%2?"#7dffc4":"#37a0ff",-.05+N*.1,.27+A*.32,.43)}}},b2:{p:(g,y)=>[-1.85,1.55],f:(g,y)=>{xt(g,"#f4e0c2"),g.box(.6,.42,.05,"#14264a",-.3,.8,-.12).box(.6,.42,.05,"#14264a",.36,.8,-.12).box(.6,.04,.2,"#e8edf6",0,.64,.2).cyl(.24,.2,.1,"#2a62c4",0,.42,.8,14).cyl(.04,.04,.4,"#5d6a88",0,0,.8,8).box(.46,.5,.08,"#2a62c4",0,.5,1.02),y.box(.52,.34,.02,"#8fe3ea",-.3,.84,-.085).box(.52,.34,.02,"#ffd9c7",.36,.84,-.085)}},b3:{p:(g,y)=>[1.95,-y/2+.16],f:(g,y)=>{g.box(1.75,1.05,.08,"#14264a",0,1.1),y.box(1.62,.92,.02,"#1d4fa8",0,1.165,.045);for(let A=0;A<6;A++)y.box(.14,.18+[.3,.12,.45,.26,.5,.38][A],.02,A===4?"#ff6a2b":"#8fe3ea",-.6+A*.22,1.24,.06);y.box(.22,.22,.02,"#7dffc4",.62,1.75,.06)}},k1:{p:(g,y)=>[2.35,1.5],f:g=>{g.cyl(.95,.95,.09,"#fff",0,.68,0,26).cyl(.1,.1,.68,"#5d6a88").cyl(.5,.55,.06,"#5d6a88");for(let y=0;y<4;y++){let A=y*Math.PI/2+.5,N=Math.cos(A)*1.3,F=Math.sin(A)*1.3;g.cyl(.26,.22,.1,["#ff6a2b","#2a62c4","#15936d","#ffcb55"][y],N,.42,F,14).cyl(.05,.05,.42,"#5d6a88",N,0,F,8)}g.box(.4,.02,.3,"#8fd6dc",.2,.77,.1,.4).box(.3,.02,.4,"#ffd9c7",-.3,.77,-.2,.2)}},k2:{p:(g,y)=>[-g/2+4.3,-y/2+.6],f:(g,y)=>{g.box(.95,1.85,.8,"#1d3a6e");for(let A=0;A<5;A++){g.box(.82,.24,.05,"#ff6a2b",0,.18+A*.32,.4);for(let N=0;N<4;N++)y.box(.06,.06,.03,"#fff3c2",-.05+N*.1,.27+A*.32,.43)}}},k3:{p:(g,y)=>[-.1,y/2-1.05],f:(g,y)=>{kt(g,"#ff6a2b"),g.box(1.05,.26,.45,"#ffcb55",0,1.1).cyl(.1,.2,.25,"#e6a52d",0,.87);for(let A=0;A<6;A++)y.box(.09,.08,.03,"#fff",-.38+A*.15,1.18,.23)}},h1:{p:(g,y)=>[g/2-.75,y/2-.8],f:(g,y)=>{kt(g,"#4b2a86"),g.box(.5,.2,.35,"#1a1140",0,.9);for(let A of[-.15,.15])g.cyl(.02,.02,.28,"#1a1140",A,1.1,-.08,6);y.box(.08,.08,.03,"#ff4d5a",-.1,.96,.18).box(.08,.08,.03,"#ff4d5a",.1,.96,.18)}},h2:{p:(g,y)=>[g/2-1.75,y/2-.8],f:g=>{kt(g,"#4b2a86"),zt(g,.17,.045,"#ffcb55",0,1.1,0),g.cyl(.035,.035,.4,"#ffcb55",.17,1.1,0,8),g.box(.34,.24,.05,"#fff",-.08,1.28,.02,.3)}},h3:{p:(g,y)=>[g/2-2.75,y/2-.8],f:g=>{kt(g,"#4b2a86"),g.cyl(.3,.05,.5,"#ffcb55",0,.9,0,6).cyl(.3,.3,.08,"#e6a52d",0,1.38,0,6).box(.1,.3,.1,"#fff",0,1.05,.2)}}},Ft=null,Se={malo:["#ff6a2b",1.2,.75],ines:["#2a62c4",-.75,.85],sacha:["#15936d",.35,-1.15]};function Ae(g,y){let A=Ft.obj[g];if(!A||Ft.o[g])return;let N=new w,F=new w,ht=new Me;A.f(N,F,ht),ht.add(N.mesh()),F.p.length&&ht.add(F.mesh(f,0));let[W,Y]=A.p(Ft.W,Ft.D);ht.position.set(W,0,Y),ht.rotation.y=A.r||0,Ft.g.add(ht),Ft.o[g]=ht,R(),y&&(ht.visible=!1,X.tx=W*.75,X.tz=Y*.7,X.td=.62,Wt(4200),setTimeout(()=>{!Ft||!ht.parent||(ht.visible=!0,setTimeout(()=>i.snd("pose"),210),S(620,J=>{ht.position.y=(1-J)*3.6},{e:J=>J<1/2.75?7.56*J*J:J<2/2.75?7.56*(J-=1.5/2.75)*J+.75:J<2.5/2.75?7.56*(J-=2.25/2.75)*J+.94:7.56*(J-=2.625/2.75)*J+.984,sh:1}).then(()=>{Ft&&pe(Ft,W,Y)}))},n()?0:700),setTimeout(()=>{Fe==="local"&&(X.tx=X.tz=0,X.td=1)},n()?0:2700))}function pe(g,y,A){if(!n())for(let N=0;N<14;N++){let F=new le(new Hs(.1),new he({color:["#ffcb55","#ff6a2b","#fff"][N%3]}));F.userData.own=1,F.position.set(y,.3,A),F.v=e((Math.random()-.5)*3.4,1.8+Math.random()*2.4,(Math.random()-.5)*3.4),F.l=1,g.g.add(F),g.fx.push(F)}}let ke=(g,y)=>{g.fx=g.fx.filter(A=>(A.v.y-=9*y,A.position.addScaledVector(A.v,y),A.rotation.x+=y*8,A.l-=y*1.5,A.scale.setScalar(Math.max(.01,A.l)),A.l<=0?(_(A),!1):!0))};function un(g){Ft&&ut(Ft);let y=s(),[A,N]=mt[g.lvl],F=g.lvl,ht=new Un,W=new Me;ht.add(W),ht.background=t(y?"#1b2a50":["#cfdbe6","#fbdca6","#cfe0fb","#ffe0c9"][F]),K(ht,{left:-8,right:8,top:8,bottom:-8,near:1,far:40},!1).position.set(-5,13,8);let Y=new w,J=new w;Y.box(A+.5,.35,N+.5,ft[F],0,-.42);let Tt=Math.round(N/.6);for(let ye=0;ye<Tt;ye++)Y.box(A,.07,N/Tt,O[F][ye%2],0,-.07,-N/2+N/Tt*(ye+.5));if(Y.box(A+.4,2.75,.2,ft[F],0,0,-N/2-.1).box(A+.46,.2,.27,Et[F],0,2.75,-N/2-.1).box(A+.4,.26,.24,Et[F],0,0,-N/2-.09).box(.2,1.7,N,ft[F],-A/2-.1,0,0).box(.27,.16,N,Et[F],-A/2-.1,1.7,0),F===0)for(let ye=0;ye<7;ye++)Y.box(2.5,.02,.06,"#9aa5b8",0,.35+ye*.32,-N/2+.02);if(F===1&&(Y.box(1.3,1,.06,"#fff",2,1.35,-N/2+.02),J.box(1.1,.8,.05,y?"#31437a":"#bfe9f5",2,1.45,-N/2+.05)),F>1){let ye=y?"#31437a":"#bfe9f5";for(let Ge of F===2?[-.1]:[-A/2+1.5,.1,A/2-1.5])Y.box(1.5,.75,.06,"#fff",Ge,F===2?1.75:1.85,-N/2+.01),J.box(1.36,.6,.05,ye,Ge,F===2?1.83:1.93,-N/2+.03)}F===0&&Y.box(.7,.55,.6,"#c78a5a",2.5,0,1.9,.3).box(.55,.45,.5,"#d99b68",2.4,.55,1.9,-.2).box(.6,.5,.5,"#c78a5a",1.75,0,2.15,-.15),F>0&&(wt(Y,-A/2+.6,-N/2+2.2,1.1),wt(Y,A/2-.5,1.3,.9)),F>2&&Y.cyl(1.5,1.5,.03,"#ffd9c7",-.1,.005,N/2-1.1,26);let Gt=new w,fe=new w;xt(Gt,"#fff"),Gt.box(.62,.04,.4,"#5d6a88",0,.65).box(.62,.42,.04,"#5d6a88",0,.68,-.2,0,-.2).cyl(.22,.18,.1,"#ff6a2b",0,.42,.85,14).cyl(.04,.04,.42,"#5d6a88",0,0,.85,8),fe.box(.54,.34,.02,"#8fe3ea",0,.73,-.175,0,-.2);let Le=new Me;Le.add(Gt.mesh(),fe.mesh(f,0)),Le.position.set(.35,0,-.35),W.add(Y.mesh(),Le),J.p.length&&W.add(J.mesh(f,0));let ve=Mt("#ff6a2b","#ffcb55");ve.position.set(-.7,0,-.6),ve.rotation.y=.5,W.add(ve);let Je=g.team.map(ye=>{let Ge=Se[ye],Yn=Mt(Ge[0],ye==="ines"?"#fff":"#ffcb55");return Yn.position.set(Ge[1],0,Ge[2]),W.add(Yn),Yn});Ft={s:ht,g:W,W:A,D:N,lvl:F,o:{},gens:[ve,...Je],fx:[],night:y,team:g.team.join()},R()}let Ci=!1;p.addEventListener("webglcontextlost",g=>{g.preventDefault(),Ci=!0}),p.addEventListener("webglcontextrestored",()=>{Ci=!1,sn=0,R()});let fs=0,_n=null,Fe="",sn=1,fn=1,Ri=0,ds=e(0,0,0);function Ws(){if(!_n)return;let g=_n.clientWidth,y=_n.clientHeight;g&&y&&(g!==sn||y!==fn)&&(sn=g,fn=y,r.setSize(g,y,!1),v.aspect=g/y,v.updateProjectionMatrix())}let Pi=1.03,P=.05;function $(){let g=Math.tan(v.fov*Math.PI/360),y=Fe==="local"&&Ft,A=(y?y.W/2+.35:4.75)/(g*v.aspect)+(y?y.D*.28:2.6),N=(y?y.D/2+.9:5.3)/g+.8;X.fit=Math.max(A,N);let F=X.fit*X.d;v.position.set(X.x+Math.sin(P)*Math.cos(Pi)*F,Math.sin(Pi)*F+.2,X.z-.15+Math.cos(P)*Math.cos(Pi)*F),v.lookAt(X.x,.2,X.z-.15)}function st(){let g=Math.tan(v.fov*Math.PI/360),y=Math.max(22,4.1/(g*v.aspect))*_t;v.position.set(pt+1.6,3.4+2.6*_t,y),v.lookAt(pt,3.6+(_t-1),0)}let it=(g,y,A)=>(ds.set(g,y,A).project(v),{x:(ds.x+1)/2*sn,y:(1-ds.y)/2*fn}),j={n:0,s:0,prev:0,off:0,hold:40};function Bt(g){if(j.off||h||g>250||g<1||j.hold-- >0||(j.s+=g,++j.n<50))return;let y=j.s/j.n;if(j.n=j.s=0,j.prev&&y>j.prev*.9)u=Math.min(1,u/.8),j.off=1,a("topolab-qualite",u);else if(y>21&&l*u>1.05)j.prev=y,u*=.8,j.hold=12,a("topolab-qualite",u);else{j.prev=0,j.hold=240;return}d(),sn=0}let Vt=Kl({S:w,ft:Mt,U:xt,N:zt,H:K,m,f,dt:wt,calme:n,nuit:s,b:S,X:Q,Nt:dt});Object.assign(E,Vt.pieces),Object.assign(Ct,Vt.appareils);let Xt=0,qt=0,Qt=0,Yt=!1,Wt=(g=2500)=>{Xt=Math.max(Xt,performance.now()+g)};function we(g){requestAnimationFrame(we);let y=g<Xt||C.length>0||oe.size>0,A=g-Qt;if(Qt=g,!y&&g-qt<(h?48:31)||y&&g-qt<14)return;if(!C.length&&!oe.size&&i.cache&&i.cache()){if(Yt){qt=g,Ri=g;return}Yt=!0}else Yt=!1;qt=g,fs++,y&&Bt(A);let N=Math.min(.05,(g-Ri)/1e3||0);if(Ri=g,z=g/1e3,C.length){let W=C;C=[];for(let Y of W){let J=Math.max(0,Math.min(1,(g-Y.s)/Y.d));g>=Y.s&&Y.f(J===1?1:Y.e(J)),Y.sh&&(J===1||!h&&fs%5===0)&&R(),J<1?C.push(Y):Y.r()}}if(Ci||!_n||!_n.isConnected||document.hidden||window.__pause)return;Ws();let F=n(),ht=F?1:1-Math.pow(8e-4,N);if(Fe==="city"){te||(ct+=vt*N,vt*=Math.pow(.02,N));let W=Math.min(13,v.aspect*4.6);if(ct=Math.max(Math.min(W-2.4,13),Math.min(Math.max(28.4-W,13),ct)),pt+=(ct-pt)*ht,st(),!F){lt.anim&&lt.anim(z,N),lt.tram&&(lt.tram.position.x=z*3.2%78-34,lt.car.position.x=44-z*4.4%64,lt.car.rotation.y=Math.PI);for(let Y of lt.ppl)Y.position.x+=Y.v*N,(Y.position.x>31||Y.position.x<-6)&&(Y.v*=-1,Y.rotation.y*=-1),Y.body.position.y=Math.abs(Math.sin(z*6+Y.id))*.07;(lt.cl||[]).forEach((Y,J)=>{Y.position.x+=N*(.12+J*.03),Y.position.x>44&&(Y.position.x=-18)})}lt.mark.visible=ot>0,ot>0&&(lt.mark.position.set(tt[ot],Math.min(b===2?9.4:8.3,I(ot)+1.25)+(F?0:Math.abs(Math.sin(z*2.6))*.4),.6),lt.mark.rotation.y=F?0:Math.sin(z*1.6)*.5);for(let Y of jt){let J=it(Y.x,-.1,3.4);Y.e.style.transform=`translate(${J.x}px,${Math.min(J.y,fn-54)}px) translate(-50%,0)`}r.render(lt.s,v)}else if(Fe==="local"&&Ft)X.x+=(X.tx-X.x)*ht*.7,X.z+=(X.tz-X.z)*ht*.7,X.d+=(X.td-X.d)*ht*.45,$(),F||Ft.gens.forEach((W,Y)=>{W.body.position.y=Ft.joy>z?Math.abs(Math.sin(z*9+Y))*.4:Math.abs(Math.sin(z*2+Y*1.7))*.03,W.rotation.y=.4+Math.sin(z*.6+Y*2)*.6}),ke(Ft,N),r.render(Ft.s,v);else if(Fe==="room"&&D){if(X.x+=(X.tx-X.x)*ht,X.z+=(X.tz-X.z)*ht,X.d+=(X.td-X.d)*ht*.6,$(),!F){D.ring.scale.setScalar(1+Math.sin(z*6)*.06),D.cli.body.position.y=D.joy>z?Math.abs(Math.sin(z*9))*.5:Math.sin(z*2.2)*.015,D.cli.rotation.y=Math.sin(z*.7)*.35,D.joy>z&&(D.tech.body.position.y=Math.abs(Math.cos(z*9))*.5);for(let J in D.ln){let Tt=D.ln[J],Gt=(z*.35+Tt.ph)%1;Tt.dot.position.copy(Tt.c.getPoint(Gt)),Tt.dot.position.y+=.05}for(let J in D.dv){let Tt=D.dv[J];Tt.led&&fs%6===0&&Ht(Tt,z),Tt.w&&Tt.w.forEach((Gt,fe)=>{let Le=(z*.5+fe/3)%1;Gt.scale.setScalar(.35+Le*1.1),Gt.material.opacity=1-Le}),J==="net"&&(Tt.position.y=Math.sin(z*1.4)*.08)}Object.values(D.slots||{}).forEach(J=>J.material.opacity=.4+Math.sin(z*4)*.2),D.fx=D.fx.filter(J=>(J.v.y-=9*N,J.position.addScaledVector(J.v,N),J.rotation.x+=N*8,J.l-=N*1.5,J.scale.setScalar(Math.max(.01,J.l)),J.l<=0?(_(J),!1):!0))}let W=[];for(let J of jt){J.w=J.w||J.e.offsetWidth,J.h=J.h||J.e.offsetHeight;let Tt=it(J.x,J.id==="net"?1.05:0,J.z+J.dz);J.p=Tt}let Y=[...jt].sort((J,Tt)=>J.z-Tt.z||J.x-Tt.x);Y.forEach((J,Tt)=>J.rk=Tt&&Y[Tt-1].z===J.z?Y[Tt-1].rk+1:0);for(let J of Y.sort((Tt,Gt)=>Tt.z-Gt.z||Tt.rk%2-Gt.rk%2||Tt.x-Gt.x)){let Tt=J.p.y;for(let Gt of W)Math.abs(Gt.x-J.p.x)<(Gt.w+J.w)/2-3&&Tt<Gt.y+Gt.h&&Tt+J.h>Gt.y&&(Tt=Gt.y+Gt.h+2);J.oy=(J.oy??Tt)+(Tt-(J.oy??Tt))*(F?1:.25),Math.abs(Tt-J.oy)>40&&(J.oy=Tt),W.push({x:J.p.x,y:Tt,w:J.w,h:J.h}),J.tf=`translate3d(${(J.p.x-J.w/2).toFixed(1)}px,${J.oy.toFixed(1)}px,0)`,J.tf!==J.of&&(J.e.style.transform=J.of=J.tf)}for(let J of x.croix||[]){let Tt=D.ln[J.k];if(Tt){let Gt=Tt.c.getPoint(.5),fe=it(Gt.x,Gt.y+.1,Gt.z);J.e.style.transform=`translate(${fe.x-19}px,${fe.y-19}px)`}}D.gh&&(D.gh.material.opacity=.35+Math.sin(z*5)*.3),r.render(D.s,v)}}let Ve=(g,y)=>{let A=Ot.dev.find(W=>W.id===g);if(!A)return;let N=q(A),F=He(y),ht=F&&F!==g&&!F.startsWith("_slot")?(W=>e(W.x,0,W.z))(q(Ot.dev.find(W=>W.id===F))):De(y);D.pre.geometry.dispose(),D.pre.geometry=new os(new wi(e(N.x,.5,N.z),e((N.x+ht.x)/2,1.1,(N.z+ht.z)/2),e(ht.x,F&&F!==g?.45:.2,ht.z)),14,.06,6),D.pre.visible=!0,jt.forEach(W=>W.e.classList.toggle("s",W.id===g||W.id===F))};function Pe(g,y){if(D&&D.gh&&(_(D.gh),D.gh=null),!g||!D||!Ot)return;Wt(9e3);let A=Ot.dev.find(ht=>ht.id===g),N=Ot.dev.find(ht=>ht.id===y);if(!A||!N)return;let F=new le(new os(Rt(A,N),30,.1,6),new he({color:"#ff6a2b",transparent:!0,opacity:.6}));F.userData.own=1,D.g.add(F),D.gh=F}function rn(g,y){Yt=!1,y!=="room"&&x.croix&&(x.croix.forEach(A=>A.e.remove()),x.croix=null,x.k=""),Wt(3e3),_n=g,Fe=y,g.append(p,x),sn=fn=0,p.style.touchAction=y==="city"?"pan-y":"none",Ws()}let oe=new Map,te=0,ue=null,_e=0,Rn=new ia,Xs=new Mn(e(0,1,0),0),Pn=g=>{let y=p.getBoundingClientRect();return{x:g.clientX-y.left,y:g.clientY-y.top}},fi=g=>(Rn.setFromCamera(new Pt(g.x/sn*2-1,1-g.y/fn*2),v),Rn),De=g=>fi(g).ray.intersectPlane(Xs,e(0,0,0))||e(0,0,0),Ln=()=>fn/(2*X.fit*X.d*Math.tan(v.fov*Math.PI/360)),ps=new H;function He(g){if(Fe!=="room")return null;let y=null,A=1e9,N=fi(g).ray;for(let F in D.dv){let ht=N.intersectBox(D.dv[F].bx,ps);if(ht){let W=ht.distanceTo(N.origin);W<A&&(A=W,y=F)}}if(y)return y;for(let F of jt)if(F.p&&Math.abs(g.x-F.p.x)<F.w/2+6&&g.y>F.oy-5&&g.y<F.oy+F.h+7)return F.id;A=Math.max(44,Ln()*.75);for(let F of jt){let ht=it(F.x,F.id==="net"?1.6:.45,F.z),W=Math.hypot(ht.x-g.x,ht.y-g.y);W<A&&(A=W,y=F.id)}return y}function ms(g){let y=null,A=Math.max(16,Ln()*.16);for(let N in D.ln){let F=D.ln[N];if(F.dot&&!F.children[0].isPoints)for(let ht=2;ht<=18;ht++){let W=F.c.getPoint(ht/20),Y=it(W.x,W.y,W.z),J=Math.hypot(Y.x-g.x,Y.y-g.y);J<A&&(A=J,y=N)}}return y}p.addEventListener("pointerdown",g=>{Wt();try{p.setPointerCapture(g.pointerId)}catch{}let y=Pn(g);if(oe.set(g.pointerId,y),Fe==="city")te=1,vt=0,ue={p:y,x:ct,m:0,lx:y.x,t:g.timeStamp};else{let A=oe.size===1?He(y):null;if(ue={p:y,m:0,id:A,x:X.tx,z:X.tz,w:De(y)},oe.size===2){let[N,F]=[...oe.values()];_e=Math.hypot(N.x-F.x,N.y-F.y),ue={m:1,d:X.td},D&&(D.pre.visible=!1)}}}),p.addEventListener("pointermove",g=>{if(!oe.size&&Fe==="room"&&g.pointerType==="mouse"){let N=i.depart&&i.depart();N?(Wt(500),Ve(N,Pn(g))):D.pre.visible&&(D.pre.visible=!1);return}if(!oe.has(g.pointerId)||!ue)return;let y=Pn(g);if(oe.set(g.pointerId,y),oe.size===2&&Fe!=="city"){let[N,F]=[...oe.values()];X.td=Math.max(.35,Math.min(1.25,ue.d*_e/Math.max(20,Math.hypot(N.x-F.x,N.y-F.y))));return}if(!ue.p||(Math.hypot(y.x-ue.p.x,y.y-ue.p.y)>9&&(ue.m=1),!ue.m))return;if(Fe==="city"){let N=44*Math.tan(v.fov*Math.PI/360)/fn;ct=ue.x-(y.x-ue.p.x)*N;let F=(g.timeStamp-ue.t)/1e3;F>0&&(vt=vt*.6-(y.x-ue.lx)*N/F*.4),ue.lx=y.x,ue.t=g.timeStamp;return}if(ue.id&&!ue.id.startsWith("_slot")&&i.canDrag())return Ve(ue.id,y);let A=2*X.fit*X.d*Math.tan(v.fov*Math.PI/360)/fn;X.tx=Math.max(-4.5,Math.min(4.5,ue.x-(y.x-ue.p.x)*A)),X.tz=Math.max(-4.5,Math.min(4.5,ue.z-(y.y-ue.p.y)*A/Math.sin(Pi)))});let qs=g=>{if(Wt(),!oe.delete(g.pointerId))return;let y=ue,A=Pn(g);if(te=0,oe.size){ue=null;return}if(ue=null,D&&(D.pre.visible=!1),!y||!y.p||g.type==="pointercancel")return;if(Fe==="city"){if(!y.m){let F=fi(A).intersectObjects(lt.G.map(ht=>ht.hit))[0];F&&i.site(F.object.userData.i)}return}if(y.m){if(y.id&&i.canDrag()){let F=He(A);if(F===y.id)return i.tap(y.id);F&&F!==y.id&&!F.startsWith("_slot")&&!y.id.startsWith("_slot")&&i.join(y.id,F),jt.forEach(ht=>ht.e.classList.toggle("s",ht.id===Ut))}return}if(y.id)return i.tap(y.id);if(Fe!=="room")return;let N=ms(A);i.cable(N)};p.addEventListener("pointerup",qs),p.addEventListener("pointercancel",qs),p.addEventListener("wheel",g=>{Wt(900),Fe!=="city"?(g.preventDefault(),X.td=Math.max(.35,Math.min(1.25,X.td*(1+Math.sign(g.deltaY)*.1)))):Math.abs(g.deltaX)>Math.abs(g.deltaY)&&(g.preventDefault(),ct+=g.deltaX*.02)},{passive:!1}),requestAnimationFrame(we),L(0),Lt=T(0),r.compile(lt.s,v);let Ys=()=>{let g=new Un;K(g,{left:-1,right:1,top:1,bottom:-1,near:1,far:2},!1);let y=new ln(1,1,1),A=new ae(new Float32Array(72).fill(1),3);y.setAttribute("color",A);let N=[m,f,new cs,new he,new he({transparent:!0,side:2}),new he({transparent:!0})];for(let ht of N){let W=new le(y,ht);W.receiveShadow=W.castShadow=ht===m,g.add(W)}let F=new Us(y,new he,1);F.setColorAt(0,t("#fff")),g.add(F,new li(y,new qn({size:.1}))),r.compile(g,v),g.userData.sun.dispose(),F.dispose(),y.dispose()};setTimeout(()=>{try{Ys()}catch{}},1600);let Xo=0;return{leger(g){if(g===void 0)return h;h=g,a("topolab-leger",g?"1":"0"),g||(u=1,j={n:0,s:0,prev:0,off:0,hold:40},a("topolab-qualite",1)),d(),sn=0,Yt=!1},mem:()=>({...r.info.memory}),perdre:()=>{let g=r.getContext().getExtension("WEBGL_lose_context");g.loseContext(),setTimeout(()=>g.restoreContext(),400)},info:()=>({...r.info.render,dpr:r.getPixelRatio()}),mount:rn,sync:St,fly:It,walk:g=>Zt(Ot&&Ot.dev.find(y=>y.id===g)),dark:s,city(g,y){let A=!Xo;b=y.monde||1;let N=T(y.lvl);Xo=1,N!==Lt&&(L(y.lvl),Lt=N),ot=y.next,x.kind="city",x.q="",x.innerHTML="",jt=y.labels.map((F,ht)=>{let W=document.createElement("button");W.type="button",W.className="l3 c",W.dataset.a=F.a;let Y=document.createElement("b"),J=document.createElement("span");return Y.textContent=F.n,J.textContent=F.t,W.append(Y,J),W.onfocus=()=>{Wt(1200),ct=tt[ht],vt=0},x.append(W),{e:W,x:tt[ht]}}),rn(g,"city"),y.go!=null&&(ct=y.go===1?3.2:tt[y.go],A&&!n()&&(pt=26,_t=1.25,S(1900,F=>_t=1.25-.25*F,{e:Q})))},zoom(g){return S(520,y=>{_t=1-.5*y,ct=tt[g]},{e:Q}).then(()=>setTimeout(()=>_t=1,400))},pointe:g=>{let y=p.getBoundingClientRect(),A=F=>[F.x+y.left,F.y+y.top];if(g.includes("-")){let F=D.ln[g];if(!F)return null;let ht=F.c.getPoint(.5);return A(it(ht.x,ht.y+.1,ht.z))}let N=jt.find(F=>F.id===g);return N?A(it(N.x,N.id==="net"?1.6:.45,N.z)):null},fantome:Pe,local(g,y){let A=y.team.join(),N=(y.monde||1)+"|"+(y.serveurs||[]).join();(!Ft||Ft.lvl!==y.lvl||Ft.night!==s()||Ft.team!==A||Ft.cle!==N||y.neuf==="lvl")&&(y.monde===2?(Ft&&ut(Ft),Ft=Vt.salle(y),R()):un(y),Ft.cle=N,Ft.obj=y.monde===2?Vt.objets:ne);for(let F in Ft.o)(!y.a.includes(F)||F===y.neuf)&&(_(Ft.o[F]),delete Ft.o[F]);if(x.innerHTML="",x.q="",x.kind="local",jt=[],X.tx=X.tz=0,X.td=1,rn(g,"local"),n()||(X.d=1.3,X.x=X.z=0),y.neuf==="lvl"&&!n())y.a.forEach((F,ht)=>{Ae(F);let W=Ft.o[F];W&&(W.scale.setScalar(.001),S(420,Y=>W.scale.setScalar(Math.max(.001,Y)),{wait:500+ht*130,e:B,sh:1}))}),Ft.joy=z+4,Wt(4500);else{for(let F of y.a)F!==y.neuf&&Ae(F);y.neuf&&(Ae(y.neuf,1),Ft.joy=z+3.5)}},async transforme(g){if(!lt)return;Wt(5e3),ct=0,vt=0;let y=lt.G[0];n()||(await new Promise(N=>setTimeout(N,700)),i.snd("boum"),await S(750,N=>{y.scale.y=Math.max(.01,1-N),y.position.x=Math.sin(N*40)*.06},{e:Q,sh:1})),L(g),Lt=T(g);let A=lt.G[0];n()||(A.scale.y=.01,i.snd("gagne"),await S(1e3,N=>A.scale.y=Math.max(.01,N),{e:B,sh:1})),A.scale.y=1,R()},rise(){let g=lt&&lt.G[0];g&&(ct=0,S(900,y=>g.scale.y=Math.max(.01,y),{e:B,sh:1}).then(()=>g.scale.y=1))},depart:()=>0,view(g){Wt(900),g==="0"?(X.tx=X.tz=0,X.td=1):X.td=Math.max(.35,Math.min(1.25,X.td*(g==="+"?.75:1.33)))},joy(){Wt(3200),D&&(D.joy=z+3)},fusee:()=>lt&&lt.fusee&&(Wt(4e3),lt.fusee(pt)),signe:(g,y)=>{let A=Ot&&Ot.dev.find(N=>N.id===g);A&&(Wt(1500),Kt(A,y?"#15b884":"#ff4d5a"),y||ee(q(A).x,q(A).z,"#ff4d5a",8,.6))},kind:()=>Fe,loco:()=>Ft&&{lvl:Ft.lvl,o:Object.keys(Ft.o)},pos:g=>{let y=jt.find(F=>F.id===g),A=it(y.x,y.id==="net"?1.6:.5,y.z),N=p.getBoundingClientRect();return[A.x+N.left,A.y+N.top]},rc:X,cam:()=>[ct,pt]}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
