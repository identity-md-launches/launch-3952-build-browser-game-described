(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Mg={exports:{}},Bu={},yg={exports:{}},at={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Da=Symbol.for("react.element"),Lx=Symbol.for("react.portal"),Ix=Symbol.for("react.fragment"),Nx=Symbol.for("react.strict_mode"),Dx=Symbol.for("react.profiler"),Ux=Symbol.for("react.provider"),Fx=Symbol.for("react.context"),Ox=Symbol.for("react.forward_ref"),Bx=Symbol.for("react.suspense"),kx=Symbol.for("react.memo"),zx=Symbol.for("react.lazy"),Hp=Symbol.iterator;function Hx(t){return t===null||typeof t!="object"?null:(t=Hp&&t[Hp]||t["@@iterator"],typeof t=="function"?t:null)}var Eg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},wg=Object.assign,Tg={};function go(t,e,n){this.props=t,this.context=e,this.refs=Tg,this.updater=n||Eg}go.prototype.isReactComponent={};go.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};go.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Ag(){}Ag.prototype=go.prototype;function ah(t,e,n){this.props=t,this.context=e,this.refs=Tg,this.updater=n||Eg}var lh=ah.prototype=new Ag;lh.constructor=ah;wg(lh,go.prototype);lh.isPureReactComponent=!0;var Gp=Array.isArray,Rg=Object.prototype.hasOwnProperty,uh={current:null},bg={key:!0,ref:!0,__self:!0,__source:!0};function Cg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Rg.call(e,i)&&!bg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Da,type:t,key:s,ref:o,props:r,_owner:uh.current}}function Gx(t,e){return{$$typeof:Da,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function ch(t){return typeof t=="object"&&t!==null&&t.$$typeof===Da}function Vx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Vp=/\/+/g;function uc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Vx(""+t.key):e.toString(36)}function Dl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Da:case Lx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+uc(o,0):i,Gp(r)?(n="",t!=null&&(n=t.replace(Vp,"$&/")+"/"),Dl(r,e,n,"",function(u){return u})):r!=null&&(ch(r)&&(r=Gx(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Vp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Gp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+uc(s,a);o+=Dl(s,e,n,l,r)}else if(l=Hx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+uc(s,a++),o+=Dl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Va(t,e,n){if(t==null)return t;var i=[],r=0;return Dl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Wx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Rn={current:null},Ul={transition:null},Xx={ReactCurrentDispatcher:Rn,ReactCurrentBatchConfig:Ul,ReactCurrentOwner:uh};function Pg(){throw Error("act(...) is not supported in production builds of React.")}at.Children={map:Va,forEach:function(t,e,n){Va(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Va(t,function(){e++}),e},toArray:function(t){return Va(t,function(e){return e})||[]},only:function(t){if(!ch(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};at.Component=go;at.Fragment=Ix;at.Profiler=Dx;at.PureComponent=ah;at.StrictMode=Nx;at.Suspense=Bx;at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xx;at.act=Pg;at.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=wg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=uh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Rg.call(e,l)&&!bg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Da,type:t.type,key:r,ref:s,props:i,_owner:o}};at.createContext=function(t){return t={$$typeof:Fx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Ux,_context:t},t.Consumer=t};at.createElement=Cg;at.createFactory=function(t){var e=Cg.bind(null,t);return e.type=t,e};at.createRef=function(){return{current:null}};at.forwardRef=function(t){return{$$typeof:Ox,render:t}};at.isValidElement=ch;at.lazy=function(t){return{$$typeof:zx,_payload:{_status:-1,_result:t},_init:Wx}};at.memo=function(t,e){return{$$typeof:kx,type:t,compare:e===void 0?null:e}};at.startTransition=function(t){var e=Ul.transition;Ul.transition={};try{t()}finally{Ul.transition=e}};at.unstable_act=Pg;at.useCallback=function(t,e){return Rn.current.useCallback(t,e)};at.useContext=function(t){return Rn.current.useContext(t)};at.useDebugValue=function(){};at.useDeferredValue=function(t){return Rn.current.useDeferredValue(t)};at.useEffect=function(t,e){return Rn.current.useEffect(t,e)};at.useId=function(){return Rn.current.useId()};at.useImperativeHandle=function(t,e,n){return Rn.current.useImperativeHandle(t,e,n)};at.useInsertionEffect=function(t,e){return Rn.current.useInsertionEffect(t,e)};at.useLayoutEffect=function(t,e){return Rn.current.useLayoutEffect(t,e)};at.useMemo=function(t,e){return Rn.current.useMemo(t,e)};at.useReducer=function(t,e,n){return Rn.current.useReducer(t,e,n)};at.useRef=function(t){return Rn.current.useRef(t)};at.useState=function(t){return Rn.current.useState(t)};at.useSyncExternalStore=function(t,e,n){return Rn.current.useSyncExternalStore(t,e,n)};at.useTransition=function(){return Rn.current.useTransition()};at.version="18.3.1";yg.exports=at;var Zo=yg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qx=Zo,Yx=Symbol.for("react.element"),$x=Symbol.for("react.fragment"),Kx=Object.prototype.hasOwnProperty,Zx=qx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Qx={key:!0,ref:!0,__self:!0,__source:!0};function Lg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Kx.call(e,i)&&!Qx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Yx,type:t,key:s,ref:o,props:r,_owner:Zx.current}}Bu.Fragment=$x;Bu.jsx=Lg;Bu.jsxs=Lg;Mg.exports=Bu;var Ig=Mg.exports;const Fl={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Jx="arcade-sdk",jx="arcade-host",Ng=2,vf=/^[a-z][a-z0-9-]{1,23}$/,Dg=4096;let Ol={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Fl,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Wp=!1,_f=new Set,xf="",Sf=null,Qo=!1,Mf=null,Go=!1,Bl="",Vo=null;function jr(t){window.parent!==window&&window.parent.postMessage({ns:Jx,v:Ng,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==jx||e.v!==Ng||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(_f=new Set(e.owned.filter(n=>typeof n=="string"&&vf.test(n))),typeof e.saved=="string"&&e.saved.length<=Dg&&(xf=e.saved),Go=e.store===!0,Bl=typeof e.coin=="string"&&vf.test(e.coin)?e.coin:"",Vo==null||Vo(),Vo=null):e.type==="continue"&&Qo&&Sf?(Qo=!1,Sf()):e.type==="pause"&&Mf&&Mf())});function eS(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Vo=()=>{window.clearTimeout(n),e()},jr({type:"hello"})})}const un={ready(){Wp||(Wp=!0,jr({type:"ready"}))},gameplayStart(){Qo=!1,jr({type:"gameplayStart"})},gameOver(t,e){Qo=!e,jr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Ol=t},owns(t){return _f.has(t)},setOwnedForPreview(t){_f=new Set(t.filter(e=>vf.test(e)))},onContinue(t){Sf=t},onPause(t){Mf=t},hasStore(){return Go},hasContinue(){return Go&&Bl!==""},openStore(){Go&&jr({type:"store"})},offerContinue(){Go&&Bl&&Qo&&jr({type:"store",item:Bl})},loadSaved(){return xf},save(t){t.length>Dg||(xf=t,jr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Ol,stats:{...Ol.stats},camera:[...Ol.camera]}),writable:!1,configurable:!1});var Ug={exports:{}},jn={},Fg={exports:{}},Og={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,U){var q=O.length;O.push(U);e:for(;0<q;){var k=q-1>>>1,$=O[k];if(0<r($,U))O[k]=U,O[q]=$,q=k;else break e}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var U=O[0],q=O.pop();if(q!==U){O[0]=q;e:for(var k=0,$=O.length,oe=$>>>1;k<oe;){var X=2*(k+1)-1,Z=O[X],ie=X+1,re=O[ie];if(0>r(Z,q))ie<$&&0>r(re,Z)?(O[k]=re,O[ie]=q,k=ie):(O[k]=Z,O[X]=q,k=X);else if(ie<$&&0>r(re,q))O[k]=re,O[ie]=q,k=ie;else break e}}return U}function r(O,U){var q=O.sortIndex-U.sortIndex;return q!==0?q:O.id-U.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,p=null,d=3,h=!1,_=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(O){for(var U=n(u);U!==null;){if(U.callback===null)i(u);else if(U.startTime<=O)i(u),U.sortIndex=U.expirationTime,e(l,U);else break;U=n(u)}}function y(O){if(M=!1,S(O),!_)if(n(l)!==null)_=!0,G(R);else{var U=n(u);U!==null&&F(y,U.startTime-O)}}function R(O,U){_=!1,M&&(M=!1,f(x),x=-1),h=!0;var q=d;try{for(S(U),p=n(l);p!==null&&(!(p.expirationTime>U)||O&&!w());){var k=p.callback;if(typeof k=="function"){p.callback=null,d=p.priorityLevel;var $=k(p.expirationTime<=U);U=t.unstable_now(),typeof $=="function"?p.callback=$:p===n(l)&&i(l),S(U)}else i(l);p=n(l)}if(p!==null)var oe=!0;else{var X=n(u);X!==null&&F(y,X.startTime-U),oe=!1}return oe}finally{p=null,d=q,h=!1}}var A=!1,g=null,x=-1,E=5,C=-1;function w(){return!(t.unstable_now()-C<E)}function L(){if(g!==null){var O=t.unstable_now();C=O;var U=!0;try{U=g(!0,O)}finally{U?I():(A=!1,g=null)}}else A=!1}var I;if(typeof m=="function")I=function(){m(L)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,D=P.port2;P.port1.onmessage=L,I=function(){D.postMessage(null)}}else I=function(){v(L,0)};function G(O){g=O,A||(A=!0,I())}function F(O,U){x=v(function(){O(t.unstable_now())},U)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){_||h||(_=!0,G(R))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(O){switch(d){case 1:case 2:case 3:var U=3;break;default:U=d}var q=d;d=U;try{return O()}finally{d=q}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,U){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var q=d;d=O;try{return U()}finally{d=q}},t.unstable_scheduleCallback=function(O,U,q){var k=t.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?k+q:k):q=k,O){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=q+$,O={id:c++,callback:U,priorityLevel:O,startTime:q,expirationTime:$,sortIndex:-1},q>k?(O.sortIndex=q,e(u,O),n(l)===null&&O===n(u)&&(M?(f(x),x=-1):M=!0,F(y,q-k))):(O.sortIndex=$,e(l,O),_||h||(_=!0,G(R))),O},t.unstable_shouldYield=w,t.unstable_wrapCallback=function(O){var U=d;return function(){var q=d;d=U;try{return O.apply(this,arguments)}finally{d=q}}}})(Og);Fg.exports=Og;var tS=Fg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nS=Zo,Jn=tS;function ve(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Bg=new Set,ua={};function gs(t,e){to(t,e),to(t+"Capture",e)}function to(t,e){for(ua[t]=e,t=0;t<e.length;t++)Bg.add(e[t])}var ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yf=Object.prototype.hasOwnProperty,iS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Xp={},qp={};function rS(t){return yf.call(qp,t)?!0:yf.call(Xp,t)?!1:iS.test(t)?qp[t]=!0:(Xp[t]=!0,!1)}function sS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function oS(t,e,n,i){if(e===null||typeof e>"u"||sS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function bn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var on={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){on[t]=new bn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];on[e]=new bn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){on[t]=new bn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){on[t]=new bn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){on[t]=new bn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){on[t]=new bn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){on[t]=new bn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){on[t]=new bn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){on[t]=new bn(t,5,!1,t.toLowerCase(),null,!1,!1)});var fh=/[\-:]([a-z])/g;function dh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(fh,dh);on[e]=new bn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(fh,dh);on[e]=new bn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(fh,dh);on[e]=new bn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){on[t]=new bn(t,1,!1,t.toLowerCase(),null,!1,!1)});on.xlinkHref=new bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){on[t]=new bn(t,1,!1,t.toLowerCase(),null,!0,!0)});function hh(t,e,n,i){var r=on.hasOwnProperty(e)?on[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(oS(e,n,r,i)&&(n=null),i||r===null?rS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var fr=nS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Wa=Symbol.for("react.element"),Ds=Symbol.for("react.portal"),Us=Symbol.for("react.fragment"),ph=Symbol.for("react.strict_mode"),Ef=Symbol.for("react.profiler"),kg=Symbol.for("react.provider"),zg=Symbol.for("react.context"),mh=Symbol.for("react.forward_ref"),wf=Symbol.for("react.suspense"),Tf=Symbol.for("react.suspense_list"),gh=Symbol.for("react.memo"),xr=Symbol.for("react.lazy"),Hg=Symbol.for("react.offscreen"),Yp=Symbol.iterator;function wo(t){return t===null||typeof t!="object"?null:(t=Yp&&t[Yp]||t["@@iterator"],typeof t=="function"?t:null)}var Ot=Object.assign,cc;function Wo(t){if(cc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);cc=e&&e[1]||""}return`
`+cc+t}var fc=!1;function dc(t,e){if(!t||fc)return"";fc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{fc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Wo(t):""}function aS(t){switch(t.tag){case 5:return Wo(t.type);case 16:return Wo("Lazy");case 13:return Wo("Suspense");case 19:return Wo("SuspenseList");case 0:case 2:case 15:return t=dc(t.type,!1),t;case 11:return t=dc(t.type.render,!1),t;case 1:return t=dc(t.type,!0),t;default:return""}}function Af(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Us:return"Fragment";case Ds:return"Portal";case Ef:return"Profiler";case ph:return"StrictMode";case wf:return"Suspense";case Tf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case zg:return(t.displayName||"Context")+".Consumer";case kg:return(t._context.displayName||"Context")+".Provider";case mh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gh:return e=t.displayName||null,e!==null?e:Af(t.type)||"Memo";case xr:e=t._payload,t=t._init;try{return Af(t(e))}catch{}}return null}function lS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Af(e);case 8:return e===ph?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Br(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Gg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function uS(t){var e=Gg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Xa(t){t._valueTracker||(t._valueTracker=uS(t))}function Vg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Gg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ou(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Rf(t,e){var n=e.checked;return Ot({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function $p(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Br(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Wg(t,e){e=e.checked,e!=null&&hh(t,"checked",e,!1)}function bf(t,e){Wg(t,e);var n=Br(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Cf(t,e.type,n):e.hasOwnProperty("defaultValue")&&Cf(t,e.type,Br(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Kp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Cf(t,e,n){(e!=="number"||ou(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Xo=Array.isArray;function Ys(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Br(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Pf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ve(91));return Ot({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Zp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ve(92));if(Xo(n)){if(1<n.length)throw Error(ve(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Br(n)}}function Xg(t,e){var n=Br(e.value),i=Br(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Qp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function qg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Lf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?qg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var qa,Yg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(qa=qa||document.createElement("div"),qa.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=qa.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ca(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Jo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cS=["Webkit","ms","Moz","O"];Object.keys(Jo).forEach(function(t){cS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Jo[e]=Jo[t]})});function $g(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Jo.hasOwnProperty(t)&&Jo[t]?(""+e).trim():e+"px"}function Kg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=$g(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var fS=Ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function If(t,e){if(e){if(fS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ve(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ve(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ve(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ve(62))}}function Nf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Df=null;function vh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Uf=null,$s=null,Ks=null;function Jp(t){if(t=Oa(t)){if(typeof Uf!="function")throw Error(ve(280));var e=t.stateNode;e&&(e=Vu(e),Uf(t.stateNode,t.type,e))}}function Zg(t){$s?Ks?Ks.push(t):Ks=[t]:$s=t}function Qg(){if($s){var t=$s,e=Ks;if(Ks=$s=null,Jp(t),e)for(t=0;t<e.length;t++)Jp(e[t])}}function Jg(t,e){return t(e)}function jg(){}var hc=!1;function ev(t,e,n){if(hc)return t(e,n);hc=!0;try{return Jg(t,e,n)}finally{hc=!1,($s!==null||Ks!==null)&&(jg(),Qg())}}function fa(t,e){var n=t.stateNode;if(n===null)return null;var i=Vu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ve(231,e,typeof n));return n}var Ff=!1;if(ar)try{var To={};Object.defineProperty(To,"passive",{get:function(){Ff=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Ff=!1}function dS(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var jo=!1,au=null,lu=!1,Of=null,hS={onError:function(t){jo=!0,au=t}};function pS(t,e,n,i,r,s,o,a,l){jo=!1,au=null,dS.apply(hS,arguments)}function mS(t,e,n,i,r,s,o,a,l){if(pS.apply(this,arguments),jo){if(jo){var u=au;jo=!1,au=null}else throw Error(ve(198));lu||(lu=!0,Of=u)}}function vs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function tv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function jp(t){if(vs(t)!==t)throw Error(ve(188))}function gS(t){var e=t.alternate;if(!e){if(e=vs(t),e===null)throw Error(ve(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return jp(r),t;if(s===i)return jp(r),e;s=s.sibling}throw Error(ve(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(ve(189))}}if(n.alternate!==i)throw Error(ve(190))}if(n.tag!==3)throw Error(ve(188));return n.stateNode.current===n?t:e}function nv(t){return t=gS(t),t!==null?iv(t):null}function iv(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=iv(t);if(e!==null)return e;t=t.sibling}return null}var rv=Jn.unstable_scheduleCallback,em=Jn.unstable_cancelCallback,vS=Jn.unstable_shouldYield,_S=Jn.unstable_requestPaint,kt=Jn.unstable_now,xS=Jn.unstable_getCurrentPriorityLevel,_h=Jn.unstable_ImmediatePriority,sv=Jn.unstable_UserBlockingPriority,uu=Jn.unstable_NormalPriority,SS=Jn.unstable_LowPriority,ov=Jn.unstable_IdlePriority,ku=null,zi=null;function MS(t){if(zi&&typeof zi.onCommitFiberRoot=="function")try{zi.onCommitFiberRoot(ku,t,void 0,(t.current.flags&128)===128)}catch{}}var Ti=Math.clz32?Math.clz32:wS,yS=Math.log,ES=Math.LN2;function wS(t){return t>>>=0,t===0?32:31-(yS(t)/ES|0)|0}var Ya=64,$a=4194304;function qo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function cu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=qo(a):(s&=o,s!==0&&(i=qo(s)))}else o=n&~r,o!==0?i=qo(o):s!==0&&(i=qo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Ti(e),r=1<<n,i|=t[n],e&=~r;return i}function TS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function AS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Ti(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=TS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Bf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function av(){var t=Ya;return Ya<<=1,!(Ya&4194240)&&(Ya=64),t}function pc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ua(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Ti(e),t[e]=n}function RS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Ti(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function xh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Ti(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var xt=0;function lv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var uv,Sh,cv,fv,dv,kf=!1,Ka=[],Pr=null,Lr=null,Ir=null,da=new Map,ha=new Map,yr=[],bS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function tm(t,e){switch(t){case"focusin":case"focusout":Pr=null;break;case"dragenter":case"dragleave":Lr=null;break;case"mouseover":case"mouseout":Ir=null;break;case"pointerover":case"pointerout":da.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":ha.delete(e.pointerId)}}function Ao(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Oa(e),e!==null&&Sh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function CS(t,e,n,i,r){switch(e){case"focusin":return Pr=Ao(Pr,t,e,n,i,r),!0;case"dragenter":return Lr=Ao(Lr,t,e,n,i,r),!0;case"mouseover":return Ir=Ao(Ir,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return da.set(s,Ao(da.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,ha.set(s,Ao(ha.get(s)||null,t,e,n,i,r)),!0}return!1}function hv(t){var e=ns(t.target);if(e!==null){var n=vs(e);if(n!==null){if(e=n.tag,e===13){if(e=tv(n),e!==null){t.blockedOn=e,dv(t.priority,function(){cv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=zf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Df=i,n.target.dispatchEvent(i),Df=null}else return e=Oa(n),e!==null&&Sh(e),t.blockedOn=n,!1;e.shift()}return!0}function nm(t,e,n){kl(t)&&n.delete(e)}function PS(){kf=!1,Pr!==null&&kl(Pr)&&(Pr=null),Lr!==null&&kl(Lr)&&(Lr=null),Ir!==null&&kl(Ir)&&(Ir=null),da.forEach(nm),ha.forEach(nm)}function Ro(t,e){t.blockedOn===e&&(t.blockedOn=null,kf||(kf=!0,Jn.unstable_scheduleCallback(Jn.unstable_NormalPriority,PS)))}function pa(t){function e(r){return Ro(r,t)}if(0<Ka.length){Ro(Ka[0],t);for(var n=1;n<Ka.length;n++){var i=Ka[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Pr!==null&&Ro(Pr,t),Lr!==null&&Ro(Lr,t),Ir!==null&&Ro(Ir,t),da.forEach(e),ha.forEach(e),n=0;n<yr.length;n++)i=yr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<yr.length&&(n=yr[0],n.blockedOn===null);)hv(n),n.blockedOn===null&&yr.shift()}var Zs=fr.ReactCurrentBatchConfig,fu=!0;function LS(t,e,n,i){var r=xt,s=Zs.transition;Zs.transition=null;try{xt=1,Mh(t,e,n,i)}finally{xt=r,Zs.transition=s}}function IS(t,e,n,i){var r=xt,s=Zs.transition;Zs.transition=null;try{xt=4,Mh(t,e,n,i)}finally{xt=r,Zs.transition=s}}function Mh(t,e,n,i){if(fu){var r=zf(t,e,n,i);if(r===null)wc(t,e,i,du,n),tm(t,i);else if(CS(r,t,e,n,i))i.stopPropagation();else if(tm(t,i),e&4&&-1<bS.indexOf(t)){for(;r!==null;){var s=Oa(r);if(s!==null&&uv(s),s=zf(t,e,n,i),s===null&&wc(t,e,i,du,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else wc(t,e,i,null,n)}}var du=null;function zf(t,e,n,i){if(du=null,t=vh(i),t=ns(t),t!==null)if(e=vs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=tv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return du=t,null}function pv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(xS()){case _h:return 1;case sv:return 4;case uu:case SS:return 16;case ov:return 536870912;default:return 16}default:return 16}}var Tr=null,yh=null,zl=null;function mv(){if(zl)return zl;var t,e=yh,n=e.length,i,r="value"in Tr?Tr.value:Tr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return zl=r.slice(t,1<i?1-i:void 0)}function Hl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Za(){return!0}function im(){return!1}function ei(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Za:im,this.isPropagationStopped=im,this}return Ot(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Za)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Za)},persist:function(){},isPersistent:Za}),e}var vo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Eh=ei(vo),Fa=Ot({},vo,{view:0,detail:0}),NS=ei(Fa),mc,gc,bo,zu=Ot({},Fa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bo&&(bo&&t.type==="mousemove"?(mc=t.screenX-bo.screenX,gc=t.screenY-bo.screenY):gc=mc=0,bo=t),mc)},movementY:function(t){return"movementY"in t?t.movementY:gc}}),rm=ei(zu),DS=Ot({},zu,{dataTransfer:0}),US=ei(DS),FS=Ot({},Fa,{relatedTarget:0}),vc=ei(FS),OS=Ot({},vo,{animationName:0,elapsedTime:0,pseudoElement:0}),BS=ei(OS),kS=Ot({},vo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),zS=ei(kS),HS=Ot({},vo,{data:0}),sm=ei(HS),GS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},VS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},WS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function XS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=WS[t])?!!e[t]:!1}function wh(){return XS}var qS=Ot({},Fa,{key:function(t){if(t.key){var e=GS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Hl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?VS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wh,charCode:function(t){return t.type==="keypress"?Hl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Hl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),YS=ei(qS),$S=Ot({},zu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),om=ei($S),KS=Ot({},Fa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wh}),ZS=ei(KS),QS=Ot({},vo,{propertyName:0,elapsedTime:0,pseudoElement:0}),JS=ei(QS),jS=Ot({},zu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),eM=ei(jS),tM=[9,13,27,32],Th=ar&&"CompositionEvent"in window,ea=null;ar&&"documentMode"in document&&(ea=document.documentMode);var nM=ar&&"TextEvent"in window&&!ea,gv=ar&&(!Th||ea&&8<ea&&11>=ea),am=" ",lm=!1;function vv(t,e){switch(t){case"keyup":return tM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _v(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Fs=!1;function iM(t,e){switch(t){case"compositionend":return _v(e);case"keypress":return e.which!==32?null:(lm=!0,am);case"textInput":return t=e.data,t===am&&lm?null:t;default:return null}}function rM(t,e){if(Fs)return t==="compositionend"||!Th&&vv(t,e)?(t=mv(),zl=yh=Tr=null,Fs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return gv&&e.locale!=="ko"?null:e.data;default:return null}}var sM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function um(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!sM[t.type]:e==="textarea"}function xv(t,e,n,i){Zg(i),e=hu(e,"onChange"),0<e.length&&(n=new Eh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ta=null,ma=null;function oM(t){Pv(t,0)}function Hu(t){var e=ks(t);if(Vg(e))return t}function aM(t,e){if(t==="change")return e}var Sv=!1;if(ar){var _c;if(ar){var xc="oninput"in document;if(!xc){var cm=document.createElement("div");cm.setAttribute("oninput","return;"),xc=typeof cm.oninput=="function"}_c=xc}else _c=!1;Sv=_c&&(!document.documentMode||9<document.documentMode)}function fm(){ta&&(ta.detachEvent("onpropertychange",Mv),ma=ta=null)}function Mv(t){if(t.propertyName==="value"&&Hu(ma)){var e=[];xv(e,ma,t,vh(t)),ev(oM,e)}}function lM(t,e,n){t==="focusin"?(fm(),ta=e,ma=n,ta.attachEvent("onpropertychange",Mv)):t==="focusout"&&fm()}function uM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Hu(ma)}function cM(t,e){if(t==="click")return Hu(e)}function fM(t,e){if(t==="input"||t==="change")return Hu(e)}function dM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ri=typeof Object.is=="function"?Object.is:dM;function ga(t,e){if(Ri(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!yf.call(e,r)||!Ri(t[r],e[r]))return!1}return!0}function dm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hm(t,e){var n=dm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=dm(n)}}function yv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?yv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Ev(){for(var t=window,e=ou();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ou(t.document)}return e}function Ah(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function hM(t){var e=Ev(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&yv(n.ownerDocument.documentElement,n)){if(i!==null&&Ah(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=hm(n,s);var o=hm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var pM=ar&&"documentMode"in document&&11>=document.documentMode,Os=null,Hf=null,na=null,Gf=!1;function pm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gf||Os==null||Os!==ou(i)||(i=Os,"selectionStart"in i&&Ah(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),na&&ga(na,i)||(na=i,i=hu(Hf,"onSelect"),0<i.length&&(e=new Eh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Os)))}function Qa(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Bs={animationend:Qa("Animation","AnimationEnd"),animationiteration:Qa("Animation","AnimationIteration"),animationstart:Qa("Animation","AnimationStart"),transitionend:Qa("Transition","TransitionEnd")},Sc={},wv={};ar&&(wv=document.createElement("div").style,"AnimationEvent"in window||(delete Bs.animationend.animation,delete Bs.animationiteration.animation,delete Bs.animationstart.animation),"TransitionEvent"in window||delete Bs.transitionend.transition);function Gu(t){if(Sc[t])return Sc[t];if(!Bs[t])return t;var e=Bs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in wv)return Sc[t]=e[n];return t}var Tv=Gu("animationend"),Av=Gu("animationiteration"),Rv=Gu("animationstart"),bv=Gu("transitionend"),Cv=new Map,mm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Gr(t,e){Cv.set(t,e),gs(e,[t])}for(var Mc=0;Mc<mm.length;Mc++){var yc=mm[Mc],mM=yc.toLowerCase(),gM=yc[0].toUpperCase()+yc.slice(1);Gr(mM,"on"+gM)}Gr(Tv,"onAnimationEnd");Gr(Av,"onAnimationIteration");Gr(Rv,"onAnimationStart");Gr("dblclick","onDoubleClick");Gr("focusin","onFocus");Gr("focusout","onBlur");Gr(bv,"onTransitionEnd");to("onMouseEnter",["mouseout","mouseover"]);to("onMouseLeave",["mouseout","mouseover"]);to("onPointerEnter",["pointerout","pointerover"]);to("onPointerLeave",["pointerout","pointerover"]);gs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));gs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));gs("onBeforeInput",["compositionend","keypress","textInput","paste"]);gs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vM=new Set("cancel close invalid load scroll toggle".split(" ").concat(Yo));function gm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,mS(i,e,void 0,t),t.currentTarget=null}function Pv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;gm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;gm(r,a,u),s=l}}}if(lu)throw t=Of,lu=!1,Of=null,t}function bt(t,e){var n=e[Yf];n===void 0&&(n=e[Yf]=new Set);var i=t+"__bubble";n.has(i)||(Lv(e,t,2,!1),n.add(i))}function Ec(t,e,n){var i=0;e&&(i|=4),Lv(n,t,i,e)}var Ja="_reactListening"+Math.random().toString(36).slice(2);function va(t){if(!t[Ja]){t[Ja]=!0,Bg.forEach(function(n){n!=="selectionchange"&&(vM.has(n)||Ec(n,!1,t),Ec(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ja]||(e[Ja]=!0,Ec("selectionchange",!1,e))}}function Lv(t,e,n,i){switch(pv(e)){case 1:var r=LS;break;case 4:r=IS;break;default:r=Mh}n=r.bind(null,e,n,t),r=void 0,!Ff||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function wc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ns(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}ev(function(){var u=s,c=vh(n),p=[];e:{var d=Cv.get(t);if(d!==void 0){var h=Eh,_=t;switch(t){case"keypress":if(Hl(n)===0)break e;case"keydown":case"keyup":h=YS;break;case"focusin":_="focus",h=vc;break;case"focusout":_="blur",h=vc;break;case"beforeblur":case"afterblur":h=vc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=rm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=US;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=ZS;break;case Tv:case Av:case Rv:h=BS;break;case bv:h=JS;break;case"scroll":h=NS;break;case"wheel":h=eM;break;case"copy":case"cut":case"paste":h=zS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=om}var M=(e&4)!==0,v=!M&&t==="scroll",f=M?d!==null?d+"Capture":null:d;M=[];for(var m=u,S;m!==null;){S=m;var y=S.stateNode;if(S.tag===5&&y!==null&&(S=y,f!==null&&(y=fa(m,f),y!=null&&M.push(_a(m,y,S)))),v)break;m=m.return}0<M.length&&(d=new h(d,_,null,n,c),p.push({event:d,listeners:M}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",d&&n!==Df&&(_=n.relatedTarget||n.fromElement)&&(ns(_)||_[lr]))break e;if((h||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,h?(_=n.relatedTarget||n.toElement,h=u,_=_?ns(_):null,_!==null&&(v=vs(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(h=null,_=u),h!==_)){if(M=rm,y="onMouseLeave",f="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(M=om,y="onPointerLeave",f="onPointerEnter",m="pointer"),v=h==null?d:ks(h),S=_==null?d:ks(_),d=new M(y,m+"leave",h,n,c),d.target=v,d.relatedTarget=S,y=null,ns(c)===u&&(M=new M(f,m+"enter",_,n,c),M.target=S,M.relatedTarget=v,y=M),v=y,h&&_)t:{for(M=h,f=_,m=0,S=M;S;S=xs(S))m++;for(S=0,y=f;y;y=xs(y))S++;for(;0<m-S;)M=xs(M),m--;for(;0<S-m;)f=xs(f),S--;for(;m--;){if(M===f||f!==null&&M===f.alternate)break t;M=xs(M),f=xs(f)}M=null}else M=null;h!==null&&vm(p,d,h,M,!1),_!==null&&v!==null&&vm(p,v,_,M,!0)}}e:{if(d=u?ks(u):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var R=aM;else if(um(d))if(Sv)R=fM;else{R=uM;var A=lM}else(h=d.nodeName)&&h.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(R=cM);if(R&&(R=R(t,u))){xv(p,R,n,c);break e}A&&A(t,d,u),t==="focusout"&&(A=d._wrapperState)&&A.controlled&&d.type==="number"&&Cf(d,"number",d.value)}switch(A=u?ks(u):window,t){case"focusin":(um(A)||A.contentEditable==="true")&&(Os=A,Hf=u,na=null);break;case"focusout":na=Hf=Os=null;break;case"mousedown":Gf=!0;break;case"contextmenu":case"mouseup":case"dragend":Gf=!1,pm(p,n,c);break;case"selectionchange":if(pM)break;case"keydown":case"keyup":pm(p,n,c)}var g;if(Th)e:{switch(t){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else Fs?vv(t,n)&&(x="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(x="onCompositionStart");x&&(gv&&n.locale!=="ko"&&(Fs||x!=="onCompositionStart"?x==="onCompositionEnd"&&Fs&&(g=mv()):(Tr=c,yh="value"in Tr?Tr.value:Tr.textContent,Fs=!0)),A=hu(u,x),0<A.length&&(x=new sm(x,t,null,n,c),p.push({event:x,listeners:A}),g?x.data=g:(g=_v(n),g!==null&&(x.data=g)))),(g=nM?iM(t,n):rM(t,n))&&(u=hu(u,"onBeforeInput"),0<u.length&&(c=new sm("onBeforeInput","beforeinput",null,n,c),p.push({event:c,listeners:u}),c.data=g))}Pv(p,e)})}function _a(t,e,n){return{instance:t,listener:e,currentTarget:n}}function hu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=fa(t,n),s!=null&&i.unshift(_a(t,s,r)),s=fa(t,e),s!=null&&i.push(_a(t,s,r))),t=t.return}return i}function xs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function vm(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=fa(n,s),l!=null&&o.unshift(_a(n,l,a))):r||(l=fa(n,s),l!=null&&o.push(_a(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var _M=/\r\n?/g,xM=/\u0000|\uFFFD/g;function _m(t){return(typeof t=="string"?t:""+t).replace(_M,`
`).replace(xM,"")}function ja(t,e,n){if(e=_m(e),_m(t)!==e&&n)throw Error(ve(425))}function pu(){}var Vf=null,Wf=null;function Xf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var qf=typeof setTimeout=="function"?setTimeout:void 0,SM=typeof clearTimeout=="function"?clearTimeout:void 0,xm=typeof Promise=="function"?Promise:void 0,MM=typeof queueMicrotask=="function"?queueMicrotask:typeof xm<"u"?function(t){return xm.resolve(null).then(t).catch(yM)}:qf;function yM(t){setTimeout(function(){throw t})}function Tc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),pa(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);pa(e)}function Nr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Sm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var _o=Math.random().toString(36).slice(2),Oi="__reactFiber$"+_o,xa="__reactProps$"+_o,lr="__reactContainer$"+_o,Yf="__reactEvents$"+_o,EM="__reactListeners$"+_o,wM="__reactHandles$"+_o;function ns(t){var e=t[Oi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[lr]||n[Oi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Sm(t);t!==null;){if(n=t[Oi])return n;t=Sm(t)}return e}t=n,n=t.parentNode}return null}function Oa(t){return t=t[Oi]||t[lr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ks(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ve(33))}function Vu(t){return t[xa]||null}var $f=[],zs=-1;function Vr(t){return{current:t}}function Ct(t){0>zs||(t.current=$f[zs],$f[zs]=null,zs--)}function At(t,e){zs++,$f[zs]=t.current,t.current=e}var kr={},gn=Vr(kr),Un=Vr(!1),us=kr;function no(t,e){var n=t.type.contextTypes;if(!n)return kr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Fn(t){return t=t.childContextTypes,t!=null}function mu(){Ct(Un),Ct(gn)}function Mm(t,e,n){if(gn.current!==kr)throw Error(ve(168));At(gn,e),At(Un,n)}function Iv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ve(108,lS(t)||"Unknown",r));return Ot({},n,i)}function gu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||kr,us=gn.current,At(gn,t),At(Un,Un.current),!0}function ym(t,e,n){var i=t.stateNode;if(!i)throw Error(ve(169));n?(t=Iv(t,e,us),i.__reactInternalMemoizedMergedChildContext=t,Ct(Un),Ct(gn),At(gn,t)):Ct(Un),At(Un,n)}var Ji=null,Wu=!1,Ac=!1;function Nv(t){Ji===null?Ji=[t]:Ji.push(t)}function TM(t){Wu=!0,Nv(t)}function Wr(){if(!Ac&&Ji!==null){Ac=!0;var t=0,e=xt;try{var n=Ji;for(xt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Ji=null,Wu=!1}catch(r){throw Ji!==null&&(Ji=Ji.slice(t+1)),rv(_h,Wr),r}finally{xt=e,Ac=!1}}return null}var Hs=[],Gs=0,vu=null,_u=0,si=[],oi=0,cs=null,er=1,tr="";function es(t,e){Hs[Gs++]=_u,Hs[Gs++]=vu,vu=t,_u=e}function Dv(t,e,n){si[oi++]=er,si[oi++]=tr,si[oi++]=cs,cs=t;var i=er;t=tr;var r=32-Ti(i)-1;i&=~(1<<r),n+=1;var s=32-Ti(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,er=1<<32-Ti(e)+r|n<<r|i,tr=s+t}else er=1<<s|n<<r|i,tr=t}function Rh(t){t.return!==null&&(es(t,1),Dv(t,1,0))}function bh(t){for(;t===vu;)vu=Hs[--Gs],Hs[Gs]=null,_u=Hs[--Gs],Hs[Gs]=null;for(;t===cs;)cs=si[--oi],si[oi]=null,tr=si[--oi],si[oi]=null,er=si[--oi],si[oi]=null}var Qn=null,Kn=null,Lt=!1,Si=null;function Uv(t,e){var n=ai(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Em(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Qn=t,Kn=Nr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Qn=t,Kn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=cs!==null?{id:er,overflow:tr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ai(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Qn=t,Kn=null,!0):!1;default:return!1}}function Kf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Zf(t){if(Lt){var e=Kn;if(e){var n=e;if(!Em(t,e)){if(Kf(t))throw Error(ve(418));e=Nr(n.nextSibling);var i=Qn;e&&Em(t,e)?Uv(i,n):(t.flags=t.flags&-4097|2,Lt=!1,Qn=t)}}else{if(Kf(t))throw Error(ve(418));t.flags=t.flags&-4097|2,Lt=!1,Qn=t}}}function wm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Qn=t}function el(t){if(t!==Qn)return!1;if(!Lt)return wm(t),Lt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Xf(t.type,t.memoizedProps)),e&&(e=Kn)){if(Kf(t))throw Fv(),Error(ve(418));for(;e;)Uv(t,e),e=Nr(e.nextSibling)}if(wm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ve(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Kn=Nr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Kn=null}}else Kn=Qn?Nr(t.stateNode.nextSibling):null;return!0}function Fv(){for(var t=Kn;t;)t=Nr(t.nextSibling)}function io(){Kn=Qn=null,Lt=!1}function Ch(t){Si===null?Si=[t]:Si.push(t)}var AM=fr.ReactCurrentBatchConfig;function Co(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ve(309));var i=n.stateNode}if(!i)throw Error(ve(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(ve(284));if(!n._owner)throw Error(ve(290,t))}return t}function tl(t,e){throw t=Object.prototype.toString.call(e),Error(ve(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Tm(t){var e=t._init;return e(t._payload)}function Ov(t){function e(f,m){if(t){var S=f.deletions;S===null?(f.deletions=[m],f.flags|=16):S.push(m)}}function n(f,m){if(!t)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Or(f,m),f.index=0,f.sibling=null,f}function s(f,m,S){return f.index=S,t?(S=f.alternate,S!==null?(S=S.index,S<m?(f.flags|=2,m):S):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,m,S,y){return m===null||m.tag!==6?(m=Nc(S,f.mode,y),m.return=f,m):(m=r(m,S),m.return=f,m)}function l(f,m,S,y){var R=S.type;return R===Us?c(f,m,S.props.children,y,S.key):m!==null&&(m.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===xr&&Tm(R)===m.type)?(y=r(m,S.props),y.ref=Co(f,m,S),y.return=f,y):(y=$l(S.type,S.key,S.props,null,f.mode,y),y.ref=Co(f,m,S),y.return=f,y)}function u(f,m,S,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=Dc(S,f.mode,y),m.return=f,m):(m=r(m,S.children||[]),m.return=f,m)}function c(f,m,S,y,R){return m===null||m.tag!==7?(m=os(S,f.mode,y,R),m.return=f,m):(m=r(m,S),m.return=f,m)}function p(f,m,S){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Nc(""+m,f.mode,S),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Wa:return S=$l(m.type,m.key,m.props,null,f.mode,S),S.ref=Co(f,null,m),S.return=f,S;case Ds:return m=Dc(m,f.mode,S),m.return=f,m;case xr:var y=m._init;return p(f,y(m._payload),S)}if(Xo(m)||wo(m))return m=os(m,f.mode,S,null),m.return=f,m;tl(f,m)}return null}function d(f,m,S,y){var R=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return R!==null?null:a(f,m,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Wa:return S.key===R?l(f,m,S,y):null;case Ds:return S.key===R?u(f,m,S,y):null;case xr:return R=S._init,d(f,m,R(S._payload),y)}if(Xo(S)||wo(S))return R!==null?null:c(f,m,S,y,null);tl(f,S)}return null}function h(f,m,S,y,R){if(typeof y=="string"&&y!==""||typeof y=="number")return f=f.get(S)||null,a(m,f,""+y,R);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Wa:return f=f.get(y.key===null?S:y.key)||null,l(m,f,y,R);case Ds:return f=f.get(y.key===null?S:y.key)||null,u(m,f,y,R);case xr:var A=y._init;return h(f,m,S,A(y._payload),R)}if(Xo(y)||wo(y))return f=f.get(S)||null,c(m,f,y,R,null);tl(m,y)}return null}function _(f,m,S,y){for(var R=null,A=null,g=m,x=m=0,E=null;g!==null&&x<S.length;x++){g.index>x?(E=g,g=null):E=g.sibling;var C=d(f,g,S[x],y);if(C===null){g===null&&(g=E);break}t&&g&&C.alternate===null&&e(f,g),m=s(C,m,x),A===null?R=C:A.sibling=C,A=C,g=E}if(x===S.length)return n(f,g),Lt&&es(f,x),R;if(g===null){for(;x<S.length;x++)g=p(f,S[x],y),g!==null&&(m=s(g,m,x),A===null?R=g:A.sibling=g,A=g);return Lt&&es(f,x),R}for(g=i(f,g);x<S.length;x++)E=h(g,f,x,S[x],y),E!==null&&(t&&E.alternate!==null&&g.delete(E.key===null?x:E.key),m=s(E,m,x),A===null?R=E:A.sibling=E,A=E);return t&&g.forEach(function(w){return e(f,w)}),Lt&&es(f,x),R}function M(f,m,S,y){var R=wo(S);if(typeof R!="function")throw Error(ve(150));if(S=R.call(S),S==null)throw Error(ve(151));for(var A=R=null,g=m,x=m=0,E=null,C=S.next();g!==null&&!C.done;x++,C=S.next()){g.index>x?(E=g,g=null):E=g.sibling;var w=d(f,g,C.value,y);if(w===null){g===null&&(g=E);break}t&&g&&w.alternate===null&&e(f,g),m=s(w,m,x),A===null?R=w:A.sibling=w,A=w,g=E}if(C.done)return n(f,g),Lt&&es(f,x),R;if(g===null){for(;!C.done;x++,C=S.next())C=p(f,C.value,y),C!==null&&(m=s(C,m,x),A===null?R=C:A.sibling=C,A=C);return Lt&&es(f,x),R}for(g=i(f,g);!C.done;x++,C=S.next())C=h(g,f,x,C.value,y),C!==null&&(t&&C.alternate!==null&&g.delete(C.key===null?x:C.key),m=s(C,m,x),A===null?R=C:A.sibling=C,A=C);return t&&g.forEach(function(L){return e(f,L)}),Lt&&es(f,x),R}function v(f,m,S,y){if(typeof S=="object"&&S!==null&&S.type===Us&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case Wa:e:{for(var R=S.key,A=m;A!==null;){if(A.key===R){if(R=S.type,R===Us){if(A.tag===7){n(f,A.sibling),m=r(A,S.props.children),m.return=f,f=m;break e}}else if(A.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===xr&&Tm(R)===A.type){n(f,A.sibling),m=r(A,S.props),m.ref=Co(f,A,S),m.return=f,f=m;break e}n(f,A);break}else e(f,A);A=A.sibling}S.type===Us?(m=os(S.props.children,f.mode,y,S.key),m.return=f,f=m):(y=$l(S.type,S.key,S.props,null,f.mode,y),y.ref=Co(f,m,S),y.return=f,f=y)}return o(f);case Ds:e:{for(A=S.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(f,m.sibling),m=r(m,S.children||[]),m.return=f,f=m;break e}else{n(f,m);break}else e(f,m);m=m.sibling}m=Dc(S,f.mode,y),m.return=f,f=m}return o(f);case xr:return A=S._init,v(f,m,A(S._payload),y)}if(Xo(S))return _(f,m,S,y);if(wo(S))return M(f,m,S,y);tl(f,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,m!==null&&m.tag===6?(n(f,m.sibling),m=r(m,S),m.return=f,f=m):(n(f,m),m=Nc(S,f.mode,y),m.return=f,f=m),o(f)):n(f,m)}return v}var ro=Ov(!0),Bv=Ov(!1),xu=Vr(null),Su=null,Vs=null,Ph=null;function Lh(){Ph=Vs=Su=null}function Ih(t){var e=xu.current;Ct(xu),t._currentValue=e}function Qf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Qs(t,e){Su=t,Ph=Vs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Nn=!0),t.firstContext=null)}function ui(t){var e=t._currentValue;if(Ph!==t)if(t={context:t,memoizedValue:e,next:null},Vs===null){if(Su===null)throw Error(ve(308));Vs=t,Su.dependencies={lanes:0,firstContext:t}}else Vs=Vs.next=t;return e}var is=null;function Nh(t){is===null?is=[t]:is.push(t)}function kv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Nh(e)):(n.next=r.next,r.next=n),e.interleaved=n,ur(t,i)}function ur(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Sr=!1;function Dh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function zv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ir(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Dr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ht&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ur(t,n)}return r=i.interleaved,r===null?(e.next=e,Nh(i)):(e.next=r.next,r.next=e),i.interleaved=e,ur(t,n)}function Gl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,xh(t,n)}}function Am(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Mu(t,e,n,i){var r=t.updateQueue;Sr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=t.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,h=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:h,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,M=a;switch(d=e,h=n,M.tag){case 1:if(_=M.payload,typeof _=="function"){p=_.call(h,p,d);break e}p=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,d=typeof _=="function"?_.call(h,p,d):_,d==null)break e;p=Ot({},p,d);break e;case 2:Sr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else h={eventTime:h,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=h,l=p):c=c.next=h,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=p),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);ds|=o,t.lanes=o,t.memoizedState=p}}function Rm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ve(191,r));r.call(i)}}}var Ba={},Hi=Vr(Ba),Sa=Vr(Ba),Ma=Vr(Ba);function rs(t){if(t===Ba)throw Error(ve(174));return t}function Uh(t,e){switch(At(Ma,e),At(Sa,t),At(Hi,Ba),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Lf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Lf(e,t)}Ct(Hi),At(Hi,e)}function so(){Ct(Hi),Ct(Sa),Ct(Ma)}function Hv(t){rs(Ma.current);var e=rs(Hi.current),n=Lf(e,t.type);e!==n&&(At(Sa,t),At(Hi,n))}function Fh(t){Sa.current===t&&(Ct(Hi),Ct(Sa))}var Dt=Vr(0);function yu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Rc=[];function Oh(){for(var t=0;t<Rc.length;t++)Rc[t]._workInProgressVersionPrimary=null;Rc.length=0}var Vl=fr.ReactCurrentDispatcher,bc=fr.ReactCurrentBatchConfig,fs=0,Ft=null,Xt=null,Jt=null,Eu=!1,ia=!1,ya=0,RM=0;function cn(){throw Error(ve(321))}function Bh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Ri(t[n],e[n]))return!1;return!0}function kh(t,e,n,i,r,s){if(fs=s,Ft=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Vl.current=t===null||t.memoizedState===null?LM:IM,t=n(i,r),ia){s=0;do{if(ia=!1,ya=0,25<=s)throw Error(ve(301));s+=1,Jt=Xt=null,e.updateQueue=null,Vl.current=NM,t=n(i,r)}while(ia)}if(Vl.current=wu,e=Xt!==null&&Xt.next!==null,fs=0,Jt=Xt=Ft=null,Eu=!1,e)throw Error(ve(300));return t}function zh(){var t=ya!==0;return ya=0,t}function Ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Jt===null?Ft.memoizedState=Jt=t:Jt=Jt.next=t,Jt}function ci(){if(Xt===null){var t=Ft.alternate;t=t!==null?t.memoizedState:null}else t=Xt.next;var e=Jt===null?Ft.memoizedState:Jt.next;if(e!==null)Jt=e,Xt=t;else{if(t===null)throw Error(ve(310));Xt=t,t={memoizedState:Xt.memoizedState,baseState:Xt.baseState,baseQueue:Xt.baseQueue,queue:Xt.queue,next:null},Jt===null?Ft.memoizedState=Jt=t:Jt=Jt.next=t}return Jt}function Ea(t,e){return typeof e=="function"?e(t):e}function Cc(t){var e=ci(),n=e.queue;if(n===null)throw Error(ve(311));n.lastRenderedReducer=t;var i=Xt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((fs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=p,o=i):l=l.next=p,Ft.lanes|=c,ds|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Ri(i,e.memoizedState)||(Nn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ft.lanes|=s,ds|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Pc(t){var e=ci(),n=e.queue;if(n===null)throw Error(ve(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Ri(s,e.memoizedState)||(Nn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Gv(){}function Vv(t,e){var n=Ft,i=ci(),r=e(),s=!Ri(i.memoizedState,r);if(s&&(i.memoizedState=r,Nn=!0),i=i.queue,Hh(qv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Jt!==null&&Jt.memoizedState.tag&1){if(n.flags|=2048,wa(9,Xv.bind(null,n,i,r,e),void 0,null),jt===null)throw Error(ve(349));fs&30||Wv(n,e,r)}return r}function Wv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Xv(t,e,n,i){e.value=n,e.getSnapshot=i,Yv(e)&&$v(t)}function qv(t,e,n){return n(function(){Yv(e)&&$v(t)})}function Yv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Ri(t,n)}catch{return!0}}function $v(t){var e=ur(t,1);e!==null&&Ai(e,t,1,-1)}function bm(t){var e=Ii();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:t},e.queue=t,t=t.dispatch=PM.bind(null,Ft,t),[e.memoizedState,t]}function wa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ft.updateQueue,e===null?(e={lastEffect:null,stores:null},Ft.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Kv(){return ci().memoizedState}function Wl(t,e,n,i){var r=Ii();Ft.flags|=t,r.memoizedState=wa(1|e,n,void 0,i===void 0?null:i)}function Xu(t,e,n,i){var r=ci();i=i===void 0?null:i;var s=void 0;if(Xt!==null){var o=Xt.memoizedState;if(s=o.destroy,i!==null&&Bh(i,o.deps)){r.memoizedState=wa(e,n,s,i);return}}Ft.flags|=t,r.memoizedState=wa(1|e,n,s,i)}function Cm(t,e){return Wl(8390656,8,t,e)}function Hh(t,e){return Xu(2048,8,t,e)}function Zv(t,e){return Xu(4,2,t,e)}function Qv(t,e){return Xu(4,4,t,e)}function Jv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function jv(t,e,n){return n=n!=null?n.concat([t]):null,Xu(4,4,Jv.bind(null,e,t),n)}function Gh(){}function e_(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Bh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function t_(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Bh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function n_(t,e,n){return fs&21?(Ri(n,e)||(n=av(),Ft.lanes|=n,ds|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Nn=!0),t.memoizedState=n)}function bM(t,e){var n=xt;xt=n!==0&&4>n?n:4,t(!0);var i=bc.transition;bc.transition={};try{t(!1),e()}finally{xt=n,bc.transition=i}}function i_(){return ci().memoizedState}function CM(t,e,n){var i=Fr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},r_(t))s_(e,n);else if(n=kv(t,e,n,i),n!==null){var r=wn();Ai(n,t,i,r),o_(n,e,i)}}function PM(t,e,n){var i=Fr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(r_(t))s_(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Ri(a,o)){var l=e.interleaved;l===null?(r.next=r,Nh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=kv(t,e,r,i),n!==null&&(r=wn(),Ai(n,t,i,r),o_(n,e,i))}}function r_(t){var e=t.alternate;return t===Ft||e!==null&&e===Ft}function s_(t,e){ia=Eu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function o_(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,xh(t,n)}}var wu={readContext:ui,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useInsertionEffect:cn,useLayoutEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useMutableSource:cn,useSyncExternalStore:cn,useId:cn,unstable_isNewReconciler:!1},LM={readContext:ui,useCallback:function(t,e){return Ii().memoizedState=[t,e===void 0?null:e],t},useContext:ui,useEffect:Cm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Wl(4194308,4,Jv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Wl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Wl(4,2,t,e)},useMemo:function(t,e){var n=Ii();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ii();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=CM.bind(null,Ft,t),[i.memoizedState,t]},useRef:function(t){var e=Ii();return t={current:t},e.memoizedState=t},useState:bm,useDebugValue:Gh,useDeferredValue:function(t){return Ii().memoizedState=t},useTransition:function(){var t=bm(!1),e=t[0];return t=bM.bind(null,t[1]),Ii().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ft,r=Ii();if(Lt){if(n===void 0)throw Error(ve(407));n=n()}else{if(n=e(),jt===null)throw Error(ve(349));fs&30||Wv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,Cm(qv.bind(null,i,s,t),[t]),i.flags|=2048,wa(9,Xv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Ii(),e=jt.identifierPrefix;if(Lt){var n=tr,i=er;n=(i&~(1<<32-Ti(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ya++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=RM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},IM={readContext:ui,useCallback:e_,useContext:ui,useEffect:Hh,useImperativeHandle:jv,useInsertionEffect:Zv,useLayoutEffect:Qv,useMemo:t_,useReducer:Cc,useRef:Kv,useState:function(){return Cc(Ea)},useDebugValue:Gh,useDeferredValue:function(t){var e=ci();return n_(e,Xt.memoizedState,t)},useTransition:function(){var t=Cc(Ea)[0],e=ci().memoizedState;return[t,e]},useMutableSource:Gv,useSyncExternalStore:Vv,useId:i_,unstable_isNewReconciler:!1},NM={readContext:ui,useCallback:e_,useContext:ui,useEffect:Hh,useImperativeHandle:jv,useInsertionEffect:Zv,useLayoutEffect:Qv,useMemo:t_,useReducer:Pc,useRef:Kv,useState:function(){return Pc(Ea)},useDebugValue:Gh,useDeferredValue:function(t){var e=ci();return Xt===null?e.memoizedState=t:n_(e,Xt.memoizedState,t)},useTransition:function(){var t=Pc(Ea)[0],e=ci().memoizedState;return[t,e]},useMutableSource:Gv,useSyncExternalStore:Vv,useId:i_,unstable_isNewReconciler:!1};function _i(t,e){if(t&&t.defaultProps){e=Ot({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Jf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ot({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var qu={isMounted:function(t){return(t=t._reactInternals)?vs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=wn(),r=Fr(t),s=ir(i,r);s.payload=e,n!=null&&(s.callback=n),e=Dr(t,s,r),e!==null&&(Ai(e,t,r,i),Gl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=wn(),r=Fr(t),s=ir(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Dr(t,s,r),e!==null&&(Ai(e,t,r,i),Gl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=wn(),i=Fr(t),r=ir(n,i);r.tag=2,e!=null&&(r.callback=e),e=Dr(t,r,i),e!==null&&(Ai(e,t,i,n),Gl(e,t,i))}};function Pm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!ga(n,i)||!ga(r,s):!0}function a_(t,e,n){var i=!1,r=kr,s=e.contextType;return typeof s=="object"&&s!==null?s=ui(s):(r=Fn(e)?us:gn.current,i=e.contextTypes,s=(i=i!=null)?no(t,r):kr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=qu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Lm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&qu.enqueueReplaceState(e,e.state,null)}function jf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Dh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ui(s):(s=Fn(e)?us:gn.current,r.context=no(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Jf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&qu.enqueueReplaceState(r,r.state,null),Mu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function oo(t,e){try{var n="",i=e;do n+=aS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Lc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function ed(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var DM=typeof WeakMap=="function"?WeakMap:Map;function l_(t,e,n){n=ir(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Au||(Au=!0,cd=i),ed(t,e)},n}function u_(t,e,n){n=ir(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){ed(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){ed(t,e),typeof i!="function"&&(Ur===null?Ur=new Set([this]):Ur.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Im(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new DM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=$M.bind(null,t,e,n),e.then(t,t))}function Nm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Dm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ir(-1,1),e.tag=2,Dr(n,e,1))),n.lanes|=1),t)}var UM=fr.ReactCurrentOwner,Nn=!1;function yn(t,e,n,i){e.child=t===null?Bv(e,null,n,i):ro(e,t.child,n,i)}function Um(t,e,n,i,r){n=n.render;var s=e.ref;return Qs(e,r),i=kh(t,e,n,i,s,r),n=zh(),t!==null&&!Nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(Lt&&n&&Rh(e),e.flags|=1,yn(t,e,i,r),e.child)}function Fm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Zh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,c_(t,e,s,i,r)):(t=$l(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ga,n(o,i)&&t.ref===e.ref)return cr(t,e,r)}return e.flags|=1,t=Or(s,i),t.ref=e.ref,t.return=e,e.child=t}function c_(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(ga(s,i)&&t.ref===e.ref)if(Nn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Nn=!0);else return e.lanes=t.lanes,cr(t,e,r)}return td(t,e,n,i,r)}function f_(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},At(Xs,Wn),Wn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,At(Xs,Wn),Wn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,At(Xs,Wn),Wn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,At(Xs,Wn),Wn|=i;return yn(t,e,r,n),e.child}function d_(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function td(t,e,n,i,r){var s=Fn(n)?us:gn.current;return s=no(e,s),Qs(e,r),n=kh(t,e,n,i,s,r),i=zh(),t!==null&&!Nn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,cr(t,e,r)):(Lt&&i&&Rh(e),e.flags|=1,yn(t,e,n,r),e.child)}function Om(t,e,n,i,r){if(Fn(n)){var s=!0;gu(e)}else s=!1;if(Qs(e,r),e.stateNode===null)Xl(t,e),a_(e,n,i),jf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=ui(u):(u=Fn(n)?us:gn.current,u=no(e,u));var c=n.getDerivedStateFromProps,p=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&Lm(e,o,i,u),Sr=!1;var d=e.memoizedState;o.state=d,Mu(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Un.current||Sr?(typeof c=="function"&&(Jf(e,n,c,i),l=e.memoizedState),(a=Sr||Pm(e,n,a,i,d,l,u))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,zv(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:_i(e.type,a),o.props=u,p=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=ui(l):(l=Fn(n)?us:gn.current,l=no(e,l));var h=n.getDerivedStateFromProps;(c=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||d!==l)&&Lm(e,o,i,l),Sr=!1,d=e.memoizedState,o.state=d,Mu(e,i,o,r);var _=e.memoizedState;a!==p||d!==_||Un.current||Sr?(typeof h=="function"&&(Jf(e,n,h,i),_=e.memoizedState),(u=Sr||Pm(e,n,u,i,d,_,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return nd(t,e,n,i,s,r)}function nd(t,e,n,i,r,s){d_(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&ym(e,n,!1),cr(t,e,s);i=e.stateNode,UM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=ro(e,t.child,null,s),e.child=ro(e,null,a,s)):yn(t,e,a,s),e.memoizedState=i.state,r&&ym(e,n,!0),e.child}function h_(t){var e=t.stateNode;e.pendingContext?Mm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Mm(t,e.context,!1),Uh(t,e.containerInfo)}function Bm(t,e,n,i,r){return io(),Ch(r),e.flags|=256,yn(t,e,n,i),e.child}var id={dehydrated:null,treeContext:null,retryLane:0};function rd(t){return{baseLanes:t,cachePool:null,transitions:null}}function p_(t,e,n){var i=e.pendingProps,r=Dt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),At(Dt,r&1),t===null)return Zf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Ku(o,i,0,null),t=os(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=rd(n),e.memoizedState=id,t):Vh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return FM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Or(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Or(a,s):(s=os(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?rd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=id,i}return s=t.child,t=s.sibling,i=Or(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Vh(t,e){return e=Ku({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function nl(t,e,n,i){return i!==null&&Ch(i),ro(e,t.child,null,n),t=Vh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function FM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Lc(Error(ve(422))),nl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Ku({mode:"visible",children:i.children},r,0,null),s=os(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ro(e,t.child,null,o),e.child.memoizedState=rd(o),e.memoizedState=id,s);if(!(e.mode&1))return nl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(ve(419)),i=Lc(s,i,void 0),nl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Nn||a){if(i=jt,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ur(t,r),Ai(i,t,r,-1))}return Kh(),i=Lc(Error(ve(421))),nl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=KM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Kn=Nr(r.nextSibling),Qn=e,Lt=!0,Si=null,t!==null&&(si[oi++]=er,si[oi++]=tr,si[oi++]=cs,er=t.id,tr=t.overflow,cs=e),e=Vh(e,i.children),e.flags|=4096,e)}function km(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Qf(t.return,e,n)}function Ic(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function m_(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(yn(t,e,i.children,n),i=Dt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&km(t,n,e);else if(t.tag===19)km(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(At(Dt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&yu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Ic(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&yu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Ic(e,!0,n,null,s);break;case"together":Ic(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Xl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function cr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ds|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ve(153));if(e.child!==null){for(t=e.child,n=Or(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Or(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function OM(t,e,n){switch(e.tag){case 3:h_(e),io();break;case 5:Hv(e);break;case 1:Fn(e.type)&&gu(e);break;case 4:Uh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;At(xu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(At(Dt,Dt.current&1),e.flags|=128,null):n&e.child.childLanes?p_(t,e,n):(At(Dt,Dt.current&1),t=cr(t,e,n),t!==null?t.sibling:null);At(Dt,Dt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return m_(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),At(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,f_(t,e,n)}return cr(t,e,n)}var g_,sd,v_,__;g_=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};sd=function(){};v_=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,rs(Hi.current);var s=null;switch(n){case"input":r=Rf(t,r),i=Rf(t,i),s=[];break;case"select":r=Ot({},r,{value:void 0}),i=Ot({},i,{value:void 0}),s=[];break;case"textarea":r=Pf(t,r),i=Pf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=pu)}If(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ua.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ua.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&bt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};__=function(t,e,n,i){n!==i&&(e.flags|=4)};function Po(t,e){if(!Lt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function fn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function BM(t,e,n){var i=e.pendingProps;switch(bh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(e),null;case 1:return Fn(e.type)&&mu(),fn(e),null;case 3:return i=e.stateNode,so(),Ct(Un),Ct(gn),Oh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(el(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Si!==null&&(hd(Si),Si=null))),sd(t,e),fn(e),null;case 5:Fh(e);var r=rs(Ma.current);if(n=e.type,t!==null&&e.stateNode!=null)v_(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ve(166));return fn(e),null}if(t=rs(Hi.current),el(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Oi]=e,i[xa]=s,t=(e.mode&1)!==0,n){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(r=0;r<Yo.length;r++)bt(Yo[r],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":$p(i,s),bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},bt("invalid",i);break;case"textarea":Zp(i,s),bt("invalid",i)}If(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ja(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ja(i.textContent,a,t),r=["children",""+a]):ua.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&bt("scroll",i)}switch(n){case"input":Xa(i),Kp(i,s,!0);break;case"textarea":Xa(i),Qp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=pu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=qg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Oi]=e,t[xa]=i,g_(t,e,!1,!1),e.stateNode=t;e:{switch(o=Nf(n,i),n){case"dialog":bt("cancel",t),bt("close",t),r=i;break;case"iframe":case"object":case"embed":bt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Yo.length;r++)bt(Yo[r],t);r=i;break;case"source":bt("error",t),r=i;break;case"img":case"image":case"link":bt("error",t),bt("load",t),r=i;break;case"details":bt("toggle",t),r=i;break;case"input":$p(t,i),r=Rf(t,i),bt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ot({},i,{value:void 0}),bt("invalid",t);break;case"textarea":Zp(t,i),r=Pf(t,i),bt("invalid",t);break;default:r=i}If(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Kg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Yg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ca(t,l):typeof l=="number"&&ca(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ua.hasOwnProperty(s)?l!=null&&s==="onScroll"&&bt("scroll",t):l!=null&&hh(t,s,l,o))}switch(n){case"input":Xa(t),Kp(t,i,!1);break;case"textarea":Xa(t),Qp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Br(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Ys(t,!!i.multiple,s,!1):i.defaultValue!=null&&Ys(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=pu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return fn(e),null;case 6:if(t&&e.stateNode!=null)__(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ve(166));if(n=rs(Ma.current),rs(Hi.current),el(e)){if(i=e.stateNode,n=e.memoizedProps,i[Oi]=e,(s=i.nodeValue!==n)&&(t=Qn,t!==null))switch(t.tag){case 3:ja(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ja(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Oi]=e,e.stateNode=i}return fn(e),null;case 13:if(Ct(Dt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Lt&&Kn!==null&&e.mode&1&&!(e.flags&128))Fv(),io(),e.flags|=98560,s=!1;else if(s=el(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ve(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ve(317));s[Oi]=e}else io(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;fn(e),s=!1}else Si!==null&&(hd(Si),Si=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Dt.current&1?qt===0&&(qt=3):Kh())),e.updateQueue!==null&&(e.flags|=4),fn(e),null);case 4:return so(),sd(t,e),t===null&&va(e.stateNode.containerInfo),fn(e),null;case 10:return Ih(e.type._context),fn(e),null;case 17:return Fn(e.type)&&mu(),fn(e),null;case 19:if(Ct(Dt),s=e.memoizedState,s===null)return fn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Po(s,!1);else{if(qt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=yu(t),o!==null){for(e.flags|=128,Po(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return At(Dt,Dt.current&1|2),e.child}t=t.sibling}s.tail!==null&&kt()>ao&&(e.flags|=128,i=!0,Po(s,!1),e.lanes=4194304)}else{if(!i)if(t=yu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Po(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Lt)return fn(e),null}else 2*kt()-s.renderingStartTime>ao&&n!==1073741824&&(e.flags|=128,i=!0,Po(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=kt(),e.sibling=null,n=Dt.current,At(Dt,i?n&1|2:n&1),e):(fn(e),null);case 22:case 23:return $h(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Wn&1073741824&&(fn(e),e.subtreeFlags&6&&(e.flags|=8192)):fn(e),null;case 24:return null;case 25:return null}throw Error(ve(156,e.tag))}function kM(t,e){switch(bh(e),e.tag){case 1:return Fn(e.type)&&mu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return so(),Ct(Un),Ct(gn),Oh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Fh(e),null;case 13:if(Ct(Dt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ve(340));io()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ct(Dt),null;case 4:return so(),null;case 10:return Ih(e.type._context),null;case 22:case 23:return $h(),null;case 24:return null;default:return null}}var il=!1,pn=!1,zM=typeof WeakSet=="function"?WeakSet:Set,Fe=null;function Ws(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Bt(t,e,i)}else n.current=null}function od(t,e,n){try{n()}catch(i){Bt(t,e,i)}}var zm=!1;function HM(t,e){if(Vf=fu,t=Ev(),Ah(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,c=0,p=t,d=null;t:for(;;){for(var h;p!==n||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(l=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(h=p.firstChild)!==null;)d=p,p=h;for(;;){if(p===t)break t;if(d===n&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(h=p.nextSibling)!==null)break;p=d,d=p.parentNode}p=h}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Wf={focusedElem:t,selectionRange:n},fu=!1,Fe=e;Fe!==null;)if(e=Fe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Fe=t;else for(;Fe!==null;){e=Fe;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var M=_.memoizedProps,v=_.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:_i(e.type,M),v);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ve(163))}}catch(y){Bt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Fe=t;break}Fe=e.return}return _=zm,zm=!1,_}function ra(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&od(e,n,s)}r=r.next}while(r!==i)}}function Yu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ad(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function x_(t){var e=t.alternate;e!==null&&(t.alternate=null,x_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Oi],delete e[xa],delete e[Yf],delete e[EM],delete e[wM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function S_(t){return t.tag===5||t.tag===3||t.tag===4}function Hm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||S_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ld(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=pu));else if(i!==4&&(t=t.child,t!==null))for(ld(t,e,n),t=t.sibling;t!==null;)ld(t,e,n),t=t.sibling}function ud(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(ud(t,e,n),t=t.sibling;t!==null;)ud(t,e,n),t=t.sibling}var tn=null,xi=!1;function hr(t,e,n){for(n=n.child;n!==null;)M_(t,e,n),n=n.sibling}function M_(t,e,n){if(zi&&typeof zi.onCommitFiberUnmount=="function")try{zi.onCommitFiberUnmount(ku,n)}catch{}switch(n.tag){case 5:pn||Ws(n,e);case 6:var i=tn,r=xi;tn=null,hr(t,e,n),tn=i,xi=r,tn!==null&&(xi?(t=tn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):tn.removeChild(n.stateNode));break;case 18:tn!==null&&(xi?(t=tn,n=n.stateNode,t.nodeType===8?Tc(t.parentNode,n):t.nodeType===1&&Tc(t,n),pa(t)):Tc(tn,n.stateNode));break;case 4:i=tn,r=xi,tn=n.stateNode.containerInfo,xi=!0,hr(t,e,n),tn=i,xi=r;break;case 0:case 11:case 14:case 15:if(!pn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&od(n,e,o),r=r.next}while(r!==i)}hr(t,e,n);break;case 1:if(!pn&&(Ws(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Bt(n,e,a)}hr(t,e,n);break;case 21:hr(t,e,n);break;case 22:n.mode&1?(pn=(i=pn)||n.memoizedState!==null,hr(t,e,n),pn=i):hr(t,e,n);break;default:hr(t,e,n)}}function Gm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new zM),e.forEach(function(i){var r=ZM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function pi(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:tn=a.stateNode,xi=!1;break e;case 3:tn=a.stateNode.containerInfo,xi=!0;break e;case 4:tn=a.stateNode.containerInfo,xi=!0;break e}a=a.return}if(tn===null)throw Error(ve(160));M_(s,o,r),tn=null,xi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Bt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)y_(e,t),e=e.sibling}function y_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(pi(e,t),Ci(t),i&4){try{ra(3,t,t.return),Yu(3,t)}catch(M){Bt(t,t.return,M)}try{ra(5,t,t.return)}catch(M){Bt(t,t.return,M)}}break;case 1:pi(e,t),Ci(t),i&512&&n!==null&&Ws(n,n.return);break;case 5:if(pi(e,t),Ci(t),i&512&&n!==null&&Ws(n,n.return),t.flags&32){var r=t.stateNode;try{ca(r,"")}catch(M){Bt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Wg(r,s),Nf(a,o);var u=Nf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],p=l[o+1];c==="style"?Kg(r,p):c==="dangerouslySetInnerHTML"?Yg(r,p):c==="children"?ca(r,p):hh(r,c,p,u)}switch(a){case"input":bf(r,s);break;case"textarea":Xg(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var h=s.value;h!=null?Ys(r,!!s.multiple,h,!1):d!==!!s.multiple&&(s.defaultValue!=null?Ys(r,!!s.multiple,s.defaultValue,!0):Ys(r,!!s.multiple,s.multiple?[]:"",!1))}r[xa]=s}catch(M){Bt(t,t.return,M)}}break;case 6:if(pi(e,t),Ci(t),i&4){if(t.stateNode===null)throw Error(ve(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){Bt(t,t.return,M)}}break;case 3:if(pi(e,t),Ci(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{pa(e.containerInfo)}catch(M){Bt(t,t.return,M)}break;case 4:pi(e,t),Ci(t);break;case 13:pi(e,t),Ci(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(qh=kt())),i&4&&Gm(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(pn=(u=pn)||c,pi(e,t),pn=u):pi(e,t),Ci(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(Fe=t,c=t.child;c!==null;){for(p=Fe=c;Fe!==null;){switch(d=Fe,h=d.child,d.tag){case 0:case 11:case 14:case 15:ra(4,d,d.return);break;case 1:Ws(d,d.return);var _=d.stateNode;if(typeof _.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(M){Bt(i,n,M)}}break;case 5:Ws(d,d.return);break;case 22:if(d.memoizedState!==null){Wm(p);continue}}h!==null?(h.return=d,Fe=h):Wm(p)}c=c.sibling}e:for(c=null,p=t;;){if(p.tag===5){if(c===null){c=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,l=p.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=$g("display",o))}catch(M){Bt(t,t.return,M)}}}else if(p.tag===6){if(c===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(M){Bt(t,t.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;c===p&&(c=null),p=p.return}c===p&&(c=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:pi(e,t),Ci(t),i&4&&Gm(t);break;case 21:break;default:pi(e,t),Ci(t)}}function Ci(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(S_(n)){var i=n;break e}n=n.return}throw Error(ve(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ca(r,""),i.flags&=-33);var s=Hm(t);ud(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Hm(t);ld(t,a,o);break;default:throw Error(ve(161))}}catch(l){Bt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function GM(t,e,n){Fe=t,E_(t)}function E_(t,e,n){for(var i=(t.mode&1)!==0;Fe!==null;){var r=Fe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||il;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||pn;a=il;var u=pn;if(il=o,(pn=l)&&!u)for(Fe=r;Fe!==null;)o=Fe,l=o.child,o.tag===22&&o.memoizedState!==null?Xm(r):l!==null?(l.return=o,Fe=l):Xm(r);for(;s!==null;)Fe=s,E_(s),s=s.sibling;Fe=r,il=a,pn=u}Vm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Fe=s):Vm(t)}}function Vm(t){for(;Fe!==null;){var e=Fe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:pn||Yu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!pn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:_i(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Rm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Rm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var p=c.dehydrated;p!==null&&pa(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ve(163))}pn||e.flags&512&&ad(e)}catch(d){Bt(e,e.return,d)}}if(e===t){Fe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function Wm(t){for(;Fe!==null;){var e=Fe;if(e===t){Fe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function Xm(t){for(;Fe!==null;){var e=Fe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Yu(4,e)}catch(l){Bt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Bt(e,r,l)}}var s=e.return;try{ad(e)}catch(l){Bt(e,s,l)}break;case 5:var o=e.return;try{ad(e)}catch(l){Bt(e,o,l)}}}catch(l){Bt(e,e.return,l)}if(e===t){Fe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Fe=a;break}Fe=e.return}}var VM=Math.ceil,Tu=fr.ReactCurrentDispatcher,Wh=fr.ReactCurrentOwner,li=fr.ReactCurrentBatchConfig,ht=0,jt=null,Wt=null,sn=0,Wn=0,Xs=Vr(0),qt=0,Ta=null,ds=0,$u=0,Xh=0,sa=null,In=null,qh=0,ao=1/0,Qi=null,Au=!1,cd=null,Ur=null,rl=!1,Ar=null,Ru=0,oa=0,fd=null,ql=-1,Yl=0;function wn(){return ht&6?kt():ql!==-1?ql:ql=kt()}function Fr(t){return t.mode&1?ht&2&&sn!==0?sn&-sn:AM.transition!==null?(Yl===0&&(Yl=av()),Yl):(t=xt,t!==0||(t=window.event,t=t===void 0?16:pv(t.type)),t):1}function Ai(t,e,n,i){if(50<oa)throw oa=0,fd=null,Error(ve(185));Ua(t,n,i),(!(ht&2)||t!==jt)&&(t===jt&&(!(ht&2)&&($u|=n),qt===4&&Er(t,sn)),On(t,i),n===1&&ht===0&&!(e.mode&1)&&(ao=kt()+500,Wu&&Wr()))}function On(t,e){var n=t.callbackNode;AS(t,e);var i=cu(t,t===jt?sn:0);if(i===0)n!==null&&em(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&em(n),e===1)t.tag===0?TM(qm.bind(null,t)):Nv(qm.bind(null,t)),MM(function(){!(ht&6)&&Wr()}),n=null;else{switch(lv(i)){case 1:n=_h;break;case 4:n=sv;break;case 16:n=uu;break;case 536870912:n=ov;break;default:n=uu}n=L_(n,w_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function w_(t,e){if(ql=-1,Yl=0,ht&6)throw Error(ve(327));var n=t.callbackNode;if(Js()&&t.callbackNode!==n)return null;var i=cu(t,t===jt?sn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=bu(t,i);else{e=i;var r=ht;ht|=2;var s=A_();(jt!==t||sn!==e)&&(Qi=null,ao=kt()+500,ss(t,e));do try{qM();break}catch(a){T_(t,a)}while(!0);Lh(),Tu.current=s,ht=r,Wt!==null?e=0:(jt=null,sn=0,e=qt)}if(e!==0){if(e===2&&(r=Bf(t),r!==0&&(i=r,e=dd(t,r))),e===1)throw n=Ta,ss(t,0),Er(t,i),On(t,kt()),n;if(e===6)Er(t,i);else{if(r=t.current.alternate,!(i&30)&&!WM(r)&&(e=bu(t,i),e===2&&(s=Bf(t),s!==0&&(i=s,e=dd(t,s))),e===1))throw n=Ta,ss(t,0),Er(t,i),On(t,kt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ve(345));case 2:ts(t,In,Qi);break;case 3:if(Er(t,i),(i&130023424)===i&&(e=qh+500-kt(),10<e)){if(cu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){wn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=qf(ts.bind(null,t,In,Qi),e);break}ts(t,In,Qi);break;case 4:if(Er(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Ti(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*VM(i/1960))-i,10<i){t.timeoutHandle=qf(ts.bind(null,t,In,Qi),i);break}ts(t,In,Qi);break;case 5:ts(t,In,Qi);break;default:throw Error(ve(329))}}}return On(t,kt()),t.callbackNode===n?w_.bind(null,t):null}function dd(t,e){var n=sa;return t.current.memoizedState.isDehydrated&&(ss(t,e).flags|=256),t=bu(t,e),t!==2&&(e=In,In=n,e!==null&&hd(e)),t}function hd(t){In===null?In=t:In.push.apply(In,t)}function WM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Ri(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Er(t,e){for(e&=~Xh,e&=~$u,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Ti(e),i=1<<n;t[n]=-1,e&=~i}}function qm(t){if(ht&6)throw Error(ve(327));Js();var e=cu(t,0);if(!(e&1))return On(t,kt()),null;var n=bu(t,e);if(t.tag!==0&&n===2){var i=Bf(t);i!==0&&(e=i,n=dd(t,i))}if(n===1)throw n=Ta,ss(t,0),Er(t,e),On(t,kt()),n;if(n===6)throw Error(ve(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ts(t,In,Qi),On(t,kt()),null}function Yh(t,e){var n=ht;ht|=1;try{return t(e)}finally{ht=n,ht===0&&(ao=kt()+500,Wu&&Wr())}}function hs(t){Ar!==null&&Ar.tag===0&&!(ht&6)&&Js();var e=ht;ht|=1;var n=li.transition,i=xt;try{if(li.transition=null,xt=1,t)return t()}finally{xt=i,li.transition=n,ht=e,!(ht&6)&&Wr()}}function $h(){Wn=Xs.current,Ct(Xs)}function ss(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,SM(n)),Wt!==null)for(n=Wt.return;n!==null;){var i=n;switch(bh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&mu();break;case 3:so(),Ct(Un),Ct(gn),Oh();break;case 5:Fh(i);break;case 4:so();break;case 13:Ct(Dt);break;case 19:Ct(Dt);break;case 10:Ih(i.type._context);break;case 22:case 23:$h()}n=n.return}if(jt=t,Wt=t=Or(t.current,null),sn=Wn=e,qt=0,Ta=null,Xh=$u=ds=0,In=sa=null,is!==null){for(e=0;e<is.length;e++)if(n=is[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}is=null}return t}function T_(t,e){do{var n=Wt;try{if(Lh(),Vl.current=wu,Eu){for(var i=Ft.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Eu=!1}if(fs=0,Jt=Xt=Ft=null,ia=!1,ya=0,Wh.current=null,n===null||n.return===null){qt=1,Ta=e,Wt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=sn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,p=c.tag;if(!(c.mode&1)&&(p===0||p===11||p===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var h=Nm(o);if(h!==null){h.flags&=-257,Dm(h,o,a,s,e),h.mode&1&&Im(s,u,e),e=h,l=u;var _=e.updateQueue;if(_===null){var M=new Set;M.add(l),e.updateQueue=M}else _.add(l);break e}else{if(!(e&1)){Im(s,u,e),Kh();break e}l=Error(ve(426))}}else if(Lt&&a.mode&1){var v=Nm(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Dm(v,o,a,s,e),Ch(oo(l,a));break e}}s=l=oo(l,a),qt!==4&&(qt=2),sa===null?sa=[s]:sa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=l_(s,l,e);Am(s,f);break e;case 1:a=l;var m=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Ur===null||!Ur.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=u_(s,a,e);Am(s,y);break e}}s=s.return}while(s!==null)}b_(n)}catch(R){e=R,Wt===n&&n!==null&&(Wt=n=n.return);continue}break}while(!0)}function A_(){var t=Tu.current;return Tu.current=wu,t===null?wu:t}function Kh(){(qt===0||qt===3||qt===2)&&(qt=4),jt===null||!(ds&268435455)&&!($u&268435455)||Er(jt,sn)}function bu(t,e){var n=ht;ht|=2;var i=A_();(jt!==t||sn!==e)&&(Qi=null,ss(t,e));do try{XM();break}catch(r){T_(t,r)}while(!0);if(Lh(),ht=n,Tu.current=i,Wt!==null)throw Error(ve(261));return jt=null,sn=0,qt}function XM(){for(;Wt!==null;)R_(Wt)}function qM(){for(;Wt!==null&&!vS();)R_(Wt)}function R_(t){var e=P_(t.alternate,t,Wn);t.memoizedProps=t.pendingProps,e===null?b_(t):Wt=e,Wh.current=null}function b_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=kM(n,e),n!==null){n.flags&=32767,Wt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{qt=6,Wt=null;return}}else if(n=BM(n,e,Wn),n!==null){Wt=n;return}if(e=e.sibling,e!==null){Wt=e;return}Wt=e=t}while(e!==null);qt===0&&(qt=5)}function ts(t,e,n){var i=xt,r=li.transition;try{li.transition=null,xt=1,YM(t,e,n,i)}finally{li.transition=r,xt=i}return null}function YM(t,e,n,i){do Js();while(Ar!==null);if(ht&6)throw Error(ve(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ve(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(RS(t,s),t===jt&&(Wt=jt=null,sn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||rl||(rl=!0,L_(uu,function(){return Js(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=li.transition,li.transition=null;var o=xt;xt=1;var a=ht;ht|=4,Wh.current=null,HM(t,n),y_(n,t),hM(Wf),fu=!!Vf,Wf=Vf=null,t.current=n,GM(n),_S(),ht=a,xt=o,li.transition=s}else t.current=n;if(rl&&(rl=!1,Ar=t,Ru=r),s=t.pendingLanes,s===0&&(Ur=null),MS(n.stateNode),On(t,kt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Au)throw Au=!1,t=cd,cd=null,t;return Ru&1&&t.tag!==0&&Js(),s=t.pendingLanes,s&1?t===fd?oa++:(oa=0,fd=t):oa=0,Wr(),null}function Js(){if(Ar!==null){var t=lv(Ru),e=li.transition,n=xt;try{if(li.transition=null,xt=16>t?16:t,Ar===null)var i=!1;else{if(t=Ar,Ar=null,Ru=0,ht&6)throw Error(ve(331));var r=ht;for(ht|=4,Fe=t.current;Fe!==null;){var s=Fe,o=s.child;if(Fe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Fe=u;Fe!==null;){var c=Fe;switch(c.tag){case 0:case 11:case 15:ra(8,c,s)}var p=c.child;if(p!==null)p.return=c,Fe=p;else for(;Fe!==null;){c=Fe;var d=c.sibling,h=c.return;if(x_(c),c===u){Fe=null;break}if(d!==null){d.return=h,Fe=d;break}Fe=h}}}var _=s.alternate;if(_!==null){var M=_.child;if(M!==null){_.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Fe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Fe=o;else e:for(;Fe!==null;){if(s=Fe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:ra(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Fe=f;break e}Fe=s.return}}var m=t.current;for(Fe=m;Fe!==null;){o=Fe;var S=o.child;if(o.subtreeFlags&2064&&S!==null)S.return=o,Fe=S;else e:for(o=m;Fe!==null;){if(a=Fe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Yu(9,a)}}catch(R){Bt(a,a.return,R)}if(a===o){Fe=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Fe=y;break e}Fe=a.return}}if(ht=r,Wr(),zi&&typeof zi.onPostCommitFiberRoot=="function")try{zi.onPostCommitFiberRoot(ku,t)}catch{}i=!0}return i}finally{xt=n,li.transition=e}}return!1}function Ym(t,e,n){e=oo(n,e),e=l_(t,e,1),t=Dr(t,e,1),e=wn(),t!==null&&(Ua(t,1,e),On(t,e))}function Bt(t,e,n){if(t.tag===3)Ym(t,t,n);else for(;e!==null;){if(e.tag===3){Ym(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ur===null||!Ur.has(i))){t=oo(n,t),t=u_(e,t,1),e=Dr(e,t,1),t=wn(),e!==null&&(Ua(e,1,t),On(e,t));break}}e=e.return}}function $M(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=wn(),t.pingedLanes|=t.suspendedLanes&n,jt===t&&(sn&n)===n&&(qt===4||qt===3&&(sn&130023424)===sn&&500>kt()-qh?ss(t,0):Xh|=n),On(t,e)}function C_(t,e){e===0&&(t.mode&1?(e=$a,$a<<=1,!($a&130023424)&&($a=4194304)):e=1);var n=wn();t=ur(t,e),t!==null&&(Ua(t,e,n),On(t,n))}function KM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),C_(t,n)}function ZM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ve(314))}i!==null&&i.delete(e),C_(t,n)}var P_;P_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Un.current)Nn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Nn=!1,OM(t,e,n);Nn=!!(t.flags&131072)}else Nn=!1,Lt&&e.flags&1048576&&Dv(e,_u,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Xl(t,e),t=e.pendingProps;var r=no(e,gn.current);Qs(e,n),r=kh(null,e,i,t,r,n);var s=zh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Fn(i)?(s=!0,gu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Dh(e),r.updater=qu,e.stateNode=r,r._reactInternals=e,jf(e,i,t,n),e=nd(null,e,i,!0,s,n)):(e.tag=0,Lt&&s&&Rh(e),yn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Xl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=JM(i),t=_i(i,t),r){case 0:e=td(null,e,i,t,n);break e;case 1:e=Om(null,e,i,t,n);break e;case 11:e=Um(null,e,i,t,n);break e;case 14:e=Fm(null,e,i,_i(i.type,t),n);break e}throw Error(ve(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),td(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),Om(t,e,i,r,n);case 3:e:{if(h_(e),t===null)throw Error(ve(387));i=e.pendingProps,s=e.memoizedState,r=s.element,zv(t,e),Mu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=oo(Error(ve(423)),e),e=Bm(t,e,i,n,r);break e}else if(i!==r){r=oo(Error(ve(424)),e),e=Bm(t,e,i,n,r);break e}else for(Kn=Nr(e.stateNode.containerInfo.firstChild),Qn=e,Lt=!0,Si=null,n=Bv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(io(),i===r){e=cr(t,e,n);break e}yn(t,e,i,n)}e=e.child}return e;case 5:return Hv(e),t===null&&Zf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Xf(i,r)?o=null:s!==null&&Xf(i,s)&&(e.flags|=32),d_(t,e),yn(t,e,o,n),e.child;case 6:return t===null&&Zf(e),null;case 13:return p_(t,e,n);case 4:return Uh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ro(e,null,i,n):yn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),Um(t,e,i,r,n);case 7:return yn(t,e,e.pendingProps,n),e.child;case 8:return yn(t,e,e.pendingProps.children,n),e.child;case 12:return yn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,At(xu,i._currentValue),i._currentValue=o,s!==null)if(Ri(s.value,o)){if(s.children===r.children&&!Un.current){e=cr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ir(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Qf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(ve(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Qf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}yn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Qs(e,n),r=ui(r),i=i(r),e.flags|=1,yn(t,e,i,n),e.child;case 14:return i=e.type,r=_i(i,e.pendingProps),r=_i(i.type,r),Fm(t,e,i,r,n);case 15:return c_(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:_i(i,r),Xl(t,e),e.tag=1,Fn(i)?(t=!0,gu(e)):t=!1,Qs(e,n),a_(e,i,r),jf(e,i,r,n),nd(null,e,i,!0,t,n);case 19:return m_(t,e,n);case 22:return f_(t,e,n)}throw Error(ve(156,e.tag))};function L_(t,e){return rv(t,e)}function QM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(t,e,n,i){return new QM(t,e,n,i)}function Zh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function JM(t){if(typeof t=="function")return Zh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===mh)return 11;if(t===gh)return 14}return 2}function Or(t,e){var n=t.alternate;return n===null?(n=ai(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function $l(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Zh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Us:return os(n.children,r,s,e);case ph:o=8,r|=8;break;case Ef:return t=ai(12,n,e,r|2),t.elementType=Ef,t.lanes=s,t;case wf:return t=ai(13,n,e,r),t.elementType=wf,t.lanes=s,t;case Tf:return t=ai(19,n,e,r),t.elementType=Tf,t.lanes=s,t;case Hg:return Ku(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case kg:o=10;break e;case zg:o=9;break e;case mh:o=11;break e;case gh:o=14;break e;case xr:o=16,i=null;break e}throw Error(ve(130,t==null?t:typeof t,""))}return e=ai(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function os(t,e,n,i){return t=ai(7,t,i,e),t.lanes=n,t}function Ku(t,e,n,i){return t=ai(22,t,i,e),t.elementType=Hg,t.lanes=n,t.stateNode={isHidden:!1},t}function Nc(t,e,n){return t=ai(6,t,null,e),t.lanes=n,t}function Dc(t,e,n){return e=ai(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function jM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=pc(0),this.expirationTimes=pc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Qh(t,e,n,i,r,s,o,a,l){return t=new jM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ai(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dh(s),t}function ey(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ds,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function I_(t){if(!t)return kr;t=t._reactInternals;e:{if(vs(t)!==t||t.tag!==1)throw Error(ve(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ve(171))}if(t.tag===1){var n=t.type;if(Fn(n))return Iv(t,n,e)}return e}function N_(t,e,n,i,r,s,o,a,l){return t=Qh(n,i,!0,t,r,s,o,a,l),t.context=I_(null),n=t.current,i=wn(),r=Fr(n),s=ir(i,r),s.callback=e??null,Dr(n,s,r),t.current.lanes=r,Ua(t,r,i),On(t,i),t}function Zu(t,e,n,i){var r=e.current,s=wn(),o=Fr(r);return n=I_(n),e.context===null?e.context=n:e.pendingContext=n,e=ir(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Dr(r,e,o),t!==null&&(Ai(t,r,o,s),Gl(t,r,o)),o}function Cu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function $m(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Jh(t,e){$m(t,e),(t=t.alternate)&&$m(t,e)}function ty(){return null}var D_=typeof reportError=="function"?reportError:function(t){console.error(t)};function jh(t){this._internalRoot=t}Qu.prototype.render=jh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ve(409));Zu(t,e,null,null)};Qu.prototype.unmount=jh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;hs(function(){Zu(null,t,null,null)}),e[lr]=null}};function Qu(t){this._internalRoot=t}Qu.prototype.unstable_scheduleHydration=function(t){if(t){var e=fv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<yr.length&&e!==0&&e<yr[n].priority;n++);yr.splice(n,0,t),n===0&&hv(t)}};function ep(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ju(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Km(){}function ny(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Cu(o);s.call(u)}}var o=N_(e,i,t,0,null,!1,!1,"",Km);return t._reactRootContainer=o,t[lr]=o.current,va(t.nodeType===8?t.parentNode:t),hs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Cu(l);a.call(u)}}var l=Qh(t,0,!1,null,null,!1,!1,"",Km);return t._reactRootContainer=l,t[lr]=l.current,va(t.nodeType===8?t.parentNode:t),hs(function(){Zu(e,l,n,i)}),l}function ju(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Cu(o);a.call(l)}}Zu(e,o,t,r)}else o=ny(n,e,t,r,i);return Cu(o)}uv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=qo(e.pendingLanes);n!==0&&(xh(e,n|1),On(e,kt()),!(ht&6)&&(ao=kt()+500,Wr()))}break;case 13:hs(function(){var i=ur(t,1);if(i!==null){var r=wn();Ai(i,t,1,r)}}),Jh(t,1)}};Sh=function(t){if(t.tag===13){var e=ur(t,134217728);if(e!==null){var n=wn();Ai(e,t,134217728,n)}Jh(t,134217728)}};cv=function(t){if(t.tag===13){var e=Fr(t),n=ur(t,e);if(n!==null){var i=wn();Ai(n,t,e,i)}Jh(t,e)}};fv=function(){return xt};dv=function(t,e){var n=xt;try{return xt=t,e()}finally{xt=n}};Uf=function(t,e,n){switch(e){case"input":if(bf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Vu(i);if(!r)throw Error(ve(90));Vg(i),bf(i,r)}}}break;case"textarea":Xg(t,n);break;case"select":e=n.value,e!=null&&Ys(t,!!n.multiple,e,!1)}};Jg=Yh;jg=hs;var iy={usingClientEntryPoint:!1,Events:[Oa,ks,Vu,Zg,Qg,Yh]},Lo={findFiberByHostInstance:ns,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ry={bundleType:Lo.bundleType,version:Lo.version,rendererPackageName:Lo.rendererPackageName,rendererConfig:Lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=nv(t),t===null?null:t.stateNode},findFiberByHostInstance:Lo.findFiberByHostInstance||ty,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sl.isDisabled&&sl.supportsFiber)try{ku=sl.inject(ry),zi=sl}catch{}}jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=iy;jn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ep(e))throw Error(ve(200));return ey(t,e,null,n)};jn.createRoot=function(t,e){if(!ep(t))throw Error(ve(299));var n=!1,i="",r=D_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Qh(t,1,!1,null,null,n,!1,i,r),t[lr]=e.current,va(t.nodeType===8?t.parentNode:t),new jh(e)};jn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ve(188)):(t=Object.keys(t).join(","),Error(ve(268,t)));return t=nv(e),t=t===null?null:t.stateNode,t};jn.flushSync=function(t){return hs(t)};jn.hydrate=function(t,e,n){if(!Ju(e))throw Error(ve(200));return ju(null,t,e,!0,n)};jn.hydrateRoot=function(t,e,n){if(!ep(t))throw Error(ve(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=D_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=N_(e,null,t,1,n??null,r,!1,s,o),t[lr]=e.current,va(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Qu(e)};jn.render=function(t,e,n){if(!Ju(e))throw Error(ve(200));return ju(null,t,e,!1,n)};jn.unmountComponentAtNode=function(t){if(!Ju(t))throw Error(ve(40));return t._reactRootContainer?(hs(function(){ju(null,null,t,!1,function(){t._reactRootContainer=null,t[lr]=null})}),!0):!1};jn.unstable_batchedUpdates=Yh;jn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Ju(n))throw Error(ve(200));if(t==null||t._reactInternals===void 0)throw Error(ve(38));return ju(t,e,n,!1,i)};jn.version="18.3.1-next-f1338f8080-20240426";function U_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(U_)}catch(t){console.error(t)}}U_(),Ug.exports=jn;var sy=Ug.exports,F_,Zm=sy;F_=Zm.createRoot,Zm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const tp="187",oy=0,Qm=1,ay=2,Kl=1,O_=2,$o=3,ps=0,Bn=1,Mi=2,as=0,aa=1,pd=2,Jm=3,jm=4,ly=5,Ns=100,uy=101,cy=102,fy=103,dy=104,hy=200,py=201,my=202,gy=203,B_=204,k_=205,vy=206,_y=207,xy=208,Sy=209,My=210,yy=211,Ey=212,wy=213,Ty=214,md=0,gd=1,vd=2,Aa=3,_d=4,xd=5,Sd=6,Md=7,ec=0,Ay=1,Ry=2,rr=0,np=1,ip=2,rp=3,tc=4,sp=5,op=6,ap=7,z_=300,lo=301,Ra=302,Uc=303,Fc=304,ba=1e3,nr=1001,yd=1002,rn=1003,by=1004,ol=1005,Dn=1006,Oc=1007,Rr=1008,$n=1009,H_=1010,G_=1011,Ca=1012,lp=1013,Gi=1014,Ei=1015,Tn=1016,up=1017,cp=1018,uo=1020,V_=35902,W_=35899,X_=1021,q_=1022,ki=1023,zr=1026,br=1027,fp=1028,dp=1029,ms=1030,hp=1031,pp=1033,Zl=33776,Ql=33777,Jl=33778,jl=33779,Ed=35840,wd=35841,Td=35842,Ad=35843,Rd=36196,bd=37492,Cd=37496,Pd=37488,Ld=37489,Pu=37490,Id=37491,Nd=37808,Dd=37809,Ud=37810,Fd=37811,Od=37812,Bd=37813,kd=37814,zd=37815,Hd=37816,Gd=37817,Vd=37818,Wd=37819,Xd=37820,qd=37821,Yd=36492,$d=36494,Kd=36495,Zd=36283,Qd=36284,Lu=36285,Jd=36286,Cy=3200,co=0,Py=1,wr="",qn="srgb",Iu="srgb-linear",Nu="linear",_t="srgb",Bc=7680,Ly=519,Iy=512,Ny=513,Dy=514,Y_=515,Uy=516,Fy=517,$_=518,K_=519,Oy=35044,e0="300 es",wi=2e3,Pa=2001;function By(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Du(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ky(){const t=Du("canvas");return t.style.display="block",t}const t0={};function n0(...t){const e="THREE."+t.shift();console.log(e,...t)}function Z_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Je(...t){t=Z_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function mt(...t){t=Z_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function eu(...t){const e=t.join(" ");e in t0||(t0[e]=!0,Je(...t))}function zy(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Hy={[md]:md,[vd]:Sd,[_d]:_d,[Aa]:xd,[gd]:gd,[Sd]:vd,[Md]:Md,[xd]:Aa};class _s{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kc=Math.PI/180,jd=180/Math.PI;function ka(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[t&255]+dn[t>>8&255]+dn[t>>16&255]+dn[t>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ft(t,e,n){return Math.max(e,Math.min(n,t))}function Gy(t,e){return(t%e+e)%e}function zc(t,e,n){return(1-n)*t+n*e}function Vy(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function mp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wy(t,e){if(e.constructor===Float32Array)return t;const n=mp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Xy(t,e){if(e.constructor===Float32Array)return t;const n=mp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Lp=class Lp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lp.prototype.isVector2=!0;let Ve=Lp;class xo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],p=i[r+3],d=s[o+0],h=s[o+1],_=s[o+2],M=s[o+3];if(p!==M||l!==d||u!==h||c!==_){let v=l*d+u*h+c*_+p*M;v<0&&(d=-d,h=-h,_=-_,M=-M,v=-v);let f=1-a;if(v<.9995){const m=Math.acos(v),S=Math.sin(m);f=Math.sin(f*m)/S,a=Math.sin(a*m)/S,l=l*f+d*a,u=u*f+h*a,c=c*f+_*a,p=p*f+M*a}else{l=l*f+d*a,u=u*f+h*a,c=c*f+_*a,p=p*f+M*a;const m=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=m,u*=m,c*=m,p*=m}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],p=s[o],d=s[o+1],h=s[o+2],_=s[o+3];return e[n]=a*_+c*p+l*h-u*d,e[n+1]=l*_+c*d+u*p-a*h,e[n+2]=u*_+c*h+a*d-l*p,e[n+3]=c*_-a*p-l*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),p=a(s/2),d=l(i/2),h=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*c*p+u*h*_,this._y=u*h*p-d*c*_,this._z=u*c*_+d*h*p,this._w=u*c*p-d*h*_;break;case"YXZ":this._x=d*c*p+u*h*_,this._y=u*h*p-d*c*_,this._z=u*c*_-d*h*p,this._w=u*c*p+d*h*_;break;case"ZXY":this._x=d*c*p-u*h*_,this._y=u*h*p+d*c*_,this._z=u*c*_+d*h*p,this._w=u*c*p-d*h*_;break;case"ZYX":this._x=d*c*p-u*h*_,this._y=u*h*p+d*c*_,this._z=u*c*_-d*h*p,this._w=u*c*p+d*h*_;break;case"YZX":this._x=d*c*p+u*h*_,this._y=u*h*p+d*c*_,this._z=u*c*_-d*h*p,this._w=u*c*p-d*h*_;break;case"XZY":this._x=d*c*p-u*h*_,this._y=u*h*p-d*c*_,this._z=u*c*_+d*h*p,this._w=u*c*p+d*h*_;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],p=n[10],d=i+a+p;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-l)*h,this._y=(s-u)*h,this._z=(o-r)*h}else if(i>a&&i>p){const h=2*Math.sqrt(1+i-a-p);this._w=(c-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+u)/h}else if(a>p){const h=2*Math.sqrt(1+a-i-p);this._w=(s-u)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+c)/h}else{const h=2*Math.sqrt(1+p-i-a);this._w=(o-r)/h,this._x=(s+u)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ip=class Ip{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(i0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(i0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*n-s*r),p=2*(s*i-o*n);return this.x=n+l*u+o*p-a*c,this.y=i+l*c+a*u-s*p,this.z=r+l*p+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hc.copy(this).projectOnVector(e),this.sub(Hc)}reflect(e){return this.sub(Hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ip.prototype.isVector3=!0;let Y=Ip;const Hc=new Y,i0=new xo,Np=class Np{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],p=i[7],d=i[2],h=i[5],_=i[8],M=r[0],v=r[3],f=r[6],m=r[1],S=r[4],y=r[7],R=r[2],A=r[5],g=r[8];return s[0]=o*M+a*m+l*R,s[3]=o*v+a*S+l*A,s[6]=o*f+a*y+l*g,s[1]=u*M+c*m+p*R,s[4]=u*v+c*S+p*A,s[7]=u*f+c*y+p*g,s[2]=d*M+h*m+_*R,s[5]=d*v+h*S+_*A,s[8]=d*f+h*y+_*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return n*o*c-n*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],p=c*o-a*u,d=a*l-c*s,h=u*s-o*l,_=n*p+i*d+r*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=p*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=d*M,e[4]=(c*n-r*l)*M,e[5]=(r*s-a*n)*M,e[6]=h*M,e[7]=(i*l-u*n)*M,e[8]=(o*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return eu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,n)),this}rotate(e){return eu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,n){return eu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Np.prototype.isMatrix3=!0;let je=Np;const Gc=new je,r0=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),s0=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qy(){const t={enabled:!0,workingColorSpace:Iu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=js(r.r),r.g=js(r.g),r.b=js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wr?Nu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Iu]:{primaries:e,whitePoint:i,transfer:Nu,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:r0,fromXYZ:s0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),t}const ct=qy();function sr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function js(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ss;class Yy{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ss===void 0&&(Ss=Du("canvas")),Ss.width=e.width,Ss.height=e.height;const r=Ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ss}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Du("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(sr(n[i]/255)*255):n[i]=sr(n[i]);return{data:n,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let $y=0;class gp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=ka(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Vc(r[o].image)):s.push(Vc(r[o]))}else s=Vc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Vc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Yy.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Ky=0;const Wc=new Y;class mn extends _s{constructor(e=mn.DEFAULT_IMAGE,n=mn.DEFAULT_MAPPING,i=nr,r=nr,s=Dn,o=Rr,a=ki,l=$n,u=mn.DEFAULT_ANISOTROPY,c=wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=ka(),this.name="",this.source=new gp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Je(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==z_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ba:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ba:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=z_;mn.DEFAULT_ANISOTROPY=1;const Dp=class Dp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],p=l[8],d=l[1],h=l[5],_=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(p-M)<.01&&Math.abs(_-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(p+M)<.1&&Math.abs(_+v)<.1&&Math.abs(u+h+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(u+1)/2,y=(h+1)/2,R=(f+1)/2,A=(c+d)/4,g=(p+M)/4,x=(_+v)/4;return S>y&&S>R?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=A/i,s=g/i):y>R?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=x/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=g/s,r=x/s),this.set(i,r,s,n),this}let m=Math.sqrt((v-_)*(v-_)+(p-M)*(p-M)+(d-c)*(d-c));return Math.abs(m)<.001&&(m=1),this.x=(v-_)/m,this.y=(p-M)/m,this.z=(d-c)/m,this.w=Math.acos((u+h+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this.w=ft(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this.w=ft(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dp.prototype.isVector4=!0;let Ut=Dp;class Zy extends _s{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new mn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new gp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class An extends Zy{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Q_ extends mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qy extends mn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ou=class Ou{constructor(e,n,i,r,s,o,a,l,u,c,p,d,h,_,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,c,p,d,h,_,M,v)}set(e,n,i,r,s,o,a,l,u,c,p,d,h,_,M,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=p,f[14]=d,f[3]=h,f[7]=_,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ou().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ms.setFromMatrixColumn(e,0).length(),s=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const d=o*c,h=o*p,_=a*c,M=a*p;n[0]=l*c,n[4]=-l*p,n[8]=u,n[1]=h+_*u,n[5]=d-M*u,n[9]=-a*l,n[2]=M-d*u,n[6]=_+h*u,n[10]=o*l}else if(e.order==="YXZ"){const d=l*c,h=l*p,_=u*c,M=u*p;n[0]=d+M*a,n[4]=_*a-h,n[8]=o*u,n[1]=o*p,n[5]=o*c,n[9]=-a,n[2]=h*a-_,n[6]=M+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*c,h=l*p,_=u*c,M=u*p;n[0]=d-M*a,n[4]=-o*p,n[8]=_+h*a,n[1]=h+_*a,n[5]=o*c,n[9]=M-d*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*c,h=o*p,_=a*c,M=a*p;n[0]=l*c,n[4]=_*u-h,n[8]=d*u+M,n[1]=l*p,n[5]=M*u+d,n[9]=h*u-_,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*u,_=a*l,M=a*u;n[0]=l*c,n[4]=M-d*p,n[8]=_*p+h,n[1]=p,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=h*p+_,n[10]=d-M*p}else if(e.order==="XZY"){const d=o*l,h=o*u,_=a*l,M=a*u;n[0]=l*c,n[4]=-p,n[8]=u*c,n[1]=d*p+M,n[5]=o*c,n[9]=h*p-_,n[2]=_*p-h,n[6]=a*c,n[10]=M*p+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jy,e,jy)}lookAt(e,n,i){const r=this.elements;return Gn.subVectors(e,n),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),pr.crossVectors(i,Gn),pr.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),pr.crossVectors(i,Gn)),pr.normalize(),al.crossVectors(Gn,pr),r[0]=pr.x,r[4]=al.x,r[8]=Gn.x,r[1]=pr.y,r[5]=al.y,r[9]=Gn.y,r[2]=pr.z,r[6]=al.z,r[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],p=i[5],d=i[9],h=i[13],_=i[2],M=i[6],v=i[10],f=i[14],m=i[3],S=i[7],y=i[11],R=i[15],A=r[0],g=r[4],x=r[8],E=r[12],C=r[1],w=r[5],L=r[9],I=r[13],P=r[2],D=r[6],G=r[10],F=r[14],O=r[3],U=r[7],q=r[11],k=r[15];return s[0]=o*A+a*C+l*P+u*O,s[4]=o*g+a*w+l*D+u*U,s[8]=o*x+a*L+l*G+u*q,s[12]=o*E+a*I+l*F+u*k,s[1]=c*A+p*C+d*P+h*O,s[5]=c*g+p*w+d*D+h*U,s[9]=c*x+p*L+d*G+h*q,s[13]=c*E+p*I+d*F+h*k,s[2]=_*A+M*C+v*P+f*O,s[6]=_*g+M*w+v*D+f*U,s[10]=_*x+M*L+v*G+f*q,s[14]=_*E+M*I+v*F+f*k,s[3]=m*A+S*C+y*P+R*O,s[7]=m*g+S*w+y*D+R*U,s[11]=m*x+S*L+y*G+R*q,s[15]=m*E+S*I+y*F+R*k,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],p=e[6],d=e[10],h=e[14],_=e[3],M=e[7],v=e[11],f=e[15],m=l*h-u*d,S=a*h-u*p,y=a*d-l*p,R=o*h-u*c,A=o*d-l*c,g=o*p-a*c;return n*(M*m-v*S+f*y)-i*(_*m-v*R+f*A)+r*(_*S-M*R+f*g)-s*(_*y-M*A+v*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return n*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],p=e[9],d=e[10],h=e[11],_=e[12],M=e[13],v=e[14],f=e[15],m=n*a-i*o,S=n*l-r*o,y=n*u-s*o,R=i*l-r*a,A=i*u-s*a,g=r*u-s*l,x=c*M-p*_,E=c*v-d*_,C=c*f-h*_,w=p*v-d*M,L=p*f-h*M,I=d*f-h*v,P=m*I-S*L+y*w+R*C-A*E+g*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return e[0]=(a*I-l*L+u*w)*D,e[1]=(r*L-i*I-s*w)*D,e[2]=(M*g-v*A+f*R)*D,e[3]=(d*A-p*g-h*R)*D,e[4]=(l*C-o*I-u*E)*D,e[5]=(n*I-r*C+s*E)*D,e[6]=(v*y-_*g-f*S)*D,e[7]=(c*g-d*y+h*S)*D,e[8]=(o*L-a*C+u*x)*D,e[9]=(i*C-n*L-s*x)*D,e[10]=(_*A-M*y+f*m)*D,e[11]=(p*y-c*A-h*m)*D,e[12]=(a*E-o*w-l*x)*D,e[13]=(n*w-i*E+r*x)*D,e[14]=(M*S-_*R-v*m)*D,e[15]=(c*R-p*S+d*m)*D,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,c=o+o,p=a+a,d=s*u,h=s*c,_=s*p,M=o*c,v=o*p,f=a*p,m=l*u,S=l*c,y=l*p,R=i.x,A=i.y,g=i.z;return r[0]=(1-(M+f))*R,r[1]=(h+y)*R,r[2]=(_-S)*R,r[3]=0,r[4]=(h-y)*A,r[5]=(1-(d+f))*A,r[6]=(v+m)*A,r[7]=0,r[8]=(_+S)*g,r[9]=(v-m)*g,r[10]=(1-(d+M))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ms.set(r[0],r[1],r[2]).length();const a=Ms.set(r[4],r[5],r[6]).length(),l=Ms.set(r[8],r[9],r[10]).length();s<0&&(o=-o),mi.copy(this);const u=1/o,c=1/a,p=1/l;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=p,mi.elements[9]*=p,mi.elements[10]*=p,n.setFromRotationMatrix(mi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=wi,l=!1){const u=this.elements,c=2*s/(n-e),p=2*s/(i-r),d=(n+e)/(n-e),h=(i+r)/(i-r);let _,M;if(l)_=s/(o-s),M=o*s/(o-s);else if(a===wi)_=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Pa)_=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=p,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=wi,l=!1){const u=this.elements,c=2/(n-e),p=2/(i-r),d=-(n+e)/(n-e),h=-(i+r)/(i-r);let _,M;if(l)_=1/(o-s),M=o/(o-s);else if(a===wi)_=-2/(o-s),M=-(o+s)/(o-s);else if(a===Pa)_=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=p,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Ou.prototype.isMatrix4=!0;let Rt=Ou;const Ms=new Y,mi=new Rt,Jy=new Y(0,0,0),jy=new Y(1,1,1),pr=new Y,al=new Y,Gn=new Y,o0=new Rt,a0=new xo;class Vi{constructor(e=0,n=0,i=0,r=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],p=r[2],d=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,h),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return o0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return a0.setFromEuler(this),this.setFromQuaternion(a0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";class J_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let e1=0;const l0=new Y,ys=new xo,qi=new Rt,ll=new Y,Io=new Y,t1=new Y,n1=new xo,u0=new Y(1,0,0),c0=new Y(0,1,0),f0=new Y(0,0,1),d0={type:"added"},i1={type:"removed"},Es={type:"childadded",child:null},Xc={type:"childremoved",child:null};class Yt extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new Y,n=new Vi,i=new xo,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new je}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new J_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ys.setFromAxisAngle(e,n),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,n){return ys.setFromAxisAngle(e,n),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(u0,e)}rotateY(e){return this.rotateOnAxis(c0,e)}rotateZ(e){return this.rotateOnAxis(f0,e)}translateOnAxis(e,n){return l0.copy(e).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(u0,e)}translateY(e){return this.translateOnAxis(c0,e)}translateZ(e){return this.translateOnAxis(f0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ll.copy(e):ll.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Io,ll,this.up):qi.lookAt(ll,Io,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),ys.setFromRotationMatrix(qi),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),Es.child=e,this.dispatchEvent(Es),Es.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(i1),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,e,t1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,n1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),p=o(e.shapes),d=o(e.skeletons),h=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new Y(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Qe extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const r1={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const v=n.getJointPose(M,i),f=this._getHandJoint(u,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const c=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],d=c.position.distanceTo(p.position),h=.02,_=.005;u.inputState.pinching&&d>h+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const j_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},ul={h:0,s:0,l:0};function Yc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ge{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ct.workingColorSpace){return this.r=e,this.g=n,this.b=i,ct.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ct.workingColorSpace){if(e=Gy(e,1),n=ft(n,0,1),i=ft(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Yc(o,s,e+1/3),this.g=Yc(o,s,e),this.b=Yc(o,s,e-1/3)}return ct.colorSpaceToWorking(this,r),this}setStyle(e,n=qn){function i(s){s!==void 0&&parseFloat(s)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=qn){const i=j_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return ct.workingToColorSpace(hn.copy(this),e),Math.round(ft(hn.r*255,0,255))*65536+Math.round(ft(hn.g*255,0,255))*256+Math.round(ft(hn.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ct.workingColorSpace){ct.workingToColorSpace(hn.copy(this),n);const i=hn.r,r=hn.g,s=hn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const p=o-a;switch(u=c<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=ct.workingColorSpace){return ct.workingToColorSpace(hn.copy(this),n),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=qn){ct.workingToColorSpace(hn.copy(this),e);const n=hn.r,i=hn.g,r=hn.b;return e!==qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+n,mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(mr),e.getHSL(ul);const i=zc(mr.h,ul.h,n),r=zc(mr.s,ul.s,n),s=zc(mr.l,ul.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Ge;Ge.NAMES=j_;class vp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=n,this.far=i}clone(){return new vp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _p extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const gi=new Y,Yi=new Y,$c=new Y,$i=new Y,ws=new Y,Ts=new Y,h0=new Y,Kc=new Y,Zc=new Y,Qc=new Y,Jc=new Ut,jc=new Ut,ef=new Ut;class yi{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),gi.subVectors(e,n),r.cross(gi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){gi.subVectors(r,n),Yi.subVectors(i,n),$c.subVectors(e,n);const o=gi.dot(gi),a=gi.dot(Yi),l=gi.dot($c),u=Yi.dot(Yi),c=Yi.dot($c),p=o*u-a*a;if(p===0)return s.set(0,0,0),null;const d=1/p,h=(u*l-a*c)*d,_=(o*c-a*l)*d;return s.set(1-h-_,_,h)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Jc.setScalar(0),jc.setScalar(0),ef.setScalar(0),Jc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,i),ef.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Jc,s.x),o.addScaledVector(jc,s.y),o.addScaledVector(ef,s.z),o}static isFrontFacing(e,n,i,r){return gi.subVectors(i,n),Yi.subVectors(e,n),gi.cross(Yi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),gi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return yi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return yi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;ws.subVectors(r,i),Ts.subVectors(s,i),Kc.subVectors(e,i);const l=ws.dot(Kc),u=Ts.dot(Kc);if(l<=0&&u<=0)return n.copy(i);Zc.subVectors(e,r);const c=ws.dot(Zc),p=Ts.dot(Zc);if(c>=0&&p<=c)return n.copy(r);const d=l*p-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),n.copy(i).addScaledVector(ws,o);Qc.subVectors(e,s);const h=ws.dot(Qc),_=Ts.dot(Qc);if(_>=0&&h<=_)return n.copy(s);const M=h*u-l*_;if(M<=0&&u>=0&&_<=0)return a=u/(u-_),n.copy(i).addScaledVector(Ts,a);const v=c*_-h*p;if(v<=0&&p-c>=0&&h-_>=0)return h0.subVectors(s,r),a=(p-c)/(p-c+(h-_)),n.copy(r).addScaledVector(h0,a);const f=1/(v+M+d);return o=M*f,a=d*f,n.copy(i).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Xr{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(s,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cl.copy(i.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),fl.subVectors(this.max,No),As.subVectors(e.a,No),Rs.subVectors(e.b,No),bs.subVectors(e.c,No),gr.subVectors(Rs,As),vr.subVectors(bs,Rs),Kr.subVectors(As,bs);let n=[0,-gr.z,gr.y,0,-vr.z,vr.y,0,-Kr.z,Kr.y,gr.z,0,-gr.x,vr.z,0,-vr.x,Kr.z,0,-Kr.x,-gr.y,gr.x,0,-vr.y,vr.x,0,-Kr.y,Kr.x,0];return!tf(n,As,Rs,bs,fl)||(n=[1,0,0,0,1,0,0,0,1],!tf(n,As,Rs,bs,fl))?!1:(dl.crossVectors(gr,vr),n=[dl.x,dl.y,dl.z],tf(n,As,Rs,bs,fl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],vi=new Y,cl=new Xr,As=new Y,Rs=new Y,bs=new Y,gr=new Y,vr=new Y,Kr=new Y,No=new Y,fl=new Y,dl=new Y,Zr=new Y;function tf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){Zr.fromArray(t,s);const a=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),l=e.dot(Zr),u=n.dot(Zr),c=i.dot(Zr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Vt=new Y,hl=new Ve;let s1=0;class or extends _s{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:s1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Oy,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?mp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)hl.fromBufferAttribute(this,n),hl.applyMatrix3(e),this.setXY(n,hl.x,hl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix3(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix4(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyNormalMatrix(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.transformDirection(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Wy(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Xy(e,this.array)}}class ex extends or{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class tx extends or{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class St extends or{constructor(e,n,i){super(new Float32Array(e),n,i)}}const o1=new Xr,Do=new Y,nf=new Y;class za{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):o1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);const n=Do.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Do,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(nf)),this.expandByPoint(Do.copy(e.center).sub(nf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let a1=0;const ni=new Rt,rf=new Yt,Cs=new Y,Vn=new Xr,Uo=new Xr,Qt=new Y;class Cn extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(By(e)?tx:ex)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,n,i){return ni.makeTranslation(e,n,i),this.applyMatrix4(ni),this}scale(e,n,i){return ni.makeScale(e,n,i),this.applyMatrix4(ni),this}lookAt(e){return rf.lookAt(e),rf.updateMatrix(),this.applyMatrix4(rf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new za);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Vn.min,Uo.min),Vn.expandByPoint(Qt),Qt.addVectors(Vn.max,Uo.max),Vn.expandByPoint(Qt)):(Vn.expandByPoint(Uo.min),Vn.expandByPoint(Uo.max))}Vn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Qt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)Qt.fromBufferAttribute(a,u),l&&(Cs.fromBufferAttribute(e,u),Qt.add(Cs)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new or(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let E=0;E<i.count;E++)a[E]=new Y,l[E]=new Y;const c=new Y,p=new Y,d=new Y,h=new Ve,_=new Ve,M=new Ve,v=new Y,f=new Y;function m(E,C,w){u[E]=u[C]=u[w]=1,c.fromBufferAttribute(i,E),p.fromBufferAttribute(i,C),d.fromBufferAttribute(i,w),h.fromBufferAttribute(s,E),_.fromBufferAttribute(s,C),M.fromBufferAttribute(s,w),p.sub(c),d.sub(c),_.sub(h),M.sub(h);const L=1/(_.x*M.y-M.x*_.y);isFinite(L)&&(v.copy(p).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(L),f.copy(d).multiplyScalar(_.x).addScaledVector(p,-M.x).multiplyScalar(L),a[E].add(v),a[C].add(v),a[w].add(v),l[E].add(f),l[C].add(f),l[w].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,C=S.length;E<C;++E){const w=S[E],L=w.start,I=w.count;for(let P=L,D=L+I;P<D;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new Y,R=new Y,A=new Y,g=new Y;function x(E){A.fromBufferAttribute(r,E),g.copy(A);const C=a[E];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),R.crossVectors(g,C);const L=R.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,L)}for(let E=0,C=i.count;E<C;++E)u[E]&&x(E);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new or(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,u=new Y,c=new Y,p=new Y;if(e)for(let d=0,h=e.count;d<h;d+=3){const _=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),o.fromBufferAttribute(n,v),c.subVectors(o,s),p.subVectors(r,s),c.cross(p),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,v),a.add(c),l.add(c),u.add(c),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let d=0,h=n.count;d<h;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),c.subVectors(o,s),p.subVectors(r,s),c.cross(p),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Qt.fromBufferAttribute(e,n),Qt.normalize(),e.setXYZ(n,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,p=a.normalized,d=new u.constructor(l.length*c);let h=0,_=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?h=l[M]*a.data.stride+a.offset:h=l[M]*c;for(let f=0;f<c;f++)d[_++]=u[h++]}return new or(d,c,p)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Cn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,p=u.length;c<p;c++){const d=u[c],h=e(d,i);l.push(h)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let p=0,d=u.length;p<d;p++){const h=u[p];c.push(h.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],p=s[u];for(let d=0,h=p.length;d<h;d++)c.push(p[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sf=new Y,l1=new Y,u1=new je;class Mr{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=sf.subVectors(i,n).cross(l1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(sf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||u1.getNormalMatrix(e),r=this.coplanarPoint(sf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let c1=0;class qr extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=ka(),this.name="",this.type="Material",this.blending=aa,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=B_,this.blendDst=k_,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ly,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Je(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Je(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new Y,of=new Y,pl=new Y,ml=new Y;class f1{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Zi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,n),Zi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){of.copy(e).add(n).multiplyScalar(.5),pl.copy(n).sub(e).normalize(),ml.copy(this.origin).sub(of);const s=e.distanceTo(n)*.5,o=-this.direction.dot(pl),a=ml.dot(this.direction),l=-ml.dot(pl),u=ml.lengthSq(),c=Math.abs(1-o*o);let p,d,h,_;if(c>0)if(p=o*l-a,d=o*a-l,_=s*c,p>=0)if(d>=-_)if(d<=_){const M=1/c;p*=M,d*=M,h=p*(p+o*d+2*a)+d*(o*p+d+2*l)+u}else d=s,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+u;else d=-s,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+u;else d<=-_?(p=Math.max(0,-(-o*s+a)),d=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+u):d<=_?(p=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+u):(p=Math.max(0,-(o*s+a)),d=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+d*(d+2*l)+u);else d=o>0?-s:s,p=Math.max(0,-(o*d+a)),h=-p*p+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(of).addScaledVector(pl,d),h}intersectSphere(e,n){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(a=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,p=e.x-o.x,d=e.y-o.y,h=e.z-o.z,_=n.x-o.x,M=n.y-o.y,v=n.z-o.z,f=i.x-o.x,m=i.y-o.y,S=i.z-o.z,y=Math.abs(l),R=Math.abs(u),A=Math.abs(c);let g,x,E,C,w,L,I,P,D,G,F,O;if(y>=R&&y>=A?(E=l,L=p,D=_,O=f,l>=0?(g=u,x=c,C=d,w=h,I=M,P=v,G=m,F=S):(g=c,x=u,C=h,w=d,I=v,P=M,G=S,F=m)):R>=A?(E=u,L=d,D=M,O=m,u>=0?(g=c,x=l,C=h,w=p,I=v,P=_,G=S,F=f):(g=l,x=c,C=p,w=h,I=_,P=v,G=f,F=S)):(E=c,L=h,D=v,O=S,c>=0?(g=l,x=u,C=p,w=d,I=_,P=M,G=f,F=m):(g=u,x=l,C=d,w=p,I=M,P=_,G=m,F=f)),E===0)return null;const U=g/E,q=x/E,k=1/E,$=C-U*L,oe=w-q*L,X=I-U*D,Z=P-q*D,ie=G-U*O,re=F-q*O,z=ie*Z-re*X,he=$*re-oe*ie,qe=X*oe-Z*$;if(r){if(z<0||he<0||qe<0)return null}else if((z<0||he<0||qe<0)&&(z>0||he>0||qe>0))return null;const Le=z+he+qe;if(Le===0)return null;const $e=k*(z*L+he*D+qe*O);return(Le>0?$e<0:$e>0)?null:this.at($e/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hr extends qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const p0=new Rt,Qr=new f1,gl=new za,m0=new Y,vl=new Y,_l=new Y,xl=new Y,af=new Y,Sl=new Y,g0=new Y,Ml=new Y;class gt extends Yt{constructor(e=new Cn,n=new Hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Sl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],p=s[l];c!==0&&(af.fromBufferAttribute(p,e),o?Sl.addScaledVector(af,c):Sl.addScaledVector(af.sub(n),c))}n.add(Sl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(gl.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(gl,m0)===null||Qr.origin.distanceToSquared(m0)>(e.far-e.near)**2))&&(p0.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(p0),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Qr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,p=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=d.length;_<M;_++){const v=d[_],f=o[v.materialIndex],m=Math.max(v.start,h.start),S=Math.min(a.count,Math.min(v.start+v.count,h.start+h.count));for(let y=m,R=S;y<R;y+=3){const A=a.getX(y),g=a.getX(y+1),x=a.getX(y+2);r=yl(this,f,e,i,u,c,p,A,g,x),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,h.start),M=Math.min(a.count,h.start+h.count);for(let v=_,f=M;v<f;v+=3){const m=a.getX(v),S=a.getX(v+1),y=a.getX(v+2);r=yl(this,o,e,i,u,c,p,m,S,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=d.length;_<M;_++){const v=d[_],f=o[v.materialIndex],m=Math.max(v.start,h.start),S=Math.min(l.count,Math.min(v.start+v.count,h.start+h.count));for(let y=m,R=S;y<R;y+=3){const A=y,g=y+1,x=y+2;r=yl(this,f,e,i,u,c,p,A,g,x),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,h.start),M=Math.min(l.count,h.start+h.count);for(let v=_,f=M;v<f;v+=3){const m=v,S=v+1,y=v+2;r=yl(this,o,e,i,u,c,p,m,S,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function d1(t,e,n,i,r,s,o,a){let l;if(e.side===Bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ps,a),l===null)return null;Ml.copy(a),Ml.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Ml);return u<n.near||u>n.far?null:{distance:u,point:Ml.clone(),object:t}}function yl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,vl),t.getVertexPosition(l,_l),t.getVertexPosition(u,xl);const c=d1(t,e,n,i,vl,_l,xl,g0);if(c){const p=new Y;yi.getBarycoord(g0,vl,_l,xl,p),r&&(c.uv=yi.getInterpolatedAttribute(r,a,l,u,p,new Ve)),s&&(c.uv1=yi.getInterpolatedAttribute(s,a,l,u,p,new Ve)),o&&(c.normal=yi.getInterpolatedAttribute(o,a,l,u,p,new Y),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new Y,materialIndex:0};yi.getNormal(vl,_l,xl,d.normal),c.face=d,c.barycoord=p}return c}class nx extends mn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=rn,c=rn,p,d){super(null,o,a,l,u,c,r,s,p,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class v0 extends or{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ps=new Rt,_0=new Rt,El=[],x0=new Xr,h1=new Rt,Fo=new gt,Oo=new za;class ix extends gt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new v0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,h1)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Xr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ps),x0.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(x0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new za),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Ps),Oo.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Oo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Fo.geometry=this.geometry,Fo.material=this.material,Fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oo.copy(this.boundingSphere),Oo.applyMatrix4(i),e.ray.intersectsSphere(Oo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ps),_0.multiplyMatrices(i,Ps),Fo.matrixWorld=_0,Fo.raycast(e,El);for(let o=0,a=El.length;o<a;o++){const l=El[o];l.instanceId=s,l.object=this,n.push(l)}El.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new v0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new nx(new Float32Array(r*this.count),r,this.count,fp,Ei));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Jr=new za,p1=new Ve(.5,.5),wl=new Y;class La{constructor(e=new Mr,n=new Mr,i=new Mr,r=new Mr,s=new Mr,o=new Mr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=wi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],p=s[5],d=s[6],h=s[7],_=s[8],M=s[9],v=s[10],f=s[11],m=s[12],S=s[13],y=s[14],R=s[15];if(r[0].setComponents(u-o,h-c,f-_,R-m).normalize(),r[1].setComponents(u+o,h+c,f+_,R+m).normalize(),r[2].setComponents(u+a,h+p,f+M,R+S).normalize(),r[3].setComponents(u-a,h-p,f-M,R-S).normalize(),i)r[4].setComponents(l,d,v,y).normalize(),r[5].setComponents(u-l,h-d,f-v,R-y).normalize();else if(r[4].setComponents(u-l,h-d,f-v,R-y).normalize(),n===wi)r[5].setComponents(u+l,h+d,f+v,R+y).normalize();else if(n===Pa)r[5].setComponents(l,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);const n=p1.distanceTo(e.center);return Jr.radius=.7071067811865476+n,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const S0=new Rt;class xp{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];S0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new La),i[r].setFromProjectionMatrix(S0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new La),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new xp().copy(this)}}class rx extends mn{constructor(e=[],n=lo,i,r,s,o,a,l,u,c){super(e,n,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class m1 extends mn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fo extends mn{constructor(e,n,i=Gi,r,s,o,a=rn,l=rn,u,c=zr,p=1){if(c!==zr&&c!==br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:p};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class sx extends fo{constructor(e,n=Gi,i=lo,r,s,o=rn,a=rn,l,u=zr){const c={width:e,height:e,depth:1},p=[c,c,c,c,c,c];super(e,e,n,i,r,s,o,a,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ox extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class So extends Cn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],p=[];let d=0,h=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(p,2));function _(M,v,f,m,S,y,R,A,g,x,E){const C=y/g,w=R/x,L=y/2,I=R/2,P=A/2,D=g+1,G=x+1;let F=0,O=0;const U=new Y;for(let q=0;q<G;q++){const k=q*w-I;for(let $=0;$<D;$++){const oe=$*C-L;U[M]=oe*m,U[v]=k*S,U[f]=P,u.push(U.x,U.y,U.z),U[M]=0,U[v]=0,U[f]=A>0?1:-1,c.push(U.x,U.y,U.z),p.push($/g),p.push(1-q/x),F+=1}}for(let q=0;q<x;q++)for(let k=0;k<g;k++){const $=d+k+D*q,oe=d+k+D*(q+1),X=d+(k+1)+D*(q+1),Z=d+(k+1)+D*q;l.push($,oe,Z),l.push(oe,X,Z),O+=6}a.addGroup(h,O,E),h+=O,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sp extends Cn{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new Y,c=new Ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,d=3;p<=n;p++,d+=3){const h=i+p/n*r;u.x=e*Math.cos(h),u.y=e*Math.sin(h),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class nc extends Cn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],p=[],d=[],h=[];let _=0;const M=[],v=i/2;let f=0;m(),o===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(c),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(h,2));function m(){const y=new Y,R=new Y;let A=0;const g=(n-e)/i;for(let x=0;x<=s;x++){const E=[],C=x/s,w=C*(n-e)+e;for(let L=0;L<=r;L++){const I=L/r,P=I*l+a,D=Math.sin(P),G=Math.cos(P);R.x=w*D,R.y=-C*i+v,R.z=w*G,p.push(R.x,R.y,R.z),y.set(D,g,G).normalize(),d.push(y.x,y.y,y.z),h.push(I,1-C),E.push(_++)}M.push(E)}for(let x=0;x<r;x++)for(let E=0;E<s;E++){const C=M[E][x],w=M[E+1][x],L=M[E+1][x+1],I=M[E][x+1];(e>0||E!==0)&&(c.push(C,w,I),A+=3),(n>0||E!==s-1)&&(c.push(w,L,I),A+=3)}u.addGroup(f,A,0),f+=A}function S(y){const R=_,A=new Ve,g=new Y;let x=0;const E=y===!0?e:n,C=y===!0?1:-1;for(let L=1;L<=r;L++)p.push(0,v*C,0),d.push(0,C,0),h.push(.5,.5),_++;const w=_;for(let L=0;L<=r;L++){const P=L/r*l+a,D=Math.cos(P),G=Math.sin(P);g.x=E*G,g.y=v*C,g.z=E*D,p.push(g.x,g.y,g.z),d.push(0,C,0),A.x=D*.5+.5,A.y=G*.5*C+.5,h.push(A.x,A.y),_++}for(let L=0;L<r;L++){const I=R+L,P=w+L;y===!0?c.push(P,P+1,I):c.push(P+1,P,I),x+=3}u.addGroup(f,x,y===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ic extends nc{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ic(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mp extends Cn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const S=new Y,y=new Y,R=new Y;for(let A=0;A<n.length;A+=3)h(n[A+0],S),h(n[A+1],y),h(n[A+2],R),l(S,y,R,m)}function l(m,S,y,R){const A=R+1,g=[];for(let x=0;x<=A;x++){g[x]=[];const E=m.clone().lerp(y,x/A),C=S.clone().lerp(y,x/A),w=A-x;for(let L=0;L<=w;L++)L===0&&x===A?g[x][L]=E:g[x][L]=E.clone().lerp(C,L/w)}for(let x=0;x<A;x++)for(let E=0;E<2*(A-x)-1;E++){const C=Math.floor(E/2);E%2===0?(d(g[x][C+1]),d(g[x+1][C]),d(g[x][C])):(d(g[x][C+1]),d(g[x+1][C+1]),d(g[x+1][C]))}}function u(m){const S=new Y;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(m),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function c(){const m=new Y;for(let S=0;S<s.length;S+=3){m.x=s[S+0],m.y=s[S+1],m.z=s[S+2];const y=v(m)/2/Math.PI+.5,R=f(m)/Math.PI+.5;o.push(y,1-R)}_(),p()}function p(){for(let m=0;m<o.length;m+=6){const S=o[m+0],y=o[m+2],R=o[m+4],A=Math.max(S,y,R),g=Math.min(S,y,R);A>.9&&g<.1&&(S<.2&&(o[m+0]+=1),y<.2&&(o[m+2]+=1),R<.2&&(o[m+4]+=1))}}function d(m){s.push(m.x,m.y,m.z)}function h(m,S){const y=m*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function _(){const m=new Y,S=new Y,y=new Y,R=new Y,A=new Ve,g=new Ve,x=new Ve;for(let E=0,C=0;E<s.length;E+=9,C+=6){m.set(s[E+0],s[E+1],s[E+2]),S.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),A.set(o[C+0],o[C+1]),g.set(o[C+2],o[C+3]),x.set(o[C+4],o[C+5]),R.copy(m).add(S).add(y).divideScalar(3);const w=v(R);M(A,C+0,m,w),M(g,C+2,S,w),M(x,C+4,y,w)}}function M(m,S,y,R){R<0&&m.x===1&&(o[S]=m.x-1),y.x===0&&y.z===0&&(o[S]=R/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mp(e.vertices,e.indices,e.radius,e.detail)}}class yp extends Mp{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new yp(e.radius,e.detail)}}class Ep extends Cn{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ft(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/n,p=new Y,d=new Ve,h=new Y,_=new Y,M=new Y;let v=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,h.x=f*1,h.y=-v,h.z=f*0,M.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,h.x=f*1,h.y=-v,h.z=f*0,_.copy(h),h.x+=M.x,h.y+=M.y,h.z+=M.z,h.normalize(),l.push(h.x,h.y,h.z),M.copy(_)}for(let m=0;m<=n;m++){const S=i+m*c*r,y=Math.sin(S),R=Math.cos(S);for(let A=0;A<=e.length-1;A++){p.x=e[A].x*y,p.y=e[A].y,p.z=e[A].x*R,o.push(p.x,p.y,p.z),d.x=m/n,d.y=A/(e.length-1),a.push(d.x,d.y);const g=l[3*A+0]*y,x=l[3*A+1],E=l[3*A+0]*R;u.push(g,x,E)}}for(let m=0;m<n;m++)for(let S=0;S<e.length-1;S++){const y=S+m*e.length,R=y,A=y+e.length,g=y+e.length+1,x=y+1;s.push(R,A,x),s.push(g,x,A)}this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(a,2)),this.setAttribute("normal",new St(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ep(e.points,e.segments,e.phiStart,e.phiLength)}}class Ln extends Cn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,p=e/a,d=n/l,h=[],_=[],M=[],v=[];for(let f=0;f<c;f++){const m=f*d-o;for(let S=0;S<u;S++){const y=S*p-s;_.push(y,-m,0),M.push(0,0,1),v.push(S/a),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const S=m+u*f,y=m+u*(f+1),R=m+1+u*(f+1),A=m+1+u*f;h.push(S,y,A),h.push(y,R,A)}this.setIndex(h),this.setAttribute("position",new St(_,3)),this.setAttribute("normal",new St(M,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ln(e.width,e.height,e.widthSegments,e.heightSegments)}}class wp extends Cn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],p=new Y,d=new Y,h=[],_=[],M=[],v=[];for(let f=0;f<=i;f++){const m=[],S=f/i,y=o+S*a,R=e*Math.cos(y),A=Math.sqrt(e*e-R*R);let g=0;f===0&&o===0?g=.5/n:f===i&&l===Math.PI&&(g=-.5/n);for(let x=0;x<=n;x++){const E=x/n,C=r+E*s;p.x=-A*Math.cos(C),p.y=R,p.z=A*Math.sin(C),_.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),v.push(E+g,1-S),m.push(u++)}c.push(m)}for(let f=0;f<i;f++)for(let m=0;m<n;m++){const S=c[f][m+1],y=c[f][m],R=c[f+1][m],A=c[f+1][m+1];(f!==0||o>0)&&h.push(S,y,A),(f!==i-1||l<Math.PI)&&h.push(y,R,A)}this.setIndex(h),this.setAttribute("position",new St(_,3)),this.setAttribute("normal",new St(M,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Tp extends Cn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],p=[],d=new Y,h=new Y,_=new Y;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let f=0;f<=r;f++){const m=f/r*s;h.x=(e+n*Math.cos(v))*Math.cos(m),h.y=(e+n*Math.cos(v))*Math.sin(m),h.z=n*Math.sin(v),u.push(h.x,h.y,h.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),_.subVectors(h,d).normalize(),c.push(_.x,_.y,_.z),p.push(f/r),p.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const f=(r+1)*M+v-1,m=(r+1)*(M-1)+v-1,S=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(f,m,y),l.push(m,S,y)}this.setIndex(l),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tp(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ho(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(M0(r))r.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(M0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Mn(t){const e={};for(let n=0;n<t.length;n++){const i=ho(t[n]);for(const r in i)e[r]=i[r]}return e}function M0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function g1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ax(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const Ia={clone:ho,merge:Mn};var v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=_1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=g1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class lx extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xn extends qr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class x1 extends qr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class y0 extends qr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ge(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class S1 extends qr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class M1 extends qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class y1 extends qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class rc extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class ux extends rc{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const lf=new Rt,E0=new Y,w0=new Y;class cx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;E0.setFromMatrixPosition(e.matrixWorld),n.position.copy(E0),w0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(w0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Pa||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Tl=new Y,Al=new xo,Pi=new Y;class fx extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tl,Al,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Tl,Al,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _r=new Y,T0=new Ve,A0=new Ve;class Yn extends fx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=jd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jd*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,n){return this.getViewBounds(e,T0,A0),n.subVectors(A0,T0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(kc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class E1 extends cx{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class tu extends rc{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new E1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Ap extends fx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class w1 extends cx{constructor(){super(new Ap(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eh extends rc{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new w1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Ls=-90,Is=1;class th extends Yt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yn(Ls,Is,e,n);r.layers=this.layers,this.add(r);const s=new Yn(Ls,Is,e,n);s.layers=this.layers,this.add(s);const o=new Yn(Ls,Is,e,n);o.layers=this.layers,this.add(o);const a=new Yn(Ls,Is,e,n);a.layers=this.layers,this.add(a);const l=new Yn(Ls,Is,e,n);l.layers=this.layers,this.add(l);const u=new Yn(Ls,Is,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(p,d,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class T1 extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class A1{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=R1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function R1(){this._document.hidden===!1&&this.reset()}function R0(t,e,n,i){const r=b1(i);switch(n){case X_:return t*e;case fp:return t*e/r.components*r.byteLength;case dp:return t*e/r.components*r.byteLength;case ms:return t*e*2/r.components*r.byteLength;case hp:return t*e*2/r.components*r.byteLength;case q_:return t*e*3/r.components*r.byteLength;case ki:return t*e*4/r.components*r.byteLength;case pp:return t*e*4/r.components*r.byteLength;case Zl:case Ql:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Jl:case jl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wd:case Ad:return Math.max(t,16)*Math.max(e,8)/4;case Ed:case Td:return Math.max(t,8)*Math.max(e,8)/2;case Rd:case bd:case Pd:case Ld:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Cd:case Pu:case Id:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Dd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Od:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case kd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case zd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Xd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case qd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Yd:case $d:case Kd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Zd:case Qd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Lu:case Jd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function b1(t){switch(t){case $n:case H_:return{byteLength:1,components:1};case Ca:case G_:case Tn:return{byteLength:2,components:1};case up:case cp:return{byteLength:2,components:4};case Gi:case lp:case Ei:return{byteLength:4,components:1};case V_:case W_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tp}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dx(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function C1(t){const e=new WeakMap;function n(a,l){const u=a.array,c=a.usage,p=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),a.onUploadCallback();let h;if(u instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=t.SHORT;else if(u instanceof Uint32Array)h=t.UNSIGNED_INT;else if(u instanceof Int32Array)h=t.INT;else if(u instanceof Int8Array)h=t.BYTE;else if(u instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,u){const c=l.array,p=l.updateRanges;if(t.bindBuffer(u,a),p.length===0)t.bufferSubData(u,0,c);else{p.sort((h,_)=>h.start-_.start);let d=0;for(let h=1;h<p.length;h++){const _=p[d],M=p[h];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,p[d]=M)}p.length=d+1;for(let h=0,_=p.length;h<_;h++){const M=p[h];t.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var P1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L1=`#ifdef USE_ALPHAHASH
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
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F1=`#ifdef USE_AOMAP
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
#endif`,O1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B1=`#ifdef USE_BATCHING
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
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j1=`#define PI 3.141592653589793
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
} // validated`,eE=`vec3 transformedNormal = objectNormal;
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
#endif`,tE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sE="gl_FragColor = linearToOutputTexel( gl_FragColor );",oE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aE=`#ifdef USE_ENVMAP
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
#endif`,lE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uE=`#ifdef USE_ENVMAP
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
#endif`,cE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fE=`#ifdef USE_ENVMAP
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
#endif`,dE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gE=`#ifdef USE_GRADIENTMAP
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
}`,vE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_E=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ME=`#ifdef USE_ENVMAP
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
#endif`,yE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,EE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,AE=`PhysicalMaterial material;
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
#endif`,RE=`uniform sampler2D dfgLUT;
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
}`,bE=`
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
#endif`,CE=`#if defined( RE_IndirectDiffuse )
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
#endif`,PE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,LE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,IE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,NE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,FE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,OE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,BE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kE=`#if defined( USE_POINTS_UV )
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
#endif`,zE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,GE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,VE=`#if defined( USE_MORPHCOLORS )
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
#endif`,WE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XE=`#ifdef USE_MORPHTARGETS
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
#endif`,qE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$E=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,JE=`#ifdef USE_NORMALMAP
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
#endif`,jE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ew=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ow=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pw=`float getShadowMask() {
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
}`,mw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gw=`#ifdef USE_SKINNING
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
#endif`,vw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_w=`#ifdef USE_SKINNING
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
#endif`,xw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ew=`#ifdef USE_TRANSMISSION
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
#endif`,ww=`#ifdef USE_TRANSMISSION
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
#endif`,Tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Cw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pw=`uniform sampler2D t2D;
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
}`,Lw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iw=`uniform float backgroundBlurriness;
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
}`,Nw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uw=`#include <common>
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
}`,Fw=`#if DEPTH_PACKING == 3200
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
}`,Ow=`#define DISTANCE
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
}`,Bw=`#define DISTANCE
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
}`,kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hw=`uniform float scale;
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
}`,Gw=`uniform vec3 diffuse;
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
}`,Vw=`#include <common>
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
}`,Ww=`uniform vec3 diffuse;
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
}`,Xw=`#define LAMBERT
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
}`,qw=`#define LAMBERT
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
}`,Yw=`#define MATCAP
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
}`,$w=`#define MATCAP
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
}`,Kw=`#define NORMAL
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
}`,Zw=`#define NORMAL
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
}`,Qw=`#define PHONG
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
}`,Jw=`#define PHONG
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
}`,jw=`#define STANDARD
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
}`,eT=`#define STANDARD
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
}`,tT=`#define TOON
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
}`,nT=`#define TOON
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
}`,iT=`uniform float size;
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
}`,rT=`uniform vec3 diffuse;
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
}`,sT=`#include <common>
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
}`,oT=`uniform vec3 color;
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
}`,aT=`uniform float rotation;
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
}`,lT=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:P1,alphahash_pars_fragment:L1,alphamap_fragment:I1,alphamap_pars_fragment:N1,alphatest_fragment:D1,alphatest_pars_fragment:U1,aomap_fragment:F1,aomap_pars_fragment:O1,batching_pars_vertex:B1,batching_vertex:k1,begin_vertex:z1,beginnormal_vertex:H1,bsdfs:G1,iridescence_fragment:V1,bumpmap_pars_fragment:W1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:Y1,clipping_planes_vertex:$1,color_fragment:K1,color_pars_fragment:Z1,color_pars_vertex:Q1,color_vertex:J1,common:j1,defaultnormal_vertex:eE,displacementmap_pars_vertex:tE,displacementmap_vertex:nE,emissivemap_fragment:iE,emissivemap_pars_fragment:rE,colorspace_fragment:sE,colorspace_pars_fragment:oE,envmap_fragment:aE,envmap_common_pars_fragment:lE,envmap_pars_fragment:uE,envmap_pars_vertex:cE,envmap_physical_pars_fragment:ME,envmap_vertex:fE,fog_vertex:dE,fog_pars_vertex:hE,fog_fragment:pE,fog_pars_fragment:mE,gradientmap_pars_fragment:gE,lightmap_pars_fragment:vE,lights_lambert_fragment:_E,lights_lambert_pars_fragment:xE,lights_pars_begin:SE,lights_toon_fragment:yE,lights_toon_pars_fragment:EE,lights_phong_fragment:wE,lights_phong_pars_fragment:TE,lights_physical_fragment:AE,lights_physical_pars_fragment:RE,lights_fragment_begin:bE,lights_fragment_maps:CE,lights_fragment_end:PE,lightprobes_pars_fragment:LE,logdepthbuf_fragment:IE,logdepthbuf_pars_fragment:NE,logdepthbuf_pars_vertex:DE,logdepthbuf_vertex:UE,map_fragment:FE,map_pars_fragment:OE,map_particle_fragment:BE,map_particle_pars_fragment:kE,metalnessmap_fragment:zE,metalnessmap_pars_fragment:HE,morphinstance_vertex:GE,morphcolor_vertex:VE,morphnormal_vertex:WE,morphtarget_pars_vertex:XE,morphtarget_vertex:qE,normal_fragment_begin:YE,normal_fragment_maps:$E,normal_pars_fragment:KE,normal_pars_vertex:ZE,normal_vertex:QE,normalmap_pars_fragment:JE,clearcoat_normal_fragment_begin:jE,clearcoat_normal_fragment_maps:ew,clearcoat_pars_fragment:tw,iridescence_pars_fragment:nw,opaque_fragment:iw,packing:rw,premultiplied_alpha_fragment:sw,project_vertex:ow,dithering_fragment:aw,dithering_pars_fragment:lw,roughnessmap_fragment:uw,roughnessmap_pars_fragment:cw,shadowmap_pars_fragment:fw,shadowmap_pars_vertex:dw,shadowmap_vertex:hw,shadowmask_pars_fragment:pw,skinbase_vertex:mw,skinning_pars_vertex:gw,skinning_vertex:vw,skinnormal_vertex:_w,specularmap_fragment:xw,specularmap_pars_fragment:Sw,tonemapping_fragment:Mw,tonemapping_pars_fragment:yw,transmission_fragment:Ew,transmission_pars_fragment:ww,uv_pars_fragment:Tw,uv_pars_vertex:Aw,uv_vertex:Rw,worldpos_vertex:bw,background_vert:Cw,background_frag:Pw,backgroundCube_vert:Lw,backgroundCube_frag:Iw,cube_vert:Nw,cube_frag:Dw,depth_vert:Uw,depth_frag:Fw,distance_vert:Ow,distance_frag:Bw,equirect_vert:kw,equirect_frag:zw,linedashed_vert:Hw,linedashed_frag:Gw,meshbasic_vert:Vw,meshbasic_frag:Ww,meshlambert_vert:Xw,meshlambert_frag:qw,meshmatcap_vert:Yw,meshmatcap_frag:$w,meshnormal_vert:Kw,meshnormal_frag:Zw,meshphong_vert:Qw,meshphong_frag:Jw,meshphysical_vert:jw,meshphysical_frag:eT,meshtoon_vert:tT,meshtoon_frag:nT,points_vert:iT,points_frag:rT,shadow_vert:sT,shadow_frag:oT,sprite_vert:aT,sprite_frag:lT},Pe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ui={basic:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Mn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Mn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Mn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Mn([Pe.points,Pe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Mn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Mn([Pe.common,Pe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Mn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Mn([Pe.sprite,Pe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Mn([Pe.common,Pe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Mn([Pe.lights,Pe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Ui.physical={uniforms:Mn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const Rl={r:0,b:0,g:0},uT=new Rt,hx=new je;hx.set(-1,0,0,0,1,0,0,0,1);function cT(t,e,n,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,u,c=null,p=0,d=null;function h(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const y=m.backgroundBlurriness>0;S=e.get(S,y)}return S}function _(m){let S=!1;const y=h(m);y===null?v(o,a):y&&y.isColor&&(v(y,1),S=!0);const R=t.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(m,S){const y=h(S);y&&y.isCubeTexture?(u===void 0&&(u=new gt(new So(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:ho(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(uT.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(hx),u.material.toneMapped=ct.getTransfer(y.colorSpace)!==_t,(c!==y||p!==y.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=y,p=y.version,d=t.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new gt(new Ln(2,2),new Zn({name:"BackgroundMaterial",uniforms:ho(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||p!==y.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=y,p=y.version,d=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,S){m.getRGB(Rl,ax(t)),n.buffers.color.setClear(Rl.r,Rl.g,Rl.b,S,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,S=1){o.set(m),a=S,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,v(o,a)},render:_,addToRenderList:M,dispose:f}}function fT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(w,L,I,P,D){let G=!1;const F=p(w,P,I,L);s!==F&&(s=F,u(s.object)),G=h(w,P,I,D),G&&_(w,P,I,D),D!==null&&e.update(D,t.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(w,L,I,P),D!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return t.createVertexArray()}function u(w){return t.bindVertexArray(w)}function c(w){return t.deleteVertexArray(w)}function p(w,L,I,P){const D=P.wireframe===!0;let G=i[L.id];G===void 0&&(G={},i[L.id]=G);const F=w.isInstancedMesh===!0?w.id:0;let O=G[F];O===void 0&&(O={},G[F]=O);let U=O[I.id];U===void 0&&(U={},O[I.id]=U);let q=U[D];return q===void 0&&(q=d(l()),U[D]=q),q}function d(w){const L=[],I=[],P=[];for(let D=0;D<n;D++)L[D]=0,I[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:P,object:w,attributes:{},index:null}}function h(w,L,I,P){const D=s.attributes,G=L.attributes;let F=0;const O=I.getAttributes();for(const U in O)if(O[U].location>=0){const k=D[U];let $=G[U];if($===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&($=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&($=w.instanceColor)),k===void 0||k.attribute!==$||$&&k.data!==$.data)return!0;F++}return s.attributesNum!==F||s.index!==P}function _(w,L,I,P){const D={},G=L.attributes;let F=0;const O=I.getAttributes();for(const U in O)if(O[U].location>=0){let k=G[U];k===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(k=w.instanceColor));const $={};$.attribute=k,k&&k.data&&($.data=k.data),D[U]=$,F++}s.attributes=D,s.attributesNum=F,s.index=P}function M(){const w=s.newAttributes;for(let L=0,I=w.length;L<I;L++)w[L]=0}function v(w){f(w,0)}function f(w,L){const I=s.newAttributes,P=s.enabledAttributes,D=s.attributeDivisors;I[w]=1,P[w]===0&&(t.enableVertexAttribArray(w),P[w]=1),D[w]!==L&&(t.vertexAttribDivisor(w,L),D[w]=L)}function m(){const w=s.newAttributes,L=s.enabledAttributes;for(let I=0,P=L.length;I<P;I++)L[I]!==w[I]&&(t.disableVertexAttribArray(I),L[I]=0)}function S(w,L,I,P,D,G,F){F===!0?t.vertexAttribIPointer(w,L,I,D,G):t.vertexAttribPointer(w,L,I,P,D,G)}function y(w,L,I,P){M();const D=P.attributes,G=I.getAttributes(),F=L.defaultAttributeValues;for(const O in G){const U=G[O];if(U.location>=0){let q=D[O];if(q===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),q!==void 0){const k=q.normalized,$=q.itemSize,oe=e.get(q);if(oe===void 0)continue;const X=oe.buffer,Z=oe.type,ie=oe.bytesPerElement,re=Z===t.INT||Z===t.UNSIGNED_INT||q.gpuType===lp;if(q.isInterleavedBufferAttribute){const z=q.data,he=z.isInterleavedBuffer===!0?z.stride:z.itemSize,qe=q.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let Le=0;Le<U.locationSize;Le++)f(U.location+Le,z.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Le=0;Le<U.locationSize;Le++)v(U.location+Le);t.bindBuffer(t.ARRAY_BUFFER,X);for(let Le=0;Le<U.locationSize;Le++)S(U.location+Le,$/U.locationSize,Z,k,he*ie,(qe+$/U.locationSize*Le)*ie,re)}else{if(q.isInstancedBufferAttribute){for(let z=0;z<U.locationSize;z++)f(U.location+z,q.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let z=0;z<U.locationSize;z++)v(U.location+z);t.bindBuffer(t.ARRAY_BUFFER,X);for(let z=0;z<U.locationSize;z++)S(U.location+z,$/U.locationSize,Z,k,$*ie,$/U.locationSize*z*ie,re)}}else if(F!==void 0){const k=F[O];if(k!==void 0)switch(k.length){case 2:t.vertexAttrib2fv(U.location,k);break;case 3:t.vertexAttrib3fv(U.location,k);break;case 4:t.vertexAttrib4fv(U.location,k);break;default:t.vertexAttrib1fv(U.location,k)}}}}m()}function R(){E();for(const w in i){const L=i[w];for(const I in L){const P=L[I];for(const D in P){const G=P[D];for(const F in G)c(G[F].object),delete G[F];delete P[D]}}delete i[w]}}function A(w){if(i[w.id]===void 0)return;const L=i[w.id];for(const I in L){const P=L[I];for(const D in P){const G=P[D];for(const F in G)c(G[F].object),delete G[F];delete P[D]}}delete i[w.id]}function g(w){for(const L in i){const I=i[L];for(const P in I){const D=I[P];if(D[w.id]===void 0)continue;const G=D[w.id];for(const F in G)c(G[F].object),delete G[F];delete D[w.id]}}}function x(w){for(const L in i){const I=i[L],P=w.isInstancedMesh===!0?w.id:0,D=I[P];if(D!==void 0){for(const G in D){const F=D[G];for(const O in F)c(F[O].object),delete F[O];delete D[G]}delete I[P],Object.keys(I).length===0&&delete i[L]}}}function E(){C(),o=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:M,enableAttribute:v,disableUnusedAttributes:m}}function dT(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let h=0;h<c;h++)d+=u[h];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function hT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(g){return!(g!==ki&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){const x=g===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==$n&&g!==Ei&&!x&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(Je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),R=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:y,maxSamples:R,samples:A}}function pT(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Mr,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const h=p.length!==0||d||i!==0||r;return r=d,i=p.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){n=c(p,d,0)},this.setState=function(p,d,h){const _=p.clippingPlanes,M=p.clipIntersection,v=p.clipShadows,f=t.get(p);if(!r||_===null||_.length===0||s&&!v)s?c(null):u();else{const m=s?0:i,S=m*4;let y=f.clippingState||null;l.value=y,y=c(_,d,S,h);for(let R=0;R!==S;++R)y[R]=n[R];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(p,d,h,_){const M=p!==null?p.length:0;let v=null;if(M!==0){if(v=l.value,_!==!0||v===null){const f=h+M*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let S=0,y=h;S!==M;++S,y+=4)o.copy(p[S]).applyMatrix4(m,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class Rp extends An{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new So(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:as});s.uniforms.tEquirect.value=n;const o=new gt(r,s),a=n.minFilter;return n.minFilter===Rr&&(n.minFilter=Dn),new th(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const b0=256,mT=3,gT=20,px=256,mx=16,vT=3,_T=new Y,xT=new Ge;class Na{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new th(1,10,null),this._boxMesh=new gt(new So(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=_T}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(xT));const v=new th(i,r,c);return v.position.copy(a),v.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=_,e.background=M,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=L0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=P0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(b0,Vy(e))}_fromTexture(e,n){e.mapping===lo||e.mapping===Ra?this._setSize(e.image.length===0?b0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=C0(e,!1,!1),i=Math.log2(e)-mT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=C0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===lo||e.mapping===Ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=L0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=P0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ST(),this._integrationMaterial=MT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/mx);for(let o=0;o<=i;o++){const a=Na.lodToRoughness(o,i);if(o>i-vT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(px*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=yT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function C0(t,e,n){return new Rp(t,{minFilter:Rr,generateMipmaps:e,type:Tn,colorSpace:Iu,depthBuffer:n})}function Ha(t,e,n){return new Zn({name:t,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:n,side:Bn,blending:as,depthTest:!1,depthWrite:!1})}function ST(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${px}u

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
	`)}function MT(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mx}},`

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
	`)}function yT(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gT}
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
	`)}function P0(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function L0(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ET(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Uc||h===Fc)if(e.has(d)){const _=e.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const M=new Rp(_.height);return M.fromEquirectangularTexture(t,d),e.set(d,M),d.addEventListener("dispose",u),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const h=d.mapping,_=h===Uc||h===Fc,M=h===lo||h===Ra;if(_||M){let v=n.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Na(t)),v=_?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const m=d.image;return _&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new Na(t)),v=_?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",c),v.texture):null}}}return d}function a(d,h){return h===Uc?d.mapping=lo:h===Fc&&(d.mapping=Ra),d}function l(d){let h=0;const _=6;for(let M=0;M<_;M++)d[M]!==void 0&&h++;return h===_}function u(d){const h=d.target;h.removeEventListener("dispose",u);const _=e.get(h);_!==void 0&&(e.delete(h),_.dispose())}function c(d){const h=d.target;h.removeEventListener("dispose",c);const _=n.get(h);_!==void 0&&(n.delete(h),_.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function wT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&eu("WebGLRenderer: "+i+" extension not supported."),r}}}function TT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),n.memory.geometries++),M}function c(_){const M=_.attributes;for(const v in M)e.update(M[v],t.ARRAY_BUFFER)}function p(_){const M=_.index,v=_.attributes.position;let f=0;if(v===void 0)return;const m=M!==null?M.array.length:v.array.length/3-1,S=v.count>=65535?tx:ex,y=new S(Math.ceil(m/3)*6,1),R=y.array;if(M!==null){const g=M.array;f=M.version;for(let x=0,E=0;x<m;x+=3){const C=g[x+0],w=g[x+1],L=g[x+2];R[E++]=C,R[E++]=w,R[E++]=w,R[E++]=L,R[E++]=L,R[E++]=C}}else{f=v.version;for(let g=0,x=0;g<m;g+=3){const E=g+0,C=g+1,w=g+2;R[x++]=E,R[x++]=C,R[x++]=C,R[x++]=w,R[x++]=w,R[x++]=E}}y.version=f;const A=s.get(_);A&&e.remove(A),s.set(_,y)}function d(_){const M=s.get(_);if(M){const v=_.index;v!==null&&M.version<v.version&&p(_)}else p(_);return s.get(_)}function h(){for(const _ in r){const M=r[_].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:d,dispose:h}}function AT(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){t.drawElements(i,d,s,p*o),n.update(d,i,1)}function u(p,d,h){h!==0&&(t.drawElementsInstanced(i,d,s,p*o,h),n.update(d,i,h))}function c(p,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,h);let M=0;for(let v=0;v<h;v++)M+=d[v];n.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function RT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function bT(t,e,n){const i=new WeakMap,r=new Ut;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==p){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var h=C;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let R=a.attributes.position.count*y,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const g=new Float32Array(R*A*4*p),x=new Q_(g,R,A,p);x.type=Ei,x.needsUpdate=!0;const E=y*4;for(let w=0;w<p;w++){const L=f[w],I=m[w],P=S[w],D=R*A*4*w;for(let G=0;G<L.count;G++){const F=G*E;_===!0&&(r.fromBufferAttribute(L,G),g[D+F+0]=r.x,g[D+F+1]=r.y,g[D+F+2]=r.z,g[D+F+3]=0),M===!0&&(r.fromBufferAttribute(I,G),g[D+F+4]=r.x,g[D+F+5]=r.y,g[D+F+6]=r.z,g[D+F+7]=0),v===!0&&(r.fromBufferAttribute(P,G),g[D+F+8]=r.x,g[D+F+9]=r.y,g[D+F+10]=r.z,g[D+F+11]=P.itemSize===4?r.w:1)}}d={count:p,texture:x,size:new Ve(R,A)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let v=0;v<u.length;v++)_+=u[v];const M=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function CT(t,e,n,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,p=u.geometry,d=e.get(u,p);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const h=u.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const PT={[np]:"LINEAR_TONE_MAPPING",[ip]:"REINHARD_TONE_MAPPING",[rp]:"CINEON_TONE_MAPPING",[tc]:"ACES_FILMIC_TONE_MAPPING",[op]:"AGX_TONE_MAPPING",[ap]:"NEUTRAL_TONE_MAPPING",[sp]:"CUSTOM_TONE_MAPPING"};function LT(t,e,n,i,r,s){const o=new An(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Cn;c.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new St([0,2,0,0,2,0],2));const p=new lx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new gt(c,p),h=new Ap(-1,1,1,-1,0,1);let _=null,M=null,v=!1,f,m=null,S=[],y=!1;this.setSize=function(R,A){o.setSize(R,A),a!==null&&a.setSize(R,A),l!==null&&l.setSize(R,A);for(let g=0;g<S.length;g++){const x=S[g];x.setSize&&x.setSize(R,A)}},this.setEffects=function(R){S=R,y=S.length>0&&S[0].isRenderPass===!0;const A=o.width,g=o.height;S.length>0&&a===null&&(a=new An(A,g,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new An(A,g,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&S.some(E=>E.needsDepthTexture===!0);x!==(o.depthTexture!==null)&&(x===!0&&u===null&&(u=new fo(A,g),s===!0&&(u.format=br,u.type=uo)),o.dispose(),o.depthTexture=x?u:null,o.resolveDepthBuffer=x,o.storeMultisampledDepthBuffer=x);for(let E=0;E<S.length;E++){const C=S[E];C.setSize&&C.setSize(A,g),x&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(R,A){if(v||R.toneMapping===rr&&S.length===0)return!1;if(m=A,A!==null){const g=A.width,x=A.height;(o.width!==g||o.height!==x)&&this.setSize(g,x)}return y===!1&&R.setRenderTarget(o),f=R.toneMapping,R.toneMapping=rr,!0},this.hasRenderPass=function(){return y},this.end=function(R,A){R.toneMapping=f,v=!0;let g=o,x=a;for(let E=0;E<S.length;E++){const C=S[E];C.enabled!==!1&&(C.render(R,x,g,A),C.needsSwap!==!1&&(g=x,x=x===a?l:a))}if(_!==R.outputColorSpace||M!==R.toneMapping){_=R.outputColorSpace,M=R.toneMapping,p.defines={},ct.getTransfer(_)===_t&&(p.defines.SRGB_TRANSFER="");const E=PT[M];E&&(p.defines[E]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(m),R.render(d,h),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),p.dispose()}}const gx=new mn,vx=new fo(1,1),_x=new sx(1),xx=new Q_,Sx=new Qy,Mx=new rx,I0=[],N0=[],D0=new Float32Array(16),U0=new Float32Array(9),F0=new Float32Array(4);function Mo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=I0[r];if(s===void 0&&(s=new Float32Array(r),I0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function $t(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Kt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function sc(t,e){let n=N0[e];n===void 0&&(n=new Int32Array(e),N0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function IT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function NT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2fv(this.addr,e),Kt(n,e)}}function DT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if($t(n,e))return;t.uniform3fv(this.addr,e),Kt(n,e)}}function UT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4fv(this.addr,e),Kt(n,e)}}function FT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Kt(n,e)}else{if($t(n,i))return;F0.set(i),t.uniformMatrix2fv(this.addr,!1,F0),Kt(n,i)}}function OT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Kt(n,e)}else{if($t(n,i))return;U0.set(i),t.uniformMatrix3fv(this.addr,!1,U0),Kt(n,i)}}function BT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if($t(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Kt(n,e)}else{if($t(n,i))return;D0.set(i),t.uniformMatrix4fv(this.addr,!1,D0),Kt(n,i)}}function kT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function zT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2iv(this.addr,e),Kt(n,e)}}function HT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3iv(this.addr,e),Kt(n,e)}}function GT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4iv(this.addr,e),Kt(n,e)}}function VT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function WT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if($t(n,e))return;t.uniform2uiv(this.addr,e),Kt(n,e)}}function XT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if($t(n,e))return;t.uniform3uiv(this.addr,e),Kt(n,e)}}function qT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if($t(n,e))return;t.uniform4uiv(this.addr,e),Kt(n,e)}}function oc(t){return t.version===0&&(t.compareFunction=K_,t.needsUpdate=!0),t}function YT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=oc(vx):s=gx,n.setTexture2D(e||s,r)}function $T(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Sx,r)}function KT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=oc(_x):s=Mx,n.setTextureCube(e||s,r)}function ZT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||xx,r)}function QT(t){switch(t){case 5126:return IT;case 35664:return NT;case 35665:return DT;case 35666:return UT;case 35674:return FT;case 35675:return OT;case 35676:return BT;case 5124:case 35670:return kT;case 35667:case 35671:return zT;case 35668:case 35672:return HT;case 35669:case 35673:return GT;case 5125:return VT;case 36294:return WT;case 36295:return XT;case 36296:return qT;case 35678:case 36198:case 36298:case 36306:case 35682:return YT;case 35679:case 36299:case 36307:return $T;case 35680:case 36300:case 36308:case 36293:return KT;case 36289:case 36303:case 36311:case 36292:return ZT}}function JT(t,e){t.uniform1fv(this.addr,e)}function jT(t,e){const n=Mo(e,this.size,2);t.uniform2fv(this.addr,n)}function eA(t,e){const n=Mo(e,this.size,3);t.uniform3fv(this.addr,n)}function tA(t,e){const n=Mo(e,this.size,4);t.uniform4fv(this.addr,n)}function nA(t,e){const n=Mo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function iA(t,e){const n=Mo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function rA(t,e){const n=Mo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function sA(t,e){t.uniform1iv(this.addr,e)}function oA(t,e){t.uniform2iv(this.addr,e)}function aA(t,e){t.uniform3iv(this.addr,e)}function lA(t,e){t.uniform4iv(this.addr,e)}function uA(t,e){t.uniform1uiv(this.addr,e)}function cA(t,e){t.uniform2uiv(this.addr,e)}function fA(t,e){t.uniform3uiv(this.addr,e)}function dA(t,e){t.uniform4uiv(this.addr,e)}function hA(t,e,n){const i=this.cache,r=e.length,s=sc(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=oc(vx):o=gx;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function pA(t,e,n){const i=this.cache,r=e.length,s=sc(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Sx,s[o])}function mA(t,e,n){const i=this.cache,r=e.length,s=sc(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=oc(_x):o=Mx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function gA(t,e,n){const i=this.cache,r=e.length,s=sc(n,r);$t(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||xx,s[o])}function vA(t){switch(t){case 5126:return JT;case 35664:return jT;case 35665:return eA;case 35666:return tA;case 35674:return nA;case 35675:return iA;case 35676:return rA;case 5124:case 35670:return sA;case 35667:case 35671:return oA;case 35668:case 35672:return aA;case 35669:case 35673:return lA;case 5125:return uA;case 36294:return cA;case 36295:return fA;case 36296:return dA;case 35678:case 36198:case 36298:case 36306:case 35682:return hA;case 35679:case 36299:case 36307:return pA;case 35680:case 36300:case 36308:case 36293:return mA;case 36289:case 36303:case 36311:case 36292:return gA}}class _A{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=QT(n.type)}}class xA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=vA(n.type)}}class SA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const uf=/(\w+)(\])?(\[|\.)?/g;function O0(t,e){t.seq.push(e),t.map[e.id]=e}function MA(t,e,n){const i=t.name,r=i.length;for(uf.lastIndex=0;;){const s=uf.exec(i),o=uf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){O0(n,u===void 0?new _A(a,t,e):new xA(a,t,e));break}else{let p=n.map[a];p===void 0&&(p=new SA(a),O0(n,p)),n=p}}}class nu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);MA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function B0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const yA=37297;let EA=0;function wA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const k0=new je;function TA(t){ct._getMatrix(k0,ct.workingColorSpace,t);const e=`mat3( ${k0.elements.map(n=>n.toFixed(4))} )`;switch(ct.getTransfer(t)){case Nu:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function z0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+wA(t.getShaderSource(e),a)}else return s}function AA(t,e){const n=TA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const RA={[np]:"Linear",[ip]:"Reinhard",[rp]:"Cineon",[tc]:"ACESFilmic",[op]:"AgX",[ap]:"Neutral",[sp]:"Custom"};function bA(t,e){const n=RA[e];return n===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const bl=new Y;function CA(){ct.getLuminanceCoefficients(bl);const t=bl.x.toFixed(4),e=bl.y.toFixed(4),n=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function LA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function IA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ko(t){return t!==""}function H0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function G0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const NA=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(t){return t.replace(NA,DA)}function DA(t,e){const n=ot[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nh(n)}const UA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function V0(t){return t.replace(UA,FA)}function FA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function W0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const OA={[Kl]:"SHADOWMAP_TYPE_PCF",[$o]:"SHADOWMAP_TYPE_VSM"};function BA(t){return OA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const kA={[Ra]:"ENVMAP_MODE_REFRACTION"};function zA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":kA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const HA={[ec]:"ENVMAP_BLENDING_MULTIPLY",[Ay]:"ENVMAP_BLENDING_MIX",[Ry]:"ENVMAP_BLENDING_ADD"};function GA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":HA[t.combine]||"ENVMAP_BLENDING_NONE"}function VA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=BA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=zA(n),p=GA(n),d=PA(n),h=LA(s),_=r.createProgram();let M,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Ko).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(Ko).join(`
`),v.length>0&&(v+=`
`)):(M=[W0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),v=[W0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==rr?"#define TONE_MAPPING":"",n.toneMapping!==rr?ot.tonemapping_pars_fragment:"",n.toneMapping!==rr?bA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,AA("linearToOutputTexel",n.outputColorSpace),CA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ko).join(`
`)),o=nh(o),o=H0(o,n),o=G0(o,n),a=nh(a),a=H0(a,n),a=G0(a,n),o=V0(o),a=V0(a),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",n.glslVersion===e0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===e0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const m=f+M+o,S=f+v+a,y=B0(r,r.VERTEX_SHADER,m),R=B0(r,r.FRAGMENT_SHADER,S);r.attachShader(_,y),r.attachShader(_,R),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(C){if(t.debug.checkShaderErrors){const w=r.getProgramInfoLog(_)||"",L=r.getShaderInfoLog(y)||"",I=r.getShaderInfoLog(R)||"",P=w.trim(),D=L.trim(),G=I.trim();let F=!0,O=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,y,R);else{const U=z0(r,y,"vertex"),q=z0(r,R,"fragment");mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+U+`
`+q)}else P!==""?Je("WebGLProgram: Program Info Log:",P):(D===""||G==="")&&(O=!1);O&&(C.diagnostics={runnable:F,programLog:P,vertexShader:{log:D,prefix:M},fragmentShader:{log:G,prefix:v}})}r.deleteShader(y),r.deleteShader(R),g=new nu(r,_),x=IA(r,_)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(_,yA)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=EA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=R,this}let WA=0;class XA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new qA(e),n.set(e,i)),i}}class qA{constructor(e){this.id=WA++,this.code=e,this.usedTimes=0}}function YA(t){return t===ms||t===Pu||t===Lu}function $A(t,e,n,i,r,s){const o=new J_,a=new XA,l=new Set,u=[],c=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,x,E,C,w,L){const I=C.fog,P=w.geometry,D=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,G=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,F=e.get(g.envMap||D,G),O=d[g.type];let U=i.precision;g.precision!==null&&(U=i.getMaxPrecision(g.precision),U!==g.precision&&Je("WebGLProgram.getParameters:",g.precision,"not supported, using",U,"instead."));const q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,k=q!==void 0?q.length:0;let $=0;P.morphAttributes.position!==void 0&&($=1),P.morphAttributes.normal!==void 0&&($=2),P.morphAttributes.color!==void 0&&($=3);let oe,X,Z,ie;if(O){const xe=Ui[O];oe=xe.vertexShader,X=xe.fragmentShader}else{oe=g.vertexShader,X=g.fragmentShader;const xe=a.getVertexShaderStage(g),st=a.getFragmentShaderStage(g);a.update(g,xe,st),Z=xe.id,ie=st.id}const re=t.getRenderTarget(),z=t.state.buffers.depth.getReversed(),he=w.isInstancedMesh===!0,qe=w.isBatchedMesh===!0,Le=!!g.map,$e=!!g.matcap,Ye=!!F,De=Ye&&F.isPMREMTexture===!0,it=!!g.aoMap,ye=!!g.lightMap,Te=!!g.bumpMap&&g.wireframe===!1,Ne=!!g.normalMap,rt=!!g.displacementMap,J=!!g.emissiveMap,ae=!!g.metalnessMap,ge=!!g.roughnessMap,Xe=g.anisotropy>0,V=g.clearcoat>0,Mt=g.diffuseRoughness>0,nt=g.dispersion>0,vt=g.retroreflectivity>0,Re=g.iridescence>0,Et=g.sheen>0,Ue=g.transmission>0,Ke=Xe&&!!g.anisotropyMap,N=V&&!!g.clearcoatMap,T=V&&!!g.clearcoatNormalMap,Q=V&&!!g.clearcoatRoughnessMap,pe=Mt&&!!g.diffuseRoughnessMap,fe=Re&&!!g.iridescenceMap,Me=Re&&!!g.iridescenceThicknessMap,Ee=Et&&!!g.sheenColorMap,le=Et&&!!g.sheenRoughnessMap,ce=!!g.specularMap,_e=!!g.specularColorMap,B=!!g.specularIntensityMap,ue=Ue&&!!g.transmissionMap,se=Ue&&!!g.thicknessMap,we=!!g.gradientMap,Se=!!g.alphaMap,H=g.alphaTest>0,te=!!g.alphaHash,de=!!g.extensions;let K=rr;g.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(K=t.toneMapping);const me=De?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Oe={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:oe,fragmentShader:X,defines:g.defines,customVertexShaderID:Z,customFragmentShaderID:ie,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:U,batching:qe,batchingColor:qe&&w._colorsTexture!==null,instancing:he,instancingColor:he&&w.instanceColor!==null,instancingMorph:he&&w.morphTexture!==null,outputColorSpace:re===null?t.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Le,matcap:$e,envMap:Ye,envMapMode:Ye&&F.mapping,envMapPMREM:De,envMapMaxLod:De?me.length-1:null,envMapSize:De?me[0].width:null,aoMap:it,lightMap:ye,bumpMap:Te,normalMap:Ne,displacementMap:rt,emissiveMap:J,normalMapObjectSpace:Ne&&g.normalMapType===Py,normalMapTangentSpace:Ne&&g.normalMapType===co,packedNormalMap:Ne&&g.normalMapType===co&&YA(g.normalMap.format),metalnessMap:ae,roughnessMap:ge,anisotropy:Xe,anisotropyMap:Ke,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Mt,diffuseRoughnessMap:pe,dispersion:nt,retroreflection:vt,iridescence:Re,iridescenceMap:fe,iridescenceThicknessMap:Me,sheen:Et,sheenColorMap:Ee,sheenRoughnessMap:le,specularMap:ce,specularColorMap:_e,specularIntensityMap:B,transmission:Ue,transmissionMap:ue,thicknessMap:se,gradientMap:we,opaque:g.transparent===!1&&g.blending===aa&&g.alphaToCoverage===!1,alphaMap:Se,alphaTest:H,alphaHash:te,combine:g.combine,mapUv:Le&&h(g.map.channel),aoMapUv:it&&h(g.aoMap.channel),lightMapUv:ye&&h(g.lightMap.channel),bumpMapUv:Te&&h(g.bumpMap.channel),normalMapUv:Ne&&h(g.normalMap.channel),displacementMapUv:rt&&h(g.displacementMap.channel),emissiveMapUv:J&&h(g.emissiveMap.channel),metalnessMapUv:ae&&h(g.metalnessMap.channel),roughnessMapUv:ge&&h(g.roughnessMap.channel),anisotropyMapUv:Ke&&h(g.anisotropyMap.channel),clearcoatMapUv:N&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:le&&h(g.sheenRoughnessMap.channel),specularMapUv:ce&&h(g.specularMap.channel),specularColorMapUv:_e&&h(g.specularColorMap.channel),specularIntensityMapUv:B&&h(g.specularIntensityMap.channel),transmissionMapUv:ue&&h(g.transmissionMap.channel),thicknessMapUv:se&&h(g.thicknessMap.channel),alphaMapUv:Se&&h(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ne||Xe),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(Le||Se),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&Ne===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:z,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:$,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:L.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&E.length>0,shadowMapType:t.shadowMap.type,toneMapping:K,decodeVideoTexture:Le&&g.map.isVideoTexture===!0&&ct.getTransfer(g.map.colorSpace)===_t,decodeVideoTextureEmissive:J&&g.emissiveMap.isVideoTexture===!0&&ct.getTransfer(g.emissiveMap.colorSpace)===_t,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Mi,flipSided:g.side===Bn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:de&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&g.extensions.multiDraw===!0||qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Oe.vertexUv1s=l.has(1),Oe.vertexUv2s=l.has(2),Oe.vertexUv3s=l.has(3),l.clear(),Oe}function M(g){const x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(const E in g.defines)x.push(E),x.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(v(x,g),f(x,g),x.push(t.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function v(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function f(g,x){o.disableAll(),x.instancing&&o.enable(0),x.instancingColor&&o.enable(1),x.instancingMorph&&o.enable(2),x.matcap&&o.enable(3),x.envMap&&o.enable(4),x.normalMapObjectSpace&&o.enable(5),x.normalMapTangentSpace&&o.enable(6),x.clearcoat&&o.enable(7),x.iridescence&&o.enable(8),x.alphaTest&&o.enable(9),x.vertexColors&&o.enable(10),x.vertexAlphas&&o.enable(11),x.vertexUv1s&&o.enable(12),x.vertexUv2s&&o.enable(13),x.vertexUv3s&&o.enable(14),x.vertexTangents&&o.enable(15),x.anisotropy&&o.enable(16),x.alphaHash&&o.enable(17),x.batching&&o.enable(18),x.dispersion&&o.enable(19),x.retroreflection&&o.enable(24),x.diffuseRoughness&&o.enable(25),x.batchingColor&&o.enable(20),x.gradientMap&&o.enable(21),x.packedNormalMap&&o.enable(22),x.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),x.numLightProbeGrids>0&&o.enable(22),x.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function m(g){const x=d[g.type];let E;if(x){const C=Ui[x];E=Ia.clone(C.uniforms)}else E=g.uniforms;return E}function S(g,x){let E=c.get(x);return E!==void 0?++E.usedTimes:(E=new VA(t,x,g,r),u.push(E),c.set(x,E)),E}function y(g){if(--g.usedTimes===0){const x=u.indexOf(g);u[x]=u[u.length-1],u.pop(),c.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function A(){a.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:m,acquireProgram:S,releaseProgram:y,releaseShaderCache:R,programs:u,dispose:A}}function KA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function ZA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function X0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function q0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,_,M,v,f){let m=t[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:_,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:v,group:f},t[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=_,m.materialVariant=o(d),m.groupOrder=M,m.renderOrder=d.renderOrder,m.z=v,m.group=f),e++,m}function l(d,h,_,M,v,f,m){m.reversedDepth===!0&&(v=-v);const S=a(d,h,_,M,v,f);_.transmission>0?i.push(S):_.transparent===!0?r.push(S):n.push(S)}function u(d,h,_,M,v,f){const m=a(d,h,_,M,v,f);_.transmission>0?i.unshift(m):_.transparent===!0?r.unshift(m):n.unshift(m)}function c(d,h){n.length>1&&n.sort(d||ZA),i.length>1&&i.sort(h||X0),r.length>1&&r.sort(h||X0)}function p(){for(let d=e,h=t.length;d<h;d++){const _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:p,sort:c}}function QA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new q0,t.set(i,[o])):r>=s.length?(o=new q0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function JA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new Ge};break;case"SpotLight":n={position:new Y,direction:new Y,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function jA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let e2=0;function t2(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function n2(t){const e=new JA,n=jA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Y);const r=new Y,s=new Rt,o=new Rt;function a(u){let c=0,p=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let h=0,_=0,M=0,v=0,f=0,m=0,S=0,y=0,R=0,A=0,g=0,x=0,E=0,C=0;u.sort(t2);for(let L=0,I=u.length;L<I;L++){const P=u[L],D=P.color,G=P.intensity,F=P.distance;let O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ms?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=D.r*G,p+=D.g*G,d+=D.b*G;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],G);C++}else if(P.isSunLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,k=n.get(P);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[_]=k,i.sunShadowMap[_]=O;const $=q.getViewportCount();for(let oe=0;oe<$;oe++)i.sunShadowMatrix[M+oe]=q.getMatrix(oe),i.sunShadowCascade[M+oe]=q._cascadeData[oe];M+=$,_++}i.sun[h]=U,h++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,k=n.get(P);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.directionalShadow[v]=k,i.directionalShadowMap[v]=O,i.directionalShadowMatrix[v]=P.shadow.matrix,R++}i.directional[v]=U,v++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(D).multiplyScalar(G),U.distance=F,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[m]=U;const q=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,q.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[m]=q.matrix,P.castShadow){const k=n.get(P);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.spotShadow[m]=k,i.spotShadowMap[m]=O,g++}m++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(D).multiplyScalar(G),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=U,S++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const q=P.shadow,k=n.get(P);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,i.pointShadow[f]=k,i.pointShadowMap[f]=O,i.pointShadowMatrix[f]=P.shadow.matrix,A++}i.point[f]=U,f++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(G),U.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[y]=U,y++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=p,i.ambient[2]=d;const w=i.hash;(w.sunLength!==h||w.directionalLength!==v||w.pointLength!==f||w.spotLength!==m||w.rectAreaLength!==S||w.hemiLength!==y||w.numSunShadows!==_||w.numDirectionalShadows!==R||w.numPointShadows!==A||w.numSpotShadows!==g||w.numSpotMaps!==x||w.numLightProbes!==C)&&(i.sun.length=h,i.directional.length=v,i.spot.length=m,i.rectArea.length=S,i.point.length=f,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,w.sunLength=h,w.directionalLength=v,w.pointLength=f,w.spotLength=m,w.rectAreaLength=S,w.hemiLength=y,w.numSunShadows=_,w.numDirectionalShadows=R,w.numPointShadows=A,w.numSpotShadows=g,w.numSpotMaps=x,w.numLightProbes=C,i.version=e2++)}function l(u,c){let p=0,d=0,h=0,_=0,M=0,v=0;const f=c.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const y=u[m];if(y.isSunLight){const R=i.sun[p];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(f),p++}else if(y.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),d++}else if(y.isSpotLight){const R=i.spot[_];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),_++}else if(y.isRectAreaLight){const R=i.rectArea[M];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),o.identity(),s.copy(y.matrixWorld),s.premultiply(f),o.extractRotation(s),R.halfWidth.set(y.width*.5,0,0),R.halfHeight.set(0,y.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const R=i.point[h];R.position.setFromMatrixPosition(y.matrixWorld),R.position.applyMatrix4(f),h++}else if(y.isHemisphereLight){const R=i.hemi[v];R.direction.setFromMatrixPosition(y.matrixWorld),R.direction.transformDirection(f),v++}}}return{setup:a,setupView:l,state:i}}function Y0(t){const e=new n2(t),n=[],i=[],r=[];function s(p){c.camera=p,n.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):n.push(p)}function a(p){i.push(p)}function l(){e.setup(n),r.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function u(p){e.setupView(n,p)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function i2(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Y0(t),e.set(r,[a])):s>=o.length?(a=new Y0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const r2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s2=`uniform sampler2D shadow_pass;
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
}`,o2=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],a2=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],$0=new Rt,Bo=new Y,cf=new Y;function l2(t,e,n){let i=new La;const r=new Ve,s=new Ve,o=new Ut,a=new M1,l=new y1,u={},c=n.maxTextureSize,p={[ps]:Bn,[Bn]:ps,[Mi]:Mi},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:r2,fragmentShader:s2}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const _=new Cn;_.setAttribute("position",new or(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new gt(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kl;let f=this.type;this.render=function(A,g,x){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;this.type===O_&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kl);const E=t.getRenderTarget(),C=t.getActiveCubeFace(),w=t.getActiveMipmapLevel(),L=t.state;L.setBlending(as),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=f!==this.type;I&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(D=>D.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,D=A.length;P<D;P++){const G=A[P],F=G.shadow;if(F===void 0){Je("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);const O=F.getFrameExtents();r.multiply(O),s.copy(F.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/O.x),r.x=s.x*O.x,F.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/O.y),r.y=s.y*O.y,F.mapSize.y=s.y));const U=t.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===$o){if(G.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new An(r.x,r.y,{format:ms,type:Tn,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new fo(r.x,r.y,Ei),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=zr,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=rn,F.map.depthTexture.magFilter=rn}else G.isPointLight?(F.map=new Rp(r.x),F.map.depthTexture=new sx(r.x,Gi)):(F.map=new An(r.x,r.y),F.map.depthTexture=new fo(r.x,r.y,Gi)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=zr,this.type===Kl?(F.map.depthTexture.compareFunction=U?$_:Y_,F.map.depthTexture.minFilter=Dn,F.map.depthTexture.magFilter=Dn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=rn,F.map.depthTexture.magFilter=rn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);const q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,x);const k=F.camera.layers.mask&4294967294?F.camera.layers:x.layers;for(let $=0;$<q;$++){const oe=F.getCamera($);if(G.isPointLight){const X=F.camera,Z=F.matrix,ie=G.distance||X.far;ie!==X.far&&(X.far=ie,X.updateProjectionMatrix()),Bo.setFromMatrixPosition(G.matrixWorld),X.position.copy(Bo),cf.copy(X.position),cf.add(o2[$]),X.up.copy(a2[$]),X.lookAt(cf),X.updateMatrixWorld(),Z.makeTranslation(-Bo.x,-Bo.y,-Bo.z),$0.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),F._frustum.setFromProjectionMatrix($0,X.coordinateSystem,X.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)t.setRenderTarget(F.map,$),t.clear();else{$===0&&(t.setRenderTarget(F.map),t.clear());const X=F.getViewport($);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),L.viewport(o)}i=F.getFrustum($),y(g,x,oe,G,k,this.type)}F.isPointLightShadow!==!0&&this.type===$o&&m(F,x),F.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(E,C,w)};function m(A,g){const x=e.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new An(r.x,r.y,{format:ms,type:Tn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(g,null,x,d,M,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(g,null,x,h,M,null)}function S(A,g,x,E){let C=null;const w=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)C=w;else if(C=x.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=C.uuid,I=g.uuid;let P=u[L];P===void 0&&(P={},u[L]=P);let D=P[I];D===void 0&&(D=C.clone(),P[I]=D,g.addEventListener("dispose",R)),C=D}if(C.visible=g.visible,C.wireframe=g.wireframe,E===$o?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:p[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const L=t.properties.get(C);L.light=x}return C}function y(A,g,x,E,C,w){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===$o)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);const P=e.update(A),D=A.material;if(Array.isArray(D)){const G=P.groups;for(let F=0,O=G.length;F<O;F++){const U=G[F],q=D[U.materialIndex];if(q&&q.visible){const k=S(A,q,E,w);A.onBeforeShadow(t,A,g,x,P,k,U),t.renderBufferDirect(x,null,P,k,A,U),A.onAfterShadow(t,A,g,x,P,k,U)}}}else if(D.visible){const G=S(A,D,E,w);A.onBeforeShadow(t,A,g,x,P,G,null),t.renderBufferDirect(x,null,P,G,A,null),A.onAfterShadow(t,A,g,x,P,G,null)}}const I=A.children;for(let P=0,D=I.length;P<D;P++)y(I[P],g,x,E,C,w)}function R(A){A.target.removeEventListener("dispose",R);for(const x in u){const E=u[x],C=A.target.uuid;C in E&&(E[C].dispose(),delete E[C])}}}function u2(t,e){function n(){let B=!1;const ue=new Ut;let se=null;const we=new Ut(0,0,0,0);return{setMask:function(Se){se!==Se&&!B&&(t.colorMask(Se,Se,Se,Se),se=Se)},setLocked:function(Se){B=Se},setClear:function(Se,H,te,de,K){K===!0&&(Se*=de,H*=de,te*=de),ue.set(Se,H,te,de),we.equals(ue)===!1&&(t.clearColor(Se,H,te,de),we.copy(ue))},reset:function(){B=!1,se=null,we.set(-1,0,0,0)}}}function i(){let B=!1,ue=!1,se=null,we=null,Se=null;return{setReversed:function(H){if(ue!==H){const te=e.get("EXT_clip_control");H?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),ue=H;const de=Se;Se=null,this.setClear(de)}},getReversed:function(){return ue},setTest:function(H){H?z(t.DEPTH_TEST):he(t.DEPTH_TEST)},setMask:function(H){se!==H&&!B&&(t.depthMask(H),se=H)},setFunc:function(H){if(ue&&(H=Hy[H]),we!==H){switch(H){case md:t.depthFunc(t.NEVER);break;case gd:t.depthFunc(t.ALWAYS);break;case vd:t.depthFunc(t.LESS);break;case Aa:t.depthFunc(t.LEQUAL);break;case _d:t.depthFunc(t.EQUAL);break;case xd:t.depthFunc(t.GEQUAL);break;case Sd:t.depthFunc(t.GREATER);break;case Md:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}we=H}},setLocked:function(H){B=H},setClear:function(H){Se!==H&&(Se=H,ue&&(H=1-H),t.clearDepth(H))},reset:function(){B=!1,se=null,we=null,Se=null,ue=!1}}}function r(){let B=!1,ue=null,se=null,we=null,Se=null,H=null,te=null,de=null,K=null;return{setTest:function(me){B||(me?z(t.STENCIL_TEST):he(t.STENCIL_TEST))},setMask:function(me){ue!==me&&!B&&(t.stencilMask(me),ue=me)},setFunc:function(me,Oe,xe){(se!==me||we!==Oe||Se!==xe)&&(t.stencilFunc(me,Oe,xe),se=me,we=Oe,Se=xe)},setOp:function(me,Oe,xe){(H!==me||te!==Oe||de!==xe)&&(t.stencilOp(me,Oe,xe),H=me,te=Oe,de=xe)},setLocked:function(me){B=me},setClear:function(me){K!==me&&(t.clearStencil(me),K=me)},reset:function(){B=!1,ue=null,se=null,we=null,Se=null,H=null,te=null,de=null,K=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let c={},p={},d={},h=new WeakMap,_=[],M=null,v=!1,f=null,m=null,S=null,y=null,R=null,A=null,g=null,x=new Ge(0,0,0),E=0,C=!1,w=null,L=null,I=null,P=null,D=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,O=0;const U=t.getParameter(t.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=O>=2);let q=null,k={};const $=t.getParameter(t.SCISSOR_BOX),oe=t.getParameter(t.VIEWPORT),X=new Ut().fromArray($),Z=new Ut().fromArray(oe);function ie(B,ue,se,we){const Se=new Uint8Array(4),H=t.createTexture();t.bindTexture(B,H),t.texParameteri(B,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(B,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let te=0;te<se;te++)B===t.TEXTURE_3D||B===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,we,0,t.RGBA,t.UNSIGNED_BYTE,Se):t.texImage2D(ue+te,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Se);return H}const re={};re[t.TEXTURE_2D]=ie(t.TEXTURE_2D,t.TEXTURE_2D,1),re[t.TEXTURE_CUBE_MAP]=ie(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[t.TEXTURE_2D_ARRAY]=ie(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),re[t.TEXTURE_3D]=ie(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(t.DEPTH_TEST),o.setFunc(Aa),Te(!1),Ne(Qm),z(t.CULL_FACE),it(as);function z(B){c[B]!==!0&&(t.enable(B),c[B]=!0)}function he(B){c[B]!==!1&&(t.disable(B),c[B]=!1)}function qe(B,ue){return d[B]!==ue?(t.bindFramebuffer(B,ue),d[B]=ue,B===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=ue),B===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function Le(B,ue){let se=_,we=!1;if(B){se=h.get(ue),se===void 0&&(se=[],h.set(ue,se));const Se=B.textures;if(se.length!==Se.length||se[0]!==t.COLOR_ATTACHMENT0){for(let H=0,te=Se.length;H<te;H++)se[H]=t.COLOR_ATTACHMENT0+H;se.length=Se.length,we=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,we=!0);we&&t.drawBuffers(se)}function $e(B){return M!==B?(t.useProgram(B),M=B,!0):!1}const Ye={[Ns]:t.FUNC_ADD,[uy]:t.FUNC_SUBTRACT,[cy]:t.FUNC_REVERSE_SUBTRACT};Ye[fy]=t.MIN,Ye[dy]=t.MAX;const De={[hy]:t.ZERO,[py]:t.ONE,[my]:t.SRC_COLOR,[B_]:t.SRC_ALPHA,[My]:t.SRC_ALPHA_SATURATE,[xy]:t.DST_COLOR,[vy]:t.DST_ALPHA,[gy]:t.ONE_MINUS_SRC_COLOR,[k_]:t.ONE_MINUS_SRC_ALPHA,[Sy]:t.ONE_MINUS_DST_COLOR,[_y]:t.ONE_MINUS_DST_ALPHA,[yy]:t.CONSTANT_COLOR,[Ey]:t.ONE_MINUS_CONSTANT_COLOR,[wy]:t.CONSTANT_ALPHA,[Ty]:t.ONE_MINUS_CONSTANT_ALPHA};function it(B,ue,se,we,Se,H,te,de,K,me){if(B===as){v===!0&&(he(t.BLEND),v=!1);return}if(v===!1&&(z(t.BLEND),v=!0),B!==ly){if(B!==f||me!==C){if((m!==Ns||R!==Ns)&&(t.blendEquation(t.FUNC_ADD),m=Ns,R=Ns),me)switch(B){case aa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pd:t.blendFunc(t.ONE,t.ONE);break;case Jm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case jm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:mt("WebGLState: Invalid blending: ",B);break}else switch(B){case aa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pd:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Jm:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jm:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",B);break}S=null,y=null,A=null,g=null,x.set(0,0,0),E=0,f=B,C=me}return}Se=Se||ue,H=H||se,te=te||we,(ue!==m||Se!==R)&&(t.blendEquationSeparate(Ye[ue],Ye[Se]),m=ue,R=Se),(se!==S||we!==y||H!==A||te!==g)&&(t.blendFuncSeparate(De[se],De[we],De[H],De[te]),S=se,y=we,A=H,g=te),(de.equals(x)===!1||K!==E)&&(t.blendColor(de.r,de.g,de.b,K),x.copy(de),E=K),f=B,C=!1}function ye(B,ue){B.side===Mi?he(t.CULL_FACE):z(t.CULL_FACE);let se=B.side===Bn;ue&&(se=!se),Te(se),B.blending===aa&&B.transparent===!1?it(as):it(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);const we=B.stencilWrite;a.setTest(we),we&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),J(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?z(t.SAMPLE_ALPHA_TO_COVERAGE):he(t.SAMPLE_ALPHA_TO_COVERAGE)}function Te(B){w!==B&&(B?t.frontFace(t.CW):t.frontFace(t.CCW),w=B)}function Ne(B){B!==oy?(z(t.CULL_FACE),B!==L&&(B===Qm?t.cullFace(t.BACK):B===ay?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):he(t.CULL_FACE),L=B}function rt(B){B!==I&&(F&&t.lineWidth(B),I=B)}function J(B,ue,se){B?(z(t.POLYGON_OFFSET_FILL),(P!==ue||D!==se)&&(P=ue,D=se,o.getReversed()&&(ue=-ue,se=-se),t.polygonOffset(ue,se))):he(t.POLYGON_OFFSET_FILL)}function ae(B){B?z(t.SCISSOR_TEST):he(t.SCISSOR_TEST)}function ge(B){B===void 0&&(B=t.TEXTURE0+G-1),q!==B&&(t.activeTexture(B),q=B)}function Xe(B,ue,se){se===void 0&&(q===null?se=t.TEXTURE0+G-1:se=q);let we=k[se];we===void 0&&(we={type:void 0,texture:void 0},k[se]=we),(we.type!==B||we.texture!==ue)&&(q!==se&&(t.activeTexture(se),q=se),t.bindTexture(B,ue||re[B]),we.type=B,we.texture=ue)}function V(){const B=k[q];B!==void 0&&B.type!==void 0&&(t.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Mt(){try{t.compressedTexImage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function nt(){try{t.compressedTexImage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function vt(){try{t.texSubImage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function Re(){try{t.texSubImage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function Et(){try{t.compressedTexSubImage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function Ke(){try{t.texStorage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function N(){try{t.texStorage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function T(){try{t.texImage2D(...arguments)}catch(B){mt("WebGLState:",B)}}function Q(){try{t.texImage3D(...arguments)}catch(B){mt("WebGLState:",B)}}function pe(B){return p[B]!==void 0?p[B]:t.getParameter(B)}function fe(B,ue){p[B]!==ue&&(t.pixelStorei(B,ue),p[B]=ue)}function Me(B){X.equals(B)===!1&&(t.scissor(B.x,B.y,B.z,B.w),X.copy(B))}function Ee(B){Z.equals(B)===!1&&(t.viewport(B.x,B.y,B.z,B.w),Z.copy(B))}function le(B,ue){let se=u.get(ue);se===void 0&&(se=new WeakMap,u.set(ue,se));let we=se.get(B);we===void 0&&(we=t.getUniformBlockIndex(ue,B.name),t.uniformBlockBinding(ue,we,we),se.set(B,we))}function ce(B,ue,se){const Se=u.get(ue).get(B);l[Se]!==se&&(t.bindBufferBase(t.UNIFORM_BUFFER,Se,se),l[Se]=se)}function _e(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},p={},q=null,k={},d={},l={},h=new WeakMap,_=[],M=null,v=!1,f=null,m=null,S=null,y=null,R=null,A=null,g=null,x=new Ge(0,0,0),E=0,C=!1,w=null,L=null,I=null,P=null,D=null,X.set(0,0,t.canvas.width,t.canvas.height),Z.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:z,disable:he,bindFramebuffer:qe,drawBuffers:Le,useProgram:$e,setBlending:it,setMaterial:ye,setFlipSided:Te,setCullFace:Ne,setLineWidth:rt,setPolygonOffset:J,setScissorTest:ae,activeTexture:ge,bindTexture:Xe,unbindTexture:V,compressedTexImage2D:Mt,compressedTexImage3D:nt,texImage2D:T,texImage3D:Q,pixelStorei:fe,getParameter:pe,updateUBOMapping:le,uniformBlockBinding:ce,texStorage2D:Ke,texStorage3D:N,texSubImage2D:vt,texSubImage3D:Re,compressedTexSubImage2D:Et,compressedTexSubImage3D:Ue,scissor:Me,viewport:Ee,reset:_e}}function c2(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ve,c=new WeakMap,p=new Set;let d;const h=new WeakMap,_=new Set,M=new FinalizationRegistry(N=>_.delete(N));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(N,T){return v?new OffscreenCanvas(N,T):Du("canvas")}function m(N,T,Q){let pe=1;const fe=Ke(N);if((fe.width>Q||fe.height>Q)&&(pe=Q/Math.max(fe.width,fe.height)),pe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Me=Math.floor(pe*fe.width),Ee=Math.floor(pe*fe.height);d===void 0&&(d=f(Me,Ee));const le=T?f(Me,Ee):d;return le.width=Me,le.height=Ee,le.getContext("2d").drawImage(N,0,0,Me,Ee),Je("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Me+"x"+Ee+")."),le}else return"data"in N&&Je("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){t.generateMipmap(N)}function R(N){return N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?t.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function A(N,T,Q,pe,fe,Me=!1){if(N!==null){if(t[N]!==void 0)return t[N];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ee;pe&&(Ee=e.get("EXT_texture_norm16"),Ee||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=T;if(T===t.RED&&(Q===t.FLOAT&&(le=t.R32F),Q===t.HALF_FLOAT&&(le=t.R16F),Q===t.UNSIGNED_BYTE&&(le=t.R8),Q===t.UNSIGNED_SHORT&&Ee&&(le=Ee.R16_EXT),Q===t.SHORT&&Ee&&(le=Ee.R16_SNORM_EXT)),T===t.RED_INTEGER&&(Q===t.UNSIGNED_BYTE&&(le=t.R8UI),Q===t.UNSIGNED_SHORT&&(le=t.R16UI),Q===t.UNSIGNED_INT&&(le=t.R32UI),Q===t.BYTE&&(le=t.R8I),Q===t.SHORT&&(le=t.R16I),Q===t.INT&&(le=t.R32I)),T===t.RG&&(Q===t.FLOAT&&(le=t.RG32F),Q===t.HALF_FLOAT&&(le=t.RG16F),Q===t.UNSIGNED_BYTE&&(le=t.RG8),Q===t.UNSIGNED_SHORT&&Ee&&(le=Ee.RG16_EXT),Q===t.SHORT&&Ee&&(le=Ee.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(Q===t.UNSIGNED_BYTE&&(le=t.RG8UI),Q===t.UNSIGNED_SHORT&&(le=t.RG16UI),Q===t.UNSIGNED_INT&&(le=t.RG32UI),Q===t.BYTE&&(le=t.RG8I),Q===t.SHORT&&(le=t.RG16I),Q===t.INT&&(le=t.RG32I)),T===t.RGB_INTEGER&&(Q===t.UNSIGNED_BYTE&&(le=t.RGB8UI),Q===t.UNSIGNED_SHORT&&(le=t.RGB16UI),Q===t.UNSIGNED_INT&&(le=t.RGB32UI),Q===t.BYTE&&(le=t.RGB8I),Q===t.SHORT&&(le=t.RGB16I),Q===t.INT&&(le=t.RGB32I)),T===t.RGBA_INTEGER&&(Q===t.UNSIGNED_BYTE&&(le=t.RGBA8UI),Q===t.UNSIGNED_SHORT&&(le=t.RGBA16UI),Q===t.UNSIGNED_INT&&(le=t.RGBA32UI),Q===t.BYTE&&(le=t.RGBA8I),Q===t.SHORT&&(le=t.RGBA16I),Q===t.INT&&(le=t.RGBA32I)),T===t.RGB&&(Q===t.UNSIGNED_SHORT&&Ee&&(le=Ee.RGB16_EXT),Q===t.SHORT&&Ee&&(le=Ee.RGB16_SNORM_EXT),Q===t.UNSIGNED_INT_5_9_9_9_REV&&(le=t.RGB9_E5),Q===t.UNSIGNED_INT_10F_11F_11F_REV&&(le=t.R11F_G11F_B10F)),T===t.RGBA){const ce=Me?Nu:ct.getTransfer(fe);Q===t.FLOAT&&(le=t.RGBA32F),Q===t.HALF_FLOAT&&(le=t.RGBA16F),Q===t.UNSIGNED_BYTE&&(le=ce===_t?t.SRGB8_ALPHA8:t.RGBA8),Q===t.UNSIGNED_SHORT&&Ee&&(le=Ee.RGBA16_EXT),Q===t.SHORT&&Ee&&(le=Ee.RGBA16_SNORM_EXT),Q===t.UNSIGNED_SHORT_4_4_4_4&&(le=t.RGBA4),Q===t.UNSIGNED_SHORT_5_5_5_1&&(le=t.RGB5_A1)}return(le===t.R16F||le===t.R32F||le===t.RG16F||le===t.RG32F||le===t.RGBA16F||le===t.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function g(N,T){let Q;return N?T===null||T===Gi||T===uo?Q=t.DEPTH24_STENCIL8:T===Ei?Q=t.DEPTH32F_STENCIL8:T===Ca&&(Q=t.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gi||T===uo?Q=t.DEPTH_COMPONENT24:T===Ei?Q=t.DEPTH_COMPONENT32F:T===Ca&&(Q=t.DEPTH_COMPONENT16),Q}function x(N,T){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==rn&&N.minFilter!==Dn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function E(N){const T=new WeakRef(N);i.get(N).__ref=T,_.add(T),M.register(N,T,T)}function C(N){const T=i.get(N).__ref;T!==void 0&&(_.delete(T),M.unregister(T))}function w(N){I(N.target)}function L(N){P(N.target)}function I(N){N.removeEventListener("dispose",w),C(N),G(N),N.isVideoTexture&&c.delete(N),N.isHTMLTexture&&p.delete(N)}function P(N){N.removeEventListener("dispose",L),C(N),O(N)}function D(){for(const N of _){const T=N.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):I(T))}_.clear(),p.clear()}function G(N){const T=i.get(N);if(T.__webglInit===void 0)return;const Q=N.source,pe=h.get(Q);if(pe){const fe=pe[T.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&F(N),Object.keys(pe).length===0&&h.delete(Q)}i.remove(N)}function F(N){const T=i.get(N);t.deleteTexture(T.__webglTexture);const Q=N.source,pe=h.get(Q);delete pe[T.__cacheKey],o.memory.textures--}function O(N){const T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=N.depthTexture;if(Q&&Q.renderTarget===N&&I(Q),N.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(T.__webglFramebuffer[fe]))for(let Me=0;Me<T.__webglFramebuffer[fe].length;Me++)t.deleteFramebuffer(T.__webglFramebuffer[fe][Me]);else t.deleteFramebuffer(T.__webglFramebuffer[fe]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[fe])}else{if(Array.isArray(T.__webglFramebuffer))for(let fe=0;fe<T.__webglFramebuffer.length;fe++)t.deleteFramebuffer(T.__webglFramebuffer[fe]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let fe=0;fe<T.__webglColorRenderbuffer.length;fe++)T.__webglColorRenderbuffer[fe]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[fe]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const pe=N.textures;for(let fe=0,Me=pe.length;fe<Me;fe++){const Ee=i.get(pe[fe]);Ee.__webglTexture&&(t.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(pe[fe])}i.remove(N)}let U=0;function q(){U=0}function k(){return U}function $(N){U=N}function oe(){const N=U;return N>=r.maxTextures&&Je("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),U+=1,N}function X(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function Z(N,T){const Q=i.get(N);if(N.isVideoTexture&&Et(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Q.__version!==N.version){const pe=N.image;if(pe===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(Q,N,T);return}}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Q.__webglTexture,t.TEXTURE0+T)}function ie(N,T){const Q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){ye(Q,N,T);return}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Q.__webglTexture,t.TEXTURE0+T)}function re(N,T){const Q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){ye(Q,N,T);return}n.bindTexture(t.TEXTURE_3D,Q.__webglTexture,t.TEXTURE0+T)}function z(N,T){const Q=i.get(N);if(N.version>0&&Q.__version!==N.version){Te(Q,N,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture,t.TEXTURE0+T)}const he={[ba]:t.REPEAT,[nr]:t.CLAMP_TO_EDGE,[yd]:t.MIRRORED_REPEAT},qe={[rn]:t.NEAREST,[by]:t.NEAREST_MIPMAP_NEAREST,[ol]:t.NEAREST_MIPMAP_LINEAR,[Dn]:t.LINEAR,[Oc]:t.LINEAR_MIPMAP_NEAREST,[Rr]:t.LINEAR_MIPMAP_LINEAR},Le={[Iy]:t.NEVER,[K_]:t.ALWAYS,[Ny]:t.LESS,[Y_]:t.LEQUAL,[Dy]:t.EQUAL,[$_]:t.GEQUAL,[Uy]:t.GREATER,[Fy]:t.NOTEQUAL};function $e(N,T){if(T.type===Ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Dn||T.magFilter===Oc||T.magFilter===ol||T.magFilter===Rr||T.minFilter===Dn||T.minFilter===Oc||T.minFilter===ol||T.minFilter===Rr)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,he[T.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,he[T.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,he[T.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,qe[T.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,qe[T.minFilter]),T.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,Le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==ol&&T.minFilter!==Rr||T.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ye(N,T){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",w),E(T));const pe=T.source;let fe=h.get(pe);fe===void 0&&(fe={},h.set(pe,fe));const Me=X(T);if(Me!==N.__cacheKey){fe[Me]===void 0&&(fe[Me]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),fe[Me].usedTimes++;const Ee=fe[N.__cacheKey];Ee!==void 0&&(fe[N.__cacheKey].usedTimes--,Ee.usedTimes===0&&F(T)),N.__cacheKey=Me,N.__webglTexture=fe[Me].texture}return Q}function De(N,T,Q){return Math.floor(Math.floor(N/Q)/T)}function it(N,T,Q,pe){const Me=N.updateRanges;if(Me.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,Q,pe,T.data);else{Me.sort((B,ue)=>B.start-ue.start);let Ee=0;for(let B=1;B<Me.length;B++){const ue=Me[Ee],se=Me[B],we=ue.start+ue.count,Se=De(se.start,T.width,4),H=De(ue.start,T.width,4);se.start<=we+1&&Se===H&&De(se.start+se.count-1,T.width,4)===Se?ue.count=Math.max(ue.count,se.start+se.count-ue.start):(++Ee,Me[Ee]=se)}Me.length=Ee+1;const le=n.getParameter(t.UNPACK_ROW_LENGTH),ce=n.getParameter(t.UNPACK_SKIP_PIXELS),_e=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let B=0,ue=Me.length;B<ue;B++){const se=Me[B],we=Math.floor(se.start/4),Se=Math.ceil(se.count/4),H=we%T.width,te=Math.floor(we/T.width),de=Se,K=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,H),n.pixelStorei(t.UNPACK_SKIP_ROWS,te),n.texSubImage2D(t.TEXTURE_2D,0,H,te,de,K,Q,pe,T.data)}N.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,le),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(t.UNPACK_SKIP_ROWS,_e)}}function ye(N,T,Q){let pe=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=t.TEXTURE_3D);const fe=Ye(N,T),Me=T.source;n.bindTexture(pe,N.__webglTexture,t.TEXTURE0+Q);const Ee=i.get(Me);if(Me.version!==Ee.__version||fe===!0){if(n.activeTexture(t.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const K=ct.getPrimaries(ct.workingColorSpace),me=T.colorSpace===wr?null:ct.getPrimaries(T.colorSpace),Oe=T.colorSpace===wr||K===me?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ce=m(T.image,!1,r.maxTextureSize);ce=Ue(T,ce);const _e=s.convert(T.format,T.colorSpace),B=s.convert(T.type);let ue=A(T.internalFormat,_e,B,T.normalized,T.colorSpace,T.isVideoTexture);$e(pe,T);let se;const we=T.mipmaps,Se=T.isVideoTexture!==!0,H=Ee.__version===void 0||fe===!0,te=Me.dataReady,de=x(T,ce);if(T.isDepthTexture)ue=g(T.format===br,T.type),H&&(Se?n.texStorage2D(t.TEXTURE_2D,1,ue,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,ue,ce.width,ce.height,0,_e,B,null));else if(T.isDataTexture)if(we.length>0){Se&&H&&n.texStorage2D(t.TEXTURE_2D,de,ue,we[0].width,we[0].height);for(let K=0,me=we.length;K<me;K++)se=we[K],Se?te&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,se.width,se.height,_e,B,se.data):n.texImage2D(t.TEXTURE_2D,K,ue,se.width,se.height,0,_e,B,se.data);T.generateMipmaps=!1}else Se?(H&&n.texStorage2D(t.TEXTURE_2D,de,ue,ce.width,ce.height),te&&it(T,ce,_e,B)):n.texImage2D(t.TEXTURE_2D,0,ue,ce.width,ce.height,0,_e,B,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&H&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,ue,we[0].width,we[0].height,ce.depth);for(let K=0,me=we.length;K<me;K++)if(se=we[K],T.format!==ki)if(_e!==null)if(Se){if(te)if(T.layerUpdates.size>0){const Oe=R0(se.width,se.height,T.format,T.type);for(const xe of T.layerUpdates){const st=se.data.subarray(xe*Oe/se.data.BYTES_PER_ELEMENT,(xe+1)*Oe/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,xe,se.width,se.height,1,_e,st)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,se.width,se.height,ce.depth,_e,se.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,K,ue,se.width,se.height,ce.depth,0,se.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?te&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,se.width,se.height,ce.depth,_e,B,se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,K,ue,se.width,se.height,ce.depth,0,_e,B,se.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&H&&n.texStorage2D(t.TEXTURE_2D,de,ue,we[0].width,we[0].height);for(let K=0,me=we.length;K<me;K++)se=we[K],T.format!==ki?_e!==null?Se?te&&n.compressedTexSubImage2D(t.TEXTURE_2D,K,0,0,se.width,se.height,_e,se.data):n.compressedTexImage2D(t.TEXTURE_2D,K,ue,se.width,se.height,0,se.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?te&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,se.width,se.height,_e,B,se.data):n.texImage2D(t.TEXTURE_2D,K,ue,se.width,se.height,0,_e,B,se.data)}else if(T.isDataArrayTexture)if(Se){if(H&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,ue,ce.width,ce.height,ce.depth),te)if(T.layerUpdates.size>0){const K=R0(ce.width,ce.height,T.format,T.type);for(const me of T.layerUpdates){const Oe=ce.data.subarray(me*K/ce.data.BYTES_PER_ELEMENT,(me+1)*K/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,me,ce.width,ce.height,1,_e,B,Oe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,_e,B,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ue,ce.width,ce.height,ce.depth,0,_e,B,ce.data);else if(T.isData3DTexture)Se?(H&&n.texStorage3D(t.TEXTURE_3D,de,ue,ce.width,ce.height,ce.depth),te&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,_e,B,ce.data)):n.texImage3D(t.TEXTURE_3D,0,ue,ce.width,ce.height,ce.depth,0,_e,B,ce.data);else if(T.isFramebufferTexture){if(H)if(Se)n.texStorage2D(t.TEXTURE_2D,de,ue,ce.width,ce.height);else{let K=ce.width,me=ce.height;for(let Oe=0;Oe<de;Oe++)n.texImage2D(t.TEXTURE_2D,Oe,ue,K,me,0,_e,B,null),K>>=1,me>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const K=t.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),ce.parentNode!==K){K.appendChild(ce),p.add(T),K.onpaint=me=>{const Oe=me.changedElements;for(const xe of p)Oe.includes(xe.image)&&(xe.needsUpdate=!0)},K.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ce);else{const Oe=t.RGBA,xe=t.RGBA,st=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Oe,xe,st,ce)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(we.length>0){if(Se&&H){const K=Ke(we[0]);n.texStorage2D(t.TEXTURE_2D,de,ue,K.width,K.height)}for(let K=0,me=we.length;K<me;K++)se=we[K],Se?te&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,_e,B,se):n.texImage2D(t.TEXTURE_2D,K,ue,_e,B,se);T.generateMipmaps=!1}else if(Se){if(H){const K=Ke(ce);n.texStorage2D(t.TEXTURE_2D,de,ue,K.width,K.height)}te&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,_e,B,ce)}else n.texImage2D(t.TEXTURE_2D,0,ue,_e,B,ce);S(T)&&T.mipmapsAutoUpdate===!0&&y(pe),Ee.__version=Me.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Te(N,T,Q){if(T.image.length!==6)return;const pe=Ye(N,T),fe=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+Q);const Me=i.get(fe);if(fe.version!==Me.__version||pe===!0){n.activeTexture(t.TEXTURE0+Q);const Ee=ct.getPrimaries(ct.workingColorSpace),le=T.colorSpace===wr?null:ct.getPrimaries(T.colorSpace),ce=T.colorSpace===wr||Ee===le?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const _e=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,ue=[];for(let xe=0;xe<6;xe++)!_e&&!B?ue[xe]=m(T.image[xe],!0,r.maxCubemapSize):ue[xe]=B?T.image[xe].image:T.image[xe],ue[xe]=Ue(T,ue[xe]);const se=ue[0],we=s.convert(T.format,T.colorSpace),Se=s.convert(T.type);let H=A(T.internalFormat,we,Se,T.normalized,T.colorSpace);const te=T.isVideoTexture!==!0,de=Me.__version===void 0||pe===!0,K=fe.dataReady;let me=x(T,se);$e(t.TEXTURE_CUBE_MAP,T);let Oe;if(T.isDepthTexture){if(H=g(T.format===br,T.type),de)if(te)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,H,se.width,se.height);else for(let xe=0;xe<6;xe++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,se.width,se.height,0,we,Se,null)}else if(_e){te&&de&&n.texStorage2D(t.TEXTURE_CUBE_MAP,me,H,se.width,se.height);for(let xe=0;xe<6;xe++){Oe=ue[xe].mipmaps;for(let st=0;st<Oe.length;st++){const wt=Oe[st];T.format!==ki?we!==null?te?K&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,wt.width,wt.height,we,wt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,H,wt.width,wt.height,0,wt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,wt.width,wt.height,we,Se,wt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,H,wt.width,wt.height,0,we,Se,wt.data)}}}else{if(Oe=T.mipmaps,te&&de){Oe.length>0&&me++;const xe=Ke(ue[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,me,H,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(B){te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ue[xe].width,ue[xe].height,we,Se,ue[xe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,ue[xe].width,ue[xe].height,0,we,Se,ue[xe].data);for(let st=0;st<Oe.length;st++){const Pt=Oe[st].image[xe].image;te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,Pt.width,Pt.height,we,Se,Pt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,H,Pt.width,Pt.height,0,we,Se,Pt.data)}}else{te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,we,Se,ue[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,H,we,Se,ue[xe]);for(let st=0;st<Oe.length;st++){const wt=Oe[st];te?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,we,Se,wt.image[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,H,we,Se,wt.image[xe])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),Me.__version=fe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ne(N,T,Q,pe,fe,Me){const Ee=s.convert(Q.format,Q.colorSpace),le=s.convert(Q.type),ce=A(Q.internalFormat,Ee,le,Q.normalized,Q.colorSpace),_e=i.get(T),B=i.get(Q);if(B.__renderTarget=T,!_e.__hasExternalTextures){const ue=Math.max(1,T.width>>Me),se=Math.max(1,T.height>>Me);fe===t.TEXTURE_3D||fe===t.TEXTURE_2D_ARRAY?n.texImage3D(fe,Me,ce,ue,se,T.depth,0,Ee,le,null):n.texImage2D(fe,Me,ce,ue,se,0,Ee,le,null)}n.bindFramebuffer(t.FRAMEBUFFER,N),Re(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pe,fe,B.__webglTexture,0,vt(T)):(fe===t.TEXTURE_2D||fe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,pe,fe,B.__webglTexture,Me),n.bindFramebuffer(t.FRAMEBUFFER,null)}function rt(N,T,Q){if(t.bindRenderbuffer(t.RENDERBUFFER,N),T.depthBuffer){const pe=T.depthTexture,fe=pe&&pe.isDepthTexture?pe.type:null,Me=g(T.stencilBuffer,fe),Ee=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Re(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(T),Me,T.width,T.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(T),Me,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,Me,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,N)}else{const pe=T.textures;for(let fe=0;fe<pe.length;fe++){const Me=pe[fe],Ee=s.convert(Me.format,Me.colorSpace),le=s.convert(Me.type),ce=A(Me.internalFormat,Ee,le,Me.normalized,Me.colorSpace);Re(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(T),ce,T.width,T.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(T),ce,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ce,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function J(N,T,Q){const pe=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const fe=i.get(T.depthTexture);fe.__renderTarget=T;const Me=pe?T.depthTexture.image[0]:T.depthTexture.image;(!fe.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),pe?z(T.depthTexture,0):Z(T.depthTexture,0);const Ee=fe.__webglTexture,le=vt(T),ce=pe?t.TEXTURE_CUBE_MAP_POSITIVE_X+Q:t.TEXTURE_2D,_e=T.depthTexture.format===br?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===zr)Re(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ce,Ee,0,le):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ce,Ee,0);else if(T.depthTexture.format===br)Re(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,_e,ce,Ee,0,le):t.framebufferTexture2D(t.FRAMEBUFFER,_e,ce,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(N){const T=i.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const pe=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const fe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",fe)};pe.addEventListener("dispose",fe),T.__depthDisposeCallback=fe}T.__boundDepthTexture=pe}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let pe=0;pe<6;pe++)J(T.__webglFramebuffer[pe],N,pe);else N.texture.mipmaps.length>0?J(T.__webglFramebuffer[0],N,0):J(T.__webglFramebuffer,N,0);else if(Q){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=t.createRenderbuffer(),rt(T.__webglDepthbuffer[pe],N,!1);else{const fe=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[pe];t.bindRenderbuffer(t.RENDERBUFFER,Me),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,Me)}}else if(N.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),rt(T.__webglDepthbuffer,N,!1);else{const fe=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Me),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,Me)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ge(N,T,Q){const pe=i.get(N);T!==void 0&&Ne(pe.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Q!==void 0&&ae(N)}function Xe(N){const T=N.texture,Q=i.get(N),pe=i.get(T);N.addEventListener("dispose",L),E(N);const fe=N.textures,Me=N.isWebGLCubeRenderTarget===!0,Ee=fe.length>1;if(Ee||(pe.__webglTexture===void 0&&(pe.__webglTexture=t.createTexture()),pe.__version=T.version,o.memory.textures++),Me){Q.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps.length>0){Q.__webglFramebuffer[le]=[];for(let ce=0;ce<T.mipmaps.length;ce++)Q.__webglFramebuffer[le][ce]=t.createFramebuffer()}else Q.__webglFramebuffer[le]=t.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)Q.__webglFramebuffer[le]=t.createFramebuffer()}else Q.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let le=0,ce=fe.length;le<ce;le++){const _e=i.get(fe[le]);_e.__webglTexture===void 0&&(_e.__webglTexture=t.createTexture(),o.memory.textures++)}if(N.samples>0&&Re(N)===!1){Q.__webglMultisampledFramebuffer=t.createFramebuffer(),Q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let le=0;le<fe.length;le++){const ce=fe[le];Q.__webglColorRenderbuffer[le]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Q.__webglColorRenderbuffer[le]);const _e=s.convert(ce.format,ce.colorSpace),B=s.convert(ce.type),ue=A(ce.internalFormat,_e,B,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),se=vt(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,se,ue,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,Q.__webglColorRenderbuffer[le])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=t.createRenderbuffer(),rt(Q.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Me){n.bindTexture(t.TEXTURE_CUBE_MAP,pe.__webglTexture),$e(t.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Ne(Q.__webglFramebuffer[le][ce],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else Ne(Q.__webglFramebuffer[le],N,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);S(T)?y(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(Ee){for(let le=0,ce=fe.length;le<ce;le++){const _e=fe[le],B=i.get(_e);let ue=t.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ue,B.__webglTexture),$e(ue,_e),Ne(Q.__webglFramebuffer,N,_e,t.COLOR_ATTACHMENT0+le,ue,0),S(_e)&&y(ue)}n.unbindTexture()}else{let le=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(le=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(le,pe.__webglTexture),$e(le,T),T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)Ne(Q.__webglFramebuffer[ce],N,T,t.COLOR_ATTACHMENT0,le,ce);else Ne(Q.__webglFramebuffer,N,T,t.COLOR_ATTACHMENT0,le,0);S(T)?y(le):T.mipmaps.length>0&&t.texParameteri(le,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}N.depthBuffer&&ae(N)}function V(N){const T=N.textures;for(let Q=0,pe=T.length;Q<pe;Q++){const fe=T[Q];if(S(fe)&&fe.mipmapsAutoUpdate===!0){const Me=R(N),Ee=i.get(fe).__webglTexture;n.bindTexture(Me,Ee),y(Me),n.unbindTexture()}}}const Mt=[];function nt(N){if(N.samples>0){if(Re(N)===!1){const T=N.textures,Q=N.width,pe=N.height;let fe=t.COLOR_BUFFER_BIT;const Me=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=i.get(N),le=T.length>1;if(le)for(let _e=0;_e<T.length;_e++)n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<T.length;_e++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(fe|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(fe|=t.STENCIL_BUFFER_BIT)),le){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const B=i.get(T[_e]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,B,0)}t.blitFramebuffer(0,0,Q,pe,0,0,Q,pe,fe,t.NEAREST),l===!0&&(Mt.length=0,Mt.push(t.COLOR_ATTACHMENT0+_e),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Mt.push(Me),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Mt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),le)for(let _e=0;_e<T.length;_e++){n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const B=i.get(T[_e]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+_e,t.TEXTURE_2D,B,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const T=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function vt(N){return Math.min(r.maxSamples,N.samples)}function Re(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(N){const T=o.render.frame;c.get(N)!==T&&(c.set(N,T),N.update())}function Ue(N,T){const Q=N.colorSpace,pe=N.format,fe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==Iu&&Q!==wr&&(ct.getTransfer(Q)===_t?(pe!==ki||fe!==$n)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",Q)),T}function Ke(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=oe,this.resetTextureUnits=q,this.getTextureUnits=k,this.setTextureUnits=$,this.setTexture2D=Z,this.setTexture2DArray=ie,this.setTexture3D=re,this.setTextureCube=z,this.rebindTextures=ge,this.setupRenderTarget=Xe,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Re,this.dispose=D}function f2(t,e){function n(i,r=wr){let s;const o=ct.getTransfer(r);if(i===$n)return t.UNSIGNED_BYTE;if(i===up)return t.UNSIGNED_SHORT_4_4_4_4;if(i===cp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===V_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===W_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===H_)return t.BYTE;if(i===G_)return t.SHORT;if(i===Ca)return t.UNSIGNED_SHORT;if(i===lp)return t.INT;if(i===Gi)return t.UNSIGNED_INT;if(i===Ei)return t.FLOAT;if(i===Tn)return t.HALF_FLOAT;if(i===X_)return t.ALPHA;if(i===q_)return t.RGB;if(i===ki)return t.RGBA;if(i===zr)return t.DEPTH_COMPONENT;if(i===br)return t.DEPTH_STENCIL;if(i===fp)return t.RED;if(i===dp)return t.RED_INTEGER;if(i===ms)return t.RG;if(i===hp)return t.RG_INTEGER;if(i===pp)return t.RGBA_INTEGER;if(i===Zl||i===Ql||i===Jl||i===jl)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Zl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===jl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Zl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ql)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===jl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ed||i===wd||i===Td||i===Ad)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ed)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Td)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ad)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rd||i===bd||i===Cd||i===Pd||i===Ld||i===Pu||i===Id)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rd||i===bd)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Cd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pd)return s.COMPRESSED_R11_EAC;if(i===Ld)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Pu)return s.COMPRESSED_RG11_EAC;if(i===Id)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nd||i===Dd||i===Ud||i===Fd||i===Od||i===Bd||i===kd||i===zd||i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===qd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ud)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Od)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yd||i===$d||i===Kd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Yd)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$d)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Kd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zd||i===Qd||i===Lu||i===Jd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===uo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const d2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`;class p2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new ox(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Zn({vertexShader:d2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gt(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class m2 extends _s{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,p=null,d=null,h=null,_=null;const M=typeof XRWebGLBinding<"u",v=new p2,f={},m=n.getContextAttributes();let S=null,y=null;const R=[],A=[],g=new Ve;let x=null,E=null;const C=new Yn;C.viewport=new Ut;const w=new Yn;w.viewport=new Ut;const L=[C,w],I=new T1;let P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=R[X];return Z===void 0&&(Z=new qc,R[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=R[X];return Z===void 0&&(Z=new qc,R[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=R[X];return Z===void 0&&(Z=new qc,R[X]=Z),Z.getHandSpace()};function G(X){const Z=A.indexOf(X.inputSource);if(Z===-1)return;const ie=R[Z];ie!==void 0&&(ie.update(X.inputSource,X.frame,u||o),ie.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",O);for(let X=0;X<R.length;X++){const Z=A[X];Z!==null&&(A[X]=null,R[X].disconnect(Z))}P=null,D=null,v.reset();for(const X in f)delete f[X];if(e.setRenderTarget(S),h=null,d=null,p=null,r=null,y=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(g.width,g.height,!1),E!==null){const X=E.camera;X.fov=E.fov,X.zoom=E.zoom,X.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",F),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await n.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(g),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,re=null,z=null;m.depth&&(z=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ie=m.stencil?br:zr,re=m.stencil?uo:Gi);const he={colorFormat:n.RGBA8,depthFormat:z,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(he),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new An(d.textureWidth,d.textureHeight,{format:ki,type:$n,depthTexture:new fo(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,n,ie),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new An(h.framebufferWidth,h.framebufferHeight,{format:ki,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(X){for(let Z=0;Z<X.removed.length;Z++){const ie=X.removed[Z],re=A.indexOf(ie);re>=0&&(A[re]=null,R[re].disconnect(ie))}for(let Z=0;Z<X.added.length;Z++){const ie=X.added[Z];let re=A.indexOf(ie);if(re===-1){for(let he=0;he<R.length;he++)if(he>=A.length){A.push(ie),re=he;break}else if(A[he]===null){A[he]=ie,re=he;break}if(re===-1)break}const z=R[re];z&&z.connect(ie)}}function U(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let Z=X.near,ie=X.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(ie=v.depthFar)),I.near=w.near=C.near=Z,I.far=w.far=C.far=ie,(P!==I.near||D!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),P=I.near,D=I.far),I.layers.mask=X.layers.mask|6,C.layers.mask=I.layers.mask&-5,w.layers.mask=I.layers.mask&-3;const re=X.parent,z=I.cameras;U(I,re);for(let he=0;he<z.length;he++)U(z[he],re);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),E===null&&X.isPerspectiveCamera&&(E={camera:X,fov:X.fov,zoom:X.zoom}),q(X,I,re)};function q(X,Z,ie){ie===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(ie.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=jd*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(X){return f[X]};let k=null;function $(X,Z){if(c=Z.getViewerPose(u||o),_=Z,c!==null){const ie=c.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let re=!1;ie.length!==I.cameras.length&&(I.cameras.length=0,re=!0);for(let Le=0;Le<ie.length;Le++){const $e=ie[Le];let Ye=null;if(h!==null)Ye=h.getViewport($e);else{const it=p.getViewSubImage(d,$e);Ye=it.viewport,Le===0&&(e.setRenderTargetTextures(y,it.colorTexture,it.depthStencilTexture),e.setRenderTarget(y))}let De=L[Le];De===void 0&&(De=new Yn,De.layers.enable(Le),De.viewport=new Ut,L[Le]=De),De.matrix.fromArray($e.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray($e.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Le===0&&(I.matrix.copy(De.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),re===!0&&I.cameras.push(De)}const z=r.enabledFeatures;if(z&&z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const Le=p.getDepthInformation(ie[0]);Le&&Le.isValid&&Le.texture&&v.init(Le,r.renderState)}if(z&&z.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let Le=0;Le<ie.length;Le++){const $e=ie[Le].camera;if($e){let Ye=f[$e];Ye||(Ye=new ox,f[$e]=Ye);const De=p.getCameraImage($e);Ye.sourceTexture=De}}}}for(let ie=0;ie<R.length;ie++){const re=A[ie],z=R[ie];re!==null&&z!==void 0&&z.update(re,Z,u||o)}k&&k(X,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),_=null}const oe=new dx;oe.setAnimationLoop($),this.setAnimationLoop=function(X){k=X},this.dispose=function(){}}}const g2=new Rt,yx=new je;yx.set(-1,0,0,0,1,0,0,0,1);function v2(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,ax(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,m,S,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),p(v,f)):f.isMeshPhongMaterial?(s(v,f),c(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&h(v,f,y)):f.isMeshMatcapMaterial?(s(v,f),_(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(o(v,f),f.isLineDashedMaterial&&a(v,f)):f.isPointsMaterial?l(v,f,m,S):f.isSpriteMaterial?u(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===Bn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===Bn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const m=e.get(f),S=m.envMap,y=m.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(yx),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function o(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function a(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,m,S){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*m,v.scale.value=S*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function p(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function h(v,f,m){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const m=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function _2(t,e,n,i){let r={},s={};function o(m,S){const y=S.program;i.uniformBlockBinding(m,y,r[m.id])}function a(m,S){let y=r[m.id];y===void 0&&(_(m),y=l(m),r[m.id]=y,m.addEventListener("dispose",v));const R=S.program;i.updateUBOMapping(m,R);const A=e.render.frame;s[m.id]!==A&&(u(m),s[m.id]=A)}function l(m){const S=t.createBuffer(),y=m.__size,R=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,y,R),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function u(m){const S=r[m.id],y=m.uniforms,R=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let A=0,g=y.length;A<g;A++){const x=y[A];if(Array.isArray(x))for(let E=0,C=x.length;E<C;E++)c(x[E],A,E,R);else c(x,A,0,R)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(m,S,y,R){if(d(m,S,y,R)===!0){const A=m.__offset,g=m.value;if(Array.isArray(g)){let x=0;for(let E=0;E<g.length;E++){const C=g[E],w=M(C,!0);p(C,m.__data,x),x+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,m.__data)}}function p(m,S,y){typeof m=="number"||typeof m=="boolean"?S[y]=m:m.isMatrix3?(S[y]=m.elements[0],S[y+1]=m.elements[1],S[y+2]=m.elements[2],S[y+3]=0,S[y+4]=m.elements[3],S[y+5]=m.elements[4],S[y+6]=m.elements[5],S[y+7]=0,S[y+8]=m.elements[6],S[y+9]=m.elements[7],S[y+10]=m.elements[8],S[y+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-y),y):m.toArray(S,y)}function d(m,S,y,R){const A=m.value,g=S+"_"+y;if(Array.isArray(A)){R[g]===void 0&&(R[g]=[]);const x=R[g];let E=!1;for(let C=0;C<A.length;C++)h(A[C],x,C)===!0&&(E=!0);return E}return h(A,R,g)}function h(m,S,y){if(S[y]===void 0)return typeof m=="number"||typeof m=="boolean"?S[y]=m:ArrayBuffer.isView(m)?S[y]=m.slice():S[y]=m.clone(),!0;{const R=S[y];if(typeof m=="number"||typeof m=="boolean"){if(R!==m)return S[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(R.equals(m)===!1)return R.copy(m),!0}}return!1}function _(m){const S=m.uniforms;let y=0;const R=16;for(let g=0,x=S.length;g<x;g++){const E=Array.isArray(S[g])?S[g]:[S[g]];for(let C=0,w=E.length;C<w;C++){const L=E[C],I=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(S[g])||Array.isArray(L.value);let D=y;for(let F=0,O=I.length;F<O;F++){const U=I[F],q=M(U,P),k=y%R,$=k%q.boundary,oe=k+$;y+=$,oe!==0&&R-oe<q.storage&&(y+=R-oe),F===0&&(D=y),y+=q.storage}const G=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new G((y-D)/Float32Array.BYTES_PER_ELEMENT),L.__offset=D}}const A=y%R;return A>0&&(y+=R-A),m.__size=y,m.__cache={},this}function M(m,S){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(m){const S=m.target;S.removeEventListener("dispose",v),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(const m in r)t.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const x2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function S2(){return Li===null&&(Li=new nx(x2,16,16,ms,Tn),Li.name="DFG_LUT",Li.minFilter=Dn,Li.magFilter=Dn,Li.wrapS=nr,Li.wrapT=nr,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class M2{constructor(e={}){const{canvas:n=ky(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=$n}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const M=h,v=new Set([pp,hp,dp]),f=new Set([$n,Gi,Ca,uo,up,cp]),m=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const g=[],x=[];let E=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let w=!1,L=null,I=null,P=null,D=null;this._outputColorSpace=qn;let G=0,F=0,O=null,U=-1,q=null;const k=new Ut,$=new Ut;let oe=null;const X=new Ge(0);let Z=0,ie=n.width,re=n.height,z=1,he=null,qe=null;const Le=new Ut(0,0,ie,re),$e=new Ut(0,0,ie,re);let Ye=!1;const De=new La,it=new xp;let ye=!1,Te=!1;const Ne=new Rt,rt=new Y,J=new Ut,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ge=!1;function Xe(){return O===null?z:1}let V=i;function Mt(b,W){return n.getContext(b,W)}let nt,vt,Re,Et,Ue,Ke,N,T,Q,pe,fe,Me,Ee,le,ce,_e,B,ue,se,we,Se,H,te;try{const b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${tp}`),n.addEventListener("webglcontextlost",me,!1),n.addEventListener("webglcontextrestored",Oe,!1),n.addEventListener("webglcontextcreationerror",xe,!1),V===null){const W="webgl2";if(V=Mt(W,b),V===null)throw Mt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(b){throw n.removeEventListener("webglcontextlost",me,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),mt("WebGLRenderer: "+b.message),b}function de(){nt=new wT(V),nt.init(),Se=new f2(V,nt),vt=new hT(V,nt,e,Se),Re=new u2(V,nt),vt.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),I=V.createFramebuffer(),P=V.createFramebuffer(),D=V.createFramebuffer(),Et=new RT(V),Ue=new KA,Ke=new c2(V,nt,Re,Ue,vt,Se,Et),N=new ET(C),T=new C1(V),H=new fT(V,T),Q=new TT(V,T,Et,H),pe=new CT(V,Q,T,H,Et),ue=new bT(V,vt,Ke),ce=new pT(Ue),fe=new $A(C,N,nt,vt,H,ce),Me=new v2(C,Ue),Ee=new QA,le=new i2(nt),B=new cT(C,N,Re,pe,_,l),_e=new l2(C,pe,vt),te=new _2(V,Et,vt,Re),se=new dT(V,nt,Et),we=new AT(V,nt,Et),Et.programs=fe.programs,C.capabilities=vt,C.extensions=nt,C.properties=Ue,C.renderLists=Ee,C.shadowMap=_e,C.state=Re,C.info=Et}M!==$n&&(E=new LT(M,n.width,n.height,a,r,s));const K=new m2(C,V);this.xr=K,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const b=nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(ie,re,!1))},this.getSize=function(b){return b.set(ie,re)},this.setSize=function(b,W,ne=!0){if(K.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=b,re=W,n.width=Math.floor(b*z),n.height=Math.floor(W*z),ne===!0&&(n.style.width=b+"px",n.style.height=W+"px"),E!==null&&E.setSize(n.width,n.height),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(ie*z,re*z).floor()},this.setDrawingBufferSize=function(b,W,ne){ie=b,re=W,z=ne,n.width=Math.floor(b*ne),n.height=Math.floor(W*ne),this.setViewport(0,0,b,W)},this.setEffects=function(b){if(M===$n){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let W=0;W<b.length;W++)if(b[W].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(k)},this.getViewport=function(b){return b.copy(Le)},this.setViewport=function(b,W,ne,j){b.isVector4?Le.set(b.x,b.y,b.z,b.w):Le.set(b,W,ne,j),Re.viewport(k.copy(Le).multiplyScalar(Xe()).round())},this.getScissor=function(b){return b.copy($e)},this.setScissor=function(b,W,ne,j){b.isVector4?$e.set(b.x,b.y,b.z,b.w):$e.set(b,W,ne,j),Re.scissor($.copy($e).multiplyScalar(Xe()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(b){Re.setScissorTest(Ye=b)},this.setOpaqueSort=function(b){he=b},this.setTransparentSort=function(b){qe=b},this.getClearColor=function(b){return b.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,ne=!0){let j=0;if(b){let ee=!1;if(O!==null){const be=O.texture.format;ee=v.has(be)}if(ee){const be=O.texture.type,Be=f.has(be),Ae=B.getClearColor(),Ie=B.getClearAlpha(),He=Ae.r,et=Ae.g,lt=Ae.b;Be?(m[0]=He,m[1]=et,m[2]=lt,m[3]=Ie,V.clearBufferuiv(V.COLOR,0,m)):(S[0]=He,S[1]=et,S[2]=lt,S[3]=Ie,V.clearBufferiv(V.COLOR,0,S))}else j|=V.COLOR_BUFFER_BIT}W&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){n.removeEventListener("webglcontextlost",me,!1),n.removeEventListener("webglcontextrestored",Oe,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),B.dispose(),Ee.dispose(),le.dispose(),Ke.dispose(),Ue.dispose(),N.dispose(),pe.dispose(),Q.dispose(),H.dispose(),te.dispose(),fe.dispose(),K.dispose(),K.removeEventListener("sessionstart",Wi),K.removeEventListener("sessionend",bi),Ht.stop()};function me(b){b.preventDefault(),n0("WebGLRenderer: Context Lost."),w=!0}function Oe(){n0("WebGLRenderer: Context Restored."),w=!1;const b=Et.autoReset,W=_e.enabled,ne=_e.autoUpdate,j=_e.needsUpdate,ee=_e.type;de(),Et.autoReset=b,_e.enabled=W,_e.autoUpdate=ne,_e.needsUpdate=j,_e.type=ee}function xe(b){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function st(b){const W=b.target;W.removeEventListener("dispose",st),wt(W)}function wt(b){Pt(b),Ue.remove(b)}function Pt(b){const W=Ue.get(b).programs;W!==void 0&&(W.forEach(function(ne){fe.releaseProgram(ne)}),b.isShaderMaterial&&fe.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,ne,j,ee,be){W===null&&(W=ae);const Be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ae=bx(b,W,ne,j,ee);Re.setMaterial(j,Be);let Ie=ne.index,He=1;if(j.wireframe===!0){if(Ie=Q.getWireframeAttribute(ne),Ie===void 0)return;He=2}const et=ne.drawRange,lt=ne.attributes.position;let ke=et.start*He,ut=(et.start+et.count)*He;be!==null&&(ke=Math.max(ke,be.start*He),ut=Math.min(ut,(be.start+be.count)*He)),Ie!==null?(ke=Math.max(ke,0),ut=Math.min(ut,Ie.count)):lt!=null&&(ke=Math.max(ke,0),ut=Math.min(ut,lt.count));const Gt=ut-ke;if(Gt<0||Gt===1/0)return;H.setup(ee,j,Ae,ne,Ie);let Tt,yt=se;if(Ie!==null&&(Tt=T.get(Ie),yt=we,yt.setIndex(Tt)),ee.isMesh)j.wireframe===!0?(Re.setLineWidth(j.wireframeLinewidth*Xe()),yt.setMode(V.LINES)):yt.setMode(V.TRIANGLES);else if(ee.isLine){let an=j.linewidth;an===void 0&&(an=1),Re.setLineWidth(an*Xe()),ee.isLineSegments?yt.setMode(V.LINES):ee.isLineLoop?yt.setMode(V.LINE_LOOP):yt.setMode(V.LINE_STRIP)}else ee.isPoints?yt.setMode(V.POINTS):ee.isSprite&&yt.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))yt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const an=ee._multiDrawStarts,ze=ee._multiDrawCounts,_n=ee._multiDrawCount,pt=Ie?T.get(Ie).bytesPerElement:1,Yr=Ue.get(j).currentProgram.getUniforms();for(let ln=0;ln<_n;ln++)Yr.setValue(V,"_gl_DrawID",ln),yt.render(an[ln]/pt,ze[ln])}else if(ee.isInstancedMesh)yt.renderInstances(ke,Gt,ee.count);else if(ne.isInstancedBufferGeometry){const an=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ze=Math.min(ne.instanceCount,an);yt.renderInstances(ke,Gt,ze)}else yt.render(ke,Gt)};function zt(b,W,ne,j){L!==null&&b.isNodeMaterial&&L.setObject(j,b),ye===!0&&ce.setState(b,ne,!1),b.transparent===!0&&b.side===Mi&&b.forceSinglePass===!1?(b.side=Bn,b.needsUpdate=!0,Eo(b,W,j),b.side=ps,b.needsUpdate=!0,Eo(b,W,j),b.side=Mi):Eo(b,W,j)}this.compile=function(b,W,ne=null){ne===null&&(ne=b),L!==null&&L.renderStart(b,W,ne),A=le.get(ne),A.init(W),x.push(A),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(A.pushLight(ee),ee.castShadow&&A.pushShadow(ee))}),b!==ne&&b.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(A.pushLight(ee),ee.castShadow&&A.pushShadow(ee))}),A.setupLights(),L!==null&&L.updateLights(A.state.lightsArray),Te=this.localClippingEnabled,ye=ce.init(this.clippingPlanes,Te),ye===!0&&ce.setGlobalState(this.clippingPlanes,W),L!==null&&_e.render(A.state.shadowsArray,ne,W);const j=new Set;return b.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const be=ee.material;if(be)if(Array.isArray(be))for(let Be=0;Be<be.length;Be++){const Ae=be[Be];zt(Ae,ne,W,ee),j.add(Ae)}else zt(be,ne,W,ee),j.add(be)}),A=x.pop(),L!==null&&L.renderEnd(),j},this.compileAsync=function(b,W,ne=null){const j=this.compile(b,W,ne);return new Promise(ee=>{function be(){if(j.forEach(function(Be){const Ie=Ue.get(Be).currentProgram;(Ie===void 0||Ie.isReady())&&j.delete(Be)}),j.size===0){ee(b);return}setTimeout(be,10)}nt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let vn=null;function zn(b){vn&&vn(b)}function Wi(){Ht.stop()}function bi(){Ht.start()}const Ht=new dx;Ht.setAnimationLoop(zn),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(b){vn=b,K.setAnimationLoop(b),b===null?Ht.stop():Ht.start()},K.addEventListener("sessionstart",Wi),K.addEventListener("sessionend",bi),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;L!==null&&L.renderStart(b,W);const ne=K.enabled===!0&&K.isPresenting===!0,j=E!==null&&(O===null||ne)&&E.begin(C,O);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(W),W=K.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,W,O),A=le.get(b,x.length),A.init(W),A.state.textureUnits=Ke.getTextureUnits(),x.push(A),Ne.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?it.setFromArrayCamera(W):De.setFromProjectionMatrix(Ne,wi,W.reversedDepth),Te=this.localClippingEnabled,ye=ce.init(this.clippingPlanes,Te),R=Ee.get(b,g.length),R.init(),g.push(R),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const Be=C.xr.getDepthSensingMesh();Be!==null&&Hn(Be,W,-1/0,C.sortObjects)}Hn(b,W,0,C.sortObjects),R.finish(),L!==null&&L.updateLights(A.state.lightsArray),C.sortObjects===!0&&R.sort(he,qe),ge=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ge&&B.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),ye===!0&&ce.beginShadows();const ee=A.state.shadowsArray;if(_e.render(ee,b,W),ye===!0&&ce.endShadows(),(j&&E.hasRenderPass())===!1){const Be=R.opaque,Ae=R.transmissive;if(A.setupLights(),W.isArrayCamera){const Ie=W.cameras;if(Ae.length>0)for(let He=0,et=Ie.length;He<et;He++){const lt=Ie[He];ti(Be,Ae,b,lt)}ge&&B.render(b);for(let He=0,et=Ie.length;He<et;He++){const lt=Ie[He];fi(R,b,lt,lt.viewport)}}else Ae.length>0&&ti(Be,Ae,b,W),ge&&B.render(b),fi(R,b,W)}O!==null&&F===0&&(Ke.updateMultisampleRenderTarget(O),Ke.updateRenderTargetMipmap(O)),j&&E.end(C),b.isScene===!0&&b.onAfterRender(C,b,W),H.resetDefaultState(),U=-1,q=null,x.pop(),x.length>0?(A=x[x.length-1],Ke.setTextureUnits(A.state.textureUnits),ye===!0&&ce.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,L!==null&&L.renderEnd()};function Hn(b,W,ne,j){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)ne=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Be=W.isArrayCamera?it:De;if(!b.frustumCulled||b.intersectsFrustum(Be)){j&&J.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ne);const Ae=pe.update(b),Ie=b.material;Ie.visible&&R.push(b,Ae,Ie,ne,J.z,null,W)}}else if(b.isMesh||b.isLine||b.isPoints){const Be=W.isArrayCamera?it:De;if(!b.frustumCulled||b.intersectsFrustum(Be)){const Ae=pe.update(b),Ie=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),J.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),J.copy(Ae.boundingSphere.center)),J.applyMatrix4(b.matrixWorld).applyMatrix4(Ne)),Array.isArray(Ie)){const He=Ae.groups;for(let et=0,lt=He.length;et<lt;et++){const ke=He[et],ut=Ie[ke.materialIndex];ut&&ut.visible&&R.push(b,Ae,ut,ne,J.z,ke,W)}}else Ie.visible&&R.push(b,Ae,Ie,ne,J.z,null,W)}}}const be=b.children;for(let Be=0,Ae=be.length;Be<Ae;Be++)Hn(be[Be],W,ne,j)}function fi(b,W,ne,j){const{opaque:ee,transmissive:be,transparent:Be}=b;A.setupLightsView(ne),ye===!0&&ce.setGlobalState(C.clippingPlanes,ne),j&&Re.viewport(k.copy(j)),ee.length>0&&di(ee,W,ne),be.length>0&&di(be,W,ne),Be.length>0&&di(Be,W,ne),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ti(b,W,ne,j){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[j.id]===void 0){const ke=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[j.id]=new An(1,1,{generateMipmaps:!0,type:ke?Tn:$n,minFilter:Rr,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const be=A.state.transmissionRenderTarget[j.id],Be=j.viewport||k;be.setSize(Be.z*C.transmissionResolutionScale,Be.w*C.transmissionResolutionScale);const Ae=C.getRenderTarget(),Ie=C.getActiveCubeFace(),He=C.getActiveMipmapLevel();C.setRenderTarget(be),C.getClearColor(X),Z=C.getClearAlpha(),Z<1&&C.setClearColor(16777215,.5),C.clear(),ge&&B.render(ne);const et=C.toneMapping;C.toneMapping=rr;const lt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),A.setupLightsView(j),ye===!0&&ce.setGlobalState(C.clippingPlanes,j),di(b,ne,j),Ke.updateMultisampleRenderTarget(be),Ke.updateRenderTargetMipmap(be),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ut=0,Gt=W.length;ut<Gt;ut++){const Tt=W[ut],{object:yt,geometry:an,material:ze,group:_n}=Tt;if(ze.side===Mi&&yt.layers.test(j.layers)){const pt=ze.side;ze.side=Bn,ze.needsUpdate=!0,Up(yt,ne,j,an,ze,_n),ze.side=pt,ze.needsUpdate=!0,ke=!0}}ke===!0&&(Ke.updateMultisampleRenderTarget(be),Ke.updateRenderTargetMipmap(be))}C.setRenderTarget(Ae,Ie,He),C.setClearColor(X,Z),lt!==void 0&&(j.viewport=lt),C.toneMapping=et}function di(b,W,ne){const j=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,be=b.length;ee<be;ee++){const Be=b[ee],{object:Ae,geometry:Ie,group:He}=Be;let et=Be.material;et.allowOverride===!0&&j!==null&&(et=j),Ae.layers.test(ne.layers)&&Up(Ae,W,ne,Ie,et,He)}}function Up(b,W,ne,j,ee,be){L!==null&&ee.isNodeMaterial&&L.setObject(b,ee),b.onBeforeRender(C,W,ne,j,ee,be),b.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ee.onBeforeRender(C,W,ne,j,b,be),ee.transparent===!0&&ee.side===Mi&&ee.forceSinglePass===!1?(ee.side=Bn,ee.needsUpdate=!0,C.renderBufferDirect(ne,W,j,ee,b,be),ee.side=ps,ee.needsUpdate=!0,C.renderBufferDirect(ne,W,j,ee,b,be),ee.side=Mi):C.renderBufferDirect(ne,W,j,ee,b,be),b.onAfterRender(C,W,ne,j,ee,be)}function Fp(b){let W=0;for(const ne of b)ne.texture!==null&&W++;return W}function Eo(b,W,ne){W.isScene!==!0&&(W=ae);const j=Ue.get(b),ee=A.state.lights,be=A.state.shadowsArray,Be=ee.state.version,Ae=fe.getParameters(b,ee.state,be,W,ne,A.state.lightProbeGridArray),Ie=fe.getProgramCacheKey(Ae);let He=j.programs;j.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;const et=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;j.envMap=N.get(b.envMap||j.environment,et),j.envMapRotation=j.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",st),He=new Map,j.programs=He,j.programVariants=new Map);let lt=He.get(Ie);if(lt!==void 0){if(j.currentProgram===lt&&j.lightsStateVersion===Be)return Bp(b,Ae),lt}else Ae.uniforms=fe.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,ne,Ae),b.onBeforeCompile(Ae,C),lt=fe.acquireProgram(Ae,Ie),He.set(Ie,lt),j.uniforms=Ae.uniforms;const ke=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=ce.uniform),Bp(b,Ae),j.needsLights=Px(b),j.lightsStateVersion=Be,j.needsLights&&(ke.ambientLightColor.value=ee.state.ambient,ke.lightProbe.value=ee.state.probe,ke.sunLights.value=ee.state.sun,ke.sunLightShadows.value=ee.state.sunShadow,ke.directionalLights.value=ee.state.directional,ke.directionalLightShadows.value=ee.state.directionalShadow,ke.spotLights.value=ee.state.spot,ke.spotLightShadows.value=ee.state.spotShadow,ke.rectAreaLights.value=ee.state.rectArea,ke.ltc_1.value=ee.state.rectAreaLTC1,ke.ltc_2.value=ee.state.rectAreaLTC2,ke.pointLights.value=ee.state.point,ke.pointLightShadows.value=ee.state.pointShadow,ke.hemisphereLights.value=ee.state.hemi,ke.sunShadowMatrix.value=ee.state.sunShadowMatrix,ke.sunShadowCascade.value=ee.state.sunShadowCascade,ke.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ke.spotLightMatrix.value=ee.state.spotLightMatrix,ke.spotLightMap.value=ee.state.spotLightMap,ke.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=Fp(A.state.lightProbeGridArray),j.currentProgram=lt,j.uniformsList=null,lt}function Rx(b,W,ne,j,ee){const be=Ue.get(b),Be=be.currentProgram.id+","+j+","+ee;let Ae=be.programVariants.get(Be);return Ae===void 0?(Ae=Eo(b,W,ne),be.programVariants.set(Be,Ae)):(be.currentProgram=Ae,be.uniformsList=null,be.outputColorSpace=j,be.toneMapping=ee),Ae}function Op(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=nu.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function Bp(b,W){const ne=Ue.get(b);ne.outputColorSpace=W.outputColorSpace,ne.batching=W.batching,ne.batchingColor=W.batchingColor,ne.instancing=W.instancing,ne.instancingColor=W.instancingColor,ne.instancingMorph=W.instancingMorph,ne.skinning=W.skinning,ne.morphTargets=W.morphTargets,ne.morphNormals=W.morphNormals,ne.morphColors=W.morphColors,ne.morphTargetsCount=W.morphTargetsCount,ne.numClippingPlanes=W.numClippingPlanes,ne.numIntersection=W.numClipIntersection,ne.vertexAlphas=W.vertexAlphas,ne.vertexTangents=W.vertexTangents,ne.toneMapping=W.toneMapping}function bx(b,W,ne,j,ee){W.isScene!==!0&&(W=ae),Ke.resetTextureUnits();const be=W.fog,Be=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Ae=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ct.workingColorSpace,Ie=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,He=N.get(j.envMap||Be,Ie),et=j.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,lt=!!ne.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ke=!!ne.morphAttributes.position,ut=!!ne.morphAttributes.normal,Gt=!!ne.morphAttributes.color;let Tt=rr;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Tt=C.toneMapping);const yt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,an=yt!==void 0?yt.length:0,ze=Ue.get(j),_n=A.state.lights;if(ye===!0&&(Te===!0||b!==q)){const It=b===q&&j.id===U;ce.setState(j,b,It)}let pt=!1,Yr=!1;j.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==_n.state.version||ee.isBatchedMesh&&ze.batching===!1||!ee.isBatchedMesh&&ze.batching===!0||ee.isBatchedMesh&&ze.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&ze.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&ze.instancing===!1||!ee.isInstancedMesh&&ze.instancing===!0||ee.isSkinnedMesh&&ze.skinning===!1||!ee.isSkinnedMesh&&ze.skinning===!0||ee.isInstancedMesh&&ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ze.instancingMorph===!1&&ee.morphTexture!==null||ze.envMap!==He||j.fog===!0&&ze.fog!==be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ce.numPlanes||ze.numIntersection!==ce.numIntersection)||ze.vertexAlphas!==et||ze.vertexTangents!==lt||ze.morphTargets!==ke||ze.morphNormals!==ut||ze.morphColors!==Gt||ze.morphTargetsCount!==an||ze.numLightProbeGrids!==Fp(A.state.lightProbeGridArray)?pt=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==Tt)&&(Yr=!0):(pt=!0,ze.__version=j.version);let ln=ze.currentProgram;(pt===!0||Yr===!0)&&(ln=Yr===!0?Rx(j,W,ee,Ae,Tt):Eo(j,W,ee),L&&j.isNodeMaterial&&L.onUpdateProgram(j,ln,ze));let Ga=!1,dr=!1,$r=!1;const dt=ln.getUniforms(),en=ze.uniforms;if(Re.useProgram(ln.program)&&(Ga=!0,dr=!0,$r=!0),j.id!==U&&(U=j.id,dr=!0),Ga||q!==b){Re.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),dt.setValue(V,"projectionMatrix",b.projectionMatrix),dt.setValue(V,"viewMatrix",b.matrixWorldInverse);const Zt=dt.map.cameraPosition;Zt!==void 0&&Zt.setValue(V,rt.setFromMatrixPosition(b.matrixWorld)),vt.logarithmicDepthBuffer&&dt.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&dt.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,dr=!0,$r=!0)}if(ze.needsLights&&(_n.state.sunShadowMap.length>0&&dt.setValue(V,"sunShadowMap",_n.state.sunShadowMap,Ke),_n.state.directionalShadowMap.length>0&&dt.setValue(V,"directionalShadowMap",_n.state.directionalShadowMap,Ke),_n.state.spotShadowMap.length>0&&dt.setValue(V,"spotShadowMap",_n.state.spotShadowMap,Ke),_n.state.pointShadowMap.length>0&&dt.setValue(V,"pointShadowMap",_n.state.pointShadowMap,Ke)),ee.isSkinnedMesh){dt.setOptional(V,ee,"bindMatrix"),dt.setOptional(V,ee,"bindMatrixInverse");const It=ee.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),dt.setValue(V,"boneTexture",It.boneTexture,Ke))}ee.isBatchedMesh&&(dt.setOptional(V,ee,"batchingTexture"),dt.setValue(V,"batchingTexture",ee._matricesTexture,Ke),dt.setOptional(V,ee,"batchingIdTexture"),dt.setValue(V,"batchingIdTexture",ee._indirectTexture,Ke),dt.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dt.setValue(V,"batchingColorTexture",ee._colorsTexture,Ke));const hi=ne.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&ue.update(ee,ne,ln),(dr||ze.receiveShadow!==ee.receiveShadow)&&(ze.receiveShadow=ee.receiveShadow,dt.setValue(V,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(en.envMapIntensity.value=W.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=S2()),dr){if(dt.setValue(V,"toneMappingExposure",C.toneMappingExposure),ze.needsLights&&Cx(en,$r),be&&j.fog===!0&&Me.refreshFogUniforms(en,be),Me.refreshMaterialUniforms(en,j,z,re,A.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){const It=y;let Zt=0;for(const Xi of A.state.lightProbeGridArray)Xi.texture!==null&&(It.textures[Zt]=Xi.texture,It.min[Zt]=Xi.boundingBox.min,It.max[Zt]=Xi.boundingBox.max,It.resolution[Zt]=Xi.resolution,Zt++);for(const Xi in It)It[Xi].length=Zt;en.probesSH.value=It.textures,en.probesMin.value=It.min,en.probesMax.value=It.max,en.probesResolution.value=It.resolution}nu.upload(V,Op(ze),en,Ke)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(nu.upload(V,Op(ze),en,Ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&dt.setValue(V,"center",ee.center),dt.setValue(V,"modelViewMatrix",ee.modelViewMatrix),dt.setValue(V,"normalMatrix",ee.normalMatrix),dt.setValue(V,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){const It=j.uniformsGroups;for(let Zt=0,Xi=It.length;Zt<Xi;Zt++){const zp=It[Zt];te.update(zp,ln),te.bind(zp,ln)}}return ln}function Cx(b,W){b.ambientLightColor.needsUpdate=W,b.lightProbe.needsUpdate=W,b.sunLights.needsUpdate=W,b.sunLightShadows.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function Px(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,W,ne){const j=Ue.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=W,Ue.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ne,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){const ne=Ue.get(b);ne.__webglFramebuffer=W,ne.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,ne=0){O=b,G=W,F=ne;let j=null,ee=!1,be=!1;if(b){const Ae=Ue.get(b);if(Ae.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(V.FRAMEBUFFER,Ae.__webglFramebuffer),k.copy(b.viewport),$.copy(b.scissor),oe=b.scissorTest,Re.viewport(k),Re.scissor($),Re.setScissorTest(oe),U=-1;return}else if(Ae.__webglFramebuffer===void 0)Ke.setupRenderTarget(b);else if(Ae.__hasExternalTextures)Ke.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const et=b.depthTexture;if(Ae.__boundDepthTexture!==et){if(et!==null&&Ue.has(et)&&(b.width!==et.image.width||b.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(b)}}const Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);const He=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[W])?j=He[W][ne]:j=He[W],ee=!0):b.samples>0&&Ke.useMultisampledRTT(b)===!1?j=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?j=He[ne]:j=He,k.copy(b.viewport),$.copy(b.scissor),oe=b.scissorTest}else k.copy(Le).multiplyScalar(z).floor(),$.copy($e).multiplyScalar(z).floor(),oe=Ye;if(ne!==0&&(j=I),Re.bindFramebuffer(V.FRAMEBUFFER,j)&&Re.drawBuffers(b,j),Re.viewport(k),Re.scissor($),Re.setScissorTest(oe),ee){const Ae=Ue.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae.__webglTexture,ne)}else if(be){const Ae=W;for(let Ie=0;Ie<b.textures.length;Ie++){const He=Ue.get(b.textures[Ie]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ie,He.__webglTexture,ne,Ae)}}else if(b!==null&&ne!==0){const Ae=Ue.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ae.__webglTexture,ne)}U=-1};function kp(b){const W=Ue.get(b);return(W.__readFormat!==b.format||W.__readType!==b.type)&&(W.__readFormat=b.format,W.__readType=b.type,W.__formatReadable=vt.textureFormatReadable(b.format),W.__typeReadable=vt.textureTypeReadable(b.type)),W}this.readRenderTargetPixels=function(b,W,ne,j,ee,be,Be,Ae=0){if(!(b&&b.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Re.bindFramebuffer(V.FRAMEBUFFER,Ie);try{const He=b.textures[Ae],et=He.format,lt=He.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ae);const ke=kp(He);if(ke.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-j&&ne>=0&&ne<=b.height-ee&&V.readPixels(W,ne,j,ee,Se.convert(et),Se.convert(lt),be)}finally{const He=O!==null?Ue.get(O).__webglFramebuffer:null;Re.bindFramebuffer(V.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,W,ne,j,ee,be,Be,Ae=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(W>=0&&W<=b.width-j&&ne>=0&&ne<=b.height-ee){Re.bindFramebuffer(V.FRAMEBUFFER,Ie);const He=b.textures[Ae],et=He.format,lt=He.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ae);const ke=kp(He);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ut),V.bufferData(V.PIXEL_PACK_BUFFER,be.byteLength,V.STREAM_READ),V.readPixels(W,ne,j,ee,Se.convert(et),Se.convert(lt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Gt=O!==null?Ue.get(O).__webglFramebuffer:null;Re.bindFramebuffer(V.FRAMEBUFFER,Gt);const Tt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await zy(V,Tt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ut),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,be),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ut),V.deleteSync(Tt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,ne=0){const j=Math.pow(2,-ne),ee=Math.floor(b.image.width*j),be=Math.floor(b.image.height*j),Be=W!==null?W.x:0,Ae=W!==null?W.y:0;Ke.setTexture2D(b,0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,Be,Ae,ee,be),Re.unbindTexture()},this.copyTextureToTexture=function(b,W,ne=null,j=null,ee=0,be=0){let Be,Ae,Ie,He,et,lt,ke,ut,Gt;const Tt=b.isCompressedTexture?b.mipmaps[be]:b.image;if(ne!==null)Be=ne.max.x-ne.min.x,Ae=ne.max.y-ne.min.y,Ie=ne.isBox3?ne.max.z-ne.min.z:1,He=ne.min.x,et=ne.min.y,lt=ne.isBox3?ne.min.z:0;else{const dt=Math.pow(2,-ee);Be=Math.floor(Tt.width*dt),Ae=Math.floor(Tt.height*dt),b.isDataArrayTexture?Ie=Tt.depth:b.isData3DTexture?Ie=Math.floor(Tt.depth*dt):Ie=1,He=0,et=0,lt=0}j!==null?(ke=j.x,ut=j.y,Gt=j.z):(ke=0,ut=0,Gt=0);const yt=Se.convert(W.format),an=Se.convert(W.type);let ze;W.isData3DTexture?(Ke.setTexture3D(W,0),ze=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ke.setTexture2DArray(W,0),ze=V.TEXTURE_2D_ARRAY):(Ke.setTexture2D(W,0),ze=V.TEXTURE_2D),Re.activeTexture(V.TEXTURE0),Re.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),Re.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Re.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);const _n=Re.getParameter(V.UNPACK_ROW_LENGTH),pt=Re.getParameter(V.UNPACK_IMAGE_HEIGHT),Yr=Re.getParameter(V.UNPACK_SKIP_PIXELS),ln=Re.getParameter(V.UNPACK_SKIP_ROWS),Ga=Re.getParameter(V.UNPACK_SKIP_IMAGES);Re.pixelStorei(V.UNPACK_ROW_LENGTH,Tt.width),Re.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt.height),Re.pixelStorei(V.UNPACK_SKIP_PIXELS,He),Re.pixelStorei(V.UNPACK_SKIP_ROWS,et),Re.pixelStorei(V.UNPACK_SKIP_IMAGES,lt);const dr=b.isDataArrayTexture||b.isData3DTexture,$r=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const dt=Ue.get(b),en=Ue.get(W),hi=Ue.get(dt.__renderTarget),It=Ue.get(en.__renderTarget);Re.bindFramebuffer(V.READ_FRAMEBUFFER,hi.__webglFramebuffer),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Zt=0;Zt<Ie;Zt++)dr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,ee,lt+Zt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ue.get(W).__webglTexture,be,Gt+Zt)),V.blitFramebuffer(He,et,He+Be,et+Ae,ke,ut,ke+Be,ut+Ae,V.DEPTH_BUFFER_BIT,V.NEAREST);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||b.isRenderTargetTexture||Ue.has(b)){const dt=Ue.get(b),en=Ue.get(W);Re.bindFramebuffer(V.READ_FRAMEBUFFER,P),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,D);for(let hi=0;hi<Ie;hi++)dr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dt.__webglTexture,ee,lt+hi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dt.__webglTexture,ee),$r?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,en.__webglTexture,be,Gt+hi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,en.__webglTexture,be),ee!==0?V.blitFramebuffer(He,et,He+Be,et+Ae,ke,ut,ke+Be,ut+Ae,V.COLOR_BUFFER_BIT,V.NEAREST):$r?V.copyTexSubImage3D(ze,be,ke,ut,Gt+hi,He,et,Be,Ae):V.copyTexSubImage2D(ze,be,ke,ut,He,et,Be,Ae);Re.bindFramebuffer(V.READ_FRAMEBUFFER,null),Re.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else $r?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(ze,be,ke,ut,Gt,Be,Ae,Ie,yt,an,Tt.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(ze,be,ke,ut,Gt,Be,Ae,Ie,yt,Tt.data):V.texSubImage3D(ze,be,ke,ut,Gt,Be,Ae,Ie,yt,an,Tt):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,be,ke,ut,Be,Ae,yt,an,Tt.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,be,ke,ut,Tt.width,Tt.height,yt,Tt.data):V.texSubImage2D(V.TEXTURE_2D,be,ke,ut,Be,Ae,yt,an,Tt);Re.pixelStorei(V.UNPACK_ROW_LENGTH,_n),Re.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pt),Re.pixelStorei(V.UNPACK_SKIP_PIXELS,Yr),Re.pixelStorei(V.UNPACK_SKIP_ROWS,ln),Re.pixelStorei(V.UNPACK_SKIP_IMAGES,Ga),be===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(ze),Re.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&Ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ke.setTextureCube(b,0):b.isData3DTexture?Ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ke.setTexture2DArray(b,0):Ke.setTexture2D(b,0),Re.unbindTexture()},this.resetState=function(){G=0,F=0,O=null,Re.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),n.unpackColorSpace=ct._getUnpackColorSpace()}}const K0=[[730,1150,2500],[570,850,2400],[530,1840,2480],[640,1190,2390],[400,1950,2550]],Z0={update(){},shout(){},cry(){},slap(){},whiff(){},splat(){},skid(){},retch(){},bray(){},rumble(){},boom(){},moan(){},crash(){},ding(){},end(){}},ff=[[48,99,43,44,43,99,39,99],[36,39,43,99,47,48,99,99],[44,99,41,43,44,99,48,99],[47,99,43,99,38,41,43,99],[51,99,50,51,48,99,43,99],[44,99,48,99,51,50,48,99],[47,50,53,99,50,47,44,43],[36,99,43,99,36,99,99,43]],df=[12,12,17,19,12,8,19,12],Q0=[[27,31],[27,31],[29,32],[27,30],[27,31],[27,32],[26,30],[27,31]],J0=99,xn=t=>41.2*Math.pow(2,t/12);function y2(t){const{ctx:e,out:n}=t.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5;const r=e.createWaveShaper(),s=new Float32Array(1025);for(let w=0;w<s.length;w+=1)s[w]=Math.tanh((w-512)/512*1.5)/Math.tanh(1.5)*.95;r.curve=s,i.connect(r).connect(n);let o=1;const a=e.createBuffer(1,e.sampleRate,e.sampleRate),l=a.getChannelData(0);for(let w=0;w<l.length;w+=1)l[w]=Math.random()*2-1;const u=(w,L,I,P)=>{const D=e.createGain();return D.gain.setValueAtTime(1e-4,w),D.gain.exponentialRampToValueAtTime(P*o,w+L),D.gain.exponentialRampToValueAtTime(1e-4,w+I),D.connect(i),D},c=(w,L,I,P,D,G,F=.005)=>{const O=e.createOscillator();O.type=w,O.frequency.setValueAtTime(L,P),O.frequency.exponentialRampToValueAtTime(Math.max(20,I),P+D),O.connect(u(P,F,D,G)),O.start(P),O.stop(P+D+.05)},p=(w,L,I,P,D,G,F=.003)=>{const O=e.createBufferSource();O.buffer=a,O.loop=!0;const U=e.createBiquadFilter();U.type=w,U.frequency.setValueAtTime(L,P),U.frequency.exponentialRampToValueAtTime(Math.max(30,I),P+D),O.connect(U).connect(u(P,F,D,G)),O.start(P,Math.random()*.8),O.stop(P+D+.05)},d=e.createBufferSource();d.buffer=a,d.loop=!0;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=3600,h.Q.value=.5;const _=e.createGain();_.gain.value=.02,d.connect(h).connect(_).connect(i),d.start();const M=e.createWaveShaper(),v=new Float32Array(257);for(let w=0;w<v.length;w+=1)v[w]=Math.tanh((w-128)/128*3.2);M.curve=v;const f=e.createGain();f.gain.value=1.15;const m=[6,8,9].map((w,L)=>{const I=e.createBiquadFilter();I.type="bandpass",I.Q.value=w;const P=e.createGain();return P.gain.value=[1.5,1.2,.7][L],M.connect(I).connect(P).connect(f),I});f.connect(i);let S=null;const y=w=>Math.max(1,Math.min(7,w.split(/[^A-Z]*[AEIOUY]+[^AEIOUY]*/).length-1)),R=e.createOscillator();R.frequency.value=2300;const A=e.createGain();A.gain.value=0,R.connect(A).connect(i),R.start();let g=0,x=0,E="menu";const C=(w,L,I,P)=>{const D=E==="lost"?-5:E==="won"?2:0;if((w===0||w===4)&&c("triangle",xn(df[L]+D),xn(df[L]+D),I,P*3,.2,.02),w===2||w===6)for(const F of Q0[L])c("triangle",xn(F+D),xn(F+D),I,P*1.4,.05,.01);const G=ff[L][w];G!==J0&&c("sine",xn(G+D),xn(G+D-(E==="lost"?.6:0)),I,P*2.2,.1,.012),w%2===1&&p("highpass",6500,6e3,I,.05,.025)};return{update({mood:w,through:L,rage:I,course:P}){const D=e.currentTime,G=w==="play";w!==E&&(E=w,g=0,x=D+(w==="won"||w==="lost"?1.6:.05)),_.gain.setTargetAtTime(.018+I*.04,D,.3),A.gain.setTargetAtTime(G&&I>.5?.014:0,D,.4),R.frequency.setTargetAtTime(2200+I*700+Math.sin(D*31)*60,D,.05);const F=60/(G?132+L*38+P*9:E==="lost"?78:104)/2;x<D-.5&&(x=D);const O=Math.round(I*3);for(o=G?1.9:1.5;x<D+.12;){const U=g%8,q=Math.floor(g/8)%ff.length;if(!G){C(U,q,x,F),g+=1,x+=F;continue}if(U===0||U===4){const $=xn(df[q]+O-(U===4?5:0));c("sawtooth",$,$*.985,x,F*1.5,.1,.012),c("triangle",$,$*.985,x,F*1.6,.3)}if(U===2||U===6)for(const $ of Q0[q])c("square",xn($+O),xn($+O),x,F*.7,.04);const k=ff[q][U];k!==J0&&(c("triangle",xn(k+O),xn(k+O),x,F*1.5,.15,.002),c("sine",xn(k+O+24),xn(k+O+24),x,.05,.06,.001),P>=2&&c("square",xn(k+O-12),xn(k+O-12),x,F*.8,.035)),(U===0||U===4||P>=1&&U===3)&&c("sine",130,42,x,.16,.42),(U===2||U===6)&&p("bandpass",1900,1300,x,.11,.24),(L>.3||U%2===1)&&p("highpass",7500,7e3,x,.035,.09),P>=1&&(U===3||U===6)&&c("square",700,1050,x,.05,.03),P>=2&&U%2===0&&(c("square",562,556,x,.11,.05),c("square",845,838,x,.09,.035)),P>=3&&U%4===0&&c("sine",82,34,x,.3,.5),g+=1,x+=F}},shout(w,L){const I=e.currentTime+.01;o=1.6;const P=y(w),D=.13+L*.03,G=150+L*120;if(S)try{S.stop(I)}catch{}const F=e.createOscillator();F.type="sawtooth";const O=e.createGain();O.gain.setValueAtTime(1e-4,I);for(let U=0;U<P;U+=1){const q=I+U*D,k=U===P-1,$=k?D*2.2:D,oe=1+U/Math.max(1,P-1)*.35+(Math.random()-.5)*.12;F.frequency.setValueAtTime(G*oe*.86,q),F.frequency.linearRampToValueAtTime(G*oe*1.18,q+$*.35),F.frequency.linearRampToValueAtTime(G*oe*(k?.72:.95),q+$);const X=K0[Math.floor(Math.random()*K0.length)];m.forEach((Z,ie)=>Z.frequency.setTargetAtTime(X[ie],q,.018)),O.gain.setTargetAtTime(.75+L*.6,q,.01),O.gain.setTargetAtTime(1e-4,q+$*.72,.022),p("bandpass",2600,1700,q,.045,.1+L*.08)}F.connect(O).connect(M),F.start(I),F.stop(I+D*(P+1.4)+.1),S=F},cry(w){o=w==="chicken"||w==="flock"?2.6:w==="steak"||w==="cow"?1.1:2;const L=e.currentTime+.01;if(w==="flock")for(let I=0;I<6;I+=1){const P=560+Math.random()*500;c("square",P,P*1.6,L+I*.06+Math.random()*.03,.07,.05)}else if(w==="shark"){c("sawtooth",92,58,L,.34,.24,.05);for(let I=0;I<3;I+=1)p("bandpass",2400,900,L+.12+I*.11,.05,.4)}else if(w==="chicken"){for(let I=0;I<3;I+=1)c("square",620+I*60,980+I*160,L+I*.09,.07,.055);c("square",780,1500,L+.29,.16,.065)}else if(w==="fish")for(let I=0;I<3;I+=1)c("sine",260+I*90,760+I*80,L+I*.1,.09,.14),p("lowpass",1500,400,L+I*.1,.06,.16);else{const I=e.createOscillator();I.type="sawtooth",I.frequency.setValueAtTime(118,L),I.frequency.linearRampToValueAtTime(172,L+.25),I.frequency.linearRampToValueAtTime(104,L+.85);const P=e.createBiquadFilter();P.type="lowpass",P.Q.value=5,P.frequency.setValueAtTime(260,L),P.frequency.linearRampToValueAtTime(900,L+.3),P.frequency.linearRampToValueAtTime(320,L+.85),I.connect(P).connect(u(L,.08,.9,.3)),I.start(L),I.stop(L+1)}},slap(w,L){const I=e.currentTime+.002;o=L?2.5:2.2,p("bandpass",1500,700,I,.12,2.6,.001),p("highpass",3200,2400,I,.045,.9,.001),p("lowpass",900,260,I,.12,1.6,.001),p("bandpass",1100,800,I+.07,.16,.45,.004),c("sine",230,60,I,.17,.75,.002);const P=392*Math.pow(2,Math.min(12,w)/12);c("triangle",P,P,I+.02,.14,.12),L&&c("triangle",P*1.5,P*1.5,I+.08,.2,.14)},whiff(){o=5,p("bandpass",500,1700,e.currentTime+.002,.2,.28,.06)},splat(){o=2.8;const w=e.currentTime+.002;p("lowpass",1300,180,w,.2,.7),c("sine",340,90,w,.14,.3),c("square",1900,1880,w+.03,.05,.03)},skid(){o=3.4;const w=e.currentTime+.002;c("sawtooth",900+Math.random()*300,1500+Math.random()*500,w,.09,.05,.015),p("bandpass",2600,1500,w,.1,.12,.01)},retch(){o=1.9;const w=e.currentTime+.01,L=e.createOscillator();L.type="sawtooth",L.frequency.setValueAtTime(190,w),L.frequency.linearRampToValueAtTime(240,w+.15),L.frequency.linearRampToValueAtTime(70,w+.8);const I=e.createBiquadFilter();I.type="bandpass",I.Q.value=3,I.frequency.setValueAtTime(420,w),I.frequency.linearRampToValueAtTime(1300,w+.25),I.frequency.linearRampToValueAtTime(260,w+.8),L.connect(I).connect(u(w,.06,.85,.6)),L.start(w),L.stop(w+.95);for(let P=0;P<5;P+=1)c("sine",240+Math.random()*200,90,w+.4+P*.07,.07,.14)},bray(){o=1.3;const w=e.currentTime+.5;for(let L=0;L<2;L+=1){const I=w+L*.72;c("sawtooth",620,980,I,.26,.2,.05),p("bandpass",1800,2600,I,.24,.16,.06),c("sawtooth",330,170,I+.28,.4,.34,.03),c("square",165,88,I+.28,.4,.12,.03)}},rumble(){o=1.3;const w=e.currentTime+.01;p("lowpass",90,320,w,1.9,.9,1.2);for(let L=0;L<9;L+=1)c("sine",70+L*6,40,w+L*.2,.22,.2+L*.03);c("triangle",1500,260,w+1.3,.75,.12,.2)},boom(){o=1.4;const w=e.currentTime+.002;c("sine",120,24,w,.7,1,.002),p("lowpass",900,70,w,.5,1,.002);for(let L=0;L<6;L+=1)c("triangle",1400+Math.random()*2600,1200,w+.03+Math.random()*.25,.2,.07)},moan(){o=1;const w=e.currentTime+.01;for(const[L,I]of[[74,.34],[111,.2]]){const P=e.createOscillator();P.type="sawtooth",P.frequency.setValueAtTime(L*.85,w),P.frequency.linearRampToValueAtTime(L*1.3,w+.35),P.frequency.linearRampToValueAtTime(L*.7,w+1.3);const D=e.createBiquadFilter();D.type="lowpass",D.Q.value=6,D.frequency.setValueAtTime(220,w),D.frequency.linearRampToValueAtTime(1e3,w+.4),D.frequency.linearRampToValueAtTime(240,w+1.3),P.connect(D).connect(u(w,.1,1.4,I)),P.start(w),P.stop(w+1.5)}},crash(){o=2;const w=e.currentTime+.002;for(let L=0;L<7;L+=1){const I=1800+Math.random()*3600;c("triangle",I,I*.96,w+Math.random()*.16,.12+Math.random()*.18,.09)}p("highpass",2600,4200,w,.3,.32),c("sawtooth",196,98,w+.05,.5,.16)},ding(){o=2.4;const w=e.currentTime+.002;c("sine",2093,2090,w,.6,.16),c("sine",4190,4180,w,.25,.05)},end(w){o=2.6;const L=e.currentTime+.25;w?[523,659,784,1047,1319].forEach((I,P)=>c("square",I,I,L+P*.1,P===4?.7:.14,.09)):[311,294,277,196].forEach((I,P)=>c("sawtooth",I,I*(P===3?.8:.98),L+P*.24,P===3?.9:.24,.13))}}}function E2(t,e){const n=new ix(new yp(1,1),new Xn({color:16777215,roughness:.5}),e);n.frustumCulled=!1,t.add(n);const i=[],r=new Ge,s=new Yt;for(let l=0;l<e;l+=1)i.push({life:0,span:1,size:0,grow:0,fall:0,at:new Y,go:new Y}),n.setColorAt(l,r);let o=0;const a=l=>{r.set(l),n.setColorAt(o,r),n.instanceColor&&(n.instanceColor.needsUpdate=!0);const u=i[o];return o=(o+1)%e,u};return{burst(l,u,c,p,d){for(let h=0;h<c;h+=1){const _=a(u);_.span=_.life=.35+Math.random()*.4,_.size=d*(.5+Math.random()),_.grow=0,_.fall=13,_.at.copy(l);const M=Math.random()*Math.PI*2;_.go.set(Math.cos(M)*p*Math.random(),p*(.4+Math.random()*.8),Math.sin(M)*p*Math.random())}},steam(l,u){const c=a(16777215);c.span=c.life=.5+Math.random()*.25,c.size=.07,c.grow=.32,c.fall=-1.5,c.at.copy(l),c.go.set(u*(3+Math.random()),.8+Math.random(),0)},update(l){i.forEach((u,c)=>{u.life=Math.max(0,u.life-l),u.go.y-=u.fall*l,u.at.addScaledVector(u.go,l);const p=u.life/u.span;s.position.copy(u.at),s.scale.setScalar(u.life>0?(u.size+u.grow*(1-p))*Math.min(1,p*2.5):0),s.updateMatrix(),n.setMatrixAt(c,s.matrix)}),n.instanceMatrix.needsUpdate=!0}}}const ko="Impact, Haettenschweiler, 'Arial Black', 'Arial Narrow Bold', sans-serif",w2={chicken:["IT'S RAW!","IT'S STILL CLUCKING!","IT JUST LAID AN EGG!","RAW! RAW! RAW!","IT HAS A PULSE!"],fish:["IT'S STILL SWIMMING!","IT BLINKED AT ME!","PUT IT BACK IN THE SEA!","IT'S RAW!","IT WANTS ITS MUM!"],steak:["IT'S STILL MOOING!","IT'S EATING THE SALAD!","A VET COULD SAVE IT!","IT'S RAW!"],flock:["THREE OF THEM?!","IT'S A CHOIR!","WHO STACKED THESE?!","THEY FORMED A UNION!","THEY'RE ALL RAW!"],shark:["THAT'S A SHARK!","IT HAS TEETH!","IT ATE THE GARNISH!","IT BIT THE PLATE!"],cow:["THAT'S A WHOLE COW!","IT HAS A NAME TAG!","IT'S CHEWING!","THAT'S A PET!"]},T2=["DID IT JUST MOO?!","IT HAS HORNS!","STAY DOWN!"],A2=["THAT WAS AIR!","HIT THE FOOD!","WHAT WAS THAT?!"],R2=["TWO FOR ONE!","TAKE THAT ONE TOO!","ALL OF IT! RAW!"],b2=["ALL OF THEM! OUT!","STRIKE!!!","THE WHOLE FARM! OUT!"],j0=["SEND IT BACK!","THEY'RE GETTING BIGGER!","IT'S A WHOLE FARM!","WHAT IS THAT NOISE?!","NOT MORE OF THEM?!"],C2=["CHEF THIS STEAK IS SO RAW IT IS STILL GIVING MILK!!!","THIS BEEF IS SO RAW A VET COULD STILL SAVE IT!!!","IT IS SO RAW IT JUST ASKED ME FOR THE BILL!!!"],eg=[["YOU DONKEY!","WHO LET THAT OUT?!","THEY WILL EAT THAT!"],["WAKE UP, DONKEY!","ARE YOU ASLEEP?!","IT WAVED AT ME!"],["GET OUT!!!","SHUT IT DOWN!!!"]],P2="THE COW HAS A TABLE!!!",L2="FINE! SHE CAN STAY!",I2=(t,e)=>t.left<e.right&&t.right>e.left&&t.top<e.bottom&&t.bottom>e.top,N2=[0,-1,1,-2,2,-3,3,-4,4,-5,5];function D2(t){const e=t.hud.canvas.getContext("2d"),n=[];let i="",r=9,s=1,o=!1,a=!1,l=[],u=0,c=0,p="",d=!0;const h=v=>{const f=v.filter(S=>S!==p),m=f.length>0?f:v;return m[Math.floor(Math.random()*m.length)]},_=(v,f,m,S)=>{const y=f.split(" "),R=[[f]];for(let x=1;x<y.length;x+=1){const E=y.slice(0,x).join(" ");R.push([E,y.slice(x).join(" ")]);for(let C=x+1;C<y.length;C+=1)R.push([E,y.slice(x,C).join(" "),y.slice(C).join(" ")])}v.font=`900 100px ${ko}`;let A={rows:[f],size:0},g=0;for(const x of R){const E=x.map(I=>v.measureText(I).width),C=Math.max(1,...E),w=Math.min(m*100/C,S/(x.length*1.04)),L=w*(.8+.2*Math.min(...E)/C);L>g&&(g=L,A={rows:x,size:w})}return A},M=(v,f,m,S,y,R)=>{v.font=`900 ${y}px ${ko}`,v.lineJoin="round",v.lineWidth=Math.max(4,y*.17),v.strokeStyle="#1a0606",v.strokeText(f,m,S),v.fillStyle=R,v.fillText(f,m,S)};return{shout(v,f){return o=v==="missed"||v==="lost"||v==="cowmissed",a=v==="cowslap",v==="missed"?i=h(eg[Math.min(eg.length,Math.max(1,f))-1]):v==="shoved"?i=h(T2):v==="whiffed"?i=h(A2):v==="bowled"?i=h(R2):v==="won"?i="FINALLY! SOME GOOD FOOD!":v==="strike"?i=h(b2):v==="lost"?i="DONKEY!!!":v==="cowmissed"?i=P2:v==="cowstays"?i=L2:v==="course"?i=j0[Math.min(j0.length-1,f)]:v==="cowdrop"?(i="WHO ORDERED THE COW?!",l=h(C2).split(" ")):v==="cowslap"?i=l[Math.min(l.length-1,Math.max(0,f))]??"RAW!":i=h(w2[v]),p=i,r=0,s=o||v==="won"||v==="cowstays"?1.7:v==="course"||v==="cowdrop"?1.5:1.05,u=(Math.random()<.5?-1:1)*(.03+Math.random()*.03),i},pop(v,f,m,S,y=!1){y&&n.length>3||(n.length>6&&n.shift(),n.push({text:v,x:f,y:m,age:0,color:S,small:y,lift:0}))},clear(){n.length=0,r=9,e==null||e.clearRect(0,0,t.hud.canvas.width,t.hud.canvas.height)},draw(v,f,m,S,y){if(!e)return;c+=v,r+=v,e.clearRect(0,0,f.width,f.height);const R=f.shape==="wide"?20:10,A=f.free.left+R,g=f.free.right-R,x=f.free.top+R,E=f.free.bottom-R,C=g-A,w=E-x;if(C<60||w<40)return;e.save(),e.beginPath(),e.rect(f.free.left,f.free.top,f.free.right-f.free.left,f.free.bottom-f.free.top),e.clip(),e.textAlign="center",e.textBaseline="middle";const L={left:S.left*f.width,right:S.right*f.width,top:S.top*f.height,bottom:S.bottom*f.height},I=[L];let P=null;if(r<s){let G=A,F=g,O=x+Math.max(60,L.top-x-6);f.shape!=="upright"&&(r<=v&&(d=L.left-A>g-L.right),d?F=L.left-8:G=L.right+8,O=x+w*(f.shape==="short"?.8:.5));const U=a?1:((f.shape==="upright"?.9:.72)+m*.2)*(o?1.08:1),q=Math.max(60,F-G),k=Math.max(40,O-x),{rows:$,size:oe}=_(e,i,q*.86,k*.84),X=Math.min(a||o?210:160,oe)*Math.min(1,U),Z=(G+F)/2,ie=(x+O)/2;e.font=`900 ${X}px ${ko}`;const re=Math.max(...$.map(ye=>e.measureText(ye).width))/2+X*.1,z=$.length*X*1.04/2,he=Math.abs(u),qe=re+z*he,Le=z+re*he,$e=Math.min((Z-A)/qe,(g-Z)/qe,(ie-x)/Le,(E-ie)/Le),Ye=r<.09&&!t.reducedMotion?Math.max(1,Math.min($e,1+(.09-r)*4)):1,De=qe*Ye,it=Le*Ye;I.push({left:Z-De,right:Z+De,top:ie-it,bottom:ie+it}),P={rows:$,big:X,x:Z,y:ie,slam:Ye}}const D=(G,F,O,U)=>{for(const q of N2){const k=U+q*F*1.12,$={left:O-G,right:O+G,top:k-F*.56,bottom:k+F*.56};if(!($.top<x||$.bottom>E||I.some(oe=>I2($,oe))))return I.push($),k}return null};if(y){const G=Math.max(17,Math.min(30,C*.055));e.font=`900 ${G}px ${ko}`;const F=e.measureText(y.text).width/2+G*.4,O=Math.min(g-F,Math.max(A+F,y.x*f.width)),U=D(F,G,O,Math.min(E-G,Math.max(x+G,y.y*f.height)));U!==null&&M(e,y.text,O,U,G,"#ffe04a")}for(const G of[!1,!0]){const F=Math.max(G?15:18,Math.min(G?25:34,C*(G?.045:.06))),O=G?.7:.9;for(let U=n.length-1;U>=0;U-=1){const q=n[U];if(q.small!==G)continue;if(q.age+=v,q.age>O){n.splice(U,1);continue}e.font=`900 ${F}px ${ko}`;const k=t.reducedMotion?1:1+Math.max(0,.1-q.age)*5,$=Math.min(C/2,(e.measureText(q.text).width/2+F*.2)*k),oe=Math.min(g-$,Math.max(A+$,q.x*f.width)),X=Math.min(E-F,Math.max(x+F,q.y*f.height-q.age*60+q.lift)),Z=D($,F*k,oe,X);Z!==null&&(q.lift+=Z-X,e.globalAlpha=Math.min(1,(O-q.age)*9),M(e,q.text,oe,Z,F*k,q.color))}}if(e.globalAlpha=1,P){const{rows:G,big:F,slam:O}=P,U=t.reducedMotion?0:(o?5:2)*(.4+m)*Math.max(0,1-r/s);e.globalAlpha=Math.min(1,(s-r)*7),e.translate(P.x+Math.sin(c*71)*U,P.y+Math.cos(c*59)*U),e.rotate(u),e.scale(O,O),G.forEach((q,k)=>M(e,q,0,(k-(G.length-1)/2)*F*1.04,F,o?"#ff3b24":a?"#ffe04a":m>.5?"#ffb02e":"#ffffff"))}e.restore()}}}const zo=new Y;function ii(t,e,n,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;zo.copy(e),zo[i]=0,zo.normalize();const u=.5*o/(o+a),c=1-zo.angleTo(t)/l;return Math.sign(zo[n])===1?c*u:a/(o+a)+u+u*(1-c)}class bp extends So{constructor(e=1,n=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,n/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new Y,u=new Y,c=new Y(e,n,i).divideScalar(2).subScalar(s),p=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,_=p.length/6,M=new Y,v=.5/o;for(let f=0,m=0;f<p.length;f+=3,m+=2)switch(l.fromArray(p,f),u.copy(l),u.x-=Math.sign(u.x)*v,u.y-=Math.sign(u.y)*v,u.z-=Math.sign(u.z)*v,u.normalize(),p[f+0]=c.x*Math.sign(l.x)+u.x*s,p[f+1]=c.y*Math.sign(l.y)+u.y*s,p[f+2]=c.z*Math.sign(l.z)+u.z*s,d[f+0]=u.x,d[f+1]=u.y,d[f+2]=u.z,Math.floor(f/_)){case 0:M.set(1,0,0),h[m+0]=ii(M,u,"z","y",s,i),h[m+1]=1-ii(M,u,"y","z",s,n);break;case 1:M.set(-1,0,0),h[m+0]=1-ii(M,u,"z","y",s,i),h[m+1]=1-ii(M,u,"y","z",s,n);break;case 2:M.set(0,1,0),h[m+0]=1-ii(M,u,"x","z",s,e),h[m+1]=ii(M,u,"z","x",s,i);break;case 3:M.set(0,-1,0),h[m+0]=1-ii(M,u,"x","z",s,e),h[m+1]=1-ii(M,u,"z","x",s,i);break;case 4:M.set(0,0,1),h[m+0]=1-ii(M,u,"x","y",s,e),h[m+1]=1-ii(M,u,"y","x",s,n);break;case 5:M.set(0,0,-1),h[m+0]=ii(M,u,"x","y",s,e),h[m+1]=1-ii(M,u,"y","x",s,n);break}}static fromJSON(e){return new bp(e.width,e.height,e.depth,e.segments,e.radius)}}function U2(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new Cn;l.morphTargetsRelative=a;let u=0;for(let c=0;c<t.length;++c){const p=t[c];let d=0,h=0;if(n!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in p.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(p.attributes[_]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in p.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[_].length!==t[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(p.morphAttributes[_]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(n)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,_,c),u+=_}}if(n){let c=0;const p=[];for(let d=0;d<t.length;++d){const h=t[d].index;for(let _=0;_<h.count;++_)p.push(h.getX(_)+c);c+=t[d].attributes.position.count}l.setIndex(p)}for(const c in s){const p=tg(s[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(const c in o){const p=o[c][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<p;++d){const h=[];for(let M=0;M<o[c].length;++M)h.push(o[c][M][d]);const _=tg(h);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(_)}}}return l}function tg(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*n}const o=new e(s),a=new or(o,n,i);let l=0;for(let u=0;u<t.length;++u){const c=t[u];if(c.isInterleavedBufferAttribute){const p=l/n;for(let d=0,h=c.count;d<h;d++)for(let _=0;_<n;_++){const M=c.getComponent(d,_);a.setComponent(d+p,_,M)}}else o.set(c.array,l);l+=c.count*n}return r!==void 0&&(a.gpuType=r),a}const F2=new wp(1,16,11),O2=new nc(1,1,1,16),B2=new ic(1,1,8);function We(t,e=.75,n=null){const i=new Xn({color:t,roughness:e});return n&&(i.map=n),i}function ac(t,e,n,i,r,s){return t.position.set(n,i,r),t.castShadow=s>.24,t.receiveShadow=!0,e.add(t),t}function tt(t,e,n,i,r,s,o=s,a=s){const l=ac(new gt(F2,e),t,n,i,r,s+o);return l.scale.set(s,o,a),l}function En(t,e,n,i,r,s,o){const a=ac(new gt(O2,e),t,n,i,r,s+o/2);return a.scale.set(s,o,s),a}function Ni(t,e,n,i,r,s,o){const a=ac(new gt(B2,e),t,n,i,r,s+o/2);return a.scale.set(s,o,s),a}function Ze(t,e,n,i,r,s,o,a,l=.12){const u=Math.min(l,s/2.1,o/2.1,a/2.1);return ac(new gt(new bp(s,o,a,2,u),e),t,n,i,r,Math.min(s,o)*2)}function Fi(t,e,n,i,r,s,o,a=.45){const l=new Qe;l.position.set(0,i,r);for(const u of[-1,1])tt(l,e,u*s,0,0,o,o,o*.7),tt(l,n,u*s,0,o*.55,o*a,o*a,o*.3);return t.add(l),l}function po(t,e=[]){const n=[];t.traverse(i=>{i instanceof gt||n.push(i)});for(const i of n){const r=new Map;for(const s of i.children){if(!(s instanceof gt)||s.children.length>0||e.includes(s))continue;const o=s.material,a=r.get(o)??[];a.push(s),r.set(o,a)}for(const[s,o]of r){if(o.length<2)continue;const a=o.map(c=>{c.updateMatrix();const p=c.geometry;return(p.index?p.toNonIndexed():p.clone()).applyMatrix4(c.matrix)}),l=U2(a);if(!l)continue;const u=new gt(l,s);u.castShadow=o.some(c=>c.castShadow),u.receiveShadow=!0,i.remove(...o),i.add(u)}}}const nn=[-1.35,0,1.35],Nt=1,qs=3.7,ih=-.7,k2=-2.1,Cr=-3,Uu=4.1,ji=45,ri=3,Ex=10,z2=5,rh=.82,ng=1.6,H2=.16,G2=.36,V2=50,W2=150,X2=6,sh=4,ig={chicken:100,fish:100,steak:100,flock:200,shark:200,cow:200},q2={chicken:1,fish:1,steak:2,flock:1,shark:1,cow:2},Y2=[0,12,24],$2=34.2,K2=35.6,Z2=37.4,wx=.55,Fu=-.95,Q2=.62,J2=.3,j2=.27,eR=.9,tR=42.5,nR=43.9,iu=11,iR=2e3,Tx=1e3;function ru(t){if(t>=K2)return 3;let e=0;return Y2.forEach((n,i)=>{t>=n&&(e=i)}),e}const eo=(t,e,n)=>t+(e-t)*Math.min(1,Math.max(0,n));function rR(t,e){const n=.66+.34*Math.min(1,e/.16);return t==="steak"||t==="cow"?eo(2.2,3.4,e)*n:t==="fish"||t==="shark"?eo(2.5,4.1,e)*n:eo(2.5,4.9,e)*n}function sR(t){return eo(1,1.5,t*1.25)}function oR(t){return eo(1.7,.62,t*1.25)}function aR(t){return eo(.75,.38,t)}function lR(t,e){if(t!=="chicken"&&t!=="flock")return 1;const n=Math.random();return e===1?n<.4?2:1:e===2?n<.35?3:n<.6?2:1:1}function uR(t,e){const n=Math.random();return e===0?t<3?"chicken":t===3?"fish":t===5||n<.2?"steak":n<.55?"fish":"chicken":e===1?t===0?"shark":t===2?"flock":n<.18?"steak":n<.4?"shark":n<.52?"fish":n<.76?"flock":"chicken":t===0?"cow":t===1?"flock":n<.26?"cow":n<.5?"shark":n<.84?"flock":"chicken"}const rg=[{name:"Donkey",from:0,verdict:"The dining room is full of livestock."},{name:"Idiot Sandwich",from:600,verdict:"Two slices of bread and you in the middle."},{name:"Assistant to the Potato",from:2500,verdict:"The potato has asked for someone else."},{name:"Microwave Operator",from:7e3,verdict:"You may press Start. Do not press anything else."},{name:"Livestock Negotiator",from:14e3,verdict:"He only called you a donkey twice."},{name:"Sous Chef, Barely",from:22e3,verdict:"He nodded. Grown chefs wept."},{name:"Head Chef",from:33e3,verdict:"He tasted it. He smiled. Nobody will believe you."}];function cR(t){let e=rg[0];for(const n of rg)t>=n.from&&(e=n);return e}function kn(t,e,n,i){const r=t.canvas2d(e,n),s=r.getContext("2d");s&&i(s);const o=new m1(r);return o.colorSpace=qn,o.anisotropy=4,o}function lc(t,e,n){return t.wrapS=ba,t.wrapT=ba,t.repeat.set(e,n),t}function sg(t,e,n,i,r,s){return lc(kn(t,256,256,o=>{o.fillStyle=i,o.fillRect(0,0,256,256);for(let a=0;a<2;a+=1)for(let l=0;l<2;l+=1){o.fillStyle=(a+l)%2===0?e:n,o.fillRect(l*128+4,a*128+4,120,120),o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(l*128+4,a*128+4,120,8);for(let u=0;u<26;u+=1)o.fillStyle=`rgba(60,40,20,${.03+Math.random()*.05})`,o.fillRect(l*128+8+Math.random()*100,a*128+8+Math.random()*100,3+Math.random()*12,2+Math.random()*4)}}),r,s)}function hf(t,e,n){return lc(kn(t,256,256,i=>{i.fillStyle="#cdd3d8",i.fillRect(0,0,256,256);for(let r=0;r<420;r+=1){const s=Math.random()<.5?255:70;i.fillStyle=`rgba(${s},${s},${s},${Math.random()*.07})`,i.fillRect(Math.random()*256,Math.random()*256,1+Math.random(),30+Math.random()*120)}}),e,n)}function ls(t,e,n,i){return lc(kn(t,128,128,r=>{r.fillStyle=e,r.fillRect(0,0,128,128);for(let s=0;s<128;s+=4)r.fillStyle="rgba(0,0,0,0.06)",r.fillRect(s,0,1,128),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(0,s,128,1)}),n,i)}function Bi(t,e,n,i){return kn(t,128,128,r=>{r.fillStyle=e,r.fillRect(0,0,128,128),r.fillStyle=n;for(let s=0;s<i;s+=1)r.globalAlpha=.12+Math.random()*.3,r.beginPath(),r.ellipse(Math.random()*128,Math.random()*128,2+Math.random()*7,1+Math.random()*4,Math.random()*3,0,Math.PI*2),r.fill();r.globalAlpha=1})}function fR(t){return kn(t,256,256,e=>{e.fillStyle="#c3202c",e.fillRect(0,0,256,256),e.lineCap="round";for(let n=0;n<30;n+=1){e.strokeStyle=`rgba(255,214,206,${.3+Math.random()*.45})`,e.lineWidth=1+Math.random()*5;let i=Math.random()*256,r=Math.random()*256;e.beginPath(),e.moveTo(i,r);for(let s=0;s<4;s+=1)i+=Math.random()*60-30,r+=Math.random()*60-30,e.lineTo(i,r);e.stroke()}})}function dR(t){return kn(t,256,256,e=>{e.fillStyle="#fbf6ee",e.fillRect(0,0,256,256),e.fillStyle="#221b1a";for(let n=0;n<9;n+=1){const i=n%3*86+20+Math.random()*44,r=Math.floor(n/3)*86+20+Math.random()*44;for(let s=0;s<5;s+=1)e.beginPath(),e.ellipse(i+Math.random()*30-15,r+Math.random()*30-15,10+Math.random()*14,8+Math.random()*12,Math.random()*3,0,Math.PI*2),e.fill()}})}function hR(t){return kn(t,256,256,e=>{e.clearRect(0,0,256,256);const n=(i,r,s)=>{e.beginPath();for(let o=0;o<24;o+=1){const a=o%2===0?i*(.82+o*7%5*.045):r,l=o/24*Math.PI*2;e.lineTo(128+Math.cos(l)*a,128+Math.sin(l)*a)}e.closePath(),e.fillStyle=s,e.fill()};n(126,74,"#ff7a1a"),n(108,60,"#ffe04a"),n(74,40,"#ffffff")})}function pR(t){return kn(t,256,256,e=>{const n=e.createRadialGradient(128,128,84,128,128,126);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.7,"rgba(255,255,255,0.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,256,256)})}function mR(t,e){return kn(t,1024,420,n=>{n.clearRect(0,0,1024,420),n.font="900 380px Impact, 'Arial Black', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#c4151a",n.fillText(e,512,222,990),n.globalCompositeOperation="destination-out";for(let i=0;i<260;i+=1)n.globalAlpha=.15+Math.random()*.5,n.fillRect(Math.random()*1024,Math.random()*420,1+Math.random()*3,10+Math.random()*60);n.globalAlpha=1,n.globalCompositeOperation="source-over"})}function gR(t){return lc(kn(t,128,128,e=>{e.fillStyle="#5f9fc4",e.fillRect(0,0,128,128);for(let n=0;n<9;n+=1)for(let i=0;i<9;i+=1){const r=i*16+n%2*8;e.fillStyle=(n+i)%3===0?"#8cc6df":"#72b0d0",e.beginPath(),e.arc(r,n*16,9,0,Math.PI),e.fill(),e.strokeStyle="rgba(20,50,80,0.45)",e.stroke()}}),3,2)}function vR(t,e,n,i){return kn(t,1024,160,r=>{r.fillStyle=n,r.fillRect(0,0,1024,160),r.strokeStyle=i,r.lineWidth=8,r.strokeRect(12,12,1e3,136),r.fillStyle=i,r.font="900 104px Impact, 'Arial Black', sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512,86,940)})}function og(t,e,n,i,r){return kn(t,640,384,s=>{s.fillStyle=i,s.fillRect(0,0,640,384),s.strokeStyle=r,s.lineWidth=14,s.strokeRect(16,16,608,352),s.fillStyle=r,s.textAlign="center",s.textBaseline="middle",s.font="900 58px Impact, 'Arial Black', sans-serif",e.forEach((o,a)=>s.fillText(o,320,72+a*58,560)),s.font="900 200px Impact, 'Arial Black', sans-serif",s.fillText(n,320,262,540)})}function _R(t){return kn(t,256,448,e=>{e.clearRect(0,0,256,448),e.strokeStyle="#ffffff",e.lineWidth=10,e.setLineDash([34,20]),e.strokeRect(12,12,232,424),e.setLineDash([]),e.fillStyle="#ffffff",e.beginPath(),e.roundRect(78,220,104,112,34),e.fill(),e.lineCap="round",e.lineWidth=25;const n=[[92,236,78,142],[118,228,114,112],[145,228,151,118],[169,238,184,150],[172,300,214,246]];for(const[i,r,s,o]of n)e.beginPath(),e.moveTo(i,r),e.lineTo(s,o),e.stroke()})}function xR(t){return kn(t,64,64,e=>{const n=e.createRadialGradient(32,32,6,32,32,32);n.addColorStop(0,"rgba(0,0,0,0.75)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)})}const SR=[9067068,15909018,13208158];function MR(t,e){const n=We(16777215,.85,ls(t,"#f2f1ea",2,2)),i=We(16777215,.2),r=We(1314831,.3),s=[3112912,14721052,3579994].map(c=>We(c,.8)),o=We(10476799,.1),a=nn.map((c,p)=>{const d=new Qe;d.position.set(c*1.02,0,Uu+.55);const h=We(SR[p],.65,Bi(t,"#ffffff","#c08a70",40));Ze(d,n,0,.55,0,.78,1.1,.5,.2),Ze(d,s[p],0,1.08,.06,.5,.14,.46,.06);const _=new Qe;_.position.y=1.12,d.add(_),Ze(_,h,0,.3,0,.64,.6,.56,.2),tt(_,h,0,.24,.3,.08),Fi(_,i,r,.4,.26,.15,.15,.3);const M=Ze(_,r,0,.09,.28,.3,.1,.06,.03),v=[-1,1].map(S=>tt(_,o,S*.36,.5,.18,.045,.075,.045)),f=new Qe;f.position.y=.58,_.add(f),En(f,n,0,.1,0,.29,.22);for(let S=0;S<5;S+=1)tt(f,n,Math.sin(S*1.257)*.17,.3,Math.cos(S*1.257)*.17,.19);const m=[-1,1].map(S=>{const y=new Qe;return y.position.set(S*.42,.98,0),d.add(y),En(y,n,0,-.24,0,.11,.5),tt(y,h,0,-.54,0,.14),y});return po(d,[M,...v]),e.add(d),{group:d,head:_,mouth:M,drops:v,hat:f,arms:m,thrown:9,hit:9,seed:p*2.1}});let l=0,u=9;return{jump(){u=0;for(const c of a)c.hit=0},serve(c){a[c].thrown=0},bonk(c){a[c].hit=0},update(c,p){l+=c,u+=c;const d=Math.sin(Math.min(1,u/.45)*Math.PI)*.7;for(const h of a){h.thrown+=c,h.hit+=c;const _=Math.max(0,1-h.thrown/.35),M=Math.max(0,1-h.hit/.7),v=t.reducedMotion?0:Math.sin(l*38+h.seed)*(.012+p*.03);h.group.scale.set(1+M*.25,1-M*.42+_*.08-p*.06,1+M*.2),h.group.rotation.set(M*.35-_*.2,Math.sin(l*1.7+h.seed)*.22,v+Math.sin(M*14)*.2*M),h.group.position.y=_*.12+d,h.head.rotation.set(0,Math.sin(l*2.3+h.seed)*.35*(1-M),0);const f=Math.min(1,h.hit/.75);h.hat.position.y=.58+Math.sin(f*Math.PI)*1.3,h.hat.rotation.set(f*Math.PI*2,0,0),h.mouth.scale.set(1+Math.sin(l*22+h.seed)*.12,1+p*1.6+M*2.4,1),h.drops.forEach((m,S)=>{const y=(l*(.8+p)+S*.5+h.seed)%1;m.position.y=.55-y*.5,m.scale.setScalar(.03+.04*(1-y))}),h.arms.forEach((m,S)=>{const y=S===0?-1:1;m.rotation.x=-2.5*_+(1-_)*-.5,m.rotation.z=y*(.25+M*1.6+p*.3+Math.sin(l*30+h.seed)*.05)})}}}}const yR=[new Ge(15909018),new Ge(10119752),new Ge(15775904)],ER=new Ge(6473786),ag=[-2.3,0,2.3],lg=-8.6,la=1.5;function wR(t,e){const n=We(16777215,.2),i=We(1314831,.3),r=[3810328,1380366,12105912].map(u=>We(u,.7)),s=[2109518,10496072,2894900].map(u=>We(u,.75,ls(t,"#ffffff",2,2))),o=We(16777215,.85,ls(t,"#fbf6ea",4,4)),a=ag.map((u,c)=>{const p=new Qe;p.position.set(u,la,lg),En(p,o,0,.35,.75,.72,.7),tt(p,We(16765562,.3),.45,.8,.7,.06,.12,.06);const d=new Qe;p.add(d);const h=We(16777215,.6);Ze(d,s[c],0,.55,0,.86,.95,.5,.2),Ze(d,h,0,1.35,0,.66,.72,.56,.24),Fi(d,n,i,1.42,.26,.15,.11,.45);const _=Ze(d,i,0,1.15,.28,.26,.07,.05,.02);if(Ze(d,r[c],0,1.7,-.04,.74,.22,.62,.1),c===1)for(const M of[-1,1])Ze(d,r[c],M*.38,1.35,-.06,.14,.75,.5,.06);return po(p,[_]),e.add(p),{table:p,person:d,skin:h,mouth:_,sick:0,ill:!1,seed:c*1.9}});let l=0;return{seat:(u,c)=>c.set(ag[u],la+.75,lg+.75),poison(u){a[u].ill=!0},reset(){for(const u of a)u.ill=!1,u.sick=0},update(u){l+=u,a.forEach((c,p)=>{c.sick=c.ill?Math.min(1,c.sick+u*1.8):0,c.skin.color.copy(yR[p]).lerp(ER,Math.min(1,c.sick*1.6));const d=c.sick*(1-c.sick)*4;c.person.rotation.set(-.1+c.sick*.75,0,Math.sin(l*2+c.seed)*.05+Math.sin(l*26)*.12*d),c.person.position.set(0,c.sick*-.1,c.sick*.15),c.mouth.scale.y=1+d*3+(c.ill?1.5:Math.max(0,Math.sin(l*5+c.seed))*.8)})}}}function TR(t,e){const n=We(16777215,.22),i=We(2842536,.3),r=We(16777215,.38,Bi(t,"#f6b9a6","#d4705f",90)),s=We(16777215,.4,Bi(t,"#f2a493","#c55a4c",60)),o=We(14690844,.5),a=We(16163354,.5),l=We(16774108,.5),u=We(16777215,.24,gR(t)),c=We(15332340,.35),p=We(15890746,.5),d=We(16777215,.42,fR(t)),h=We(16771542,.55,Bi(t,"#ffffff","#e2b8a0",40)),_=We(15769760,.5),M=We(5218349,.7,Bi(t,"#ffffff","#1f5a10",50)),v=We(16777215,.2),f=We(1380366,.25),m=We(16777215,.7,dR(t)),S=We(3811876,.6),y=new Xn({color:15906348,roughness:.3,metalness:.6}),R=We(7309206,.35,Bi(t,"#ffffff","#7f97a6",50)),A=We(13780570,.45),g=new Ep([[0,.02],[.4,.02],[.46,.05],[.62,.12],[.63,.15],[.45,.09],[0,.07]].map(([k,$])=>new Ve(k,$)),28),x=new Ln(1.7,1.7).rotateX(-Math.PI/2),E=new Hr({map:xR(t),transparent:!0,opacity:.6,depthWrite:!1}),C=()=>{const k=new Qe;tt(k,r,0,.42,0,.42,.36,.48),tt(k,r,0,.55,.16,.34,.27,.3);const $=new Qe;$.position.set(0,.64,.24),k.add($),En($,s,0,.13,0,.12,.34),tt($,r,0,.36,.03,.22,.21,.21),Fi($,v,f,.41,.17,.12,.1,.42);const oe=Ni($,a,0,.32,.3,.075,.2);oe.rotation.x=Math.PI/2;for(let Z=0;Z<3;Z+=1)tt($,o,0,.56+(Z===1?.04:0),.12-Z*.1,.06,.09,.07);const X=[];for(const Z of[-1,1]){const ie=new Qe;ie.position.set(Z*.27,.46,-.12),k.add(ie),tt(ie,r,Z*.08,.12,0,.17,.27,.17),En(ie,l,Z*.1,.44,0,.05,.26),tt(ie,l,Z*.1,.58,0,.08),X.push(ie);const re=new Qe;re.position.set(Z*.36,.52,.16),k.add(re),tt(re,s,Z*.14,0,0,.22,.09,.14),X.push(re)}return{food:k,wriggle(Z,ie){X[0].rotation.set(Math.sin(Z*15)*.6,0,.35),X[2].rotation.set(-Math.sin(Z*15)*.6,0,-.35),X[1].rotation.z=-Math.sin(Z*24)*(.6+ie*.4),X[3].rotation.z=Math.sin(Z*24)*(.6+ie*.4),$.rotation.set(Math.sin(Z*9)*.28,Math.sin(Z*5)*.5,0),k.position.y=Math.abs(Math.sin(Z*11))*.07}}},w=()=>{const k=new Qe,$=new Qe;$.position.y=.34,k.add($),tt($,u,0,0,.12,.27,.27,.5),tt($,c,0,-.08,.16,.235,.22,.44),Fi($,v,f,.13,.42,.18,.12,.5),tt($,p,0,-.06,.6,.12,.09,.07),tt($,f,0,-.06,.645,.07,.05,.05),Ze($,p,0,.3,.05,.05,.2,.36,.02);const oe=new Qe;oe.position.set(0,.34,-.26),k.add(oe),tt(oe,u,0,0,-.1,.17,.19,.26);for(const X of[-1,1]){const Z=Ze(oe,p,0,X*.15,-.42,.06,.32,.18,.03);Z.rotation.x=X*.6}return k.rotation.y=.25,{food:k,wriggle(X,Z){const ie=Math.sin(X*13);$.rotation.set(-Math.max(0,ie)*.4,ie*.3,ie*.35),oe.rotation.set(Math.max(0,ie)*.7,-ie*.6,ie*.35),k.position.y=Math.max(0,ie)*(.16+Z*.14)}}},L=()=>{const k=new Qe,$=new Qe;$.position.y=.24,k.add($),Ze($,h,0,0,-.06,1.08,.27,.86,.13),Ze($,d,0,.03,-.04,.96,.29,.75,.13),Ze($,l,0,.05,-.34,.12,.29,.34,.05);const oe=new Qe;oe.position.set(0,.24,.28),$.add(oe),Ze(oe,d,0,.12,0,.56,.5,.4,.16),Ze(oe,_,0,0,.2,.44,.24,.2,.09);for(const X of[-1,1]){tt(oe,f,X*.1,.02,.3,.04,.05,.03);const Z=Ni(oe,l,X*.32,.42,0,.09,.36);Z.rotation.z=-X*.55;const ie=tt(oe,d,X*.4,.2,0,.17,.08,.06);ie.rotation.z=-X*.3}Fi(oe,v,f,.24,.19,.14,.11,.5);for(let X=0;X<4;X+=1){const Z=tt(k,M,-.42+X%2*.12,.14,-.4+X*.12,.13,.05,.09);Z.rotation.y=X}return{food:k,wriggle(X,Z){oe.rotation.set(-.12+Math.sin(X*4)*.2-Z*.35,0,Math.sin(X*3)*.14),$.scale.set(1+Math.sin(X*8)*.03,1-Math.sin(X*8)*.08,1),$.rotation.z=Math.sin(X*6)*.05}}},I=()=>{const k=new Qe,$=[],oe=[];let X=k;for(let Z=0;Z<3;Z+=1){const ie=new Qe;ie.position.y=Z===0?.24:.4,ie.scale.setScalar(Z===0?1:.86),X.add(ie);const re=Z===1?s:r;tt(ie,re,0,0,0,.36,.27,.36),tt(ie,re,0,.14,.24,.17,.17,.16),Fi(ie,v,f,.2,.36,.1,.09,.42);const z=Ni(ie,a,0,.1,.46,.06,.16);z.rotation.x=Math.PI/2,tt(ie,o,0,.31,.24,.05,.08,.1);for(const he of[-1,1]){const qe=new Qe;qe.position.set(he*.3,.05,0),ie.add(qe),tt(qe,re,he*.14,0,0,.2,.07,.12),oe.push(qe)}$.push(ie),X=ie}return{food:k,wriggle(Z,ie){$.forEach((re,z)=>{re.rotation.z=Math.sin(Z*7+z*.9)*(.1+ie*.25),re.rotation.y=Math.sin(Z*4+z*2.2)*.45}),oe.forEach((re,z)=>{re.rotation.z=(z%2===0?-1:1)*Math.sin(Z*26+z)*(.7+ie*.4)}),k.position.y=Math.abs(Math.sin(Z*10))*.06}}},P=()=>{const k=new Qe,$=new Qe;$.position.y=.36,k.add($),tt($,R,0,.02,0,.36,.33,.6),tt($,c,0,-.08,.06,.32,.26,.52);const oe=Ni($,R,0,.42,-.08,.2,.46);oe.scale.x=.06,oe.rotation.x=-.35;for(const re of[-1,1]){const z=Ni($,R,re*.42,-.08,.05,.16,.42);z.scale.z=.05,z.rotation.z=-re*1.9}Fi($,v,f,.24,.42,.2,.11,.5);const X=new Qe,Z=new Qe;for(const[re,z]of[[X,1],[Z,-1]]){re.position.set(0,-.02,.4),$.add(re),tt(re,z>0?R:c,0,z*.05,.1,.27,.09,.26),tt(re,A,0,z*.015,.1,.23,.05,.22);for(let he=0;he<7;he+=1){const qe=(he/6-.5)*2.4,Le=Ni(re,v,Math.sin(qe)*.21,-z*.055,.1+Math.cos(qe)*.2,.035,.11);z>0&&(Le.rotation.x=Math.PI)}}const ie=new Qe;ie.position.set(0,.36,-.45),k.add(ie),tt(ie,R,0,0,-.08,.15,.15,.24);for(const re of[-1,1]){const z=Ni(ie,R,0,re*.2,-.32,.13,.42);z.scale.x=.05,z.rotation.x=re>0?-.5:Math.PI+.5}return{food:k,wriggle(re,z){const he=Math.sin(re*9);$.rotation.set(-.08,he*.26,he*.12),ie.rotation.set(0,-he*.7,0);const qe=Math.max(0,Math.sin(re*14));X.rotation.x=-.15-qe*(.45+z*.3),Z.rotation.x=.15+qe*(.45+z*.3),k.position.y=Math.max(0,Math.sin(re*9+1))*.08}}},D=()=>{const k=new Qe,$=new Qe;$.position.y=.36,k.add($),tt($,m,0,0,-.08,.42,.36,.56);for(const[Z,ie]of[[-.34,.24],[.34,.24],[-.36,-.36],[.36,-.36]])tt($,m,Z,-.2,ie,.14,.11,.24),tt($,S,Z*1.05,-.24,ie+.22,.1,.08,.08);const oe=new Qe;oe.position.set(0,.24,.42),$.add(oe),Ze(oe,m,0,.08,0,.36,.42,.32,.13),Ze(oe,_,0,-.08,.17,.36,.22,.2,.09);for(const Z of[-1,1]){tt(oe,f,Z*.09,-.05,.27,.035,.045,.02);const ie=Ni(oe,l,Z*.17,.36,0,.055,.22);ie.rotation.z=-Z*.45;const re=tt(oe,m,Z*.28,.2,-.02,.14,.07,.05);re.rotation.z=-Z*.35}Fi(oe,v,f,.17,.16,.1,.09,.5),tt(oe,y,0,-.3,.12,.09,.1,.09);const X=new Qe;return X.position.set(0,.14,-.6),$.add(X),En(X,m,0,.16,0,.03,.36),tt(X,S,0,.38,0,.07,.1,.07),{food:k,wriggle(Z,ie){oe.rotation.set(-.1+Math.sin(Z*3.4)*.12-ie*.4,Math.sin(Z*1.9)*.3,Math.sin(Z*5)*.08),$.scale.set(1+Math.sin(Z*6)*.025,1-Math.sin(Z*6)*.05,1),X.rotation.z=Math.sin(Z*8)*.8,k.position.y=0}}},G=k=>k==="chicken"?C():k==="fish"?w():k==="steak"?L():k==="flock"?I():k==="shark"?P():D(),F=k=>{const $=new Qe,oe=new Qe;$.add(oe);const X=new gt(g,n);X.castShadow=!0,X.receiveShadow=!0,oe.add(X);const Z=new gt(new Tp(.6,.02,6,32).rotateX(Math.PI/2),i);Z.position.y=.135,oe.add(Z);const ie=G(k);po(ie.food);const re=new Qe;re.position.y=.06,re.add(ie.food),oe.add(re);const z=new gt(x,E);return z.position.y=.015,$.add(z),e.add($),{kind:k,group:$,pose(he,qe){const Le=he.id*1.7,$e=he.state!=="coming";ie.wriggle(qe*($e?1.7:1)+Le,$e||he.push>0?1:0),$.position.set(he.x,Nt,he.z),oe.position.set(0,he.y,0),oe.rotation.set(0,0,0),oe.scale.setScalar(1),re.scale.setScalar(he.size),z.visible=he.state!=="escaped",z.scale.setScalar(Math.max(.5,1-he.y*.35));const Ye=he.state==="coming"&&!he.giant?Math.min(1,he.age/.3):1;if(Ye<1&&(oe.position.y+=Math.sin(Ye*Math.PI)*.7),he.giant){const De=he.state==="coming"&&he.y<=0?Math.max(0,1-he.age/.35):0,it=he.state==="coming"?he.push:0;$.position.z+=1.8,oe.scale.set(3.6*(1+De*.2),2.5*(1-De*.45+it*.12),2.9*(1-it*.2)),oe.rotation.set(it*.16,0,Math.sin(qe*34)*it*.06),z.scale.setScalar(he.y>0?1+1.6*1.4*Math.min(1,he.age/wx):3),$e&&oe.rotation.set(-he.age*7,he.age*2,0);return}if(he.state==="flung"){oe.rotation.set(he.age*11,he.age*4,Math.sin(Le)*he.age*5);const De=Math.max(0,1-he.age/.1);oe.scale.set(1+De*.55,1-De*.5,1+De*.2)}else if(he.push>0)oe.rotation.set(he.push*.05,0,Math.sin(qe*40)*he.push*.02);else if(he.hop>=0)oe.rotation.set(0,0,Math.sin(he.hop*Math.PI*2)*.35);else{oe.rotation.z=Math.sin(qe*17+Le)*.045+(1-Ye)*.5;const De=he.state==="coming"&&Ye>=1?Math.max(0,1-(he.age-.3)/.22):0;oe.scale.set(1+De*.3,1-De*.35,1+De*.3)}}}},O=[],U=new Map;for(const k of["chicken","chicken","chicken","fish","fish","steak","steak","flock","flock","flock","flock","shark","shark","cow","cow"]){const $=F(k);$.group.visible=!1,O.push($)}const q=k=>{const $=U.get(k);$&&($.group.visible=!1,$.group.scale.setScalar(1),U.delete(k),O.push($))};return{get(k){const $=U.get(k.id);if($)return $;const oe=O.findIndex(Z=>Z.kind===k.kind),X=oe>=0?O.splice(oe,1)[0]:F(k.kind);return X.group.visible=!0,U.set(k.id,X),X},release:q,clear(){for(const k of[...U.keys()])q(k)}}}function AR(t,e){const n=new Ln(1,1),i=(d,h,_)=>{const M=[];for(let v=0;v<h;v+=1){const f=new Hr({map:d,color:_,transparent:!0,depthWrite:!1,depthTest:!1,side:Mi,fog:!1}),m=new gt(n,f);m.visible=!1,m.renderOrder=5,e.add(m),M.push({mesh:m,material:f,age:9,span:1,from:0,to:1,turn:0,flat:!1})}return M},r=i(hR(t),5,16777215);for(const d of r)d.material.color.multiplyScalar(1.2);const s=i(pR(t),9,16767136);let o=0,a=0;const l=new tu(16773296,0,8,1.3);e.add(l);let u=0;const c=(d,h,_,M,v,f,m)=>{d.mesh.position.copy(h),d.age=-_,d.span=M,d.from=v,d.to=f,d.flat=m,d.turn=Math.random()*6.28},p=(d,h,_,M,v,f)=>{c(s[a],d,h,_,M,v,f),a=(a+1)%s.length};return{pow(d,h){c(r[o],d,0,.17+h*.03,.7*h,1.9*h,!1),o=(o+1)%r.length,p(d,.02,.26,.8*h,3*h,!1),l.position.copy(d),l.position.y+=.9+h*.5,l.position.z+=.6,u=t.reducedMotion?4:10},scream(d,h){for(let _=0;_<h;_+=1)p(d,_*.13,.55,.5,7+h,!1)},thump(d){for(let h=0;h<3;h+=1)p(d,h*.08,.5,2,9,!0)},update(d,h){u=Math.max(0,u-u*d*13-d*4),l.intensity=u;for(const _ of[r,s])for(const M of _){M.age+=d;const v=M.age/M.span;if(M.mesh.visible=v>=0&&v<1,!M.mesh.visible)continue;M.flat?M.mesh.rotation.set(-Math.PI/2,0,0):(M.mesh.quaternion.copy(h.quaternion),M.mesh.rotateZ(M.turn));const f=1-(1-v)*(1-v);M.mesh.scale.setScalar(M.from+(M.to-M.from)*f),M.material.opacity=Math.min(1,(1-v)*(_===r?2.4:.9))}}}}const su={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const RR=new Ap(-1,1,1,-1,0,1);class bR extends Cn{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}}const CR=new bR;class Cp{constructor(e){this._mesh=new gt(CR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,RR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ax extends yo{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof Zn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ia.clone(e.uniforms),this.material=new Zn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Cp(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ug extends yo{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class PR extends yo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class LR{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new Ve);this._width=i.width,this._height=i.height,n=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ax(su),this.copyPass.material.blending=as,this.timer=new A1}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ug!==void 0&&(o instanceof ug?i=!0:o instanceof PR&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Cl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class IR extends yo{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ia.clone(Cl.uniforms),this.material=new lx({name:Cl.name,uniforms:this.uniforms,vertexShader:Cl.vertexShader,fragmentShader:Cl.fragmentShader}),this._fsQuad=new Cp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===np?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ip?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===op?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ap?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class NR extends yo{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const DR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class mo extends yo{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new An(s,o,{type:Tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const p=new An(s,o,{type:Tn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const d=new An(s,o,{type:Tn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}const a=DR;this.highPassUniforms=Ia.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ve(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ia.clone(su.uniforms),this.blendMaterial=new Zn({uniforms:this.copyUniforms,vertexShader:su.vertexShader,fragmentShader:su.fragmentShader,premultipliedAlpha:!0,blending:pd,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Hr,this._fsQuad=new Cp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ve(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=mo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=mo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Zn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(.5,.5)},direction:{value:new Ve(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Zn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}mo.BlurDirectionX=new Ve(1,0);mo.BlurDirectionY=new Ve(0,1);const UR={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 at; void main() { at = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:["uniform sampler2D tDiffuse;","varying vec2 at;","void main() {","  vec4 c = texture2D(tDiffuse, at);","  bool sound = c.r >= 0.0 && c.g >= 0.0 && c.b >= 0.0;","  gl_FragColor = vec4(sound ? min(c.rgb, vec3(2.5)) : vec3(0.0), 1.0);","}"].join(" ")},FR=1/34,OR=2.5;function BR(t,e,n){const i=new Ve;let r=null,s=0,o=0,a=1/60,l=0,u=!1;return{watch(c){u||c<=0||(a+=(c-a)*.05,l=a>FR?l+c:0,!(l<OR)&&(u=!0,r==null||r.dispose(),r=null))},render(c){if(u||t.quality==="low"){c.render(e,n);return}if(c.getDrawingBufferSize(i),!r){const p=new An(i.x,i.y,{type:Tn,samples:t.quality==="high"?4:2});r=new LR(c,p),r.setPixelRatio(1),r.addPass(new NR(e,n)),r.addPass(new Ax(UR)),r.addPass(new mo(new Ve(i.x/2,i.y/2),.22,.35,1.25)),r.addPass(new IR)}(i.x!==s||i.y!==o)&&(s=i.x,o=i.y,r.setSize(s,o)),r.render()}}}const Di=-3.75,cg=new Ge(15774860),fg=new Ge(15737359),kR=new Ge(16747024);function zR(t){const e=new Qe;e.position.z=Di;const n=We(16777215,.62,Bi(t,"#ffffff","#e8b8a0",60));n.color.copy(cg);const i=We(16777215,.55,Bi(t,"#ffffff","#e8b8a0",60)),r=We(16777215,.8),s=We(16777215,.8,ls(t,"#f4f4f0",3,3)),o=We(1447965,.6),a=We(15909194,.55,Bi(t,"#ffffff","#a86f12",90)),l=We(16777215,.25),u=We(2056110,.25),c=We(3803660,.7),p=We(14174298,.5),d=new Qe;e.add(d),Ze(d,s,0,1.35,0,1.35,1.5,.8,.3),Ze(d,o,0,.35,0,1,.8,.6,.15),En(d,s,0,2.08,0,.42,.24);for(const D of[-1,1])for(let G=0;G<3;G+=1)tt(d,o,D*.24,1.86-G*.28,.41,.055);const h=new Qe;h.position.set(0,2.15,.1),e.add(h),Ze(h,n,0,.78,0,1.5,1.6,1.25,.42),Ze(h,n,0,.16,.12,1.02,.42,1.08,.2);for(const D of[-1,1])tt(h,n,D*.8,.72,-.02,.17,.27,.15);Ze(h,n,0,.72,.72,.27,.42,.34,.12);const _=Fi(h,l,u,.96,.6,.31,.19,.5),M=[];for(const D of[-1,1])M.push(Ze(h,a,D*.34,1.21,.68,.52,.14,.2,.06));for(let D=0;D<3;D+=1)Ze(h,r,0,1.33+D*.075,.625-D*.02,.62-D*.12,.022,.03,.01);for(const D of[-1,1]){const G=Ze(h,r,D*.36,.52,.63,.03,.34,.03,.01);G.rotation.z=D*.35}const v=new Qe;v.position.set(0,.44,.6),h.add(v),Ze(v,c,0,-.14,0,.62,.34,.12,.06),Ze(v,l,0,-.02,.05,.54,.09,.08,.03),Ze(v,p,0,-.26,.05,.34,.09,.06,.03);for(let D=0;D<26;D+=1){const G=Math.floor(D/7),F=(D%7-3)/3;Ni(h,a,F*.66,1.62-Math.abs(F)*.14+D%2*.05,.48-G*.32,.2,.52).rotation.set(.75-G*.32,0,-F*.6+D%3*.12-.1)}const f=[],m=[];for(const D of[-1,1]){const G=new Qe;G.position.set(D*.72,1.85,.05),e.add(G),tt(G,s,0,0,0,.26),En(G,s,0,-.42,0,.19,.8),En(G,o,0,-.82,0,.21,.08);const F=new Qe;F.position.y=-1.08,G.add(F),Ze(F,i,0,0,0,.5,.46,.18,.08);for(let U=0;U<4;U+=1)Ze(F,i,-.185+U*.123,-.37,0,.105,.36,.14,.05);const O=Ze(F,i,-D*.31,-.04,0,.12,.34,.14,.05);O.rotation.z=-D*.7,f.push(G),m.push(F)}po(e,M);let S=0,y=9,R=0,A=0,g=0,x=0,E=0,C=0,w=0,L=0,I=0,P=0;return{group:e,ear:(D,G)=>G.set(D*.95*h.scale.x,2.15+.8*h.scale.y,0).add(e.position),size:()=>({half:Math.max(1.5,.95*h.scale.x),top:2.15+2.2*h.scale.y,chin:2.15}),slap(D,G){y=0,R=D>e.position.x+.05?1:D<e.position.x-.05?0:1-R,A=Math.min(1.7,Math.max(0,G-Di-1.2)),g=Math.max(-.6,Math.min(.6,D-e.position.x))},shout(D,G){x=Math.max(x,D),E=G},reset(){y=9,x=0,L=0,P=0,e.position.x=0,I=0},update({x:D,rage:G,dt:F,joy:O,power:U,boil:q}){S+=F,y+=F,x=Math.max(0,x-F);const k=t.reducedMotion?0:G,$=F>0?(D-I)/F:0;I=D,w+=(Math.max(-.35,Math.min(.35,-$*.035))-w)*Math.min(1,F*12);const oe=y<.07?y/.07:Math.max(0,1-(y-.1)/.2),X=Math.min(1,oe);e.position.set(D+g*X*.5,X*A*.3+Math.abs(Math.sin(S*9))*.05*(1+O*5),Di+X*A),e.rotation.set(X*.18,0,w),f.forEach((z,he)=>{const qe=he===0?-1:1,Le=he===R?X:0,$e=Math.sin(S*(6+G*10)+he*2)*(.08+G*.18)+O*Math.sin(S*14)*.3;z.rotation.x=(-2.35+$e)*(1-Le)+-1.15*Le,z.rotation.z=qe*.5*(1-Le)-qe*.3*Le,m[he].scale.setScalar(1.05+P*.85+Le*(.75+P*.35))}),P+=(U-P)*Math.min(1,F*9),L+=(G-L)*Math.min(1,F*5);const Z=L>.6?Math.sin(S*12)*.08:0;n.color.copy(cg).lerp(fg,Math.min(1,L*.92+Z)),i.color.copy(n.color),i.emissive.copy(kR).multiplyScalar(P*P*(.55+(t.reducedMotion?0:Math.sin(S*16)*.2))),r.color.copy(n.color).multiplyScalar(.62),n.emissive.copy(fg).multiplyScalar(L*.16);const ie=x>0?.55+.45*Math.abs(Math.sin(S*24)):.12;C+=(ie*(x>0?E:1)-C)*Math.min(1,F*26),v.scale.set(1+C*.28+O*.4,.3+C*1.45,1);const re=q*(1+(t.reducedMotion?0:Math.sin(S*47)*.05));h.scale.set(1+L*.3+C*.08+re*.7,1+L*.12+C*.06+re*.3,1+L*.2+C*.07+re*.5),h.rotation.x=-C*.16+X*.1,h.rotation.z=Math.sin(S*31)*.05*k*(x>0?1.6:.6),h.position.x=Math.sin(S*43)*.03*k,M[0].rotation.z=-(.32+L*.35)*(1-O*1.6),M[1].rotation.z=(.32+L*.35)*(1-O*1.6),M[0].position.y=M[1].position.y=1.21-L*.05+O*.14,_.scale.setScalar(1+C*.18+L*.12)}}}const Pn=-5.4;function HR(t){const e=new _p;e.background=new Ge(6965824);const n=(s,o,a,l,u,c,p)=>{const d=new Hr({side:Mi});d.color.set(s).multiplyScalar(o);const h=new gt(new Ln(a,l),d);h.position.set(u,c,p),h.lookAt(0,0,0),e.add(h)};n(16773852,7,7,1.6,-3,5,1),n(16773852,7,7,1.6,3,5,-2),n(16760944,3,6,3,0,1.5,-6),n(14214399,1.6,8,4,0,2,7),n(3808280,1,14,14,0,-4,.01);const i=new Na(t.renderer),r=i.fromScene(e,.03).texture;return i.dispose(),r}function GR(t,e){const n=new Qe;e.add(n),e.background=new Ge(2757656),e.fog=new vp(2757656,20,40),e.environment=HR(t),e.environmentIntensity=.55;const i=new Xn({color:11187389,map:hf(t,2,3),roughness:.36,metalness:.45}),r=new Xn({color:8094861,map:hf(t,1,1),roughness:.45,metalness:.5}),s=(ye,Te)=>(ye.bumpMap=ye.map,ye.bumpScale=Te,ye),o=s(We(16777215,.42,sg(t,"#b5a68f","#82231f","#3d2a24",10,10)),2),a=s(We(16777215,.3,sg(t,"#5f9c94","#558f88","#33605c",5,4)),2),l=new Xn({color:10134443,map:hf(t,1,3),roughness:.42,metalness:.5}),u=We(16777215,.95,ls(t,"#8e1f35",14,10)),c=We(16777215,.9,ls(t,"#e7b765",8,3)),p=We(7028002,.6,ls(t,"#ffffff",1,6)),d=(ye,Te,Ne,rt,J,ae)=>{const ge=new gt(new Ln(Te,Ne).rotateX(-Math.PI/2),ye);return ge.position.set(rt,J,ae),ge.receiveShadow=!0,n.add(ge),ge};d(o,26,26,0,0,5),d(u,26,12,0,la,Pn-6),Ze(n,p,0,la/2,Pn-.1,26,la,.3,.02);const h=new gt(new Ln(26,9),c);h.position.set(0,5,-11.6),h.receiveShadow=!0,n.add(h);for(const ye of[-4.6,0,4.6])Ze(n,p,ye,4.6,-11.5,1.7,1.3,.12,.03),Ze(n,We([4161420,11555631,5599546][Math.round(ye/4.6)+1],.8),ye,4.6,-11.42,1.4,1,.1,.02);for(const ye of[-1,1])Ze(n,a,ye*8.4,3.2,Pn,9,6.4,.4,.04);Ze(n,a,0,6.3,Pn,26,1.6,.42,.04);for(const ye of[-1,1])Ze(n,p,ye*3.85,3,Pn+.05,.28,6,.6,.05);for(const ye of[-1,1])Ze(n,a,ye*9.6,3.2,3.6,.4,6.4,18,.04);Ze(n,p,0,5.45,Pn+.05,8,.3,.6,.05);const _=vR(t,"IT'S RAW","#3a0508","#fff0c8"),M=new Xn({color:16777215,map:_,emissive:16777215,emissiveMap:_,emissiveIntensity:.6,roughness:.5}),v=new gt(new Ln(4.6,.72),M);v.position.set(0,5.3,Pn+.42),e.add(v);const f=new Xn({map:_,emissive:16777215,emissiveMap:_,emissiveIntensity:.25,roughness:.5});for(const ye of[-1,1]){const Te=new gt(new Ln(2.3,.72),f);Te.position.set(ye*2.55,.95,Pn+.08),e.add(Te)}const m=qs+.5-Cr+.25,S=(qs+.5+Cr-.25)/2;Ze(n,i,0,Nt-.06,S,4.5,.12,m,.05),Ze(n,r,0,.46,S,4.1,.86,m-.4,.05);for(const ye of[-1,1])Ze(n,r,ye*2.24,Nt+.03,S,.08,.1,m,.03);for(const ye of[-.675,.675])Ze(n,r,ye,Nt+.004,S,.035,.012,m-.3,.004);const y=new gt(new Ln(3.9,1.75).rotateX(-Math.PI/2),new Xn({map:mR(t,"IT'S RAW"),transparent:!0,roughness:.55,depthWrite:!1}));y.position.set(0,Nt+.008,.85),y.receiveShadow=!0,e.add(y);const R=_R(t),A=ih-Cr,g=nn.map(ye=>{const Te=new Hr({map:R,color:16757760,transparent:!0,opacity:.5,depthWrite:!1}),Ne=new gt(new Ln(1.26,A).rotateX(-Math.PI/2),Te);return Ne.position.set(ye,Nt+.012,(ih+Cr)/2),e.add(Ne),{material:Te,glow:0}}),x=new Ge(16753152),E=new Ge(16777040),C=new ix(new ic(.08,.26,6),new Hr({color:new Ge(16752682).multiplyScalar(1.7)}),40);C.frustumCulled=!1,e.add(C);const w=[],L=new Yt,I=new Xn({color:13662786,roughness:.3,metalness:.8}),P=[14175018,7644730,14725184,11549274].map(ye=>We(ye,.5)),D=[];for(const ye of[-1,1]){Ze(n,r,ye*4.6,.5,0,1.7,1,9,.06),Ze(n,l,ye*4.6,1.02,0,1.75,.08,9.05,.03);for(let Te=0;Te<4;Te+=1){const Ne=-3.3+Te*2.1;D.push(En(e,Te%2===0?I:i,ye*4.5,1.42,Ne,.44,.5)),tt(n,P[(Te+(ye>0?1:0))%4],ye*4.5,1.6,Ne,.38,.16,.38);for(let rt=0;rt<5;rt+=1)w.push(new Y(ye*4.5+Math.sin(rt*1.257)*.42,1.14,Ne+Math.cos(rt*1.257)*.42))}}const G=We(2303531,.45),F=We(16050902,.5),O=[12855836,15247390,6131509,9062946].map(ye=>We(ye,.25)),U=[];for(const ye of[-1,1]){Ze(n,p,ye*6.2,2,Pn+.45,3.6,.12,.5,.03);for(let Te=0;Te<8;Te+=1){const Ne=.42+Te*5%3*.12,rt=ye*6.2-1.5+Te*.43;En(n,O[(Te*3+(ye>0?1:0))%4],rt,2.06+Ne/2,Pn+.45,.13,Ne),En(n,F,rt,2.1+Ne,Pn+.45,.07,.12)}En(n,G,ye*7.75,3.9,Pn+.5,.04,2.3).rotation.z=Math.PI/2;for(let Te=0;Te<4;Te+=1){const Ne=new Qe;Ne.position.set(ye*7.75-.9+Te*.6,3.9,Pn+.56),Ze(Ne,G,0,-.26,0,.07,.52,.05,.02);const rt=En(Ne,Te%2===0?I:G,0,-.72,0,.21+Te%3*.04,.12);rt.rotation.x=Math.PI/2,e.add(Ne),U.push(Ne)}}const q=[og(t,["DAYS WITHOUT","RAW CHICKEN"],"0","#fff3d6","#b0161a"),og(t,["TODAY'S","SPECIAL"],"RAW","#1d2b26","#fff3d6")].map((ye,Te)=>{const Ne=new Xn({map:ye,emissive:16777215,emissiveMap:ye,emissiveIntensity:.12,roughness:.7}),rt=new gt(new Ln(2.1,1.26),Ne);return rt.position.set(Te===0?-5.4:5.4,3.55,Pn+.26),rt.receiveShadow=!0,e.add(rt),{card:rt,skin:Ne}}),k=We(16777215,.45,Bi(t,"#f6b9a6","#d4705f",90)),$=We(16777215,.2),oe=We(1380366,.25),X=We(16163354,.5),Z=We(14690844,.5),ie=D.map((ye,Te)=>{const Ne=new Qe;En(Ne,k,0,.1,0,.13,.7),tt(Ne,k,0,.5,0,.25,.24,.24),Fi(Ne,$,oe,.57,.2,.13,.11,.42);const rt=Ni(Ne,X,0,.46,.32,.08,.22);rt.rotation.x=Math.PI/2;for(let J=0;J<3;J+=1)tt(Ne,Z,0,.74,.1-J*.1,.06,.1,.07);return po(Ne),Ne.visible=!1,Ne.position.set(ye.position.x,0,ye.position.z),e.add(Ne),{guest:Ne,up:0,turn:ye.position.x>0?-.9:.9,order:Te*3%D.length}});e.add(new ux(16772829,5910314,.72));const re=new eh(16769722,2.3);re.position.set(4.5,10,6.5),re.target.position.set(0,.5,-1.5),re.castShadow=!0;const z=t.quality==="high"?2048:1024;re.shadow.mapSize.set(z,z),re.shadow.camera.left=-6,re.shadow.camera.right=6,re.shadow.camera.top=7,re.shadow.camera.bottom=-7,re.shadow.camera.near=2,re.shadow.camera.far=24,re.shadow.bias=-6e-4,re.shadow.normalBias=.03,e.add(re,re.target);const he=new tu(16765066,34,14,1.6);he.position.set(0,5.4,-7.8),e.add(he);const qe=new tu(16761466,6,9,1.5);qe.position.set(0,4.6,.6),e.add(qe);const Le=new tu(16722448,0,9,1.4);Le.position.set(0,3.2,-1.6),e.add(Le),po(n);let $e=0,Ye=0,De=0,it=0;return{sway(ye){De=Math.min(1,De+ye)},alarm(){it=1,De=1},strike(ye){g.forEach((Te,Ne)=>{(ye===3||ye===Ne)&&(Te.glow=1)}),Ye=1,De=Math.min(1,De+.22)},update(ye,Te,Ne,rt){$e+=ye,Ye=Math.max(0,Ye-ye*4),M.emissiveIntensity=.55+Te*.35+Ye*(t.reducedMotion?.2:.8);for(const ae of ie){const ge=rt*(ie.length+.5)>ae.order+1?1:0;ae.up+=(ge-ae.up)*Math.min(1,ye*7),ae.guest.visible=ae.up>.02,ae.guest.position.y=.95+ae.up*.72+Math.sin($e*6+ae.order)*.07*ae.up,ae.guest.rotation.set(0,ae.turn+Math.sin($e*3+ae.order*2)*.5,Math.sin($e*9+ae.order)*.12)}g.forEach((ae,ge)=>{const Xe=ge===Ne||Ne===3?1:0;ae.glow=Math.max(Xe,ae.glow-ye*5),ae.material.opacity=.62+ae.glow*.38,ae.material.color.copy(x).lerp(E,ae.glow)}),w.forEach((ae,ge)=>{L.position.copy(ae),L.scale.set(1,.8+Math.sin($e*17+ge*1.3)*.25+Te*1.5+rt*1.1,1+rt*.3),L.updateMatrix(),C.setMatrixAt(ge,L.matrix)}),C.instanceMatrix.needsUpdate=!0,De=Math.max(0,De-ye*.9);const J=t.reducedMotion?.12:1;U.forEach((ae,ge)=>{ae.rotation.z=Math.sin($e*(7+ge%3)+ge)*(.03+De*.75)*J}),it=Math.max(0,it-ye*.8),q.forEach(({card:ae,skin:ge},Xe)=>{ae.rotation.z=(Xe===0?.03:-.02)+Math.sin($e*19)*it*it*.16*J,ae.scale.setScalar(1+it*it*(Xe===0?.2:.06)*J),ge.emissiveIntensity=.12+(Xe===0?it*.15:0)}),D.forEach((ae,ge)=>{ae.rotation.z=Math.sin($e*21+ge)*(.012+Te*.03+rt*.05)}),Le.intensity=Te*(15+(t.reducedMotion?0:Math.sin($e*9)*7))+it*(t.reducedMotion?5:20),qe.intensity=6*(1-Te*.35)}}}const VR=13;function WR(t){let e=1,n=0,i=0,r=0,s=0,o=0,a=0,l=0,u=1,c=0,p={kind:"chicken",lane:0,speed:1,size:1,left:0,wait:0};const d=x=>(x.z-Cr)/x.speed+x.push*.12,h=(x,E,C,w,L)=>{const I=E==="fish"||E==="shark",P={id:e,kind:E,giant:!1,size:L,state:"coming",lane:C,x:nn[C],y:0,z:qs,speed:w,push:0,tough:q2[E],hopAt:E==="shark"?1.7+Math.random()*.7:.6+Math.random()*1.6,hopTo:I?_(C):C,hop:-1,hopFrom:nn[C],hops:E==="shark"?2:I?1:0,volley:{hits:0},age:0};return e+=1,n+=1,i+=1,u=P.hopTo,x.plates.push(P),t.served(P),P},_=x=>x===1?Math.random()<.5?0:2:1,M=x=>{const E=x.time/ji,C=uR(i,Math.min(r,2));let w=n===0?1:Math.floor(Math.random()*nn.length);n===1&&(w=Math.random()<.5?0:2),n>1&&w===u&&Math.random()<.5&&(w=(w+1)%nn.length);const L=rR(C,E),I=(qs-Cr)/L,P=aR(E);for(const F of x.plates)if(F.state==="coming"&&Math.abs(d(F)-I)<P)return!1;const D=sR(E);h(x,C,w,L,D);const G=lR(C,Math.min(r,2))-1;return G>0&&(p={kind:C,lane:w,speed:L,size:D,left:G,wait:1.3/L}),!0},v=x=>{const E={id:e,kind:"cow",giant:!0,size:1,state:"coming",lane:1,x:0,y:7,z:Fu,speed:Q2,push:0,tough:iu,hopAt:0,hopTo:1,hop:-1,hopFrom:0,hops:0,volley:{hits:0},age:0};e+=1,x.cow="here",x.plates.push(E)},f=(x,E)=>{x.volley=E,E.hits+=1,x.state="flung",x.age=0,x.hop=-1;let C=0;nn.forEach((w,L)=>{Math.abs(w-x.x)<Math.abs(nn[C]-x.x)&&(C=L)}),x.lane=C},m=x=>{const E=x.target();if(!E){o=G2,x.combo=0,t.whiffed();return}o=E.giant?j2:H2,E.tough-=1;const C=E.tough<=0,w=!E.giant&&E.z<k2;x.combo+=1,x.bestCombo=Math.max(x.bestCombo,x.combo);const L=(ig[E.kind]+(w?V2:0))*x.multiplier()+(E.giant&&C?iR:0);x.score+=L,C?(x.returned+=1,f(E,{hits:0}),E.giant&&(x.cow="sent")):E.giant?(E.z=Math.min(Fu+.2,E.z+J2),E.push=1):E.push=9,t.slapped(E,C,w,L)},S=(x,E,C)=>{if(E.age+=C,E.giant){R(x,E,C);return}if(E.state==="flung"){if(E.z+=VR*C,E.y=Math.sin(Math.min(1,E.age/.5)*Math.PI)*.75+.1,E.x+=(nn[E.lane]-E.x)*Math.min(1,C*8),x.over)return;for(const w of x.plates){if(w.state!=="coming"||w.giant||Math.abs(w.x-E.x)>.7||Math.abs(w.z-E.z)>.55)continue;const L=(W2+ig[w.kind]*E.volley.hits)*x.multiplier();x.score+=L,x.returned+=1,x.bowls+=1,f(w,E.volley),t.bowled(w,L,E.volley.hits)}return}if(E.state!=="escaped"){if(E.push=Math.max(0,E.push-C*22),E.z=Math.min(qs,E.z+(E.push-(E.push>0||x.rant>0?0:E.speed))*C),E.hop<0&&E.lane!==E.hopTo&&E.z<E.hopAt&&(E.hop=0,E.hopFrom=E.x,E.lane=E.hopTo,t.hopped(E)),E.hop>=0){E.hop=Math.min(1,E.hop+C/.36);const w=E.hop*E.hop*(3-2*E.hop);E.x=E.hopFrom+(nn[E.lane]-E.hopFrom)*w,E.y=Math.sin(E.hop*Math.PI)*.8,E.hop>=1&&(E.hop=-1,E.y=0,E.x=nn[E.lane],E.hops-=1,E.hops>0&&(E.hopTo=_(E.lane),E.hopAt=Math.min(E.z-.3,.7)))}E.z<=Cr&&y(x,E)}},y=(x,E)=>{E.state="escaped",E.age=0,x.misses+=1,x.combo=0,E.giant&&(x.cow="through"),x.rant=1.3+x.misses*.4,p.left=0;let C=2.8;for(const w of x.plates)w.state==="coming"&&!w.giant&&(C=Math.min(C,qs-w.z));for(const w of x.plates)w.state==="coming"&&!w.giant&&(w.push=Math.sqrt(44*Math.max(0,C)));t.escaped(E,x.misses)},R=(x,E,C)=>{if(E.state==="coming"){if(E.y>0){const w=Math.min(1,E.age/wx);if(E.y=7*(1-w*w),w>=1){E.y=0,E.age=0;for(const L of x.plates)L.state==="coming"&&!L.giant&&f(L,{hits:0});p.left=0,t.dropped(E)}return}E.push=Math.max(0,E.push-C*7),E.age>.5&&(E.z-=E.speed*C),E.z<=Cr&&y(x,E)}},A=x=>{x.over=!0,x.won=!0,x.score+=(ri-x.misses)*Tx},g={plates:[],time:0,score:0,combo:0,bestCombo:0,misses:0,returned:0,bowls:0,rant:0,cow:"unmet",x:0,over:!1,won:!1,multiplier:()=>Math.min(sh,1+Math.floor(g.combo/X2)),target(){let x=null;for(const E of g.plates){if(E.giant&&E.state==="coming"&&E.y<=0)return E;E.state!=="coming"||E.giant||E.push>0||E.z>ih||Math.abs(E.x-g.x)>rh||(!x||E.z<x.z)&&(x=E)}return x},next(){let x=null;for(const E of g.plates)E.state==="coming"&&E.push<=0&&E.y<1.5&&(!x||E.z<x.z)&&(x=E);return x},step(x,E,C,w,L=1){const I=x*L;if(g.over||(g.time=Math.min(ji,g.time+x),g.time>=ji&&A(g)),!g.over){if(g.x+=E*Ex*x+C*z2,g.x=Math.min(ng,Math.max(-ng,g.x)),l=E!==0||C!==0?.15:l-I,l<=0){let D=nn[0];for(const G of nn)Math.abs(G-g.x)<Math.abs(D-g.x)&&(D=G);g.x+=(D-g.x)*Math.min(1,I*9)}o-=I,a=w?.12:a-I,a>0&&o<=0&&(a=0,m(g)),g.rant=Math.max(0,g.rant-I),(g.cow==="sent"||g.cow==="through")&&g.rant<=0&&(c+=I);const P=r===4||c>eR&&g.time<tR?4:ru(g.time);P!==r&&(r=P,i=0,t.course(P)),g.time<(r===4?nR:$2)&&g.rant<=0&&(p.left>0?(p.wait-=I,p.wait<=0&&(h(g,p.kind,p.lane,p.speed,p.size),p.left-=1,p.wait+=1.3/p.speed)):(s-=I,s<=0&&(s=M(g)?oR(g.time/ji):.08))),g.cow==="unmet"&&g.time>=Z2&&v(g)}for(const P of g.plates)(!g.over||P.state!=="coming")&&S(g,P,I);for(let P=g.plates.length-1;P>=0;P-=1){const D=g.plates[P];D.giant?D.state!=="coming"&&D.age>1.6&&g.plates.splice(P,1):D.state==="flung"&&D.z>=Uu?(g.plates.splice(P,1),t.landed(D)):D.state==="escaped"&&D.age>.9&&g.plates.splice(P,1)}g.misses>=ri&&(g.over=!0)},reset(){g.plates.length=0,g.time=0,g.score=0,g.combo=0,g.bestCombo=0,g.misses=0,g.returned=0,g.bowls=0,g.x=0,g.over=!1,g.won=!1,g.rant=0,g.cow="unmet",n=0,i=0,r=0,p.left=0,s=.25,o=0,a=0,l=0,u=1,c=0}};return g.reset(),g}const dg=40,XR=new Y(0,4.3,-3.75),qR=[new Y(2.5,2.6,-3.75),new Y(1.95,1,4.6)],Pl=1.4,YR=new Y(0,.75,4.65);function $R(t){const e=new Yn(dg,1.7777777777777777,.1,80),n={from:new Y(0,7,11),to:new Y(0,1.4,-1.2)},i=new Y,r=new Y;let s=0,o=0,a=0,l=0,u=0,c=!0,p=0,d=0,h=0,_=0;return{camera:e,fit(M,v){const f=M/Math.max(1,v);c=f>1.05;const m=Math.min(1,Math.max(0,(1.25-f)/.75)),S=.46+m*.24,y=.84-m*.31,R=-.97+m*.28,A=Math.tan(dg*Math.PI/360),g=Math.cos(S),x=Math.sin(S),E=(I,P,D)=>{const G=I.y-Pl,F=I.z-P;return(G*g-F*x)/((D-G*x-F*g)*A)},C=(I,P,D)=>I.x/((D-(I.y-Pl)*x-(I.z-P)*g)*A*f);let w=8,L=0;for(;w<60;w+=.25){let I=-8,P=8;for(let D=0;D<18;D+=1)L=(I+P)/2,E(YR,L,w)<R?I=L:P=L;if(E(XR,L,w)<=y&&qR.every(D=>C(D,L,w)<.97))break}n.to.set(0,Pl,L),n.from.set(0,Pl+x*w,L+g*w),p=A*f*w*.42,d=A*w*.33/x},aside(M){h=M?1:0},shake(M){t.reducedMotion||(s=Math.min(1,s+M))},punch(M){t.reducedMotion||(l=Math.min(1,l+M))},close(M){u=t.reducedMotion?0:M},update(M,v){o+=M,s=Math.max(0,s-M*2.6),a+=((t.reducedMotion?0:v)-a)*Math.min(1,M*3),l=Math.max(0,l-M*6);const f=s*s*.34;e.position.copy(n.from).lerp(n.to,a*.05+l*.05+u*(c?.16:.08)),_+=(h-_)*(t.reducedMotion||M===0?1:Math.min(1,M*7)),r.copy(n.to);const m=c?_*p:0,S=c?0:_*d;r.x-=m,r.z+=S,e.position.x+=Math.sin(o*67)*f-m,e.position.z+=S,e.position.y+=Math.sin(o*83+1)*f,e.lookAt(r),e.rotateZ(Math.sin(o*59+2)*f*.12)},project(M){return i.copy(M).project(e),{x:i.x*.5+.5,y:.5-i.y*.5}}}}const Ho={chicken:16767432,fish:9426674,steak:13637672,flock:16773336,shark:11126486,cow:16775408},Ll=[16769098,16734774,16777215,3579994,3112912],hg=["","","DOUBLE!","TRIPLE!","QUADRUPLE!","STAMPEDE!"],KR=["","Mains: bigger, some with teeth","Dessert: the whole farm","Last order: one cow","Second helpings, until the bell"],ZR={chicken:"BWAK!",fish:"BLUB!",steak:"MOO!",flock:"BWAK BWAK!",shark:"DUN DUN!",cow:"MOOOO!"},QR={chicken:"HOP!",fish:"FLOP!",steak:"HUP!",flock:"HOP!",shark:"CHOMP!",cow:"HUP!"},pg=["BONK!","SPLAT!","OW, CHEF!","SORRY, CHEF!","CLANG!"],pf="#cfe9ff",mg=2.3,JR=2,gg=1.9;function jR(t){const e=new _p,n=$R(t),i=GR(t,e),r=zR(t);e.add(r.group);const s=MR(t,e),o=wR(t,e),a=TR(t,e),l=E2(e,t.quality==="low"?70:190),u=AR(t,e),c=D2(t),p=y2(t),d=BR(t,e,n.camera),h=new Y,_=new Y,M=new Set;let v=0,f=0,m=0,S=0,y=!1,R=0,A=0,g=-1,x=1,E=0,C=0,w=!0,L=0,I=Z0,P=0,D=0,G=0,F=0,O=null;const U=(J,ae)=>{w||(n.shake(J),n.punch(ae))},q=()=>Math.min(1,z.misses/ri+(z.over&&!z.won?.2:0)),k=(J,ae,ge=0)=>{if(!ae&&f>0)return;const Xe=c.shout(J,ge),V=q();I.shout(Xe,V),r.shout(.35+Xe.length*.028,.65+V*.5),f=ae?1.1:.85},$=new Y,oe=(J,ae,ge,Xe,V,Mt=!1)=>{if(w)return;const nt=n.project($.set(J,ae,ge));c.pop(Xe,nt.x,nt.y,V,Mt)},X=(J,ae,ge)=>oe(J.x,Nt+1.1+J.y,J.z,ae,ge),Z=()=>{const J=z.multiplier();J>x&&(oe(z.x,Nt+.1,.6,J===sh?`HUGE HANDS! x${J}`:`BIGGER HANDS! x${J}`,"#ff9d2e"),I.ding()),x=J},ie=(J,ae,ge)=>{const Xe=iu-Math.max(0,J.tough);if(r.slap(z.x,J.z),i.strike(3),I.slap(Xe,!0),h.set(z.x*.7+(Xe%2===0?.5:-.5),Nt+.9,J.z+1.7),u.pow(h,ae?3.2:1.2+Xe*.05),l.burst(h,Ho.cow,14,5.5,.09),oe(Xe%2===0?-1.7:1.7,Nt+.9,J.z+2.2,`+${ge}`,"#ffffff"),U(ae?1:.3+Xe*.02,.7),i.sway(.4),A=t.reducedMotion?0:ae?.16:.03,k("cowslap",!0,Xe-1),!!ae){I.boom(),I.moan(),s.jump();for(const V of Ll)l.burst(h.set(0,Nt+1.2,0),V,t.quality==="low"?8:20,9,.1)}},z=WR({served(J){s.serve(J.lane),I.cry(J.kind),oe(J.x,Nt+1.9,J.z-.4,ZR[J.kind],pf,!0)},slapped(J,ae,ge,Xe){if(R+=1,J.giant){ie(J,ae,Xe);return}r.slap(J.x,J.z),i.strike(J.lane),I.slap(z.combo,ge),h.set(J.x,Nt+.5,J.z),u.pow(h,(ge?1.25:1)*(.8+J.size*.2)),l.burst(h,Ho[J.kind],ge?16:10,ge?5.5:4.2,.075),X(J,ge?`CLOSE! +${Xe}`:`+${Xe}`,ge?"#ffe04a":"#ffffff"),U(ge?.5:.36,.5),A=t.reducedMotion?0:.035,Z(),k(ae?J.kind:"shoved",!1)},whiffed(){r.slap(z.x,-2),I.whiff(),x=1,l.burst(h.set(z.x,Nt+.2,-2),12169896,6,2.4,.06),oe(z.x,Nt+.9,-2,"SWISH!","#e6dfd2"),k("whiffed",!1)},bowled(J,ae,ge){I.slap(z.combo+ge*2,!0),h.set(J.x,Nt+.6,J.z),u.pow(h,.9+ge*.2),l.burst(h,Ho[J.kind],14,5,.075),X(J,`${hg[Math.min(hg.length-1,ge)]} +${ae}`,"#ff9d2e"),U(.2,0),ge<=3&&k(ge>2?"strike":"bowled",!0)},hopped(J){I.cry(J.kind),oe(J.x,Nt+1.2,J.z,QR[J.kind],pf,!0)},landed(J){s.bonk(J.lane),I.splat(),oe(nn[J.lane],2.1,Uu,pg[J.id%pg.length],pf,!0),a.release(J.id),l.burst(h.set(nn[J.lane],1.8,Uu+.4),Ho[J.kind],14,4.6,.09),U(.16,0)},escaped(J,ae){o.seat(Math.min(ae,ri)-1,_),J.giant?I.moan():I.cry(J.kind),U(.45+ae*.15,0),i.alarm(),x=1,u.scream(h.set(z.x,2.7,Di+.9),2+ae),oe(0,Nt,-1.4,`RAW PLATE ${ae} OF ${ri}`,"#ff8a70"),k(J.giant&&ae<ri?"cowmissed":"missed",!0,ae)},course(J){I.ding(),i.sway(.6),k("course",!0,J),t.hud.say(KR[J],2.6),J===3&&(I.rumble(),C=gg)},dropped(){I.boom(),I.moan(),s.jump(),u.thump(h.set(0,Nt+.05,Fu+1.4)),l.burst(h.set(0,Nt+.3,Fu+1.4),15261908,30,7,.12),U(1,0),i.sway(1),k("cowdrop",!0)}}),he=J=>{for(const ae of z.plates){const ge=a.get(ae);if(ge.pose(ae,v),ae.giant&&ae.state==="flung"){const V=Math.min(1,ae.age/1.15);t.reducedMotion?h.set(0,14,2):h.copy(n.camera.position).setY(n.camera.position.y+2.4),ge.group.position.lerp(h,V*V),ge.group.position.y+=Math.sin(V*Math.PI)*1.6,ge.group.visible=V<1}if(ae.state!=="escaped")continue;const Xe=Math.min(1,ae.age/.6);ge.group.position.lerp(_,Xe),ge.group.position.y+=Math.sin(Xe*Math.PI)*2.3,Xe>=1&&ae.age-J<.6&&(o.poison(Math.min(z.misses,ri)-1),I.crash(),I.retch(),oe(_.x,_.y+1.5,_.z,"BLEURGH!","#a8f07a",!0),ae.giant&&(I.boom(),U(1,0)),l.burst(_,Ho[ae.kind],22,5,.12))}for(const ae of M)z.plates.some(ge=>ge.id===ae)||(a.release(ae),M.delete(ae));for(const ae of z.plates)M.add(ae.id)},qe=(J,ae)=>{v+=J;const ge=q(),Xe=ae?z.target():null,V=z.over&&!z.won,Mt=V&&!y?1-Math.max(0,S)/mg:0,nt=V?0:(z.multiplier()-1)/(sh-1);if(r.update({x:z.x,rage:ge,dt:J,joy:z.won&&z.cow==="sent"?1:0,power:nt,boil:Mt}),n.close(Mt),s.update(J,Math.max(ge,z.over?0:ru(z.time)*.25)),o.update(J),i.update(J,ge,Xe?Xe.giant?3:Xe.lane:-1,Math.min(1,Math.max(0,z.time-8)/30)),C-=J,C>0&&ae&&i.sway(J*3),C>0&&ae&&n.shake(J*(3.2+(gg-C)*1.4)),m-=J,ge>.3&&m<=0&&!(z.over&&z.won)){m=.13-ge*.09;for(const vt of[-1,1])l.steam(r.ear(vt,h),vt)}l.update(J),n.update(J,ge),u.update(J,n.camera)},Le=()=>{const J=z.plates.find(ae=>ae.giant&&ae.state==="coming");t.hud.objective(z.over?z.won?"Service!":"Kitchen closed":J?"Slap the cow!":z.misses===ri-1?"Last chance!":"Slap it back!"),t.hud.meter("cow","Cow",J?J.tough/iu:null),g!==z.misses&&(g=z.misses,t.hud.meter("rage","",null),t.hud.meter("rage",`Rage ${z.misses}/${ri}`,z.misses/ri)),t.hud.counter("score","Score",String(z.score)),t.hud.counter("hand","Slap",`x${z.multiplier()}`),t.hud.counter("time","Time",String(Math.max(0,Math.ceil(ji-z.time))))},$e=J=>{const ae=z.next();if(z.over||!ae)return null;if(ae.giant){if(ae.y>0||ae.tough<iu-1)return null;const Mt=n.project(h.set(0,Nt,ae.z+4));return{text:"KEEP SLAPPING!",x:Mt.x,y:Mt.y}}if(R>=3||ae.z>2)return null;const ge=n.project(h.set(ae.x,Nt+1.35,ae.z)),Xe=ae.x-z.x;return Math.abs(Xe)>rh*.9?{text:Xe>0?"MOVE >>":"<< MOVE",x:ge.x,y:ge.y}:ae!==z.target()?{text:"WAIT...",x:ge.x,y:ge.y}:{text:J.device==="touch"?"TAP SLAP!":J.device==="gamepad"?"PRESS A!":"CLICK OR SPACE!",x:ge.x,y:ge.y}},Ye=()=>{const{half:J,top:ae,chin:ge}=r.size(),Xe=n.project(h.set(z.x,ae,Di)),V=n.project(h.set(z.x-J,3,Di)),Mt=n.project(h.set(z.x+J,3,Di)),nt=n.project(h.set(z.x,ge,Di));return{left:V.x,right:Mt.x,top:Xe.y,bottom:nt.y}},De=()=>{const J=z.next();return!J||J.giant?z.x:nn[J.lane]},it=()=>{y=!0,c.clear();const J=cR(z.score),ae=z.won?z.cow==="sent"?"You sent back an entire cow.":z.cow==="through"?"The cow got a table.":"The cow is still on the pass.":"Three raw plates got through.";t.hud.say(""),t.end({won:z.won,title:J.name,reason:`${ae} ${J.verdict}`,results:[{label:"Sent back alive",value:String(z.returned)},{label:"Bowled over",value:String(z.bowls)},{label:"Longest streak",value:String(z.bestCombo)},{label:"The cow",value:z.cow==="sent"?"Sent back":z.cow==="through"?"Got a table":z.cow==="here"?"Still there":"Not met"},{label:"Lasted",value:z.won?`${ji} s`:`${Math.min(ji,Math.floor(z.time))} s`}]}),O=t.hud.layout()},ye=()=>{const J=t.hud.layout(),ae=O!==null&&J!==O&&J.width===O.width&&J.height===O.height;return O=J,ae},Te=()=>{z.reset(),a.clear(),M.clear(),r.reset(),o.reset(),c.clear(),x=1,A=0,C=0,P=0,D=0,G=0},Ne=J=>{if(t.reducedMotion)return;(z.time>11||z.misses>0)&&Te();const ae=z.next(),ge=ae?nn[ae.lane]-z.x:0;L-=J;const Xe=z.target(),V=L<=0&&Xe!==null&&Xe.z<-1.2;V&&(L=.4),z.step(J,Math.max(-1,Math.min(1,ge*3)),0,V)},rt=(J,ae)=>{P-=J,G-=J;const ge=Math.abs(ae)<.3?0:Math.sign(ae);ge!==0&&ge!==D&&P<=0&&(P=.45,I.skid(),l.burst(h.set(z.x-ge*.4,.95,Di+.75),14208960,5,2,.07),G<=0&&(G=2.4,oe(z.x-ge*1.5,1.2,Di+.7,"SKRRT!","#e6dfd2",!0))),D=ge};return n.fit(16,9),n.update(0,0),{scene:e,camera:n.camera,start(){w=!1,I=p,Te(),f=0,F=0,S=0,y=!1,R=0,g=-1,E=0,n.aside(!1),n.close(0),I.ding(),k("course",!0,0)},update(J,ae){d.watch(J),f-=J;const ge=z.over,Xe=ae.pressed("primary")||ae.pressed("jump")||ae.pressed("use");A-=J;const V=A>0?.12:1;if(z.step(J,ae.move.x,ae.look.x,Xe,V),z.over||rt(J,ae.move.x),z.over&&!ge&&(S=z.won?JR:mg,I.end(z.won),z.won)){E=.55;const Mt=ri-z.misses;c.pop(`TIME! ${Mt} TO SPARE! +${Mt*Tx}`,.5,.62,"#ffe04a"),I.ding(),i.sway(.6);for(const nt of Ll)l.burst(h.set(0,Nt+1.6,-1),nt,t.quality==="low"?6:14,8,.1)}he(J*V),qe(J,!z.over),I.update({mood:z.over?z.won?"won":"lost":"play",through:Math.min(1,z.time/ji),rage:q(),course:ru(z.time)}),Le(),c.draw(J,t.hud.layout(),q(),Ye(),$e(ae)),E>0&&(E-=J,E<=0&&k(z.cow==="sent"?"won":z.cow==="through"?"cowmissed":"cowstays",!0)),z.over&&!y&&(!z.won&&S>1.3&&S-J<=1.3&&(k("lost",!0),I.bray()),S-=J,S<=0&&it())},idle(J){d.watch(J),n.aside(!0),f-=J,!w&&(!y||ye())&&(w=!0,I=Z0,Te()),w?(A-=J,Ne(J*(A>0?.12:1))):(F-=J,F<=0&&(F=z.won?.7:1.9,r.shout(.6,.9),z.won&&!t.reducedMotion&&l.burst(h.set(Math.random()*6-3,4.2,-2.5),Ll[Math.floor(Math.random()*Ll.length)],12,4,.09))),he(J),qe(J,!1);const ae=w?"menu":z.won?"won":"lost";p.update({mood:ae,through:0,rage:w?0:q(),course:0})},snapshot:()=>({score:w?0:z.score,progress:w?0:z.won?1:Math.min(1,z.time/ji),health:Math.max(0,1-z.misses/ri),stats:{combo:z.combo,multiplier:z.multiplier(),misses:z.misses,rage:q(),moveSpeed:Ex,reach:rh,inReach:z.target()?1:0,position:z.x,nextX:De(),course:ru(z.time)+1,time:z.time,platesReturned:z.returned}}),render(J){d.render(J)},resize(J,ae){n.fit(J,ae),n.update(0,q())}}}const e3={title:"It's Raw",tagline:"Slap it back. It is still mooing.",briefing:"Every dish on the pass is still alive. Slap it back at the chefs before it reaches the dining room. Three through and you are out. Last 45 seconds, then Gordon ranks you, Donkey to Head Chef.",theme:{accent:"#ff5a36",ink:"#fff6e6",surface:"#260a0c"},actions:{primary:"Slap"},setup:jR},t3=["primary","secondary","jump","dash","use"],vg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],_g={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Il={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},n3={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},mf=56,i3=.16;class r3{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,mf);this.stickVector={x:s/a*(l/mf),y:-o/a*(l/mf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,h;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of n)Il[_]&&a.add(Il[_]);for(const _ of this.tapped)Il[_]&&a.add(Il[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const _ of l){if(!_||!_.connected)continue;const M=R=>Math.abs(_.axes[R]??0)>i3?_.axes[R]:0,v=M(0),f=M(1),m=M(2),S=M(3);let y=v!==0||f!==0||m!==0||S!==0;i+=v,r-=f,s+=m*2.6*e,o-=S*1.8*e;for(const[R,A]of Object.entries(n3))(d=_.buttons[Number(R)])!=null&&d.pressed&&(a.add(A),y=!0);(h=_.buttons[9])!=null&&h.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:o*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const s3=[],gf={items:s3},xg=gf==null?void 0:gf.items,Pp=(Array.isArray(xg)?xg:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),o3=new Set(Pp.map(t=>t.id)),Sg=Pp.some(t=>t.kind==="coin"),Nl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},a3={low:1,medium:1.5,high:2},l3={low:1e6,medium:16e5,high:16e5},oh=new Set,Sn=t=>(t&&oh.size<4e3&&oh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...oh],writable:!1,configurable:!1});function Ce(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function u3(t,e){var Se;await eS();let n={...Nl},i={},r=0;try{const H=JSON.parse(un.loadSaved()||"{}");if(H&&typeof H=="object"){const te=H.settings||{};n={volume:typeof te.volume=="number"?Math.min(1,Math.max(0,te.volume)):Nl.volume,sensitivity:typeof te.sensitivity=="number"?Math.min(3,Math.max(.2,te.sensitivity)):Nl.sensitivity,invertY:te.invertY===!0,quality:["low","medium","high"].includes(te.quality)?te.quality:Nl.quality,reducedMotion:typeof te.reducedMotion=="boolean"?te.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},H.store&&typeof H.store=="object"&&(i=H.store),typeof H.best=="number"&&Number.isFinite(H.best)&&(r=Math.max(0,Math.floor(H.best)))}}catch{}const s=()=>un.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ce("canvas",{id:"toki-view",tabindex:0}),c=Ce("canvas",{id:"toki-hud-canvas"}),p=Ce("div",{class:"toki-objective"}),d=Ce("div",{class:"toki-meters"}),h=Ce("div",{class:"toki-counters"}),_=Ce("div",{class:"toki-say",role:"status"}),M=Ce("div",{class:"toki-crosshair",hidden:!0}),v=Ce("div",{class:"toki-say-room"},[_]),f=Ce("div",{id:"toki-hud"},[p,d,h,v,M]),m=Ce("div",{class:"toki-safe"}),S=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),y=Ce("div",{class:"toki-touch-buttons",hidden:!0}),R=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>ge()}),A=Ce("div",{id:"toki-screen",hidden:!0}),g=Ce("div",{id:"toki-shell"},[u,c,f,S,y,R,A,m]);g.style.setProperty("--accent",t.theme.accent),g.style.setProperty("--ink",t.theme.ink),g.style.setProperty("--surface",t.theme.surface),e.replaceChildren(g),document.title=t.title;const x=new M2({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});x.shadowMap.enabled=n.quality!=="low",x.shadowMap.type=O_,x.toneMapping=tc,x.info.autoReset=!1;let E=1,C=0,w=!1;const L=()=>{const H=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),te=Math.sqrt(l3[n.quality]/H),de=Math.min(window.devicePixelRatio||1,a3[n.quality],te)*E;Math.abs(de-x.getPixelRatio())>.01&&x.setPixelRatio(de)};L();const I=new AudioContext,P=I.createGain(),D=I.createAnalyser();D.fftSize=512,P.gain.value=n.volume,P.connect(D),D.connect(I.destination);const G=new Float32Array(D.fftSize);let F=0;const O=new Map,U=new Map;let q=0,k=null,$=!1;const oe=[],X=()=>{const H=g.getBoundingClientRect(),te=e.clientWidth||1,de=e.clientHeight||1,K=ti=>{const di=ti.getBoundingClientRect();return di.width<1||di.height<1?null:Object.freeze({left:Math.floor(di.left-H.left),top:Math.floor(di.top-H.top),right:Math.ceil(di.right-H.left),bottom:Math.ceil(di.bottom-H.top)})},me=window.getComputedStyle(m),Oe=ti=>Math.max(0,Math.round(parseFloat(ti)||0)),xe=Object.freeze({top:Oe(me.paddingTop),right:Oe(me.paddingRight),bottom:Oe(me.paddingBottom),left:Oe(me.paddingLeft)}),st=window.getComputedStyle(g).getPropertyValue("--toki-shape").trim(),wt=K(p),Pt=K(d),zt=K(h),vn=K(v),zn=K(y),Wi=K(R);let bi=xe.left,Ht=xe.top,Hn=te-xe.right,fi=de-xe.bottom;for(const ti of[wt,Wi,zt,Pt,vn])ti&&(ti.top+ti.bottom<de?Ht=Math.max(Ht,ti.bottom):fi=Math.min(fi,ti.top));return zn&&zn.top<fi&&zn.bottom>Ht&&((zn.left-bi)*(fi-Ht)>=(Hn-bi)*(zn.top-Ht)?Hn=Math.min(Hn,zn.left):fi=zn.top),Hn=Math.max(bi,Hn),fi=Math.max(Ht,fi),Object.freeze({width:te,height:de,shape:st==="upright"||st==="short"?st:"wide",touch:!R.hidden,inset:xe,objective:wt,meters:Pt,counters:zt,say:vn,actions:zn,pause:Wi,free:Object.freeze({left:bi,top:Ht,right:Hn,bottom:fi})})},Z={layout(){return k??(k=X())},onLayout(H){typeof H=="function"&&oe.length<8&&oe.push(H)},objective(H){p.textContent!==H&&(k=null),p.textContent=Sn(H),p.hidden=!H},meter(H,te,de){let K=O.get(H);if(de===null){K==null||K.row.remove(),O.delete(H),k=null;return}if(!K){k=null;const me=Ce("div",{class:"toki-meter-fill"}),Oe=Ce("div",{class:"toki-meter"},[Ce("span",{text:Sn(te)}),Ce("div",{class:"toki-meter-track"},[me])]);d.append(Oe),K={row:Oe,fill:me},O.set(H,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,de))*100)}%`},counter(H,te,de){let K=U.get(H);if(de===null){K==null||K.row.remove(),U.delete(H),k=null;return}if(!K){k=null;const me=Ce("strong"),Oe=Ce("div",{class:"toki-counter"},[Ce("span",{text:Sn(te)}),me]);h.append(Oe),K={row:Oe,value:me},U.set(H,K)}K.value.textContent!==de&&((K.value.textContent||"").length!==de.length&&(k=null),K.value.textContent=Sn(de))},say(H,te=4){_.textContent=Sn(H),_.hidden=!H,k=null,window.clearTimeout(q),H&&(q=window.setTimeout(()=>{_.hidden=!0,k=null},te*1e3))},crosshair(H){M.hidden=!H},canvas:c},ie=()=>{var H;Z.objective("");for(const te of[...O.keys()])Z.meter(te,"",null);for(const te of[...U.keys()])Z.counter(te,"",null);Z.say(""),Z.crosshair(!1),(H=c.getContext("2d"))==null||H.clearRect(0,0,c.width,c.height)};let re=a?"preview":"title",z=!1,he={title:"",reason:"",results:[],newBest:!1};const qe=(H,te)=>typeof H=="string"||typeof H=="number"?String(H).replace(/\s+/g," ").trim().slice(0,te):"",Le={renderer:x,audio:{ctx:I,out:P},hud:Z,owns:H=>o3.has(H)&&un.owns(H),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(H,te){const de=document.createElement("canvas");return de.width=Math.max(1,Math.min(4096,Math.floor(H))),de.height=Math.max(1,Math.min(4096,Math.floor(te))),de},end(H){if(re!=="playing")return;re="ended",z=!!(H!=null&&H.won),Ye.releaseAll(),ye();const te=Math.max(0,Math.floor(Te.snapshot().score||0)),de=(Array.isArray(H==null?void 0:H.results)?H.results:[]).slice(0,6).map(me=>({label:qe(me==null?void 0:me.label,24),value:qe(me==null?void 0:me.value,24)})).filter(me=>me.label&&me.value),K=te>r;K&&(r=te,s()),he={title:qe(H==null?void 0:H.title,40),reason:qe(H==null?void 0:H.reason,160),results:de,newBest:K},un.gameOver(te,z),pe("ended")},store:{get:H=>i[H],set(H,te){H.length>32||Object.keys(i).length>=16&&!(H in i)||(i[H]=typeof te=="string"?te.slice(0,120):te,s())}}};if(a){const H=(o.get("preview")||"").split(",").filter(Boolean);un.setOwnedForPreview(H),f.hidden=!0;const te=new _p;te.background=new Ge(1645345),te.add(new ux(14673663,2105898,1.1));const de=new eh(16777215,2.4);de.position.set(3,5,4),de.castShadow=!0,te.add(de);const K=new eh(10467327,1.2);K.position.set(-4,2,-3),te.add(K);const me=new gt(new Sp(1.6,48),new Xn({color:2369070,roughness:.9}));me.rotation.x=-Math.PI/2,me.receiveShadow=!0,te.add(me);const Oe=t.preview?t.preview(Le,H):new Qe,xe=new Xr().setFromObject(Oe),st=xe.getSize(new Y),wt=xe.getCenter(new Y),Pt=1.5/Math.max(st.x,st.y,st.z,.001),zt=new Qe;Oe.position.sub(wt),zt.add(Oe),zt.scale.setScalar(Pt),zt.position.y=st.y*Pt/2+.02,te.add(zt);const vn=new Yn(38,1,.1,50);vn.position.set(2.1,1.5,2.6),vn.lookAt(0,.7,0);const zn=()=>{const Ht=e.clientWidth||1,Hn=e.clientHeight||1;x.setSize(Ht,Hn,!1),vn.aspect=Ht/Hn,vn.updateProjectionMatrix()};new ResizeObserver(zn).observe(e),zn();let Wi=0;const bi=Ht=>{l||(zt.rotation.y=Ht*6e-4),x.info.reset(),x.render(te,vn),Wi+=1,un.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Wi,runSeconds:0,fps:0,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:!0,look:Fl,audioPeak:0,camera:[vn.position.x,vn.position.y,vn.position.z],yaw:0,pitch:0,device:"keyboard"}),Wi===3&&un.ready(),window.requestAnimationFrame(bi)};window.requestAnimationFrame(bi);return}const $e=t3.filter(H=>typeof t.actions[H]=="string"),Ye=new r3({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{re==="playing"?ge():re==="paused"&&nt==="pause"&&Xe()},onTouch:()=>{vt=!0,Re()},onStick:H=>{S.hidden=!H,H&&(S.style.left=`${H.x}px`,S.style.top=`${H.y}px`,S.firstElementChild.style.transform=`translate(${H.dx}px, ${H.dy}px)`)}});for(const H of $e){const te=Ce("button",{type:"button",class:`toki-touch toki-touch-${H}`,text:Sn(t.actions[H])}),de=K=>me=>{me.preventDefault(),Ye.setTouchAction(H,K)};te.addEventListener("pointerdown",de(!0));for(const K of["pointerup","pointercancel","pointerleave"])te.addEventListener(K,de(!1));y.append(te)}let De=!1;const it=()=>{var H;if(Ye.device==="keyboard")try{const te=u.requestPointerLock();(H=te==null?void 0:te.catch)==null||H.call(te,()=>{})}catch{}},ye=()=>{document.pointerLockElement&&document.exitPointerLock(),De=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?De=!0:De&&re==="playing"&&(De=!1,ge())}),document.addEventListener("visibilitychange",()=>{document.hidden&&re==="playing"&&ge()}),u.addEventListener("pointerdown",H=>{window.focus(),re==="playing"&&H.pointerType==="mouse"&&it()});const Te=t.setup(Le),Ne={};for(const H of t.options||[])Ne[H.id]=((Se=H.choices[0])==null?void 0:Se.id)??"";let rt=0,J=0;const ae=()=>{ie(),Ye.releaseAll(),Te.start({...Ne}),rt=0,J=0,F=0,re="playing",pe(null),I.resume(),un.gameplayStart(),it(),w=!1,C=0},ge=()=>{re==="playing"&&(re="paused",Ye.releaseAll(),ye(),I.suspend(),pe("pause"))},Xe=()=>{re==="paused"&&(re="playing",pe(null),I.resume(),it())},V=()=>{ie(),re="title",I.resume(),pe("title")};un.onPause(()=>ge()),un.onContinue(()=>{re!=="ended"||z||!Sg||!Te.resume||(Ye.releaseAll(),Te.resume(),re="playing",pe(null),I.resume())}),window.addEventListener("keydown",H=>{H.code!=="Enter"||H.repeat||nt!=="title"&&nt!=="ended"&&nt!=="pause"||(H.preventDefault(),nt==="pause"?Xe():ae())});const Mt=H=>{var te;H&&(window.parent===window||(te=navigator.userActivation)!=null&&te.hasBeenActive)&&H.focus({preventScroll:!0})};let nt=null,vt=!1;function Re(){const H=vt&&nt===null;y.hidden===H&&(k=null,$=!0),y.hidden=!H,R.hidden=!H}let Et="title";const Ue=(H,te,de,K=!1)=>Ce("button",{id:H,type:"button",class:K?"toki-button toki-primary":"toki-button",text:te,onclick:de}),Ke=(H,te,de,K)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:H}),Ce("div",{class:"toki-segmented",role:"group","aria-label":H},te.map(me=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(de()===me.id),text:me.label,onclick:()=>{K(me.id),pe(nt)}})))]),N=(H,te,de,K,me,Oe)=>{const xe=Ce("input",{type:"range",min:te,max:de,step:K,value:me,"aria-label":H,oninput:()=>{Oe(Number(xe.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:H}),xe])},T=(H,te,de)=>{const K=Ce("input",{type:"checkbox","aria-label":H,oninput:()=>{de(K.checked),s()}});return K.checked=te,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:H}),K])},Q=()=>Pp.length>0&&un.hasStore()?Ue("toki-store","Store",()=>un.openStore()):null;function pe(H){if(nt=H,Re(),A.hidden=H===null,A.dataset.screen=H??"",f.hidden=re!=="playing"&&re!=="paused",k=null,H===null){A.replaceChildren(),Mt(u);return}let te;if(H==="title")te=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Sn(t.title)}),Ce("p",{class:"toki-tagline",text:Sn(t.tagline)}),Ce("p",{class:"toki-briefing",text:Sn(t.briefing)}),...(t.options||[]).map(de=>Ke(Sn(de.label),de.choices.map(K=>({id:K.id,label:Sn(K.label)})),()=>Ne[de.id],K=>{Ne[de.id]=K})),Ce("div",{class:"toki-row"},[Ue("toki-play","Play",ae,!0),Q(),Ue("toki-settings","Settings",()=>{Et="title",pe("settings")}),Ue("toki-controls","Controls",()=>{Et="title",pe("controls")})])]);else if(H==="pause")te=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[Ue("toki-resume","Resume",Xe,!0),Q(),Ue("toki-settings","Settings",()=>{Et="pause",pe("settings")}),Ue("toki-controls","Controls",()=>{Et="pause",pe("controls")}),Ue("toki-restart","Restart",ae),Ue("toki-title","Quit to title",V)])]);else if(H==="ended"){const de=Math.max(0,Math.floor(Te.snapshot().score||0)),K=me=>me.toLocaleString("en-US");te=Ce("div",{class:`toki-panel toki-ended ${z?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:z?"Run complete":"Run over"}),Ce("h2",{text:Sn(he.title)||(z?"You made it":"Not this time")}),he.reason?Ce("p",{class:"toki-briefing",text:Sn(he.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:K(de)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:he.newBest?"New best":"Best"}),Ce("strong",{text:K(Math.max(r,de))})])]),he.results.length?Ce("dl",{class:"toki-results"},he.results.flatMap(me=>[Ce("dt",{text:Sn(me.label)}),Ce("dd",{text:Sn(me.value)})])):null,Ce("div",{class:"toki-row"},[Ue("toki-again","Play again",ae,!0),!z&&Sg&&Te.resume&&un.hasContinue()?Ue("toki-continue","Continue",()=>un.offerContinue()):null,Q(),Ue("toki-title","Title",V)])])}else if(H==="settings")te=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),N("Volume",0,1,.05,n.volume,de=>{n.volume=de,P.gain.value=de}),N("Look sensitivity",.2,3,.1,n.sensitivity,de=>{n.sensitivity=de}),T("Invert look up and down",n.invertY,de=>{n.invertY=de}),Ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,de=>{n.quality=de,x.shadowMap.enabled=de!=="low",E=1,w=!1,C=0,L(),s()}),T("Reduce motion",n.reducedMotion,de=>{n.reducedMotion=de}),Ce("div",{class:"toki-row"},[Ue("toki-back","Back",()=>pe(Et),!0)])]);else{const de=[["Move",vg[0][1],"Left stick"],["Look",vg[1][1],"Right stick"],...$e.map(K=>[t.actions[K],_g[K].keyboard,_g[K].controller]),["Pause","Esc or P","Start"]];te=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},de.map(([K,me,Oe])=>Ce("tr",{},[Ce("th",{text:K}),Ce("td",{text:me}),Ce("td",{text:Oe})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[Ue("toki-back","Back",()=>pe(Et),!0)])])}A.replaceChildren(te),A.scrollTop=0,Mt(te.querySelector(".toki-primary"))}const fe=()=>{var de;const H=e.clientWidth||1,te=e.clientHeight||1;L(),x.setSize(H,te,!1),Te.camera.aspect=H/te,Te.camera.updateProjectionMatrix(),c.width=H,c.height=te,k=null,$=!0,(de=Te.resize)==null||de.call(Te,H,te)};new ResizeObserver(fe).observe(e),fe();const Me=new Y,Ee=new Y;let le=Fl;const ce=()=>{const H=Te.scene,te={...Fl,environment:H.environment!==null,fog:H.fog!==null,post:typeof Te.render=="function"};return H.traverseVisible(de=>{if(de instanceof rc){te.lights+=1,de.castShadow&&(te.shadowLights+=1);return}if(!(de instanceof gt))return;te.meshes+=1,de.castShadow&&(te.casters+=1);const K=Array.isArray(de.material)?de.material[0]:de.material;K&&(K instanceof Xn?(te.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(te.textured+=1),(K.bumpMap||K.normalMap)&&(te.relief+=1),(te.environment||K.envMap)&&(te.reflecting+=1)):K instanceof S1||K instanceof x1||K instanceof y0?(te.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(te.textured+=1),(K.bumpMap||K.normalMap)&&(te.relief+=1),!(K instanceof y0)&&K.envMap&&(te.reflecting+=1)):K instanceof Hr?te.unlit+=1:te.custom+=1)}),te},_e=[];let B=performance.now(),ue=0,se=0;const we=H=>{var wt;const te=(H-B)/1e3;B=H;const de=Math.min(Math.max(te,0),1/20);if(se+=1,$){$=!1;const Pt=Z.layout();for(const zt of oe)zt(Pt)}re==="playing"?(Ye.beginFrame(de),Te.update(de,Ye),rt+=1,J+=de):(re==="title"||re==="ended")&&((wt=Te.idle)==null||wt.call(Te,de)),x.info.reset(),Te.render?Te.render(x):x.render(Te.scene,Te.camera);const K=te>.25;re!=="paused"&&!K&&(_e.push(te),_e.length>90&&_e.shift());const me=_e.reduce((Pt,zt)=>Pt+zt,0)/Math.max(1,_e.length),Oe=me>0?1/me:0;if(se%6===0&&I.state==="running"){D.getFloatTimeDomainData(G);let Pt=0;for(let zt=0;zt<G.length;zt+=1)Pt+=G[zt]*G[zt];F=Math.max(F,Math.sqrt(Pt/G.length))}if(K)ue=0;else if(re!=="paused"&&_e.length>=45&&!w){if(C>0)Oe<C*1.1&&(w=!0,E=1,L(),_e.length=0),C=0,ue=0;else if(ue=Oe<50?ue+te:0,ue>1.5&&E>.5){const Pt=E===1;Pt&&(C=Oe),E=Math.max(.5,E*(Pt?.7:.85)),L(),ue=0,_e.length=0}}(se===2||se%60===0)&&(le=ce());const xe=Te.snapshot();Te.camera.getWorldPosition(Ee),Te.camera.getWorldDirection(Me);const st={phase:re,score:Math.max(0,Math.floor(xe.score||0)),progress:Math.min(1,Math.max(0,xe.progress||0)),health:Math.min(1,Math.max(0,xe.health??1)),stats:xe.stats||{},tick:rt,runSeconds:J,fps:Oe,triangles:x.info.render.triangles,drawCalls:x.info.render.calls,shadows:x.shadowMap.enabled,look:le,audioPeak:F,camera:[Ee.x,Ee.y,Ee.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:Ye.device};un.report(st),se===2&&un.ready(),window.requestAnimationFrame(we)};pe("title"),window.requestAnimationFrame(we)}function c3(){const t=Zo.useRef(null),e=Zo.useRef(!1);return Zo.useEffect(()=>{e.current||!t.current||(e.current=!0,u3(e3,t.current))},[]),Ig.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}F_(document.getElementById("root")).render(Ig.jsx(c3,{}));
