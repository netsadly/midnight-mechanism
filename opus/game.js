(function(){var C4=Object.defineProperty,e=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},t=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)C4(n,r,{get:e[r],enumerable:!0});return t&1||C4(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)};function r(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function i(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function a(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function o(){let e=a(`canvas`);return e.style.display=`block`,e}function s(...e){let t=`THREE.`+e.shift();ci?ci(`log`,t,...e):console.log(t,...e)}function c(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function l(...e){e=c(e);let t=`THREE.`+e.shift();if(ci)ci(`warn`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function u(...e){e=c(e);let t=`THREE.`+e.shift();if(ci)ci(`error`,t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function d(...e){let t=e.join(` `);t in si||(si[t]=!0,l(...e))}function f(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function p(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(di[e&255]+di[e>>8&255]+di[e>>16&255]+di[e>>24&255]+`-`+di[t&255]+di[t>>8&255]+`-`+di[t>>16&15|64]+di[t>>24&255]+`-`+di[n&63|128]+di[n>>8&255]+`-`+di[n>>16&255]+di[n>>24&255]+di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]).toLowerCase()}function m(e,t,n){return Math.max(t,Math.min(n,e))}function h(e,t){return(e%t+t)%t}function g(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function _(e,t,n){return e===t?0:(n-e)/(t-e)}function v(e,t,n){return(1-n)*e+n*t}function y(e,t,n,r){return v(e,t,1-Math.exp(-n*r))}function b(e,t=1){return t-Math.abs(h(e,t*2)-t)}function x(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)}function S(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)}function C(e,t){return e+Math.floor(Math.random()*(t-e+1))}function w(e,t){return e+Math.random()*(t-e)}function T(e){return e*(.5-Math.random())}function E(e){e!==void 0&&(fi=e);let t=fi+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296}function D(e){return e*pi}function O(e){return e*mi}function k(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function A(e){return 2**Math.ceil(Math.log2(e))}function j(e){return 2**Math.floor(Math.log2(e))}function M(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),u=a((t+r)/2),d=o((t+r)/2),f=a((t-r)/2),p=o((t-r)/2),m=a((r-t)/2),h=o((r-t)/2);switch(i){case`XYX`:e.set(s*d,c*f,c*p,s*u);break;case`YZY`:e.set(c*p,s*d,c*f,s*u);break;case`ZXZ`:e.set(c*f,c*p,s*d,s*u);break;case`XZX`:e.set(s*d,c*h,c*m,s*u);break;case`YXY`:e.set(c*m,s*d,c*h,s*u);break;case`ZYZ`:e.set(c*h,c*m,s*d,s*u);break;default:l(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function ee(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function te(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ee(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ne(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ee(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}function re(){let e={enabled:!0,workingColorSpace:ei,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ie(e.r),e.g=ie(e.g),e.b=ie(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=N(e.r),e.g=N(e.g),e.b=N(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ti:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ei]:{primaries:t,whitePoint:r,transfer:ti,toXYZ:bi,fromXYZ:xi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Er},outputColorSpaceConfig:{drawingBufferColorSpace:Er}},[Er]:{primaries:t,whitePoint:r,transfer:ni,toXYZ:bi,fromXYZ:xi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Er}}}),e}function ie(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function N(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}function ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ci.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(l(`Texture: Unable to serialize Texture.`),{})}function oe(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}function se(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_s.fromArray(e,a);let o=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),s=t.dot(_s),c=n.dot(_s),l=r.dot(_s);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}function ce(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=p()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}function le(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_l.copy(s),_l.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_l);return c<n.near||c>n.far?null:{distance:c,point:_l.clone(),object:e}}function ue(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,al),e.getVertexAttribute(`position`,c,ol),e.getVertexAttribute(`position`,l,sl);let u=le(e,t,n,r,al,ol,sl,gl);if(u){let t=new H;rs.getBarycoord(gl,al,ol,sl,t),i&&(e.getVertexAttribute(`uv`,s,dl),e.getVertexAttribute(`uv`,c,fl),e.getVertexAttribute(`uv`,l,pl),u.uv=new V().addScaledVector(dl,t.x).addScaledVector(fl,t.y).addScaledVector(pl,t.z)),a&&(e.getVertexAttribute(`uv1`,s,dl),e.getVertexAttribute(`uv1`,c,fl),e.getVertexAttribute(`uv1`,l,pl),u.uv1=new V().addScaledVector(dl,t.x).addScaledVector(fl,t.y).addScaledVector(pl,t.z)),o&&(e.getVertexAttribute(`normal`,s,cl),e.getVertexAttribute(`normal`,c,ll),e.getVertexAttribute(`normal`,l,ul),u.normal=new H().addScaledVector(cl,t.x).addScaledVector(ll,t.y).addScaledVector(ul,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};rs.getNormal(al,ol,sl,n.normal),u.face=n,u.barycoord=t}return u}function de(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Cu.fromBufferAttribute(s,i),wu.fromBufferAttribute(s,a),n.distanceSqToSegment(Cu,wu,td,nd)>r)return;td.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(td);if(!(c<t.near||c>t.far))return{distance:c,point:nd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}function fe(e,t,n,r,i,a,o){let s=ud.distanceSqToPoint(e);if(s<n){let n=new H;ud.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function pe(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(me(i))i.isRenderTargetTexture?(l(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(me(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function P(e){let t={};for(let n=0;n<e.length;n++){let r=pe(e[n]);for(let e in r)t[e]=r[e]}return t}function me(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function he(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ge(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:W.workingColorSpace}function _e(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ve(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ye(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function be(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function xe(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}function Se(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ce(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function we(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Se(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ce(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}function Te(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ee(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}function et(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return mf;case`vector`:case`vector2`:case`vector3`:case`vector4`:return vf;case`color`:return pf;case`quaternion`:return gf;case`bool`:case`boolean`:return ff;case`string`:return _f}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function tt(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=et(e.type),n;if(e.times===void 0){let t=[],n=[];xe(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ve(e.settings)&&(n.settings={inTangents:_e(e.settings.inTangents,Float32Array),outTangents:_e(e.settings.outTangents,Float32Array)}),n}function F(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}function nt(e,t){return e.distance-t.distance}function rt(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)rt(r[e],t,n,!0)}}function it(e,t,n,r){let i=I(r);switch(n){case wt:return e*t;case nn:case rn:return e*t/i.components*i.byteLength;case an:case on:return e*t*2/i.components*i.byteLength;case Tt:return e*t*3/i.components*i.byteLength;case Et:case sn:return e*t*4/i.components*i.byteLength;case cn:case ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case un:case dn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pn:case hn:return Math.max(e,16)*Math.max(t,8)/4;case fn:case mn:return Math.max(e,8)*Math.max(t,8)/2;case gn:case _n:case yn:case bn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vn:case xn:case Sn:case Cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Tn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case En:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case er:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case tr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case nr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case rr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ir:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ar:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case or:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case sr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case cr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case lr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ur:case dr:case fr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case pr:case mr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case hr:case gr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function I(e){switch(e){case dt:case ft:return{byteLength:1,components:1};case mt:case pt:case vt:return{byteLength:2,components:1};case yt:case bt:return{byteLength:2,components:4};case gt:case ht:case _t:return{byteLength:4,components:1};case St:case Ct:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var at,L,R,ot,z,st,ct,B,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn,wn,Tn,En,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,pr,mr,hr,gr,_r,vr,yr,br,xr,Sr,Cr,wr,Tr,Er,ei,ti,ni,ri,ii,ai,oi,si,ci,li,ui,di,fi,pi,mi,hi,V,gi,H,_i,vi,U,yi,bi,xi,W,Si,Ci,wi,Ti,Ei,ea,ta,G,na,ra,ia,aa,K,oa,sa,ca,la,ua,da,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,eo,to,no,ro,io,ao,oo,so,co,lo,uo,fo,po,mo,q,ho,go,_o,vo,yo,bo,xo,So,Co,wo,To,Eo,es,ts,ns,rs,is,as,os,ss,cs,ls,us,ds,fs,ps,ms,hs,gs,_s,vs,ys,bs,xs,Ss,Cs,ws,Ts,Es,ec,tc,nc,rc,ic,ac,oc,sc,cc,lc,uc,dc,fc,pc,mc,hc,gc,_c,vc,yc,bc,xc,Sc,Cc,wc,Tc,Ec,el,tl,nl,rl,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l,vl,yl,bl,xl,Sl,Cl,wl,Tl,El,eu,tu,nu,ru,iu,au,ou,su,cu,lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,Tu,Eu,ed,td,nd,rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d,vd,yd,bd,xd,Sd,Cd,wd,Td,Ed,ef,tf,nf,rf,af,of,sf,cf,lf,uf,df,ff,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf,wf,Tf,Ef,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,vp,yp,bp,xp,Sp,Cp,wp,Tp,Ep,em,tm,nm,rm,im,am,om,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,vm,ym,bm=e((()=>{at=`attached`,L=1e3,R=1001,ot=1002,z=1003,st=1004,ct=1005,B=1006,lt=1007,ut=1008,dt=1009,ft=1010,pt=1011,mt=1012,ht=1013,gt=1014,_t=1015,vt=1016,yt=1017,bt=1018,xt=1020,St=35902,Ct=35899,wt=1021,Tt=1022,Et=1023,en=1026,tn=1027,nn=1028,rn=1029,an=1030,on=1031,sn=1033,cn=33776,ln=33777,un=33778,dn=33779,fn=35840,pn=35841,mn=35842,hn=35843,gn=36196,_n=37492,vn=37496,yn=37488,bn=37489,xn=37490,Sn=37491,Cn=37808,wn=37809,Tn=37810,En=37811,er=37812,tr=37813,nr=37814,rr=37815,ir=37816,ar=37817,or=37818,sr=37819,cr=37820,lr=37821,ur=36492,dr=36494,fr=36495,pr=36283,mr=36284,hr=36285,gr=36286,_r=2300,vr=2301,yr=2302,br=2303,xr=2400,Sr=2401,Cr=2402,wr=2500,Tr=3200,Er=`srgb`,ei=`srgb-linear`,ti=`linear`,ni=`srgb`,ri=7680,ii=35044,ai=2e3,oi={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array},typeof Float16Array<`u`&&(oi.Float16Array=Float16Array),si={},ci=null,li={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},di=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),fi=1234567,pi=Math.PI/180,mi=180/Math.PI,hi={DEG2RAD:pi,RAD2DEG:mi,generateUUID:p,clamp:m,euclideanModulo:h,mapLinear:g,inverseLerp:_,lerp:v,damp:y,pingpong:b,smoothstep:x,smootherstep:S,randInt:C,randFloat:w,randFloatSpread:T,seededRandom:E,degToRad:D,radToDeg:O,isPowerOfTwo:k,ceilPowerOfTwo:A,floorPowerOfTwo:j,setQuaternionFromProperEuler:M,normalize:ne,denormalize:te},V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(m(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),u=o(r/2),d=o(i/2),f=s(n/2),p=s(r/2),m=s(i/2);switch(a){case`XYZ`:this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case`YXZ`:this._x=f*u*d+c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case`ZXY`:this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d-f*p*m;break;case`ZYX`:this._x=f*u*d-c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d+f*p*m;break;case`YZX`:this._x=f*u*d+c*p*m,this._y=c*p*d+f*u*m,this._z=c*u*m-f*p*d,this._w=c*u*d-f*p*m;break;case`XZY`:this._x=f*u*d-c*p*m,this._y=c*p*d-f*u*m,this._z=c*u*m+f*p*d,this._w=c*u*d+f*p*m;break;default:l(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(m(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this.z=m(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this.z=m(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _i.copy(this).projectOnVector(e),this.sub(_i)}reflect(e){return this.sub(_i.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(m(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_i=new H,vi=new gi,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return d(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yi.makeScale(e,t)),this}rotate(e){return d(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yi.makeRotation(-e)),this}translate(e,t){return d(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yi=new U,bi=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xi=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),W=re(),Ci=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Si===void 0&&(Si=a(`canvas`)),Si.width=e.width,Si.height=e.height;let t=Si.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Si}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=a(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ie(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ie(t[e]/255)*255):t[e]=ie(t[e]);return{data:t,width:e.width,height:e.height}}return l(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wi=0,Ti=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wi++}),this.uuid=p(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ae(r[t].image)):e.push(ae(r[t]))}else e=ae(r);n.url=e}return t||(e.images[this.uuid]=n),n}},Ei=0,ea=new H,ta=class e extends ui{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=R,i=R,a=B,o=ut,s=Et,c=dt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=p(),this.name=``,this.source=new Ti(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){l(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?l(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case L:e.x-=Math.floor(e.x);break;case R:e.x=e.x<0?0:1;break;case ot:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case L:e.y-=Math.floor(e.y);break;case R:e.y=e.y<0?0:1;break;case ot:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}},ta.DEFAULT_IMAGE=null,ta.DEFAULT_MAPPING=300,ta.DEFAULT_ANISOTROPY=1,G=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=m(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=m(this.x,e.x,t.x),this.y=m(this.y,e.y,t.y),this.z=m(this.z,e.z,t.z),this.w=m(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=m(this.x,e,t),this.y=m(this.y,e,t),this.z=m(this.z,e,t),this.w=m(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(m(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},na=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:B,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new G(0,0,e,t),this.scissorTest=!1,this.viewport=new G(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ta({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:B,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ti(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ra=class extends na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ia=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=z,this.minFilter=z,this.wrapR=R,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},aa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=z,this.minFilter=z,this.wrapR=R,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/oa.setFromMatrixColumn(e,0).length(),i=1/oa.setFromMatrixColumn(e,1).length(),a=1/oa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ca,e,la)}lookAt(e,t,n){let r=this.elements;return fa.subVectors(e,t),fa.lengthSq()===0&&(fa.z=1),fa.normalize(),ua.crossVectors(n,fa),ua.lengthSq()===0&&(Math.abs(n.z)===1?fa.x+=1e-4:fa.z+=1e-4,fa.normalize(),ua.crossVectors(n,fa)),ua.normalize(),da.crossVectors(fa,ua),r[0]=ua.x,r[4]=da.x,r[8]=fa.x,r[1]=ua.y,r[5]=da.y,r[9]=fa.y,r[2]=ua.z,r[6]=da.z,r[10]=fa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*M+c*re,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*M+f*re,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*M+g*re,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*M+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=oa.set(r[0],r[1],r[2]).length(),o=oa.set(r[4],r[5],r[6]).length(),s=oa.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sa.copy(this);let c=1/a,l=1/o,u=1/s;return sa.elements[0]*=c,sa.elements[1]*=c,sa.elements[2]*=c,sa.elements[4]*=l,sa.elements[5]*=l,sa.elements[6]*=l,sa.elements[8]*=u,sa.elements[9]*=u,sa.elements[10]*=u,t.setFromRotationMatrix(sa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ai,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ai,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},oa=new H,sa=new K,ca=new H(0,0,0),la=new H(1,1,1),ua=new H,da=new H,fa=new H,pa=new K,ma=new gi,ha=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case`XYZ`:this._y=Math.asin(m(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(f,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-m(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-d,i),this._z=0);break;case`ZXY`:this._x=Math.asin(m(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-m(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(m(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,i)):(this._x=0,this._y=Math.atan2(o,p));break;case`XZY`:this._z=Math.asin(-m(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-u,p),this._y=0);break;default:l(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pa.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pa,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ma.setFromEuler(this),this.setFromQuaternion(ma,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},ha.DEFAULT_ORDER=`XYZ`,ga=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_a=0,va=new H,ya=new gi,ba=new K,xa=new H,Sa=new H,Ca=new H,wa=new gi,Ta=new H(1,0,0),Ea=new H(0,1,0),eo=new H(0,0,1),to={type:`added`},no={type:`removed`},ro={type:`childadded`,child:null},io={type:`childremoved`,child:null},oo=ao=!0,so=class e extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_a++}),this.uuid=p(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new ha,r=new gi,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new U}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=ao,this.matrixWorldAutoUpdate=oo,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(Ta,e)}rotateY(e){return this.rotateOnAxis(Ea,e)}rotateZ(e){return this.rotateOnAxis(eo,e)}translateOnAxis(e,t){return va.copy(e).applyQuaternion(this.quaternion),this.position.add(va.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ta,e)}translateY(e){return this.translateOnAxis(Ea,e)}translateZ(e){return this.translateOnAxis(eo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ba.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ba.lookAt(Sa,xa,this.up):ba.lookAt(xa,Sa,this.up),this.quaternion.setFromRotationMatrix(ba),r&&(ba.extractRotation(r.matrixWorld),ya.setFromRotationMatrix(ba),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?u(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(to),ro.child=e,this.dispatchEvent(ro),ro.child=null):u(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(no),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ba.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ba.multiply(e.parent.matrixWorld)),e.applyMatrix4(ba),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(to),ro.child=e,this.dispatchEvent(ro),ro.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,Ca),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,wa,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return d(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ao}static set DEFAULT_MATRIX_AUTO_UPDATE(e){d(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ao=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return d(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){d(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oo=e}},so.DEFAULT_UP=new H(0,1,0),co=class extends so{constructor(){super(),this.isGroup=!0,this.type=`Group`}},lo={type:`move`},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new co,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new co,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new co,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new co;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},po={h:0,s:0,l:0},mo={h:0,s:0,l:0},q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Er){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,W.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=W.workingColorSpace){return this.r=e,this.g=t,this.b=n,W.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=W.workingColorSpace){if(e=h(e,1),t=m(t,0,1),n=m(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=oe(i,r,e+1/3),this.g=oe(i,r,e),this.b=oe(i,r,e-1/3)}return W.colorSpaceToWorking(this,r),this}setStyle(e,t=Er){function n(t){t!==void 0&&parseFloat(t)<1&&l(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:l(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);l(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Er){let n=fo[e.toLowerCase()];return n===void 0?l(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ie(e.r),this.g=ie(e.g),this.b=ie(e.b),this}copyLinearToSRGB(e){return this.r=N(e.r),this.g=N(e.g),this.b=N(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Er){return W.workingToColorSpace(ho.copy(this),e),Math.round(m(ho.r*255,0,255))*65536+Math.round(m(ho.g*255,0,255))*256+Math.round(m(ho.b*255,0,255))}getHexString(e=Er){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=W.workingColorSpace){W.workingToColorSpace(ho.copy(this),t);let n=ho.r,r=ho.g,i=ho.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=W.workingColorSpace){return W.workingToColorSpace(ho.copy(this),t),e.r=ho.r,e.g=ho.g,e.b=ho.b,e}getStyle(e=Er){W.workingToColorSpace(ho.copy(this),e);let t=ho.r,n=ho.g,r=ho.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(po),this.setHSL(po.h+e,po.s+t,po.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(po),e.getHSL(mo),po.s===0&&(po.h=mo.h),mo.s===0&&(mo.h=po.h);let n=v(po.h,mo.h,t),r=v(po.s,mo.s,t),i=v(po.l,mo.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ho=new q,q.NAMES=fo,go=class extends so{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ha,this.environmentIntensity=1,this.environmentRotation=new ha,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_o=new H,vo=new H,yo=new H,bo=new H,xo=new H,So=new H,Co=new H,wo=new H,To=new H,Eo=new H,es=new G,ts=new G,ns=new G,rs=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_o.subVectors(e,t),r.cross(_o);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_o.subVectors(r,t),vo.subVectors(n,t),yo.subVectors(e,t);let a=_o.dot(_o),o=_o.dot(vo),s=_o.dot(yo),c=vo.dot(vo),l=vo.dot(yo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bo)!==null&&bo.x>=0&&bo.y>=0&&bo.x+bo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bo.x),s.addScaledVector(a,bo.y),s.addScaledVector(o,bo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return es.setScalar(0),ts.setScalar(0),ns.setScalar(0),es.fromBufferAttribute(e,t),ts.fromBufferAttribute(e,n),ns.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(es,i.x),a.addScaledVector(ts,i.y),a.addScaledVector(ns,i.z),a}static isFrontFacing(e,t,n,r){return _o.subVectors(n,t),vo.subVectors(e,t),_o.cross(vo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _o.subVectors(this.c,this.b),vo.subVectors(this.a,this.b),_o.cross(vo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xo.subVectors(r,n),So.subVectors(i,n),wo.subVectors(e,n);let s=xo.dot(wo),c=So.dot(wo);if(s<=0&&c<=0)return t.copy(n);To.subVectors(e,r);let l=xo.dot(To),u=So.dot(To);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xo,a);Eo.subVectors(e,i);let f=xo.dot(Eo),p=So.dot(Eo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(So,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Co.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Co,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xo,a).addScaledVector(So,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(os.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(os.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=os.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,os):os.fromBufferAttribute(r,t),os.applyMatrix4(e.matrixWorld),this.expandByPoint(os);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ss.copy(e.boundingBox)),ss.applyMatrix4(e.matrixWorld),this.union(ss)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,os),os.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),hs.subVectors(this.max,ms),cs.subVectors(e.a,ms),ls.subVectors(e.b,ms),us.subVectors(e.c,ms),!se(vs,cs,ls,us,hs)))return!1;ds.subVectors(ls,cs),fs.subVectors(us,ls),ps.subVectors(cs,us);let t=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-ps.z,ps.y,ds.z,0,-ds.x,fs.z,0,-fs.x,ps.z,0,-ps.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-ps.y,ps.x,0];return se(t,cs,ls,us,hs)?(gs.crossVectors(ds,fs),t=[gs.x,gs.y,gs.z],se(t,cs,ls,us,hs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,os).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(os).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new H,new H,new H,new H,new H,new H,new H,new H],os=new H,ss=new is,cs=new H,ls=new H,us=new H,ds=new H,fs=new H,ps=new H,ms=new H,hs=new H,gs=new H,_s=new H,vs=[1,0,0,0,1,0,0,0,1],ys=new H,bs=new V,xs=0,Ss=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xs++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ii,this.updateRanges=[],this.gpuType=_t,this.version=0,this._normalizationScale=e===void 0?void 0:ee(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bs.fromBufferAttribute(this,t),bs.applyMatrix3(e),this.setXY(t,bs.x,bs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix4(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.applyNormalMatrix(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ys.fromBufferAttribute(this,t),ys.transformDirection(e),this.setXYZ(t,ys.x,ys.y,ys.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?te(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ne(e,this.array):Math.round(e*t)}},Cs=class extends Ss{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ws=class extends Ss{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ts=class extends Ss{constructor(e,t,n){super(new Float32Array(e),t,n)}},Es=new is,ec=new H,tc=new H,nc=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Es.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ec.subVectors(e,this.center);let t=ec.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ec,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ec.copy(e.center).add(tc)),this.expandByPoint(ec.copy(e.center).sub(tc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rc=0,ic=new K,ac=new so,oc=new H,sc=new is,cc=new is,lc=new H,uc=new H,dc=new H,fc=class e extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=p(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(r(e)?ws:Cs)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ic.makeRotationFromQuaternion(e),this.applyMatrix4(ic),this}rotateX(e){return ic.makeRotationX(e),this.applyMatrix4(ic),this}rotateY(e){return ic.makeRotationY(e),this.applyMatrix4(ic),this}rotateZ(e){return ic.makeRotationZ(e),this.applyMatrix4(ic),this}translate(e,t,n){return ic.makeTranslation(e,t,n),this.applyMatrix4(ic),this}scale(e,t,n){return ic.makeScale(e,t,n),this.applyMatrix4(ic),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oc).negate(),this.translate(oc.x,oc.y,oc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ts(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&l(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)u(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sc.setFromBufferAttribute(n),this.morphTargetsRelative?(uc.addVectors(this.boundingBox.min,sc.min),dc.addVectors(this.boundingBox.max,sc.max),this.boundingBox.expandByPoint(uc),this.boundingBox.expandByPoint(dc)):(this.boundingBox.expandByPoint(sc.min),this.boundingBox.expandByPoint(sc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&u(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)u(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(sc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cc.setFromBufferAttribute(n),this.morphTargetsRelative?(uc.addVectors(sc.min,cc.min),dc.addVectors(sc.max,cc.max),sc.expandByPoint(uc),sc.expandByPoint(dc)):(sc.expandByPoint(cc.min),sc.expandByPoint(cc.max))}sc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lc.fromBufferAttribute(a,t),o&&(oc.fromBufferAttribute(e,t),lc.add(oc)),r=Math.max(r,n.distanceToSquared(lc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&u(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){u(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ss(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,d=new H,f=new H,p=new V,m=new V,h=new V,g=new H,_=new H;function v(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),d.fromBufferAttribute(n,t),f.fromBufferAttribute(n,r),p.fromBufferAttribute(i,e),m.fromBufferAttribute(i,t),h.fromBufferAttribute(i,r),d.sub(l),f.sub(l),m.sub(p),h.sub(p);let a=1/(m.x*h.y-h.x*m.y);isFinite(a)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(a),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(a),o[e].add(g),o[t].add(g),o[r].add(g),s[e].add(_),s[t].add(_),s[r].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let t=0,n=y.length;t<n;++t){let n=y[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)v(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let b=new H,x=new H,S=new H,C=new H;function w(e){S.fromBufferAttribute(r,e),C.copy(S);let t=o[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),b.lengthSq()===0&&(Math.abs(C.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(C,b).normalize()),x.crossVectors(C,t);let n=x.dot(s[e])<0?-1:1;a.setXYZW(e,b.x,b.y,b.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&w(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ss(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lc.fromBufferAttribute(e,t),lc.normalize(),e.setXYZ(t,lc.x,lc.y,lc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ss(a,r,i)}if(this.index===null)return l(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},pc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ii,this.updateRanges=[],this.version=0,this.uuid=p()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ce(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ce(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}},mc=new H,hc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ee(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyMatrix4(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.applyNormalMatrix(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mc.fromBufferAttribute(this,t),mc.transformDirection(e),this.setXYZ(t,mc.x,mc.y,mc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){s(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ss(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){s(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?te(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ne(e,this.data.array):Math.round(e*t)}},gc=new H,_c=new H,vc=new U,yc=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gc.subVectors(n,t).cross(_c.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vc.getNormalMatrix(e),r=this.coplanarPoint(gc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bc=0,xc=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=p(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){l(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?l(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Sc=new H,Cc=new H,wc=new H,Tc=new H,Ec=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sc.copy(this.origin).addScaledVector(this.direction,t),Sc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cc.copy(e).add(t).multiplyScalar(.5),wc.copy(t).sub(e).normalize(),Tc.copy(this.origin).sub(Cc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wc),o=Tc.dot(this.direction),s=-Tc.dot(wc),c=Tc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cc).addScaledVector(wc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Sc.subVectors(e.center,this.origin);let n=Sc.dot(this.direction),r=Sc.dot(Sc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,N=E-ne*D,ae=O-te*A,oe=k-ne*A,se=j-te*ee,ce=M-ne*ee,le=se*oe-ce*ae,ue=ie*ce-N*se,de=ae*N-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*ee);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},el=class extends xc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tl=new K,nl=new Ec,rl=new nc,il=new H,al=new H,ol=new H,sl=new H,cl=new H,ll=new H,ul=new H,dl=new V,fl=new V,pl=new V,ml=new G,hl=new G,gl=new H,_l=new H,vl=class extends so{constructor(e=new fc,t=new el){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){hl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ml.fromBufferAttribute(a[e],t),o?hl.addScaledVector(ml,r):hl.addScaledVector(ml.sub(n),r))}n.add(hl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rl.copy(n.boundingSphere),rl.applyMatrix4(i),nl.copy(e.ray).recast(e.near),rl.containsPoint(nl.origin)===!1&&(nl.intersectSphere(rl,il)===null||nl.origin.distanceToSquared(il)>(e.far-e.near)**2)||(tl.copy(i).invert(),nl.copy(e.ray).applyMatrix4(tl),(n.boundingBox===null||nl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,nl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ue(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ue(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ue(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ue(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}},yl=new G,bl=new G,xl=new G,Sl=new G,Cl=new G,wl=new H,Tl=new nc,El=new K,eu=new Ec,tu=class extends vl{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=at,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new is),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,wl),this.boundingBox.expandByPoint(wl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,wl),this.boundingSphere.expandByPoint(wl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(r),e.ray.intersectsSphere(Tl)!==!1&&(El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El),this.boundingBox===null||eu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,eu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(Cl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Cl),n.x=Cl.x,n.y=Cl.y,n.z=Cl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new G,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():l(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;bl.fromBufferAttribute(r.attributes.skinIndex,e),xl.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(yl.copy(t),t.set(0,0,0,0)):(yl.set(t.x,t.y,t.z,1),t.set(0,0,0)),yl.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=xl.getComponent(e);if(r!==0){let i=bl.getComponent(e);Sl.copy(yl).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(Sl,r)}}return t.isVector4&&(t.w=yl.w),t.applyMatrix4(this.bindMatrixInverse)}},nu=class extends so{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ru=class extends ta{constructor(e=null,t=1,n=1,r,i,a,o,s,c=z,l=z,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},iu=new K,au=new K,ou=class e{constructor(e=[],t=[]){this.uuid=p(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){l(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:au;iu.multiplyMatrices(i,t[r]),iu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ru(t,e,e,Et,_t);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(l(`Skeleton: No bone found with UUID:`,r),i=new nu),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},su=class extends Ss{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cu=new K,lu=new K,uu=[],du=new is,fu=new K,pu=new vl,mu=new nc,hu=class extends vl{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new su(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cu),du.copy(e.boundingBox).applyMatrix4(cu),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cu),mu.copy(e.boundingSphere).applyMatrix4(cu),this.boundingSphere.union(mu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pu.geometry=this.geometry,pu.material=this.material,pu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mu.copy(this.boundingSphere),mu.applyMatrix4(n),e.ray.intersectsSphere(mu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cu),lu.multiplyMatrices(n,cu),pu.matrixWorld=lu,pu.raycast(e,uu);for(let e=0,n=uu.length;e<n;e++){let n=uu[e];n.instanceId=i,n.object=this,t.push(n)}uu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new su(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ru(new Float32Array(r*this.count),r,this.count,nn,_t));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gu=new nc,_u=new V(.5,.5),vu=new H,yu=class{constructor(e=new yc,t=new yc,n=new yc,r=new yc,i=new yc,a=new yc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gu)}intersectsSprite(e){gu.center.set(0,0,0);let t=_u.distanceTo(e.center);return gu.radius=.7071067811865476+t,gu.applyMatrix4(e.matrixWorld),this.intersectsSphere(gu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vu.x=r.normal.x>0?e.max.x:e.min.x,vu.y=r.normal.y>0?e.max.y:e.min.y,vu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new K,xu=class e{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yu),n[e].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Su=class extends xc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cu=new H,wu=new H,Tu=new K,Eu=new Ec,ed=new nc,td=new H,nd=new H,rd=class extends so{constructor(e=new fc,t=new Su){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Cu.fromBufferAttribute(t,e-1),wu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Cu.distanceTo(wu);e.setAttribute(`lineDistance`,new Ts(n,1))}else l(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ed.copy(n.boundingSphere),ed.applyMatrix4(r),ed.radius+=i,e.ray.intersectsSphere(ed)===!1)return;Tu.copy(r).invert(),Eu.copy(e.ray).applyMatrix4(Tu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=de(this,e,Eu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=de(this,e,Eu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=de(this,e,Eu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=de(this,e,Eu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},id=new H,ad=new H,od=class extends rd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)id.fromBufferAttribute(t,e),ad.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+id.distanceTo(ad);e.setAttribute(`lineDistance`,new Ts(n,1))}else l(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},sd=class extends rd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},cd=class extends xc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ld=new K,ud=new Ec,dd=new nc,fd=new H,pd=class extends so{constructor(e=new fc,t=new cd){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dd.copy(n.boundingSphere),dd.applyMatrix4(r),dd.radius+=i,e.ray.intersectsSphere(dd)===!1)return;ld.copy(r).invert(),ud.copy(e.ray).applyMatrix4(ld);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fd.fromBufferAttribute(l,n),fe(fd,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fd.fromBufferAttribute(l,a),fe(fd,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},md=class extends ta{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hd=class extends ta{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gd=class extends ta{constructor(e,t,n=gt,r,i,a,o=z,s=z,c,l=en,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ti(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_d=class extends gd{constructor(e,t=gt,n=301,r,i,a=z,o=z,s,c=en){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vd=class extends ta{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yd=class e extends fc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ts(c,3)),this.setAttribute(`normal`,new Ts(l,3)),this.setAttribute(`uv`,new Ts(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},bd=class e extends fc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ts(u,3)),this.setAttribute(`normal`,new Ts(d,3)),this.setAttribute(`uv`,new Ts(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xd=class e extends fc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ts(p,3)),this.setAttribute(`normal`,new Ts(m,3)),this.setAttribute(`uv`,new Ts(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Sd=class e extends fc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ts(p,3)),this.setAttribute(`normal`,new Ts(m,3)),this.setAttribute(`uv`,new Ts(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cd={clone:pe,merge:P},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ed=class extends xc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pe(e.uniforms),this.uniformsGroups=he(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ef=class extends Ed{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tf=class extends xc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ha,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nf=class extends tf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return m(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return d(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){d(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},rf=class extends xc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},af=class extends xc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},of=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sf=class extends of{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xr,endingEnd:xr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sr:i=e,o=2*t-n;break;case Cr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Sr:a=e,s=2*n-t;break;case Cr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},uf=class extends of{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=we(n,t,g,y,r);i[p]=Se(x,o,_,b,m)}return i}},df=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_e(t,this.TimeBufferType),this.values=_e(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_e(e.times,Array),values:_e(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ve(e.settings)&&(n.settings={inTangents:_e(e.settings.inTangents,Array),outTangents:_e(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case yr:t=this.InterpolantFactoryMethodSmooth;break;case br:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return l(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return yr;case this.InterpolantFactoryMethodBezier:return br}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ve(this.settings)&&(Te(this.settings.inTangents,e),Te(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ve(this.settings)&&(Ee(this.settings.inTangents,e),Ee(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(u(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(u(`KeyframeTrack: Track is empty.`,this),e=!1);let o=null;for(let t=0;t!==a;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){u(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(o!==null&&o>r){u(`KeyframeTrack: Out of order keys.`,this,t,r,o),e=!1;break}o=r}if(r!==void 0&&i(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){u(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===yr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ve(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}},df.prototype.ValueTypeName=``,df.prototype.TimeBufferType=Float32Array,df.prototype.ValueBufferType=Float32Array,df.prototype.DefaultInterpolation=vr,ff=class extends df{constructor(e,t,n){super(e,t,n)}},ff.prototype.ValueTypeName=`bool`,ff.prototype.ValueBufferType=Array,ff.prototype.DefaultInterpolation=_r,ff.prototype.InterpolantFactoryMethodLinear=void 0,ff.prototype.InterpolantFactoryMethodSmooth=void 0,pf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}},pf.prototype.ValueTypeName=`color`,mf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}},mf.prototype.ValueTypeName=`number`,hf=class extends of{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)gi.slerpFlat(i,0,a,c-o,a,c,s);return i}},gf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}},gf.prototype.ValueTypeName=`quaternion`,gf.prototype.InterpolantFactoryMethodSmooth=void 0,_f=class extends df{constructor(e,t,n){super(e,t,n)}},_f.prototype.ValueTypeName=`string`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=_r,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0,vf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}},vf.prototype.ValueTypeName=`vector`,yf=class{constructor(e=``,t=-1,n=[],r=wr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=p(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(tt(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(df.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ye(o);o=be(o,1,c),s=be(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new mf(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}},bf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(F(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!F(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},xf=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Sf=new xf,Cf=class{constructor(e){this.manager=e===void 0?Sf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}},Cf.DEFAULT_MATERIAL_NAME=`__DEFAULT`,wf={},Tf=class extends Error{constructor(e,t){super(e),this.response=t}},Ef=class extends Cf{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=bf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(wf[e]!==void 0){wf[e].push({onLoad:t,onProgress:n,onError:r});return}wf[e]=[],wf[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&l(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=wf[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Tf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{bf.add(`file:${e}`,t);let n=wf[e];delete wf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=wf[e];if(n===void 0)throw this.manager.itemError(e),t;delete wf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ep=new WeakMap,tp=class extends Cf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,o=bf.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(o),i.manager.itemEnd(e)},0);else{let e=ep.get(o);e===void 0&&(e=[],ep.set(o,e)),e.push({onLoad:t,onError:r})}return o}let s=a(`img`);function c(){u(),t&&t(this);let n=ep.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ep.delete(this),i.manager.itemEnd(e)}function l(t){u(),r&&r(t),bf.remove(`image:${e}`);let n=ep.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ep.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function u(){s.removeEventListener(`load`,c,!1),s.removeEventListener(`error`,l,!1)}return s.addEventListener(`load`,c,!1),s.addEventListener(`error`,l,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),bf.add(`image:${e}`,s),i.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},np=class extends Cf{constructor(e){super(e)}load(e,t,n,r){let i=new ta,a=new tp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},rp=class extends so{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ip=class extends rp{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(so.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ap=new K,op=new H,sp=new H,cp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=dt,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yu,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new G(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;op.setFromMatrixPosition(e.matrixWorld),t.position.copy(op),sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ap.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ap,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ap)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lp=new H,up=new gi,dp=new H,fp=class extends so{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lp,up,dp),dp.x===1&&dp.y===1&&dp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lp,up,dp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(lp,up,dp),dp.x===1&&dp.y===1&&dp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lp,up,dp.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},pp=new H,mp=new V,hp=new V,gp=class extends fp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mi*2*Math.atan(Math.tan(pi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pp.x,pp.y).multiplyScalar(-e/pp.z),pp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pp.x,pp.y).multiplyScalar(-e/pp.z)}getViewSize(e,t){return this.getViewBounds(e,mp,hp),t.subVectors(hp,mp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_p=class extends cp{constructor(){super(new gp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mi*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},vp=class extends rp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(so.DEFAULT_UP),this.updateMatrix(),this.target=new so,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new _p}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},yp=class extends cp{constructor(){super(new gp(90,1,.5,500)),this.isPointLightShadow=!0}},bp=class extends rp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new yp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xp=class extends fp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sp=class extends cp{constructor(){super(new xp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cp=class extends rp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(so.DEFAULT_UP),this.updateMatrix(),this.target=new so,this.shadow=new Sp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Tp=class extends fc{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ep=new WeakMap,em=class extends Cf{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&l(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&l(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=bf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Ep.has(a)===!0?(r&&r(Ep.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return bf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Ep.set(s,t),bf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});bf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},tm=-90,nm=1,rm=class extends so{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gp(tm,nm,e,t);r.layers=this.layers,this.add(r);let i=new gp(tm,nm,e,t);i.layers=this.layers,this.add(i);let a=new gp(tm,nm,e,t);a.layers=this.layers,this.add(a);let o=new gp(tm,nm,e,t);o.layers=this.layers,this.add(o);let s=new gp(tm,nm,e,t);s.layers=this.layers,this.add(s);let c=new gp(tm,nm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},im=class extends gp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},am=`\\[\\]\\.:\\/`,om=RegExp(`[\\[\\]\\.:\\/]`,`g`),sm=`[^\\[\\]\\.:\\/]`,cm=`[^`+am.replace(`\\.`,``)+`]`,lm=`((?:WC+[\\/:])*)`.replace(`WC`,sm),um=`(WCOD+)?`.replace(`WCOD`,cm),dm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,sm),fm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,sm),pm=RegExp(`^`+lm+um+dm+fm+`$`),mm=[`material`,`materials`,`bones`,`map`],hm=[`__proto__`,`constructor`,`prototype`],gm=class{constructor(e,t,n){let r=n||_m.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_m=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(om,``)}static parseTrackName(e){let t=pm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){l(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(hm.includes(r)||hm.includes(n.objectIndex)||hm.includes(i)||hm.includes(a)){u(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){u(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){u(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){u(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){u(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){u(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){u(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){u(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){u(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){u(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){u(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){u(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},_m.Composite=gm,_m.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_m.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_m.prototype.GetterByBindingType=[_m.prototype._getValue_direct,_m.prototype._getValue_array,_m.prototype._getValue_arrayElement,_m.prototype._getValue_toArray],_m.prototype.SetterByBindingTypeAndVersioning=[[_m.prototype._setValue_direct,_m.prototype._setValue_direct_setNeedsUpdate,_m.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_m.prototype._setValue_array,_m.prototype._setValue_array_setNeedsUpdate,_m.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_m.prototype._setValue_arrayElement,_m.prototype._setValue_arrayElement_setNeedsUpdate,_m.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_m.prototype._setValue_fromArray,_m.prototype._setValue_fromArray_setNeedsUpdate,_m.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],vm=new K,ym=class{constructor(e,t,n=0,r=1/0){this.ray=new Ec(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):u(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vm),this}intersectObject(e,t=!0,n=[]){return rt(e,this,n,t),n.sort(nt),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)rt(e[r],this,n,t);return n.sort(nt),n}},class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?l(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`)}));function xm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Sm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}function Cm(e,t,n){return new T1(e,{minFilter:ut,generateMipmaps:t,type:vt,colorSpace:ei,depthBuffer:n})}function wm(e,t,n){return new Ed({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tm(e){return wm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Em(e){return wm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function eh(){return wm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function th(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new r0(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(a0,ge(e)),n.buffers.color.setClear(a0.r,a0.g,a0.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new vl(new yd(1,1,1),new Ed({name:`BackgroundCubeMaterial`,uniforms:pe(i0.backgroundCube.uniforms),vertexShader:i0.backgroundCube.vertexShader,fragmentShader:i0.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s0),l.material.toneMapped=W.getTransfer(i.colorSpace)!==ni,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vl(new xd(2,2),new Ed({name:`BackgroundMaterial`,uniforms:pe(i0.background.uniforms),vertexShader:i0.background.vertexShader,fragmentShader:i0.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=W.getTransfer(i.colorSpace)!==ni,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function nh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=d(null),a=i,o=!1;function s(){return e.createVertexArray()}function c(t){return e.bindVertexArray(t)}function l(t){return e.deleteVertexArray(t)}function u(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let c=e.isInstancedMesh===!0?e.id:0,l=o[c];l===void 0&&(l={},o[c]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let f=u[a];return f===void 0&&(f=d(s()),u[a]=f),f}function d(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function f(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function p(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function m(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function _(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(n,r,i,a){m();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)g(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)h(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)v(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}_()}function b(){x(),o=!0,a!==i&&(a=i,c(a.object))}function x(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,s,l){let d=!1,m=u(n,s,i,r);a!==m&&(a=m,c(a.object)),(d=f(n,s,i,l))&&p(n,s,i,l),l!==null&&t.update(l,e.ELEMENT_ARRAY_BUFFER),(d||o)&&(o=!1,y(n,r,i,s),l!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(l).buffer))},reset:b,resetDefaultState:x,dispose:function(){b();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)l(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)l(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)l(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function rh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ih(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(l(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),u=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&l(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&l(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),v=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),y=e.getParameter(e.MAX_SAMPLES),b=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:c,maxTextures:d,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:v,maxSamples:y,samples:b}}function ah(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yc,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function oh(){return wm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d0}u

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
	`)}function sh(){return wm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:f0}},`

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
	`)}function ch(){return wm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u0}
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
	`)}function lh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new T1(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new g0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new g0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&d(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ws:Cs)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ph(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:u(`WebGLInfo: Unknown draw mode:`,r)}}}}function mh(e,t,n){let r=new WeakMap,i=new G;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new ia(g,m,h,u);_.type=_t,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}function gh(e,t,n,r,i,a){let o=new ra(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new fc;u.setAttribute(`position`,new Ts([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ts([0,2,0,0,2,0],2));let d=new ef({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vl(u,d),p=new xp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ra(t,n,{type:vt,depthBuffer:!1,stencilBuffer:!1}),c=new ra(t,n,{type:vt,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new gd(t,n),a===!0&&(l.format=tn,l.type=xt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},W.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function _h(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=w0[i];if(a===void 0&&(a=new Float32Array(i),w0[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bh(e,t){let n=T0[t];n===void 0&&(n=new Int32Array(t),T0[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2fv(this.addr,t),yh(n,t)}}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vh(n,t))return;e.uniform3fv(this.addr,t),yh(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4fv(this.addr,t),yh(n,t)}}function Th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;tv.set(r),e.uniformMatrix2fv(this.addr,!1,tv),yh(n,r)}}function Eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;ev.set(r),e.uniformMatrix3fv(this.addr,!1,ev),yh(n,r)}}function eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;E0.set(r),e.uniformMatrix4fv(this.addr,!1,E0),yh(n,r)}}function tg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2iv(this.addr,t),yh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vh(n,t))return;e.uniform3iv(this.addr,t),yh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4iv(this.addr,t),yh(n,t)}}function ag(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2uiv(this.addr,t),yh(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vh(n,t))return;e.uniform3uiv(this.addr,t),yh(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4uiv(this.addr,t),yh(n,t)}}function lg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?lg(y0):v0,n.setTexture2D(t||a,i)}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||S0,i)}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?lg(b0):C0,n.setTextureCube(t||a,i)}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||x0,i)}function mg(e){switch(e){case 5126:return xh;case 35664:return Sh;case 35665:return Ch;case 35666:return wh;case 35674:return Th;case 35675:return Eh;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return rg;case 35669:case 35673:return ig;case 5125:return ag;case 36294:return og;case 36295:return sg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function hg(e,t){e.uniform1fv(this.addr,t)}function gg(e,t){let n=_h(t,this.size,2);e.uniform2fv(this.addr,n)}function _g(e,t){let n=_h(t,this.size,3);e.uniform3fv(this.addr,n)}function vg(e,t){let n=_h(t,this.size,4);e.uniform4fv(this.addr,n)}function yg(e,t){let n=_h(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bg(e,t){let n=_h(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function xg(e,t){let n=_h(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Sg(e,t){e.uniform1iv(this.addr,t)}function Cg(e,t){e.uniform2iv(this.addr,t)}function wg(e,t){e.uniform3iv(this.addr,t)}function Tg(e,t){e.uniform4iv(this.addr,t)}function Eg(e,t){e.uniform1uiv(this.addr,t)}function e_(e,t){e.uniform2uiv(this.addr,t)}function t_(e,t){e.uniform3uiv(this.addr,t)}function n_(e,t){e.uniform4uiv(this.addr,t)}function r_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i),o;vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?lg(y0):v0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i);vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||S0,a[e])}function a_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i),o;vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?lg(b0):C0;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function o_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i);vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||x0,a[e])}function s_(e){switch(e){case 5126:return hg;case 35664:return gg;case 35665:return _g;case 35666:return vg;case 35674:return yg;case 35675:return bg;case 35676:return xg;case 5124:case 35670:return Sg;case 35667:case 35671:return Cg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(e,t){e.seq.push(t),e.map[t.id]=t}function l_(e,t,n){let r=e.name,i=r.length;for(av.lastIndex=0;;){let a=av.exec(r),o=av.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c_(n,l===void 0?new nv(s,e,t):new rv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new iv(s),c_(n,e)),n=e}}}function u_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}function d_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}function f_(e){W._getMatrix(lv,W.workingColorSpace,e);let t=`mat3( ${lv.elements.map(e=>e.toFixed(4))} )`;switch(W.getTransfer(e)){case ti:return[t,`LinearTransferOETF`];case ni:return[t,`sRGBTransferOETF`];default:return l(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function p_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+d_(e.getShaderSource(t),r)}return i}function m_(e,t){let n=f_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}function h_(e,t){let n=uv[t];return n===void 0?(l(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}function g_(){return W.getLuminanceCoefficients(dv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dv.x.toFixed(4)}, ${dv.y.toFixed(4)}, ${dv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function __(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(b_).join(`
`)}function v_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function y_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function b_(e){return e!==``}function x_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function S_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function C_(e){return e.replace(fv,w_)}function w_(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return C_(n)}function T_(e){return e.replace(pv,E_)}function E_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function e1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function t1(e){return mv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}function n1(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:hv[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}function r1(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:gv[e.combine]||`ENVMAP_BLENDING_NONE`}function i1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=t1(n),d=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,f=n1(n),p=r1(n),m=__(n),h=v_(a),g=i.createProgram(),_,v,y=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(b_).join(`
`)).length>0&&(_+=`
`),(v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h].filter(b_).join(`
`)).length>0&&(v+=`
`)):(_=[e1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+f:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(b_).join(`
`),v=[e1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,h,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,n.envMap?`#define `+p:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:h_(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,m_(`linearToOutputTexel`,n.outputColorSpace),g_(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(b_).join(`
`)),o=C_(o),o=x_(o,n),o=S_(o,n),s=C_(s),s=x_(s,n),s=S_(s,n),o=T_(o),s=T_(s),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,_=[m,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+_,v=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+v);let b=y+_+o,x=y+v+s,S=u_(i,i.VERTEX_SHADER,b),C=u_(i,i.FRAGMENT_SHADER,x);i.attachShader(g,S),i.attachShader(g,C),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,`position`):i.bindAttribLocation(g,0,n.index0AttributeName),i.linkProgram(g);function w(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(g)||``,r=i.getShaderInfoLog(S)||``,a=i.getShaderInfoLog(C)||``,o=n.trim(),s=r.trim(),c=a.trim(),d=!0,f=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1){if(d=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,g,S,C);else{let e=p_(i,S,`vertex`),n=p_(i,C,`fragment`);u(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(f=!1):l(`WebGLProgram: Program Info Log:`,o);f&&(t.diagnostics={runnable:d,programLog:o,vertexShader:{log:s,prefix:_},fragmentShader:{log:c,prefix:v}})}i.deleteShader(S),i.deleteShader(C),T=new ov(i,g),E=y_(i,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(g,sv)),D},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}function a1(e){return e===1030||e===37490||e===36285}function o1(e,t,n,r,i,a){let o=new ga,s=new vv,c=new Set,u=[],d=new Map,f=r.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,u,d,h,g){let _=d.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?d.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=p[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&l(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=i0[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,te=h.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,P=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=P&&!!i.clearcoatMap,Se=P&&!!i.clearcoatNormalMap,Ce=P&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ye&&!!i.transmissionMap,I=ye&&!!i.thicknessMap,at=!!i.gradientMap,L=!!i.alphaMap,R=i.alphaTest>0,ot=!!i.alphaHash,z=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:W.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ct.length-1:null,envMapSize:N?ct[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&a1(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:P,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:F,specularColorMap:nt,specularIntensityMap:rt,transmission:ye,transmissionMap:it,thicknessMap:I,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:L,alphaTest:R,alphaHash:ot,combine:i.combine,mapUv:ne&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:se&&m(i.bumpMap.channel),normalMapUv:ce&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:be&&m(i.anisotropyMap.channel),clearcoatMapUv:xe&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&m(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&m(i.sheenRoughnessMap.channel),specularMapUv:F&&m(i.specularMap.channel),specularColorMapUv:nt&&m(i.specularColorMap.channel),specularIntensityMapUv:rt&&m(i.specularIntensityMap.channel),transmissionMapUv:it&&m(i.transmissionMap.channel),thicknessMapUv:I&&m(i.thicknessMap.channel),alphaMapUv:L&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ne||L),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&W.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&W.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:z&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(z&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(h(t,e),g(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=i0[t];n=Cd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=d.get(n);return r===void 0?(r=new i1(e,n,t,i),u.push(r),d.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:u,dispose:function(){s.dispose()}}}function s1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c1),r.length>1&&r.sort(t||l1),i.length>1&&i.sort(t||l1)}}}function d1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u1,e.set(t,[i])):n>=r.length?(i=new u1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new q};break;case`SpotLight`:n={position:new H,direction:new H,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function p1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}function m1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function h1(e){let t=new f1,n=p1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(m1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=bv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function g1(e){let t=new h1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function _1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new g1(e),t.set(n,[a])):r>=i.length?(a=new g1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}function v1(e,t,n){let r=new yu,i=new V,a=new V,o=new G,s=new rf,c=new af,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Ed({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:xv,fragmentShader:Sv}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new fc;h.setAttribute(`position`,new Ss(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new vl(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,s){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;this.type===2&&(l(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,u=t.length;c<u;c++){let u=t[c],f=u.shadow;if(f===void 0){l(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let h=f.getFrameExtents();i.multiply(h),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,f.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=g,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){l(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ra(i.x,i.y,{format:an,type:vt,minFilter:B,magFilter:B,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new gd(i.x,i.y,_t),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=en,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=z,f.map.depthTexture.magFilter=z}else u.isPointLight?(f.map=new T1(i.x),f.map.depthTexture=new _d(i.x,gt)):(f.map=new ra(i.x,i.y),f.map.depthTexture=new gd(i.x,i.y,gt)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=en,this.type===1?(f.map.depthTexture.compareFunction=g?518:515,f.map.depthTexture.minFilter=B,f.map.depthTexture.magFilter=B):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=z,f.map.depthTexture.magFilter=z);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let _=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,s);let v=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<_;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ev.setFromMatrixPosition(u.matrixWorld),e.position.copy(Ev),ey.copy(e.position),ey.add(Cv[t]),e.up.copy(wv[t]),e.lookAt(ey),e.updateMatrixWorld(),n.makeTranslation(-Ev.x,-Ev.y,-Ev.z),Tv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(Tv,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),x(n,s,i,u,v,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,s),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(c,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new ra(i.x,i.y,{format:an,type:vt}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y1(e,t){let n=new function(){let t=!1,n=new G,r=null,i=new G(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=li[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new q(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ee)[1]),j=M>=1);let te=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),N=new G().fromArray(re),ae=new G().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),P(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,d){if(t===0)m===!0&&(le(e.BLEND),m=!1);else if(m===!1&&(ce(e.BLEND),m=!0),t!==5){if(t!==h||d!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),d)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:u(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:u(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:u(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:u(`WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=d}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(ue[n],ue[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function pe(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function P(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(O!==n||k!==i)&&(O=n,k=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=f,i=!1;if(t){(r=d.get(n))===void 0&&(r=[],d.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:P,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+A-1:te);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ne[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){u(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){u(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,ne={},l={},a={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new q(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,N.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b1(e,t,n,r,i,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,f=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),p=new V,m=new WeakMap,h=new Set,g,_=new WeakMap,v=new Set,y=new FinalizationRegistry(e=>v.delete(e)),b=!1;try{b=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function x(e,t){return b?new OffscreenCanvas(e,t):a(`canvas`)}function S(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);g===void 0&&(g=x(n,a));let o=t?x(n,a):g;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),l(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&l(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function E(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];l(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||l(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=r;if(r===e.RED&&(i===e.FLOAT&&(u=e.R32F),i===e.HALF_FLOAT&&(u=e.R16F),i===e.UNSIGNED_BYTE&&(u=e.R8),i===e.UNSIGNED_SHORT&&c&&(u=c.R16_EXT),i===e.SHORT&&c&&(u=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.R8UI),i===e.UNSIGNED_SHORT&&(u=e.R16UI),i===e.UNSIGNED_INT&&(u=e.R32UI),i===e.BYTE&&(u=e.R8I),i===e.SHORT&&(u=e.R16I),i===e.INT&&(u=e.R32I)),r===e.RG&&(i===e.FLOAT&&(u=e.RG32F),i===e.HALF_FLOAT&&(u=e.RG16F),i===e.UNSIGNED_BYTE&&(u=e.RG8),i===e.UNSIGNED_SHORT&&c&&(u=c.RG16_EXT),i===e.SHORT&&c&&(u=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RG8UI),i===e.UNSIGNED_SHORT&&(u=e.RG16UI),i===e.UNSIGNED_INT&&(u=e.RG32UI),i===e.BYTE&&(u=e.RG8I),i===e.SHORT&&(u=e.RG16I),i===e.INT&&(u=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGB8UI),i===e.UNSIGNED_SHORT&&(u=e.RGB16UI),i===e.UNSIGNED_INT&&(u=e.RGB32UI),i===e.BYTE&&(u=e.RGB8I),i===e.SHORT&&(u=e.RGB16I),i===e.INT&&(u=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),i===e.UNSIGNED_INT&&(u=e.RGBA32UI),i===e.BYTE&&(u=e.RGBA8I),i===e.SHORT&&(u=e.RGBA16I),i===e.INT&&(u=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(u=c.RGB16_EXT),i===e.SHORT&&c&&(u=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ti:W.getTransfer(o);i===e.FLOAT&&(u=e.RGBA32F),i===e.HALF_FLOAT&&(u=e.RGBA16F),i===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(u=c.RGBA16_EXT),i===e.SHORT&&c&&(u=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function D(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,l(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function O(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function k(e){let t=new WeakRef(e);r.get(e).__ref=t,v.add(t),y.register(e,t,t)}function A(e){let t=r.get(e).__ref;t!==void 0&&(v.delete(t),y.unregister(t))}function j(e){ee(e.target)}function M(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,j),A(e),ne(e),e.isVideoTexture&&m.delete(e),e.isHTMLTexture&&h.delete(e)}function te(e){e.removeEventListener(`dispose`,M),A(e),ie(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=_.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&_.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=_.get(i);delete a[n.__cacheKey],s.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&Ce(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)l(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)l(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?he(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[L]:e.REPEAT,[R]:e.CLAMP_TO_EDGE,[ot]:e.MIRRORED_REPEAT},le={[z]:e.NEAREST,[st]:e.NEAREST_MIPMAP_NEAREST,[ct]:e.NEAREST_MIPMAP_LINEAR,[B]:e.LINEAR,[lt]:e.LINEAR_MIPMAP_NEAREST,[ut]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&d(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=z,s=s!==1003&&s!==1006&&a.mipmaps.length>0?st:z),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),k(n));let i=n.source,a=_.get(i);a===void 0&&(a={},_.set(i,a));let o=ae(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function P(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,a,s){let c=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(c=e.TEXTURE_3D);let u=fe(t,a),d=a.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(d);if(d.version!==f.__version||u===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&a.image instanceof ImageBitmap)){let t=W.getPrimaries(W.workingColorSpace),r=a.colorSpace===``?null:W.getPrimaries(a.colorSpace),i=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let r=S(a.image,!1,i.maxTextureSize);r=we(a,r);let p=o.convert(a.format,a.colorSpace),m=o.convert(a.type),g=E(a.internalFormat,p,m,a.normalized,a.colorSpace,a.isVideoTexture);de(c,a);let _,v=a.mipmaps,y=a.isVideoTexture!==!0,b=f.__version===void 0||u===!0,x=d.dataReady,T=O(a,r);if(a.isDepthTexture)g=D(a.format===tn,a.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,p,m,null));else if(a.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,T,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,m,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,m,_.data);a.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,T,g,r.width,r.height),x&&P(a,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,g,r.width,r.height,0,p,m,r.data)}else if(a.isCompressedTexture){if(a.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,g,v[0].width,v[0].height,r.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],a.format!==1023){if(p!==null){if(y){if(x){if(a.layerUpdates.size>0){let r=it(_.width,_.height,a.format,a.type);for(let i of a.layerUpdates){let a=_.data.subarray(i*r/_.data.BYTES_PER_ELEMENT,(i+1)*r/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,_.width,_.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,p,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,_.data,0,0)}else l(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,r.depth,p,m,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,r.depth,0,p,m,_.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,T,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],a.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,m,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,p,m,_.data):p===null?l(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,p,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(a.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,g,r.width,r.height,r.depth),x){if(a.layerUpdates.size>0){let t=it(r.width,r.height,a.format,a.type);for(let i of a.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}a.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,r.width,r.height,r.depth,0,p,m,r.data)}else if(a.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,T,g,r.width,r.height,r.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,g,r.width,r.height,r.depth,0,p,m,r.data);else if(a.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,T,g,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<T;r++)n.texImage2D(e.TEXTURE_2D,r,g,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(a.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,o;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),h.add(a),i.onpaint=e=>{let t=e.changedElements;for(let e of h)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{o=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(b||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(v.length>0){if(y&&b){let t=Te(v[0]);n.texStorage2D(e.TEXTURE_2D,T,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,_):n.texImage2D(e.TEXTURE_2D,t,g,p,m,_);a.generateMipmaps=!1}else if(y){if(b){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,T,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,g,p,m,r);C(a)&&a.mipmapsAutoUpdate===!0&&w(c),f.__version=d.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function he(t,a,s){if(a.image.length!==6)return;let c=fe(t,a),u=a.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=W.getPrimaries(W.workingColorSpace),r=a.colorSpace===``?null:W.getPrimaries(a.colorSpace),f=a.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=a.isCompressedTexture||a.image[0].isCompressedTexture,m=a.image[0]&&a.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=S(a.image[e],!0,i.maxCubemapSize):h[e]=m?a.image[e].image:a.image[e],h[e]=we(a,h[e]);let g=h[0],_=o.convert(a.format,a.colorSpace),v=o.convert(a.type),y=E(a.internalFormat,_,v,a.normalized,a.colorSpace),b=a.isVideoTexture!==!0,x=d.__version===void 0||c===!0,T=u.dataReady,k=O(a,g),A;if(de(e.TEXTURE_CUBE_MAP,a),a.isDepthTexture){if(y=D(a.format===tn,a.type),x){if(b)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&x&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let r=0;r<A.length;r++){let i=A[r];a.format===1023?b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?l(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(A=a.mipmaps,b&&x){A.length>0&&k++;let t=Te(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,k,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<A.length;r++){let i=A[r].image[t].image;b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,i.width,i.height,0,_,v,i.data)}}else{b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let r=0;r<A.length;r++){let i=A[r];b?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,y,_,v,i.image[t])}}}C(a)&&a.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),d.__version=u.version,a.onUpdate&&a.onUpdate(a)}t.__version=a.version}function ge(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=E(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,xe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function _e(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=D(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=E(a.internalFormat,s,l,a.normalized,a.colorSpace);Se(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,xe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,xe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ve(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let u=s.__webglTexture,d=xe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Se(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ve(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ve(i.__webglFramebuffer[0],t,0):ve(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),_e(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),_e(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(i.maxSamples,e.samples)}function Se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ce(e){let t=s.render.frame;m.get(e)!==t&&(m.set(e,t),e.update())}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(W.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&l(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):u(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(p.width=e.naturalWidth||e.width,p.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(p.width=e.displayWidth,p.height=e.displayHeight):(p.width=e.width,p.height=e.height),p}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&l(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ge(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ye(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,M),k(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Se(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=E(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=xe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),_e(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ge(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),de(c,o),ge(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),C(o)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ge(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ge(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ye(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),f===!0&&(be.length=0,be.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&be.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,be))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&f){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se,this.dispose=function(){for(let e of v){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}v.clear(),h.clear()}}function x1(e,t){return{convert:function(n,r=``){let i,a=W.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}function S1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(oy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function a(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function o(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function c(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function l(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function u(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function d(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function f(e,t){t.matcap&&(e.matcap.value=t.matcap)}function p(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,ge(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,t,n,m,h){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?r(e,t):t.isMeshLambertMaterial?(r(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(r(e,t),l(e,t)):t.isMeshPhongMaterial?(r(e,t),c(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(r(e,t),u(e,t),t.isMeshPhysicalMaterial&&d(e,t,h)):t.isMeshMatcapMaterial?(r(e,t),f(e,t)):t.isMeshDepthMaterial?r(e,t):t.isMeshDistanceMaterial?(r(e,t),p(e,t)):t.isMeshNormalMaterial?r(e,t):t.isLineBasicMaterial?(i(e,t),t.isLineDashedMaterial&&a(e,t)):t.isPointsMaterial?o(e,t,n,m):t.isSpriteMaterial?s(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}}}function C1(e,t,n,r){let i={},a={};function o(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function s(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(t,n,r,i){if(d(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=m(i,!0);u(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else u(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function u(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function d(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)f(i[n],e,n)===!0&&(t=!0);return t}return f(i,r,a)}function f(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function p(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=m(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function m(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?l(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):l(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function h(t){let n=t.target;n.removeEventListener(`dispose`,h),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(e,n){let c=i[e.id];c===void 0&&(p(e),c=o(e),i[e.id]=c,e.addEventListener(`dispose`,h));let l=n.program;r.updateUBOMapping(e,l);let u=t.render.frame;a[e.id]!==u&&(s(e),a[e.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}function w1(){return cy===null&&(cy=new ru(sy,16,16,an,vt),cy.name=`DFG_LUT`,cy.minFilter=B,cy.magFilter=B,cy.wrapS=R,cy.wrapT=R,cy.generateMipmaps=!1,cy.needsUpdate=!0),cy}var J,T1,E1,e0,t0,n0,r0,Y,i0,a0,o0,s0,c0,l0,u0,d0,f0,p0,m0,h0,g0,_0,v0,y0,b0,x0,S0,C0,w0,T0,E0,ev,tv,nv,rv,iv,av,ov,sv,cv,lv,uv,dv,fv,pv,mv,hv,gv,_v,vv,yv,bv,xv,Sv,Cv,wv,Tv,Ev,ey,ty,ny,ry,iy,ay,oy,sy,cy,ly,uy=e((()=>{bm(),J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},T1=class extends ra{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new md(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yd(5,5,5),i=new Ed({name:`CubemapFromEquirect`,uniforms:pe(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=B),new rm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},E1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new rm(1,10,null),this._boxMesh=new vl(new yd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Em(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Em(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}},t0=e0=256,n0=512,r0=class{constructor(e){this._cubeMapGenerator=new E1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(j(6/i),16),e0),o=Math.min(2*a,t0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cm(a,!1,!1),n.texture.minFilter=B);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=eh());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(j(n),t0),n0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},i0={basic:{uniforms:P([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:P([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:P([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:P([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:P([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:P([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:P([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:P([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:P([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:P([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:P([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:P([Y.common,Y.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:P([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}},i0.physical={uniforms:P([i0.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},a0={r:0,b:0,g:0},o0=new K,(s0=new U).set(-1,0,0,0,1,0,0,0,1),c0=256,l0=3,u0=20,d0=256,f0=16,p0=3,m0=new H,h0=new q,g0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new E1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=m0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(h0));let h=new rm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(c0,j(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?c0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cm(e,!1,!1),n=Math.log2(e)-l0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oh(),this._integrationMaterial=sh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/f0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-p0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(d0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ch());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}},_0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`},v0=new ta,y0=new gd(1,1),b0=new _d(1),x0=new ia,S0=new aa,C0=new md,w0=[],T0=[],E0=new Float32Array(16),ev=new Float32Array(9),tv=new Float32Array(4),nv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}},rv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s_(t.type)}},iv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},av=/(\w+)(\])?(\[|\.)?/g,ov=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}},sv=37297,cv=0,lv=new U,uv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},dv=new H,fv=/^[ \t]*#include +<([\w\d./]+)>/gm,pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,mv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hv={302:`ENVMAP_MODE_REFRACTION`},gv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`},_v=0,vv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yv(e),t.set(e,n)),n}},yv=class{constructor(e){this.id=_v++,this.code=e,this.usedTimes=0}},bv=0,xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],wv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Tv=new K,Ev=new H,ey=new H,ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,ry=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ed({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vl(new xd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iy=class extends ui{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new ry,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],C=new V,w=null,T=null,E=new gp;E.viewport=new G;let D=new gp;D.viewport=new G;let O=[E,D],k=new im,A=null,j=null;function M(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}A=null,j=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),T!==null){let e=T.camera;e.fov=T.fov,e.zoom=T.zoom,e.updateProjectionMatrix(),T=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new uo,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new uo,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new uo,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&l(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&l(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,te),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?tn:en,a=v.stencil?xt:gt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ra(f.textureWidth,f.textureHeight,{format:Et,type:dt,depthTexture:new gd(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ra(p.framebufferWidth,p.framebufferHeight,{format:Et,type:dt,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;ne(k,i);for(let e=0;e<a.length;e++)ne(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&e.isPerspectiveCamera&&(T={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(e){return _[e]};let re=null,ie=new xm;ie.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new gp,o.layers.enable(n),o.viewport=new G,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new vd,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},ay=new K,(oy=new U).set(-1,0,0,0,1,0,0,0,1),sy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cy=null,ly=class{constructor(e={}){let{canvas:t=o(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:p=!1,powerPreference:m=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:g=!1,outputBufferType:_=dt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);v=n.getContextAttributes().alpha}else v=a;let y=_,b=new Set([sn,on,rn]),x=new Set([dt,gt,mt,xt,yt,bt]),S=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,D=[],O=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,j=!1,M=null,ee=null,te=null,ne=null;this._outputColorSpace=Er;let re=0,ie=0,N=null,ae=-1,oe=null,se=new G,ce=new G,le=null,ue=new q(0),de=0,fe=t.width,pe=t.height,P=1,me=null,he=null,ge=new G(0,0,fe,pe),_e=new G(0,0,fe,pe),ve=!1,ye=new yu,be=new xu,xe=!1,Se=!1,Ce=new K,we=new H,Te=new G,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function tt(){return N===null?P:1}let F=n;function nt(e,n){return t.getContext(e,n)}let rt,it,I,at,L,R,ot,z,st,ct,B,lt,ft,pt,ht,_t,St,Ct,wt,Tt,Et,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:p,powerPreference:m,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),F===null){let t=`webgl2`;if((F=nt(t,e))===null)throw nt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),u(`WebGLRenderer: `+e.message),e}function nn(){rt=new uh(F),rt.init(),Et=new x1(F,rt),it=new ih(F,rt,e,Et),I=new y1(F,rt),it.reversedDepthBuffer&&g&&I.buffers.depth.setReversed(!0),ee=F.createFramebuffer(),te=F.createFramebuffer(),ne=F.createFramebuffer(),at=new ph(F),L=new s1,R=new b1(F,rt,I,L,it,Et,at),ot=new lh(A),z=new Sm(F),en=new nh(F,z),st=new dh(F,z,at,en),ct=new hh(F,st,z,en,at),Ct=new mh(F,it,R),ht=new ah(L),B=new o1(A,ot,rt,it,en,ht),lt=new S1(A,L),ft=new d1,pt=new _1(rt),St=new th(A,ot,I,ct,v,d),_t=new v1(A,ct,it),tn=new C1(F,at,it,I),wt=new rh(F,rt,at),Tt=new fh(F,rt,at),at.programs=B.programs,A.capabilities=it,A.extensions=rt,A.properties=L,A.renderLists=ft,A.shadowMap=_t,A.state=I,A.info=at}y!==1009&&(k=new gh(y,t.width,t.height,c,r,i));let an=new iy(A,F);function cn(e){e.preventDefault(),s(`WebGLRenderer: Context Lost.`),j=!0}function ln(){s(`WebGLRenderer: Context Restored.`),j=!1;let e=at.autoReset,t=_t.enabled,n=_t.autoUpdate,r=_t.needsUpdate,i=_t.type;nn(),at.autoReset=e,_t.enabled=t,_t.autoUpdate=n,_t.needsUpdate=r,_t.type=i}function un(e){u(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){B.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&B.releaseShaderCache(e)})(e),L.remove(e)}(t)}function fn(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),xe===!0&&ht.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.xr=an,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=rt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(e){e!==void 0&&e!==P&&(P=e,this.setSize(fe,pe,!1))},this.getSize=function(e){return e.set(fe,pe)},this.setSize=function(e,n,r=!0){an.isPresenting?l(`WebGLRenderer: Can't change size while VR device is presenting.`):(fe=e,pe=n,t.width=Math.floor(e*P),t.height=Math.floor(n*P),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(fe*P,pe*P).floor()},this.setDrawingBufferSize=function(e,n,r){fe=e,pe=n,P=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(y===1009)u(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){l(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),I.viewport(se.copy(ge).multiplyScalar(tt()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),I.scissor(ce.copy(_e).multiplyScalar(tt()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){I.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=b.has(t)}if(e){let e=N.texture.type,t=x.has(e),n=St.getClearColor(),r=St.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(S[0]=i,S[1]=a,S[2]=o,S[3]=r,F.clearBufferuiv(F.COLOR,0,S)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,F.clearBufferiv(F.COLOR,0,C))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),k!==null&&k.dispose(),St.dispose(),ft.dispose(),pt.dispose(),R.dispose(),L.dispose(),ot.dispose(),ct.dispose(),st.dispose(),en.dispose(),tn.dispose(),B.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,mn),an.removeEventListener(`sessionend`,hn),gn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ee);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=Ee),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?A.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:W.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ot.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=E.state.lights;if(xe===!0&&(Se===!0||e!==oe)){let t=e===oe&&r.id===ae;ht.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ht.numPlanes||v.numIntersection!==ht.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Cn(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,T=!1,D=!1,O=S.getUniforms(),k=v.uniforms;if(I.useProgram(S.program)&&(D=T=C=!0),r.id!==ae&&(ae=r.id,T=!0),C||oe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,we.setFromMatrixPosition(e.matrixWorld)),it.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,D=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,R),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,R),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Ct.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=w1()),T){if(O.setValue(F,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&lt.refreshFogUniforms(k,a),lt.refreshMaterialUniforms(k,r,P,pe,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=w,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}ov.upload(F,wn(v),k,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ov.upload(F,wn(v),k,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,S),tn.bind(n,S)}}return S}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=st.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;en.setup(i,r,s,n,c);let h,g=wt;if(c!==null&&(h=z.get(c),(g=Tt).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*tt()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*tt()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(rt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?z.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=pt.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),Se=this.localClippingEnabled,(xe=ht.init(this.clippingPlanes,Se))===!0&&ht.setGlobalState(this.clippingPlanes,t),M!==null&&_t.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),E=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}rt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new xm;function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Te.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ce);let i=ct.update(e),a=e.material;a.visible&&T.push(e,i,a,n,Te.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Te.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Te.copy(e.boundingSphere.center)),Te.applyMatrix4(e.matrixWorld).applyMatrix4(Ce)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&T.push(e,i,c,n,Te.z,s,t)}}else a.visible&&T.push(e,i,a,n,Te.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),xe===!0&&ht.setGlobalState(A.clippingPlanes,n),r&&I.viewport(se.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=rt.has(`EXT_color_buffer_half_float`)||rt.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new ra(1,1,{generateMipmaps:!0,type:e?vt:dt,minFilter:ut,samples:Math.max(4,it.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:W.workingColorSpace})}let a=E.state.transmissionRenderTarget[r.id],o=r.viewport||se;a.setSize(o.z*A.transmissionResolutionScale,o.w*A.transmissionResolutionScale);let s=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(a),A.getClearColor(ue),(de=A.getClearAlpha())<1&&A.setClearColor(0xffffff,.5),A.clear(),et&&St.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),xe===!0&&ht.setGlobalState(A.clippingPlanes,r),bn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),rt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}A.setRenderTarget(s,c,l),A.setClearColor(ue,de),d!==void 0&&(r.viewport=d),A.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=Ee);let r=L.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=B.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=B.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ot.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=B.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=B.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ht.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ov.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=it.textureFormatReadable(e.format),t.__typeReadable=it.textureTypeReadable(e.type)),t}gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,an.setAnimationLoop(e),e===null?gn.stop():gn.start()},an.addEventListener(`sessionstart`,mn),an.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){u(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(j===!0)return;M!==null&&M.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=k!==null&&(N===null||n)&&k.begin(A,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,N),E=pt.get(e,O.length),E.init(t),E.state.textureUnits=R.getTextureUnits(),O.push(E),Ce.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Ce,ai,t.reversedDepth),Se=this.localClippingEnabled,xe=ht.init(this.clippingPlanes,Se),T=ft.get(e,D.length),T.init(),D.push(T),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,A.sortObjects)}_n(e,t,0,A.sortObjects),T.finish(),M!==null&&M.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(me,he),(et=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&St.addToRenderList(T,e),this.info.autoReset===!0&&this.info.reset(),xe===!0&&ht.beginShadows();let i=E.state.shadowsArray;if(_t.render(i,e,t),xe===!0&&ht.endShadows(),(r&&k.hasRenderPass())===!1){let n=T.opaque,r=T.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);et&&St.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(T,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),et&&St.render(e),vn(T,e,t)}N!==null&&ie===0&&(R.updateMultisampleRenderTarget(N),R.updateRenderTargetMipmap(N)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),en.resetDefaultState(),ae=-1,oe=null,O.pop(),O.length>0?(E=O[O.length-1],R.setTextureUnits(E.state.textureUnits),xe===!0&&ht.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null,M!==null&&M.renderEnd()},this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,I.viewport(se),I.scissor(ce),I.setScissorTest(le),ae=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(ge).multiplyScalar(P).round(),ce.copy(_e).multiplyScalar(P).round(),le=ve;if(n!==0&&(r=ee),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(se),I.scissor(ce),I.setScissorTest(le),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ae=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=En(o);if(d.__formatReadable===!1){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(d.__typeReadable===!1){u(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,Et.convert(c),Et.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let p=En(l);if(p.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(p.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let m=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,m),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,Et.convert(u),Et.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let h=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await f(F,h,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,m),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(m),F.deleteSync(h),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Et.convert(t.format),_=Et.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,te),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){re=0,ie=0,N=null,I.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=W._getDrawingBufferColorSpace(e),t.unpackColorSpace=W._getUnpackColorSpace()}}})),dy,fy,py,my,hy=e((()=>{dy=`
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y); }
float fbm2(vec2 p){ return vn(p)*.55+vn(p*2.13+7.1)*.28+vn(p*4.31+3.7)*.17; }
`,fy=`
uniform vec3 uFogLow, uFogHigh, uFogGlow; uniform vec4 uFogP; /* x 密度, y 高度基准, z 高度衰减, w 起始距离 */
uniform vec3 uGlowDir;
vec3 fogColorAt(vec3 dir){
  float up=clamp(dir.y*1.6+.06,0.,1.); vec3 c=mix(uFogLow,uFogHigh,pow(up,.55));
  float g=max(dot(dir,uGlowDir),0.); return c+uFogGlow*(pow(g,5.)*.45+pow(g,28.)*.55);
}
float fogAmount(vec3 cam, vec3 p){
  vec3 d=p-cam; float L=length(d); float t=max(L-uFogP.w,0.);
  float k=uFogP.z, h=d.y; float a=exp(-k*(cam.y-uFogP.y));
  float integ=abs(h*k)>1e-3 ? a*(1.-exp(-k*h))/(k*h) : a;
  return 1.-exp(-uFogP.x*t*clamp(integ,0.,6.));
}`,py=`
uniform sampler2D uRainMap; uniform vec4 uRainBox; /* cx, cz, half, topY */ uniform float uRainRange; uniform float uWet; uniform float uTime; uniform float uRain;
float occluderY(vec2 xz){ vec2 uv=(xz-uRainBox.xy)/(uRainBox.z*2.)+.5; return uRainBox.w-texture2D(uRainMap,vec2(uv.x,1.-uv.y)).r*uRainRange; }
float inBox(vec2 xz){ vec2 a=abs(xz-uRainBox.xy); return step(max(a.x,a.y),uRainBox.z*.995); }
float exposure(vec3 p){
  if(inBox(p.xz)<.5) return 1.;
  float s=0.; float j=h12(floor(p.xz*37.))*6.28; vec2 o=vec2(cos(j),sin(j))*.16;
  s+=step(occluderY(p.xz+o),p.y+.12); s+=step(occluderY(p.xz-o),p.y+.12);
  o=vec2(-o.y,o.x)*2.1; s+=step(occluderY(p.xz+o),p.y+.12); s+=step(occluderY(p.xz-o),p.y+.12);
  return s*.25;
}`,my=`
vec2 ripple(vec2 p, float t, float amt){
  vec2 n=vec2(0.);
  for(int i=0;i<3;i++){
    float fi=float(i); vec2 q=p*(2.6+fi*1.1)+fi*17.3; vec2 c=floor(q);
    float ph=h12(c+fi*3.1); float tt=t*(.85+.3*ph)+ph*7.; float k=floor(tt); float f=tt-k;
    vec2 o=h22(c+k*13.7+fi)*.6+.2; vec2 d=fract(q)-o; float r=length(d);
    float on=step(h12(c+k*5.3),amt); float w=f*.46; float ring=sin((r-w)*46.)*smoothstep(.10,.0,abs(r-w))*(1.-f)*(1.-f);
    n+=on*ring*d/max(r,1e-3);
  }
  return n;
}`}));function gy(e){by=e,xy.clear()}function _y(e,t){e.defines={...e.defines??{},...t.baked?{BAKED:1}:{},...t.wet?{WETTING:1}:{},...t.facade?{FACADE:1}:{}},e.customProgramCacheKey=()=>`mm`+(t.baked?`b`:``)+(t.wet?`w`:``)+(t.facade?`f`:``)+(t.key??``);let n={value:t.porous??0};return e.onBeforeCompile=e=>{Object.assign(e.uniforms,X,{uPorous:n}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      varying vec3 vWP; varying vec3 vWN;
      #ifdef BAKED
        attribute vec3 bake; varying vec3 vBake;
      #endif`).replace(`#include <fog_vertex>`,`
      vec4 wp4=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        wp4=instanceMatrix*wp4;
      #endif
      wp4=modelMatrix*wp4; vWP=wp4.xyz; vWN=normalize(mat3(modelMatrix)*objectNormal);
      #ifdef BAKED
        vBake=bake*bake*4.;
      #endif`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vWP; varying vec3 vWN; uniform float uPorous; uniform vec3 uSkyI,uLampI,uGlowI; uniform sampler2D uRefl; uniform mat4 uReflM; uniform float uReflOn,uReflY; uniform float uCityLit; uniform vec3 uCityWarm;
      #ifdef BAKED
        varying vec3 vBake;
      #endif
      float gPud=0., gWet=0.; vec2 gRip=vec2(0.);
      ${dy}${fy}${py}${my}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
      #ifdef FACADE
        metalnessFactor=0.;
      #endif
      #ifdef WETTING
      {
        float ex=exposure(vWP+vWN*.05)*uWet; float up=smoothstep(.55,.95,vWN.y);
        float n1=fbm2(vWP.xz*.42+3.1), n2=fbm2(vWP.xz*1.9+9.);
        /* 溅湿：靠近淋雨处的檐下地面也有一点潮 */
        float damp=uWet*.38*smoothstep(.35,.75,n1);
        float streak=smoothstep(.35,.8,vn(vec2((vWP.x+vWP.z)*3.1,vWP.y*.35))*.65+vn(vec2((vWP.x-vWP.z)*9.,vWP.y*.9))*.35);
        gWet=clamp(max(damp,ex*mix(.35+.65*streak,.92,up)),0.,1.);
        float hgt=.5;
        #ifdef USE_ROUGHNESSMAP
          hgt=texelRoughness.r;
        #endif
        float lvl=smoothstep(.36,.70,n1*.76+n2*.24)*mix(.72,1.,ex)*uWet;
        gPud=up*smoothstep(.0,.15,lvl*1.02-hgt*.74)*step(.05,uPorous);
        diffuseColor.rgb*=mix(1.,mix(1.,.46,uPorous),gWet);
        roughnessFactor=mix(roughnessFactor,max(.13,roughnessFactor*.46),gWet*(.55+.45*uPorous));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.42,.47,.52),gPud);
        roughnessFactor=mix(roughnessFactor,.045,gPud); metalnessFactor*=1.-gPud;
        if(gPud>.02) gRip=ripple(vWP.xz,uTime,.62*uRain)*ex*gPud*smoothstep(26.,6.,distance(cameraPosition,vWP));
      }
      #endif`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      #ifdef WETTING
        if(gPud>.001){ vec3 wn=normalize(vec3(gRip.x*.34+(vn(vWP.xz*1.7+uTime*.35)-.5)*.018,1.,gRip.y*.34+(vn(vWP.zx*1.9-uTime*.31)-.5)*.018)); normal=normalize(mix(normal,normalize((viewMatrix*vec4(wn,0.)).xyz),gPud)); }
      #endif`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
      #ifdef BAKED
        irradiance=vBake.r*uSkyI+vBake.g*uLampI+vBake.b*uGlowI; /* 漫反射间接光完全来自烘焙；环境贴图只管高光 */
        float bakeOcc=clamp(dot(vBake,vec3(.9,.35,.6))+.06,0.,1.);
        #ifdef RE_IndirectSpecular
          radiance=radiance*bakeOcc+(vBake.g*uLampI+vBake.b*uGlowI)*.14;
        #endif
      #endif`).replace(`#include <opaque_fragment>`,`
      #ifdef WETTING
      if(uReflOn>.5 && vWN.y>.8 && abs(vWP.y-uReflY)<.16){
        vec4 rp=uReflM*vec4(vWP,1.); vec2 ruv=rp.xy/rp.w; vec3 V=normalize(cameraPosition-vWP); vec3 wn=transformDirectionByInverseViewMatrix(normal,viewMatrix);
        ruv+=wn.xz*vec2(.075,.11)*(1.-gPud*.4); float rough=roughnessFactor; float lod=rough*8.5+.15;
        vec3 rc=textureLod(uRefl,ruv,lod).rgb; rc=mix(rc,textureLod(uRefl,ruv+vec2(0.,.012+rough*.05),lod+1.2).rgb,.4);
        float F=.02+.98*pow(1.-clamp(dot(V,wn),0.,1.),5.); float w=mix(.0,1.,gPud)+(1.-gPud)*gWet*.42*(1.-rough);
        outgoingLight+=rc*F*w*1.15;
      }
      #endif
      #ifdef FACADE
      {
        vec2 cell=floor(vec2(vMapUv.x*4.,vMapUv.y*3.)); float r=h12(cell+3.7); float on=smoothstep(r-.004,r+.004,uCityLit);
        float g=texture2D(metalnessMap,vMapUv).b; float r2=h12(cell+91.); vec3 wc=mix(uCityWarm,vec3(1.,.78,.50),r2*.6);
        outgoingLight+=wc*g*on*(.35+.9*r2)*1.5;
      }
      #endif
      #include <opaque_fragment>`).replace(`#include <fog_fragment>`,`{ vec3 vd=normalize(vWP-cameraPosition); float fa=fogAmount(cameraPosition,vWP); gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColorAt(vd),fa); }`)},e}function vy(e,t=!0){let n=e+(t?`|b`:``),r=xy.get(n);if(r)return r;let i=Z.get(e)??Z.get(e.split(`.`)[0]+`.*`);if(i){let t=i();return t.name=e,xy.set(n,t),t}let a=yy[e]??yy[e.split(`.`)[0]]??{},o=by[a.tex??e.split(`.`)[0]],s;o&&!a.color?((s=new tf({map:o.a,normalMap:o.n,roughnessMap:o.m,metalnessMap:o.m,roughness:1+(a.roughAdd??0),metalness:1,envMapIntensity:a.env??1})).normalScale.set(a.bump??1,-(a.bump??1)),a.tint&&s.color.setHex(a.tint)):s=new tf({color:a.color??8421504,roughness:a.rough??.7,metalness:a.metal??0}),s.name=e;let c=e===`facade`;return _y(s,{porous:a.porous??0,wet:t,baked:t,facade:c}),xy.set(n,s),s}var X,yy,by,xy,Z,Sy=e((()=>{uy(),hy(),X={uTime:{value:0},uWet:{value:1},uRain:{value:1},uRainMap:{value:null},uRainBox:{value:new G(0,0,40,30)},uRainRange:{value:60},uFogLow:{value:new q},uFogHigh:{value:new q},uFogGlow:{value:new q},uFogP:{value:new G(.012,0,.02,2)},uGlowDir:{value:new H(0,0,-1)},uSkyI:{value:new q},uLampI:{value:new q},uGlowI:{value:new q},uRefl:{value:null},uReflM:{value:new K},uReflOn:{value:0},uReflY:{value:0},uCityLit:{value:.035},uCityWarm:{value:new q(1,.6,.28)}},yy={flag:{porous:.9,bump:1.1},sett:{porous:.9,bump:1.2},ashlar:{porous:.8},brick:{porous:.8},slate:{porous:.5},ballast:{porous:.9,bump:1.3},plaster:{porous:.7},wallpaper:{bump:.32},planks:{porous:.6},leather:{bump:.45},paper:{porous:.4},brass:{bump:.7},steel:{bump:.6},iron:{porous:.1,bump:.42},wood:{porous:.4,bump:.5},fabric:{porous:.5},"wood.paint":{tex:`wood`,bump:.5,tint:6057830,roughAdd:.1},"wood.black":{tex:`wood`,bump:.5,tint:4867394,roughAdd:-.12},"wood.bench":{tex:`wood`,bump:.5,tint:0x9d8d78},"wood.coach":{tex:`wood`,bump:.5,tint:0xb07a5c,roughAdd:-.18},"wood.coachlt":{tex:`wood`,bump:.5,tint:0xd6a070,roughAdd:-.2},"wood.light":{tex:`wood`,bump:.5,tint:0xf0c898},"wood.red":{tex:`wood`,bump:.42,tint:0xa8694c,roughAdd:-.15},"iron.red":{tex:`iron`,bump:.4,tint:0xd0584a},"iron.black":{tex:`iron`,bump:.36,tint:5262928,roughAdd:-.1},"iron.roof":{tex:`iron`,bump:.6,tint:0x9aa3a6},"brass.line":{tex:`brass`},"brass.fine":{tex:`brass`,bump:.12,tint:0xfff0d0,roughAdd:-.12},"brass.plate":{tex:`brass`,bump:.1,tint:0xe8e2d4,roughAdd:.02},"steel.fine":{tex:`steel`,bump:.1,roughAdd:-.1},"brass.pale":{tex:`brass`,tint:0xf2ead8},"brass.dark":{tex:`brass`,bump:.3,tint:9271906,roughAdd:.1},"fabric.red":{tex:`fabric`,tint:8269612},"fabric.blue":{tex:`fabric`,tint:4216428},"fabric.quilt":{tex:`fabric`,tint:8232128},"fabric.cream":{tex:`fabric`,tint:0xcbb994},"fabric.black":{tex:`fabric`,tint:2368810},"fabric.green":{tex:`fabric`,tint:3494975},"fabric.coat":{tex:`fabric`,tint:4867640},"fabric.mila":{tex:`fabric`,tint:0xa8822e},"fabric.white":{tex:`fabric`,tint:0xd8d0bf},"leather.dark":{tex:`leather`,bump:.45,tint:9071190},"leather.book":{tex:`leather`,bump:.3,tint:9394758},"leather.green":{tex:`leather`,bump:.3,tint:6982242},"paper.dry":{tex:`paper`,tint:0x9a7f8a},"plaster.cream":{tex:`plaster`,tint:0xe8dcc0},"steel.blue":{tex:`steel`,tint:7308984,roughAdd:-.05},enamel:{color:0xd9d2c0,rough:.22},dark:{color:329482,rough:.9},coachdark:{color:657415,rough:.9},skin:{color:0xd8c3a8,rough:.45}},by={},xy=new Map,Z=new Map}));function Cy(e,t,n,r=s2,i=1){e.fillStyle=r,e.fillRect(0,0,t,n);let a=Math.max(t,n);for(let r=0;r<26*i;r++){let r=l2()*t,o=l2()*n,s=(.05+l2()*.3)*a,c=e.createRadialGradient(r,o,0,r,o,s);c.addColorStop(0,`rgba(96,62,28,${.05*i})`),c.addColorStop(1,`rgba(96,62,28,0)`),e.fillStyle=c,e.fillRect(0,0,t,n)}let o=e.createLinearGradient(0,0,t,0);for(let[e,t]of[[0,.28],[.05,0],[.95,0],[1,.28]])o.addColorStop(e,`rgba(70,44,20,${t*i})`);e.fillStyle=o,e.fillRect(0,0,t,n);let s=e.createLinearGradient(0,0,0,n);for(let[e,t]of[[0,.28],[.05,0],[.95,0],[1,.28]])s.addColorStop(e,`rgba(70,44,20,${t*i})`);e.fillStyle=s,e.fillRect(0,0,t,n),e.globalAlpha=.07;for(let r=0;r<t*n/260;r++)e.fillStyle=l2()>.5?`#3a2814`:`#fff6dc`,e.fillRect(l2()*t,l2()*n,1+l2()*2,1);e.globalAlpha=1}function wy(e,t,n,r,i,a=a2){e.save(),e.translate(n,r),e.scale(i/100,i/100),e.strokeStyle=e.fillStyle=a,e.lineWidth=5,e.lineCap=e.lineJoin=`round`;let o=(t,n=!1)=>{e.beginPath(),t(),n?e.fill():e.stroke()};if(t===`clock`){o(()=>e.arc(0,0,40,0,7)),e.lineWidth=2,o(()=>e.arc(0,0,33,0,7)),e.lineWidth=5;for(let t=0;t<12;t++){let n=t*Math.PI/6;o(()=>{e.moveTo(Math.cos(n)*27,Math.sin(n)*27),e.lineTo(Math.cos(n)*32,Math.sin(n)*32)})}o(()=>{e.moveTo(0,0),e.lineTo(-3,-26)}),o(()=>{e.moveTo(0,0),e.lineTo(-2,-16)})}if(t===`bridge`){o(()=>{e.moveTo(-46,-14),e.lineTo(46,-14)}),e.lineWidth=3,o(()=>{e.moveTo(-46,-22),e.lineTo(46,-22)}),e.lineWidth=5;for(let t of[-30,0,30])o(()=>{e.moveTo(t-13,32),e.lineTo(t-13,8),e.arc(t,8,13,Math.PI,0),e.lineTo(t+13,32)});o(()=>{e.moveTo(-46,32),e.lineTo(-43,32),e.moveTo(43,32),e.lineTo(46,32)})}if(t===`wave`)for(let t of[-20,2,24])o(()=>{e.moveTo(-44,t);for(let n=0;n<3;n++)e.bezierCurveTo(-44+n*29+8,t-18,-44+n*29+20,t-14,-44+(n+1)*29,t)});if(t===`bird`&&o(()=>{e.moveTo(-42,-8),e.quadraticCurveTo(-18,-30,0,2),e.quadraticCurveTo(16,-30,44,-14),e.quadraticCurveTo(18,-14,4,16),e.lineTo(-6,26),e.lineTo(-8,10),e.quadraticCurveTo(-20,-8,-42,-8)},!0),t===`moon`&&o(()=>{e.arc(0,0,36,.9,5.1),e.quadraticCurveTo(-12,-4,22,29)},!0),t===`tree`){o(()=>{e.moveTo(0,40),e.lineTo(0,-34)});for(let[t,n]of[[-26,24],[-8,30],[10,26]])o(()=>{e.moveTo(-n,t-6),e.quadraticCurveTo(-n*.4,t+10,0,t+10),e.quadraticCurveTo(n*.4,t+10,n,t-6)})}if(t===`rain`)for(let[t,n]of[[-26,-18],[0,-30],[26,-18],[-14,14],[14,14]])o(()=>{e.moveTo(t,n),e.quadraticCurveTo(t-9,n+17,t,n+20),e.quadraticCurveTo(t+9,n+17,t,n)},!0);t===`boat`&&(o(()=>{e.moveTo(-40,14),e.quadraticCurveTo(0,26,40,14),e.quadraticCurveTo(28,36,16,36),e.lineTo(-18,36),e.quadraticCurveTo(-32,32,-40,14)},!0),o(()=>{e.moveTo(0,12),e.lineTo(0,-40)}),o(()=>{e.moveTo(5,-36),e.quadraticCurveTo(34,-14,30,6),e.lineTo(5,6)},!0)),t===`star`&&o(()=>{for(let t=0;t<16;t++){let n=t*Math.PI/8-Math.PI/2,r=t%2?11:t%4?26:42;e.lineTo(Math.cos(n)*r,Math.sin(n)*r)}e.closePath()},!0),e.restore()}function Ty(e,t,n={}){let r=t/2,i=n.ink??`#1c1a1a`;if(e.save(),e.translate(r,r),n.mirror&&e.scale(-1,1),n.glass){e.fillStyle=`#b9b39b`,e.beginPath(),e.arc(0,0,r,0,7),e.fill();for(let t=0;t<400;t++){e.globalAlpha=.035,e.fillStyle=l2()>.5?`#fff`:`#4d5a5a`;let t=l2()*7,n=Math.sqrt(l2())*r;e.beginPath(),e.arc(Math.cos(t)*n,Math.sin(t)*n,l2()*r*.13,0,7),e.fill()}e.globalAlpha=1}else{let t=e.createRadialGradient(0,0,r*.1,0,0,r);t.addColorStop(0,n.bg??`#e9e2cf`),t.addColorStop(.8,n.bg??`#ddd3bb`),t.addColorStop(1,`#a8987a`),e.fillStyle=t,e.beginPath(),e.arc(0,0,r,0,7),e.fill()}f2(e,0,0,r*.955,0,7,r*.008,i),f2(e,0,0,r*.9,0,7,r*.008,i);for(let t=0;t<60;t++){let n=t*Math.PI/30;e.lineWidth=t%5?r*.008:r*.028,e.strokeStyle=i,e.beginPath(),e.moveTo(Math.cos(n)*r*.905,Math.sin(n)*r*.905),e.lineTo(Math.cos(n)*r*.95,Math.sin(n)*r*.95),e.stroke()}for(let t=0;t<12;t++)e.save(),e.rotate(t*Math.PI/6),e.translate(0,-r*.745),n.arabic?(e.rotate(-t*Math.PI/6),Q(e,String(t||12),0,0,r*.2,{f:i2,col:i})):(e.scale(.78,1.12),Q(e,m2[t],0,0,r*.235,{f:i2,col:i})),e.restore();if(f2(e,0,0,r*.58,0,7,r*.006,i),n.glass){f2(e,0,0,r*.3,0,7,r*.02,i);for(let t=0;t<12;t++){let n=t*Math.PI/6+Math.PI/12;u2(e,Math.cos(n)*r*.3,Math.sin(n)*r*.3,Math.cos(n)*r*.58,Math.sin(n)*r*.58,r*.012,i),u2(e,Math.cos(n)*r*.58,Math.sin(n)*r*.58,Math.cos(n)*r*.9,Math.sin(n)*r*.9,r*.012,i)}f2(e,0,0,r*.58,0,7,r*.02,i)}if(n.name&&Q(e,n.name,0,-r*.3,r*.085,{col:i,sp:r*.02}),n.sub&&Q(e,n.sub,0,r*.28,r*.07,{f:i2,col:i,it:!0}),n.seconds){e.save(),e.translate(0,r*.36),f2(e,0,0,r*.17,0,7,r*.007,i);for(let t=0;t<12;t++){let n=t*Math.PI/6;u2(e,Math.cos(n)*r*.14,Math.sin(n)*r*.14,Math.cos(n)*r*.17,Math.sin(n)*r*.17,r*.008,i)}e.restore()}if(n.crack){e.globalAlpha=.55;for(let[t,n]of[[.6,9],[.95,6]]){e.beginPath();let i=r*.95,a=t;e.moveTo(Math.cos(a)*i,Math.sin(a)*i);for(let t=0;t<n;t++)i-=r*.1,a+=(l2()-.5)*.22,e.lineTo(Math.cos(a)*i,Math.sin(a)*i);e.lineWidth=r*.007,e.strokeStyle=`#4b4234`,e.stroke()}e.globalAlpha=1}e.restore()}function Ey(e,t,n,r,i=0){e.fillStyle=`#12110f`,e.fillRect(0,0,t,n);let a=n*.23,o=n*.175,s=[.12,.29,.47,.635,.8],c=r?`#e6d6ae`:`#6f6858`;Q(e,`零 点 站 · 发 车`,t/2,n*.075,n*.075,{col:`#b99a63`}),[`时 刻`,`车 次`,`始 发`,`经 由`,`终 点`].forEach((r,i)=>Q(e,r,t*s[i],n*.175,n*.045,{col:`#8f7a55`})),_2.forEach((n,l)=>{let u=a+l*o;for(let a=0;a<5;a++){let d=t*(a?.145:.17),f=t*s[a]-d/2;if(e.fillStyle=`#1f1d19`,e.fillRect(f,u,d,o*.86),e.save(),e.beginPath(),!(!r||i>l+a*.18)||r){e.rect(f,u,d,o*.86),e.clip();let p=u+o*.43;r&&i<l+a*.18?Q(e,[`—`,`·`,`×`][Math.floor(i*23+a)%3],t*s[a],p,o*.4,{col:`#7d725c`}):a===0?Q(e,n[0],t*s[0],p,o*.52,{f:i2,col:c}):a===1?Q(e,n[1],t*s[1],p,o*.4,{col:c}):wy(e,n[a],t*s[a],p,o*.72,c)}else(l*5+a*3)%4==0&&(e.rect(f,u,d,o*.42),e.clip(),Q(e,a?`次`:`23`,t*s[a],u+o*.43,o*.5,{col:c,f:r2}));e.restore(),u2(e,f,u+o*.43,f+d,u+o*.43,3,`#0b0a09`),d2(e,f,u,d,o*.86,2,`#0b0a09`)}}),Q(e,`列车正点时，请勿在站台上告别过久`,t/2,n*.965,n*.034,{col:`#7e6c4a`})}function e2(e){let t=y2.get(e);if(t)return t;let n=v2[e]??[64,64,(e,t,n)=>{e.fillStyle=`#a08`,e.fillRect(0,0,t,n)}],r=document.createElement(`canvas`);return r.width=n[0],r.height=n[1],c2=1+[...e].reduce((e,t)=>e*31+t.charCodeAt(0)|0,7)%99991,c2=Math.abs(c2)+1,n[2](r.getContext(`2d`),n[0],n[1]),t=new hd(r),t.flipY=!1,t.colorSpace=Er,t.anisotropy=8,e===`digits`&&(t.wrapT=L),y2.set(e,t),t}function t2(e,t){let n=e2(e),r=n.image,i=r.getContext(`2d`);i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,r.width,r.height),t(i,r.width,r.height),n.needsUpdate=!0}function n2(e){Z.set(`decal.*`,()=>null),Z.delete(`decal.*`);let t=(e,t={})=>_y(new tf({map:e2(e),roughness:.72,metalness:0,transparent:/ticket|tag|shopsign|heights|engrave|^z\d|^back|^fwd/.test(e),alphaTest:/ticket|tag|shopsign|heights|engrave|^z\d|^back|^fwd/.test(e)?.4:0,side:/ticket|tag|shopsign|heights|engrave|^z\d|^back|^fwd/.test(e)?2:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...t}),{wet:!1,baked:!0,key:`d`});for(let e of Object.keys(v2))Z.set(`decal.`+e,()=>t(e));e(t,C2);let n=(e,t,n,r=0xffc588)=>{v2[`_`+e]=[t[0],t[0],(e,n)=>Ty(e,n,t[1])],Z.set(e,()=>{let t=new tf({map:e2(`_`+e),emissiveMap:e2(`_`+e),emissive:r,emissiveIntensity:1,roughness:.25,metalness:0});return _y(t,{baked:!0,key:`dl`}),t.userData.g=n,t.onBeforeRender=()=>{t.emissiveIntensity=n.value},t})};n(`dial.station`,[768,{bg:`#e4dcc6`,name:`零 点 站`}],b2.station),n(`dial.watch`,[512,{bg:`#e8e0cc`,seconds:!0,sub:`August`,crack:!0}],{value:0}),n(`dial.tower`,[1024,{glass:!0}],b2.tower,0xffc27a),Z.set(`dark`,()=>x2(`vec4 shade(){ return vec4(.0045,.004,.0035,1.); }`,{side:2})),Z.set(`glow`,()=>x2(`uniform float uG; ${C2} vec4 shade(){ vec2 p=vUv; float f=fbm2(p*vec2(5.,7.)); float cur=smoothstep(.25,.75,p.x+.08*sin(p.y*7.))*smoothstep(.95,.55,p.x); float k=(.25+.85*smoothstep(.0,.7,p.y)*smoothstep(1.15,.55,p.y))*(.55+.6*f)*(.55+.45*cur); float tex=vn(vWP.zy*vec2(90.,90.))*.25+.8; vec3 c=mix(vec3(.42,.11,.02),vec3(.82,.34,.085),k)*k*tex*uG; float dr=dropsAt(vWP.zy*.55+vWP.x); c=mix(c,c*1.7+vec3(.01,.014,.02),dr*.5); c+=vec3(.012,.018,.026)*(1.-k); return vec4(c,1.); }`,{uniforms:{uG:b2.win}})),Z.set(`coachglass`,()=>x2(`uniform float uG; ${C2} vec4 shade(){ float k=smoothstep(-.1,.5,vUv.y)*(.75+.25*vn(vWP.yz*3.)); vec3 c=mix(vec3(.26,.075,.018),vec3(.66,.31,.095),vUv.y)*k*uG; vec3 V=normalize(cameraPosition-vWP); float F=.04+.6*pow(1.-abs(dot(V,vWN)),4.); c+=fogColorAt(reflect(-V,vWN))*F*.8; float dr=dropsAt((vWP.xy+vWP.zy)*.6); c*=1.+dr*.6; float d=distance(cameraPosition,vWP); c*=1.+2.6*smoothstep(25.,80.,d); return vec4(c,mix(.42,1.,smoothstep(2.5,9.,d))); }`,{transparent:!0,side:2,uniforms:{uG:b2.coach}})),Z.set(`coachdark`,()=>x2(`vec4 shade(){ return vec4(.03,.016,.008,1.); }`)),Z.set(`lampglass`,()=>x2(`uniform float uG; vec4 shade(){ float e=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y)); vec2 q=vUv-vec2(.5,.42); float h=exp(-dot(q,q)*9.); float grime=fbm2(vUv*7.+vWP.xz); vec3 c=vec3(1.,.56,.24)*(h*1.5+.18)*uG*(.65+.5*grime)*smoothstep(0.,.08,e+.03)+vec3(.012,.017,.024); return vec4(c,.22+.5*(1.-smoothstep(0.,.1,e))+.2*grime+uG*.10); }`,{transparent:!0,depthWrite:!1,side:2,uniforms:{uG:{value:1}}})),Z.set(`flame`,()=>x2(`uniform float uG; vec4 shade(){ return vec4(vec3(1.,.72,.38)*7.*uG+vec3(.03),1.); }`,{uniforms:{uG:{value:1}}})),Z.set(`headlamp`,()=>x2(`uniform float uG; vec4 shade(){ vec2 q=vUv-.5; float r=length(q); float k=exp(-r*r*14.)*2.2+.35*step(fract(r*22.),.5)*.3+.25; return vec4(vec3(1.,.80,.52)*k*3.2*uG+vec3(.02,.025,.03),1.); }`,{uniforms:{uG:b2.head}})),Z.set(`citywin`,()=>x2(`uniform float uG; vec4 shade(){ float r=h12(floor(vWP.xz*.7)); float e=step(.08,vUv.x)*step(vUv.x,.92)*step(.06,vUv.y)*step(vUv.y,.94)*step(.04,abs(vUv.x-.5)); return vec4(mix(vec3(.02,.026,.034),vec3(1.,.6,.28)*1.4,step(r,uG))*e+.012,1.); }`,{uniforms:{uG:X.uCityLit}})),Z.set(`towerwin`,()=>x2(`uniform float uG; vec4 shade(){ vec2 q=vUv*vec2(4.,22.); float d=step(.12,abs(fract(q.x+q.y*.5)-.5)*2.)*step(.12,abs(fract(q.x-q.y*.5)-.5)*2.); float h=h12(floor(vec2(q.x+q.y*.5,q.x-q.y*.5))); vec3 t=mix(vec3(.9,.45,.15),vec3(.2,.4,.55),step(.6,h)); return vec4(t*d*(.25+h)*uG*1.5+.006,1.); }`,{uniforms:{uG:b2.tower}})),Z.set(`windowpane`,()=>S2({opacity:.2})),Z.set(`indicator`,()=>new el({color:1707272})),Z.set(`roofglass`,()=>x2(`${C2} vec4 shade(){ float g=fbm2(vWP.xz*vec2(1.3,.35)); float st=vn(vec2(vWP.x*.6,vWP.z*7.)); vec3 up=fogColorAt(vec3(0.,1.,0.)); float dr=dropsAt(vWP.xz*.28); vec3 c=up*(.55+.5*g)*(.75+.35*st)+up*dr*.5; return vec4(c*vec3(.86,.96,1.),.62+.25*g); }`,{transparent:!0,side:2}))}var r2,i2,a2,o2,s2,c2,l2,Q,u2,d2,f2,p2,m2,h2,g2,_2,v2,y2,b2,x2,S2,C2,w2=e((()=>{uy(),Sy(),hy(),r2=`"MM Serif","Noto Serif CJK SC","Songti SC","SimSun",serif`,i2=`"MM Fell","IM Fell Double Pica",Georgia,serif`,a2=`#2a211a`,o2=`#7a2e28`,s2=`#d9c9a5`,c2=7,l2=()=>(c2=c2*16807%0x7fffffff)/0x7fffffff,Q=(e,t,n,r,i,a={})=>{e.font=`${a.it?`italic `:``}${i}px ${a.f??`"MM Serif","Noto Serif CJK SC","Songti SC","SimSun",serif`}`,e.fillStyle=a.col??a2,e.textAlign=a.al??`center`,e.textBaseline=`middle`,e.letterSpacing=(a.sp??0)+`px`,e.fillText(t,n+(a.al===`left`?0:(a.sp??0)/2),r,a.w),e.letterSpacing=`0px`},u2=(e,t,n,r,i,a=1,o=a2)=>{e.strokeStyle=o,e.lineWidth=a,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()},d2=(e,t,n,r,i,a=1,o=a2)=>{e.strokeStyle=o,e.lineWidth=a,e.strokeRect(t,n,r,i)},f2=(e,t,n,r,i=0,a=7,o=1,s=a2)=>{e.strokeStyle=s,e.lineWidth=o,e.beginPath(),e.arc(t,n,r,i,a),e.stroke()},p2=[`clock`,`bridge`,`wave`,`bird`,`moon`,`tree`],m2=[`XII`,`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`],h2=(e,t,n,r,i=a2)=>{u2(e,t-r/2,n,t-r*.09,n,1.5,i),u2(e,t+r*.09,n,t+r/2,n,1.5,i),e.fillStyle=i,e.save(),e.translate(t,n),e.rotate(Math.PI/4);let a=r*.028;e.fillRect(-a,-a,a*2,a*2),e.restore(),f2(e,t,n,r*.066,0,7,1.5,i)},g2=(e,t,n,r,i)=>{Cy(e,t,n,`#cdb98c`,1.3),d2(e,t*.03,n*.06,t*.94,n*.88,5),d2(e,t*.042,n*.085,t*.916,n*.83,1.5),u2(e,t*.74,n*.09,t*.74,n*.91,2),Q(e,`零 点 城 铁 路`,t*.39,n*.18,n*.11),h2(e,t*.39,n*.29,t*.5),Q(e,`零次`,t*.17,n*.45,n*.13),Q(e,`00:00 开`,t*.47,n*.45,n*.15,{f:i2+`,`+r2}),Q(e,`单程`,t*.66,n*.45,n*.08,{col:o2}),Q(e,`一号车厢 · ${r} 座`,t*.39,n*.64,n*.13),Q(e,`始发、经由、终点，以检票机打印为准`,t*.39,n*.82,n*.062),Q(e,`N° 0`+r,t*.855,n*.2,n*.1,{f:i2,col:o2}),Q(e,r,t*.855,n*.55,n*.36,{f:i2}),Q(e,`座`,t*.855,n*.82,n*.09),i&&(e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(t*.09,n*.22,n*.045,0,7),e.fill(),e.globalCompositeOperation=`source-over`)},_2=[[`23:10`,`七次`,`tree`,`bridge`,`moon`],[`23:35`,`四次`,`clock`,`tree`,`bird`],[`23:48`,`二次`,`moon`,`bridge`,`clock`],[`00:00`,`零次`,`clock`,`bridge`,`wave`]],v2={board:[1024,704,(e,t,n)=>Ey(e,t,n,!1)],ticket14:[512,256,(e,t,n)=>g2(e,t,n,`14`,!1)],ticket15:[512,256,(e,t,n)=>{g2(e,t,n,`15`,!1),e.globalAlpha=.3,u2(e,t*.5,0,t*.49,n,5,`#5d4524`),u2(e,0,n*.5,t,n*.51,4,`#5d4524`),e.globalAlpha=1}],label:[320,200,(e,t,n)=>{Cy(e,t,n,`#c9b283`,1.2),d2(e,10,10,t-20,n-20,3),Q(e,`米 拉`,t/2,n*.42,n*.3),Q(e,`零点站 → 海`,t/2,n*.74,n*.13)}],tag:[160,256,(e,t,n)=>{Cy(e,t,n,`#c4a974`,1.2),e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(t/2,22,9,0,7),e.fill(),e.globalCompositeOperation=`source-over`,Q(e,`米拉`,t/2,n*.34,46),Q(e,`随身`,t/2,n*.55,26,{col:o2}),Q(e,`勿托运`,t/2,n*.7,26,{col:o2})}],cabplate:[640,112,(e,t,n)=>{e.fillStyle=`#5b4526`,e.fillRect(0,0,t,n),d2(e,8,8,t-16,n-16,3,`#1a140c`),Q(e,`灯在说话。数它闪几下。`,t/2,n*.52,n*.4,{col:`#140f09`,sp:4})}],trackmap:[1024,448,(e,t,n)=>{e.fillStyle=`#c3b48c`,e.fillRect(0,0,t,n),Cy(e,t,n,`#c3b48c`,.8),d2(e,14,14,t-28,n-28,3);let r=e=>(e/1.48+.5)*t,i=e=>(.5-e/.64)*n,a=(t,n,a)=>{e.beginPath(),t.forEach(([t,n],a)=>a?e.lineTo(r(t),i(n)):e.moveTo(r(t),i(n))),e.lineWidth=n,e.strokeStyle=a,e.stroke()};a([[-.68,-.06],[.64,-.06]],6,`#6d5f45`),a([[-.68,.16],[.64,.16]],6,`#6d5f45`),a([[-.5,-.06],[-.3,.16]],6,`#6d5f45`),a([[.1,-.06],[.3,.16]],6,`#6d5f45`),e.setLineDash([22,12]),a([[-.68,.2],[-.3,.2]],0,`#0000`),a([[-.64,.105],[-.32,.105]],0,`#0000`),e.setLineDash([]),e.globalAlpha=.75,a([[.64,.16],[.3,.16],[.1,-.06],[-.68,-.06]],15,`#7a2e28`),e.globalAlpha=1,a([[.64,.16],[.3,.16],[.1,-.06],[-.68,-.06]],4,`#2a211a`),Q(e,`长 桥`,r(.665)-40,i(.245),34),Q(e,`一号站台`,r(-.6),i(-.16),32),Q(e,`二号站台`,r(-.6),i(.245),32),Q(e,`进 站 径 路`,t/2,n*.1,34,{col:o2,sp:8});for(let[t,n,a]of[[`道岔 一`,.1,-.155],[`道岔 二`,-.42,-0],[`锁 闭`,.47,.245]])Q(e,t,r(n),i(a),26);Q(e,`一 反位　二 归位　然后锁闭`,t/2,n*.915,30,{col:`#4a3a26`})}],sigrule:[384,512,(e,t,n)=>{Cy(e,t,n,void 0,1.2),d2(e,14,14,t-28,n-28,3),Q(e,`联 锁 须 知`,t/2,62,40),h2(e,t/2,100,t*.7),[`一、信号未复位，锁不开。`,`二、锁不开，道岔不动。`,`三、一号归位，二号才动。`,`四、锁不闭，信号不放。`].forEach((n,r)=>Q(e,n,36,160+r*62,27,{al:`left`,w:t-66})),Q(e,`拉不动，就先看看别的。`,t/2,n-62,25,{col:o2})}],punchplate:[640,76,(e,t,n)=>{e.fillStyle=`#5b4526`,e.fillRect(0,0,t,n),[`始 发`,`经 由`,`终 点`].forEach((r,i)=>Q(e,r,t*(.5+(i-1)*.393),n*.52,n*.58,{col:`#140f09`}))}],loconum:[256,152,(e,t,n)=>{e.fillStyle=`#3a2016`,e.fillRect(0,0,t,n),d2(e,8,8,t-16,n-16,5,`#c8a566`),Q(e,`零`,t/2,n*.53,n*.62,{col:`#d9b877`})}],coach1:[512,92,(e,t,n)=>{e.fillStyle=`#3a2016`,e.fillRect(0,0,t,n),Q(e,`一 号 车 厢`,t/2,n*.52,n*.56,{col:`#d9b877`,sp:6})}],coach2:[512,92,(e,t,n)=>{e.fillStyle=`#3a2016`,e.fillRect(0,0,t,n),Q(e,`零 点 城 铁 路`,t/2,n*.52,n*.52,{col:`#d9b877`,sp:6})}],poster1:[512,768,(e,t,n)=>{Cy(e,t,n,`#b9ab87`,1.4),e.save(),e.beginPath(),e.rect(36,36,t-72,n*.64),e.clip();let r=e.createLinearGradient(0,36,0,n*.68);r.addColorStop(0,`#6f7f80`),r.addColorStop(.6,`#b3a988`),r.addColorStop(1,`#5d7478`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#d8c79a`,e.beginPath(),e.arc(t*.5,n*.33,62,0,7),e.fill();for(let r=0;r<16;r++){let i=n*.42+r*13;e.strokeStyle=`rgba(28,48,56,${.25+r*.04})`,e.lineWidth=3+r*.3,e.beginPath();for(let n=0;n<=t;n+=16)e.lineTo(n,i+Math.sin(n*.03+r*1.7)*4);e.stroke()}wy(e,`boat`,t*.64,n*.42,74,`#22302f`),e.restore(),d2(e,36,36,t-72,n*.64,4),Q(e,`去看海`,t/2,n*.775,92,{sp:14}),Q(e,`每夜零点，一号站台`,t/2,n*.885,32)}],poster2:[512,768,(e,t,n)=>{Cy(e,t,n,`#b5a27c`,1.4),d2(e,30,30,t-60,n-60,5),Q(e,`奥古斯特钟表铺`,t/2,110,52,{w:t-90}),h2(e,t/2,160,t*.7),e.save(),e.translate(t/2-150,210),e.globalCompositeOperation=`multiply`,Ty(e,300,{bg:`#c9b88f`}),e.restore(),Q(e,`走得慢的，我们等它`,t/2,575,36),Q(e,`走得快的，我们劝它`,t/2,628,36),Q(e,`灯街 七号`,t/2,702,28,{col:o2})}],poster3:[512,768,(e,t,n)=>{Cy(e,t,n,`#a99c7e`,1.6),d2(e,30,30,t-60,n-60,5),Q(e,`告 示`,t/2,120,92),h2(e,t/2,190,t*.7),[`钟楼检修期间`,`全城时刻以钟楼为准。`,`钟楼若停，`,`请各自保管好`,`手里的时间。`].forEach((n,r)=>Q(e,n,t/2,280+r*70,40)),Q(e,`守钟人 启`,t*.68,690,32)}],travel1:[512,154,(e,t,n)=>{Cy(e,t,n,`#a69a78`,1);for(let r=0;r<9;r++){e.strokeStyle=`rgba(40,58,62,${.3+r*.05})`,e.lineWidth=3,e.beginPath();for(let i=0;i<=t;i+=14)e.lineTo(i,n*.5+r*9+Math.sin(i*.04+r)*3);e.stroke()}Q(e,`南方的海`,t*.2,n*.24,30),wy(e,`boat`,t*.7,n*.42,40)}],travel2:[512,154,(e,t,n)=>{Cy(e,t,n,`#a69a78`,1),e.fillStyle=`#4a5148`;for(let t=0;t<14;t++){let r=t*40+l2()*16,i=24+l2()*48;e.fillRect(r,n-i,32,i),e.beginPath(),e.moveTo(r-3,n-i),e.lineTo(r+16,n-i-20),e.lineTo(r+35,n-i),e.fill()}Q(e,`零点城`,t*.16,n*.24,30)}],seat14:[128,72,(e,t,n)=>{e.fillStyle=`#d8d0bb`,e.fillRect(0,0,t,n),Q(e,`14`,t/2,n*.55,n*.8,{f:i2})}],seat15:[128,72,(e,t,n)=>{e.fillStyle=`#d8d0bb`,e.fillRect(0,0,t,n),Q(e,`15`,t/2,n*.55,n*.8,{f:i2})}]};for(let e=1;e<=4;e++)v2[`num`+e]=[128,128,(t,n,r)=>{t.fillStyle=`#d8d0bb`,t.fillRect(0,0,n,r),d2(t,8,8,n-16,r-16,4),Q(t,m2[e],n/2,r*.54,r*.6,{f:i2})}];for(let e=1;e<=4;e++)v2[`dial`+e]=[256,256,(t,n,r)=>{t.translate(n/2,r/2),t.fillStyle=`#d6ccb2`,t.beginPath(),t.arc(0,0,n/2,0,7),t.fill(),f2(t,0,0,n*.47,0,7,3);for(let e=0;e<6;e++){let r=e*Math.PI/3;Q(t,String(e),Math.sin(r)*n*.375,-Math.cos(r)*n*.375,40,{f:i2})}Q(t,m2[e],0,r*.21,26,{f:i2,col:o2})}];[`一`,`二`,`锁`,`四`,`信`].forEach((e,t)=>v2[`lv`+(t+1)]=[96,96,(e,n,r)=>{e.fillStyle=t===4?`#7a2e28`:t===2?`#2d4a5c`:`#d8d0bb`,e.fillRect(0,0,n,r),Q(e,[`一`,`二`,`锁`,`出`,`进`][t],n/2,r*.53,r*.68,{col:t===4||t===2?`#e6dcc4`:a2})}]),p2.forEach((e,t)=>v2[`sym`+t]=[128,128,(t,n,r)=>{t.fillStyle=`#d3c8ac`,t.fillRect(0,0,n,r),wy(t,e,n/2,r/2,n*.82)}]),y2=new Map,b2={win:{value:.5},coach:{value:.8},head:{value:0},station:{value:.25},tower:{value:.16},citywin:{value:.05},dialin:{value:.4}},x2=(e,t={})=>new Ed({...t,uniforms:{...X,...t.uniforms??{}},vertexShader:`varying vec2 vUv; varying vec3 vWP,vWN; void main(){ vUv=vec2(uv.x,1.-uv.y); vec4 w=modelMatrix*vec4(position,1.); vWP=w.xyz; vWN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 vUv; varying vec3 vWP,vWN; uniform sampler2D uRainMapX; ${dy}${fy}${py}
 vec4 shade(); void main(){ vec4 c=shade(); vec3 d=normalize(vWP-cameraPosition); c.rgb=mix(c.rgb,fogColorAt(d),fogAmount(cameraPosition,vWP)); gl_FragColor=c; }
`+e}),S2=e=>_y(new tf({color:791062,roughness:.1,metalness:0,transparent:!0,opacity:.22,depthWrite:!1,envMapIntensity:1.8,...e}),{wet:!1,baked:!1}),C2=`float dropsAt(vec2 p){ float a=0.; for(int i=0;i<3;i++){ vec2 q=p*(26.+float(i)*21.); vec2 c=floor(q); vec2 o=h22(c+float(i)*9.)*.7+.15; float r=.08+.24*h12(c+3.); a=max(a,smoothstep(r,r*.55,length(fract(q)-o))*step(.45,h12(c+7.))); } vec2 s=vec2(p.x*17.,p.y); float col=floor(s.x); float t=fract(s.y*.35+uTime*.05*(.4+h12(vec2(col,1.)))+h12(vec2(col,5.))); a=max(a,smoothstep(.16,.05,abs(fract(s.x)-.5+sin(p.y*22.+col)*.12))*smoothstep(.0,.6,t)*step(.55,h12(vec2(col,8.)))*step(t,.985)); return a; }`}));function T2(e,t){for(let t=0;t<5;t++)Z.set(`decal.ms`+t,()=>{let n=e2(`ms`+t),r=e(`ms`+t,{roughness:.3,emissiveMap:n,emissive:0xffc070});return r.onBeforeRender=()=>{r.emissiveIntensity=d4[t].value*5},r});let n=(t,n,r=512)=>{v2[`_`+t]=[r,r,(e,t)=>Ty(e,t,n)],Z.set(t,()=>e(`_`+t,{roughness:.22,polygonOffset:!1,transparent:!1,alphaTest:0}))};n(`dial.a`,{bg:`#e6dcc4`}),n(`dial.b`,{bg:`#eae4d4`,arabic:!0}),n(`dial.wall`,{bg:`#e6dcc4`,name:`奥 古 斯 特`,sub:`Lamp Street, No. 7`},1024),n(`dial.mirror`,{bg:`#ebe4d2`,arabic:!0,mirror:!0}),n(`dial.cuckoo`,{bg:`#3a2417`,ink:`#dccba6`}),Z.set(`ruby`,()=>_y(new tf({color:9179172,roughness:.08,metalness:0,emissive:3802120,envMapIntensity:2}),{baked:!0,key:`rb`})),Z.set(`hair`,()=>_y(new tf({color:3809557,roughness:.5}),{baked:!0,key:`hr`})),Z.set(`blush`,()=>_y(new tf({color:0xc98f7c,roughness:.6}),{baked:!0,key:`hr`})),Z.set(`bottle`,()=>_y(new tf({color:3820084,roughness:.08,transparent:!0,opacity:.72,envMapIntensity:1.6}),{baked:!0,key:`bt`})),Z.set(`mirror`,()=>new el({color:724240})),Z.set(`shadeglass`,()=>x2(`uniform float uG; vec4 shade(){ vec3 V=normalize(cameraPosition-vWP); vec3 N=normalize(vWN)*(gl_FrontFacing?1.:-1.); float inside=step(vWN.y*0.+dot(vWN,vec3(0.,1.,0.)),-.02); float f=pow(1.-abs(dot(V,N)),3.); vec3 o=vec3(.0035,.0150,.0085)*(1.+1.3*uG)+vec3(.16,.13,.09)*f*.5; float sp=pow(max(0.,dot(reflect(-V,N),normalize(vec3(-.5,.7,.4)))),60.); vec3 i=vec3(1.,.70,.36)*1.7*uG; return vec4(mix(o+sp*.25,i,inside),1.); }`,{side:2,uniforms:{uG:{value:1}}})),Z.set(`lampglass2`,()=>x2(`uniform float uG; vec4 shade(){ vec3 V=normalize(cameraPosition-vWP); float f=pow(1.-abs(dot(V,normalize(vWN))),2.); return vec4(vec3(1.,.62,.28)*(.10+.55*f)*uG+vec3(.03,.035,.04)*f,.10+.45*f); }`,{transparent:!0,depthWrite:!1,side:2,uniforms:{uG:{value:1}}})),Z.set(`emberglow`,()=>x2(`vec4 shade(){ float n=vn(vWP.xy*60.+uTime*.15)*.6+.4*vn(vWP.xy*140.-uTime*.2); float b=.75+.25*sin(uTime*1.7+vWP.x*30.); return vec4(mix(vec3(.35,.03,.003),vec3(1.4,.36,.05),n)*b,1.); }`)),Z.set(`rainglass`,()=>x2(`${t} float lens(vec2 p,out vec2 n){ n=vec2(0.); float a=0.; for(int i=0;i<2;i++){ vec2 q=p*(17.+float(i)*19.); vec2 c=floor(q); vec2 o=h22(c+float(i)*7.)*.6+.2; float r=(.07+.22*h12(c+3.))*step(.60,h12(c+7.)); vec2 d=fract(q)-o; float k=r<.02?0.:smoothstep(r,r*.7,length(d)); if(k>a){ a=k; n=d/max(r,.01); } } return a; }
    vec4 shade(){ vec2 p=vec2(vWP.z+vWP.x,vWP.y); vec2 n; float a=lens(p,n); vec2 s=vec2(p.x*13.,p.y); float col=floor(s.x); float t=fract(s.y*.33+uTime*.045*(.4+h12(vec2(col,1.)))+h12(vec2(col,5.))); float tr=smoothstep(.11,.03,abs(fract(s.x)-.5+sin(p.y*19.+col)*.13))*smoothstep(0.,.7,t)*step(.5,h12(vec2(col,8.)))*step(t,.985);
      float edge=min(min(vUv.x,1.-vUv.x)*1.44,min(vUv.y,1.-vUv.y)); float mist=smoothstep(.22,.0,edge)*.34+.05*fbm2(p*3.); vec3 sky=fogColorAt(vec3(-1.,.25,0.)); vec3 c=sky*(.5+1.6*max(0.,n.y))*a*1.3+vec3(1.,.55,.22)*.30*pow(max(0.,dot(n,normalize(vec2(.7,-.5)))),3.)*a; c+=sky*tr*.8+sky*mist*1.1; return vec4(c,clamp(a*.42+tr*.34+mist,0.,.9)); }`,{transparent:!0,depthWrite:!1,side:2}))}function E2(e){Z.set(`dialglass`,()=>{let t=e2(`dialnum`);return t.colorSpace=``,x2(`uniform sampler2D tN; uniform float uH,uM,uCool,uWarm,uDay; ${e}
    float hand(vec2 p,float a,float l,float w,float s){ vec2 d=vec2(sin(a),cos(a)); float t=dot(p,d), q=abs(dot(p,vec2(d.y,-d.x))); float c=l*.68, r=w*1.6; float bw=mix(w*.55,w*.26,clamp(t/l,0.,1.)); float k=smoothstep(bw+s,bw-s*.4,q)*smoothstep(-l*.20-s,-l*.20+s,t)*smoothstep(l+s,l-s,t+q*2.2); float ring=length(vec2(q,t-c)); k*=smoothstep(r*.62-s,r*.62+s,ring); k=max(k,smoothstep(r+s,r-s,ring)*smoothstep(r*.58-s,r*.58+s,ring)); return max(k,smoothstep(w*1.1+s,w*1.1-s,length(p))); }
    vec4 shade(){ vec2 p=(vUv-.5)*2.; float r=length(p); float cl=fbm2(p*1.6+vec2(uTime*.010,0.)); float mott=.86+.18*fbm2(p*7.)+.10*vn(p*46.);
      vec2 seg=vec2(atan(p.x,p.y)/6.2832*12.,r); float seam=smoothstep(.0,.05,abs(fract(seg.x)-.5)*r*2.);
      vec3 sky=mix(vec3(.070,.115,.180),vec3(.13,.205,.31),smoothstep(-.9,.9,p.y))*(.35+1.35*cl); float moon=exp(-dot(p-vec2(.34,.40),p-vec2(.34,.40))*3.2); sky+=vec3(.42,.52,.62)*moon*(.5+.7*cl);
      vec3 day=mix(vec3(1.05,.62,.36),vec3(.50,.60,.76),smoothstep(-.7,.8,p.y))*.95; sky=mix(sky,day,uDay)*uCool; vec3 warm=vec3(1.,.60,.27)*uWarm*(.9+.35*exp(-r*r*2.4));
      float st=dropsAt(p*2.2); vec3 c=(sky*(1.-st*.22)+warm)*mott*mix(.72,1.,seam)*(1.-.30*smoothstep(.75,1.,r));
      float n=texture2D(tN,vec2(vUv.x,1.-vUv.y)).a; float ln=max(hand(p,uM,.90,.050,.010),hand(p,uH,.60,.068,.012)); c*=1.-.90*n; c*=1.-.86*ln; return vec4(c,1.); }`,{side:2,uniforms:{tN:{value:t},...f4}})}),Z.set(`stained`,()=>x2(`uniform sampler2D t; uniform float uGlass,uDay; vec4 shade(){ vec4 x=texture2D(t,vec2(vUv.x,1.-vUv.y)); if(x.a<.5) discard; float l=.42+.75*exp(-dot((vUv-vec2(.36,.62))*vec2(1.6,1.9),(vUv-vec2(.36,.62))*vec2(1.6,1.9))*1.5)+.25*fbm2(vUv*vec2(3.,5.)+uTime*.012); vec3 c=pow(x.rgb,vec3(1.25))*l*uGlass*mix(vec3(.62,.80,1.05),vec3(1.7,1.35,1.05),uDay); float ed=smoothstep(.02,.0,x.a); return vec4(c+.0015+ed,1.); }`,{side:2,uniforms:{t:{value:e2(`stained`)},...f4}}))}var e4,t4,n4,r4,i4,a4,o4,s4,c4,l4,u4,d4,f4,p4=e((()=>{uy(),w2(),Sy(),e4=`#2a211a`,t4=`#7a2e28`,n4=`#d9b877`,r4=11,i4=()=>(r4=r4*16807%0x7fffffff)/0x7fffffff,a4=(e,t,n,r,i,a={})=>{e.font=`${a.it?`italic `:``}${i}px ${a.f??`"MM Serif","Noto Serif CJK SC","Songti SC","SimSun",serif`}`,e.fillStyle=a.col??e4,e.textAlign=a.al??`center`,e.textBaseline=`middle`,e.fillText(t,n,r,a.w)},o4=(e,t,n,r,i,a=1,o=e4)=>{e.strokeStyle=o,e.lineWidth=a,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()},s4=(e,t,n,r,i,a=`#33291f`)=>{let o=n;for(let n of t)e.save(),e.globalAlpha=.72+i4()*.26,e.translate(o,r+(i4()-.5)*i*.1),e.rotate((i4()-.5)*.07-.02),e.transform(1,0,-.1,1,0,0),a4(e,n,0,0,i*(.95+i4()*.1),{al:`left`,col:a}),e.restore(),o+=i*(n.charCodeAt(0)<256?.54:.98)},c4=(e,t,n,r=`#d8caa6`)=>(i,a,o)=>{Cy(i,a,o,r,1.2),i.globalAlpha=.18;for(let e=o*.2;e<o*.95;e+=t*1.55)o4(i,a*.07,e,a*.93,e,1.5,`#5a6a78`);i.globalAlpha=1,e.forEach((e,n)=>s4(i,e,a*.09,o*.14+n*t*1.55,t)),n&&s4(i,n,a*.6,o*.9,t),i.globalAlpha=.13,o4(i,0,o*.5,a,o*.505,5,`#5d4524`),i.globalAlpha=1},l4=(e,t=.56,n=!1)=>(r,i,a)=>{r.fillStyle=`#5b4526`,r.fillRect(0,0,i,a),r.strokeStyle=`#1a140c`,r.lineWidth=3,r.strokeRect(6,6,i-12,a-12),a4(r,e,i/2,a*.53,a*t,{col:`#140f09`,it:n,w:i*.9})},u4=e=>(t,n,r)=>{t.fillStyle=`#d9d0ba`,t.fillRect(0,0,n,r),t.strokeStyle=e4,t.lineWidth=4,t.strokeRect(7,7,n-14,r-14),a4(t,e,n/2,r*.54,r*.66)},Object.assign(v2,{rug:[1024,1440,(e,t,n)=>{e.fillStyle=`#4a2020`,e.fillRect(0,0,t,n);let r=(r,i,a)=>{e.strokeStyle=i,e.lineWidth=a,e.strokeRect(r,r,t-2*r,n-2*r)};r(20,`#1d2832`,34),r(52,`#a08552`,5),r(92,`#26323a`,62),r(130,`#a08552`,5),r(150,`#6b2c26`,22);for(let r=0;r<26;r++)for(let i of[92,n-92]){let n=100+r*(t-200)/25;e.save(),e.translate(n,i),e.rotate(Math.PI/4),e.fillStyle=r%2?`#8a6f45`:`#7a3a2c`,e.fillRect(-11,-11,22,22),e.restore()}for(let r=1;r<35;r++)for(let i of[92,t-92]){let t=100+r*(n-200)/35;e.save(),e.translate(i,t),e.rotate(Math.PI/4),e.fillStyle=r%2?`#8a6f45`:`#7a3a2c`,e.fillRect(-11,-11,22,22),e.restore()}e.save(),e.translate(t/2,n/2);for(let[t,n]of[[300,`#1f2b34`],[270,`#8a6f45`],[262,`#5a2521`],[190,`#26343c`],[160,`#8a6f45`],[152,`#3a1b1c`]]){e.fillStyle=n,e.beginPath();for(let n=0;n<=96;n++){let r=n/96*Math.PI*2,i=t*(1+.07*Math.cos(r*12));e.lineTo(Math.cos(r)*i,Math.sin(r)*i*1.25)}e.fill()}for(let t=0;t<12;t++){let n=t*Math.PI/6;e.fillStyle=`#a08552`,e.beginPath(),e.ellipse(Math.cos(n)*225,Math.sin(n)*280,9,24,n+Math.PI/2,0,7),e.fill()}wy(e,`star`,0,0,170,`#a08552`),e.restore();for(let[r,i]of[[230,290],[t-230,290],[230,n-290],[t-230,n-290]])wy(e,`moon`,r,i,80,`#7d653f`);for(let r=0;r<6e4;r++)e.globalAlpha=.1,e.fillStyle=i4()>.5?`#000`:`#c9a878`,e.fillRect(i4()*t,i4()*n,2,5);e.globalAlpha=.16;for(let r=0;r<9;r++){let r=t*(.35+i4()*.3),i=i4()*n,a=e.createRadialGradient(r,i,0,r,i,200);a.addColorStop(0,`#9b8a70`),a.addColorStop(1,`rgba(155,138,112,0)`),e.fillStyle=a,e.fillRect(0,0,t,n)}e.globalAlpha=1}],shopsign:[1280,256,(e,t,n)=>{e.clearRect(0,0,t,n),e.save(),e.translate(t,0),e.scale(-1,1);let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#b8904e`),r.addColorStop(.5,`#e0bd78`),r.addColorStop(1,`#8a6a36`),a4(e,`奥古斯特钟表铺`,t/2,n*.4,142,{col:r,w:t*.94}),a4(e,`CLOCKS · WATCHES · REPAIRS`,t/2,n*.82,52,{f:i2,col:r}),e.restore(),e.globalCompositeOperation=`destination-out`;for(let r=0;r<500;r++)e.globalAlpha=i4()*.5,e.beginPath(),e.arc(i4()*t,i4()*n,i4()*3,0,7),e.fill();e.globalAlpha=1,e.globalCompositeOperation=`source-over`}],shopnote:[384,530,c4([`给修钟的人：`,`炉子我添过了。`,`齿轮都在屋里，`,`一枚没有丢。`,`我自己拆的，`,`我知道怎么装回去。`,`只是装不下手。`],36,`奥古斯特`)],wallnote:[384,526,c4([`两根轴之间的`,`距离是死的：`,`一大一小，`,`齿数加起来`,`总是六十。`,`分针走一圈，`,`时针走一格。`],41,`米拉`,`#d3c69f`)],letter:[384,542,c4([`爸爸：`,`南边的医生说，`,`海风对肺有好处。`,`也许一年，`,`也许久一点。`,`你不用送我`,`到车上。`],40,`米拉`,`#cfc6ae`)],frameback:[320,427,(e,t,n)=>{Cy(e,t,n,`#a89068`,1.5),s4(e,`第一次`,t*.2,n*.4,48),s4(e,`看见海`,t*.3,n*.56,48)}],candy:[320,220,(e,t,n)=>{e.fillStyle=`#b8483a`,e.fillRect(0,0,t,n);for(let t=0;t<8;t++)e.fillStyle=t%2?`#d9cba4`:`#b8483a`,e.beginPath(),e.moveTo(t*44-40,0),e.lineTo(t*44+4,0),e.lineTo(t*44+60,n),e.lineTo(t*44+16,n),e.fill();Cy(e,0,0),e.fillStyle=`#e2d6b2`,e.fillRect(t*.2,n*.28,t*.6,n*.44),s4(e,`换牙奖励`,t*.25,n*.42,32),s4(e,`等她长大`,t*.25,n*.6,32)}],ledger:[768,536,(e,t,n)=>{Cy(e,t,n,`#d5c8a6`,1),o4(e,t/2,0,t/2,n,8,`rgba(60,40,20,.35)`),e.globalAlpha=.3;for(let r=90;r<n-20;r+=50)o4(e,24,r,t/2-20,r,1.5,`#5a6a78`),o4(e,t/2+20,r,t-24,r,1.5,`#5a6a78`);e.globalAlpha=1,[`十月三日 上弦`,`十月四日 装箱`,`十月五日 票两张`].forEach((t,n)=>s4(e,t,34,72+n*100,38)),[`十月六日`,`十月七日`,`十月八日`,`十月九日`].forEach((n,r)=>s4(e,n,t/2+34,72+r*100,38))}],drawerlabel:[640,90,(e,t,n)=>{Cy(e,t,n,`#cdbd94`,1),s4(e,`她七岁那年`,t*.28,n*.52,58)}],mirrorplate:[736,96,l4(`只有在镜子里，它才走得对`,.5)],lblmin:[192,96,u4(`分`)],lblhour:[192,96,u4(`时`)],back:[96,96,(e,t,n)=>{e.fillStyle=`#d8d0bb`,e.beginPath(),e.arc(t/2,n/2,t/2,0,7),e.fill(),e.lineWidth=9,e.strokeStyle=e4,e.beginPath(),e.arc(t/2,n/2,25,-2.2,2.6),e.stroke(),e.fillStyle=e4,e.beginPath(),e.moveTo(14,26),e.lineTo(44,14),e.lineTo(40,46),e.fill()}],fwd:[96,96,(e,t,n)=>{e.translate(t,0),e.scale(-1,1),v2.back[2](e,t,n)}],digits:[128,1280,(e,t,n)=>{e.fillStyle=`#d8cfb6`,e.fillRect(0,0,t,n);for(let r=0;r<10;r++)a4(e,String(r),t/2,n-(r+.5)*128+4,108,{f:`Georgia,"Times New Roman",serif`}),o4(e,0,n-r*128,t,n-r*128,2,`#8a7a5c`)}],engrave:[512,512,(e,t,n)=>{e.clearRect(0,0,t,n);let r=`#4a3820`;e.strokeStyle=r,e.lineWidth=3,e.beginPath(),e.arc(t/2,n/2,t*.47,0,7),e.stroke(),e.globalAlpha=.8,a4(e,`给 米 拉`,t/2,n*.42,82,{col:r}),a4(e,`灯街七号`,t/2,n*.62,40,{col:r}),e.globalAlpha=1}],heights:[256,1520,(e,t,n)=>{e.clearRect(0,0,t,n);let r=e=>(1.75-e/100)/.95*n;for(let[n,i]of[[`四岁`,99],[`五岁`,105],[`六岁`,112],[`七岁`,118],[`八岁`,125],[`九岁`,131],[`十岁`,137],[`十七岁`,165]]){let a=r(i);o4(e,0,a,t*.52,a+(i4()-.5)*6,5,`#2b1a10`),o4(e,0,a+4,t*.5,a+4,2,`#e4c79a`),s4(e,n,t*.03,a-24,40,`#2b1a10`),a4(e,String(i),t*.78,a-4,50,{f:`Georgia,serif`,col:`#2b1a10`})}}],bellplate:[1024,128,l4(`铃　绳`,.5)],nutplate:[128,512,(e,t,n)=>{e.fillStyle=`#b9a57c`,e.fillRect(0,0,t,n);for(let r=1;r<=9;r++){let i=n*(r-.5)/9;o4(e,0,i,t*.4,i,4),a4(e,String(r),t*.68,i+2,44,{f:`Georgia,serif`})}}],crayon:[512,384,(e,t,n)=>{Cy(e,t,n,`#d9cfb4`,.8);let r=(t,n,r)=>{for(let i=0;i<3;i++)e.save(),e.translate((i4()-.5)*3,(i4()-.5)*3),e.globalAlpha=.45,e.strokeStyle=t,e.lineWidth=n,e.lineCap=`round`,e.beginPath(),r(),e.stroke(),e.restore()};r(`#39506a`,9,()=>{e.moveTo(80,330),e.lineTo(84,120),e.lineTo(112,60),e.lineTo(140,120),e.lineTo(144,330)}),r(`#c08a30`,7,()=>e.arc(112,160,20,0,7)),r(`#8a3a2c`,8,()=>{e.rect(230,270,90,46),e.rect(330,270,90,46)}),r(`#444`,6,()=>{for(let t of[250,300,350,400])e.moveTo(t+10,326),e.arc(t,326,10,0,7);e.moveTo(200,340),e.lineTo(480,340)}),r(`#3f6a4a`,7,()=>{e.arc(200,262,11,0,7),e.moveTo(200,275),e.lineTo(200,314)}),r(`#b8483a`,7,()=>{e.arc(174,284,8,0,7),e.moveTo(174,294),e.lineTo(174,318),e.moveTo(182,300),e.lineTo(194,294)}),r(`#5f7f9a`,4,()=>{for(let t=0;t<26;t++){let t=170+i4()*320,n=20+i4()*190;e.moveTo(t,n),e.lineTo(t-5,n+18)}})}],keeper1:[384,520,c4([`23:58`,`她在站台上。`,`我从这里看得见`,`那盏灯。`,``,`23:59`,`我本来应该`,`下楼的。`],38,void 0)],keeper2:[384,520,c4([`给修钟的人`,`我没有弄坏它，`,`只是让它`,`等一等。`,`城里每一处`,`停下的地方，`,`我都把零件`,`留在了旁边。`],38,void 0,`#d6caa8`)]});for(let e of[10,12,15,16,20,24,28,32,36,40,45,48,50])v2[`z`+e]=[128,128,(t,n,r)=>{t.fillStyle=`#d9d0ba`,t.beginPath(),t.arc(n/2,r/2,n/2,0,7),t.fill(),t.strokeStyle=e4,t.lineWidth=4,t.beginPath(),t.arc(n/2,r/2,n*.455,0,7),t.stroke(),t.font=`bold 84px Georgia,"Times New Roman","DejaVu Serif",serif`,t.fillStyle=`#1c1510`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(String(e),n/2,r*.54,n*.8)}];[`rain`,`moon`,`bird`,`star`,`boat`].forEach((e,t)=>{v2[`ms`+t]=[256,256,(t,n,r)=>{t.fillStyle=`#16222c`,t.beginPath(),t.arc(n/2,r/2,n/2,0,7),t.fill(),t.strokeStyle=n4,t.lineWidth=7,t.beginPath(),t.arc(n/2,r/2,n*.45,0,7),t.stroke(),wy(t,e,n/2,r/2,n*.66,n4)}],v2[`bell`+t]=[192,256,(t,n,r)=>{t.fillStyle=`#d6ccb2`,t.fillRect(0,0,n,r),t.strokeStyle=e4,t.lineWidth=5,t.strokeRect(11,11,n-22,r-22),wy(t,e,n/2,r/2,n*.72,`#1f2f3c`)}]}),d4=Array.from({length:5},()=>({value:0})),v2.stained=[1024,1859,(e,t,n)=>{let r=77,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=e.createImageData(512,930),o=a.data,s=(e,t,n,r,i)=>{let a=Math.atan2(t-r,e-n);return Math.hypot(e-n,t-r)<i*(.42+.58*Math.abs(Math.cos(a*2))**5)},c=(e,t,n,r,i)=>{let a=(n,r)=>(e-r[0])*(n[1]-r[1])-(n[0]-r[0])*(t-r[1]),o=a(n,r),s=a(r,i),c=a(i,n);return!((o<0||s<0||c<0)&&(o>0||s>0||c>0))},l=(e,t)=>{if(e<26||e>486||t>890)return 7;let n=610+14*Math.sin(e*.021);if(s(e,t,256,138,70))return 2;let r=Math.hypot(e-124,t-352);if(r<58&&Math.hypot(e-150,t-338)>50)return 1;if(r<92)return 8;for(let[n,r,i]of[[372,330,1],[318,402,.62]]){let a=(e-n)/(74*i),o=(t-r)/(34*i);if(Math.abs(a)<1&&o>-Math.sin(Math.abs(a)*2.6)-.05&&o<-Math.sin(Math.abs(a)*2.6)*.55+.34*(1-Math.abs(a)))return 3}return c(e,t,[262,420],[262,622],[150,622])||c(e,t,[276,450],[276,622],[366,622])?4:t>632&&t<684&&e>138+(t-632)*.9&&e<388-(t-632)*.7?5:t>n?((t-n)/46+.35*Math.sin(e*.035+(t/46|0)*1.7))%2<1?6:9:0},u=(e,t,n)=>{let r=.72+i()*.56,a={1:[250,226,150],2:[255,198,84],3:[226,232,226],4:[240,214,160],5:[168,40,34],6:[20,92,104],9:[48,142,132],8:[92,118,176]};if(e===7)return((t+n)/26|0)%3?[168,98,30]:[130,26,34];if(e===0){let e=n/610,t=[[34,34,104],[28,62,142],[54,104,168],[132,112,160]],i=Math.min(2.999,e*3),a=i|0,o=i-a;return t[a].map((e,n)=>Math.min(255,(e+(t[a+1][n]-e)*o)*r))}return a[e].map(e=>Math.min(255,e*(.82+(r-.72)*.5)))},d=Array.from({length:777},()=>[]);for(let e=0;e<37;e++)for(let t=0;t<21;t++)for(let n=0;n<2;n++){if(n&&i()<.55)continue;let r=(t+i())*26,a=(e+i())*26,o=l(r,a);d[e*21+t].push({x:r,y:a,r:o,c:u(o,r,a)})}let f=new Int32Array(476160),p=[{c:[40,60,110]}],m=new Map;for(let e=0;e<930;e++)for(let t=0;t<512;t++){let n=l(t,e),r=t/26|0,i=e/26|0,a=null,o=1e9;for(let s=Math.max(0,i-2);s<=Math.min(36,i+2);s++)for(let i=Math.max(0,r-2);i<=Math.min(20,r+2);i++)for(let r of d[s*21+i]){if(r.r!==n)continue;let i=(r.x-t)**2+(r.y-e)**2*(n===6||n===9?3:1);i<o&&(o=i,a=r)}a||=d.flat().find(e=>e.r===n)??{c:u(n,t,e)};let s=m.get(a);s||(s=p.length,p.push(a),m.set(a,s)),f[e*512+t]=s}let h=(e,t)=>{let n=Math.atan2(t-802,e-416);return Math.hypot(e-416,(t-802)*.92)<92*(1+.2*Math.sin(n*5+1)+.13*Math.sin(n*11)+.08*Math.sin(n*17+2))};for(let e=0;e<930;e++)for(let t=0;t<512;t++){let n=(e*512+t)*4,r=f[e*512+t],a=0;for(let[n,i]of[[1,0],[0,1],[2,0],[0,2],[-1,0],[0,-1]]){let o=t+n,s=e+i;o>=0&&s>=0&&o<512&&s<930&&f[s*512+o]!==r&&a++}let s=a?.02:.8+.2*Math.sin(t*.33+r)*Math.sin(e*.11+r*2)+(i()-.5)*.1,c=p[r].c;o[n]=c[0]*s,o[n+1]=c[1]*s,o[n+2]=c[2]*s,o[n+3]=h(t,e)?0:255}let g=document.createElement(`canvas`);g.width=512,g.height=930,g.getContext(`2d`).putImageData(a,0,0),e.clearRect(0,0,t,n),e.imageSmoothingQuality=`high`,e.drawImage(g,0,0,t,n)}],v2.dialnum=[2048,2048,(e,t)=>{e.clearRect(0,0,t,t),e.translate(t/2,t/2);let n=t/2;e.strokeStyle=e.fillStyle=`#000`;for(let[t,r]of[[.985,10],[.905,5],[.66,5]])e.lineWidth=r,e.beginPath(),e.arc(0,0,n*t,0,7),e.stroke();for(let t=0;t<60;t++)e.save(),e.rotate(t*Math.PI/30),e.fillRect(t%5?-4:-11,-n*.985,t%5?8:22,n*.08),e.restore();[`XII`,`I`,`II`,`III`,`IIII`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((t,r)=>{e.save(),e.rotate(r*Math.PI/6),e.translate(0,-n*.785),r>3&&r<9&&e.rotate(0),e.scale(.78,1.12),a4(e,t,0,0,n*.215,{f:`Georgia,"Times New Roman","DejaVu Serif",serif`,col:`#000`}),e.restore()});for(let t=0;t<12;t++)e.save(),e.rotate(t*Math.PI/6+Math.PI/12),wy(e,`star`,0,-n*.6,n*.06,`#000`),e.restore()}],v2.fold=[128,128,(e,t,n)=>{Cy(e,t,n,`#cdbb92`,1),e.fillStyle=t4,e.fillRect(0,n*.1,t,8),a4(e,`15`,t/2,n*.56,62,{f:`Georgia,serif`,col:t4})}],f4={uH:{value:0},uM:{value:0},uCool:{value:1},uWarm:{value:0},uGlass:{value:1},uDay:{value:0}}})),m4,h4,g4,_4,v4,y4,b4,x4,S4,n=e((()=>{uy(),Sy(),hy(),m4={low:{px:.8,msaa:2,refl:0,ao:0,vol:0,rain:2600,splash:260,shadow:1024,paint:0,aniso:2,half:!0,maxPR:1},medium:{px:1,msaa:2,refl:.35,ao:6,vol:10,rain:6e3,splash:700,shadow:1536,paint:0,aniso:4,half:!1,maxPR:1.25},high:{px:1,msaa:4,refl:.5,ao:9,vol:18,rain:11e3,splash:1300,shadow:2048,paint:0,aniso:8,half:!1,maxPR:1.5},ultra:{px:1,msaa:4,refl:.75,ao:14,vol:28,rain:17e3,splash:2e3,shadow:4096,paint:1,aniso:16,half:!1,maxPR:2}},h4=2,g4=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,_4=(e,t,n={})=>new ra(Math.max(1,e|0),Math.max(1,t|0),{type:vt,depthBuffer:!1,magFilter:B,minFilter:B,...n}),v4=class{canvas;r;scene=new go;cam=new gp(42,16/9,.03,900);q=`high`;P=m4.high;W=1;H=1;scale=1;dyn=!0;renderScale=1;rt;half;halfB;pyr=[];refl=null;quad;fsScene=new go;fsCam=new xp(-1,1,1,-1,0,1);mAO;mBlur;mDown;mUp;mOut;rainRT=_4(1024,1024,{depthBuffer:!0,minFilter:z,magFilter:z});rainMat;keyRT=_4(1024,1024,{depthBuffer:!0,minFilter:z,magFilter:z});keyCam=new gp(50,1,.1,80);reflCam=new gp;reflectY=null;white;air=[];fade=1;focus=0;focusAmt=0;time=0;overlay=null;overlayDim=0;mirrors=[];stats={fps:0,ms:0,calls:0,tris:0,samples:[]};constructor(e){this.canvas=e,this.r=new ly({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!0}),this.r.toneMapping=0,this.r.outputColorSpace=ei,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=1,this.r.shadowMap.autoUpdate=!1,this.r.info.autoReset=!1,this.quad=new vl(new xd(2,2)),this.quad.frustumCulled=!1,this.fsScene.add(this.quad),this.white=new ru(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0;let t=(e,t,n={})=>new Ed({vertexShader:g4,fragmentShader:`varying vec2 vUv;
`+e,uniforms:t,defines:n,depthTest:!1,depthWrite:!1});this.mAO=t(b4,{tD:{value:null},uInvP:{value:new K},uInvV:{value:new K},uP:{value:new K},uCam:{value:new H},uRes:{value:new V},uLP:{value:Array.from({length:10},()=>new H)},uLC:{value:Array.from({length:10},()=>new H)},uLN:{value:0},uAir:{value:.02},uKeyM:{value:new K},uKeyT:{value:this.keyRT.texture},uKeyC:{value:new q(0,0,0)},uKeyP:{value:new H},uKeyD:{value:new H},uCookie:{value:this.white},uKeyFar:{value:60},uTime:X.uTime,uAoR:{value:.55}},{AO_N:9,VOL_N:18}),this.mBlur=t(x4,{t:{value:null},tD:{value:null},uD:{value:new V},uNF:{value:new V}}),this.mDown=t(`uniform sampler2D t; uniform vec2 px; uniform float first; void main(){ vec3 a=texture2D(t,vUv+px*vec2(-1,-1)).rgb,b=texture2D(t,vUv+px*vec2(1,-1)).rgb,c=texture2D(t,vUv+px*vec2(-1,1)).rgb,d=texture2D(t,vUv+px).rgb,e=texture2D(t,vUv).rgb;
      if(first>.5){ a=clamp(a,0.,400.); b=clamp(b,0.,400.); c=clamp(c,0.,400.); d=clamp(d,0.,400.); e=clamp(e,0.,400.); a/=1.+max(a.r,max(a.g,a.b))*.25; b/=1.+max(b.r,max(b.g,b.b))*.25; c/=1.+max(c.r,max(c.g,c.b))*.25; d/=1.+max(d.r,max(d.g,d.b))*.25; e/=1.+max(e.r,max(e.g,e.b))*.25; }
      gl_FragColor=vec4((a+b+c+d)*.2+e*.2,1.); }`,{t:{value:null},px:{value:new V},first:{value:0}}),this.mUp=t(`uniform sampler2D t,t2; uniform vec2 px; uniform float k; void main(){ vec3 s=vec3(0.); for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){ float w=(2.-abs(float(x)))*(2.-abs(float(y)))/16.; s+=texture2D(t,vUv+px*vec2(x,y)).rgb*w; } gl_FragColor=vec4(mix(texture2D(t2,vUv).rgb,s,k),1.); }`,{t:{value:null},t2:{value:null},px:{value:new V},k:{value:.5}}),this.mOut=t(S4,{tC:{value:null},tD:{value:null},tA:{value:null},tB:{value:null},tB1:{value:null},tB2:{value:null},uRes:{value:new V},uNF:{value:new V(.03,900)},uExp:{value:1},uBloom:{value:.06},uTime:X.uTime,uFade:{value:1},uDim:{value:0},uSh:{value:new q},uHi:{value:new q},uSat:{value:1},uVig:{value:.3},uCon:{value:1},uFocus:{value:new V},uPaint:{value:0},uAoK:{value:1}}),this.rainMat=new Ed({vertexShader:`varying float vY; void main(){ vec4 p=vec4(position,1.);
      #ifdef USE_INSTANCING
        p=instanceMatrix*p;
      #endif
      vec4 w=modelMatrix*p; vY=w.y; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying float vY; uniform float uTop,uRange; void main(){ gl_FragColor=vec4(clamp((uTop-vY)/uRange,0.,1.),0.,0.,1.); }`,uniforms:{uTop:{value:30},uRange:{value:60}},side:2}),X.uRainMap.value=this.rainRT.texture,this.cam.layers.enable(1),this.cam.layers.enable(h4),this.setQuality(`high`)}setQuality(e){this.q=e,this.P=m4[e],this.mAO.defines.AO_N=this.P.ao,this.mAO.defines.VOL_N=this.P.vol,this.mAO.needsUpdate=!0,this.mOut.uniforms.uPaint.value=this.P.paint,this.renderScale=1,this.resize(!0)}resize(e=!1){let t=Math.min(devicePixelRatio||1,this.P.maxPR),n=innerWidth,r=innerHeight,i=Math.max(2,Math.round(n*t)),a=Math.max(2,Math.round(r*t)),o=this.P.px*this.renderScale,s=Math.max(2,Math.round(i*o)),c=Math.max(2,Math.round(a*o));if(e||this.W!==s||this.H!==c||this.canvas.width!==i||this.canvas.height!==a){this.r.setPixelRatio(1),this.r.setSize(i,a,!1),this.W=s,this.H=c,this.cam.aspect=i/a,this.cam.updateProjectionMatrix();for(let e of[this.rt,this.half,this.halfB,this.refl,...this.pyr])e?.dispose();this.rt=new ra(s,c,{type:vt,samples:this.P.msaa,depthTexture:new gd(s,c,gt),minFilter:B,magFilter:B}),this.half=_4(s/2,c/2),this.halfB=_4(s/2,c/2),this.pyr=[];for(let e=1,t=s/2,n=c/2;e<=6&&t>6&&n>6;e++,t/=2,n/=2)this.pyr.push(_4(t,n));this.refl=this.P.refl?_4(s*this.P.refl,c*this.P.refl,{depthBuffer:!0,generateMipmaps:!0,minFilter:ut}):null,X.uRefl.value=this.refl?.texture??null,X.uReflOn.value=0}}setLook(e){let t=e=>new q(e),n=this.mOut.uniforms;n.uExp.value=e.exposure,X.uFogLow.value.copy(t(e.low)),X.uFogHigh.value.copy(t(e.high)),X.uFogGlow.value.copy(t(e.glow)),X.uFogP.value.set(...e.fog),X.uGlowDir.value.set(...e.glowDir).normalize(),X.uSkyI.value.copy(t(e.sky[0])).multiplyScalar(e.sky[1]),X.uLampI.value.copy(t(e.lamp[0])).multiplyScalar(e.lamp[1]),X.uGlowI.value.copy(t(e.warm[0])).multiplyScalar(e.warm[1]),n.uSh.value.copy(t(e.shadowTint)),n.uHi.value.copy(t(e.lightTint)),n.uSat.value=e.sat,n.uBloom.value=e.bloom,n.uVig.value=e.vig,n.uCon.value=e.contrast,this.scene.environmentIntensity=e.env,this.mAO.uniforms.uAir.value=e.air}makeEnv(e,t){let n=new go,r=new Sd(40,48,32),i=r.attributes.position.count,a=new Float32Array(i*3),o=new H;for(let t=0;t<i;t++){o.fromBufferAttribute(r.attributes.position,t).normalize();let n=e(o);a.set([n.r,n.g,n.b],t*3)}r.setAttribute(`color`,new Ss(a,3)),n.add(new vl(r,new el({vertexColors:!0,side:1})));for(let e of t){let t=new vl(new xd(e.s,e.s),new el({color:new q(e.c).multiplyScalar(e.i),side:2}));t.position.set(...e.d).normalize().multiplyScalar(20),t.lookAt(0,0,0),n.add(t)}let s=new g0(this.r),c=s.fromScene(n,.02,.1,100);s.dispose(),n.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())}),this.envRT?.dispose(),this.envRT=c,this.scene.environment=c.texture}envRT=null;bakeRainMap(e,t,n,r,i,a=()=>!1){let o=new xp(-n,n,n,-n,0,i);return o.position.set(e,r,t),o.up.set(0,0,-1),o.lookAt(e,r-1,t),o.updateMatrixWorld(),this.rainMat.uniforms.uTop.value=r,this.rainMat.uniforms.uRange.value=i,X.uRainBox.value.set(e,t,n,r),X.uRainRange.value=i,this.depthPass(o,this.rainRT,this.rainMat,a),this}depthPass(e,t,n,r){let i=[];this.scene.traverse(e=>{e.visible&&(r(e)||e.layers.isEnabled(1)&&!e.layers.isEnabled(0)||e.isPoints)&&(i.push(e),e.visible=!1)});let a=X.uRainMap.value;X.uRainMap.value=this.white;let o=this.scene.background;this.scene.background=null,this.scene.overrideMaterial=n;let s=new q;this.r.getClearColor(s);let c=this.r.getClearAlpha();this.r.setClearColor(0xffffff,1),this.r.setRenderTarget(t),this.r.clear(),this.r.render(this.scene,e),this.r.setRenderTarget(null),this.r.setClearColor(s,c),this.scene.overrideMaterial=null,this.scene.background=o,X.uRainMap.value=a,i.forEach(e=>e.visible=!0)}setKey(e,t,n,r,i,a,o=()=>!1){let s=this.keyCam;s.position.copy(e),s.fov=n,s.far=r,s.near=.2,s.aspect=1,s.up.set(0,1,0),s.lookAt(t),s.updateProjectionMatrix(),s.updateMatrixWorld();let c=y4;c.uniforms.uO.value.copy(e),c.uniforms.uF.value=r,this.depthPass(s,this.keyRT,c,o);let l=this.mAO.uniforms;l.uKeyM.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),l.uKeyC.value.copy(i),l.uKeyP.value.copy(e),l.uKeyFar.value=r,l.uCookie.value=a??this.white}setKeyColor(e){this.mAO.uniforms.uKeyC.value.copy(e)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.fsScene,this.fsCam)}renderReflection(e){let t=this.refl,n=this.cam,r=this.reflCam,i=new H().setFromMatrixPosition(n.matrixWorld);if(i.y<=e+.02){X.uReflOn.value=0;return}let a=new H(0,0,-1).transformDirection(n.matrixWorld),o=new H(0,1,0).transformDirection(n.matrixWorld);r.position.set(i.x,2*e-i.y,i.z),r.up.set(o.x,-o.y,o.z).negate();let s=new H(r.position.x+a.x,r.position.y-a.y,r.position.z+a.z);r.lookAt(s),r.projectionMatrix.copy(n.projectionMatrix),r.far=n.far,r.updateMatrixWorld(),X.uReflM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let c=new yc(new H(0,1,0),-e-.015).applyMatrix4(r.matrixWorldInverse),l=new G(c.normal.x,c.normal.y,c.normal.z,c.constant),u=r.projectionMatrix.elements,d=new G((Math.sign(l.x)+u[8])/u[0],(Math.sign(l.y)+u[9])/u[5],-1,(1+u[10])/u[14]);l.multiplyScalar(2/l.dot(d)),u[2]=l.x,u[6]=l.y,u[10]=l.z+1,u[14]=l.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert(),X.uReflOn.value=0,X.uRefl.value=this.white,this.r.setRenderTarget(t),this.r.clear(),this.r.render(this.scene,r),X.uRefl.value=t.texture,X.uReflOn.value=1}render(){let e=this.r,t=this.cam;e.info.reset(),this.resize(),t.updateMatrixWorld(),X.uTime.value=this.time,this.refl&&this.reflectY!==null?(X.uReflY.value=this.reflectY,this.renderReflection(this.reflectY)):X.uReflOn.value=0;for(let n of this.mirrors)n.render(e,this.scene,t);e.setRenderTarget(this.rt),e.clear(),e.render(this.scene,t);let n=this.mAO.uniforms;n.tD.value=this.rt.depthTexture,n.uInvP.value.copy(t.projectionMatrixInverse),n.uP.value.copy(t.projectionMatrix),n.uInvV.value.copy(t.matrixWorld),n.uCam.value.setFromMatrixPosition(t.matrixWorld),n.uRes.value.set(this.half.width,this.half.height);let r=this.air.slice(0,10);n.uLN.value=r.length,r.forEach((e,t)=>{n.uLP.value[t].copy(e.p),n.uLC.value[t].set(e.c.r,e.c.g,e.c.b)}),this.pass(this.mAO,this.half);let i=this.mBlur.uniforms;i.tD.value=this.rt.depthTexture,i.uNF.value.set(t.near,t.far),i.t.value=this.half.texture,i.uD.value.set(1/this.half.width,0),this.pass(this.mBlur,this.halfB),i.t.value=this.halfB.texture,i.uD.value.set(0,1/this.half.height),this.pass(this.mBlur,this.half);let a=this.rt.texture,o=this.W,s=this.H,c=this.mDown.uniforms;this.pyr.forEach((e,t)=>{c.t.value=a,c.px.value.set(1/o,1/s),c.first.value=+!t,this.pass(this.mDown,e),a=e.texture,o=e.width,s=e.height});let l=this.mOut.uniforms,u=this.pyr.length;l.tB1.value=this.pyr[0]?.texture,l.tB2.value=this.pyr[1]?.texture;let d=this.mUp.uniforms;for(let e=u-2;e>=2;e--){let t=this.pyr[e+1],n=this.pyr[e],r=this.tmps[e]??=_4(n.width,n.height);(r.width!==n.width||r.height!==n.height)&&r.setSize(n.width,n.height),d.t.value=t.texture,d.t2.value=n.texture,d.px.value.set(1/t.width,1/t.height),d.k.value=.55,this.pass(this.mUp,r),this.pyr[e]=r,this.tmps[e]=n}if(l.tC.value=this.rt.texture,l.tD.value=this.rt.depthTexture,l.tA.value=this.half.texture,l.tB.value=this.pyr[Math.min(2,u-1)].texture,l.uRes.value.set(this.W,this.H),l.uNF.value.set(t.near,t.far),l.uFade.value=this.fade,l.uDim.value=this.overlayDim,l.uFocus.value.set(this.focus,this.focusAmt),l.uAoK.value=+!!this.P.ao,this.pass(this.mOut,null),this.overlay){let t=e.outputColorSpace,n=e.toneMapping;e.outputColorSpace=Er,e.toneMapping=6,e.toneMappingExposure=1.5,e.autoClear=!1,e.clearDepth(),this.overlay.cam.aspect=this.canvas.width/this.canvas.height,this.overlay.cam.updateProjectionMatrix(),e.render(this.overlay.scene,this.overlay.cam),e.autoClear=!0,e.outputColorSpace=t,e.toneMapping=n}this.stats.calls=e.info.render.calls,this.stats.tris=e.info.render.triangles}tmps=[];acc=0;cnt=0;adapt(e,t){if(this.stats.ms=this.stats.ms?this.stats.ms*.92+e*.08:e,this.stats.fps=1e3/this.stats.ms,!this.dyn||e>400||(this.acc+=e,++this.cnt<50))return;let n=this.acc/this.cnt;this.acc=this.cnt=0;let r=1e3/t;n>r*1.18&&this.renderScale>.55?this.renderScale=Math.max(.55,this.renderScale-.1):n<r*1.03&&this.renderScale<1?++this.good>8&&(this.renderScale=Math.min(1,this.renderScale+.05),this.good=0):this.good=0}good=0},y4=new Ed({vertexShader:`varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW; uniform vec3 uO; uniform float uF; void main(){ gl_FragColor=vec4(distance(vW,uO)/uF,0.,0.,1.); }`,uniforms:{uO:{value:new H},uF:{value:60}},side:2}),b4=`
uniform sampler2D tD,uKeyT,uCookie; uniform mat4 uInvP,uInvV,uP,uKeyM; uniform vec3 uCam,uKeyP,uKeyC; uniform vec2 uRes; uniform vec3 uLP[10]; uniform vec3 uLC[10]; uniform int uLN; uniform float uAir,uKeyFar,uTime,uAoR;
${dy}
vec3 vp(vec2 uv){ vec4 p=uInvP*vec4(uv*2.-1.,texture2D(tD,uv).r*2.-1.,1.); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){
  float dz=texture2D(tD,vUv).r; vec3 P=vp(vUv); float ao=1.; float jit=ign(gl_FragCoord.xy);
  #if AO_N > 0
  if(dz<.99999){
    vec2 e=1./uRes; vec3 dx=vp(vUv+vec2(e.x,0.))-P, dx2=P-vp(vUv-vec2(e.x,0.)); vec3 dy=vp(vUv+vec2(0.,e.y))-P, dy2=P-vp(vUv-vec2(0.,e.y));
    dx=abs(dx.z)<abs(dx2.z)?dx:dx2; dy=abs(dy.z)<abs(dy2.z)?dy:dy2; vec3 N=normalize(cross(dx,dy)); float R=uAoR*clamp(-P.z*.22,.02,2.2); float s=0.;
    float rp=min(R*uP[1][1]*.5/-P.z,.22);
    for(int i=0;i<AO_N;i++){ float fi=(float(i)+jit)/float(AO_N); float a=fi*float(AO_N)*2.399963+jit*6.2831; vec2 o=vec2(cos(a),sin(a))*sqrt(fi)*rp; o.x*=uRes.y/uRes.x; vec3 q=vp(vUv+o)-P; float d2=dot(q,q); s+=max(dot(q,N)-.012*-P.z*.12-.004,0.)/(d2+.0004+R*R*.02)*smoothstep(R*R,0.,d2)*R; }
    ao=clamp(1.-s*2.1/float(AO_N),0.,1.);
  }
  #endif
  vec3 W=(uInvV*vec4(P,1.)).xyz; vec3 d=W-uCam; float T=min(length(d),260.); d=normalize(d); vec3 sc=vec3(0.);
  for(int i=0;i<10;i++){ if(i>=uLN) break; vec3 q=uCam-uLP[i]; float b=dot(d,q); float s=inversesqrt(max(dot(q,q)-b*b,.012)); sc+=uLC[i]*s*(atan((T+b)*s)-atan(b*s)); }
  sc*=uAir;
  #if VOL_N > 0
  if(uKeyC.r+uKeyC.g+uKeyC.b>0.){
    float Tm=min(T,uKeyFar); vec3 acc=vec3(0.); float st=Tm/float(VOL_N);
    for(int i=0;i<VOL_N;i++){ vec3 p=uCam+d*st*(float(i)+jit); vec4 k=uKeyM*vec4(p,1.); if(k.w<=0.) continue; vec2 kuv=k.xy/k.w*.5+.5; if(kuv.x<0.||kuv.y<0.||kuv.x>1.||kuv.y>1.) continue;
      float r=distance(p,uKeyP)/uKeyFar; float vis=step(r,texture2D(uKeyT,kuv).r+.004); if(vis<.5) continue; float dn=.6+.8*vn(p.xz*.7+p.y*.5+uTime*.07); acc+=texture2D(uCookie,kuv).rgb*dn/(1.+r*r*3.); }
    sc+=acc*uKeyC*st;
  }
  #endif
  gl_FragColor=vec4(sc,ao);
}`,x4=`uniform sampler2D t,tD; uniform vec2 uD,uNF; float lz(float z){ return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x)); }
void main(){ float c=lz(texture2D(tD,vUv).r); vec4 s=vec4(0.); float w=0.; for(int i=-3;i<=3;i++){ vec2 u=vUv+uD*float(i)*1.4; float z=lz(texture2D(tD,u).r); float k=exp(-float(i*i)*.16)*exp(-abs(z-c)*14./(c+.2)); s+=texture2D(t,u)*k; w+=k; } gl_FragColor=s/w; }`,S4=`
uniform sampler2D tC,tD,tA,tB,tB1,tB2; uniform vec2 uRes,uNF,uFocus; uniform float uExp,uBloom,uTime,uFade,uDim,uSat,uVig,uCon,uPaint,uAoK; uniform vec3 uSh,uHi;
${dy}
float lz(float z){ return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x)); }
vec3 agx(vec3 v){
  const mat3 I=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);
  v=I*max(v,0.); v=clamp((log2(max(v,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);
  vec3 x2=v*v,x4=x2*x2; return 15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232;
}
vec3 agxOut(vec3 v){ const mat3 O=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116); return clamp(O*v,0.,1.); }
vec3 scene(vec2 u){ return texture2D(tC,u).rgb; }
/* 四象限 Kuwahara：只用于高画质下的远景与背景，留下笔触感 */
vec3 kuwa(vec2 u,float r){ vec2 e=r/uRes; vec3 best=vec3(0.); float mv=1e9; for(int q=0;q<4;q++){ vec2 s=vec2(q==0||q==2?-1.:1.,q<2?-1.:1.); vec3 m=vec3(0.),m2=vec3(0.); for(int x=0;x<3;x++)for(int y=0;y<3;y++){ vec3 c=min(scene(u+s*vec2(x,y)*e),vec3(8.)); m+=c; m2+=c*c; } m/=9.; m2=abs(m2/9.-m*m); float v=m2.r+m2.g+m2.b; if(v<mv){ mv=v; best=m; } } return best; }
void main(){
  float z=lz(texture2D(tD,vUv).r); vec3 c=scene(vUv);
  if(uPaint>.5){ float k=smoothstep(12.,70.,z)*.75+.12; c=mix(c,kuwa(vUv,1.25),k); }
  if(uFocus.y>0.){ float coc=clamp(abs(z-uFocus.x)/max(z,.05)*uFocus.y,0.,1.); vec3 b1=texture2D(tB1,vUv).rgb,b2=texture2D(tB2,vUv).rgb; c=mix(c,mix(b1,b2,smoothstep(.35,1.,coc)),smoothstep(.06,.5,coc)); }
  vec4 a=texture2D(tA,vUv); float L=dot(c,vec3(.3,.6,.1)); c*=mix(1.,mix(a.a,1.,smoothstep(.25,2.,L*uExp)),uAoK*.92);
  c+=a.rgb; c=mix(c,texture2D(tB,vUv).rgb+a.rgb*.6,uBloom);
  vec2 v=vUv-.5; float vg=1.-uVig*smoothstep(.12,.62,dot(v,v)*1.35); c*=vg*uExp;
  c=agx(c); c=(c-.5)*uCon+.5; float l=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,c*uSh*2.,(1.-smoothstep(.0,.55,l))*.55); c=mix(c,c*uHi*2.,smoothstep(.35,.95,l)*.5); c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,uSat); c=agxOut(c);
  float g=h12(gl_FragCoord.xy+fract(uTime*7.31)*311.)-.5; float fib=fbm2(gl_FragCoord.xy*vec2(.31,.11))-.5; c+=(g*.020+fib*.012)*(1.-l*.6);
  c*=uFade; c=mix(c,c*vec3(.16,.17,.20),uDim); gl_FragColor=vec4(c,1.);
}`}));p4(),n(),uy();var w4=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,T4=class{pos=new H;tgt=new H(0,0,-1);fov=42;view={p:[0,0,0],l:[0,0,-1]};moving=!1;mx=0;my=0;sx=0;sy=0;yaw=0;pitch=0;vy=0;vp=0;reduce=!1;job=null;shake=0;cam;constructor(e){this.cam=e}cut(e){this.view=e,this.pos.set(...e.p),this.tgt.set(...e.l),this.fov=e.fov??42,this.yaw=this.pitch=this.vy=this.vp=0,this.job?.ok(),this.job=null,this.moving=!1}go(e,t,n=!1){this.job?.ok();let r=new H(...e.p),i=this.pos.distanceTo(r);return this.view=e,this.moving=!0,new Promise(a=>{this.job={t:0,d:t??(this.reduce?.45:Math.min(3.2,1.05+i*.13)),a:this.pos.clone(),b:r,la:this.tgt.clone(),lb:new H(...e.l),fa:this.fov,fb:e.fov??42,ya:this.vy,pa:this.vp,ok:a,lin:n},this.yaw=this.pitch=0})}drag(e,t){let[n,r]=this.view.look??[.22,.12];this.yaw=hi.clamp(this.yaw+e,-n,n),this.pitch=hi.clamp(this.pitch+t,-r,r)}update(e,t){let n=this.job;if(n){n.t+=e;let t=Math.min(1,n.t/n.d),r=n.lin?t:w4(t);this.pos.lerpVectors(n.a,n.b,r),!n.lin&&!this.reduce&&(this.pos.y+=Math.sin(Math.PI*r)*Math.min(.05,n.a.distanceTo(n.b)*.01)),this.tgt.lerpVectors(n.la,n.lb,w4(Math.min(1,t*1.08))),this.fov=hi.lerp(n.fa,n.fb,r),t>=1&&(this.job=null,this.moving=!1,n.ok())}let r=1-Math.exp(-e*3.2);this.sx+=(this.mx-this.sx)*r,this.sy+=(this.my-this.sy)*r,this.vy+=(this.yaw-this.vy)*(1-Math.exp(-e*7)),this.vp+=(this.pitch-this.vp)*(1-Math.exp(-e*7));let i=this.cam,a=this.pos.distanceTo(this.tgt),o=(this.reduce?0:this.view.sway??1)*Math.min(1,a*.4);i.position.copy(this.pos);let s=+!this.reduce,c=this.tgt.clone().sub(this.pos).normalize(),l=new H().crossVectors(c,i.up.set(0,1,0)).normalize();i.position.addScaledVector(l,(this.sx*.045*s+Math.sin(t*.31)*.01)*o).add(new H(0,(-this.sy*.025*s+Math.sin(t*.47+1)*.008)*o,0)),this.shake>0&&(i.position.x+=(Math.sin(t*61)+Math.sin(t*37))*.004*this.shake,i.position.y+=Math.sin(t*53)*.005*this.shake,this.shake=Math.max(0,this.shake-e*.8)),i.lookAt(this.tgt),i.rotateY(-this.vy-this.sx*.03*s),i.rotateX(-this.vp-this.sy*.02*s),i.rotateZ(Math.sin(t*.23)*.0016*s);let u=i.aspect,d=this.fov;u<1.45&&(d=hi.radToDeg(2*Math.atan(Math.tan(hi.degToRad(d)/2)*Math.min(2.1,1.45/u)))),Math.abs(i.fov-d)>.001&&(i.fov=d,i.updateProjectionMatrix())}};function E4(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var e3,t3=e((()=>{uy(),e3=new Float64Array(1),new Int32Array(e3.buffer)}));function n3(e){let t=new Map,n=new Map,r=e.clone();return r3(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function r3(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)r3(e.children[r],t.children[r],n)}var i3=e((()=>{}));function a3(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function o3(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}function s3(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new tf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function c3(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function l3(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function u3(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function d3(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function f3(e){let t,n=e.extensions&&e.extensions[$.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+p3(n.attributes):e.indices+`:`+p3(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+p3(e.targets[n]);return t}function p3(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function m3(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function h3(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}function g3(e,t,n){let r=t.attributes,i=new is;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new H(t[0],t[1],t[2]),new H(a[0],a[1],a[2])),e.normalized){let t=m3(S6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new H,t=new H;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=m3(S6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new nc;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function _3(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=E6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return W.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${W.workingColorSpace}" not supported.`),l3(e,t),g3(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:u3(e,t.targets,n)})}var v3,$,y3,b3,x3,S3,C3,w3,T3,E3,e6,t6,n6,r6,i6,a6,o6,s6,c6,l6,u6,d6,f6,p6,m6,h6,g6,_6,v6,y6,b6,x6,S6,C6,w6,T6,E6,eb,tb,nb,rb,ib,ab=e((()=>{uy(),t3(),i3(),v3=class extends Cf{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new S3(e)}),this.register(function(e){return new C3(e)}),this.register(function(e){return new w3(e)}),this.register(function(e){return new o6(e)}),this.register(function(e){return new s6(e)}),this.register(function(e){return new c6(e)}),this.register(function(e){return new E3(e)}),this.register(function(e){return new e6(e)}),this.register(function(e){return new t6(e)}),this.register(function(e){return new n6(e)}),this.register(function(e){return new x3(e)}),this.register(function(e){return new r6(e)}),this.register(function(e){return new T3(e)}),this.register(function(e){return new a6(e)}),this.register(function(e){return new i6(e)}),this.register(function(e){return new y3(e)}),this.register(function(e){return new l6(e,$.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new l6(e,$.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new u6(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=wp.extractUrlBase(e);a=wp.resolveURL(t,this.path)}else a=wp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Ef(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===d6){try{a[$.KHR_BINARY_GLTF]=new m6(e)}catch(e){r&&r(e);return}i=JSON.parse(a[$.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new ib(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case $.KHR_MATERIALS_UNLIT:a[t]=new b3;break;case $.KHR_DRACO_MESH_COMPRESSION:a[t]=new h6(i,this.dracoLoader);break;case $.KHR_TEXTURE_TRANSFORM:a[t]=new g6;break;case $.KHR_MESH_QUANTIZATION:a[t]=new _6;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}},$={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},y3=class{constructor(e){this.parser=e,this.name=$.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new q(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ei);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new Cp(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new bp(s),o.distance=c;break;case`spot`:o=new vp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),l3(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},b3=class{constructor(){this.name=$.KHR_MATERIALS_UNLIT}getMaterialType(){return el}extendParams(e,t,n){let r=[];e.color=new q(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ei),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Er))}return Promise.all(r)}},x3=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},S3=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new V(e,e)}return Promise.all(r)}},C3=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},w3=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_DISPERSION}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},T3=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},E3=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SHEEN}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ei)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Er)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},e6=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},t6=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_VOLUME}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new q().setRGB(i[0],i[1],i[2],ei),Promise.all(r)}},n6=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_IOR}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},r6=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_SPECULAR}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new q().setRGB(i[0],i[1],i[2],ei),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Er)),Promise.all(r)}},i6=class{constructor(e){this.parser=e,this.name=$.EXT_MATERIALS_BUMP}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},a6=class{constructor(e){this.parser=e,this.name=$.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return o3(this.parser,e,this.name)===null?null:nf}extendMaterialParams(e,t){let n=o3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},o6=class{constructor(e){this.parser=e,this.name=$.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},s6=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},c6=class{constructor(e){this.parser=e,this.name=$.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},l6=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},u6=class{constructor(e){this.name=$.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==x6.TRIANGLES&&e.mode!==x6.TRIANGLE_STRIP&&e.mode!==x6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new K,n=new H,a=new gi,s=new H(1,1,1),c=new hu(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new su(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new fc,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new su(t.array,t.itemSize,t.normalized))}so.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},d6=`glTF`,f6=12,p6={JSON:0x4e4f534a,BIN:5130562},m6=class{constructor(e){this.name=$.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,f6),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==d6)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-f6,i=new DataView(e,f6),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===p6.JSON){let r=new Uint8Array(e,f6+a,t);this.content=n.decode(r)}else if(r===p6.BIN){let n=f6+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},h6=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=$.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=E6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=E6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=S6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ei,n)})})}},g6=class{constructor(){this.name=$.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},_6=class{constructor(){this.name=$.KHR_MESH_QUANTIZATION}},v6=class extends of{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},y6=new gi,b6=class extends v6{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return y6.fromArray(i).normalize().toArray(i),i}},x6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},S6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},C6={9728:z,9729:B,9984:st,9985:lt,9986:ct,9987:ut},w6={33071:R,33648:ot,10497:L},T6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},E6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},eb={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},tb={CUBICSPLINE:void 0,LINEAR:vr,STEP:_r},nb={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`},rb=new K,ib=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new a3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new np(this.options.manager):new em(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ef(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return c3(i,a,r),l3(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[$.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(wp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=T6[r.type],t=S6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ss(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=T6[r.type],o=S6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new pc(f,u/s),t.cache.add(n,c)),p=new hc(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ss(f,a,d);if(r.sparse!==void 0){let t=T6.SCALAR,n=S6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ss(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=C6[n.magFilter]||1006,t.minFilter=C6[n.minFilter]||1008,t.wrapS=w6[n.wrapS]||1e3,t.wrapT=w6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ta(e);t.needsUpdate=!0,n(t)}),t.load(wp.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),l3(e,a),e.userData.mimeType=a.mimeType||h3(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[$.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[$.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[$.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new cd,xc.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Su,xc.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return tf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[$.KHR_MATERIALS_UNLIT]){let e=r[$.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new q(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ei),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Er)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||nb.OPAQUE;if(l===nb.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===nb.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==el&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new V(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==el&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==el){let e=i.emissiveFactor;o.emissive=new q().setRGB(e[0],e[1],e[2],ei)}return i.emissiveTexture!==void 0&&a!==el&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Er)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),l3(n,i),t.associations.set(n,{materials:e}),i.extensions&&c3(r,n,i),n})}createUniqueName(e){let t=_m.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[$.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return _3(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=f3(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[$.KHR_DRACO_MESH_COMPRESSION]?i(o):_3(new fc,o,t),o.mode===x6.TRIANGLE_STRIP?e=e.then(e=>E4(e,1)):o.mode===x6.TRIANGLE_FAN&&(e=e.then(e=>E4(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?s3(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===x6.TRIANGLES||u.mode===x6.TRIANGLE_STRIP||u.mode===x6.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new tu(l,f):new vl(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===x6.LINES)d=new od(l,f);else if(u.mode===x6.LINE_STRIP)d=new rd(l,f);else if(u.mode===x6.LINE_LOOP)d=new sd(l,f);else if(u.mode===x6.POINTS)d=new pd(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&d3(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),l3(d,i),u.extensions&&c3(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&c3(r,c[0],i),c[0];let l=new co;i.extensions&&c3(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new gp(hi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new xp(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),l3(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new K;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new ou(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new yf(i,void 0,l);return l3(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,rb)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new H().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new nu:t.length>1?new co:t.length===1?t[0]:new so)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),l3(o,i),i.extensions&&c3(n,o,i),i.matrix!==void 0){let e=new K;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new co;n.name&&(i.name=r.createUniqueName(n.name)),l3(i,n),n.extensions&&c3(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(n3(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof xc||e instanceof ta)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(eb[i.path]===eb.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),eb[i.path]){case eb.weights:c=mf;break;case eb.rotation:c=gf;break;case eb.translation:case eb.scale:c=vf;break;default:c=n.itemSize===1?mf:vf}let u=r.interpolation===void 0?vr:tb[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+eb[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=m3(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof gf?b6:v6)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}})),ob,sb=e((()=>{ob=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})()}));async function cb(e){let t=db.get(e);if(t)return t;let n=pb[e],r;if(n){let t=fb.get(n);t||(t=new Promise((e,t)=>{let r=document.createElement(`script`);r.src=n,r.onload=()=>e(),r.onerror=()=>{r.remove(),fb.delete(n),t(Error(`资源读取失败：`+n))},document.head.append(r)}),fb.set(n,t)),await t;let i=window.MM_PACK[e],a=atob(i),o=new Uint8Array(a.length);for(let e=0;e<a.length;e++)o[e]=a.charCodeAt(e);r=new Blob([o],{type:mb(e)}),delete window.MM_PACK[e]}else{let t=await fetch(`/assets/`+e);if(!t.ok)throw Error(`资源读取失败：`+e);r=await t.blob()}return db.set(e,r),r}async function lb(e,t,n){let r=async(r,i)=>{let a=await cb(`tex/`+r+`.webp`),o=await createImageBitmap(a,{imageOrientation:`none`,colorSpaceConversion:`none`,premultiplyAlpha:`none`,...t?{resizeWidth:512,resizeHeight:512,resizeQuality:`high`}:{}}),s=new ta(o);return s.flipY=!1,s.wrapS=s.wrapT=L,s.anisotropy=e,s.colorSpace=i?Er:``,s.needsUpdate=!0,n(),s},i={};await Promise.all(hb.map(async e=>{let[t,n,a]=await Promise.all([r(e+`_a`,!0),r(e+`_n`,!1),r(e+`_m`,!1)]);i[e]={a:t,n,m:a}})),gy(i)}function ub(e){let t=gb.get(e);return t||(t=(async()=>{let t=await(await cb(`glb/`+e+`.glb`)).arrayBuffer(),n=new v3;n.setMeshoptDecoder(ob);let r=await n.parseAsync(t,``);return r.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=t.geometry;n.userData.shared=!0;let r=n.getAttribute(`color`);r&&(n.setAttribute(`bake`,r),n.deleteAttribute(`color`));let i=t.material.name.replace(/^mm_/,``).replace(/\.\d{3}$/,``);t.userData.mat=i}),r.scene})(),gb.set(e,t)),t.then(e=>{let t=e.clone(!0);t.traverse(e=>{let t=e;t.isMesh&&(t.material=vy(t.userData.mat,!!t.geometry.getAttribute(`bake`)),t.receiveShadow=t.castShadow=!0)});let n=[];t.traverse(e=>{/^(i_|hand_|t_[hm]\d|lg_)/.test(e.name)&&n.push(e)});for(let e of n){let t=new co;t.name=`w_`+e.name,t.position.copy(e.position),t.quaternion.copy(e.quaternion),e.parent.add(t),t.add(e),e.position.set(0,0,0),e.quaternion.identity()}return t})}var db,fb,pb,mb,hb,gb,_b=e((()=>{uy(),ab(),sb(),Sy(),db=new Map,fb=new Map,pb=globalThis.MM_INDEX??{},mb=e=>e.endsWith(`.webp`)?`image/webp`:e.endsWith(`.ogg`)?`audio/ogg`:e.endsWith(`.woff2`)?`font/woff2`:`application/octet-stream`,hb=[`flag`,`sett`,`ashlar`,`brick`,`slate`,`ballast`,`plaster`,`brass`,`steel`,`iron`,`wood`,`planks`,`leather`,`fabric`,`wallpaper`,`paper`,`facade`],gb=new Map}));_b();var vb=.25,yb=class{ctx=null;vol={master:.9,music:.8,amb:.8,sfx:.9};bus;wet;lp;bufs=new Map;loops=new Map;pend=[];song=``;lv=[1,0,0];sh=0;duckG;muted=!1;log=[];failed=new Set;async unlock(){if(!this.ctx){try{this.ctx=new AudioContext({latencyHint:`interactive`})}catch{return}this.build()}this.ctx.state!==`running`&&await this.ctx.resume().catch(()=>{});let e=this.pend;this.pend=[],e.forEach(e=>e())}build(){let e=this.ctx,t=(t=1)=>{let n=e.createGain();return n.gain.value=t,n},n=t(),r=e.createDynamicsCompressor();r.threshold.value=-9,r.ratio.value=8,r.attack.value=.004,r.release.value=.22,n.connect(r).connect(e.destination),this.bus={master:n,music:t(),amb:t(),sfx:t()},this.duckG=t(),this.bus.music.connect(this.duckG).connect(n),this.lp=e.createBiquadFilter(),this.lp.type=`lowpass`,this.lp.frequency.value=17e3,this.lp.Q.value=.3,this.bus.amb.connect(this.lp).connect(n),this.bus.sfx.connect(n);let i=e.sampleRate*2.6|0,a=e.createBuffer(2,i,e.sampleRate);for(let t=0;t<2;t++){let n=a.getChannelData(t),r=0;for(let t=0;t<i;t++){let i=t/e.sampleRate,a=Math.exp(-i*2.5)*Math.min(1,i*70);r+=(Math.random()*2-1-r)*(.5*Math.exp(-i*1.6)+.06),n[t]=r*a}}let o=e.createConvolver();o.buffer=a,this.wet=t(.2),this.bus.sfx.connect(o).connect(this.wet).connect(n),this.apply(0)}r(e,t,n=.6){let r=this.ctx;e.cancelScheduledValues(r.currentTime),e.setTargetAtTime(t,r.currentTime,Math.max(.005,n/3))}apply(e=.15){if(!this.ctx)return;let t=this.vol,n=e=>e*e;this.r(this.bus.master.gain,this.muted?0:n(t.master),e),this.r(this.bus.music.gain,n(t.music),e),this.r(this.bus.amb.gain,n(t.amb),e),this.r(this.bus.sfx.gain,n(t.sfx),e)}mute(e){this.muted=e,this.apply(.3)}when(e){this.ctx&&this.ctx.state===`running`?e():this.pend.length<24&&this.pend.push(e)}buf(e){let t=this.bufs.get(e);return t||((t=cb(`audio/`+e+`.ogg`).then(e=>e.arrayBuffer()).then(e=>this.ctx.decodeAudioData(e))).catch(()=>{this.failed.add(e),this.bufs.delete(e)}),this.bufs.set(e,t)),t}async loop(e,t,n,r,i,a){let o=await this.buf(t).catch(()=>null),s=this.ctx;if(!o)return;let c=this.loops.get(e);if(c){this.r(c.g.gain,r,i);return}let l=s.createBufferSource();l.buffer=o,l.loop=!0,l.loopStart=vb,l.loopEnd=o.duration-vb;let u=s.createGain();u.gain.value=0,l.connect(u).connect(this.bus[n]),l.start(a??s.currentTime+.05,vb),this.loops.set(e,{src:l,g:u}),this.r(u.gain,r,i)}stop(e,t=2){let n=this.loops.get(e);n&&this.ctx&&(this.loops.delete(e),this.r(n.g.gain,0,t),n.src.stop(this.ctx.currentTime+t*2+.2))}music(e,t=[1,0,0],n=3){this.when(async()=>{if(this.song===e)return this.layers(t,n);let r=this.song;this.song=e,this.lv=t;for(let e=0;e<3;e++)r&&this.stop(`m:${r}:${e}`,n);if(!e)return;let i=[0,1,2].map(t=>`${e}_${t}`);if(await Promise.all(i.map(e=>this.buf(e).catch(()=>null))),this.song!==e)return;for(let t of[...this.bufs.keys()])/^m\d_/.test(t)&&!t.startsWith(e)&&this.bufs.delete(t);let a=this.ctx.currentTime+.12;i.forEach((t,r)=>void this.loop(`m:${e}:${r}`,t,`music`,this.lv[r],n,a))})}layers(e,t=4){this.lv=e,this.when(()=>e.forEach((e,n)=>{let r=this.loops.get(`m:${this.song}:${n}`);r&&this.r(r.g.gain,e,t)}))}stage(e){this.layers([1,e>=1?.8:.28,e>=2?.8:e>=1?.35:.12],6)}amb(e,t=2.5){this.when(()=>{for(let n of[...this.loops.keys()])n.startsWith(`a:`)&&!(n.slice(2)in e)&&this.stop(n,t);for(let[n,r]of Object.entries(e))this.loop(`a:`+n,n,`amb`,r,t)})}shelter(e){if(!this.ctx||Math.abs(e-this.sh)<.01)return;this.sh=e,this.r(this.lp.frequency,17e3*.055**e,1.6);let t=this.loops.get(`a:rain`),n=this.loops.get(`a:rainroof`);t&&this.r(t.g.gain,.62*(1-e*.72),1.4),n&&this.r(n.g.gain,Math.min(.6,e*1.3),1.4),this.r(this.wet.gain,.14+e*.16,1.4)}wv=0;wind(e){if(!this.ctx||Math.abs(e-this.wv)<.06)return;this.wv=e;let t=this.loops.get(`a:wind`);t&&this.r(t.g.gain,.1+Math.max(0,e)*.13,1.2)}train(e){this.when(()=>{e?this.loop(`t:roll`,`train`,`amb`,0,.5):this.stop(`t:roll`,1.2)})}trainSpeed(e){let t=this.loops.get(`t:roll`);t&&this.ctx&&(this.r(t.g.gain,e*.95,.3),this.r(t.src.playbackRate,.55+e*.55,.3))}lis={x:0,z:0,yaw:0};sfx(e,t={}){this.log.push(e),this.log.length>60&&this.log.shift(),this.ctx&&this.ctx.state===`running`&&this.buf(`s_`+e).then(e=>{let n=this.ctx,r=n.createBufferSource();r.buffer=e,r.playbackRate.value=(t.rate??1)*(.985+Math.random()*.03);let i=n.createGain(),a=t.v??1,o=n.createStereoPanner();if(t.x!==void 0){let e=t.x-this.lis.x,n=t.z-this.lis.z,r=Math.hypot(e,n);a/=1+r*.16,o.pan.value=Math.max(-.85,Math.min(.85,(e*Math.cos(this.lis.yaw)-n*Math.sin(this.lis.yaw))/(r+.5)))}i.gain.value=a,r.connect(i).connect(o).connect(this.bus.sfx),r.start(n.currentTime+(t.delay??0))}).catch(()=>{})}stinger(e){if(this.sfx(`sting_`+e,{v:.9}),this.ctx){this.r(this.duckG.gain,.45,.3);let t=this.ctx;setTimeout(()=>t.state===`running`&&this.r(this.duckG.gain,1,3),e===`mid`?3600:1800)}}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume()).catch(()=>{})}preload(e){this.when(()=>e.forEach(e=>void this.buf(e).catch(()=>{})))}};function bb(e,t){let[n,,r,i,a]=e;return t===0?r?2:null:t===1?r?2:n?0:null:t===2?a?4:i?3:null:t===3?r?a?4:null:2:r?i?3:e[0]===1?e[1]===0?null:1:0:2}function xb(e,t){if(t===0)return null;if(!e[t-1])return t-1;for(let n=0;n<t-1;n++)if(e[n])return n;return null}function Sb(e,t){let{c1:n,c2:r,c3:i}=e;switch(t.t){case`view`:return e.view=t.v,[];case`read`:return e.read.includes(t.id)||e.read.push(t.id),[];case`chapter`:return e.ch=t.n,e.view=t.n===1?`wake`:t.n===2?`room`:`hall`,[{k:`chapter`}];case`case`:return n.caseOpen=!n.caseOpen,[{k:`case`}];case`take`:if(d8(e,t.i))return[];if(!(t.i===`squarekey`?!n.cabOpen:t.i===`ticket14`?n.caseOpen&&!n.inserted:t.i===`watch`?n.door:t.i===`g12`?r.cuckooOpen:t.i===`g15`?r.drawerOpen:t.i===`balance`?r.wallDone&&!r.watchDone:t.i===`watchkey`?r.watchDone&&!r.box:t.i===`towerkey`?r.box:t.i===`g48t`&&!i.tray.includes(48)&&!Object.values(i.train).includes(48)))return[{k:`no`}];if(t.i===`g12`||t.i===`g15`){let e=t.i===`g12`?12:15;return r.tray.includes(e)||r.wall.includes(e)?[]:(r.tray.push(e),r.tray.sort((e,t)=>e-t),[{k:`take`,note:t.i}])}return t.i===`g48t`?(i.tray.push(48),i.tray.sort((e,t)=>e-t)):p8(e,t.i),[{k:`take`,note:t.i}];case`cab`:return n.cabOpen?[]:d8(e,`squarekey`)?(f8(e,`squarekey`),n.cabOpen=!0,[{k:`cab`}]):[{k:`locked`,note:`cab`}];case`dial`:return!n.cabOpen||n.power?[]:(n.dials[t.i]=(n.dials[t.i]+(t.d??1)+6)%6,[{k:`dial`,i:t.i}]);case`main`:return!n.cabOpen||n.power?[]:m8(n.dials,e8)?(n.power=!0,[{k:`power`,ok:!0}]):[{k:`power`,ok:!1}];case`lever`:{if(!n.power)return[{k:`lever`,ok:!1,i:t.i,by:null,note:`nopower`}];if(n.arrived||m8(n.levers,t8))return[];let e=bb(n.levers,t.i);if(e!==null)return[{k:`lever`,ok:!1,i:t.i,by:e}];n.levers[t.i]^=1;let r=[{k:`lever`,ok:!0,i:t.i}];return m8(n.levers,t8)&&r.push({k:`route`}),r}case`arrive`:return m8(n.levers,t8)&&(n.arrived=!0),[];case`cdoor`:return!n.arrived||n.door?[]:(n.door=!0,[{k:`cdoor`}]);case`flower`:return n.flower=!0,[];case`insert`:return n.inserted?[]:d8(e,`ticket14`)?(f8(e,`ticket14`),n.inserted=!0,[{k:`insert`}]):[{k:`locked`,note:`gate`}];case`wheel`:return n.gate?[]:(n.wheels[t.i]=(n.wheels[t.i]+(t.d??1)+6)%6,[{k:`wheel`,i:t.i}]);case`punch`:return n.gate?[]:n.inserted?d8(e,`watch`)?m8(n.wheels,n8)?(n.gate=!0,[{k:`punch`,ok:!0}]):[{k:`punch`,ok:!1}]:[{k:`punch`,ok:!1,note:`watch`}]:[{k:`punch`,ok:!1,note:`empty`}];case`wall`:{if(r.wallDone)return[];let e=r.wall[t.slot];if(t.z===null)return e==null?[]:(r.wall[t.slot]=null,r.tray.push(e),r.tray.sort((e,t)=>e-t),[{k:`gearoff`,i:t.slot}]);if(!r.tray.includes(t.z))return[];let n=r.wall[t.slot^1];return n!=null&&n+t.z>60?[{k:`jam`,i:t.slot}]:(r.tray.splice(r.tray.indexOf(t.z),1),e!=null&&r.tray.push(e),r.tray.sort((e,t)=>e-t),r.wall[t.slot]=t.z,[{k:`gearon`,i:t.slot,ok:n!=null&&n+t.z===60}])}case`crank`:{if(r.wallDone)return[];let e=c8(r.wall);return e.ok?(r.wallDone=!0,[{k:`crank`,ok:!0},{k:`walldone`}]):[{k:`crank`,ok:!1,note:e.ab&&e.cd?`ratio`:`loose`}]}case`cuckoo`:return r.cuckooOpen?[]:(r.cuckoo=(r.cuckoo+t.d+720)%720,r.cuckoo===440?(r.cuckooOpen=!0,[{k:`cuckoo`,ok:!0}]):[{k:`cuckoo`}]);case`code`:return r.drawerOpen?[]:(r.code[t.i]=(r.code[t.i]+(t.d??1)+10)%10,m8(r.code,r8)?(r.drawerOpen=!0,[{k:`code`,i:t.i},{k:`drawer`}]):[{k:`code`,i:t.i}]);case`wopen`:return r.watchOpen||!d8(e,`watch`)?[]:(r.watchOpen=!0,f8(e,`watch`),[{k:`wopen`}]);case`wslot`:{if(!r.watchOpen||r.watchGears)return[];let e=r.wslots[t.slot];if(t.z===null)return e==null?[]:(r.wslots[t.slot]=null,r.wtray.push(e),r.wtray.sort((e,t)=>e-t),[{k:`gearoff`,i:t.slot,note:`watch`}]);if(!r.wtray.includes(t.z))return[];let n=t.slot===0?i8[0]:r.wslots[t.slot-1],i=t.slot===2?i8[4]:r.wslots[t.slot+1],a=i8[t.slot]+i8[t.slot+1],o=i8[t.slot+1]+i8[t.slot+2];if(n!=null&&n+t.z>a||i!=null&&i+t.z>o)return[{k:`jam`,i:t.slot,note:`watch`}];r.wtray.splice(r.wtray.indexOf(t.z),1),e!=null&&r.wtray.push(e),r.wtray.sort((e,t)=>e-t),r.wslots[t.slot]=t.z;let s=[{k:`gearon`,i:t.slot,note:`watch`,ok:n!=null&&n+t.z===a||i!=null&&i+t.z===o}];return l8(r.wslots)===4&&(r.watchGears=!0,s.push({k:`wgears`})),s}case`balance`:return r.watchDone?[]:!r.watchGears||!d8(e,`balance`)?[{k:`no`,note:`balance`}]:(f8(e,`balance`),r.watchDone=!0,p8(e,`watchkey`),p8(e,`watch`),[{k:`watchdone`}]);case`box`:return r.box?[{k:`box`,note:`again`}]:d8(e,`watchkey`)?(f8(e,`watchkey`),r.box=!0,[{k:`box`}]):[{k:`locked`,note:`box`}];case`sdoor`:return r.door?[]:d8(e,`towerkey`)?(f8(e,`towerkey`),r.door=!0,[{k:`sdoor`}]):[{k:`locked`,note:`sdoor`}];case`train`:{if(i.trainDone)return[];let e=i.train,n=e[t.slot],r=e=>{i.tray.push(e),i.tray.sort((e,t)=>e-t)};if(t.z===null)return n==null?[]:(e[t.slot]=null,r(n),[{k:`gearoff`}]);if(!i.tray.includes(t.z))return[];if(t.slot===`m`&&(e.n1!=null||e.n2!=null)||(t.slot===`n1`||t.slot===`n2`)&&e.m!=null)return[{k:`jam`,note:`post`}];let a=t.slot===`a`?e.b:t.slot===`b`?e.a:null;if({a:60,b:60,m:36,n1:16,n2:28}[t.slot],a!=null&&a+t.z>60||t.slot===`m`&&t.z>36||t.slot===`n1`&&(t.z>16||e.n2!=null&&t.z+e.n2>36)||t.slot===`n2`&&(t.z>20||e.n1!=null&&t.z+e.n1>36))return[{k:`jam`}];i.tray.splice(i.tray.indexOf(t.z),1),n!=null&&r(n),e[t.slot]=t.z;let o=u8(e),s=[{k:`gearon`,ok:a!=null&&a+t.z===60||t.slot===`m`&&t.z===36||t.slot===`n1`&&t.z===16||t.slot===`n2`&&t.z===20}];return o.ok?(i.trainDone=!0,s.push({k:`traindone`})):o.linked&&s.push({k:`trainbad`,note:o.dir<0?`dir`:`ratio`}),s}case`nut`:if(i.pendDone)return[];{let e=Math.min(9,Math.max(1,i.nut+t.d));return e===i.nut?[{k:`no`}]:(i.nut=e,[{k:`nut`}])}case`pend`:return i.pendDone?[]:i.nut===6?(i.pendDone=!0,[{k:`pend`,ok:!0}]):[{k:`pend`,ok:!1,note:i.nut<6?`fast`:`slow`}];case`bell`:{if(i.bellsDone)return[{k:`bell`,i:t.i}];i.rung.push(t.i),i.rung.length>a8.length&&(i.rung=i.rung.slice(-a8.length));let e=[{k:`bell`,i:t.i}];return m8(i.rung.map(e=>o8[e]),a8)&&(i.bellsDone=!0,e.push({k:`bellsdone`})),e}case`clutch`:{if(i.leversDone)return[];if(!i.trainDone||!i.pendDone||!i.bellsDone)return[{k:`clutch`,ok:!1,i:t.i,by:null,note:`notready`}];let e=xb(i.levers,t.i);if(e!==null)return[{k:`clutch`,ok:!1,i:t.i,by:e}];i.levers[t.i]^=1;let n=[{k:`clutch`,ok:!0,i:t.i}];return i.levers.every(e=>e)&&(i.leversDone=!0,n.push({k:`strain`})),n}case`jam`:return i.ticket?[]:i.leversDone?(i.ticket=!0,p8(e,`ticket15`),[{k:`ticket`}]):[{k:`jamlook`}];case`push`:return i.pushed?[]:i.ticket?(i.pushed=!0,e.ch=4,[{k:`push`,ok:!0}]):[{k:`push`,ok:!1}];case`finish`:return e.done=!0,[{k:`finish`}]}}function Cb(e){let{c1:t,c2:n,c3:r}=e;if(e.ch===1)return t.power?t.arrived?e.items.includes(`watch`)?t.inserted||e.items.includes(`ticket14`)?`punch`:`ticket`:`seat`:`route`:!t.cabOpen&&!e.items.includes(`squarekey`)?`cabkey`:`power`;if(e.ch===2){if(!n.wallDone){let e=e=>n.tray.includes(e)||n.wall.includes(e);return e(12)?e(15)?`wall`:`drawer`:`cuckoo`}return n.watchGears?n.watchDone?n.box?`leave`:`box`:`balance`:`watchgears`}return e.ch===3?r.trainDone?r.pendDone?r.bellsDone?r.leversDone?r.ticket?`push`:`jam`:`clutch`:`bells`:`pend`:!r.tray.includes(48)&&r.train.b!==48?`toy`:`train`:`end`}function wb(e){if(!e)return null;try{let t=JSON.parse(e);if(!t||t.v!==2)return null;let n=s8(),r=(e,t)=>Array.isArray(e)?Array.isArray(t)?t:e:e&&typeof e==`object`?Object.fromEntries((Object.keys(e).length?Object.keys(e):Object.keys(t??{})).map(n=>[n,e[n]===void 0?t[n]:e[n]===null?typeof t?.[n]==`number`?t[n]:null:r(e[n],t?.[n])])):typeof t==typeof e?t:e,i=r(n,t);return[1,2,3,4].includes(i.ch)?(i.ch===1&&m8(i.c1.levers,t8)&&(i.c1.arrived=!0),i):null}catch{return null}}function Tb(e){let t=s8();return t.ch=e,t.view=e===1?`wake`:e===2?`room`:`hall`,e>=2&&(t.items=[`watch`],Object.assign(t.c1,{power:!0,arrived:!0,gate:!0,door:!0,cabOpen:!0,inserted:!0,caseOpen:!0,dials:[...e8],levers:[...t8],wheels:[...n8]})),e===3&&Object.assign(t.c2,{wallDone:!0,watchDone:!0,watchGears:!0,box:!0,door:!0,watchOpen:!0,cuckooOpen:!0,drawerOpen:!0}),t}function Eb(e){let t=1.45;if(e<0)return{x:-5.5,z:-(46+e),a:0};if(e<70*t){let t=e/70;return{x:-75.5+70*Math.cos(t),z:-(46+70*Math.sin(t)),a:t}}let n=e-70*t;return{x:-75.5+70*Math.cos(t)-n*Math.sin(t),z:-(46+70*Math.sin(t)+n*Math.cos(t)),a:t}}var e8,t8,n8,r8,i8,a8,o8,s8,c8,l8,u8,d8,f8,p8,m8,h8,g8,_8,v8,y8=e((()=>{e8=[3,1,4,2],t8=[1,0,1,0,1],n8=[0,1,2],r8=[1,1,8],i8=[36,24,16,28,20],a8=[`star`,`moon`,`bird`,`rain`,`moon`,`boat`],o8=[`rain`,`moon`,`bird`,`star`,`boat`],s8=()=>({v:2,ch:1,view:`wake`,items:[],read:[],hints:{},time:0,done:!1,c1:{caseOpen:!1,cabOpen:!1,dials:[0,0,0,0],power:!1,levers:[0,1,1,1,0],arrived:!1,door:!1,flower:!1,wheels:[4,3,5],inserted:!1,gate:!1},c2:{tray:[10,20,40,45,48,50],wall:[null,null,null,null],wallDone:!1,cuckoo:180,cuckooOpen:!1,code:[0,0,0],drawerOpen:!1,wtray:[16,20,24,28,32],wslots:[null,null,null],watchOpen:!1,watchGears:!1,watchDone:!1,box:!1,door:!1},c3:{tray:[10,12,15,16,20,36,40,45,50],train:{a:null,b:null,m:null,n1:null,n2:null},trainDone:!1,nut:2,pendDone:!1,rung:[],bellsDone:!1,levers:[0,0,0,0],leversDone:!1,ticket:!1,pushed:!1}}),c8=e=>{let[t,n,r,i]=e,a=t!=null&&n!=null&&t+n===60,o=r!=null&&i!=null&&r+i===60,s=a?n/t:0,c=o?i/r:0;return{ab:a,cd:o,ratio:s*c,ok:a&&o&&Math.abs(s*c-12)<1e-9}},l8=e=>{let t=0,n=[i8[0],...e,i8[4]];for(let e=0;e<4;e++){let r=n[e],i=n[e+1];if(r==null||i==null||r+i!==i8[e]+i8[e+1])break;t++}return t},u8=e=>{let t=e.a!=null&&e.b!=null&&e.a+e.b===60,n=e.m===36,r=e.n1===16&&e.n2===20,i=t&&(n||r),a=i?e.b/e.a*3:0;return{ab:t,one:n,two:r,linked:i,ratio:a,dir:i?n?-1:1:0,ok:i&&a===12&&r}},d8=(e,t)=>e.items.includes(t),f8=(e,t)=>{e.items=e.items.filter(e=>e!==t)},p8=(e,t)=>{d8(e,t)||e.items.push(t)},m8=(e,t)=>e.length===t.length&&e.every((e,n)=>e===t[n]),h8=`midnight-mechanism/save`,g8=`midnight-mechanism/settings`,_8=`midnight-mechanism/chapters`,v8=class{st;constructor(e){this.st=e}load(){try{return wb(this.st.getItem(h8))}catch{return null}}save(e){try{this.st.setItem(h8,JSON.stringify(e));let t=this.chapters();return e.ch>t&&this.st.setItem(_8,String(e.ch)),!0}catch{return!1}}chapters(){try{return Math.max(1,Math.min(4,Number(this.st.getItem(_8))||1))}catch{return 1}}clear(){try{this.st.removeItem(h8)}catch{}}settings(e){try{return{...e,...JSON.parse(this.st.getItem(g8)??`{}`)}}catch{return e}}setSettings(e){try{this.st.setItem(g8,JSON.stringify(e))}catch{}}}}));function b8(e,t){e.traverse(e=>{let n=e;if(!n.isMesh)return;let r=n.material.name,i=t[r];if(!i)return;let a=n.material,o=new Ed({vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,transparent:a.transparent,depthWrite:a.depthWrite,side:a.side,uniforms:{...a.uniforms,...i}});o.name=r,n.material=o})}var x8,S8,C8,w8,T8,E8,ex,tx,nx,rx=e((()=>{uy(),x8={io:e=>e<.5?2*e*e:1-(-2*e+2)**2/2,out:e=>1-(1-e)**3,back:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,lin:e=>e,bounce:e=>{let t=7.5625,n=2.75;return e<1/n?t*e*e:e<2/n?t*(e-=1.5/n)*e+.75:e<2.5/n?t*(e-=2.25/n)*e+.9375:t*(e-=2.625/n)*e+.984375}},S8=new H(0,0,1),C8=e=>{e.o.position.copy(e.at.p),e.o.quaternion.copy(e.at.q).multiply(new gi().setFromAxisAngle(S8,e.a))},w8=(e,t,n,r)=>n+Math.PI-2*Math.PI/r*(.5-(n-e)*t/(2*Math.PI)),T8=(e,t)=>{let n=t.p.clone().sub(e.p).applyQuaternion(e.q.clone().invert());return Math.atan2(n.y,n.x)},E8=new el({visible:!1}),ex=class{root=new co;hots=[];views={};tweens=new Set;alive=!0;t=0;g;constructor(e){this.g=e}update(e){}get s(){return this.g.s}n(e){let t=this.root.getObjectByName(e);if(!t)throw Error(`缺少节点 `+e);return t}tween(e,t,n=x8.io){return new Promise(r=>{this.tweens.add({t:0,d:e,f:t,ok:r,e:n})})}wait(e){return this.tween(e,()=>{})}tick(e){this.t+=e;for(let t of[...this.tweens]){t.t+=e;let n=Math.min(1,t.t/t.d);t.f(t.e(n)),n>=1&&(this.tweens.delete(t),t.ok())}this.update(e)}flush(){for(let e of[...this.tweens])e.f(1),this.tweens.delete(e),e.ok()}hot(e,t,n){let r;if(typeof t==`object`&&`at`in t)(r=new vl(new yd(...t.size),E8)).position.set(...t.at),(t.parent??this.root).add(r);else{let e=typeof t==`string`?this.n(t):t,i=new is,a=new K;this.root.updateMatrixWorld(!0),a.copy(e.matrixWorld).invert();let o=new K,s=new is;e.traverse(e=>{e.isMesh&&e.material!==E8&&(e.geometry.computeBoundingBox(),i.union(s.copy(e.geometry.boundingBox).applyMatrix4(o.multiplyMatrices(a,e.matrixWorld))))});let c=i.getSize(new H).addScalar(n.pad??.02).max(new H().setScalar(n.min??0)),l=i.getCenter(new H);(r=new vl(new yd(c.x,c.y,c.z),E8)).position.copy(l),e.add(r)}r.layers.set(5),r.name=`hot_`+e;let i={id:e,box:r,...n};return this.hots.push(i),r.userData.hot=i,i}local(e){let t=new ym;t.setFromCamera(new V(this.g.rig.mx,-this.g.rig.my),this.g.e.cam),e.updateWorldMatrix(!0,!1);let n=e.matrixWorld.clone().invert(),r=t.ray.origin.clone().applyMatrix4(n),i=t.ray.direction.clone().transformDirection(n);return Math.abs(i.z)<1e-5?null:r.addScaledVector(i,-r.z/i.z)}free(e){let t=this.n(e),n=t.parent,r={p:n.position.clone(),q:n.quaternion.clone()};n.position.set(0,0,0),n.quaternion.identity();let i={o:t,home:r,at:r,a:0};return C8(i),i}slot(e){let t=this.n(e);t.updateWorldMatrix(!0,!1);let n=new H,r=new gi;return t.matrixWorld.decompose(n,r,new H),{p:n,q:r}}move(e,t,n,r=.06,i=.55){let a=e.o.position.clone(),o=e.o.quaternion.clone();e.at=t,e.a=n;let s=t.q.clone().multiply(new gi().setFromAxisAngle(S8,n)),c=new H(0,0,r).applyQuaternion(t.q);return this.tween(i,n=>{e.o.position.lerpVectors(a,t.p,n).addScaledVector(c,Math.sin(n*Math.PI)),e.o.quaternion.slerpQuaternions(o,s,n)}).then(()=>{this.g.e.r.shadowMap.needsUpdate=!0})}dispose(){this.alive=!1,this.flush(),this.root.removeFromParent(),this.root.traverse(e=>{e.geometry&&!e.geometry.userData.shared&&e.geometry.dispose(),e.isLight&&e.dispose()})}},tx=(e,t)=>e.traverse(e=>{e.isMesh&&t(e)}),nx=e=>e.material.name}));function ix(e){fx.uLN.value=Math.min(8,e.length),e.slice(0,8).forEach((e,t)=>{ux[t].set(e.p.x,e.p.y,e.p.z,e.r),dx[t].set(e.c.r,e.c.g,e.c.b)})}function ax(e,t=19,n=12){let r=new Tp;r.setAttribute(`position`,new Ts([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),r.setIndex([0,1,2,0,2,3]);let i=new Float32Array(e*4),a=1234567,o=()=>(a=a*0x41c64e6d+12345&0x7fffffff)/0x7fffffff;for(let t=0;t<e*4;t++)i[t]=o();r.setAttribute(`seed`,new su(i,4)),r.instanceCount=e;let s=mx({uniforms:{uBox:{value:new V(t,n)}},vertexShader:`attribute vec4 seed; uniform vec2 uBox,uWind; varying vec2 vQ; varying vec3 vC; varying float vA;
    ${dy}${py}${px}
    void main(){
      float layer=seed.w<.12?0.:seed.w<.55?1.:2.; float B=layer<.5?uBox.x*.32:layer<1.5?uBox.x*.62:uBox.x; float sp=(layer<.5?10.5:layer<1.5?8.6:7.2)*(.85+.3*seed.y);
      vec3 vel=vec3(uWind.x,-sp,uWind.y); vec3 p=vec3(seed.x*2.*B,seed.y*uBox.y,seed.z*2.*B)+vel*uTime;
      p.x=mod(p.x-cameraPosition.x,2.*B)-B+cameraPosition.x; p.z=mod(p.z-cameraPosition.z,2.*B)-B+cameraPosition.z; p.y=mod(p.y-cameraPosition.y+uBox.y*.4,uBox.y)-uBox.y*.4+cameraPosition.y;
      float len=(layer<.5?.46:layer<1.5?.68:.95)*(.7+.6*seed.x); float wid=layer<.5?.0030:layer<1.5?.0044:.0060; vec3 dir=normalize(vel); vec3 vw=normalize(cameraPosition-p); vec3 side=normalize(cross(dir,vw));
      float dist=distance(cameraPosition,p); float w0=wid; wid=max(wid,dist*.00115); float thin=sqrt(w0/wid); float open=1.; if(inBox(p.xz)>.5){ vec2 q=p.xz-dir.xz/dir.y*2.; open=step(occluderY(p.xz),p.y)*step(occluderY(mix(p.xz,q,.5)),p.y+1.); }
      vec3 w=p+side*position.x*wid+dir*-position.y*len; vQ=vec2(position.x*2.,position.y); vC=dropLight(p)*(1.+dist*.045); vA=open*uRain*smoothstep(.25,1.4,dist)*smoothstep(B,B*.6,length(p.xz-cameraPosition.xz))*(layer<.5?1.5:layer<1.5?1.9:1.7)*step(seed.z,uRain+.1)*thin;
      gl_Position=vA<.002?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec2 vQ; varying vec3 vC; varying float vA; void main(){ float a=(1.-vQ.x*vQ.x)*smoothstep(0.,.25,vQ.y)*smoothstep(1.,.55,vQ.y); gl_FragColor=vec4(vC*a*vA,1.); }`}),c=new vl(r,s);return c.frustumCulled=!1,c.layers.set(1),c.renderOrder=20,c}function ox(){let e=new co;for(let[t,n]of[[17,1],[34,.8]]){let r=mx({side:1,uniforms:{uR:{value:t},uK:{value:n}},vertexShader:`varying vec3 vP; varying vec2 vQ; uniform float uR; void main(){ vec3 p=vec3(position.x*uR,position.y*uR*1.1,position.z*uR)+vec3(cameraPosition.x,cameraPosition.y+uR*.25,cameraPosition.z); vP=p; vQ=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec3 vP; varying vec2 vQ; uniform float uR,uK; uniform vec3 uAmb; uniform vec2 uWind; ${dy}${py}
    void main(){ float o=inBox(vP.xz)>.5?step(occluderY(vP.xz),vP.y):1.; if(o<.5) discard; float a=0.; for(int i=0;i<3;i++){ float fi=float(i); vec2 q=vec2(vQ.x*uR*(52.+fi*23.)+vP.y*uWind.x*.9,vP.y*(.42+fi*.13)); float c=floor(q.x); float ph=h12(vec2(c,fi*7.+uR)); q.y+=uTime*(3.6+ph*1.4)+ph*31.; float cy=floor(q.y); float on=step(.62,h12(vec2(c,cy+fi))); float f=fract(q.y); a+=on*smoothstep(0.,.35,f)*smoothstep(1.,.6,f)*smoothstep(.5,.12,abs(fract(q.x)-.5)); }
      float sheet=.6+.7*vn(vec2(vQ.x*9.+uTime*.05,uTime*.22)); gl_FragColor=vec4(uAmb*a*uK*.085*uRain*sheet*smoothstep(1.,.75,vQ.y),1.); }`}),i=new vl(new bd(1,1,1,64,1,!0),r);i.frustumCulled=!1,i.layers.set(1),i.renderOrder=17,e.add(i)}return e}function sx(e,t=11){let n=new Tp;n.setAttribute(`position`,new Ts([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(e);for(let t=0;t<e;t++)r[t]=t;n.setAttribute(`sid`,new su(r,1)),n.instanceCount=e;let i=mx({uniforms:{uRange:{value:t}},vertexShader:`attribute float sid; uniform float uRange; varying vec2 vQ; varying vec3 vC; varying float vF,vS;
    ${dy}${py}${px}
    void main(){ float ph=h12(vec2(sid,3.1)); float t=uTime*(2.1+ph)+ph*9.; float k=floor(t); vF=t-k; vec2 cell=floor(cameraPosition.xz/4.)*4.; vec2 h=h22(vec2(sid*1.37,k*.731)); vec2 xz=cell+(h-.5)*2.*uRange; float y=occluderY(xz);
      vS=h12(vec2(k,sid)); vec3 p=vec3(xz.x,y+.004,xz.y); float dist=distance(p,cameraPosition); float sz=mix(.030,.085,vS)*(.45+vF*.9); vec3 r=normalize(cross(vec3(0,1,0),cameraPosition-p));
      vec3 w=p+r*position.x*sz*1.6+vec3(0,1,0)*position.y*sz; vQ=vec2(position.x*2.,position.y); vC=dropLight(p)*smoothstep(uRange*1.1,uRange*.5,dist)*uRain; float ok=inBox(xz)*step(y,cameraPosition.y+.4)*step(-30.,y)*smoothstep(.4,1.2,dist);
      gl_Position=ok<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:`varying vec2 vQ; varying vec3 vC; varying float vF,vS; ${dy} void main(){ float a=0.; for(int i=0;i<6;i++){ float fi=float(i); float an=(fi-2.5)*.34+(vS-.5)*.3; float sp=.72+.28*fract(vS*7.+fi*.37); vec2 q=vec2(sin(an)*vF*sp*1.1,(cos(an)*vF*1.9-vF*vF*1.75)*sp+.03); a+=smoothstep(.075,.0,length((vQ-q)*vec2(.8,1.))); }
      a+=smoothstep(.09,.0,abs(length(vec2(vQ.x,vQ.y*4.-.1))-vF))*(1.-vF)*.4; gl_FragColor=vec4(vC*a*(1.-vF)*.85,1.); }`}),a=new vl(n,i);return a.frustumCulled=!1,a.layers.set(1),a.renderOrder=19,a}function cx(e){let t=e.reduce((e,t)=>e+t.n,0),n=new Tp;n.setAttribute(`position`,new Ts([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(t*4),i=new Float32Array(t),a=0;for(let t of e)for(let e=0;e<t.n;e++,a++){let n=(e+.5+Math.sin(e*12.9898)*.42)/t.n,o=t.a.clone().lerp(t.b,n);r.set([o.x,o.y,o.z,t.floor],a*4),i[a]=Math.abs(Math.sin(a*78.233)*43758.5453)%1}n.setAttribute(`org`,new su(r,4)),n.setAttribute(`sd`,new su(i,1)),n.instanceCount=t;let o=mx({vertexShader:`attribute vec4 org; attribute float sd; varying vec2 vQ; varying vec3 vC; varying float vM; uniform float uTime,uRain; ${px}
    void main(){ float per=1.1+sd*3.4; float t=mod(uTime+sd*17.,per); float H=org.y-org.w; float fall=sqrt(2.*H/9.8); float hang=per-fall-.22; vec3 p=org.xyz; vec2 sz=vec2(.011,.013); vM=0.;
      if(t<hang){ sz*=.35+.65*t/hang; p.y-=sz.y*.5; } else if(t<hang+fall){ float f=t-hang; p.y-=4.9*f*f; sz=vec2(.008,.02+f*.16); } else { float f=(t-hang-fall)/.22; p.y=org.w+.03; sz=vec2(.05+.11*f,.07); vM=1.+f; }
      vec3 vw=cameraPosition-p; vec3 r=normalize(cross(vec3(0,1,0),vw)); float dist=length(vw); vQ=position.xy*2.; vC=dropLight(p)*(2.4+2.*smoothstep(2.,8.,dist))*smoothstep(1.6,4.5,dist); gl_Position=projectionMatrix*viewMatrix*vec4(p+r*position.x*sz.x*(1.+dist*.05)+vec3(0,1,0)*position.y*sz.y,1.); if(sd>uRain*1.2+.12) gl_Position=vec4(2.); }`,fragmentShader:`varying vec2 vQ; varying vec3 vC; varying float vM; void main(){ float a; if(vM<.5) a=smoothstep(1.,.2,length(vQ)); else { float f=vM-1.; a=0.; for(int i=0;i<5;i++){ float an=(float(i)-2.)*.55; a+=smoothstep(.16,.0,length(vQ-vec2(sin(an)*f,-.9+cos(an)*f*2.2-f*f*1.6))); } a*=1.-f; } gl_FragColor=vec4(vC*a,1.); }`}),s=new vl(n,o);return s.frustumCulled=!1,s.layers.set(1),s.renderOrder=18,s}function lx(){let e=new Ed({side:1,depthWrite:!1,uniforms:{...X,uDawn:hx},vertexShader:`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*400.,1.); gl_Position=p.xyww; gl_Position.z=p.w*.999999; }`,fragmentShader:`varying vec3 vD; uniform float uTime,uDawn,uRain; ${dy}${fy}
    void main(){ vec3 d=normalize(vD); vec3 c=fogColorAt(d); float y=max(d.y,0.); vec2 q=d.xz/(y+.16); float t=uTime*.006; float n=fbm2(q*.85+t)*.6+fbm2(q*2.3-t*1.7)*.4; float cl=smoothstep(.25,.8,n);
      c*=mix(1.,.62+.62*cl,smoothstep(.0,.35,y)); c+=uFogGlow*.10*smoothstep(.55,.9,n)*smoothstep(0.,.3,y);
      vec3 dw=mix(vec3(.95,.52,.30),vec3(.36,.46,.62),smoothstep(-.02,.28,d.y)); float side=.35+.65*smoothstep(-.2,.9,dot(normalize(d.xz),normalize(uGlowDir.xz))); c=mix(c,dw*side*(.55+.5*cl),uDawn*smoothstep(-.1,.1,d.y+.08));
      gl_FragColor=vec4(c,1.); }`}),t=new vl(new Sd(1,48,32),e);return t.frustumCulled=!1,t.renderOrder=-10,t}var ux,dx,fx,px,mx,hx,gx=e((()=>{uy(),Sy(),hy(),ux=Array.from({length:8},()=>new G),dx=Array.from({length:8},()=>new H),fx={uLP:{value:ux},uLC:{value:dx},uLN:{value:0},uWind:{value:new V},uAmb:{value:new q(.05,.07,.1)}},px=`uniform vec4 uLP[8]; uniform vec3 uLC[8]; uniform int uLN; uniform vec3 uAmb;
vec3 dropLight(vec3 p){ vec3 c=uAmb; for(int i=0;i<8;i++){ if(i>=uLN) break; vec3 d=uLP[i].xyz-p; float r2=dot(d,d); c+=uLC[i]/(r2+.35)*smoothstep(uLP[i].w,uLP[i].w*.3,sqrt(r2)); } return c; }`,mx=e=>new Ed({transparent:!0,depthWrite:!1,blending:2,...e,uniforms:{...X,...fx,...e.uniforms??{}}}),hx={value:0}}));uy(),rx(),_b(),w2(),gx(),Sy(),y8();var _x={exposure:1.75,low:`#2b3d50`,high:`#121c29`,glow:`#33465a`,fog:[.0068,-6,.018,8],glowDir:[-.32,.06,-1],sky:[`#55779c`,1.05],lamp:[`#ff9d4d`,3.4],warm:[`#ff9850`,1.5],shadowTint:`#6d7f98`,lightTint:`#8f8171`,sat:.95,bloom:.075,vig:.42,contrast:1.07,env:.55,air:.03},vx=[[2.35,3.05,-3],[2.35,3.05,-15],[2.35,3.05,-27],[2.35,3.05,-39]],yx=-59,bx=34,xx=new q(`#ff9a48`),Sx=class extends ex{lamps=[];cars=[];d=bx;power=0;cabin;clockL;head;boardRoll=9;seatL;locoGears=[];buzz=0;lastTick=[0,0,0,0];async load(){let[e,t,n]=await Promise.all([ub(`station`),ub(`city`),ub(`train`)]),r=this.root,i=this.g.e;r.add(e,t,lx());let a=[...n.children],o=new co;for(let e of a)/^(loco|lw\d|lrod|lockey|w_lg_)/.test(e.name)&&o.add(e);let s=new co;s.name=`car1`;for(let e of a)[`coach1`,`w_i_coachdoor`,`w_i_watch`,`w_i_flower`].includes(e.name)&&s.add(e);let c=new co;c.add(n.getObjectByName(`coach2`));let l=c.clone(!0),u=e=>{let t=[];return e.traverse(e=>{let n=e.name.match(/^(lw(\d)|coach\d_w\d+)$/);n&&t.push({o:e,r:n[2]&&n[2]!==`0`?.62:n[2]?.42:.4})}),t},d=0;for(let[e,t]of[[o,10],[s,12.6],[c,12.6],[l,12.6]])this.cars.push({o:e,off:d,len:t,w:u(e)}),d+=t+.32,r.add(e);for(let e of[`l0`,`l1`,`r0`,`r1`]){let t=o.getObjectByName(`lg_`+e);t&&this.locoGears.push(t)}let f=xx;{let e=new bp(f,12,9,1.6);e.position.set(6.6,2.4,-9.6),r.add(e)}vx.forEach((e,t)=>{let n={value:1},i=this.n(`lamp`+(t+1)),a;if(b8(i,{lampglass:{uG:n},flame:{uG:n}}),tx(i,e=>{e.castShadow=![`lampglass`,`flame`].includes(nx(e))}),t<2){let t=new vp(f,0,17,1.28,.55,1.75);t.position.set(...e),t.target.position.set(e[0],0,e[2]),r.add(t.target),t.castShadow=!0,t.shadow.mapSize.setScalar(this.g.e.P.shadow/2),t.shadow.camera.near=.12,t.shadow.bias=-6e-4,t.shadow.normalBias=.02,t.shadow.radius=5,a=t}else(a=new bp(f,0,15,1.75)).position.set(...e);r.add(a),this.lamps.push({u:n,l:a,k:0})}),this.cabin=new bp(f,0,7,1.8),this.cabin.position.set(6.1,2.42,-35.9),this.clockL=new bp(new q(`#ffd9a0`),0,8,1.7),this.clockL.position.set(-.1,2.3,-7.4),this.head=new vp(new q(`#ffd6a0`),0,70,.42,.7,1.3),this.seatL=new bp(new q(`#ffae62`),0,4.5,1.6),r.add(this.cabin,this.clockL,this.head,this.head.target,this.seatL);let p={value:1};b8(this.n(`s_sig`),{lampglass:{uG:p},flame:{uG:p}}),this.cabin.u=p,tx(r,e=>{let t=nx(e);[`glow`,`dark`,`roofglass`,`windowpane`,`coachglass`,`lampglass`,`flame`,`citywin`,`headlamp`].includes(t)&&(e.castShadow=e.receiveShadow=!1)}),tx(t,e=>{e.castShadow=e.receiveShadow=!1});{let e=new bp(f,26,11,1.7);e.position.set(11.2,2.7,-28.2),r.add(e)}r.add(ox(),ax(i.P.rain),sx(i.P.splash),cx([{a:new H(-3.46,3.86,20),b:new H(-3.46,3.86,-46),n:170,floor:0}])),i.scene.add(r),i.reflectY=0,fx.uWind.value.set(.9,.25),this.place(this.s.c1.arrived?yx:bx),i.setLook(_x),b2.win.value=.42,i.makeEnv(e=>{let t=Math.max(0,e.y);return new q().setRGB(.085+.06*t,.115+.09*t,.155+.13*t).multiplyScalar(e.y<0?.25:1)},[{d:[.5,.35,-.6],s:5,c:`#ff9d4d`,i:2.6},{d:[.7,.3,.5],s:4,c:`#ff9d4d`,i:1.6},{d:[-1,.15,-.3],s:9,c:`#5d7da0`,i:.5}]),i.bakeRainMap(-3,-14,42,16,26),this.hotspots(),this.defineViews(),this.sync(),i.r.shadowMap.needsUpdate=!0}defineViews(){this.views={wake:{p:[-2.78,1.62,6.6],l:[-4.9,3.55,-20],fov:45,look:[.34,.14],focus:14,dof:.25},hall:{p:[-.35,1.68,-4.4],l:[4.7,1.8,-17],fov:46,up:`wake`,look:[.5,.14],focus:12,dof:.25,lamp:3},bench:{p:[1.36,1.3,-.15],l:[1.32,.52,-1.95],fov:40,up:`wake`,focus:1.8,dof:1,lamp:5},lamps:{p:[.35,1.55,3.4],l:[2,2.65,-14],fov:34,up:`wake`,focus:14,dof:.3,look:[.3,.16]},cab:{p:[6.12,1.68,-8.2],l:[8,1.63,-8.2],fov:42,up:`hall`,focus:1.7,dof:.8,lamp:5},hooks:{p:[6.3,1.5,-11.05],l:[8,1.36,-11.05],fov:40,up:`hall`,focus:1.5,dof:.8,lamp:5},board:{p:[4.7,1.95,-15],l:[8,1.98,-15],fov:40,up:`hall`,focus:3.2,dof:.5,lamp:9},signal:{p:[6.05,1.78,-33.75],l:[6.05,1.22,-36.2],fov:50,up:`hall`,focus:2.3,dof:.4,lamp:4},map:{p:[6.05,1.99,-36.22],l:[6.05,1.97,-37.4],fov:52,up:`signal`,lamp:2.4},gate:{p:[3.9,1.7,-24.9],l:[8,1.65,-26.7],fov:46,up:`hall`,focus:4,dof:.3,lamp:9},punch:{p:[5.27,1.4,-24.48],l:[6.15,1.05,-24.7],fov:40,up:`gate`,focus:.85,dof:.7,lamp:3},train:{p:[-1.95,1.62,.35],l:[-5.5,1.35,-.25],fov:46,up:`wake`,focus:3,dof:.4,lamp:7},seat:{p:[-4.78,1.12,-.12],l:[-5.14,.56,-.74],fov:44,up:`train`,focus:.85,dof:.6,lamp:2.6}}}hotspots(){let e=this.g,t=()=>this.s.c1,n=t=>()=>e.say(t),r=(e,t,n,r,i,a)=>this.hot(`go_`+e,{at:t,size:n},{views:r,label:i,go:e,when:a});r(`bench`,[1.2,.7,-2],[2.2,1.3,1],[`wake`,`lamps`,`hall`],`长椅`),r(`lamps`,[2.35,2.9,-3],[.7,1.1,.7],[`wake`,`hall`,`bench`],`煤气灯`,()=>!t().power),r(`hall`,[4.6,1.8,-13],[4,3.2,7],[`wake`,`lamps`],`站房`),r(`train`,[-5.4,1.2,-.2],[2.4,2.6,7],[`wake`,`hall`],`一号车厢`,()=>t().arrived),r(`cab`,[7.86,1.62,-8.2],[.5,1.5,1.2],[`hall`,`hooks`,`board`],`配电柜`),r(`hooks`,[7.7,1.35,-11.05],[.6,.9,1.4],[`hall`,`cab`,`board`],`挂钩`),r(`board`,[7.7,2,-15],[.6,2.1,2.6],[`hall`,`hooks`,`cab`],`时刻板`),r(`gate`,[7.9,1.9,-27],[1,3.8,3.4],[`hall`,`board`],`城门`),r(`signal`,[5.9,1.6,-35.6],[3.7,2.8,2.6],[`hall`,`gate`,`board`],`信号房`),r(`punch`,[6.15,.85,-24.7],[.9,1.6,.8],[`gate`,`hall`],`检票机`),r(`map`,[6.05,1.98,-37.35],[1.7,.85,.2],[`signal`],`线路图`),r(`seat`,[-4.25,1.2,-.14],[.4,2.1,.8],[`train`],`包厢`,()=>t().door),this.hot(`clock`,{at:[-.1,3.12,-8.4],size:[1.3,1.3,.5]},{views:[`wake`,`lamps`,`hall`],label:`站钟`,click:n(`clock`)}),this.hot(`tower`,{at:[-34,42,-250],size:[22,110,22]},{views:[`wake`],label:`钟楼`,click:n(`tower`)}),this.hot(`trainfar`,{at:[-14,1.5,-92],size:[30,5,34]},{views:[`wake`],when:()=>!t().arrived,label:`列车`,click:n(`train`)});let i=this.n(`i_case_lid`);this.hot(`case`,{at:[1.52,.56,-1.86],size:[.68,.24,.5]},{views:[`bench`],label:`皮箱`,when:()=>!t().caseOpen,click:()=>e.do({t:`case`})}),this.hot(`caselid`,i,{views:[`bench`],label:`合上皮箱`,when:()=>t().caseOpen,click:()=>e.do({t:`case`})}),this.hot(`ticket`,`i_ticket`,{views:[`bench`],label:`车票`,min:.06,pad:.05,when:()=>t().caseOpen&&this.n(`i_ticket`).visible,click:()=>e.do({t:`take`,i:`ticket14`})}),this.hot(`book`,{at:[1.7,.52,-1.95],size:[.2,.08,.24]},{views:[`bench`],label:`图册`,when:()=>t().caseOpen,click:()=>e.note(`book`)}),this.hot(`tag`,`i_tag`,{views:[`bench`],label:`行李牌`,pad:.05,click:()=>e.inspect(`tag`)}),this.hot(`umbrella`,{at:[.42,.5,-1.7],size:[.26,1,.3]},{views:[`bench`],label:`伞`,click:n(`umbrella`)}),vx.forEach((e,r)=>this.hot(`lamp`+r,{at:[e[0],2.95,e[2]],size:[.6,1,.6]},{views:[`lamps`],label:[`一`,`二`,`三`,`四`][r]+`号灯`,when:()=>!t().power,click:n(`lampI`)})),this.n(`i_squarekey`).position.y=.024,this.hot(`key`,`i_squarekey`,{views:[`hooks`,`hall`],label:`四方钥匙`,pad:.08,when:()=>this.n(`i_squarekey`).visible,click:()=>e.view===`hooks`?e.do({t:`take`,i:`squarekey`}):e.go(`hooks`)}),this.hot(`buckets`,{at:[7.72,1.1,-11.05],size:[.4,.5,1.3]},{views:[`hooks`],label:`水桶`,click:n(`hooks`)}),this.hot(`cabdoor`,{at:[7.72,1.62,-8.2],size:[.1,1.2,.95]},{views:[`cab`],label:`配电柜门`,when:()=>!t().cabOpen,click:()=>e.do({t:`cab`})});for(let n=0;n<4;n++)this.hot(`dial`+n,`i_dial`+(n+1),{views:[`cab`],label:[`一`,`二`,`三`,`四`][n]+`号旋钮`,pad:.1,when:()=>t().cabOpen&&!t().power,click:t=>e.do({t:`dial`,i:n,d:this.side(t,`i_dial`+(n+1))})});this.hot(`main`,`i_mainswitch`,{views:[`cab`],label:`总闸`,pad:.06,when:()=>t().cabOpen&&!t().power,click:()=>e.do({t:`main`})}),this.hot(`boardx`,{at:[7.75,2,-15],size:[.3,1.8,2.5]},{views:[`board`],label:`时刻板`,click:()=>e.say(t().power?`board1`:`board0`)});for(let t=0;t<5;t++)this.hot(`lever`+t,`i_lever`+(t+1),{views:[`signal`],label:[`一号道岔`,`二号道岔`,`锁闭杆`,`出站信号`,`进站信号`][t],pad:.09,click:()=>e.do({t:`lever`,i:t})});this.hot(`rule`,{at:[4.52,1.62,-37.42],size:[.3,.4,.14]},{views:[`signal`,`map`],label:`守则`,click:()=>e.note(`sigrule`)}),this.hot(`stool`,{at:[4.65,.5,-36.2],size:[.45,.8,.45]},{views:[`signal`],label:`凳子`,click:n(`stool`)}),this.hot(`mug`,{at:[7.3,.98,-37.1],size:[.7,.25,.4]},{views:[`signal`],label:`茶杯`,click:n(`mug`)}),this.hot(`mapx`,{at:[6.05,1.98,-37.3],size:[1.6,.75,.1]},{views:[`map`],label:`线路图`,click:n(`sigmap`)}),this.hot(`gatex`,{at:[7.8,1.8,-27],size:[.4,3.6,3.2]},{views:[`gate`],label:`铁门`,when:()=>!t().gate,click:n(`gatelocked`)}),this.hot(`gateopen`,{at:[8.4,1.6,-27],size:[2,3.2,3.2]},{views:[`gate`,`hall`],label:`进城`,when:()=>t().gate,click:()=>e.nextChapter(2)});for(let n=0;n<3;n++)this.hot(`wheel`+n,`i_wheel`+(n+1),{views:[`punch`],label:[`始发`,`经由`,`终点`][n],pad:.02,when:()=>!t().gate,click:()=>e.do({t:`wheel`,i:n})});this.hot(`punchlever`,`i_punch`,{views:[`punch`],label:`压柄`,pad:.06,when:()=>!t().gate,click:()=>e.do({t:`punch`})}),this.hot(`slot`,{at:[6.02,.93,-24.67],size:[.12,.08,.3]},{views:[`punch`],label:`票口`,when:()=>!t().inserted,click:()=>e.do({t:`insert`})}),this.hot(`cdoor`,{at:[-4.2,1.2,-.14],size:[.2,2.2,.75]},{views:[`train`],label:`车门`,when:()=>!t().door,click:()=>e.do({t:`cdoor`})}),this.hot(`watch`,`i_watch`,{views:[`seat`],label:`怀表`,pad:.07,min:.1,when:()=>this.n(`i_watch`).visible,click:()=>e.do({t:`take`,i:`watch`})}),this.hot(`flower`,`i_flower`,{views:[`seat`],label:`干花`,pad:.06,min:.08,click:n(`flower`)}),this.hot(`s14`,{at:[-5.2,1.2,-.86],size:[1.6,.7,.14]},{views:[`seat`],label:`14 座`,click:n(`seat14`)});for(let[e,t]of[[1,6],[2,-5.98],[3,-18]])this.hot(`poster`+e,{at:[7.72,1.95,t],size:[.1,1.3,.9]},{views:e===1?[`bench`]:[`hall`,`cab`,`board`,`hooks`],label:`招贴`,click:n(`poster`+e)});this.hot(`churns`,{at:[7.15,.35,-13],size:[.8,.8,.9]},{views:[`hall`,`board`,`hooks`],label:`牛奶桶`,click:n(`churn`)}),this.hot(`trolley`,{at:[4.5,.7,-11.2],size:[1.8,1.2,1.6]},{views:[`hall`],label:`行李车`,click:n(`trunk`)})}side(e,t){return this.n(t).parent.worldToLocal(e.point.clone()).x<-.045?-1:1}place(e){this.d=e,this.g.e;for(let t of this.cars){let n=Eb(e+t.off+1.8),r=Eb(e+t.off+t.len-1.8),i=Math.atan2(-(r.x-n.x),-(r.z-n.z));t.o.rotation.y=i,t.o.position.set(n.x+Math.sin(i)*1.8,0,n.z+Math.cos(i)*1.8);for(let n of t.w)n.o.rotation.x=-e/n.r}this.locoGears.forEach((t,n)=>{t.rotation.z=(n%2?-22/14:1)*e*.9});let t=this.root.getObjectByName(`lockey`);t&&(t.rotation.y=e*.12);for(let t of[`l`,`r`]){let n=this.root.getObjectByName(`lrod_`+t);if(n){let t=-e/.62;n.position.y=-.718+.62+Math.cos(t)*.26,n.position.z=-5.2-Math.sin(t)*.26}}let n=this.cars[0].o;n.updateMatrixWorld(!0),this.head.position.copy(n.localToWorld(new H(0,2.28,.3))),this.head.target.position.copy(n.localToWorld(new H(0,.6,14))),this.head.target.updateMatrixWorld(),this.cars[1].o.updateMatrixWorld(!0),this.seatL.position.copy(this.cars[1].o.localToWorld(new H(-.1,2,-2.84)))}sync(){let e=this.s.c1,t=e=>this.s.items.includes(e);this.power=+!!e.power,this.boardRoll=9,t2(`board`,(t,n,r)=>Ey(t,n,r,e.power)),this.n(`i_case_lid`).rotation.x=e.caseOpen?-1.92:0,this.n(`i_ticket`).visible=!t(`ticket14`)&&!e.inserted,this.n(`i_squarekey`).visible=!t(`squarekey`)&&!e.cabOpen,this.n(`i_cabdoor_l`).rotation.y=e.cabOpen?-2:0,this.n(`i_cabdoor_r`).rotation.y=e.cabOpen?2:0,e.dials.forEach((e,t)=>{this.n(`i_dial`+(t+1)).rotation.z=-e*Math.PI/3}),this.n(`i_mainswitch`).rotation.x=e.power?.06:1.15,e.levers.forEach((e,t)=>this.setLever(t,e)),this.setBlade(e.levers[0]),this.n(`i_punchticket`).visible=e.inserted&&!e.gate,e.wheels.forEach((e,t)=>{this.n(`i_wheel`+(t+1)).rotation.x=e*Math.PI/3}),this.n(`i_gate_l`).rotation.y=e.gate?1.5:0,this.n(`i_gate_r`).rotation.y=e.gate?-1.5:0,this.n(`i_coachdoor`).rotation.y=e.door?1.75:0,this.n(`i_watch`).visible=!t(`watch`)&&this.s.ch===1,e.arrived&&(this.place(yx),this.g.e.bakeRainMap(-3,-14,42,16,26)),this.maplamps(),this.g.e.r.shadowMap.needsUpdate=!0;for(let e of[`f`,`b`])this.n(`hand_h_`+e).rotation.z=-11.983333333333333*Math.PI/6,this.n(`hand_m_`+e).rotation.z=-59*Math.PI/30}setLever(e,t){this.n(`i_lever`+(e+1)).rotation.x=hi.lerp(-.3,.42,t),this.n(`i_lock`+(e+1)).position.y=this.lockY(e)-.028*t;for(let e=0;e<4;e++)this.n(`i_bar`+(e+1)).position.x=this.barX(e)+(this.s.c1.levers[e]??0?.035:0)}ly={};lockY(e){return this.ly[e]??=this.n(`i_lock`+(e+1)).position.y}bx={};barX(e){return this.bx[e]??=this.n(`i_bar`+(e+1)).position.x}setBlade(e){this.n(`i_blade`).position.x=e*.05}maplamps(){let e=this.s.c1.levers,t=this.s.c1.power,n=[e[1]===0,e[0]===1,e[0]===1&&e[2]===1,e[2]===1,e[4]===1];for(let e=0;e<5;e++)tx(this.n(`i_maplamp`+(e+1)),r=>{let i=r.userData.own??=r.material.clone();r.material=i,i.color.set(t?n[e]?`#ffcf86`:`#7a1f12`:`#1a0f0a`).multiplyScalar(t?n[e]?1.8:1.1:1)})}on(e){let t=this.g,n=t.audio,r=this.s.c1,i=()=>{t.e.r.shadowMap.needsUpdate=!0};if(e.k===`case`){let e=this.n(`i_case_lid`),a=e.rotation.x,o=r.caseOpen?-1.92:0;n.sfx(r.caseOpen?`latch`:`thud`),this.tween(1,t=>{e.rotation.x=a+(o-a)*t},r.caseOpen?x8.back:x8.io).then(i),r.caseOpen&&t.say(`caseopen`)}if(e.k===`take`){let t={ticket14:`i_ticket`,squarekey:`i_squarekey`,watch:`i_watch`}[e.note];t&&(this.n(t).visible=!1),n.sfx(e.note===`ticket14`?`paper`:`metal`),i()}if(e.k===`locked`&&(n.sfx(`rattle`),t.say(e.note===`cab`?`cablocked`:`punchempty`)),e.k===`cab`&&(n.sfx(`latch`),this.tween(1.7,e=>{this.n(`i_cabdoor_l`).rotation.y=-2*e,this.n(`i_cabdoor_r`).rotation.y=2*e}).then(i),n.sfx(`creak`,{delay:.2})),e.k===`dial`){let t=this.n(`i_dial`+(e.i+1)),i=t.rotation.z,a=-r.dials[e.i]*Math.PI/3;for(;a-i>Math.PI;)a-=Math.PI*2;for(;a-i<-Math.PI;)a+=Math.PI*2;n.sfx(`click`),this.tween(.26,e=>{t.rotation.z=i+(a-i)*e},x8.back)}if(e.k===`power`){let r=this.n(`i_mainswitch`);n.sfx(`switch`),e.ok?this.tween(.38,e=>{r.rotation.x=1.15-1.09*e}).then(()=>this.powerOn()):this.tween(.3,e=>{r.rotation.x=1.15-e}).then(()=>(n.sfx(`fuse`),this.buzz=1,t.say(`fuse`),this.tween(.55,e=>{r.rotation.x=.15+1*e},x8.bounce)))}if(e.k===`lever`){let a=e.i,o=this.n(`i_lever`+(a+1)),s=o.rotation.x;if(e.ok){let e=r.levers[a];n.sfx(`lever`),this.tween(.62,t=>{this.setLever(a,e?t:1-t),a===0&&this.setBlade(e?t:1-t)},x8.back).then(()=>{this.maplamps(),a<2&&n.sfx(`points`),i()})}else if(n.sfx(`stuck`),this.tween(.34,e=>{o.rotation.x=s+Math.sin(e*Math.PI)*.07*(s>0?-1:1)}),e.note===`nopower`)t.say(`signopow`);else if(e.by!=null){let t=this.n(`i_lock`+(e.by+1)),n=t.position.y,r=this.n(`i_lever`+(e.by+1)),i=r.rotation.x;this.tween(.5,e=>{t.position.y=n+Math.sin(e*Math.PI*3)*.008,r.rotation.x=i+Math.sin(e*Math.PI*4)*.014*(1-e)})}}if(e.k===`route`&&this.arrive(),e.k===`cdoor`&&(n.sfx(`cdoor`),this.tween(1.3,e=>{this.n(`i_coachdoor`).rotation.y=1.75*e}).then(()=>t.go(`seat`))),e.k===`insert`){n.sfx(`paper`);let e=this.n(`i_punchticket`);e.visible=!0;let t=e.position.clone(),r=new H(0,-.07,.03);this.tween(.7,n=>{e.position.copy(t).addScaledVector(r,1-n)})}if(e.k===`wheel`){let t=this.n(`i_wheel`+(e.i+1)),i=t.rotation.x,a=r.wheels[e.i]*Math.PI/3;for(;a<i-.01;)a+=Math.PI*2;n.sfx(`click`),this.tween(.32,e=>{t.rotation.x=i+(a-i)*e},x8.back).then(()=>{t.rotation.x=a%(Math.PI*2)})}if(e.k===`punch`){let r=this.n(`i_punch`);n.sfx(e.ok?`punch`:`stuck`),this.tween(.5,t=>{r.rotation.x=Math.sin(t*Math.PI)*(e.ok?1:.22)}),e.ok?this.openGate():t.say(e.note===`empty`?`punchempty`:e.note===`watch`?`punchwatch`:`punchbad`)}}async powerOn(){let e=this.g,t=e.audio;t.sfx(`powerup`),e.lock(!0),await this.tween(1.6,e=>{this.power=e}),this.maplamps(),await e.rig.go(this.views.board,2),t.sfx(`flap`);let n=-1;await this.tween(3.4,e=>{let t=e*4.8,r=Math.floor(t*12);r!==n&&(n=r,t2(`board`,(e,n,r)=>Ey(e,n,r,!0,t)))},x8.lin),e.lock(!1),e.setView(`board`),e.say(`board1`),t.stinger(`small`)}async arrive(){let e=this.g,t=e.audio,n=e.e;e.lock(!0),t.sfx(`bell_far`),await this.wait(.8),await e.rig.go({p:[-2.2,1.75,-12],l:[-6.6,1.3,-46],fov:40,sway:.4},2.6),t.sfx(`train_start`),t.train(1);let r=0,i=this.d;await this.tween(e.fast?.5:17,n=>{let a=i+(yx-i)*n;this.place(a),b2.head.value=Math.min(1,n*8);let o=1-Math.min(1,Math.abs(a+20)/40);e.rig.shake=Math.max(e.rig.shake,o*.28*(1-n)),t.trainSpeed(Math.sin(Math.min(1,n*1.02)*Math.PI)),n>.55&&r===0&&(r=1,e.rig.go({p:[-2.1,1.66,3.4],l:[-6.2,1.6,-7],fov:46,sway:.4},6))},e=>e<.3?e*e/(.3*1.55):e<.45?(e*.6-.09)/.775+0:1-(1-e)**2*2.5379898693681686),t.train(0),t.sfx(`brake`),e.do({t:`arrive`}),n.bakeRainMap(-3,-14,42,16,26),await this.wait(1.6),t.stinger(`mid`),t.stage(1),await e.rig.go(this.views.train,3.2),e.lock(!1),e.setView(`train`)}async openGate(){let e=this.g;e.lock(!0),await this.wait(.9),this.n(`i_punchticket`).visible=!1,e.audio.stinger(`mid`),await e.rig.go(this.views.gate,1.8),e.audio.sfx(`gate`),await this.tween(3.4,e=>{this.n(`i_gate_l`).rotation.y=1.5*e,this.n(`i_gate_r`).rotation.y=-1.5*e}),e.e.r.shadowMap.needsUpdate=!0,e.lock(!1),e.setView(`gate`)}update(e){let t=this.t,n=this.g.e;this.buzz=Math.max(0,this.buzz-e*1.3);let r=[],i=[],a=0;this.lamps.forEach((n,o)=>{let s=e8[o],c=s*.85+2.3,l=(t+o*.6)%c,u=Math.floor(l/.85)<s&&l%.85<.46,d=u?1:.07;u!==!!this.lastTick[o]&&(this.lastTick[o]=+!!u,u&&!this.s.c1.power&&this.g.view===`lamps`&&this.g.audio.sfx(`gaspop`,{v:.35,x:n.l.position.x,z:n.l.position.z})),d*=.9;let f=.92+.05*Math.sin(t*9.1+o*2)*Math.sin(t*5.3+o)+.03*Math.sin(t*23+o);d=hi.lerp(d,f,this.power),this.buzz>0&&(d*=Math.random()*.6);let p=d>n.k?26:13;n.k+=(d-n.k)*Math.min(1,e*p),n.u.value=n.k,n.l.intensity=n.k*(o<2?95:70),a+=n.k;let m=n.l.position;r.push({p:m,c:xx.clone().multiplyScalar(n.k*.85)}),i.push({p:m,c:xx.clone().multiplyScalar(n.k*1.2),r:9})}),X.uLampI.value.set(_x.lamp[0]).multiplyScalar(_x.lamp[1]*a/4);let o=this.power,s=this.cabin.u;s.value=.25+.65*o,this.cabin.intensity=9*s.value,b2.station.value=.55+.6*o,this.clockL.intensity=.6+2.4*o,b2.win.value=.6+.4*o,r.push({p:this.cabin.position,c:xx.clone().multiplyScalar(.12*s.value)},{p:this.clockL.position,c:new q(`#ffd9a0`).multiplyScalar(.1+.16*o)});let c=b2.head.value=this.s.c1.arrived?.55:Math.max(b2.head.value,.12);this.head.intensity=c*260,r.push({p:this.head.position,c:new q(`#ffd6a0`).multiplyScalar(c*(this.d>-40?3.2:1.1))}),b2.coach.value=(this.d>0?.75:.95)*(.96+.04*Math.sin(t*7)),this.seatL.intensity=2.6;let l=Eb(this.d+26);r.push({p:new H(l.x,1.6,l.z),c:xx.clone().multiplyScalar(this.d>0?2:.25)}),n.air=r,ix([...i,{p:this.head.position,c:new q(`#ffd6a0`).multiplyScalar(c*1.2),r:12},{p:this.clockL.position,c:new q(`#ffd9a0`).multiplyScalar(.3),r:5}]),fx.uAmb.value.setRGB(.17,.22,.285);let u=.9+Math.sin(t*.13)*.5+Math.max(0,Math.sin(t*.37+1)-.7)*2.4;fx.uWind.value.set(u,.25+.3*Math.sin(t*.09)),this.g.audio.wind(u);let d=n.cam.position;this.g.audio.shelter(d.x>-3.3&&d.x<8?this.g.view===`seat`?.9:this.g.view===`signal`||this.g.view===`map`?.62:.32:0)}},Cx,wx,Tx,Ex,e5,t5,n5,r5,i5=e((()=>{Cx={zh:`零点机械城`,en:`Midnight Mechanism`},wx=[[`一`,`雨中的车站`,`23:59，一号站台`],[`二`,`无人看守的钟表铺`,`灯街七号`],[`三`,`午夜钟楼`,`城市的中央`]],Tx={squarekey:{n:`四方钥匙`,d:`挂钩上磨出了一道槽。它被取下、挂回，有过很多次。`},ticket14:{n:`车票`,d:`零次，00:00 开，单程。一号车厢 14 座。还没有打孔。`},watch:{n:`怀表`,d:`停在 23:59。表壳背面刻着：给米拉。底下是一行小字：灯街七号。`},balance:{n:`摆轮`,d:`薄得像一片叶子。放在掌心，它自己轻轻转了半圈。`},watchkey:{n:`表匙`,d:`表壳里还夹着一把小钥匙。它太大，上不了这只表。`},towerkey:{n:`钟楼的钥匙`,d:`沉。齿上没有锈，有人一直在给它上油。`},g12:{n:`十二齿轮`,d:`布谷鸟守着的那一枚。`},g15:{n:`十五齿轮`,d:`用一张糖纸包着。`},g48t:{n:`四十八齿轮`,d:`玩具车的后轮。齿间还缠着一截红线。`},ticket15:{n:`另一张车票`,d:`零次，00:00 开，单程。一号车厢 15 座。折了两折，压得很平。`}},Ex={looktip:`按住画面拖动，可以环顾四周。右下角的眼睛会指出能去的地方。`,wake:`雨声。站台上只有你一个人。`,clock:`23:59。秒针停在最后一格之前。`,train:`零次列车停在长桥上。车窗还亮着。`,tower:`钟楼没有点灯。`,bench:`一把伞，一只皮箱。椅面上只有一块是干的。`,caseopen:`衣服叠得很整齐，只装了半箱。`,book:`一本航海图册。书签夹在最后一页。`,umbrella:`伞是收好的，伞尖下没有水。`,lampI:`灯闪了几下，歇一会儿，又从头闪起。`,board0:`翻牌停在半途。没有电。`,board1:`最后一行：零次，00:00。`,hooks:`三个挂钩，两只水桶，一把钥匙。`,cablocked:`锁孔是方的。`,fuse:`啪的一声。闸刀自己弹了回来。`,signopow:`拉杆纹丝不动。配电柜里没有电。`,sigmap:`红线从长桥画到一号站台。`,sigrule:`一张守则，边角被手指磨圆了。`,mug:`茶早就凉了，杯底有一圈茶渍。`,stool:`凳子朝着窗。从这里能看见整座桥。`,gatelocked:`铁门关着。检票机在旁边。`,punchempty:`票口是空的。`,punchwatch:`压柄压不下去。也许该先去看看那趟车。`,punchbad:`压柄弹了回来。票面上没有留下印子。`,poster1:`“去看海。每夜零点，一号站台。”`,poster2:`奥古斯特钟表铺，灯街七号。`,poster3:`“钟楼若停，请各自保管好手里的时间。”`,trunk:`寄存牌还在。没有人来取。`,churn:`牛奶已经运空了。`,seat14:`14 座。椅垫上压痕很浅。`,seat15:`15 座。没有人坐过。`,flower:`一枝压干的花，花瓣还认得出颜色。`,phone:`只有风声。`,room:`炉子还是温的。`,wallclock:`摆是静的。指针停在 23:59。`,caseshut:`箱门关着。上面的钟不走，它就不开。`,got12:`十二齿轮。挂回墙边的钉板上了。`,got15:`十五齿轮。糖纸里包了很久。`,cuckoo12:`布谷鸟衔着一枚小齿轮。`,gotkey:`表壳里掉出一把小钥匙。`,boxkey:`抽屉弹开了。柜台那头，人偶抬起了头。`,stairs:`石阶向上。能听见风。`,watchbench0:`五枚很小的齿轮，盛在碟子边上。`,letter1:`桌上留着一张纸条。`,window2:`雨从招牌上淌下来。街对面没有一盏灯。`,stove:`炉膛里还有一点红。`,doll:`人偶低着头，发条走完了。`,dollwake:`人偶抬起头，看着门的方向。`,mirrorclock:`钟面是反的。柜台上刻着一行字：只有在镜子里，它才走得对。`,mirror:`镜子擦得很干净。`,cuckoo:`小门关着。指针可以拨动。`,heights:`门框上一道一道的刻痕。最上面那一道，离下面很远。`,drawer:`抽屉上三个数字轮。标签上写着：她七岁那年。`,drawer2:`一枚小齿轮，包在糖纸里。`,wallopen:`走时轮系被拆开了，四根轴空着。拆的人把齿轮按大小排好了。`,walltest0:`摇了一圈。指针没有跟上，有两枚齿轮没咬住。`,walltest1:`指针动了，但走得不对。分针走一圈，时针该走一格。`,walldone:`第一声滴答。然后，满屋子都是。`,watchbench:`怀表躺在绒布上。镊子摆在右手边。`,watchjam:`太大了，放不下。`,noglass:`放大镜还对着这个位置。`,needbalance:`轮系是通的。只差一枚摆轮。`,watchdone:`它走了起来。很轻，但没有停。`,boxlocked:`音乐盒的发条孔空着。`,boxagain:`星，月，鸟，雨，月，船。`,doorlocked:`后门通向钟楼。锁着。`,frame:`相框朝下扣着。背面写着：第一次看见海。`,coat:`两件雨衣。小的那件，袖口已经放长了三次。`,bed:`毯子掖得很好。`,ledger:`账簿停在三年前的同一天。之后每一页只写了日期。`,hall:`钟还没有走，但整座塔都在听雨。`,dialback:`钟面从背后看，数字是反的。时间在这里倒着走。`,glass:`彩窗破了一角。可以看见整座城。`,cityview:`车站的灯亮着。零次还在等。`,toy:`一辆木头小车。后轮是一枚铜齿轮。`,chair:`一把很矮的椅子，挨着窗。`,drawing:`蜡笔画：一座塔，一列火车，两个人。`,telescope:`望远镜对着车站，没有转动过。`,trainjam:`那两根轴挤不下它。`,trainpost:`中间的轴位被挡住了。`,traindir:`指针动了，方向却反了。`,push:`摆锤很沉。它在等第一下。`,bobtest:`你扶住摆锤，松开手，听它和怀表。`,nutmove:`摆锤移了一格。`,bells0:`五根绳子垂进黑暗里。`,got48:`四十八齿轮。红线缠了很久，才解开。`,trainratio:`指针动了，但走得太急。`,traindone:`指针轴缓缓转过一格，停下来等。`,pendfast:`钟摆比怀表快。`,pendslow:`钟摆比怀表慢。`,penddone:`一下，一下。和手里的表叠在一起。`,bellsdone:`最后一声在塔里绕了很久。`,clutchnot:`离合杆后面还没有动力。`,strain:`整座塔绷紧了。只有擒纵轮没有动。`,jamlook:`擒纵轮的齿间，好像夹着什么。`,ticket15:`折了两折的车票。15 座。`,pushnot:`摆锤推不动。`,nogear:`轴是空的。`,keeperbed:`一床毯子，一盏灯。灯油加得很满。`},e5={sigrule:{t:`联锁须知`,k:`print`,b:[`一、信号未复位，锁不开。`,`二、锁不开，道岔不动。`,`三、一号归位，二号才动。`,`四、锁不闭，信号不放。`,`拉不动，就先看看别的。`],s:`零点站 信号房`},book:{t:`航海图册`,k:`hand`,b:[`书签上写着：`,`听说那里的钟都走得慢一点。`,`你一定会喜欢。`],s:`米拉`},shopnote:{t:`便条`,k:`hand`,b:[`给修钟的人：`,`炉子我添过了。`,`齿轮都在屋里，一枚没有丢。`,`我自己拆的，我知道怎么装回去。`,`只是装不下手。`],s:`奥古斯特`},ledger:{t:`账簿`,k:`hand`,b:[`十月三日　擦柜台，给座钟上弦。`,`十月四日　她把箱子装了一半，又说不急。`,`十月五日　票买好了，两张，挨着的。`,`十月六日　　　　　`,`十月七日　　　　　`]},wallnote:{t:`学徒笔记`,k:`hand`,b:[`两根轴之间的距离是死的：`,`一大一小，齿数加起来总是六十。`,`分针走一圈，时针走一格。`,`十二比一，分两步走。`,`（爸爸说：别背，去摇一摇就懂了。）`],s:`米拉，九岁`},daughter:{t:`没有寄出的信`,k:`hand`,b:[`爸爸：`,`南边的医生说，海风对肺有好处。`,`也许一年，也许久一点。`,`你不用送我到车上。`,`送到钟楼底下，听它敲完十二下，就算送过了。`],s:`米拉`},drawernote:{t:`糖纸`,k:`hand`,b:[`换牙奖励，七岁。`,`余额：一枚齿轮，等她长大来领。`]},keeper1:{t:`守钟日志`,k:`hand`,b:[`23:58　她在站台上。`,`　　　　我从这里看得见那盏灯。`,`23:59　我本来应该下楼的。`]},keeper2:{t:`给修钟的人`,k:`hand`,b:[`我没有弄坏它，只是让它等一等。`,`我以为等我想好了，就下去。`,`后来雨一直下，车一直停着。`,`城里每一处停下的地方，`,`我都把修好它的零件留在了旁边。`,`请替我把它接上。`],s:`奥古斯特`}},t5={cabkey:[`配电柜的锁孔是方的。钥匙不会离得太远。`,`配电柜左边，再往里走几步，墙上有一排挂水桶的挂钩。`,`取下中间挂钩上的四方钥匙，打开配电柜。`],power:[`配电柜上有一句话：灯在说话。`,`每盏灯闪几下就歇一歇。灯下挂着罗马数字，和旋钮上的数字对应。`,`一到四号旋钮依次拨到 3、1、4、2，然后合上总闸。`],route:[`信号房里有线路图，也有一张守则。`,`先把信号和锁复位，道岔才会松开。目标是：一号扳下，二号归位，锁闭，最后放行。`,`依次拉动：出、锁、二、一、锁、进。`],seat:[`车到了。票上写着座位。`,`一号车厢的门就在站台这一侧。`,`打开车门，进包厢，拿起 14 座上的怀表。`],ticket:[`检票机需要一张票。`,`长椅上有一只皮箱。`,`打开皮箱，取出车票。`],punch:[`检票机要打印始发、经由和终点。`,`时刻板现在亮了。票上写着是哪一趟车。`,`三个转轮依次是：钟、桥、浪。投票，压下手柄。`],cuckoo:[`有一只钟走的是反的。`,`那只反面的钟，在镜子里是几点？布谷鸟钟的指针可以拨动。`,`把布谷鸟钟拨到七点二十分。`],drawer:[`抽屉上写着：她七岁那年。`,`后门的门框上有刻痕，旁边写着年龄和身高。`,`数字是 1、1、8。`],wall:[`两根轴之间的距离不变，所以每一对齿轮的齿数加起来也不变。`,`每对合计六十。分针走一圈，时针走一格，总共要减速十二倍，分两步完成。`,`一对用 12 和 48，另一对用 15 和 45，小的在前。装好后摇动手柄。`],watchgears:[`先把怀表放到工作台的绒布上。`,`太大放不下，太小碰不着。每根轴只有一枚正好。`,`从左到右：24、16、28。`],balance:[`轮系通了，还差让它呼吸的那一片。`,`墙钟走起来以后，下面的钟箱开了。`,`从墙钟的钟箱里取出摆轮，装回怀表。`],box:[`表壳里有一把不属于它的钥匙。`,`柜台上的音乐盒缺一把上弦的钥匙。`,`用表匙给音乐盒上弦，记住亮起的图案和顺序。`],leave:[`音乐盒的抽屉弹开了。`,`钥匙的齿上刻着一座塔。`,`拿起钥匙，打开后门。`],toy:[`少了一枚大齿轮。有人拿它做了别的东西。`,`看看守钟人的角落，那辆木头小车。`,`取下玩具车的后轮，它是四十八齿。`],train:[`比例你在钟表铺已经学会了。这一次还要看方向。`,`分针和时针要朝同一个方向走。中间每多一枚惰轮，方向就反一次。`,`左边装 12，右边装 48。中间不用 36，改用 16 和 20 两枚。`],pend:[`怀表是准的。`,`摆锤越低，摆得越慢。拧动下面的螺母，再和怀表比一比。`,`把螺母拧到第六格。`],bells:[`五根铃绳，五个图案。你在哪里见过它们？`,`音乐盒亮过一次：星在最前，船在最后。`,`依次拉：星、月、鸟、雨、月、船。`],clutch:[`第一根随时能动。后面的每一根，只认它前面那一根。`,`想动第四根，要第三根落下，前两根都抬起。`,`四根都抬起时，依次扳：一、二、一、三、一、二、一、四、一、二。`],jam:[`擒纵轮没有动。`,`走近看它的齿间。`,`取出夹在擒纵轮里的那张纸。`],push:[`现在没有什么挡着它了。`,`钟需要第一下。`,`推一下摆锤。`],end:[`听它敲完。`,``,``]},n5=[`十二下，一下也没有少。`,`零次列车晚点了很久。`,`15 座一直空着。
有人把两张票放在了一起。`,`后来城里的人说，那天夜里的雨，是在钟声里停的。`],r5=[`零点机械城`,``,`关卡、文字、模型、贴图、音乐与声音`,`均为本作原创，由程序生成`,``,`字体`,`Noto Serif CJK SC（思源宋体）　IM Fell Double Pica`,`（SIL Open Font License）`,``,`技术`,`Three.js　Blender`,``,``,`谢谢你把它接上。`]}));i5();var a5=`:root{--ink:#2a211a;--paper:#d9c9a5;--pale:#e4d9bf;--red:#7a2e28;--zh:"MM Serif","Noto Serif CJK SC","Songti SC","SimSun",serif;--en:"MM Fell","IM Fell Double Pica",Georgia,serif;--cur:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Ccircle cx='16' cy='16' r='3' fill='none' stroke='%23e4d9bf' stroke-width='1.4'/%3E%3C/svg%3E") 16 16,default;--cur-hot:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Cg fill='none' stroke='%23ffcf95' stroke-width='1.4'%3E%3Ccircle cx='16' cy='16' r='9'/%3E%3Cpath d='M16 3v5M16 24v5M3 16h5M24 16h5M16 16V11M16 16h3'/%3E%3C/g%3E%3C/svg%3E") 16 16,pointer}*{box-sizing:border-box;-webkit-tap-highlight-color:transparent;margin:0;padding:0}html,body{height:100%;color:var(--pale);font-family:var(--zh);-webkit-user-select:none;user-select:none;overscroll-behavior:none;background:#0b1118;overflow:hidden}canvas#c{touch-action:none;width:100%;height:100%;cursor:var(--cur);display:block;position:fixed;inset:0}#ui{pointer-events:none;font-size:17px;line-height:1.7;position:fixed;inset:0}:where(#ui) button{font:inherit;color:inherit;cursor:var(--cur-hot);pointer-events:auto;background:0 0;border:0}:where(#ui) button:focus-visible,:where(#ui) input:focus-visible{outline-offset:4px;outline:1px solid #ffcf95}[hidden]{display:none!important}.say{text-align:center;letter-spacing:.09em;text-shadow:0 1px 2px #05080c,0 0 14px #05080ccc,0 0 32px #05080c;opacity:0;text-wrap:balance;max-width:min(34em,84vw);font-size:clamp(17px,1.35vw,23px);transition:opacity .7s;position:absolute;bottom:max(7.5vh,56px);left:50%;transform:translate(-50%)}.say.on{opacity:1;transition-duration:.35s}.label{letter-spacing:.14em;color:#ffd9a8;text-shadow:0 0 6px #000,0 1px 2px #000;opacity:0;white-space:nowrap;font-size:14px;transition:opacity .18s;position:absolute;top:0;left:0}.label.on{opacity:.95}.hud{right:max(20px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));gap:4px;transition:opacity .5s;display:flex;position:absolute}.hud.busy{opacity:.25}.hud button{opacity:.62;width:48px;height:48px;transition:opacity .2s}.hud button:hover{opacity:1}.hud svg{fill:none;stroke:#e4d9bf;stroke-width:1.3px;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 3px #000);width:30px;height:30px;margin:auto;display:block}.items{left:max(18px,env(safe-area-inset-left));bottom:max(18px,env(safe-area-inset-bottom));align-items:flex-end;gap:10px;display:flex;position:absolute}.items button{width:62px;height:88px;color:var(--ink);clip-path:polygon(18% 0,82% 0,100% 16%,100% 100%,0 100%,0 16%);background:url(PAPER) 50%/200px;padding-top:15px;font-size:12px;line-height:1.15;transition:transform .25s;animation:.6s both tag;position:relative}.items button:before{content:"";background:#1c1712;border-radius:50%;width:7px;height:7px;margin-left:-3.5px;position:absolute;top:5px;left:50%}.items button:hover{transform:translateY(-6px)}.items canvas{width:40px;height:40px;margin:0 auto 2px;display:block}@keyframes tag{0%{transform:translateY(110%)rotate(-7deg)}}.menu{background:linear-gradient(270deg,#070b10d9 0,#070b1099 30%,#070b1000 58%);position:absolute;inset:0}.title{flex-direction:row-reverse;align-items:flex-start;gap:clamp(22px,3vw,56px);display:flex;position:absolute;top:50%;right:clamp(36px,9vw,170px);transform:translateY(-50%)}.title h1{writing-mode:vertical-rl;letter-spacing:.2em;color:#eadfc6;text-shadow:0 0 40px #000a;font-size:clamp(44px,min(6.4vw,9.6vh),104px);font-weight:400;line-height:1.05}.title h2{writing-mode:vertical-rl;font:italic 400 clamp(17px,1.5vw,25px)/1 var(--en);letter-spacing:.08em;color:#bba67c;border-right:1px solid #bba67c66;height:clamp(300px,58vh,620px);padding-top:.5em;padding-right:16px}.menu nav{flex-direction:row-reverse;gap:clamp(10px,1.1vw,20px);padding-top:.4em;display:flex}.menu nav button{writing-mode:vertical-rl;letter-spacing:.34em;color:#cfc2a4;min-width:44px;padding:12px 8px;font-size:clamp(18px,1.4vw,24px);transition:color .3s;position:relative}.menu nav button:hover,.menu nav button:focus-visible{color:#ffd9a8}.menu nav button:after{content:"";background:#ffb46a;width:1px;height:0;transition:height .35s;position:absolute;top:0;right:50%;transform:translate(16px)}.menu nav button:hover:after{height:100%}.menu small{color:#93a0a9;letter-spacing:.12em;font-size:13px;position:absolute;bottom:clamp(18px,3vh,34px);left:clamp(20px,3vw,48px)}.veil{pointer-events:auto;background:#04070bb8;place-items:center;padding:3vh 3vw;animation:.35s fi;display:grid;position:absolute;inset:0}@keyframes fi{0%{opacity:0}}.sheet{color:var(--ink);scrollbar-width:thin;scrollbar-color:#7a6844 transparent;background:url(PAPER) 50%/900px;width:min(640px,94vw);max-height:94vh;padding:clamp(26px,4.4vh,54px) clamp(24px,3.6vw,60px);position:relative;overflow:auto;box-shadow:0 26px 90px #000c,0 0 0 1px #0004}.sheet:before{content:"";outline-offset:-8px;pointer-events:none;border:1px solid #2a211a88;outline:3px double #2a211a55;position:absolute;inset:12px}.sheet h3{letter-spacing:.32em;text-align:center;text-indent:.32em;margin-bottom:.15em;font-size:28px;font-weight:400}.sheet .orn{width:240px;height:18px;stroke:var(--ink);fill:var(--ink);margin:2px auto 18px;display:block}.note.hand p{letter-spacing:.06em;min-height:1em;font-size:20px;line-height:2}.note.print p{letter-spacing:.08em;font-size:20px;line-height:2.05}.note .sig{text-align:right;letter-spacing:.14em;color:#4c3a28;margin-top:14px}.note{width:min(480px,92vw)}.note.hand{transform:rotate(-1.1deg)}.row{letter-spacing:.1em;border-bottom:1px solid #2a211a2e;grid-template-columns:7.2em 1fr;align-items:center;gap:16px;padding:9px 4px;display:grid}.row:last-of-type{border:0}.seg{flex-wrap:wrap;gap:2px;display:flex}.seg button,.act button{letter-spacing:.14em;color:#5b4a35;border-bottom:2px solid #0000;min-height:42px;padding:7px 13px;transition:all .2s}.seg button:hover,.act button:hover{color:#000}.seg button.on{color:var(--red);border-color:var(--red)}.act{flex-wrap:wrap;justify-content:center;gap:12px;margin-top:18px;display:flex}.act button{border:1px solid #2a211a77;padding:9px 20px}.act button:hover{color:var(--pale);background:#2a211a}input[type=range]{appearance:none;pointer-events:auto;width:100%;height:44px;cursor:var(--cur-hot);touch-action:none;background:repeating-linear-gradient(90deg,#2a211aa8 0 1px,#0000 1px 10%) 50%/calc(100% - 13px) 11px no-repeat,linear-gradient(#2a211a,#2a211a) 50%/100% 1px no-repeat}input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;background:var(--red);clip-path:polygon(50% 0,100% 22%,64% 100%,36% 100%,0 22%);width:13px;height:28px}input[type=range]::-moz-range-thumb{background:var(--red);clip-path:polygon(50% 0,100% 22%,64% 100%,36% 100%,0 22%);border:0;border-radius:0;width:13px;height:28px}.chap button{text-align:left;letter-spacing:.1em;border-bottom:1px solid #2a211a3a;grid-template-columns:3.2em 1fr auto;align-items:baseline;width:100%;min-height:60px;padding:15px 8px;display:grid}.chap button b{color:var(--red);font-size:26px;font-weight:400}.chap button span{font-size:20px}.chap button i{color:#6f5c42;font-size:14px;font-style:normal}.chap button:disabled{opacity:.36;cursor:var(--cur)}.chap button:not(:disabled):hover{background:#2a211a14}.hintp{right:max(24px,env(safe-area-inset-right));width:min(330px,86vw);color:var(--ink);pointer-events:auto;background:url(PAPER) 50%/600px;padding:20px 24px 14px;animation:.4s up;position:absolute;bottom:84px;box-shadow:0 12px 44px #000b}.hintp p{letter-spacing:.05em;font-size:16px}.hintp p+p{border-top:1px dashed #2a211a55;margin-top:9px;padding-top:9px}.hintp .act{justify-content:space-between;margin-top:10px}.hintp .act button{color:var(--red);border:0;padding:8px 2px;font-size:15px}@keyframes up{0%{opacity:0;transform:translateY(16px)}}.insp{text-align:center;text-shadow:0 0 14px #000,0 1px 2px #000;padding:0 7vw;position:absolute;bottom:max(8vh,48px);left:0;right:0}.insp b{letter-spacing:.28em;text-indent:.28em;color:#f0e2c2;font-size:27px;font-weight:400;display:block}.insp p{letter-spacing:.08em;text-wrap:balance;max-width:34em;margin:4px auto 0}.insp small{color:#a9b0b2;letter-spacing:.16em}.black{opacity:1;text-align:center;background:#05080c;place-items:center;display:grid;position:absolute;inset:0}.card{opacity:0;transition:opacity 1.1s}.card.on{opacity:1}.card b{letter-spacing:.3em;text-indent:.3em;color:#eadfc6;font-size:clamp(30px,3.4vw,54px);font-weight:400;display:block}.card i{color:#8d9aa3;letter-spacing:.24em;margin-top:14px;font-style:normal;display:block}.card em{color:#bba67c;letter-spacing:.5em;text-indent:.5em;margin-bottom:12px;font-style:normal;display:block}.boot svg{stroke:#bba67c;fill:none;width:148px;height:148px}.boot p{color:#8d9aa3;letter-spacing:.2em;margin-top:18px;font-size:14px}.mark{border:1px solid #ffcf95;border-radius:50%;width:26px;height:26px;margin:-13px;animation:3s both mk;position:absolute}.mark:after{content:attr(data-l);color:#ffe0b5;white-space:nowrap;text-shadow:0 0 5px #000,0 0 5px #000;letter-spacing:.1em;font-size:13px;position:absolute;top:30px;left:50%;transform:translate(-50%)}.mark.edge{border-color:#0000}.mark.edge:before{content:"";border:1.5px solid #ffcf95;border-width:1.5px 1.5px 0 0;position:absolute;inset:7px;transform:rotate(45deg)}.mark.edge[data-s=左]:before{transform:rotate(-135deg)}.mark.edge[data-s=上]:before{transform:rotate(-45deg)}.mark.edge[data-s=下]:before{transform:rotate(135deg)}.mark.edge[data-s=右]:after{left:auto;right:0;transform:none}.mark.edge[data-s=左]:after{left:0;transform:none}@keyframes mk{0%{opacity:0;transform:scale(1.7)}15%,75%{opacity:.95;transform:none}to{opacity:0}}.end{text-align:center;background:linear-gradient(#04070b00 62%,#04070ba6);place-items:end center;padding-bottom:max(11vh,44px);display:grid;position:absolute;inset:0}.end p{white-space:pre-line;letter-spacing:.14em;opacity:0;text-shadow:0 0 22px #04070b,0 0 8px #04070b;max-width:88vw;font-size:clamp(20px,1.8vw,30px);line-height:2;transition:opacity 1.6s}.end p.on{opacity:1}.stats{white-space:pre;color:#cfd8dc;background:#05080cc0;padding:8px 12px;font:13px/1.5 ui-monospace,Consolas,monospace;position:absolute;top:10px;left:12px}@media (max-width:760px),(max-height:470px){.items button{width:52px;height:74px;padding-top:12px;font-size:11px}.items canvas{width:32px;height:32px}.say{bottom:112px}.title{gap:14px;right:22px}.title h1{font-size:clamp(34px,min(12vw,10vh),60px)}.title h2{height:min(56vh,360px);padding-right:9px;font-size:15px}.menu nav{gap:0}.menu nav button{padding:10px 6px;font-size:17px}.menu{background:linear-gradient(270deg,#070b10e6 0,#070b1080 70%,#070b1030)}.row{grid-template-columns:5.6em 1fr;gap:8px}.sheet h3{font-size:22px}.note.hand p,.note.print p{font-size:17px;line-height:1.8}}@media (prefers-reduced-motion:reduce){*{transition-duration:50ms!important;animation-duration:10ms!important}}@media (max-height:800px){.sheet{padding:26px clamp(22px,3.4vw,56px)}.sheet h3{font-size:24px}.sheet .orn{margin-bottom:8px}.row{padding:3px 4px}.act{margin-top:12px}.note p{line-height:1.75!important}}`;w2();var o5=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r},s5=`<svg class="orn" viewBox="0 0 240 18" aria-hidden="true"><path d="M0 9h100M140 9h100" stroke-width="1"/><circle cx="120" cy="9" r="7" fill="none"/><path d="M120 4l5 5-5 5-5-5z" stroke="none"/><path d="M104 9l4-2v4zM136 9l-4-2v4z" stroke="none"/></svg>`,c5=e=>new Promise(t=>setTimeout(t,e*1e3)),l5=class{root=o5(`div`);g;sayE=o5(`div`,`say`);lab=o5(`div`,`label`);hudE=o5(`div`,`hud`);itemsE=o5(`div`,`items`);menuE=o5(`div`,`menu`);black=o5(`div`,`black`);card_=o5(`div`,`card`);boot=o5(`div`,`boot`);modal=null;hintE=null;insE=o5(`div`,`insp`);backB;sayT=0;statE=null;fadeV=0;fadeTo=null;endE=o5(`div`,`end`);constructor(e){this.g=e;let t=document.createElement(`canvas`);t.width=600,t.height=600,Cy(t.getContext(`2d`),600,600,`#d6c6a0`,.55);let n=o5(`style`);n.textContent=a5.replaceAll(`PAPER`,t.toDataURL(`image/webp`,.8)),document.head.append(n),this.root.id=`ui`,this.sayE.setAttribute(`aria-live`,`polite`);let r=(t,n,r)=>{let i=o5(`button`,``,`<svg viewBox="0 0 30 30" aria-hidden="true">${t}</svg>`);return i.title=n,i.setAttribute(`aria-label`,n),i.onclick=()=>{e.audio.unlock(),r(),i.blur()},this.hudE.append(i),i};this.backB=r(`<path d="M15 25V7M8 13l7-7 7 7"/><path d="M8 25h14"/>`,`退后（右键）`,()=>e.back()),this.backB.style.transform=`rotate(180deg)`,r(`<circle cx="15" cy="15" r="4"/><path d="M3 15c5-8 19-8 24 0-5 8-19 8-24 0z"/>`,`观察（空格）`,()=>this.marks()),r(`<circle cx="15" cy="17" r="9"/><path d="M15 8V4M12 4h6M12.6 14.5c0-3.4 5-3.2 5 0 0 2-2.5 2-2.5 4M15 21v.2"/>`,`提示（H）`,()=>e.hint()),r(`<path d="M10 7v16M20 7v16"/>`,`暂停（Esc）`,()=>this.pause(!0)),this.black.append(this.boot,this.card_),this.boot.innerHTML=`<svg viewBox="0 0 148 148"><circle cx="74" cy="74" r="70"/><circle cx="74" cy="74" r="64" stroke-width=".5"/>`+Array.from({length:60},(e,t)=>`<path d="M74 ${t%5,11}v${t%5?3:8}" transform="rotate(${t*6} 74 74)" stroke-width="${t%5?.6:1.5}"/>`).join(``)+`<path id="bh" d="M74 80V36" stroke-width="2.4"/><path id="bm" d="M74 84V20" stroke-width="1.3"/><circle cx="74" cy="74" r="3" fill="#bba67c"/></svg><p>雨还在下</p>`;for(let e of[this.menuE,this.hudE,this.itemsE,this.insE,this.endE])e.hidden=!0;this.black.append(),this.root.append(this.itemsE,this.sayE,this.lab,this.hudE,this.insE,this.endE,this.menuE,this.black),document.body.append(this.root),this.progress(0)}progress(e){let t=719*(.55+.45*e);this.boot.querySelector(`#bh`).setAttribute(`transform`,`rotate(${t/2} 74 74)`),this.boot.querySelector(`#bm`).setAttribute(`transform`,`rotate(${t*6%360} 74 74)`)}booted(){this.boot.hidden=!0}wait(e){this.boot.hidden=!e}fade(e,t){return this.fadeTo?.ok(),this.g.fast&&(t=.02),new Promise(n=>{this.fadeTo={v:e,d:t,from:this.fadeV,t:performance.now(),ok:n};let r=()=>{let e=this.fadeTo;if(!e||e.ok!==n)return;let t=Math.min(1,(performance.now()-e.t)/1e3/e.d);this.fadeV=e.from+(e.v-e.from)*t,this.black.style.opacity=String(1-this.fadeV),this.black.style.pointerEvents=this.fadeV<.5?`auto`:`none`,t>=1?(this.fadeTo=null,n()):setTimeout(r,16)};r()})}async card(e){let t=wx[e-1];this.boot.hidden=!0,this.card_.innerHTML=`<em>第${t[0]}章</em><b>${t[1]}</b><i>${t[2]}</i>`,this.g.fast||(await c5(.05),this.card_.classList.add(`on`),await c5(3.6),this.card_.classList.remove(`on`),await c5(1.1))}say(e,t){this.sayE.textContent=e,this.sayE.classList.add(`on`),this.sayT=t??Math.max(3.4,1.6+e.length*.19)}label(e,t=0,n=0){if(this.lab.classList.toggle(`on`,!!e),e){this.lab.textContent=e;let r=this.lab.offsetWidth;this.lab.style.transform=`translate(${Math.min(innerWidth-r-14,t+20)}px,${Math.max(8,n-30)}px)`}}busy(e){this.hudE.classList.toggle(`busy`,e),e&&this.label(null)}hud(e){this.hudE.hidden=!e,this.itemsE.hidden=!e,this.menuE.hidden=!0,e||this.closeHint()}viewChanged(e){this.backB.style.visibility=e?`visible`:`hidden`}items(){let e=this.g.s.items;if(this.itemsE.dataset.k===e.join())return;this.itemsE.dataset.k=e.join();let t=new Map([...this.itemsE.children].map(e=>[e.dataset.i,e]));this.itemsE.replaceChildren(...e.map(e=>t.get(e)??this.tag(e)))}tag(e){let t=o5(`button`);t.dataset.i=e,t.setAttribute(`aria-label`,`查看`+Tx[e].n);let n=o5(`canvas`);return n.width=n.height=80,u5(n.getContext(`2d`),e),t.append(n,document.createTextNode(Tx[e].n)),t.onclick=()=>{t.blur(),this.g.locks||this.g.inspect(e)},t}inspect(e){if(this.insE.hidden=!e,this.itemsE.style.opacity=e?`0`:``,!e)return;let t=Tx[e]??{n:`行李牌`,d:`米拉。随身，勿托运。`};this.insE.innerHTML=`<b>${t.n}</b><p>${t.d}</p><small>拖动旋转　点击放下</small>`}menu(e){this.closeAll(),this.hud(!1),this.endE.hidden=!0,this.boot.hidden=!0;let t=this.menuE;t.hidden=!1,t.innerHTML=`<div class="title"><h1>${Cx.zh}</h1><h2>${Cx.en}</h2><nav></nav></div><small>建议佩戴耳机</small>`;let n=t.querySelector(`nav`),r=(e,t)=>{let r=o5(`button`,``,e);return r.onclick=()=>{this.g.audio.unlock(),this.g.audio.sfx(`click`),t()},n.append(r),r};e&&r(`继续`,()=>void this.g.start(`continue`)),r(`新的一夜`,()=>e?this.confirm(`从头开始？`,`现有的进度会被这一夜盖过去。`,`从头开始`,()=>void this.g.start(`new`)):void this.g.start(`new`)),r(`章节`,()=>this.chapters()),r(`设定`,()=>this.settings());let i=()=>{this.g.audio.unlock(),t.removeEventListener(`pointerdown`,i)};t.style.pointerEvents=`auto`,t.addEventListener(`pointerdown`,i),n.firstElementChild.focus({preventScroll:!0}),n.firstElementChild.blur()}open(e,t=``,n){this.modal?.remove();let r=o5(`div`,`veil`),i=o5(`div`,`sheet `+t,e);return i.setAttribute(`role`,`dialog`),i.tabIndex=-1,r.append(i),r.onclick=e=>{e.target===r&&(n?n():this.shut())},this.root.append(r),this.modal=r,i.focus({preventScroll:!0}),i.style.outline=`none`,i}onShut=null;shut(){this.modal?.remove(),this.modal=null;let e=this.onShut;this.onShut=null,e?.()}closeAll(){this.onShut=null,this.modal?.remove(),this.modal=null,this.closeHint(),this.g.paused=!1}esc(){return this.g.insp?(this.g.closeInspect(),!0):this.modal?(this.shut(),!0):this.hintE?(this.closeHint(),!0):!1}acts(e,t){let n=o5(`div`,`act`);for(let[e,r]of t){let t=o5(`button`,``,e);t.onclick=()=>{this.g.audio.sfx(`click`,{v:.6}),r()},n.append(t)}e.append(n)}note(e){let t=e5[e],n=this.open(`<h3>${t.t}</h3>${s5}${t.b.map(e=>`<p>${e}</p>`).join(``)}${t.s?`<p class="sig">${t.s}</p>`:``}`,`note `+(t.k??`hand`));this.acts(n,[[`放回原处`,()=>this.shut()]])}confirm(e,t,n,r){let i=this.open(`<h3>${e}</h3>${s5}<p style="text-align:center">${t}</p>`,`note print`);this.acts(i,[[n,()=>{this.shut(),r()}],[`算了`,()=>this.shut()]])}pause(e){if(this.g.mode!==`play`)return;if(!e)return this.shut();this.g.paused=!0,this.g.closeInspect(!0),this.g.save.save(this.g.s);let t=this.g.s.time/60|0,n=this.open(`<h3>稍候</h3>${s5}<p style="text-align:center;letter-spacing:.1em">${wx[Math.min(3,this.g.s.ch)-1][1]}　·　已停留 ${t} 分钟</p><p style="text-align:center;color:#6f5c42;font-size:15px">进度已自动保存</p>`,`note print`);this.onShut=()=>{this.g.paused=!1},this.acts(n,[[`继续`,()=>this.shut()],[`设定`,()=>{this.settings(()=>this.pause(!0))}],[`章节`,()=>this.chapters(()=>this.pause(!0))],[`回到主菜单`,()=>{this.closeAll(),this.g.menu()}]])}chapters(e){let t=Math.min(3,this.g.save.chapters()),n=this.open(`<h3>章节</h3>${s5}<div class="chap"></div>`);e&&(this.g.paused=!0,this.onShut=e);let r=n.querySelector(`.chap`);wx.forEach((e,n)=>{let i=o5(`button`,``,`<b>${e[0]}</b><span>${n<t?e[1]:`———`}</span><i>${n<t?e[2]:`尚未抵达`}</i>`);i.disabled=n>=t,i.onclick=()=>{let e=!!this.g.save.load(),t=()=>{this.closeAll(),this.g.start(n+1)};e?this.confirm(`重走这一章？`,`会从这一章的开头开始，替换现有进度。`,`出发`,t):t()},r.append(i)}),this.acts(n,[[`合上`,()=>this.shut()]])}settings(e){let t=this.g,n=t.set,r=this.open(`<h3>设定</h3>${s5}`);e&&(this.onShut=e);let i=(e,t)=>{let n=o5(`div`,`row`,`<span>${e}</span>`);n.append(t),r.append(n)},a=(e,n,r,a)=>{let o=o5(`div`,`seg`),s=()=>[...o.children].forEach((e,t)=>{e.classList.toggle(`on`,n[t][1]===r()),e.setAttribute(`aria-pressed`,String(n[t][1]===r()))});for(let[e,r]of n){let n=o5(`button`,``,e);n.onclick=()=>{a(r),t.applySettings(),t.audio.sfx(`click`,{v:.5}),s()},o.append(n)}s(),i(e,o)},o=(e,r)=>{let a=o5(`input`);a.type=`range`,a.min=`0`,a.max=`100`,a.value=String(n.vol[r]*100|0),a.setAttribute(`aria-label`,e),a.oninput=()=>{n.vol[r]=a.value/100,t.applySettings()},a.onchange=()=>{r===`sfx`&&t.audio.sfx(`click`)},i(e,a)};o(`总音量`,`master`),o(`音乐`,`music`),o(`雨与环境`,`amb`),o(`机械与动作`,`sfx`),a(`画质`,[[`轻`,`low`],[`中`,`medium`],[`高`,`high`],[`极致`,`ultra`]],()=>n.q,e=>{n.q=e}),a(`动态分辨率`,[[`开`,!0],[`关`,!1]],()=>n.dyn,e=>{n.dyn=e}),a(`镜头晃动`,[[`有`,!1],[`减弱`,!0]],()=>n.reduce,e=>{n.reduce=e}),a(`物件名称`,[[`显示`,!0],[`隐藏`,!1]],()=>n.labels,e=>{n.labels=e}),this.acts(r,[[`合上`,()=>this.shut()]])}hint(e,t,n){this.closeHint();let r=o5(`div`,`hintp`,e.slice(0,t).filter(Boolean).map(e=>`<p>${e}</p>`).join(``));this.acts(r,[...t<3&&e[t]?[[`再说一点`,()=>this.g.hint()]]:[],[`知道了`,()=>this.closeHint()]]),this.root.append(r),this.hintE=r}closeHint(){this.hintE?.remove(),this.hintE=null}hintReset(){}marks(){if(this.g.locks||this.g.insp)return;this.root.querySelectorAll(`.mark`).forEach(e=>e.remove());let e=this.g.spots().filter(e=>e.vis&&e.label),t=[];for(let n of e){if(t.some(e=>Math.hypot(e.x-n.x,e.y-n.y)<30))continue;t.push(n);let e=o5(`div`,`mark`);e.dataset.l=n.label,e.style.left=n.x+`px`,e.style.top=n.y+`px`,this.root.append(e),setTimeout(()=>e.remove(),3e3)}let n={};for(let e of this.g.spots().filter(e=>e.side&&e.go&&e.label)){let t=n[e.side]=(n[e.side]??0)+1,r=o5(`div`,`mark edge`);r.dataset.l=e.label,r.dataset.s=e.side;let i=e.side===`左`||e.side===`右`;r.style.left=i?(e.side===`左`?34:innerWidth-34)+`px`:innerWidth/2+(t-1)*110+`px`,r.style.top=i?innerHeight*.4+(t-1)*58+`px`:(e.side===`上`?44:innerHeight-110)+`px`,this.root.append(r),setTimeout(()=>r.remove(),3e3)}!e.length&&!Object.keys(n).length&&this.say(`这里没有别的了。`)}fatal(e){this.black.style.opacity=`1`,this.black.style.pointerEvents=`auto`,this.black.replaceChildren(o5(`p`,``,e))}stats(){this.statE?(this.statE.remove(),this.statE=null):(this.statE=o5(`div`,`stats`),this.root.append(this.statE))}frame(e){if(this.sayT>0&&(this.sayT-=e)<=0&&this.sayE.classList.remove(`on`),this.statE){let e=this.g.e;this.statE.textContent=`${e.stats.fps.toFixed(0)} fps  ${e.stats.ms.toFixed(1)} ms
${e.W}×${e.H}  ${e.q}  ×${e.renderScale.toFixed(2)}
${e.stats.calls} 次绘制  ${e.stats.tris/1e3|0}k 三角形`}}async line(e,t){this.endE.hidden=!1;let n=o5(`p`,``,e);this.endE.replaceChildren(n),await c5(.06),n.classList.add(`on`),await c5(this.g.fast?.05:t),n.classList.remove(`on`),await c5(this.g.fast?.02:1.7)}async ending(){for(let e of n5)await this.line(e,4.6),await c5(this.g.fast?0:1.2)}async credits(){this.endE.hidden=!1;for(let e of r5.join(`
`).split(`


`).join(`
§
`).split(`
§
`).flatMap(e=>e.split(`

`)).filter(Boolean))await this.line(e,3.4);this.endE.replaceChildren(),this.endE.hidden=!0}};function u5(e,t){e.strokeStyle=e.fillStyle=`#2a211a`,e.lineWidth=3.2,e.lineCap=e.lineJoin=`round`;let n=(t,n=!1)=>{e.beginPath(),t(),n?e.fill():e.stroke()};t===`ticket14`||t===`ticket15`?(e.save(),e.translate(40,40),e.rotate(-.3),e.drawImage(e2(t).image,-36,-18,72,36),e.strokeRect(-36,-18,72,36),e.restore()):t===`watch`?(n(()=>e.arc(40,46,25,0,7)),e.lineWidth=1.5,n(()=>e.arc(40,46,20,0,7)),e.lineWidth=3,n(()=>{e.moveTo(40,46),e.lineTo(38,30),e.moveTo(40,46),e.lineTo(38.5,36)}),n(()=>{e.moveTo(40,21),e.lineTo(40,15)}),n(()=>e.arc(40,9,6,0,7))):t===`balance`?(n(()=>e.arc(40,40,28,0,7)),n(()=>{e.moveTo(12,40),e.lineTo(68,40)}),e.lineWidth=1.4,n(()=>{for(let t=0;t<17;t+=.2)e.lineTo(40+Math.cos(t)*t,40+Math.sin(t)*t)})):t===`squarekey`?(n(()=>e.ellipse(40,20,14,11,0,0,7)),n(()=>{e.moveTo(40,31),e.lineTo(40,70)}),e.fillRect(35,62,10,10)):t===`watchkey`?(n(()=>e.ellipse(28,24,11,9,0,0,7)),n(()=>e.ellipse(52,24,11,9,0,0,7)),e.lineWidth=6,n(()=>{e.moveTo(40,26),e.lineTo(40,62)})):t===`towerkey`&&(n(()=>e.arc(40,18,12,0,7)),n(()=>{e.moveTo(40,30),e.lineTo(40,72)}),n(()=>{e.moveTo(40,70),e.lineTo(56,70),e.lineTo(56,56),e.lineTo(48,56),e.lineTo(48,62),e.lineTo(40,62)}))}uy(),_b(),Sy(),w2();var d5={squarekey:[`station`,`i_squarekey`,[0,0,0],.3],watch:[`train`,`i_watch`,[Math.PI/2,0,0],.16],balance:[`shop`,`i_balance`,[Math.PI/2,0,0],.16],watchkey:[`shop`,`i_watchkey`,[Math.PI/2,0,0],.18],towerkey:[`shop`,`i_towerkey`,[Math.PI/2,0,0],.34]},f5={ticket14:[`ticket14`,.3,.15],ticket15:[`ticket15`,.3,.15],tag:[`tag`,.15,.24]};function p5(e){if(e.e.overlay)return e.e.overlay;let t=new go,n=new gp(30,1,.01,10);n.position.z=.8;let r=new Cp(0xffd2a0,3.4);r.position.set(-1,1.2,1.2);let i=new Cp(8363976,1.5);return i.position.set(1.4,-.2,.4),t.add(r,i,new ip(9413821,3811868,.8)),e.e.overlay={scene:t,cam:n}}async function m5(e,t){p5(t).scene.environment=t.e.scene.environment;let n=new co;if(f5[e]){let[t,r,i]=f5[e],a=_y(new tf({map:e2(t),roughness:.8,side:0,transparent:!0,alphaTest:.4}),{key:`c`}),o=vy(`paper`,!1),s=new xd(r,i),c=s.attributes.uv;for(let e=0;e<4;e++)c.setY(e,1-c.getY(e));let l=new vl(s,a),u=new vl(new xd(r,i),o);return u.rotation.y=Math.PI,u.position.z=-6e-4,n.add(l,u),n}let r=d5[e];if(!r)return null;let i=(await ub(r[0])).getObjectByName(r[1]);if(!i)return null;let a=i.clone(!0);a.position.set(0,0,0),a.rotation.set(0,0,0),a.visible=!0,a.traverse(e=>{let t=e;t.isMesh&&(t.material=vy(t.userData.mat,!1))});let o=new co;o.add(a),o.rotation.set(...r[2]),o.updateMatrixWorld(!0);let s=new is().setFromObject(o),c=s.getCenter(new H),l=s.getSize(new H),u=r[3]/Math.max(l.x,l.y,l.z),d=new co;return d.add(o),o.position.sub(c),d.scale.setScalar(u),n.add(d),n}var h5,g5=e((()=>{uy(),Sy(),hy(),h5=class{rt;mat;on;c=new H;n=new H;cam=new gp;m=new K;mesh;constructor(e,t,n){this.mesh=e,this.on=n,this.rt=new ra(t,t,{type:vt,samples:2,minFilter:B});let r=e.geometry,i=r.attributes.position;e.updateWorldMatrix(!0,!1);let a=[0,1,2].map(t=>new H().fromBufferAttribute(i,t).applyMatrix4(e.matrixWorld));r.computeBoundingBox(),r.boundingBox.getCenter(this.c).applyMatrix4(e.matrixWorld),this.n.crossVectors(a[1].sub(a[0]),a[2].sub(a[0])).normalize();let o=r.attributes.normal;o&&new H().fromBufferAttribute(o,0).transformDirection(e.matrixWorld).dot(this.n)<0&&this.n.negate(),this.mat=new Ed({uniforms:{...X,t:{value:this.rt.texture},uM:{value:this.m},uOn:{value:0}},vertexShader:`varying vec4 vS; varying vec2 vUv; varying vec3 vWP; uniform mat4 uM; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vWP=w.xyz; vS=uM*w; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec4 vS; varying vec2 vUv; varying vec3 vWP; uniform sampler2D t; uniform float uOn; ${dy}${fy} void main(){ vec2 e=min(vUv,1.-vUv); float ed=min(e.x*1.25,e.y); float sp=smoothstep(.10,.0,ed+ (fbm2(vUv*9.)-.5)*.10); float haze=.012+.03*fbm2(vUv*4.); vec2 u=vS.xy/vS.w+(vec2(vn(vUv*3.),vn(vUv*3.+7.))-.5)*.004; vec3 c=mix(vec3(.02,.024,.03),texture2D(t,u).rgb,uOn)*vec3(.80,.82,.78); c=mix(c+haze*vec3(.10,.10,.09),vec3(.028,.022,.016),sp*.85); gl_FragColor=vec4(c,1.); }`}),e.material=this.mat,e.castShadow=!1}render(e,t,n){let r=this.on();if(this.mat.uniforms.uOn.value=+!!r,!r)return;let i=new H().setFromMatrixPosition(n.matrixWorld),a=this.c.clone().sub(i);if(a.dot(this.n)>0)return;let o=this.n,s=e=>e.reflect(o),c=this.cam,l=s(a.clone()).negate().add(this.c),u=new H(0,0,-1).transformDirection(n.matrixWorld).add(i),d=s(this.c.clone().sub(u)).negate().add(this.c);c.position.copy(l),c.up.copy(s(new H(0,1,0).transformDirection(n.matrixWorld))),c.lookAt(d),c.near=n.near,c.far=n.far,c.projectionMatrix.copy(n.projectionMatrix),c.updateMatrixWorld(),this.m.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);let f=new yc().setFromNormalAndCoplanarPoint(o,this.c).applyMatrix4(c.matrixWorldInverse),p=new G(f.normal.x,f.normal.y,f.normal.z,f.constant),m=c.projectionMatrix.elements,h=new G((Math.sign(p.x)+m[8])/m[0],(Math.sign(p.y)+m[9])/m[5],-1,(1+m[10])/m[14]);p.multiplyScalar(2/p.dot(h)),m[2]=p.x,m[6]=p.y,m[10]=p.z+1,m[14]=p.w,c.projectionMatrixInverse.copy(c.projectionMatrix).invert(),this.mesh.visible=!1,e.setRenderTarget(this.rt),e.clear(),e.render(t,c),e.setRenderTarget(null),this.mesh.visible=!0}dispose(){this.rt.dispose(),this.mat.dispose()}}})),_5=t({LOOK2:()=>v5,Shop:()=>e7}),v5,y5,b5,x5,S5,C5,w5,T5,E5,e7,t7=e((()=>{uy(),rx(),_b(),g5(),gx(),Sy(),y8(),v5={exposure:1.62,low:`#22303f`,high:`#141d29`,glow:`#2c3a49`,fog:[.012,-2,.05,6],glowDir:[-1,.1,-.1],sky:[`#5b7ea6`,2.3],lamp:[`#ffa354`,2.5],warm:[`#ff9850`,1.6],shadowTint:`#827f82`,lightTint:`#90836f`,sat:.97,bloom:.07,vig:.46,contrast:1.06,env:.5,air:.022},y5=new q(`#ffa050`),b5=new q(`#ffb26a`),x5=Math.PI*2,S5=-11.983333333333333*Math.PI/6,C5=-59*Math.PI/30,w5=[10,12,15,20,40,45,48,50],T5=[16,20,24,28,32],E5=[`a`,`b`,`c`,`d`],e7=class extends ex{wg=new Map;tg=new Map;ws=[];ts=[];bar;esc;bal;balSlot;sel=null;phi=0;wphi=0;run=0;wrun=0;busy=!1;clocks=[];lampG=[];pend;spot;cold;oilA;oilB;stove;street;cu={a:0,d:0,mode:`m`};boxT=0;watchGone=!1;tk=0;cone=[0,0];async load(){let e=await ub(`shop`),t=this.root,n=this.g.e;t.add(e,lx()),t.updateMatrixWorld(!0),n.scene.add(t),tx(t,e=>{let t=nx(e);[`rainglass`,`windowpane`,`lampglass`,`lampglass2`,`flame`,`mirror`,`shadeglass`,`decal.rug`,`decal.shopsign`].includes(t)&&(e.castShadow=!1)});for(let e of[`pendant`,`benchlamp`,`chestlamp`,`counterlamp`,`streetlamp`]){let t={value:1};b8(this.n(e),{shadeglass:{uG:t},lampglass2:{uG:t},lampglass:{uG:t},flame:{uG:t}}),this.lampG.push(t)}let r=(e,n,r,i,a,o,s,c,l=4)=>{let u=new vp(r,i,a,o,s,1.7);return u.position.set(...e),u.target.position.set(...n),u.castShadow=!0,u.shadow.mapSize.setScalar(c),u.shadow.camera.near=.04,u.shadow.bias=-4e-4,u.shadow.normalBias=.006,u.shadow.radius=l,t.add(u,u.target),u},i=n.P.shadow;this.pend=r([-.05,2.2,-3.15],[-.05,0,-3.15],b5,44,9,1.3,.75,i),this.spot=r([-2.76,1.262,-3.205],[-2.7,.84,-3.05],b5,1.9,3.2,1.02,.8,i,3),this.cold=r([-9.5,6.4,-1.2],[-1,.3,-3.6],new q(`#7ea3cc`),210,22,.34,.5,i/2,3),this.cold.shadow.camera.near=3;let a=(e,n,r,i)=>{let a=new bp(n,r,i,1.8);return a.position.set(...e),t.add(a),a};this.oilA=a([.42,1.12,-6],y5,1.5,4),this.oilB=a([2.98,1.26,-2.2],y5,1.9,4.5),this.stove=a([-2.5,.46,-4.98],new q(`#ff6a2a`),2.2,4),this.street=a([-5.35,3,-5.15],y5,40,14),t.add(ox(),ax(n.P.rain*.6,15,11),sx(n.P.splash*.5),cx([{a:new H(-3.56,3.5,-1.2),b:new H(-3.56,3.5,-4.9),n:34,floor:-.18}])),fx.uWind.value.set(.5,.2);for(let e of w5)this.wg.set(e,this.free(`i_g`+e));for(let e of T5)this.tg.set(e,this.free(`i_wg`+e));this.ws=E5.map(e=>this.slot(`slot_`+e)),this.ts=[1,2,3].map(e=>this.slot(`slot_w`+e)),this.bar=this.free(`i_wbar`),this.esc=this.free(`i_wesc`),this.bal=this.free(`i_balance`),this.balSlot=this.slot(`slot_bal`);for(let e=0;e<=14;e++){let n=t.getObjectByName(`i_ck${e}_h`),r=t.getObjectByName(`i_ck${e}_m`),i=t.getObjectByName(`i_ck${e}_p`)??null;n&&r&&(n.rotation.z=S5,r.rotation.z=C5,this.clocks.push({p:i,h:n,m:r,L:e?.55+e*.37%.5:1.02}))}let o=null;tx(t,e=>{nx(e)===`mirror`&&(o=e)}),o&&(n.mirrors=[new h5(o,{low:384,medium:640,high:1024,ultra:1536}[n.q],()=>this.g.rig.view===this.views.mirror||this.g.rig.view===this.views.counter||n.q===`ultra`&&this.g.view===`room`)]),n.reflectY=null,n.setLook(v5),n.makeEnv(e=>{let t=Math.max(0,e.y);return new q().setRGB(.1+.05*t,.075+.03*t,.055+.02*t).multiplyScalar(e.y<0?.4:1)},[{d:[-1,.15,.1],s:11,c:`#7d9fc6`,i:1.5},{d:[.05,1,.1],s:4,c:`#ffb26a`,i:5},{d:[-.7,.5,-.4],s:2.5,c:`#ffb26a`,i:5},{d:[.8,.1,-.5],s:2.5,c:`#ff9d4d`,i:2.4}]);for(let[e,t,n,r]of[[.12,1.5,-3.36,3.62],[7,.12,.1,3.42]]){let i=new vl(new yd(e,t,8),new el({color:329482,side:2}));i.position.set(n,r,-3.2),i.castShadow=!0,i.userData.own=!0,this.root.add(i)}n.bakeRainMap(-6,-3.5,13,14,20),n.setKey(new H(-9.5,6.4,-1.2),new H(-1,.3,-3.6),34,20,new q(`#6f93bd`).multiplyScalar(.032)),this.defineViews(),this.hotspots(),this.sync(),n.r.shadowMap.needsUpdate=!0}defineViews(){this.views={room:{p:[1.28,1.62,-.42],l:[-.95,1.22,-5.4],fov:52,look:[.42,.16],focus:4.5,dof:.18},bench:{p:[-1.16,1.6,-2.86],l:[-2.9,.98,-3.08],fov:47,up:`room`,focus:1.6,dof:.5,look:[.3,.14]},watch:{p:[-2.61,1.012,-3.029],l:[-2.68,.846,-3.029],fov:34,up:`bench`,focus:.18,dof:.35,sway:.12,look:[.05,.04]},wall:{p:[-1.42,1.6,-4.38],l:[-1.42,1.6,-6.1],fov:43,up:`room`,focus:1.8,dof:.3,lamp:5},case:{p:[-.7,.98,-5.16],l:[-.74,.52,-6.05],fov:42,up:`wall`,focus:.95,dof:.4,lamp:1.6},cuckoo:{p:[.62,1.74,-4.94],l:[.62,1.8,-6.1],fov:45,up:`room`,focus:1,dof:.5,lamp:1.6},code:{p:[.62,1.06,-5.12],l:[.62,.7,-5.8],fov:36,up:`desk`,focus:.75,dof:.4,lamp:1.1},desk:{p:[.62,1.46,-4.7],l:[.62,.74,-5.74],fov:44,up:`room`,focus:1.25,dof:.5,lamp:1.6},door:{p:[1.92,1.5,-4.25],l:[2.08,1.26,-6.2],fov:48,up:`room`,focus:1.9,dof:.3,lamp:6},heights:{p:[1.86,1.34,-5.38],l:[1.77,1.27,-6.2],fov:56,up:`door`,focus:.8,dof:.4,lamp:1.4},counter:{p:[1.3,1.62,-2.62],l:[2.92,1.16,-3.42],fov:50,up:`room`,focus:1.9,dof:.4,lamp:1.6},box:{p:[2.18,1.44,-2.42],l:[2.73,1.07,-2.42],fov:38,up:`counter`,focus:.66,dof:.5,lamp:.5},mirror:{p:[2.1,1.5,-2.02],l:[3.02,1.3,-3.62],fov:38,up:`counter`,focus:1.9,dof:.3,lamp:1.3},window:{p:[-1.95,1.62,-2.6],l:[-5.2,1.7,-3.7],fov:50,up:`bench`,focus:4,dof:.4}}}hotspots(){let e=this.g,t=()=>this.s.c2,n=t=>()=>e.say(t),r=(e,t,n,r,i,a)=>this.hot(`go_`+e,{at:t,size:n},{views:r,label:i,go:e,when:a}),i=[`room`];r(`bench`,[-2.7,1,-3],[.9,.7,2.6],[...i,`wall`,`counter`],`工作台`),r(`wall`,[-1.4,1.75,-6.05],[2,2.6,.5],[...i,`bench`,`cuckoo`,`case`,`desk`],`墙钟`),r(`cuckoo`,[.62,1.8,-6.1],[.5,1,.4],[...i,`desk`,`wall`,`door`],`布谷鸟钟`),r(`desk`,[.62,.5,-5.9],[1.1,.9,.6],[...i,`cuckoo`,`door`,`wall`],`抽屉柜`),r(`door`,[2.3,1.2,-6.1],[1.3,2.5,.3],[...i,`desk`,`cuckoo`,`counter`],`后门`),r(`counter`,[2.75,1.1,-3.2],[.9,1.2,3.2],[...i,`door`],`柜台`),r(`watch`,[-2.68,.86,-3.05],[.42,.1,.56],[`bench`],`绒布垫`),r(`window`,[-3.15,1.95,-3],[.2,1.5,2.9],[`bench`],`窗`),r(`case`,[-.88,.72,-5.95],[1,.95,.3],[`wall`],`钟箱`),r(`heights`,[1.76,1.27,-6.14],[.22,1,.1],[`door`],`门框`),r(`box`,[2.7,1.06,-2.42],[.36,.2,.38],[`counter`,`mirror`],`音乐盒`),r(`mirror`,[2.95,1.4,-3.5],[.6,.9,.9],[`counter`,`box`],`反着走的钟`);for(let e of w5)this.hot(`g`+e,this.wg.get(e).o,{views:[`wall`],label:e+` 齿`,when:()=>!t().wallDone&&t().tray.includes(e),click:()=>this.pick(`wall`,e)});this.ws.forEach((e,n)=>{this.hot(`slot`+E5[n],{at:[e.p.x,e.p.y,e.p.z+.02],size:[.136,.136,.08]},{views:[`wall`],label:[`分轴`,`过轮轴`,`过轮轴`,`时轴`][n],when:()=>!t().wallDone,click:()=>this.tap(`wall`,n)})}),this.hot(`crank`,`i_crank`,{views:[`wall`],label:`摇把`,pad:.04,when:()=>!t().wallDone,click:()=>e.do({t:`crank`})}),this.hot(`wallnote`,{at:[-1.64,1.05,-6.15],size:[.2,.28,.04]},{views:[`wall`],label:`笔记`,click:()=>e.note(`wallnote`)}),this.hot(`dial`,{at:[-.88,2.48,-6.05],size:[.8,.8,.1]},{views:[`wall`],label:`钟面`,click:n(`wallclock`)}),this.hot(`wdoor`,{at:[-.88,.75,-5.95],size:[1,.85,.06]},{views:[`case`],label:`箱门`,when:()=>!t().wallDone,click:n(`caseshut`)}),this.hot(`balance`,this.bal.o,{views:[`case`],label:`摆轮`,pad:.05,when:()=>t().wallDone&&!this.s.items.includes(`balance`)&&!t().watchDone,click:()=>e.do({t:`take`,i:`balance`})}),this.hot(`cudial`,{at:[.62,1.875,-6.025],size:[.21,.21,.03]},{views:[`cuckoo`],label:`拨动指针`,when:()=>!t().cuckooOpen,drag:(e,t,n)=>this.dragCuckoo(n),click:n(`cuckoo`)});for(let n=0;n<2;n++)this.hot(`cone`+n,`i_cone`+n,{views:[`cuckoo`],label:n?`拨快十分`:`拨慢十分`,pad:.03,when:()=>!t().cuckooOpen,click:()=>{this.cone[n]=1,e.do({t:`cuckoo`,d:n?10:-10})}});this.hot(`g12c`,`i_g12c`,{views:[`cuckoo`],label:`十二齿轮`,pad:.03,when:()=>t().cuckooOpen&&this.n(`i_g12c`).visible,click:()=>e.do({t:`take`,i:`g12`})}),r(`code`,[.62,.69,-5.69],[.4,.2,.04],[`desk`],`数字轮`,()=>!t().drawerOpen);for(let n=0;n<3;n++)this.hot(`code`+n,`i_code`+n,{views:[`code`],label:`数字轮`,pad:.012,when:()=>!t().drawerOpen,click:t=>e.do({t:`code`,i:n,d:this.n(`i_code`+n).parent.worldToLocal(t.point.clone()).y<-.012?-1:1})});this.hot(`g15d`,`i_g15d`,{views:[`desk`],label:`十五齿轮`,pad:.02,when:()=>t().drawerOpen&&this.n(`i_g15d`).visible,click:()=>e.do({t:`take`,i:`g15`})}),this.hot(`candy`,{at:[-.1,-.07,-.275],size:[.15,.02,.11],parent:this.n(`i_drawer`)},{views:[`desk`],label:`糖纸`,when:()=>t().drawerOpen,click:()=>e.note(`drawernote`)}),this.hot(`letter`,{at:[.64,.85,-5.84],size:[.18,.02,.25]},{views:[`desk`],label:`信`,click:()=>e.note(`daughter`)}),this.hot(`frame`,{at:[.95,.86,-5.9],size:[.24,.03,.28]},{views:[`desk`],label:`相框`,click:n(`frame`)}),this.hot(`coats`,{at:[1.46,1.2,-6.05],size:[.5,1,.25]},{views:[`room`,`door`],label:`雨衣`,click:n(`coat`)}),this.hot(`marks`,{at:[1.76,1.27,-6.14],size:[.2,.95,.06]},{views:[`heights`],label:`刻痕`,click:n(`heights`)}),this.hot(`sdoor`,{at:[2.3,1.05,-6.2],size:[.9,2.1,.1]},{views:[`door`],label:`后门`,when:()=>!t().door,click:()=>e.do({t:`sdoor`})}),this.hot(`leave`,{at:[2.3,1.05,-6.6],size:[.9,2.1,.2]},{views:[`door`,`room`],label:`上楼`,when:()=>t().door,click:()=>e.nextChapter(3)}),this.hot(`ledger`,{at:[2.6,1.03,-3.02],size:[.28,.06,.38]},{views:[`counter`],label:`账簿`,click:()=>e.note(`ledger`)}),this.hot(`doll`,{at:[2.8,1.18,-4.42],size:[.2,.38,.2]},{views:[`counter`,`mirror`],label:`人偶`,click:()=>e.say(this.s.c2.box?`dollwake`:`doll`)}),this.hot(`mclock`,{at:[2.86,1.22,-3.5],size:[.32,.46,.1]},{views:[`mirror`],label:`反着走的钟`,click:n(`mirrorclock`)}),this.hot(`mglass`,{at:[3.17,1.6,-3.45],size:[.05,1,1.2]},{views:[`mirror`],label:`镜子`,click:n(`mirror`)}),this.hot(`ding`,{at:[2.52,1.03,-4.1],size:[.1,.08,.1]},{views:[`counter`],label:`柜台铃`,click:()=>{e.audio.sfx(`ding`)}}),this.hot(`mbox`,{at:[2.7,1.08,-2.42],size:[.26,.14,.34]},{views:[`box`],label:`音乐盒`,click:()=>{this.busy||e.do({t:`box`})}}),this.hot(`towerkey`,`i_towerkey`,{views:[`box`],label:`钥匙`,pad:.02,when:()=>t().box&&this.n(`i_towerkey`).visible&&!this.busy,click:()=>e.do({t:`take`,i:`towerkey`})}),this.hot(`shopnote`,{at:[-2.5,.85,-2.24],size:[.26,.03,.2]},{views:[`bench`],label:`便条`,click:()=>e.note(`shopnote`)}),this.hot(`stovex`,{at:[-2.66,.6,-5.5],size:[.7,1.1,.7]},{views:[`room`,`wall`],label:`炉子`,click:n(`stove`)}),this.hot(`street`,{at:[-5,1.7,-3.7],size:[.2,2.4,3]},{views:[`window`],label:`灯街`,click:n(`window2`)}),this.hot(`pad`,{at:[-2.68,.856,-3],size:[.12,.02,.14]},{views:[`watch`,`bench`],label:`放下怀表`,when:()=>!t().watchOpen&&this.s.items.includes(`watch`),click:()=>{e.view===`watch`?e.do({t:`wopen`}):e.go(`watch`).then(()=>e.do({t:`wopen`}))}});for(let n of T5)this.hot(`wg`+n,this.tg.get(n).o,{views:[`watch`],label:n+` 齿`,pad:.002,when:()=>!t().watchGears&&t().wtray.includes(n),click:()=>t().watchOpen?this.pick(`watch`,n):e.say(`watchbench0`)});this.ts.forEach((e,n)=>this.hot(`wslot`+n,{at:[e.p.x,e.p.y+.002,e.p.z],size:[.0125,.006,.0125]},{views:[`watch`],label:`轴`,when:()=>t().watchOpen&&!t().watchGears,click:()=>this.tap(`watch`,n)})),this.hot(`balslot`,{at:[this.balSlot.p.x,this.balSlot.p.y,this.balSlot.p.z],size:[.018,.006,.018]},{views:[`watch`],label:`摆轮位`,when:()=>t().watchGears&&!t().watchDone,click:()=>{e.do({t:`balance`})[0]?.k===`no`&&e.say(`needbalance`)}})}set_(e){return e===`wall`?this.wg:this.tg}unpick(){if(!this.sel)return;let e=this.set_(this.sel.set).get(this.sel.z);this.sel=null,e.at===e.home&&this.move(e,e.home,0,0,.2)}pick(e,t){let n=this.sel?.z===t&&this.sel.set===e;if(this.unpick(),n)return;this.sel={set:e,z:t};let r=this.set_(e).get(t),i=e===`wall`?.05:.004,a={p:r.home.p.clone().add(new H(0,0,i).applyQuaternion(r.home.q)),q:r.home.q};this.move(r,a,0,0,.22),r.at=r.home,this.g.audio.sfx(`pick`,{v:.7,rate:1.4-t*.008}),this.g.ui.label(null)}tap(e,t){let n=this.s.c2,r=(e===`wall`?n.wall:n.wslots)[t];if(this.sel?.set===e){let n=this.sel.z;this.g.do(e===`wall`?{t:`wall`,slot:t,z:n}:{t:`wslot`,slot:t,z:n}).some(e=>e.k===`gearon`)&&(this.sel=null)}else r==null?this.g.say(`nogear`):this.g.do(e===`wall`?{t:`wall`,slot:t,z:null}:{t:`wslot`,slot:t,z:null})}wallAng(){let e=this.s.c2.wall,t=c8(e),n=this.ws,r=this.phi,i=t.ab?w8(r,e[0],T8(n[0],n[1]),e[1]):null,a=t.ab?w8(0,e[0],T8(n[0],n[1]),e[1]):0,o=i===null?0:i-a,s=t.cd?w8(o,e[2],T8(n[2],n[3]),e[3]):null;return this.turn=o,[e[0]==null?null:r,i??(e[1]==null?null:0),e[2]==null?null:o,s??(e[3]==null?null:0)]}turn=0;poseWall(){let e=this.wallAng();this.s.c2.wall.forEach((t,n)=>{if(t!=null&&!this.tweens.size){let r=this.wg.get(t);r.a=e[n],C8(r)}else if(t!=null&&this.run>0){let r=this.wg.get(t);r.a=e[n],C8(r)}});for(let e of[`b`,`c`])this.n(`i_disc_`+e).rotation.z=this.turn;this.n(`i_rod`).position.set(-Math.sin(this.turn)*.021,Math.cos(this.turn)*.021,0)}watchAng(){let e=this.s.c2.wslots,t=l8(e),n=[this.bar.home,...this.ts,this.esc.home],r=[i8[0],...e,i8[4]],i=[this.wphi];for(let e=1;e<5;e++)i.push(e<=t?w8(i[e-1],r[e-1],T8(n[e-1],n[e]),r[e]):r[e]==null?null:0);return i}poseWatch(){let e=this.watchAng();this.bar.a=e[0],C8(this.bar),this.esc.a=e[4],C8(this.esc),(this.wrun>0||!this.tweens.size)&&this.s.c2.wslots.forEach((t,n)=>{if(t!=null){let r=this.tg.get(t);r.a=e[n+1],C8(r)}})}place(e,t,n=!1){let r=this.s.c2,i=(e===`wall`?r.wall:r.wslots).indexOf(t),a=this.set_(e).get(t),o=i<0?a.home:(e===`wall`?this.ws:this.ts)[i],s=i<0?0:(e===`wall`?this.wallAng():this.watchAng().slice(1))[i]??0;if(n)a.at=o,a.a=s,C8(a);else return this.move(a,o,s,e===`wall`?.14:.012,.62)}dragCuckoo(e){let t=this.s.c2,n=this.n(`i_cu_m`).parent,r=this.local(n);if(!r)return;let i=Math.atan2(r.x,r.y);if(e===`start`){this.cu={a:i,d:0,mode:Math.hypot(r.x,r.y)<.042?`h`:`m`};return}if(e===`move`){let e=i-this.cu.a;for(;e>Math.PI;)e-=x5;for(;e<-Math.PI;)e+=x5;this.cu.a=i;let n=Math.round(this.cu.d/5);this.cu.d+=e/x5*(this.cu.mode===`h`?720:60),Math.round(this.cu.d/5)!==n&&this.g.audio.sfx(`tick`,{v:.35}),this.cuHands(t.cuckoo+this.cu.d);return}let a=this.cu.mode===`h`?10:5,o=Math.round((t.cuckoo+this.cu.d)/a)*a-t.cuckoo;this.cu.d=0,o&&this.g.do({t:`cuckoo`,d:o}),this.cuHands(t.cuckoo)}cuHands(e){this.cuShown=e,this.n(`i_cu_h`).rotation.z=-e/720*x5,this.n(`i_cu_m`).rotation.z=-e/60*x5}cuShown=0;sync(){let e=this.s.c2,t=e=>this.s.items.includes(e),n=t=>e.tray.includes(t)||e.wall.includes(t);this.sel=null,this.watchGone=e.watchDone,this.run=+!!e.wallDone,this.wrun=+!!e.watchDone;for(let e of w5)this.place(`wall`,e,!0),this.wg.get(e).o.visible=n(e);for(let e of T5)this.place(`watch`,e,!0);this.vis(),this.cuHands(e.cuckoo),this.n(`i_cudoor`).rotation.y=e.cuckooOpen?-2:0,this.n(`i_bird`).position.z=e.cuckooOpen?.075:0,this.n(`i_g12c`).visible=e.cuckooOpen&&!n(12),this.n(`i_g12c`).position.z=.07,this.n(`i_drawer`).position.z=e.drawerOpen?.27:0,this.n(`i_g15d`).visible=!n(15),e.code.forEach((e,t)=>{this.n(`i_code`+t).rotation.x=e*x5/10}),this.n(`i_wdoor`).rotation.y=e.wallDone?-1.9:0,this.bal.o.visible=!t(`balance`)&&!e.watchDone,this.n(`i_boxlid`).rotation.x=e.box?-1.45:0,this.n(`i_boxdrawer`).position.z=e.box?.085:0,this.n(`i_towerkey`).visible=!t(`towerkey`)&&!e.door,this.n(`i_sdoor`).rotation.y=e.door?-1.7:0,this.n(`i_dollhead`).rotation.set(e.box?-.05:.62,e.box?.75:.1,0),this.poseWall(),this.poseWatch(),this.g.e.r.shadowMap.needsUpdate=!0}vis(){let e=this.s.c2,t=e.watchOpen&&!this.watchGone;for(let e of[`i_wcase`,`i_wbar`,`i_wesc`])this.n(e).visible=t;this.n(`i_wcock`).visible=t&&e.watchDone,this.n(`i_watchkey`).visible=!1;for(let n of T5)this.tg.get(n).o.visible=t||!e.wslots.includes(n);e.watchDone&&t&&(this.bal.o.visible=!0)}on(e){let t=this.g,n=t.audio,r=this.s.c2,i=()=>{t.e.r.shadowMap.needsUpdate=!0};if(e.k===`gearon`){let t=e.note===`watch`,i=(t?r.wslots:r.wall)[e.i],a=this.set_(t?`watch`:`wall`);for(let[e,n]of a)e!==i&&n.at!==n.home&&!(t?r.wslots:r.wall).includes(e)&&this.place(t?`watch`:`wall`,e);this.place(t?`watch`:`wall`,i).then(()=>{n.sfx(e.ok?`mesh`:`metal`,{v:t?.5:.9,rate:t?1.8:1}),(t?r.wslots:r.wall).forEach(e=>{e!=null&&this.place(t?`watch`:`wall`,e,!0)}),this.poseWall(),this.poseWatch()})}if(e.k===`gearoff`){let t=e.note===`watch`;n.sfx(`pick`);for(let[e,n]of this.set_(t?`watch`:`wall`))n.at!==n.home&&!(t?r.wslots:r.wall).includes(e)&&this.place(t?`watch`:`wall`,e)}if(e.k===`jam`){n.sfx(`stuck`),t.say(`watchjam`);let e=this.sel;if(e){let t=this.set_(e.set).get(e.z),n=t.o.position.clone();this.tween(.35,r=>{t.o.position.x=n.x+Math.sin(r*18)*(e.set===`wall`?.008:7e-4)*(1-r)})}}if(e.k===`crank`&&this.crank(!!e.ok,e.note),e.k===`take`){let r=e.note;if(r===`g12`||r===`g15`){let e=r===`g12`?12:15,i=this.n(r===`g12`?`i_g12c`:`i_g15d`);i.visible=!1,this.wg.get(e).o.visible=!0,n.sfx(`metal`,{rate:1.3}),t.say(r===`g12`?`got12`:`got15`)}r===`balance`&&(this.bal.o.visible=!1,n.sfx(`pick`)),r===`towerkey`&&(this.n(`i_towerkey`).visible=!1,n.sfx(`metal`)),i()}if(e.k===`cuckoo`){n.sfx(`tick`,{v:.6});let t=this.cuShown,i=r.cuckoo;for(;i-t>360;)i-=720;for(;i-t<-360;)i+=720;this.tween(.3,e=>this.cuHands(t+(i-t)*e)),e.ok&&this.cuckooOpen()}if(e.k===`code`){let t=this.n(`i_code`+e.i),i=t.rotation.x,a=r.code[e.i]*x5/10;for(;a-i>Math.PI;)a-=x5;for(;a-i<-Math.PI;)a+=x5;n.sfx(`click`,{v:.7,rate:1.2}),this.tween(.22,e=>{t.rotation.x=i+(a-i)*e},x8.back)}e.k===`drawer`&&this.wait(.35).then(()=>{n.sfx(`latch`),n.sfx(`drawer`,{delay:.15});let e=this.n(`i_drawer`);return n.stinger(`small`),this.tween(1.1,t=>{e.position.z=.27*t},x8.out).then(()=>{i(),t.view===`code`&&t.go(`desk`)})}),e.k===`wopen`&&(this.vis(),n.sfx(`latch`,{rate:1.6,v:.6}),t.say(`watchbench`),i()),e.k===`wgears`&&this.wait(.8).then(()=>(n.sfx(`wind`,{v:.5}),this.wrun=.01,this.tween(1.6,e=>{this.wphi-=.012*(1-e)}))).then(()=>{this.wrun=0,t.say(`needbalance`)}),e.k===`watchdone`&&this.watchDone(),e.k===`locked`&&(n.sfx(`rattle`),t.say(e.note===`box`?`boxlocked`:`doorlocked`)),e.k===`box`&&this.playBox(e.note!==`again`),e.k===`sdoor`&&(n.sfx(`latch`),n.sfx(`creak`,{delay:.3}),t.lock(!0),this.tween(2.4,e=>{this.n(`i_sdoor`).rotation.y=-1.7*e}).then(()=>{i(),t.lock(!1),t.say(`stairs`)}))}async crank(e,t){let n=this.g,r=n.audio,i=this.n(`i_ck0_h`),a=this.n(`i_ck0_m`),o=this.n(`i_crank`);n.lock(!0),this.unpick(),this.run=.5,r.sfx(`wind`);let s=c8(this.s.c2.wall),c=this.phi,l=s.ab&&s.cd?1/s.ratio:0,u=this.s.c2.wall[0]!=null;await this.tween(e?4.2:2.6,e=>{o.rotation.z=-e*x5*2,u&&(this.phi=c-e*x5*1),a.rotation.z=C5-(u?e*x5:0),i.rotation.z=S5-e*x5*l}),e?(r.sfx(`clunk`),await this.tween(.9,e=>{i.rotation.z=S5-x5*l*(1-e)},x8.back),await this.wait(.5),r.sfx(`tick`,{v:1}),this.run=1,await this.wait(1.1),n.say(`walldone`,4),n.audio.amb({rain:.12,rainroof:.5,stove:.35,clocks:.5},4),r.stinger(`mid`),r.stage(1),await n.rig.go({p:[.9,1.6,-1.6],l:[-.6,1.6,-6],fov:58},3.6),await this.wait(2.2),r.sfx(`latch`),r.sfx(`creak`,{v:.5,delay:.2}),this.tween(1.8,e=>{this.n(`i_wdoor`).rotation.y=-1.9*e}).then(()=>{n.e.r.shadowMap.needsUpdate=!0}),await n.rig.go(n.ch.views.case,2.8),n.lock(!1),n.setView(`case`)):(this.run=0,r.sfx(`stuck`),n.say(t===`ratio`?`walltest1`:`walltest0`),l&&this.tween(.8,e=>{i.rotation.z=S5-x5*l*(1-e)}),n.lock(!1))}async cuckooOpen(){let e=this.g,t=e.audio,n=this.n(`i_bird`),r=this.n(`i_cudoor`);e.lock(!0),await this.wait(.5),t.sfx(`latch`),await this.tween(.4,e=>{r.rotation.y=-2*e},x8.out);for(let e=0;e<3;e++)t.sfx(`cuckoo`,{delay:.04}),await this.tween(.22,e=>{n.position.z=.075*e,n.rotation.x=.25*Math.sin(e*Math.PI)},x8.out),await this.wait(.36),e<2&&await this.tween(.2,e=>{n.position.z=.075-.05*e});this.n(`i_g12c`).visible=!0,t.sfx(`metal`,{rate:1.6,v:.6}),await this.tween(.5,e=>{this.n(`i_g12c`).position.z=.07,this.n(`i_g12c`).rotation.z=Math.sin(e*9)*.3*(1-e)}),t.stinger(`small`),e.lock(!1),e.say(`cuckoo12`)}async watchDone(){let e=this.g,t=e.audio;e.lock(!0),this.vis(),this.bal.o.visible=!0,t.sfx(`pick`,{rate:1.5});let n=this.bal.o;this.bal.o.position.copy(this.balSlot.p).add(new H(.09,.05,.02)),this.tween(1.1,e=>n.scale.setScalar(1-.44*e)),await this.move(this.bal,this.balSlot,0,.01,1.1),this.n(`i_wcock`).visible=!0,t.sfx(`metal`,{rate:2,v:.4}),await this.wait(.6),this.wrun=1,t.sfx(`watchtick`,{v:.8}),e.say(`watchdone`,4),t.stage(2),t.stinger(`mid`),await this.wait(4.2),e.lock(!1),e.say(`gotkey`)}async playBox(e){let t=this.g,n=t.audio,r=this.n(`i_boxlid`),i=this.n(`i_boxcyl`);if(this.busy)return;this.busy=!0,t.lock(!0),e&&(n.sfx(`wind`),await this.wait(1.1));let a=r.rotation.x;n.sfx(`latch`,{v:.6}),await this.tween(1.2,e=>{r.rotation.x=a+(-1.45-a)*e});let o=!0;(async()=>{for(;o&&this.alive;)await this.tween(1,e=>{i.rotation.x+=.012+e*0},x8.lin)})();for(let e of a8){let t=o8.indexOf(e);n.sfx(`mb_`+t),await this.tween(.12,e=>{d4[t].value=e}),await this.tween(.62,e=>{d4[t].value=1-e*.92}),await this.tween(.14,e=>{d4[t].value=.08*(1-e)})}if(o=!1,await this.wait(.4),e){let e=this.n(`i_boxdrawer`);n.sfx(`drawer`,{rate:1.6,v:.5}),await this.tween(.8,t=>{e.position.z=.085*t},x8.out);let r=this.n(`i_dollhead`);this.tween(3.2,e=>{r.rotation.set(.62-.67*e,.1+.65*e,0)}),this.save2(),t.say(`boxkey`,4)}else t.say(`boxagain`);t.lock(!1),this.busy=!1}save2(){this.g.save.save(this.s)}update(e){let t=this.t,n=this.g,r=n.e,i=this.s.c2,a=e=>.93+.05*Math.sin(t*7.3+e*2)*Math.sin(t*4.1+e)+.02*Math.sin(t*19+e);[0,1,2,3,4].forEach(e=>{this.lampG[e].value=e<2?.97+.03*a(e):a(e)}),this.pend.intensity=44*this.lampG[0].value,this.oilA.intensity=1.5*a(2),this.oilB.intensity=1.9*a(3);let o=.8+.2*Math.sin(t*1.7)*Math.sin(t*.9+1);this.stove.intensity=2.2*o,X.uLampI.value.set(v5.lamp[0]).multiplyScalar(v5.lamp[1]);let s=+(n.view===`watch`);r.air=[{p:this.pend.position,c:b5.clone().multiplyScalar(.3)},{p:this.spot.position,c:b5.clone().multiplyScalar(.1*(1-s))},{p:this.oilA.position,c:y5.clone().multiplyScalar(.1)},{p:this.oilB.position,c:y5.clone().multiplyScalar(.12)},{p:this.stove.position,c:new q(`#ff6a2a`).multiplyScalar(.1*o)},{p:this.street.position,c:y5.clone().multiplyScalar(1.5)}],ix([{p:this.street.position,c:y5.clone().multiplyScalar(1.6),r:8}]),fx.uAmb.value.setRGB(.15,.2,.27);let c=.5+Math.sin(t*.17)*.4;fx.uWind.value.set(c,.2),n.audio.wind(c*.5),this.n(`i_sign`).rotation.x=Math.sin(t*1.1)*.05*(1+c),n.audio.shelter(n.view===`window`?.6:.85);let l=i.wallDone&&this.run>=1;if(this.tk=Math.min(1,this.tk+(l?e*.25:-e)),this.tk<0&&(this.tk=0),this.clocks.forEach((e,n)=>{e.p&&(e.p.rotation.z=Math.sin(t*Math.sqrt(9.8/e.L)*.5*2+n*1.9)*.11*this.tk),l&&(e.m.rotation.z=C5-Math.max(0,Math.sin(t*Math.PI+n))**14*.012)}),l){let e=Math.floor(t*2)+Math.min(1,t*2%1*9);this.phi=-e*.02}if(this.run>0&&this.poseWall(),this.wrun>=1){let e=Math.floor(t*5)+Math.min(1,t*5%1*4);this.wphi=-e*.0045,this.bal.o.quaternion.copy(this.balSlot.q).multiply(new gi().setFromAxisAngle(new H(0,0,1),Math.sin(t*15.7)*2.2))}this.wrun>0&&this.poseWatch();for(let n=0;n<2;n++)this.cone[n]=Math.max(0,this.cone[n]-e*3.2),this.n(`i_cone`+n).position.y=-Math.sin(this.cone[n]*Math.PI)*.03,this.n(`i_cone`+n).rotation.z=Math.sin(t*1.3+n)*.006;i.watchDone&&!this.watchGone&&!n.locks&&n.view!==`watch`&&(this.watchGone=!0,this.vis(),this.bal.o.visible=!1,r.r.shadowMap.needsUpdate=!0),(n.view!==`wall`&&this.sel?.set===`wall`||n.view!==`watch`&&this.sel?.set===`watch`)&&(n.locks||this.unpick())}}})),n7=t({LOOK3:()=>r7,Tower:()=>h7}),r7,i7,a7,o7,s7,c7,l7,u7,d7,f7,p7,m7,h7,g7,_7,v7=e((()=>{uy(),rx(),_b(),w2(),p4(),gx(),Sy(),i5(),y8(),r7={exposure:1.7,low:`#26384c`,high:`#101a27`,glow:`#2f4359`,fog:[.0036,-44,.014,13],glowDir:[1,.05,-.15],sky:[`#6488b0`,1.5],lamp:[`#ffa354`,2.2],warm:[`#ff9850`,1.8],shadowTint:`#71809a`,lightTint:`#90836f`,sat:.98,bloom:.08,vig:.44,contrast:1.07,env:.55,air:.03},i7=new q(`#ffb26a`),a7=new q(`#ffa050`),o7=Math.PI*2,s7=[10,12,15,16,20,36,40,45,48,50],c7=[`a`,`b`,`m`,`n1`,`n2`],l7=(11+59/60)*Math.PI/6,u7=59*Math.PI/30,d7=.0556,f7=new H(15.5,10.2,-7.6),p7=new H(5,3.2,-5),m7=[250,-36.5,-39],h7=class extends ex{gs=new Map;ts={};tc;te;sel=null;phi=0;turn=0;run=0;hs=0;world=new co;inner=[];body=[];cars=[];sd=1;d=-14;key;work;keepL;wallL;bellL;seatL;cookie;bell=[0,0,0,0,0];rope=[0,0,0,0,0];swing=0;pt=0;per=2;lastT=0;fin=!1;day=0;lit=.035;keyC=new q(`#86a4cc`);seatP=new H;seatT=new H;testing=!1;esc=0;async load(){let[e,t,n]=await Promise.all([ub(`tower`),ub(`city`),ub(`train`)]),r=this.root,i=this.g.e,a=this.world;a.position.set(...m7),a.rotation.y=Math.PI/2,a.add(t),r.add(e,a,lx()),this.inner=e.children.filter(e=>e.name!==`x_station`),t.traverse(e=>{(e.name===`t_body`||/^w_t_[hm]\d/.test(e.name))&&this.body.push(e)});for(let e of this.body)e.visible=!1;this.train(n),this.place(-14),i.scene.add(r),r.updateMatrixWorld(!0),tx(r,e=>{let t=nx(e);[`stained`,`dialglass`,`lampglass`,`lampglass2`,`flame`,`windowpane`,`glow`,`decal.rug`].includes(t)&&(e.castShadow=!1),[`stained`,`dialglass`].includes(t)&&(e.receiveShadow=!1)}),tx(a,e=>{e.castShadow=e.receiveShadow=!1});for(let e of[`worklamp`,`l_chain`,`towerlamp`,`belllamp`])tx(this.n(e),e=>{e.castShadow=!1});for(let e of s7)this.gs.set(e,this.free(`i_tg`+e));for(let e of c7)this.ts[e]=this.slot(`slot_t`+e);this.tc=this.free(`i_tc`),this.te=this.free(`i_te`);let o=new gp(36,1,.2,40);o.position.copy(f7),o.lookAt(p7),o.updateMatrixWorld(),this.cookie=new ra(768,768,{type:vt,generateMipmaps:!0,minFilter:ut});{let e=null;tx(r,t=>{nx(t)===`stained`&&(e=t)});let t=e,n=new go,a=e2(`stained`),s=new vl(t.geometry,new Ed({side:2,uniforms:{t:{value:a}},vertexShader:`varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform sampler2D t; void main(){ vec4 c=texture2D(t,u,1.5); gl_FragColor=vec4(mix(vec3(.42,.50,.60),pow(c.rgb,vec3(1.15))*4.2,c.a),1.); }`}));t.updateWorldMatrix(!0,!1),s.matrixAutoUpdate=!1,s.matrix.copy(t.matrixWorld),n.add(s);let c=i.r,l=new q;c.getClearColor(l);let u=c.getClearAlpha();c.setClearColor(0,1),c.setRenderTarget(this.cookie),c.clear(),c.render(n,o),c.setRenderTarget(null),c.setClearColor(l,u)}let s=i.P.shadow;this.key=new vp(this.keyC,2800,40,hi.degToRad(18),.1,1.7),this.key.position.copy(f7),this.key.target.position.copy(p7),this.key.map=this.cookie.texture,this.key.castShadow=!0,this.key.shadow.mapSize.setScalar(s/2),this.key.shadow.camera.near=2,this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.02,this.key.shadow.radius=4,this.work=new vp(i7,60,9,1.3,.7,1.7),this.work.position.set(-.62,2.98,-6.55),this.work.target.position.set(-.55,.8,-7.9),this.work.castShadow=!0,this.work.shadow.mapSize.setScalar(s),this.work.shadow.camera.near=.1,this.work.shadow.bias=-5e-4,this.work.shadow.normalBias=.01,this.work.shadow.radius=4,r.add(this.key,this.key.target,this.work,this.work.target);let c=(e,t,n,i)=>{let a=new bp(t,n,i,1.7);return a.position.set(...e),r.add(a),a};this.keepL=c([4.6,.74,-2.92],a7,3.2,6),this.wallL=c([4,2.1,-9.15],a7,5,6.5),this.bellL=c([-4.45,2.85,-3.8],a7,7,7),this.seatL=new bp(a7,0,4.5,1.6),r.add(this.seatL),r.add(ox(),ax(i.P.rain*.7,16,12)),fx.uWind.value.set(.8,.3),X.uRain.value=1,i.reflectY=null,i.setLook(r7),b2.win.value=.9,b2.coach.value=1.2,b2.head.value=.5,i.makeEnv(e=>{let t=Math.max(0,e.y);return new q().setRGB(.055+.03*t,.07+.04*t,.095+.06*t).multiplyScalar(e.y<0?.3:1)},[{d:[0,.28,-1],s:17,c:`#8fb0d6`,i:1.7},{d:[1,.25,-.1],s:7,c:`#7a86c0`,i:1.5},{d:[-.1,.35,-.5],s:2.5,c:`#ffb26a`,i:6},{d:[.8,.1,.3],s:2.5,c:`#ff9d4d`,i:2.6}]),i.bakeRainMap(0,-5,9,13,22),i.setKey(f7,p7,36,30,this.keyC.clone().multiplyScalar(.05),this.cookie.texture,e=>g7(e)===`stained`),this.defineViews(),this.hotspots(),this.sync(),i.r.shadowMap.needsUpdate=!0}train(e){let t=[...e.children],n=new co,r=new co,i=new co;for(let e of t)/^(loco|lw\d|lrod|lockey|w_lg_)/.test(e.name)&&n.add(e);for(let e of t)[`coach1`,`w_i_coachdoor`,`w_i_watch`,`w_i_flower`].includes(e.name)&&r.add(e);i.add(e.getObjectByName(`coach2`));let a=i.clone(!0),o=e=>{let t=[];return e.traverse(e=>{let n=e.name.match(/^(lw(\d)|coach\d_w\d+)$/);n&&t.push({o:e,r:n[2]&&n[2]!==`0`?.62:n[2]?.42:.4})}),t},s=0;for(let[e,t]of[[n,10],[r,12.6],[i,12.6],[a,12.6]])this.cars.push({o:e,off:s,len:t,w:o(e)}),s+=t+.32,this.world.add(e);let c=_7(r,`w_i_watch`),l=c.position.clone();c.visible=!1,[`ticket14`,`ticket15`].forEach((e,t)=>{let n=new xd(.135,.0675),i=n.attributes.uv;for(let e=0;e<i.count;e++)i.setY(e,1-i.getY(e));let a=new vl(n,new tf({map:e2(e),roughness:.8}));a.rotation.set(-Math.PI/2,0,[1.25,1.62][t],`YXZ`),a.rotation.set(-Math.PI/2,0,0);let o=new co;o.add(a),o.rotation.y=[1.35,1.72][t],o.position.copy(l).add(new H(t*.055,.004+t*.003,t*.085-.03)),o.name=`pairtickets`,r.add(o)}),this.sd=1,this.place(-59),r.updateMatrix();let u=r.matrix.clone().invert();this.seatP.set(-4.7,1.22,-.02).applyMatrix4(u),this.seatT.set(-5.12,.62,-.8).applyMatrix4(u),this.sd=-1}place(e){this.d=e;let t=this.sd;for(let n of this.cars){let r=Eb(e+t*(n.off+1.8)),i=Eb(e+t*(n.off+n.len-1.8)),a=Math.atan2(-(i.x-r.x),-(i.z-r.z));n.o.rotation.y=a,n.o.position.set(r.x+Math.sin(a)*1.8,0,r.z+Math.cos(a)*1.8);for(let r of n.w)r.o.rotation.x=-t*e/r.r}}defineViews(){this.views={hall:{p:[-.7,1.62,-.5],l:[.18,3.15,-10],fov:61,look:[.55,.3],focus:7,dof:.15,lamp:1.2},train:{p:[-.52,1.52,-5.2],l:[-.52,1.36,-7.9],fov:46,up:`hall`,focus:2.7,dof:.25,look:[.2,.14]},pend:{p:[1.6,1.16,-6.72],l:[1.66,.96,-8.3],fov:46,up:`hall`,focus:1.4,dof:.4,lamp:5},escapement:{p:[1.3,3.24,-7.38],l:[1.46,3.18,-8.26],fov:44,up:`pend`,focus:.85,dof:.45,lamp:5,sway:.6},bells:{p:[-1.55,1.6,-3.86],l:[-5,1.78,-3.8],fov:50,up:`hall`,focus:2.9,dof:.3,lamp:4,look:[.3,.5]},clutch:{p:[3.04,1.64,-6.62],l:[3.04,.76,-8.22],fov:45,up:`hall`,focus:1.6,dof:.4,lamp:2},window:{p:[1.55,1.75,-4.75],l:[5,2.75,-5],fov:62,up:`hall`,focus:4,dof:.1,look:[.4,.3]},city:{p:[4.52,1.64,-4.1],l:[14,-.35,-5.55],fov:46,up:`window`,focus:60,dof:.35,sway:.5,look:[.2,.12]},keeper:{p:[1.7,1.56,-1.95],l:[4.7,.74,-2.62],fov:56,up:`hall`,focus:2.8,dof:.3,lamp:1.2,look:[.4,.2]},toy:{p:[2.42,.92,-1.98],l:[2.98,.24,-2.98],fov:42,up:`keeper`,focus:1.15,dof:.5,lamp:4}}}hotspots(){let e=this.g,t=()=>this.s.c3,n=t=>()=>e.say(t),r=(e,t,n,r,i,a)=>this.hot(`go_`+e,{at:t,size:n},{views:r,label:i,go:e,when:a}),i=[`hall`];r(`train`,[-.55,1.35,-7.8],[2.6,2.3,.8],[...i,`bells`,`clutch`,`pend`],`走时机芯`),r(`pend`,[1.62,1.1,-8.2],[.75,1.6,.6],[...i,`train`,`clutch`,`escapement`],`钟摆`),r(`escapement`,[1.55,3.15,-8.2],[1,1,.6],[...i,`pend`,`train`,`clutch`],`擒纵轮`),r(`bells`,[-4.4,2,-3.8],[.7,3.4,2.9],[...i,`window`,`train`,`keeper`],`铃绳`),r(`clutch`,[3.04,.75,-8.2],[1.3,1.4,.7],[...i,`pend`,`train`,`window`],`离合杆`),r(`window`,[5.1,3.4,-5],[.4,4.6,2.7],[...i,`keeper`,`bells`],`彩窗`),r(`keeper`,[4.3,.6,-1.9],[1.4,1.2,2.6],[...i,`window`,`bells`],`守钟人的角落`),r(`city`,[5.2,1.62,-4.18],[.3,.95,.95],[`window`,`keeper`],`破了的一角`),r(`toy`,[3.05,.28,-2.95],[.75,.56,.6],[`keeper`,`hall`,`window`],`木头小车`);for(let e of s7)this.hot(`tg`+e,this.gs.get(e).o,{views:[`train`],label:e+` 齿`,when:()=>!t().trainDone&&t().tray.includes(e),click:()=>this.pick(e)});for(let e of c7){let n=this.ts[e].p,r=e===`b`?.16:e===`a`?.11:.085;this.hot(`ts_`+e,{at:[n.x,n.y,n.z+.03],size:[r*1.7,r*1.7,.05+(e===`a`||e===`b`?0:.05)]},{views:[`train`],label:{a:`分轴`,b:`过轮轴`,m:`惰轮轴`,n1:`惰轮轴`,n2:`惰轮轴`}[e],when:()=>!t().trainDone,click:()=>this.tap(e)})}this.hot(`setdial`,{at:[-.07,2.46,-7.64],size:[.42,.42,.06]},{views:[`train`],label:`校时表盘`,click:n(`dialback`)}),this.hot(`dial`,{at:[0,6.6,-9.9],size:[7,4.4,.2]},{views:[`hall`],label:`钟面`,click:n(`dialback`)});for(let[n,r,i,a]of[[`nutup`,.04,-1,`往上拧`],[`nutdn`,-.04,1,`往下拧`]])this.hot(n,{at:[.03,r,.06],size:[.22,.078,.14],parent:this.n(`i_nut`)},{views:[`pend`],label:a,when:()=>!t().pendDone&&!this.testing,click:()=>{e.do({t:`nut`,d:i})[0]?.k===`no`&&e.audio.sfx(`stuck`)}});this.hot(`bob`,this.n(`i_bob`),{views:[`pend`],label:`摆锤`,click:()=>{this.testing||(t().pendDone?e.do({t:`push`}):e.do({t:`pend`}))}}),this.hot(`ladder`,{at:[2.29,1.8,-7.9],size:[.42,3.4,.5]},{views:[`hall`,`pend`,`train`],label:`梯子`,go:`escapement`}),this.hot(`esc`,{at:[1.55,2.98,-8.22],size:[.6,.6,.08]},{views:[`escapement`],label:`擒纵轮`,click:()=>t().ticket?e.do({t:`push`}):e.do({t:`jam`})}),this.hot(`tk15`,`i_tk15`,{views:[`escapement`],label:`夹着的纸`,pad:.02,when:()=>!t().ticket,click:()=>e.do({t:`jam`})}),o8.forEach((t,n)=>{let r=2.72+n*.54;this.hot(`rope`+n,{at:[-4.78,1.55,-r],size:[.16,1.5,.26]},{views:[`bells`],label:[`雨`,`月`,`鸟`,`星`,`船`][n],click:()=>e.do({t:`bell`,i:n})})}),this.hot(`bellsup`,{at:[-3.75,7.6,-3.8],size:[1,1.2,3.4]},{views:[`bells`],label:`钟`,click:n(`bells0`)});for(let n=0;n<4;n++)this.hot(`cl`+n,`i_cl`+n,{views:[`clutch`],label:[`一`,`二`,`三`,`四`][n]+`号离合杆`,pad:.07,when:()=>!t().leversDone,click:()=>e.do({t:`clutch`,i:n})});this.hot(`g48t`,`i_g48t`,{views:[`toy`],label:`铜后轮`,pad:.03,when:()=>this.n(`i_g48t`).visible,click:()=>e.do({t:`take`,i:`g48t`})}),this.hot(`toyb`,{at:[3.08,.3,-2.98],size:[.5,.4,.3]},{views:[`toy`],label:`小车`,click:n(`toy`)}),this.hot(`chair`,{at:[3.72,.36,-4.42],size:[.4,.7,.4]},{views:[`keeper`,`window`],label:`矮椅子`,click:n(`chair`)}),this.hot(`draw`,{at:[4.97,1.34,-2.98],size:[.05,.3,.4]},{views:[`keeper`],label:`蜡笔画`,click:n(`drawing`)}),this.hot(`k2`,{at:[4.97,1.36,-1.95],size:[.05,.34,.26]},{views:[`keeper`],label:`信`,click:()=>e.note(`keeper2`)}),this.hot(`k1`,{at:[4.39,.5,-2.81],size:[.3,.05,.24]},{views:[`keeper`],label:`日志`,click:()=>e.note(`keeper1`)}),this.hot(`bed`,{at:[4.42,.5,-1.4],size:[.9,.4,1.6]},{views:[`keeper`],label:`床`,click:n(`keeperbed`)}),this.hot(`tele`,{at:[4.35,1.28,-4.05],size:[.5,.25,.3]},{views:[`keeper`,`window`],label:`望远镜`,click:n(`telescope`)}),this.hot(`glass`,{at:[5.2,3.9,-5],size:[.2,3,2.6]},{views:[`window`],label:`彩窗`,click:n(`glass`)}),this.hot(`cityx`,{at:[40,-4,-8],size:[2,22,40]},{views:[`city`],label:`城`,click:n(`cityview`)})}unpick(){if(this.sel===null)return;let e=this.gs.get(this.sel);this.sel=null,e.at===e.home&&this.move(e,e.home,0,0,.2)}pick(e){let t=this.sel===e;if(this.unpick(),t)return;this.sel=e;let n=this.gs.get(e);this.move(n,{p:n.home.p.clone().add(new H(0,0,.08).applyQuaternion(n.home.q)),q:n.home.q},0,0,.22),n.at=n.home,this.g.audio.sfx(`pick`,{v:.8,rate:1.2-e*.007}),this.g.ui.label(null)}tap(e){let t=this.s.c3;this.sel===null?t.train[e]==null?this.g.say(`nogear`):this.g.do({t:`train`,slot:e,z:null}):this.g.do({t:`train`,slot:e,z:this.sel}).some(e=>e.k===`gearon`)&&(this.sel=null)}ang(){let e=this.s.c3.train,t=this.ts,n=u8(e),r={a:this.phi,b:0,c:0,m:0,n1:0,n2:0,e:0};if(n.ab){let n=T8(t.a,t.b);r.b=w8(this.phi,e.a,n,e.b),r.c=r.b-w8(0,e.a,n,e.b)}return e.m===36&&(r.m=w8(r.c,12,T8(t.b,t.m),36),r.e=w8(r.m,36,T8(t.m,this.te.home),36)),e.n1===16&&(r.n1=w8(r.c,12,T8(t.b,t.n1),16),e.n2===20&&(r.n2=w8(r.n1,16,T8(t.n1,t.n2),20),r.e=w8(r.n2,20,T8(t.n2,this.te.home),36))),r}poseTrain(e=!1){let t=this.ang(),n=this.s.c3.train;if(this.tc.a=t.c,C8(this.tc),this.te.a=t.e,C8(this.te),e||!this.tweens.size||this.run)for(let e of c7){let r=n[e];if(r!=null){let n=this.gs.get(r);n.at=this.ts[e],n.a=t[e],C8(n)}}this.n(`i_t_m`).rotation.z=-u7+this.phi,this.n(`i_t_h`).rotation.z=-l7+this.hs}put(e,t=!1){let n=this.s.c3.train,r=c7.find(t=>n[t]===e),i=this.gs.get(e),a=r?this.ts[r]:i.home,o=r?this.ang()[r]:0;if(t)i.at=a,i.a=o,C8(i);else return this.move(i,a,o,.16,.66)}nutY(e){this.n(`i_bob`).position.y=this.n(`i_nut`).position.y=-(e-1)*d7}sync(){let e=this.s.c3;this.sel=null,this.fin=!1,this.run=0,this.phi=0,this.hs=0;for(let t of s7)this.put(t,!0),this.gs.get(t).o.visible=t!==48||e.tray.includes(48)||e.train.b===48||Object.values(e.train).includes(48);this.n(`i_g48t`).visible=!this.gs.get(48).o.visible,this.poseTrain(!0),this.nutY(e.nut),e.levers.forEach((e,t)=>this.lev(t,e)),this.n(`i_tk15`).visible=!e.ticket,f4.uH.value=l7,f4.uM.value=u7,f4.uWarm.value=0,f4.uDay.value=0,f4.uCool.value=1,X.uCityLit.value=this.lit=.035,b2.tower.value=.16,hx.value=0,this.day=0,this.g.e.r.shadowMap.needsUpdate=!0}lev(e,t){this.n(`i_cl`+e).rotation.x=hi.lerp(-.36,.42,t),this.n(`i_cb`+e).position.z=-.09*t}on(e){let t=this.g,n=t.audio,r=this.s.c3,i=()=>{t.e.r.shadowMap.needsUpdate=!0};if(e.k===`take`&&e.note===`g48t`&&(this.n(`i_g48t`).visible=!1,this.gs.get(48).o.visible=!0,this.put(48,!0),n.sfx(`metal`),t.say(`got48`),i()),e.k===`gearon`||e.k===`gearoff`){let t=[];for(let[e,n]of this.gs){let i=c7.find(t=>r.train[t]===e);((i?this.ts[i]:n.home)!==n.at||e===this.sel)&&t.push(this.put(e))}e.k===`gearoff`&&n.sfx(`pick`),Promise.all(t).then(()=>{e.k===`gearon`&&n.sfx(e.ok?`mesh`:`metal`,{rate:.8}),this.poseTrain(!0)})}if(e.k===`jam`&&(n.sfx(`stuck`),t.say(e.note===`post`?`trainpost`:`trainjam`),this.sel!==null)){let e=this.gs.get(this.sel).o,t=e.position.x;this.tween(.35,n=>{e.position.x=t+Math.sin(n*18)*.01*(1-n)})}if((e.k===`trainbad`||e.k===`traindone`)&&this.turnTrain(e.k===`traindone`,e.note),e.k===`nut`){n.sfx(`click`,{v:.8,rate:.8});let e=this.n(`i_nut`),t=e.position.y,a=-(r.nut-1)*d7;this.tween(.45,n=>{let r=t+(a-t)*n;e.position.y=this.n(`i_bob`).position.y=r,e.rotation.y=-r/d7*o7}).then(i)}if(e.k===`pend`&&this.testPend(!!e.ok,e.note),e.k===`bell`&&this.pull(e.i),e.k===`bellsdone`&&(t.lock(!0),this.wait(2.4).then(()=>{n.stinger(`mid`),n.stage(2),t.say(`bellsdone`,4),t.lock(!1)})),e.k===`clutch`){let a=e.i;if(e.ok){let e=r.levers[a];n.sfx(`lever`),this.tween(.6,t=>this.lev(a,e?t:1-t),x8.back).then(i)}else{n.sfx(`stuck`);let r=this.n(`i_cl`+a),i=r.rotation.x;if(this.tween(.34,e=>{r.rotation.x=i+Math.sin(e*Math.PI)*.07*(i>0?-1:1)}),e.note===`notready`)t.say(`clutchnot`);else if(e.by!=null){let t=this.n(`i_cb`+e.by),n=this.n(`i_cl`+e.by),r=t.position.z,i=n.rotation.x;this.tween(.5,e=>{t.position.z=r+Math.sin(e*Math.PI*3)*.012,n.rotation.x=i+Math.sin(e*Math.PI*4)*.016*(1-e)})}}}if(e.k===`strain`&&this.strain(),e.k===`jamlook`&&t.say(`jamlook`),e.k===`ticket`){n.sfx(`paper`);let e=this.n(`i_tk15`),r=e.position.clone();t.lock(!0),this.tween(1.4,t=>{e.position.set(r.x-.05*t,r.y+.07*t,r.z+.42*t),e.rotation.set(-.3*t,.5*t,.6*t)}).then(()=>{e.visible=!1,i(),t.lock(!1),t.say(`ticket15`,4),t.inspect(`ticket15`)}),n.stinger(`small`)}e.k===`push`&&(e.ok?this.finale():(n.sfx(`stuck`),t.say(`pushnot`)))}pull(e,t=1){this.rope[e]=1,this.wait(.16).then(()=>{this.bell[e]=1,this.g.audio.sfx(`bell`+e,{v:t})})}async turnTrain(e,t){let n=this.g,r=n.audio;n.lock(!0),await this.wait(.95),this.run=.5;let i=u8(this.s.c3.train),a=this.phi,o=i.ratio?1/i.ratio:0;r.sfx(`wind`);let s=e?1:.8;if(await this.tween(e?5:3.2,e=>{this.phi=a+e*o7*s,this.hs=e*o7*s*o*i.dir*1}),e){this.run=0,r.sfx(`clunk`),r.stinger(`small`),r.stage(1),n.say(`traindone`,4),await this.wait(1.2);let e=this.hs;await this.tween(1,t=>{this.hs=e*(1-t),this.phi=a+o7*s})}else{n.say(t===`dir`?`traindir`:`trainratio`,4),await this.wait(.7);let e=this.hs,r=this.phi;await this.tween(1.2,t=>{this.phi=r+(a-r)*t,this.hs=e*(1-t)}),this.run=0}n.lock(!1)}async testPend(e,t){let n=this.g,r=n.audio,i=2*(1+(this.s.c3.nut-6)*.075);this.testing=!0,n.lock(!0),n.say(`bobtest`,3),await this.tween(.8,e=>{this.n(`i_pend`).rotation.z=.085*e});let a=-1,o=-1;await this.tween(7.2,e=>{let t=e*7.2;this.n(`i_pend`).rotation.z=.085*Math.cos(t/i*o7)*(1-.25*e),this.n(`i_anchor`).rotation.z=this.n(`i_pend`).rotation.z*.6;let n=Math.floor(t),s=Math.floor(t/i*2+.5);n!==a&&(a=n,r.sfx(`tick`,{v:.55,rate:1.7})),s!==o&&(o=s,s&&r.sfx(`pendtick`,{v:.9}))},x8.lin);let s=this.n(`i_pend`).rotation.z;await this.tween(1,e=>{this.n(`i_pend`).rotation.z=s*(1-e),this.n(`i_anchor`).rotation.z=s*.6*(1-e)}),this.testing=!1,n.lock(!1),n.say(e?`penddone`:t===`fast`?`pendfast`:`pendslow`,4),e&&r.stinger(`small`)}async strain(){let e=this.g,t=e.audio;e.lock(!0),await this.wait(.7),t.sfx(`strain`),await e.rig.go({p:[-.3,1.5,-2.6],l:[.9,3,-9],fov:56},2.6),e.rig.shake=.8,await this.tween(1.8,e=>{this.bigs(.035*e)}),e.say(`strain`,4),await this.wait(1.6),e.rig.shake=.3,await e.rig.go(this.views.escapement,3),e.lock(!1),e.setView(`escapement`)}bigs(e){this.n(`i_big0`).rotation.z=e,this.n(`i_big1`).rotation.z=-e*3+.131,this.n(`i_big2`).rotation.z=-e*1.2,this.n(`i_big3`).rotation.z=e*3.36+.157,this.n(`i_cd`).rotation.z=e*1.4,this.n(`i_cv`).rotation.y=e*3.7}inside(e){this.key.visible=e,this.g.e.setKeyColor(e?this.keyC.clone().multiplyScalar(.05*(1+1.3*this.day)):new q(0,0,0));for(let t of this.inner)t.visible=e;for(let t of this.body)t.visible=!e}dawn(e){this.day=e,hx.value=e,f4.uDay.value=e;let t=(t,n)=>new q(t).lerp(new q(n),e);X.uFogLow.value.copy(t(r7.low,`#8a6f66`)),X.uFogHigh.value.copy(t(r7.high,`#4a6484`)),X.uFogGlow.value.copy(t(r7.glow,`#d08a58`)),X.uSkyI.value.copy(t(r7.sky[0],`#c9a184`)).multiplyScalar(r7.sky[1]*(1+.5*e)),this.keyC.copy(t(`#86a4cc`,`#ffc08a`)),this.key.color.copy(this.keyC),this.key.intensity=2800*(1+1.2*e),this.key.visible&&this.g.e.setKeyColor(this.keyC.clone().multiplyScalar(.05*(1+1.3*e)))}toCity(e){return new H(e[0],e[1],e[2]).applyMatrix4(this.world.matrixWorld).toArray()}shot(e,t,n,r,i,a=42){let o=e=>this.toCity([e[0],e[2],-e[1]]);this.g.rig.cut({p:o(e),l:o(t),fov:a,sway:.2}),this.g.rig.go({p:o(n),l:o(r),fov:a,sway:.2},i,!0)}async cut(e,t=.7){await this.g.ui.fade(0,t),e(),this.g.render(),await this.g.ui.fade(1,t)}async finale(){if(this.fin)return;this.fin=!0;let e=this.g,t=e.audio,n=e.fast;e.lock(!0),e.mode=`end`,e.ui.hud(!1),e.ui.label(null),e.ui.closeAll();let r=e=>n?.05:e,i=()=>this.alive;if(t.sfx(`push`),this.per=2,this.pt=0,this.tween(r(2.2),e=>{this.swing=e}),await this.wait(r(1.6)),this.run=1,!i()||(await e.rig.go(this.views.escapement,r(2.8)),await this.wait(r(3)),t.music(`m4`),t.stage(0),await e.rig.go({p:[-.55,1.35,-1.3],l:[.1,4.2,-10],fov:60,sway:.5},r(4.5)),!i()))return;await this.tween(r(4),e=>{f4.uM.value=u7+e*o7/60,f4.uH.value=l7+e*o7/720,f4.uWarm.value=.1*e}),t.stage(1);let a=async(n,i=2.7)=>{t.sfx(`strike`),this.bell[0]=this.bell[4]=1,e.rig.shake=Math.max(e.rig.shake,.12);let a=this.lit,o=f4.uWarm.value,s=.035+.6*(n/12)**1.3;await this.tween(r(i),e=>{let t=Math.min(1,e*1.6);this.lit=a+(s-a)*t,f4.uWarm.value=o+(.1+n*.05-o)*t,b2.tower.value=.16+.42*n/12,X.uRain.value=n>5?Math.max(0,1-(n-5+e)/7):1},x8.lin)};await a(1),e.rig.go({p:[-1.55,4.9,-2.3],l:[-3.8,7.55,-4],fov:54,sway:.4},r(3.4)),this.upL=1,await a(2),await a(3),i()&&(this.cut(()=>{e.rig.cut({p:[2.7,1.78,-4.5],l:[14,.9,-5.4],fov:52,sway:.3}),e.rig.go({p:[3.9,1.7,-4.02],l:[14,.4,-5.5],fov:48,sway:.3},r(4),!0)},.5),await a(4),this.upL=0,e.rig.go(this.views.city,r(7)),await a(5),await a(6),await a(7),i()&&(this.cut(()=>{this.inside(!1),this.shot([-37,206,37],[-34,243,42],[-14,166,28],[-36,243,36],r(18),44)}),t.stage(2),await a(8),await a(9),await a(10),await a(11),await a(12,5),t.amb({rain:0,rainroof:0,wind:.22,tower:.2},6),i()&&(await e.ui.line(n5[0],4.6),b2.head.value=.9,this.tween(r(26),e=>{this.dawn(.55*e)},x8.lin),t.sfx(`train_start`),t.train(1),t.trainSpeed(.7),this.tween(r(64),e=>{this.alive&&this.place(-14+470*(e<.15?e*e/.3:e-.075)/.925)},x8.lin),await this.cut(()=>{this.shot([-20,128,13],[-6,40,0],[-34,146,15],[-52,104,0],r(22),44)}),await this.wait(r(5)),await e.ui.line(n5[1],4.6),await this.wait(r(8)),i()&&(await this.cut(()=>{this.seatCam=!0},.9),t.shelter(.9),await this.wait(r(3)),await e.ui.line(n5[2],5.4),await this.wait(r(2)),i()&&(await this.cut(()=>{this.seatCam=!1,t.shelter(.4),this.inside(!0),this.dawn(.8),e.rig.cut({p:[1.7,1.5,-.9],l:[-.3,2.7,-9],fov:60,sway:.4}),e.rig.go({p:[-.4,1.62,-.7],l:[.35,3.1,-9.5],fov:60,sway:.4},r(40),!0),this.tween(r(18),e=>this.dawn(.8+.2*e))},1.1),t.train(0),await this.wait(r(3)),await e.ui.line(n5[3],5.6),await this.wait(r(2.5)),i()&&(await e.ui.credits(),await this.wait(r(2)),e.do({t:`finish`}),await e.ui.fade(0,r(2.4)),this.reset(),await e.menu()))))))}seatCam=!1;upL=0;reset(){X.uCityLit.value=.035,X.uRain.value=1,hx.value=0,b2.tower.value=.16,b2.win.value=.5,b2.coach.value=.8,b2.head.value=0,f4.uDay.value=f4.uWarm.value=0,this.g.audio.train(0)}dispose(){this.reset(),super.dispose(),this.cookie.dispose(),this.key.dispose(),this.work.dispose()}update(e){let t=this.t,n=this.g,r=n.e,i=this.s.c3,a=e=>.93+.05*Math.sin(t*7.3+e*2)*Math.sin(t*4.1+e)+.02*Math.sin(t*19+e);this.work.intensity=60*a(0),this.keepL.intensity=8*a(1),this.wallL.intensity=5*a(2),X.uCityLit.value=this.lit;let o=1-.45*this.day;this.bellL.intensity=7*a(3);let s=(e,t,n)=>({p:e,c:t.clone().multiplyScalar(n*o)}),c=this.inner[0].visible;r.air=c?[s(this.work.position,i7,.34),s(this.keepL.position,a7,.18),s(this.wallL.position,a7,.2),s(this.bellL.position,a7,.2),{p:new H(.6,5.6,-9.2),c:new q(`#6f93bd`).multiplyScalar(.9).lerp(new q(`#ffb070`).multiplyScalar(1.6),this.day)}]:[];let l=this.cars[0].o.localToWorld(new H(0,2.2,1));r.air.push({p:new H(...this.toCity([2.3,3.4,8])),c:a7.clone().multiplyScalar(9*o)},{p:l,c:new q(`#ffd6a0`).multiplyScalar(b2.head.value*5)}),c||r.air.push({p:new H(...this.toCity([-34,41.5,-240])),c:new q(`#ffc27a`).multiplyScalar(9*Math.max(0,b2.tower.value-.16)*o)}),ix([{p:this.work.position,c:a7.clone().multiplyScalar(.2),r:5}]),fx.uAmb.value.setRGB(.075,.1,.135);let u=.9+Math.sin(t*.15)*.5;fx.uWind.value.set(u,.3),n.audio.wind(u*1.1),this.fin||n.audio.shelter(n.view===`city`?.15:.5);for(let n=0;n<5;n++){this.rope[n]=Math.max(0,this.rope[n]-e*.9);let r=this.rope[n],i=this.n(`i_rope`+n);i.position.y=-.3*Math.sin(Math.min(1,1-r)*Math.PI)*(r>0),i.rotation.z=Math.sin(t*.6+n)*.0012,this.bell[n]=Math.max(0,this.bell[n]-e*.22),this.n(`i_bell`+n).rotation.x=Math.sin(this.bell[n]*26)*.34*this.bell[n]**2}if(this.run>=1){this.pt+=e;let t=Math.floor(this.pt),r=Math.min(1,(this.pt-t)*7),i=t+r*r*(3-2*r);t!==this.lastT&&(this.lastT=t,c&&n.audio.sfx(`pendtick`,{v:.5})),this.esc=i*o7/60,this.phi=i*.012,this.bigs(i*.006),this.n(`i_esc`).rotation.z=-this.esc,this.poseTrain()}if(this.swing>0&&!this.testing){let e=Math.cos((this.run>=1?this.pt:t)*Math.PI)*.085*this.swing;this.n(`i_pend`).rotation.z=e,this.n(`i_anchor`).rotation.z=e*.6}if(this.fin){this.world.children;for(let e=0;e<4;e++){let t=this.world.getObjectByName(`t_h`+e),n=this.world.getObjectByName(`t_m`+e);t&&(t.rotation.z=-f4.uH.value),n&&(n.rotation.z=-f4.uM.value)}}if(this.seatCam){let e=this.cars[1].o;e.updateMatrixWorld(!0);let r=e.localToWorld(this.seatP.clone().lerp(this.seatT,.36)),i=e.localToWorld(this.seatT.clone());n.rig.cut({p:r.toArray(),l:i.toArray(),fov:40,sway:.3,focus:.62,dof:.12}),this.seatL.position.copy(e.localToWorld(new H(-.1,2,-2.84))),this.seatL.color.set(`#ffb070`),this.seatL.intensity=7*(.8+.2*Math.sin(t*1.9)*Math.sin(t*.8+1))}else this.seatL.position.set(-2.1,6.4,-3.2),this.seatL.intensity+=(this.upL*16-this.seatL.intensity)*Math.min(1,e*1.5);i.pushed&&!this.fin&&n.mode===`play`&&!n.locks&&this.finale(),n.view!==`train`&&this.sel!==null&&!n.locks&&this.unpick()}},g7=e=>e.isMesh?e.material?.name:``,_7=(e,t)=>e.getObjectByName(t)}));uy(),n(),y8(),i5();var y7=()=>Promise.resolve().then(()=>(t7(),_5)).then(e=>e.Shop),b7=()=>Promise.resolve().then(()=>(v7(),n7)).then(e=>e.Tower),x7=class{e;rig;audio=new yb;ui;save;s=s8();ch=null;view=``;fast=!1;locks=0;mode=`boot`;paused=!1;set;mobile=matchMedia(`(pointer: coarse)`).matches;last=0;hover=null;down=null;ray=new ym;insp=null;manual=!1;constructor(e){let t=null;try{t=window.localStorage}catch{}let n=new Map;this.save=new v8(t??{getItem:e=>n.get(e)??null,setItem:(e,t)=>void n.set(e,t),removeItem:e=>void n.delete(e)}),this.set=this.save.settings({q:this.mobile?`low`:`high`,vol:{master:.9,music:.8,amb:.75,sfx:.9},dyn:!0,reduce:matchMedia(`(prefers-reduced-motion: reduce)`).matches,labels:!0,mute:!1}),this.e=new v4(e);let r=new URLSearchParams(location.search).get(`q`);r&&[`low`,`medium`,`high`,`ultra`].includes(r)&&(this.set.q=r),this.e.setQuality(this.set.q),this.rig=new T4(this.e.cam),this.ray.layers.set(5),this.applySettings(),this.ui=new l5(this),this.bind(e)}applySettings(){this.audio.vol={...this.set.vol},this.audio.muted=this.set.mute,this.audio.apply(),this.e.dyn=this.set.dyn,this.rig.reduce=this.set.reduce,this.e.q!==this.set.q&&this.e.setQuality(this.set.q),this.save.setSettings(this.set)}do(e){let t=Sb(this.s,e);for(let e of t)this.ch?.on(e);return(t.length||e.t===`arrive`)&&(this.save.save(this.s),this.ui.items()),this.ui.hintReset(),t}say(e,t){this.ui.say(Ex[e]??e,t)}note(e){this.do({t:`read`,id:e}),this.save.save(this.s),this.audio.sfx(`paper`),this.ui.note(e)}lock(e){this.locks=Math.max(0,this.locks+(e?1:-1)),this.ui.busy(this.locks>0)}hint(){let e=Cb(this.s),t=Math.min(3,(this.s.hints[e]??0)+1);this.s.hints[e]=t,this.save.save(this.s),this.ui.hint(t5[e]??[``,``,``],t,e)}get v(){return this.ch?.views[this.view]}setView(e){this.view=e,this.s.view=e,this.save.save(this.s),this.ui.viewChanged(!!this.v?.up);let t=this.v;this.e.focus=t?.focus??0,this.hover=null}async go(e){this.ch?.views[e]&&!this.locks&&(this.lock(!0),this.audio.sfx(`step`,{v:.5}),this.view=e,this.hover=null,this.ui.label(null),this.ui.viewChanged(!1),await this.rig.go(this.ch.views[e],this.fast?.01:void 0),this.lock(!1),this.setView(e))}back(){if(this.insp)return this.closeInspect();let e=this.v?.up;e&&!this.locks&&this.go(e)}async loadChapter(e){this.ch?.dispose(),this.ch=null,this.e.scene.clear(),this.e.scene.add(this.lantern),this.e.air=[],this.e.mirrors.forEach(e=>e.dispose()),this.e.mirrors=[],this.e.setKeyColor(new q(0,0,0));let t=new(e===1?Sx:e===2?await y7():await b7())(this);await t.load(),this.ch=t,this.rig.shake=0}async menu(){this.mode=`menu`,this.locks=0,this.paused=!1,this.closeInspect(!0),await this.ui.fade(0,.7);let e=this.save.load();this.s=s8(),this.s.ch=1,await this.loadChapter(1),this.view=`wake`,this.rig.cut({p:[-2.75,1.86,5.4],l:[-6.4,4.9,-20],fov:47,sway:1.6}),this.e.focus=0,this.e.focusAmt=0,this.audio.music(`m1`,[1,.35,.15]),this.audio.amb({rain:.62,rainroof:.1,wind:.16,drips:.4}),this.ui.menu(!!e&&!e.done),await this.ui.fade(1,2.4)}async start(e){await this.audio.unlock(),this.lock(!0),this.mode=`play`;let t=e===`new`?s8():e===`continue`?this.save.load()??s8():Tb(e);t.ch===4&&(t.ch=3),await this.ui.fade(0,1.2),this.ui.closeAll(),this.s=t,await this.enter(e!==`continue`||t.view===`wake`),this.lock(!1)}async enter(e){let t=this.s.ch,n=this.loadChapter(t);e?await this.ui.card(t):this.ui.wait(!0),await n,this.ui.wait(!1);let r=this.ch,i=r.views[this.s.view]?this.s.view:Object.keys(r.views)[0];this.rig.cut(r.views[i]),this.setView(i),this.ui.items(),this.ui.hud(!0),this.save.save(this.s),this.tracks(),this.render(),await this.ui.fade(1,2.2),(i===`wake`||i===`room`||i===`hall`)&&this.say(i===`hall`&&t===1?`clock`:i,5),i===`wake`&&e&&r.wait(7).then(()=>{this.view===`wake`&&this.ch===r&&r.alive&&this.say(`looktip`,7)})}tracks(){let e=this.s.ch;e===1&&(this.audio.music(`m1`,[1,.28,.12]),this.audio.stage(+!!this.s.c1.arrived),this.audio.amb({rain:.62,rainroof:.1,wind:.16,drips:.4})),e===2&&(this.audio.music(`m2`),this.audio.stage(this.s.c2.wallDone?this.s.c2.watchDone?2:1:0),this.audio.amb({rain:.12,rainroof:.5,stove:.35,...this.s.c2.wallDone?{clocks:.5}:{}}),this.audio.shelter(.85)),e===3&&(this.audio.music(`m3`),this.audio.stage(this.s.c3.bellsDone?2:+!!this.s.c3.trainDone),this.audio.amb({rain:.28,rainroof:.3,wind:.34,tower:.3}),this.audio.shelter(.5))}async nextChapter(e){this.locks||(this.lock(!0),this.audio.sfx(`step`),this.do({t:`chapter`,n:e}),this.save.save(this.s),this.ui.hud(!1),await this.ui.fade(0,2),await this.enter(!0),this.lock(!1))}async inspect(e){this.insp&&this.closeInspect(!0);let t=await m5(e,this);t&&(this.e.overlay.scene.add(t),this.insp={m:t,ry:-.35,rx:.18,vx:.6},this.audio.sfx(`pick`,{v:.5}),this.ui.inspect(e),this.ui.label(null))}closeInspect(e=!1){this.insp&&(this.insp.m.removeFromParent(),this.insp=null,e&&(this.e.overlayDim=0),this.ui.inspect(null))}pick(e,t){if(!this.ch||this.mode!==`play`||this.locks||this.paused||this.insp)return null;let n=new V(e/innerWidth*2-1,1-t/innerHeight*2);this.ray.setFromCamera(n,this.e.cam);let r=this.ch.hots.filter(e=>e.views.includes(this.view)&&(!e.when||e.when())),i=this.ray.intersectObjects(r.map(e=>e.box),!1);if(!i.length)return null;let a=e=>{let t=e.box.geometry.parameters;return t.width*t.height*t.depth},o=i[0];for(let e of i)a(e.object.userData.hot)<a(o.object.userData.hot)*.5&&e.distance<o.distance+3&&(o=e);return{h:o.object.userData.hot,hit:o}}bind(e){e.addEventListener(`pointerdown`,t=>{if(this.audio.unlock(),t.button>0)return;this.rig.mx=t.clientX/innerWidth*2-1,this.rig.my=t.clientY/innerHeight*2-1;let n=this.pick(t.clientX,t.clientY);this.down={x:t.clientX,y:t.clientY,t:performance.now(),hot:n?.h??null,hit:n?.hit??null,moved:!1,id:t.pointerId};try{e.setPointerCapture(t.pointerId)}catch{}n?.h.drag&&n.h.drag(0,0,`start`)}),e.addEventListener(`pointermove`,t=>{this.rig.mx=t.clientX/innerWidth*2-1,this.rig.my=t.clientY/innerHeight*2-1;let n=this.down;if(n&&n.id===t.pointerId){let e=t.clientX-n.x,r=t.clientY-n.y;!n.moved&&Math.hypot(e,r)>(t.pointerType===`touch`?11:6)&&(n.moved=!0),n.moved&&(n.x=t.clientX,n.y=t.clientY,this.insp?(this.insp.ry+=e*.009,this.insp.rx=Math.max(-1.4,Math.min(1.4,this.insp.rx+r*.009)),this.insp.vx=0):n.hot?.drag?n.hot.drag(e,r,`move`):this.mode===`play`&&!this.locks&&this.rig.drag(e*-.0014,r*-.0011))}else if(t.pointerType!==`touch`){let n=this.pick(t.clientX,t.clientY);n?.h!==this.hover&&(this.hover=n?.h??null,e.style.cursor=n?`var(--cur-hot)`:`var(--cur)`),this.ui.label(this.hover&&this.set.labels?this.hover.label??null:null,t.clientX,t.clientY)}});let t=e=>{let t=this.down;if(t&&t.id===e.pointerId&&(this.down=null,t.hot?.drag&&t.hot.drag(0,0,`end`),!(t.moved||e.type===`pointercancel`))){if(this.insp)return this.closeInspect();this.click(t.hot,t.hit)}};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>{e.preventDefault(),this.back()}),addEventListener(`keydown`,e=>{this.mode===`play`?(e.key===`Escape`&&(this.ui.esc()||(this.v?.up&&!this.paused?this.back():this.ui.pause(!this.paused))),this.paused||(e.key===` `&&!e.target.closest?.(`button`)&&(e.preventDefault(),this.ui.marks()),(e.key===`h`||e.key===`H`)&&this.hint(),e.key===`Backspace`&&this.back(),(e.key===`p`||e.key===`P`)&&this.ui.pause(!0),e.key===`F3`&&(e.preventDefault(),this.ui.stats()))):e.key===`Escape`&&this.ui.esc()});let n=()=>{this.mode===`play`&&!this.locks&&this.save.save(this.s)};addEventListener(`resize`,()=>this.e.resize()),document.addEventListener(`visibilitychange`,()=>{this.audio.suspend(document.hidden),this.last=0,document.hidden&&n()}),addEventListener(`pagehide`,n),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.ui.fatal(`画面中断了。进度已经保存，请刷新页面。`)})}click(e,t){e&&!this.locks&&this.mode===`play`&&(e.go?this.go(e.go):e.click?.(t))}spots(){let e=this.e.cam;return e.updateMatrixWorld(),(this.ch?.hots??[]).filter(e=>e.views.includes(this.view)&&(!e.when||e.when())).map(t=>{let n=new H().setFromMatrixPosition((t.box.updateWorldMatrix(!0,!1),t.box.matrixWorld)),r=n.clone().applyMatrix4(e.matrixWorldInverse),i=r.z<0;n.project(e);let a=i&&Math.abs(n.x)<.98&&Math.abs(n.y)<.98,[o,s]=this.v?.look??[.22,.12],c=Math.tan(e.fov*Math.PI/360),l=Math.abs(Math.atan2(r.x,-r.z))<Math.atan(c*e.aspect)+o*2&&Math.abs(Math.atan2(r.y,Math.hypot(r.x,r.z)))<Math.atan(c)+s*2,u=a||!l?``:Math.abs(r.x)/e.aspect>Math.abs(r.y)?r.x<0?`左`:`右`:r.y>0?`上`:`下`;return{id:t.id,label:t.label??``,x:(n.x*.5+.5)*innerWidth,y:(.5-n.y*.5)*innerHeight,vis:a,side:u,go:t.go}})}step(e){this.paused||(this.e.time+=e,this.mode===`play`&&!this.locks&&(this.s.time+=e),this.ch?.tick(e),this.rig.update(e,this.e.time));let t=this.rig.view;{let n=this.e.cam,r=this.mode===`play`?t.lamp??0:0;this.lk+=(r-this.lk)*Math.min(1,e*2.2),this.lantern.intensity=this.lk*(.96+.04*Math.sin(this.e.time*8.3)),this.lantern.position.set(-.42,.34,.12).applyQuaternion(n.quaternion).add(n.position)}this.e.focus+=((t.focus??10)-this.e.focus)*Math.min(1,e*3),this.e.focusAmt+=((this.e.P.ao?t.dof??0:0)-this.e.focusAmt)*Math.min(1,e*2.4);let n=this.e.cam.position;this.audio.lis={x:n.x,z:n.z,yaw:this.e.cam.rotation.y},this.e.overlayDim+=(+!!this.insp-this.e.overlayDim)*Math.min(1,e*7),this.insp&&(this.insp.ry+=this.insp.vx*e*.6,this.insp.m.rotation.set(this.insp.rx,this.insp.ry,0)),this.ui.frame(e)}render(){let e=this.e.overlay;this.insp||(this.e.overlay=null),this.e.render(),this.e.overlay=e}loop=e=>{if(requestAnimationFrame(this.loop),this.manual||!this.ch)return;let t=this.last?e-this.last:16;this.last=e,this.mobile&&t<28?this.last=e-t:(this.step(Math.min(.1,t/1e3)),document.hidden||this.render(),this.e.adapt(t,this.mobile?30:60),this.bench&&this.bench.push(t))};bench=null;lantern=new bp(0xffc184,0,6,1.6);lk=0},S7=t({bench:()=>C7});async function C7(e){let t=e=>new Promise(t=>setTimeout(t,e*1e3));e.fast=!0,e.e.dyn=!1,e.set.dyn=!1;let n=[],r=[[1,[`wake`,`hall`,`signal`]],[2,[`room`,`bench`]],[3,[`hall`,`window`]]];e.mode=`play`;for(let[i,a]of r){e.s=Tb(i),await e.ui.fade(0,.1),await e.loadChapter(i),e.ui.booted(),await e.ui.fade(1,.1);for(let r of a){if(!e.ch.views[r])continue;e.rig.cut(e.ch.views[r]),e.view=r,await t(1.5),e.bench=[],await t(6);let a=e.bench.sort((e,t)=>e-t);e.bench=null;let o=a.reduce((e,t)=>e+t,0)/a.length;n.push({章:i,机位:r,平均FPS:+(1e3/o).toFixed(1),最差1pctFPS:+(1e3/a[Math.floor(a.length*.99)]).toFixed(1),绘制次数:e.e.stats.calls,三角形:e.e.stats.tris})}}let i=e.e.r.getContext(),a=i.getExtension(`WEBGL_debug_renderer_info`),o={显卡:a?i.getParameter(a.UNMASKED_RENDERER_WEBGL):`未知`,渲染分辨率:`${e.e.W}×${e.e.H}`,窗口:`${innerWidth}×${innerHeight} @${devicePixelRatio}`,画质:e.e.q,结果:n};window.benchResult=o;let s=document.createElement(`pre`);s.style.cssText=`position:fixed;inset:5vh 5vw;overflow:auto;background:#0b1118f2;color:#d9c9a5;font:15px/1.6 Consolas,monospace;padding:28px;user-select:text;z-index:9`,s.textContent=`性能测试完成。可以全选复制。

`+JSON.stringify(o,null,2),document.body.append(s)}var w7=e((()=>{y8()}));p4(),_b(),w2(),n(),async function(){let e=document.getElementById(`c`),t;try{t=new x7(e)}catch(e){document.body.innerHTML=`<p style="color:#d9c9a5;font:20px serif;padding:20vh 10vw;text-align:center">这台设备的浏览器没有开启 WebGL 2，暂时无法进入零点城。</p>`,console.error(e);return}window.game=t;let n=new URLSearchParams(location.search);t.fast=n.has(`fast`),t.manual=n.has(`manual`);try{let e=0,r=()=>t.ui.progress(++e/58),i=async(e,t,n=`normal`)=>{let i=await(await cb(`font/`+e+`.woff2`)).arrayBuffer(),a=new FontFace(t,i,{style:n});await a.load(),document.fonts.add(a),r()};await Promise.all([i(`zh`,`MM Serif`),i(`fell`,`MM Fell`),i(`fell-i`,`MM Fell`,`italic`)]),n2((e,t)=>{T2(e,t),E2(t)});let a=m4[t.set.q];if(await Promise.all([lb(Math.min(a.aniso,t.e.r.capabilities.getMaxAnisotropy()),a.half,r),ub(`station`).then(r),ub(`city`).then(r),ub(`train`).then(r)]),n.has(`bench`)){let e=await Promise.resolve().then(()=>(w7(),S7));requestAnimationFrame(t.loop),await e.bench(t);return}await t.menu(),requestAnimationFrame(t.loop),window.ready=!0}catch(e){console.error(e),t.ui.fatal(`有些东西没能送到：`+e.message)}}()})();