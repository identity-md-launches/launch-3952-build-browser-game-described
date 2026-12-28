(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var Q0={exports:{}},bc={},j0={exports:{}},Qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ca=Symbol.for("react.element"),dx=Symbol.for("react.portal"),hx=Symbol.for("react.fragment"),px=Symbol.for("react.strict_mode"),mx=Symbol.for("react.profiler"),gx=Symbol.for("react.provider"),vx=Symbol.for("react.context"),_x=Symbol.for("react.forward_ref"),xx=Symbol.for("react.suspense"),Sx=Symbol.for("react.memo"),Mx=Symbol.for("react.lazy"),Mp=Symbol.iterator;function yx(t){return t===null||typeof t!="object"?null:(t=Mp&&t[Mp]||t["@@iterator"],typeof t=="function"?t:null)}var eg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tg=Object.assign,ng={};function ho(t,e,n){this.props=t,this.context=e,this.refs=ng,this.updater=n||eg}ho.prototype.isReactComponent={};ho.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ho.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function ig(){}ig.prototype=ho.prototype;function Yd(t,e,n){this.props=t,this.context=e,this.refs=ng,this.updater=n||eg}var $d=Yd.prototype=new ig;$d.constructor=Yd;tg($d,ho.prototype);$d.isPureReactComponent=!0;var yp=Array.isArray,rg=Object.prototype.hasOwnProperty,Kd={current:null},sg={key:!0,ref:!0,__self:!0,__source:!0};function og(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)rg.call(e,i)&&!sg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Ca,type:t,key:s,ref:o,props:r,_owner:Kd.current}}function Ex(t,e){return{$$typeof:Ca,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Zd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ca}function wx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Ep=/\/+/g;function jc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?wx(""+t.key):e.toString(36)}function Cl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ca:case dx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+jc(o,0):i,yp(r)?(n="",t!=null&&(n=t.replace(Ep,"$&/")+"/"),Cl(r,e,n,"",function(c){return c})):r!=null&&(Zd(r)&&(r=Ex(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Ep,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",yp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+jc(s,a);o+=Cl(s,e,n,l,r)}else if(l=yx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+jc(s,a++),o+=Cl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ka(t,e,n){if(t==null)return t;var i=[],r=0;return Cl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Tx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var yn={current:null},bl={transition:null},Ax={ReactCurrentDispatcher:yn,ReactCurrentBatchConfig:bl,ReactCurrentOwner:Kd};function ag(){throw Error("act(...) is not supported in production builds of React.")}Qe.Children={map:ka,forEach:function(t,e,n){ka(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ka(t,function(){e++}),e},toArray:function(t){return ka(t,function(e){return e})||[]},only:function(t){if(!Zd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Qe.Component=ho;Qe.Fragment=hx;Qe.Profiler=mx;Qe.PureComponent=Yd;Qe.StrictMode=px;Qe.Suspense=xx;Qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ax;Qe.act=ag;Qe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=tg({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Kd.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)rg.call(e,l)&&!sg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:Ca,type:t.type,key:r,ref:s,props:i,_owner:o}};Qe.createContext=function(t){return t={$$typeof:vx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:gx,_context:t},t.Consumer=t};Qe.createElement=og;Qe.createFactory=function(t){var e=og.bind(null,t);return e.type=t,e};Qe.createRef=function(){return{current:null}};Qe.forwardRef=function(t){return{$$typeof:_x,render:t}};Qe.isValidElement=Zd;Qe.lazy=function(t){return{$$typeof:Mx,_payload:{_status:-1,_result:t},_init:Tx}};Qe.memo=function(t,e){return{$$typeof:Sx,type:t,compare:e===void 0?null:e}};Qe.startTransition=function(t){var e=bl.transition;bl.transition={};try{t()}finally{bl.transition=e}};Qe.unstable_act=ag;Qe.useCallback=function(t,e){return yn.current.useCallback(t,e)};Qe.useContext=function(t){return yn.current.useContext(t)};Qe.useDebugValue=function(){};Qe.useDeferredValue=function(t){return yn.current.useDeferredValue(t)};Qe.useEffect=function(t,e){return yn.current.useEffect(t,e)};Qe.useId=function(){return yn.current.useId()};Qe.useImperativeHandle=function(t,e,n){return yn.current.useImperativeHandle(t,e,n)};Qe.useInsertionEffect=function(t,e){return yn.current.useInsertionEffect(t,e)};Qe.useLayoutEffect=function(t,e){return yn.current.useLayoutEffect(t,e)};Qe.useMemo=function(t,e){return yn.current.useMemo(t,e)};Qe.useReducer=function(t,e,n){return yn.current.useReducer(t,e,n)};Qe.useRef=function(t){return yn.current.useRef(t)};Qe.useState=function(t){return yn.current.useState(t)};Qe.useSyncExternalStore=function(t,e,n){return yn.current.useSyncExternalStore(t,e,n)};Qe.useTransition=function(){return yn.current.useTransition()};Qe.version="18.3.1";j0.exports=Qe;var Xo=j0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rx=Xo,Cx=Symbol.for("react.element"),bx=Symbol.for("react.fragment"),Px=Object.prototype.hasOwnProperty,Lx=Rx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ix={key:!0,ref:!0,__self:!0,__source:!0};function lg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Px.call(e,i)&&!Ix.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Cx,type:t,key:s,ref:o,props:r,_owner:Lx.current}}bc.Fragment=bx;bc.jsx=lg;bc.jsxs=lg;Q0.exports=bc;var cg=Q0.exports;const Pl={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Nx="arcade-sdk",Dx="arcade-host",ug=2,nf=/^[a-z][a-z0-9-]{1,23}$/,fg=4096;let Ll={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Pl,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},wp=!1,rf=new Set,sf="",of=null,qo=!1,af=null,Oo=!1,Il="",ko=null;function Kr(t){window.parent!==window&&window.parent.postMessage({ns:Nx,v:ug,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Dx||e.v!==ug||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(rf=new Set(e.owned.filter(n=>typeof n=="string"&&nf.test(n))),typeof e.saved=="string"&&e.saved.length<=fg&&(sf=e.saved),Oo=e.store===!0,Il=typeof e.coin=="string"&&nf.test(e.coin)?e.coin:"",ko==null||ko(),ko=null):e.type==="continue"&&qo&&of?(qo=!1,of()):e.type==="pause"&&af&&af())});function Ux(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);ko=()=>{window.clearTimeout(n),e()},Kr({type:"hello"})})}const on={ready(){wp||(wp=!0,Kr({type:"ready"}))},gameplayStart(){qo=!1,Kr({type:"gameplayStart"})},gameOver(t,e){qo=!e,Kr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Ll=t},owns(t){return rf.has(t)},setOwnedForPreview(t){rf=new Set(t.filter(e=>nf.test(e)))},onContinue(t){of=t},onPause(t){af=t},hasStore(){return Oo},hasContinue(){return Oo&&Il!==""},openStore(){Oo&&Kr({type:"store"})},offerContinue(){Oo&&Il&&qo&&Kr({type:"store",item:Il})},loadSaved(){return sf},save(t){t.length>fg||(sf=t,Kr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Ll,stats:{...Ll.stats},camera:[...Ll.camera]}),writable:!1,configurable:!1});var dg={exports:{}},Xn={},hg={exports:{}},pg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(W,G){var J=W.length;W.push(G);e:for(;0<J;){var V=J-1>>>1,Z=W[V];if(0<r(Z,G))W[V]=G,W[J]=Z,J=V;else break e}}function n(W){return W.length===0?null:W[0]}function i(W){if(W.length===0)return null;var G=W[0],J=W.pop();if(J!==G){W[0]=J;e:for(var V=0,Z=W.length,ie=Z>>>1;V<ie;){var k=2*(V+1)-1,L=W[k],B=k+1,z=W[B];if(0>r(L,J))B<Z&&0>r(z,L)?(W[V]=z,W[B]=J,V=B):(W[V]=L,W[k]=J,V=k);else if(B<Z&&0>r(z,J))W[V]=z,W[B]=J,V=B;else break e}}return G}function r(W,G){var J=W.sortIndex-G.sortIndex;return J!==0?J:W.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],d=1,p=null,h=3,m=!1,_=!1,E=!1,v=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(W){for(var G=n(c);G!==null;){if(G.callback===null)i(c);else if(G.startTime<=W)i(c),G.sortIndex=G.expirationTime,e(l,G);else break;G=n(c)}}function x(W){if(E=!1,y(W),!_)if(n(l)!==null)_=!0,$(w);else{var G=n(c);G!==null&&C(x,G.startTime-W)}}function w(W,G){_=!1,E&&(E=!1,u(S),S=-1),m=!0;var J=h;try{for(y(G),p=n(l);p!==null&&(!(p.expirationTime>G)||W&&!P());){var V=p.callback;if(typeof V=="function"){p.callback=null,h=p.priorityLevel;var Z=V(p.expirationTime<=G);G=t.unstable_now(),typeof Z=="function"?p.callback=Z:p===n(l)&&i(l),y(G)}else i(l);p=n(l)}if(p!==null)var ie=!0;else{var k=n(c);k!==null&&C(x,k.startTime-G),ie=!1}return ie}finally{p=null,h=J,m=!1}}var M=!1,f=null,S=-1,b=5,R=-1;function P(){return!(t.unstable_now()-R<b)}function D(){if(f!==null){var W=t.unstable_now();R=W;var G=!0;try{G=f(!0,W)}finally{G?X():(M=!1,f=null)}}else M=!1}var X;if(typeof g=="function")X=function(){g(D)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,U=N.port2;N.port1.onmessage=D,X=function(){U.postMessage(null)}}else X=function(){v(D,0)};function $(W){f=W,M||(M=!0,X())}function C(W,G){S=v(function(){W(t.unstable_now())},G)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(W){W.callback=null},t.unstable_continueExecution=function(){_||m||(_=!0,$(w))},t.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<W?Math.floor(1e3/W):5},t.unstable_getCurrentPriorityLevel=function(){return h},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(W){switch(h){case 1:case 2:case 3:var G=3;break;default:G=h}var J=h;h=G;try{return W()}finally{h=J}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(W,G){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var J=h;h=W;try{return G()}finally{h=J}},t.unstable_scheduleCallback=function(W,G,J){var V=t.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?V+J:V):J=V,W){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=J+Z,W={id:d++,callback:G,priorityLevel:W,startTime:J,expirationTime:Z,sortIndex:-1},J>V?(W.sortIndex=J,e(c,W),n(l)===null&&W===n(c)&&(E?(u(S),S=-1):E=!0,C(x,J-V))):(W.sortIndex=Z,e(l,W),_||m||(_=!0,$(w))),W},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(W){var G=h;return function(){var J=h;h=G;try{return W.apply(this,arguments)}finally{h=J}}}})(pg);hg.exports=pg;var Fx=hg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ox=Xo,Wn=Fx;function pe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var mg=new Set,ra={};function hs(t,e){eo(t,e),eo(t+"Capture",e)}function eo(t,e){for(ra[t]=e,t=0;t<e.length;t++)mg.add(e[t])}var nr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),lf=Object.prototype.hasOwnProperty,kx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Tp={},Ap={};function Bx(t){return lf.call(Ap,t)?!0:lf.call(Tp,t)?!1:kx.test(t)?Ap[t]=!0:(Tp[t]=!0,!1)}function zx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Hx(t,e,n,i){if(e===null||typeof e>"u"||zx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function En(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var tn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){tn[t]=new En(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];tn[e]=new En(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){tn[t]=new En(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){tn[t]=new En(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){tn[t]=new En(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){tn[t]=new En(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){tn[t]=new En(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){tn[t]=new En(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){tn[t]=new En(t,5,!1,t.toLowerCase(),null,!1,!1)});var Jd=/[\-:]([a-z])/g;function Qd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Jd,Qd);tn[e]=new En(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Jd,Qd);tn[e]=new En(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Jd,Qd);tn[e]=new En(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){tn[t]=new En(t,1,!1,t.toLowerCase(),null,!1,!1)});tn.xlinkHref=new En("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){tn[t]=new En(t,1,!1,t.toLowerCase(),null,!0,!0)});function jd(t,e,n,i){var r=tn.hasOwnProperty(e)?tn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Hx(e,n,r,i)&&(n=null),i||r===null?Bx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var or=Ox.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ba=Symbol.for("react.element"),Ls=Symbol.for("react.portal"),Is=Symbol.for("react.fragment"),eh=Symbol.for("react.strict_mode"),cf=Symbol.for("react.profiler"),gg=Symbol.for("react.provider"),vg=Symbol.for("react.context"),th=Symbol.for("react.forward_ref"),uf=Symbol.for("react.suspense"),ff=Symbol.for("react.suspense_list"),nh=Symbol.for("react.memo"),mr=Symbol.for("react.lazy"),_g=Symbol.for("react.offscreen"),Rp=Symbol.iterator;function So(t){return t===null||typeof t!="object"?null:(t=Rp&&t[Rp]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Object.assign,eu;function Bo(t){if(eu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);eu=e&&e[1]||""}return`
`+eu+t}var tu=!1;function nu(t,e){if(!t||tu)return"";tu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{tu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Bo(t):""}function Gx(t){switch(t.tag){case 5:return Bo(t.type);case 16:return Bo("Lazy");case 13:return Bo("Suspense");case 19:return Bo("SuspenseList");case 0:case 2:case 15:return t=nu(t.type,!1),t;case 11:return t=nu(t.type.render,!1),t;case 1:return t=nu(t.type,!0),t;default:return""}}function df(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Is:return"Fragment";case Ls:return"Portal";case cf:return"Profiler";case eh:return"StrictMode";case uf:return"Suspense";case ff:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case vg:return(t.displayName||"Context")+".Consumer";case gg:return(t._context.displayName||"Context")+".Provider";case th:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case nh:return e=t.displayName||null,e!==null?e:df(t.type)||"Memo";case mr:e=t._payload,t=t._init;try{return df(t(e))}catch{}}return null}function Vx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return df(e);case 8:return e===eh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ur(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function xg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Wx(t){var e=xg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function za(t){t._valueTracker||(t._valueTracker=Wx(t))}function Sg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=xg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Ql(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function hf(t,e){var n=e.checked;return Ct({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Cp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Ur(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Mg(t,e){e=e.checked,e!=null&&jd(t,"checked",e,!1)}function pf(t,e){Mg(t,e);var n=Ur(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?mf(t,e.type,n):e.hasOwnProperty("defaultValue")&&mf(t,e.type,Ur(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function bp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function mf(t,e,n){(e!=="number"||Ql(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var zo=Array.isArray;function Xs(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Ur(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function gf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(pe(91));return Ct({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Pp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(pe(92));if(zo(n)){if(1<n.length)throw Error(pe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ur(n)}}function yg(t,e){var n=Ur(e.value),i=Ur(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Lp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Eg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function vf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Eg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ha,wg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ha=Ha||document.createElement("div"),Ha.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ha.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function sa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Yo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xx=["Webkit","ms","Moz","O"];Object.keys(Yo).forEach(function(t){Xx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Yo[e]=Yo[t]})});function Tg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Yo.hasOwnProperty(t)&&Yo[t]?(""+e).trim():e+"px"}function Ag(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Tg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var qx=Ct({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _f(t,e){if(e){if(qx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(pe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(pe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(pe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(pe(62))}}function xf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sf=null;function ih(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Mf=null,qs=null,Ys=null;function Ip(t){if(t=La(t)){if(typeof Mf!="function")throw Error(pe(280));var e=t.stateNode;e&&(e=Dc(e),Mf(t.stateNode,t.type,e))}}function Rg(t){qs?Ys?Ys.push(t):Ys=[t]:qs=t}function Cg(){if(qs){var t=qs,e=Ys;if(Ys=qs=null,Ip(t),e)for(t=0;t<e.length;t++)Ip(e[t])}}function bg(t,e){return t(e)}function Pg(){}var iu=!1;function Lg(t,e,n){if(iu)return t(e,n);iu=!0;try{return bg(t,e,n)}finally{iu=!1,(qs!==null||Ys!==null)&&(Pg(),Cg())}}function oa(t,e){var n=t.stateNode;if(n===null)return null;var i=Dc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(pe(231,e,typeof n));return n}var yf=!1;if(nr)try{var Mo={};Object.defineProperty(Mo,"passive",{get:function(){yf=!0}}),window.addEventListener("test",Mo,Mo),window.removeEventListener("test",Mo,Mo)}catch{yf=!1}function Yx(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(d){this.onError(d)}}var $o=!1,jl=null,ec=!1,Ef=null,$x={onError:function(t){$o=!0,jl=t}};function Kx(t,e,n,i,r,s,o,a,l){$o=!1,jl=null,Yx.apply($x,arguments)}function Zx(t,e,n,i,r,s,o,a,l){if(Kx.apply(this,arguments),$o){if($o){var c=jl;$o=!1,jl=null}else throw Error(pe(198));ec||(ec=!0,Ef=c)}}function ps(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Ig(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Np(t){if(ps(t)!==t)throw Error(pe(188))}function Jx(t){var e=t.alternate;if(!e){if(e=ps(t),e===null)throw Error(pe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Np(r),t;if(s===i)return Np(r),e;s=s.sibling}throw Error(pe(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(pe(189))}}if(n.alternate!==i)throw Error(pe(190))}if(n.tag!==3)throw Error(pe(188));return n.stateNode.current===n?t:e}function Ng(t){return t=Jx(t),t!==null?Dg(t):null}function Dg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Dg(t);if(e!==null)return e;t=t.sibling}return null}var Ug=Wn.unstable_scheduleCallback,Dp=Wn.unstable_cancelCallback,Qx=Wn.unstable_shouldYield,jx=Wn.unstable_requestPaint,Nt=Wn.unstable_now,eS=Wn.unstable_getCurrentPriorityLevel,rh=Wn.unstable_ImmediatePriority,Fg=Wn.unstable_UserBlockingPriority,tc=Wn.unstable_NormalPriority,tS=Wn.unstable_LowPriority,Og=Wn.unstable_IdlePriority,Pc=null,Di=null;function nS(t){if(Di&&typeof Di.onCommitFiberRoot=="function")try{Di.onCommitFiberRoot(Pc,t,void 0,(t.current.flags&128)===128)}catch{}}var xi=Math.clz32?Math.clz32:sS,iS=Math.log,rS=Math.LN2;function sS(t){return t>>>=0,t===0?32:31-(iS(t)/rS|0)|0}var Ga=64,Va=4194304;function Ho(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function nc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=Ho(a):(s&=o,s!==0&&(i=Ho(s)))}else o=n&~r,o!==0?i=Ho(o):s!==0&&(i=Ho(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-xi(e),r=1<<n,i|=t[n],e&=~r;return i}function oS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function aS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-xi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=oS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function wf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function kg(){var t=Ga;return Ga<<=1,!(Ga&4194240)&&(Ga=64),t}function ru(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ba(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-xi(e),t[e]=n}function lS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-xi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function sh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-xi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ut=0;function Bg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var zg,oh,Hg,Gg,Vg,Tf=!1,Wa=[],Rr=null,Cr=null,br=null,aa=new Map,la=new Map,_r=[],cS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Up(t,e){switch(t){case"focusin":case"focusout":Rr=null;break;case"dragenter":case"dragleave":Cr=null;break;case"mouseover":case"mouseout":br=null;break;case"pointerover":case"pointerout":aa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(e.pointerId)}}function yo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=La(e),e!==null&&oh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function uS(t,e,n,i,r){switch(e){case"focusin":return Rr=yo(Rr,t,e,n,i,r),!0;case"dragenter":return Cr=yo(Cr,t,e,n,i,r),!0;case"mouseover":return br=yo(br,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return aa.set(s,yo(aa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,la.set(s,yo(la.get(s)||null,t,e,n,i,r)),!0}return!1}function Wg(t){var e=Qr(t.target);if(e!==null){var n=ps(e);if(n!==null){if(e=n.tag,e===13){if(e=Ig(n),e!==null){t.blockedOn=e,Vg(t.priority,function(){Hg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Nl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Af(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Sf=i,n.target.dispatchEvent(i),Sf=null}else return e=La(n),e!==null&&oh(e),t.blockedOn=n,!1;e.shift()}return!0}function Fp(t,e,n){Nl(t)&&n.delete(e)}function fS(){Tf=!1,Rr!==null&&Nl(Rr)&&(Rr=null),Cr!==null&&Nl(Cr)&&(Cr=null),br!==null&&Nl(br)&&(br=null),aa.forEach(Fp),la.forEach(Fp)}function Eo(t,e){t.blockedOn===e&&(t.blockedOn=null,Tf||(Tf=!0,Wn.unstable_scheduleCallback(Wn.unstable_NormalPriority,fS)))}function ca(t){function e(r){return Eo(r,t)}if(0<Wa.length){Eo(Wa[0],t);for(var n=1;n<Wa.length;n++){var i=Wa[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Rr!==null&&Eo(Rr,t),Cr!==null&&Eo(Cr,t),br!==null&&Eo(br,t),aa.forEach(e),la.forEach(e),n=0;n<_r.length;n++)i=_r[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<_r.length&&(n=_r[0],n.blockedOn===null);)Wg(n),n.blockedOn===null&&_r.shift()}var $s=or.ReactCurrentBatchConfig,ic=!0;function dS(t,e,n,i){var r=ut,s=$s.transition;$s.transition=null;try{ut=1,ah(t,e,n,i)}finally{ut=r,$s.transition=s}}function hS(t,e,n,i){var r=ut,s=$s.transition;$s.transition=null;try{ut=4,ah(t,e,n,i)}finally{ut=r,$s.transition=s}}function ah(t,e,n,i){if(ic){var r=Af(t,e,n,i);if(r===null)pu(t,e,i,rc,n),Up(t,i);else if(uS(r,t,e,n,i))i.stopPropagation();else if(Up(t,i),e&4&&-1<cS.indexOf(t)){for(;r!==null;){var s=La(r);if(s!==null&&zg(s),s=Af(t,e,n,i),s===null&&pu(t,e,i,rc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else pu(t,e,i,null,n)}}var rc=null;function Af(t,e,n,i){if(rc=null,t=ih(i),t=Qr(t),t!==null)if(e=ps(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Ig(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return rc=t,null}function Xg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(eS()){case rh:return 1;case Fg:return 4;case tc:case tS:return 16;case Og:return 536870912;default:return 16}default:return 16}}var yr=null,lh=null,Dl=null;function qg(){if(Dl)return Dl;var t,e=lh,n=e.length,i,r="value"in yr?yr.value:yr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Dl=r.slice(t,1<i?1-i:void 0)}function Ul(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xa(){return!0}function Op(){return!1}function qn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xa:Op,this.isPropagationStopped=Op,this}return Ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xa)},persist:function(){},isPersistent:Xa}),e}var po={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ch=qn(po),Pa=Ct({},po,{view:0,detail:0}),pS=qn(Pa),su,ou,wo,Lc=Ct({},Pa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==wo&&(wo&&t.type==="mousemove"?(su=t.screenX-wo.screenX,ou=t.screenY-wo.screenY):ou=su=0,wo=t),su)},movementY:function(t){return"movementY"in t?t.movementY:ou}}),kp=qn(Lc),mS=Ct({},Lc,{dataTransfer:0}),gS=qn(mS),vS=Ct({},Pa,{relatedTarget:0}),au=qn(vS),_S=Ct({},po,{animationName:0,elapsedTime:0,pseudoElement:0}),xS=qn(_S),SS=Ct({},po,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),MS=qn(SS),yS=Ct({},po,{data:0}),Bp=qn(yS),ES={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},TS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function AS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=TS[t])?!!e[t]:!1}function uh(){return AS}var RS=Ct({},Pa,{key:function(t){if(t.key){var e=ES[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ul(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?wS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uh,charCode:function(t){return t.type==="keypress"?Ul(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ul(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),CS=qn(RS),bS=Ct({},Lc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),zp=qn(bS),PS=Ct({},Pa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uh}),LS=qn(PS),IS=Ct({},po,{propertyName:0,elapsedTime:0,pseudoElement:0}),NS=qn(IS),DS=Ct({},Lc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),US=qn(DS),FS=[9,13,27,32],fh=nr&&"CompositionEvent"in window,Ko=null;nr&&"documentMode"in document&&(Ko=document.documentMode);var OS=nr&&"TextEvent"in window&&!Ko,Yg=nr&&(!fh||Ko&&8<Ko&&11>=Ko),Hp=" ",Gp=!1;function $g(t,e){switch(t){case"keyup":return FS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ns=!1;function kS(t,e){switch(t){case"compositionend":return Kg(e);case"keypress":return e.which!==32?null:(Gp=!0,Hp);case"textInput":return t=e.data,t===Hp&&Gp?null:t;default:return null}}function BS(t,e){if(Ns)return t==="compositionend"||!fh&&$g(t,e)?(t=qg(),Dl=lh=yr=null,Ns=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Yg&&e.locale!=="ko"?null:e.data;default:return null}}var zS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!zS[t.type]:e==="textarea"}function Zg(t,e,n,i){Rg(i),e=sc(e,"onChange"),0<e.length&&(n=new ch("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Zo=null,ua=null;function HS(t){av(t,0)}function Ic(t){var e=Fs(t);if(Sg(e))return t}function GS(t,e){if(t==="change")return e}var Jg=!1;if(nr){var lu;if(nr){var cu="oninput"in document;if(!cu){var Wp=document.createElement("div");Wp.setAttribute("oninput","return;"),cu=typeof Wp.oninput=="function"}lu=cu}else lu=!1;Jg=lu&&(!document.documentMode||9<document.documentMode)}function Xp(){Zo&&(Zo.detachEvent("onpropertychange",Qg),ua=Zo=null)}function Qg(t){if(t.propertyName==="value"&&Ic(ua)){var e=[];Zg(e,ua,t,ih(t)),Lg(HS,e)}}function VS(t,e,n){t==="focusin"?(Xp(),Zo=e,ua=n,Zo.attachEvent("onpropertychange",Qg)):t==="focusout"&&Xp()}function WS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ic(ua)}function XS(t,e){if(t==="click")return Ic(e)}function qS(t,e){if(t==="input"||t==="change")return Ic(e)}function YS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var yi=typeof Object.is=="function"?Object.is:YS;function fa(t,e){if(yi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!lf.call(e,r)||!yi(t[r],e[r]))return!1}return!0}function qp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Yp(t,e){var n=qp(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=qp(n)}}function jg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?jg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ev(){for(var t=window,e=Ql();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ql(t.document)}return e}function dh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function $S(t){var e=ev(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&jg(n.ownerDocument.documentElement,n)){if(i!==null&&dh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Yp(n,s);var o=Yp(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var KS=nr&&"documentMode"in document&&11>=document.documentMode,Ds=null,Rf=null,Jo=null,Cf=!1;function $p(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Cf||Ds==null||Ds!==Ql(i)||(i=Ds,"selectionStart"in i&&dh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Jo&&fa(Jo,i)||(Jo=i,i=sc(Rf,"onSelect"),0<i.length&&(e=new ch("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ds)))}function qa(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Us={animationend:qa("Animation","AnimationEnd"),animationiteration:qa("Animation","AnimationIteration"),animationstart:qa("Animation","AnimationStart"),transitionend:qa("Transition","TransitionEnd")},uu={},tv={};nr&&(tv=document.createElement("div").style,"AnimationEvent"in window||(delete Us.animationend.animation,delete Us.animationiteration.animation,delete Us.animationstart.animation),"TransitionEvent"in window||delete Us.transitionend.transition);function Nc(t){if(uu[t])return uu[t];if(!Us[t])return t;var e=Us[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in tv)return uu[t]=e[n];return t}var nv=Nc("animationend"),iv=Nc("animationiteration"),rv=Nc("animationstart"),sv=Nc("transitionend"),ov=new Map,Kp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kr(t,e){ov.set(t,e),hs(e,[t])}for(var fu=0;fu<Kp.length;fu++){var du=Kp[fu],ZS=du.toLowerCase(),JS=du[0].toUpperCase()+du.slice(1);kr(ZS,"on"+JS)}kr(nv,"onAnimationEnd");kr(iv,"onAnimationIteration");kr(rv,"onAnimationStart");kr("dblclick","onDoubleClick");kr("focusin","onFocus");kr("focusout","onBlur");kr(sv,"onTransitionEnd");eo("onMouseEnter",["mouseout","mouseover"]);eo("onMouseLeave",["mouseout","mouseover"]);eo("onPointerEnter",["pointerout","pointerover"]);eo("onPointerLeave",["pointerout","pointerover"]);hs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));hs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));hs("onBeforeInput",["compositionend","keypress","textInput","paste"]);hs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));hs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),QS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Go));function Zp(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Zx(i,e,void 0,t),t.currentTarget=null}function av(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Zp(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Zp(r,a,c),s=l}}}if(ec)throw t=Ef,ec=!1,Ef=null,t}function St(t,e){var n=e[Nf];n===void 0&&(n=e[Nf]=new Set);var i=t+"__bubble";n.has(i)||(lv(e,t,2,!1),n.add(i))}function hu(t,e,n){var i=0;e&&(i|=4),lv(n,t,i,e)}var Ya="_reactListening"+Math.random().toString(36).slice(2);function da(t){if(!t[Ya]){t[Ya]=!0,mg.forEach(function(n){n!=="selectionchange"&&(QS.has(n)||hu(n,!1,t),hu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ya]||(e[Ya]=!0,hu("selectionchange",!1,e))}}function lv(t,e,n,i){switch(Xg(e)){case 1:var r=dS;break;case 4:r=hS;break;default:r=ah}n=r.bind(null,e,n,t),r=void 0,!yf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function pu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=Qr(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Lg(function(){var c=s,d=ih(n),p=[];e:{var h=ov.get(t);if(h!==void 0){var m=ch,_=t;switch(t){case"keypress":if(Ul(n)===0)break e;case"keydown":case"keyup":m=CS;break;case"focusin":_="focus",m=au;break;case"focusout":_="blur",m=au;break;case"beforeblur":case"afterblur":m=au;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=kp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=gS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=LS;break;case nv:case iv:case rv:m=xS;break;case sv:m=NS;break;case"scroll":m=pS;break;case"wheel":m=US;break;case"copy":case"cut":case"paste":m=MS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=zp}var E=(e&4)!==0,v=!E&&t==="scroll",u=E?h!==null?h+"Capture":null:h;E=[];for(var g=c,y;g!==null;){y=g;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,u!==null&&(x=oa(g,u),x!=null&&E.push(ha(g,x,y)))),v)break;g=g.return}0<E.length&&(h=new m(h,_,null,n,d),p.push({event:h,listeners:E}))}}if(!(e&7)){e:{if(h=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",h&&n!==Sf&&(_=n.relatedTarget||n.fromElement)&&(Qr(_)||_[ir]))break e;if((m||h)&&(h=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,m?(_=n.relatedTarget||n.toElement,m=c,_=_?Qr(_):null,_!==null&&(v=ps(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(m=null,_=c),m!==_)){if(E=kp,x="onMouseLeave",u="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(E=zp,x="onPointerLeave",u="onPointerEnter",g="pointer"),v=m==null?h:Fs(m),y=_==null?h:Fs(_),h=new E(x,g+"leave",m,n,d),h.target=v,h.relatedTarget=y,x=null,Qr(d)===c&&(E=new E(u,g+"enter",_,n,d),E.target=y,E.relatedTarget=v,x=E),v=x,m&&_)t:{for(E=m,u=_,g=0,y=E;y;y=gs(y))g++;for(y=0,x=u;x;x=gs(x))y++;for(;0<g-y;)E=gs(E),g--;for(;0<y-g;)u=gs(u),y--;for(;g--;){if(E===u||u!==null&&E===u.alternate)break t;E=gs(E),u=gs(u)}E=null}else E=null;m!==null&&Jp(p,h,m,E,!1),_!==null&&v!==null&&Jp(p,v,_,E,!0)}}e:{if(h=c?Fs(c):window,m=h.nodeName&&h.nodeName.toLowerCase(),m==="select"||m==="input"&&h.type==="file")var w=GS;else if(Vp(h))if(Jg)w=qS;else{w=WS;var M=VS}else(m=h.nodeName)&&m.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(w=XS);if(w&&(w=w(t,c))){Zg(p,w,n,d);break e}M&&M(t,h,c),t==="focusout"&&(M=h._wrapperState)&&M.controlled&&h.type==="number"&&mf(h,"number",h.value)}switch(M=c?Fs(c):window,t){case"focusin":(Vp(M)||M.contentEditable==="true")&&(Ds=M,Rf=c,Jo=null);break;case"focusout":Jo=Rf=Ds=null;break;case"mousedown":Cf=!0;break;case"contextmenu":case"mouseup":case"dragend":Cf=!1,$p(p,n,d);break;case"selectionchange":if(KS)break;case"keydown":case"keyup":$p(p,n,d)}var f;if(fh)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Ns?$g(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Yg&&n.locale!=="ko"&&(Ns||S!=="onCompositionStart"?S==="onCompositionEnd"&&Ns&&(f=qg()):(yr=d,lh="value"in yr?yr.value:yr.textContent,Ns=!0)),M=sc(c,S),0<M.length&&(S=new Bp(S,t,null,n,d),p.push({event:S,listeners:M}),f?S.data=f:(f=Kg(n),f!==null&&(S.data=f)))),(f=OS?kS(t,n):BS(t,n))&&(c=sc(c,"onBeforeInput"),0<c.length&&(d=new Bp("onBeforeInput","beforeinput",null,n,d),p.push({event:d,listeners:c}),d.data=f))}av(p,e)})}function ha(t,e,n){return{instance:t,listener:e,currentTarget:n}}function sc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=oa(t,n),s!=null&&i.unshift(ha(t,s,r)),s=oa(t,e),s!=null&&i.push(ha(t,s,r))),t=t.return}return i}function gs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jp(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=oa(n,s),l!=null&&o.unshift(ha(n,l,a))):r||(l=oa(n,s),l!=null&&o.push(ha(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var jS=/\r\n?/g,eM=/\u0000|\uFFFD/g;function Qp(t){return(typeof t=="string"?t:""+t).replace(jS,`
`).replace(eM,"")}function $a(t,e,n){if(e=Qp(e),Qp(t)!==e&&n)throw Error(pe(425))}function oc(){}var bf=null,Pf=null;function Lf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var If=typeof setTimeout=="function"?setTimeout:void 0,tM=typeof clearTimeout=="function"?clearTimeout:void 0,jp=typeof Promise=="function"?Promise:void 0,nM=typeof queueMicrotask=="function"?queueMicrotask:typeof jp<"u"?function(t){return jp.resolve(null).then(t).catch(iM)}:If;function iM(t){setTimeout(function(){throw t})}function mu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ca(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ca(e)}function Pr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function em(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var mo=Math.random().toString(36).slice(2),Li="__reactFiber$"+mo,pa="__reactProps$"+mo,ir="__reactContainer$"+mo,Nf="__reactEvents$"+mo,rM="__reactListeners$"+mo,sM="__reactHandles$"+mo;function Qr(t){var e=t[Li];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ir]||n[Li]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=em(t);t!==null;){if(n=t[Li])return n;t=em(t)}return e}t=n,n=t.parentNode}return null}function La(t){return t=t[Li]||t[ir],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Fs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(pe(33))}function Dc(t){return t[pa]||null}var Df=[],Os=-1;function Br(t){return{current:t}}function Mt(t){0>Os||(t.current=Df[Os],Df[Os]=null,Os--)}function _t(t,e){Os++,Df[Os]=t.current,t.current=e}var Fr={},hn=Br(Fr),Cn=Br(!1),rs=Fr;function to(t,e){var n=t.type.contextTypes;if(!n)return Fr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function bn(t){return t=t.childContextTypes,t!=null}function ac(){Mt(Cn),Mt(hn)}function tm(t,e,n){if(hn.current!==Fr)throw Error(pe(168));_t(hn,e),_t(Cn,n)}function cv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(pe(108,Vx(t)||"Unknown",r));return Ct({},n,i)}function lc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Fr,rs=hn.current,_t(hn,t),_t(Cn,Cn.current),!0}function nm(t,e,n){var i=t.stateNode;if(!i)throw Error(pe(169));n?(t=cv(t,e,rs),i.__reactInternalMemoizedMergedChildContext=t,Mt(Cn),Mt(hn),_t(hn,t)):Mt(Cn),_t(Cn,n)}var $i=null,Uc=!1,gu=!1;function uv(t){$i===null?$i=[t]:$i.push(t)}function oM(t){Uc=!0,uv(t)}function zr(){if(!gu&&$i!==null){gu=!0;var t=0,e=ut;try{var n=$i;for(ut=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}$i=null,Uc=!1}catch(r){throw $i!==null&&($i=$i.slice(t+1)),Ug(rh,zr),r}finally{ut=e,gu=!1}}return null}var ks=[],Bs=0,cc=null,uc=0,Qn=[],jn=0,ss=null,Ki=1,Zi="";function Zr(t,e){ks[Bs++]=uc,ks[Bs++]=cc,cc=t,uc=e}function fv(t,e,n){Qn[jn++]=Ki,Qn[jn++]=Zi,Qn[jn++]=ss,ss=t;var i=Ki;t=Zi;var r=32-xi(i)-1;i&=~(1<<r),n+=1;var s=32-xi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Ki=1<<32-xi(e)+r|n<<r|i,Zi=s+t}else Ki=1<<s|n<<r|i,Zi=t}function hh(t){t.return!==null&&(Zr(t,1),fv(t,1,0))}function ph(t){for(;t===cc;)cc=ks[--Bs],ks[Bs]=null,uc=ks[--Bs],ks[Bs]=null;for(;t===ss;)ss=Qn[--jn],Qn[jn]=null,Zi=Qn[--jn],Qn[jn]=null,Ki=Qn[--jn],Qn[jn]=null}var Vn=null,Gn=null,Et=!1,hi=null;function dv(t,e){var n=ei(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function im(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Vn=t,Gn=Pr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Vn=t,Gn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ss!==null?{id:Ki,overflow:Zi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ei(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Vn=t,Gn=null,!0):!1;default:return!1}}function Uf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ff(t){if(Et){var e=Gn;if(e){var n=e;if(!im(t,e)){if(Uf(t))throw Error(pe(418));e=Pr(n.nextSibling);var i=Vn;e&&im(t,e)?dv(i,n):(t.flags=t.flags&-4097|2,Et=!1,Vn=t)}}else{if(Uf(t))throw Error(pe(418));t.flags=t.flags&-4097|2,Et=!1,Vn=t}}}function rm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Vn=t}function Ka(t){if(t!==Vn)return!1;if(!Et)return rm(t),Et=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Lf(t.type,t.memoizedProps)),e&&(e=Gn)){if(Uf(t))throw hv(),Error(pe(418));for(;e;)dv(t,e),e=Pr(e.nextSibling)}if(rm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(pe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Gn=Pr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Gn=null}}else Gn=Vn?Pr(t.stateNode.nextSibling):null;return!0}function hv(){for(var t=Gn;t;)t=Pr(t.nextSibling)}function no(){Gn=Vn=null,Et=!1}function mh(t){hi===null?hi=[t]:hi.push(t)}var aM=or.ReactCurrentBatchConfig;function To(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(pe(309));var i=n.stateNode}if(!i)throw Error(pe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(pe(284));if(!n._owner)throw Error(pe(290,t))}return t}function Za(t,e){throw t=Object.prototype.toString.call(e),Error(pe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function sm(t){var e=t._init;return e(t._payload)}function pv(t){function e(u,g){if(t){var y=u.deletions;y===null?(u.deletions=[g],u.flags|=16):y.push(g)}}function n(u,g){if(!t)return null;for(;g!==null;)e(u,g),g=g.sibling;return null}function i(u,g){for(u=new Map;g!==null;)g.key!==null?u.set(g.key,g):u.set(g.index,g),g=g.sibling;return u}function r(u,g){return u=Dr(u,g),u.index=0,u.sibling=null,u}function s(u,g,y){return u.index=y,t?(y=u.alternate,y!==null?(y=y.index,y<g?(u.flags|=2,g):y):(u.flags|=2,g)):(u.flags|=1048576,g)}function o(u){return t&&u.alternate===null&&(u.flags|=2),u}function a(u,g,y,x){return g===null||g.tag!==6?(g=Eu(y,u.mode,x),g.return=u,g):(g=r(g,y),g.return=u,g)}function l(u,g,y,x){var w=y.type;return w===Is?d(u,g,y.props.children,x,y.key):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===mr&&sm(w)===g.type)?(x=r(g,y.props),x.ref=To(u,g,y),x.return=u,x):(x=Gl(y.type,y.key,y.props,null,u.mode,x),x.ref=To(u,g,y),x.return=u,x)}function c(u,g,y,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=wu(y,u.mode,x),g.return=u,g):(g=r(g,y.children||[]),g.return=u,g)}function d(u,g,y,x,w){return g===null||g.tag!==7?(g=ns(y,u.mode,x,w),g.return=u,g):(g=r(g,y),g.return=u,g)}function p(u,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Eu(""+g,u.mode,y),g.return=u,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ba:return y=Gl(g.type,g.key,g.props,null,u.mode,y),y.ref=To(u,null,g),y.return=u,y;case Ls:return g=wu(g,u.mode,y),g.return=u,g;case mr:var x=g._init;return p(u,x(g._payload),y)}if(zo(g)||So(g))return g=ns(g,u.mode,y,null),g.return=u,g;Za(u,g)}return null}function h(u,g,y,x){var w=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return w!==null?null:a(u,g,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ba:return y.key===w?l(u,g,y,x):null;case Ls:return y.key===w?c(u,g,y,x):null;case mr:return w=y._init,h(u,g,w(y._payload),x)}if(zo(y)||So(y))return w!==null?null:d(u,g,y,x,null);Za(u,y)}return null}function m(u,g,y,x,w){if(typeof x=="string"&&x!==""||typeof x=="number")return u=u.get(y)||null,a(g,u,""+x,w);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ba:return u=u.get(x.key===null?y:x.key)||null,l(g,u,x,w);case Ls:return u=u.get(x.key===null?y:x.key)||null,c(g,u,x,w);case mr:var M=x._init;return m(u,g,y,M(x._payload),w)}if(zo(x)||So(x))return u=u.get(y)||null,d(g,u,x,w,null);Za(g,x)}return null}function _(u,g,y,x){for(var w=null,M=null,f=g,S=g=0,b=null;f!==null&&S<y.length;S++){f.index>S?(b=f,f=null):b=f.sibling;var R=h(u,f,y[S],x);if(R===null){f===null&&(f=b);break}t&&f&&R.alternate===null&&e(u,f),g=s(R,g,S),M===null?w=R:M.sibling=R,M=R,f=b}if(S===y.length)return n(u,f),Et&&Zr(u,S),w;if(f===null){for(;S<y.length;S++)f=p(u,y[S],x),f!==null&&(g=s(f,g,S),M===null?w=f:M.sibling=f,M=f);return Et&&Zr(u,S),w}for(f=i(u,f);S<y.length;S++)b=m(f,u,S,y[S],x),b!==null&&(t&&b.alternate!==null&&f.delete(b.key===null?S:b.key),g=s(b,g,S),M===null?w=b:M.sibling=b,M=b);return t&&f.forEach(function(P){return e(u,P)}),Et&&Zr(u,S),w}function E(u,g,y,x){var w=So(y);if(typeof w!="function")throw Error(pe(150));if(y=w.call(y),y==null)throw Error(pe(151));for(var M=w=null,f=g,S=g=0,b=null,R=y.next();f!==null&&!R.done;S++,R=y.next()){f.index>S?(b=f,f=null):b=f.sibling;var P=h(u,f,R.value,x);if(P===null){f===null&&(f=b);break}t&&f&&P.alternate===null&&e(u,f),g=s(P,g,S),M===null?w=P:M.sibling=P,M=P,f=b}if(R.done)return n(u,f),Et&&Zr(u,S),w;if(f===null){for(;!R.done;S++,R=y.next())R=p(u,R.value,x),R!==null&&(g=s(R,g,S),M===null?w=R:M.sibling=R,M=R);return Et&&Zr(u,S),w}for(f=i(u,f);!R.done;S++,R=y.next())R=m(f,u,S,R.value,x),R!==null&&(t&&R.alternate!==null&&f.delete(R.key===null?S:R.key),g=s(R,g,S),M===null?w=R:M.sibling=R,M=R);return t&&f.forEach(function(D){return e(u,D)}),Et&&Zr(u,S),w}function v(u,g,y,x){if(typeof y=="object"&&y!==null&&y.type===Is&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Ba:e:{for(var w=y.key,M=g;M!==null;){if(M.key===w){if(w=y.type,w===Is){if(M.tag===7){n(u,M.sibling),g=r(M,y.props.children),g.return=u,u=g;break e}}else if(M.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===mr&&sm(w)===M.type){n(u,M.sibling),g=r(M,y.props),g.ref=To(u,M,y),g.return=u,u=g;break e}n(u,M);break}else e(u,M);M=M.sibling}y.type===Is?(g=ns(y.props.children,u.mode,x,y.key),g.return=u,u=g):(x=Gl(y.type,y.key,y.props,null,u.mode,x),x.ref=To(u,g,y),x.return=u,u=x)}return o(u);case Ls:e:{for(M=y.key;g!==null;){if(g.key===M)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){n(u,g.sibling),g=r(g,y.children||[]),g.return=u,u=g;break e}else{n(u,g);break}else e(u,g);g=g.sibling}g=wu(y,u.mode,x),g.return=u,u=g}return o(u);case mr:return M=y._init,v(u,g,M(y._payload),x)}if(zo(y))return _(u,g,y,x);if(So(y))return E(u,g,y,x);Za(u,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(n(u,g.sibling),g=r(g,y),g.return=u,u=g):(n(u,g),g=Eu(y,u.mode,x),g.return=u,u=g),o(u)):n(u,g)}return v}var io=pv(!0),mv=pv(!1),fc=Br(null),dc=null,zs=null,gh=null;function vh(){gh=zs=dc=null}function _h(t){var e=fc.current;Mt(fc),t._currentValue=e}function Of(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function Ks(t,e){dc=t,gh=zs=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(An=!0),t.firstContext=null)}function ni(t){var e=t._currentValue;if(gh!==t)if(t={context:t,memoizedValue:e,next:null},zs===null){if(dc===null)throw Error(pe(308));zs=t,dc.dependencies={lanes:0,firstContext:t}}else zs=zs.next=t;return e}var jr=null;function xh(t){jr===null?jr=[t]:jr.push(t)}function gv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,xh(e)):(n.next=r.next,r.next=n),e.interleaved=n,rr(t,i)}function rr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var gr=!1;function Sh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Qi(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Lr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,st&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,rr(t,n)}return r=i.interleaved,r===null?(e.next=e,xh(i)):(e.next=r.next,r.next=e),i.interleaved=e,rr(t,n)}function Fl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,sh(t,n)}}function om(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function hc(t,e,n,i){var r=t.updateQueue;gr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var d=t.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==o&&(a===null?d.firstBaseUpdate=c:a.next=c,d.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;o=0,d=c=l=null,a=s;do{var h=a.lane,m=a.eventTime;if((i&h)===h){d!==null&&(d=d.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,E=a;switch(h=e,m=n,E.tag){case 1:if(_=E.payload,typeof _=="function"){p=_.call(m,p,h);break e}p=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=E.payload,h=typeof _=="function"?_.call(m,p,h):_,h==null)break e;p=Ct({},p,h);break e;case 2:gr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else m={eventTime:m,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(c=d=m,l=p):d=d.next=m,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(d===null&&(l=p),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);as|=o,t.lanes=o,t.memoizedState=p}}function am(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(pe(191,r));r.call(i)}}}var Ia={},Ui=Br(Ia),ma=Br(Ia),ga=Br(Ia);function es(t){if(t===Ia)throw Error(pe(174));return t}function Mh(t,e){switch(_t(ga,e),_t(ma,t),_t(Ui,Ia),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:vf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=vf(e,t)}Mt(Ui),_t(Ui,e)}function ro(){Mt(Ui),Mt(ma),Mt(ga)}function _v(t){es(ga.current);var e=es(Ui.current),n=vf(e,t.type);e!==n&&(_t(ma,t),_t(Ui,n))}function yh(t){ma.current===t&&(Mt(Ui),Mt(ma))}var Tt=Br(0);function pc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var vu=[];function Eh(){for(var t=0;t<vu.length;t++)vu[t]._workInProgressVersionPrimary=null;vu.length=0}var Ol=or.ReactCurrentDispatcher,_u=or.ReactCurrentBatchConfig,os=0,Rt=null,zt=null,Yt=null,mc=!1,Qo=!1,va=0,lM=0;function an(){throw Error(pe(321))}function wh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!yi(t[n],e[n]))return!1;return!0}function Th(t,e,n,i,r,s){if(os=s,Rt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ol.current=t===null||t.memoizedState===null?dM:hM,t=n(i,r),Qo){s=0;do{if(Qo=!1,va=0,25<=s)throw Error(pe(301));s+=1,Yt=zt=null,e.updateQueue=null,Ol.current=pM,t=n(i,r)}while(Qo)}if(Ol.current=gc,e=zt!==null&&zt.next!==null,os=0,Yt=zt=Rt=null,mc=!1,e)throw Error(pe(300));return t}function Ah(){var t=va!==0;return va=0,t}function Ri(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Yt===null?Rt.memoizedState=Yt=t:Yt=Yt.next=t,Yt}function ii(){if(zt===null){var t=Rt.alternate;t=t!==null?t.memoizedState:null}else t=zt.next;var e=Yt===null?Rt.memoizedState:Yt.next;if(e!==null)Yt=e,zt=t;else{if(t===null)throw Error(pe(310));zt=t,t={memoizedState:zt.memoizedState,baseState:zt.baseState,baseQueue:zt.baseQueue,queue:zt.queue,next:null},Yt===null?Rt.memoizedState=Yt=t:Yt=Yt.next=t}return Yt}function _a(t,e){return typeof e=="function"?e(t):e}function xu(t){var e=ii(),n=e.queue;if(n===null)throw Error(pe(311));n.lastRenderedReducer=t;var i=zt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var d=c.lane;if((os&d)===d)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var p={lane:d,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=p,o=i):l=l.next=p,Rt.lanes|=d,as|=d}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,yi(i,e.memoizedState)||(An=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Rt.lanes|=s,as|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Su(t){var e=ii(),n=e.queue;if(n===null)throw Error(pe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);yi(s,e.memoizedState)||(An=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function xv(){}function Sv(t,e){var n=Rt,i=ii(),r=e(),s=!yi(i.memoizedState,r);if(s&&(i.memoizedState=r,An=!0),i=i.queue,Rh(Ev.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Yt!==null&&Yt.memoizedState.tag&1){if(n.flags|=2048,xa(9,yv.bind(null,n,i,r,e),void 0,null),$t===null)throw Error(pe(349));os&30||Mv(n,e,r)}return r}function Mv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Rt.updateQueue,e===null?(e={lastEffect:null,stores:null},Rt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function yv(t,e,n,i){e.value=n,e.getSnapshot=i,wv(e)&&Tv(t)}function Ev(t,e,n){return n(function(){wv(e)&&Tv(t)})}function wv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!yi(t,n)}catch{return!0}}function Tv(t){var e=rr(t,1);e!==null&&Si(e,t,1,-1)}function lm(t){var e=Ri();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:_a,lastRenderedState:t},e.queue=t,t=t.dispatch=fM.bind(null,Rt,t),[e.memoizedState,t]}function xa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Rt.updateQueue,e===null?(e={lastEffect:null,stores:null},Rt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Av(){return ii().memoizedState}function kl(t,e,n,i){var r=Ri();Rt.flags|=t,r.memoizedState=xa(1|e,n,void 0,i===void 0?null:i)}function Fc(t,e,n,i){var r=ii();i=i===void 0?null:i;var s=void 0;if(zt!==null){var o=zt.memoizedState;if(s=o.destroy,i!==null&&wh(i,o.deps)){r.memoizedState=xa(e,n,s,i);return}}Rt.flags|=t,r.memoizedState=xa(1|e,n,s,i)}function cm(t,e){return kl(8390656,8,t,e)}function Rh(t,e){return Fc(2048,8,t,e)}function Rv(t,e){return Fc(4,2,t,e)}function Cv(t,e){return Fc(4,4,t,e)}function bv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Pv(t,e,n){return n=n!=null?n.concat([t]):null,Fc(4,4,bv.bind(null,e,t),n)}function Ch(){}function Lv(t,e){var n=ii();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&wh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Iv(t,e){var n=ii();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&wh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Nv(t,e,n){return os&21?(yi(n,e)||(n=kg(),Rt.lanes|=n,as|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,An=!0),t.memoizedState=n)}function cM(t,e){var n=ut;ut=n!==0&&4>n?n:4,t(!0);var i=_u.transition;_u.transition={};try{t(!1),e()}finally{ut=n,_u.transition=i}}function Dv(){return ii().memoizedState}function uM(t,e,n){var i=Nr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Uv(t))Fv(e,n);else if(n=gv(t,e,n,i),n!==null){var r=Mn();Si(n,t,i,r),Ov(n,e,i)}}function fM(t,e,n){var i=Nr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Uv(t))Fv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,yi(a,o)){var l=e.interleaved;l===null?(r.next=r,xh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=gv(t,e,r,i),n!==null&&(r=Mn(),Si(n,t,i,r),Ov(n,e,i))}}function Uv(t){var e=t.alternate;return t===Rt||e!==null&&e===Rt}function Fv(t,e){Qo=mc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Ov(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,sh(t,n)}}var gc={readContext:ni,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useInsertionEffect:an,useLayoutEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useMutableSource:an,useSyncExternalStore:an,useId:an,unstable_isNewReconciler:!1},dM={readContext:ni,useCallback:function(t,e){return Ri().memoizedState=[t,e===void 0?null:e],t},useContext:ni,useEffect:cm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,kl(4194308,4,bv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return kl(4194308,4,t,e)},useInsertionEffect:function(t,e){return kl(4,2,t,e)},useMemo:function(t,e){var n=Ri();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ri();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=uM.bind(null,Rt,t),[i.memoizedState,t]},useRef:function(t){var e=Ri();return t={current:t},e.memoizedState=t},useState:lm,useDebugValue:Ch,useDeferredValue:function(t){return Ri().memoizedState=t},useTransition:function(){var t=lm(!1),e=t[0];return t=cM.bind(null,t[1]),Ri().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Rt,r=Ri();if(Et){if(n===void 0)throw Error(pe(407));n=n()}else{if(n=e(),$t===null)throw Error(pe(349));os&30||Mv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,cm(Ev.bind(null,i,s,t),[t]),i.flags|=2048,xa(9,yv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Ri(),e=$t.identifierPrefix;if(Et){var n=Zi,i=Ki;n=(i&~(1<<32-xi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=va++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=lM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},hM={readContext:ni,useCallback:Lv,useContext:ni,useEffect:Rh,useImperativeHandle:Pv,useInsertionEffect:Rv,useLayoutEffect:Cv,useMemo:Iv,useReducer:xu,useRef:Av,useState:function(){return xu(_a)},useDebugValue:Ch,useDeferredValue:function(t){var e=ii();return Nv(e,zt.memoizedState,t)},useTransition:function(){var t=xu(_a)[0],e=ii().memoizedState;return[t,e]},useMutableSource:xv,useSyncExternalStore:Sv,useId:Dv,unstable_isNewReconciler:!1},pM={readContext:ni,useCallback:Lv,useContext:ni,useEffect:Rh,useImperativeHandle:Pv,useInsertionEffect:Rv,useLayoutEffect:Cv,useMemo:Iv,useReducer:Su,useRef:Av,useState:function(){return Su(_a)},useDebugValue:Ch,useDeferredValue:function(t){var e=ii();return zt===null?e.memoizedState=t:Nv(e,zt.memoizedState,t)},useTransition:function(){var t=Su(_a)[0],e=ii().memoizedState;return[t,e]},useMutableSource:xv,useSyncExternalStore:Sv,useId:Dv,unstable_isNewReconciler:!1};function fi(t,e){if(t&&t.defaultProps){e=Ct({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function kf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Oc={isMounted:function(t){return(t=t._reactInternals)?ps(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Mn(),r=Nr(t),s=Qi(i,r);s.payload=e,n!=null&&(s.callback=n),e=Lr(t,s,r),e!==null&&(Si(e,t,r,i),Fl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Mn(),r=Nr(t),s=Qi(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Lr(t,s,r),e!==null&&(Si(e,t,r,i),Fl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Mn(),i=Nr(t),r=Qi(n,i);r.tag=2,e!=null&&(r.callback=e),e=Lr(t,r,i),e!==null&&(Si(e,t,i,n),Fl(e,t,i))}};function um(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!fa(n,i)||!fa(r,s):!0}function kv(t,e,n){var i=!1,r=Fr,s=e.contextType;return typeof s=="object"&&s!==null?s=ni(s):(r=bn(e)?rs:hn.current,i=e.contextTypes,s=(i=i!=null)?to(t,r):Fr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Oc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function fm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Oc.enqueueReplaceState(e,e.state,null)}function Bf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Sh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=ni(s):(s=bn(e)?rs:hn.current,r.context=to(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(kf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Oc.enqueueReplaceState(r,r.state,null),hc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function so(t,e){try{var n="",i=e;do n+=Gx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Mu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function zf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var mM=typeof WeakMap=="function"?WeakMap:Map;function Bv(t,e,n){n=Qi(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){_c||(_c=!0,Zf=i),zf(t,e)},n}function zv(t,e,n){n=Qi(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){zf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){zf(t,e),typeof i!="function"&&(Ir===null?Ir=new Set([this]):Ir.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function dm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new mM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=bM.bind(null,t,e,n),e.then(t,t))}function hm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function pm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Qi(-1,1),e.tag=2,Lr(n,e,1))),n.lanes|=1),t)}var gM=or.ReactCurrentOwner,An=!1;function Sn(t,e,n,i){e.child=t===null?mv(e,null,n,i):io(e,t.child,n,i)}function mm(t,e,n,i,r){n=n.render;var s=e.ref;return Ks(e,r),i=Th(t,e,n,i,s,r),n=Ah(),t!==null&&!An?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,sr(t,e,r)):(Et&&n&&hh(e),e.flags|=1,Sn(t,e,i,r),e.child)}function gm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Fh(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Hv(t,e,s,i,r)):(t=Gl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:fa,n(o,i)&&t.ref===e.ref)return sr(t,e,r)}return e.flags|=1,t=Dr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Hv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(fa(s,i)&&t.ref===e.ref)if(An=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(An=!0);else return e.lanes=t.lanes,sr(t,e,r)}return Hf(t,e,n,i,r)}function Gv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},_t(Gs,On),On|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,_t(Gs,On),On|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,_t(Gs,On),On|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,_t(Gs,On),On|=i;return Sn(t,e,r,n),e.child}function Vv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Hf(t,e,n,i,r){var s=bn(n)?rs:hn.current;return s=to(e,s),Ks(e,r),n=Th(t,e,n,i,s,r),i=Ah(),t!==null&&!An?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,sr(t,e,r)):(Et&&i&&hh(e),e.flags|=1,Sn(t,e,n,r),e.child)}function vm(t,e,n,i,r){if(bn(n)){var s=!0;lc(e)}else s=!1;if(Ks(e,r),e.stateNode===null)Bl(t,e),kv(e,n,i),Bf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=ni(c):(c=bn(n)?rs:hn.current,c=to(e,c));var d=n.getDerivedStateFromProps,p=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&fm(e,o,i,c),gr=!1;var h=e.memoizedState;o.state=h,hc(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Cn.current||gr?(typeof d=="function"&&(kf(e,n,d,i),l=e.memoizedState),(a=gr||um(e,n,a,i,h,l,c))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,vv(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:fi(e.type,a),o.props=c,p=e.pendingProps,h=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=ni(l):(l=bn(n)?rs:hn.current,l=to(e,l));var m=n.getDerivedStateFromProps;(d=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||h!==l)&&fm(e,o,i,l),gr=!1,h=e.memoizedState,o.state=h,hc(e,i,o,r);var _=e.memoizedState;a!==p||h!==_||Cn.current||gr?(typeof m=="function"&&(kf(e,n,m,i),_=e.memoizedState),(c=gr||um(e,n,c,i,h,_,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return Gf(t,e,n,i,s,r)}function Gf(t,e,n,i,r,s){Vv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&nm(e,n,!1),sr(t,e,s);i=e.stateNode,gM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=io(e,t.child,null,s),e.child=io(e,null,a,s)):Sn(t,e,a,s),e.memoizedState=i.state,r&&nm(e,n,!0),e.child}function Wv(t){var e=t.stateNode;e.pendingContext?tm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&tm(t,e.context,!1),Mh(t,e.containerInfo)}function _m(t,e,n,i,r){return no(),mh(r),e.flags|=256,Sn(t,e,n,i),e.child}var Vf={dehydrated:null,treeContext:null,retryLane:0};function Wf(t){return{baseLanes:t,cachePool:null,transitions:null}}function Xv(t,e,n){var i=e.pendingProps,r=Tt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),_t(Tt,r&1),t===null)return Ff(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=zc(o,i,0,null),t=ns(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Wf(n),e.memoizedState=Vf,t):bh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return vM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Dr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Dr(a,s):(s=ns(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?Wf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=Vf,i}return s=t.child,t=s.sibling,i=Dr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function bh(t,e){return e=zc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ja(t,e,n,i){return i!==null&&mh(i),io(e,t.child,null,n),t=bh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function vM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Mu(Error(pe(422))),Ja(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=zc({mode:"visible",children:i.children},r,0,null),s=ns(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&io(e,t.child,null,o),e.child.memoizedState=Wf(o),e.memoizedState=Vf,s);if(!(e.mode&1))return Ja(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(pe(419)),i=Mu(s,i,void 0),Ja(t,e,o,i)}if(a=(o&t.childLanes)!==0,An||a){if(i=$t,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,rr(t,r),Si(i,t,r,-1))}return Uh(),i=Mu(Error(pe(421))),Ja(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=PM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Gn=Pr(r.nextSibling),Vn=e,Et=!0,hi=null,t!==null&&(Qn[jn++]=Ki,Qn[jn++]=Zi,Qn[jn++]=ss,Ki=t.id,Zi=t.overflow,ss=e),e=bh(e,i.children),e.flags|=4096,e)}function xm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Of(t.return,e,n)}function yu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function qv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Sn(t,e,i.children,n),i=Tt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&xm(t,n,e);else if(t.tag===19)xm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(_t(Tt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&pc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),yu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&pc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}yu(e,!0,n,null,s);break;case"together":yu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Bl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function sr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),as|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(pe(153));if(e.child!==null){for(t=e.child,n=Dr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Dr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function _M(t,e,n){switch(e.tag){case 3:Wv(e),no();break;case 5:_v(e);break;case 1:bn(e.type)&&lc(e);break;case 4:Mh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;_t(fc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(_t(Tt,Tt.current&1),e.flags|=128,null):n&e.child.childLanes?Xv(t,e,n):(_t(Tt,Tt.current&1),t=sr(t,e,n),t!==null?t.sibling:null);_t(Tt,Tt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return qv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),_t(Tt,Tt.current),i)break;return null;case 22:case 23:return e.lanes=0,Gv(t,e,n)}return sr(t,e,n)}var Yv,Xf,$v,Kv;Yv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Xf=function(){};$v=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,es(Ui.current);var s=null;switch(n){case"input":r=hf(t,r),i=hf(t,i),s=[];break;case"select":r=Ct({},r,{value:void 0}),i=Ct({},i,{value:void 0}),s=[];break;case"textarea":r=gf(t,r),i=gf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=oc)}_f(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(ra.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(ra.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&St("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Kv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ao(t,e){if(!Et)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function ln(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function xM(t,e,n){var i=e.pendingProps;switch(ph(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ln(e),null;case 1:return bn(e.type)&&ac(),ln(e),null;case 3:return i=e.stateNode,ro(),Mt(Cn),Mt(hn),Eh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Ka(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,hi!==null&&(jf(hi),hi=null))),Xf(t,e),ln(e),null;case 5:yh(e);var r=es(ga.current);if(n=e.type,t!==null&&e.stateNode!=null)$v(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(pe(166));return ln(e),null}if(t=es(Ui.current),Ka(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Li]=e,i[pa]=s,t=(e.mode&1)!==0,n){case"dialog":St("cancel",i),St("close",i);break;case"iframe":case"object":case"embed":St("load",i);break;case"video":case"audio":for(r=0;r<Go.length;r++)St(Go[r],i);break;case"source":St("error",i);break;case"img":case"image":case"link":St("error",i),St("load",i);break;case"details":St("toggle",i);break;case"input":Cp(i,s),St("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},St("invalid",i);break;case"textarea":Pp(i,s),St("invalid",i)}_f(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&$a(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&$a(i.textContent,a,t),r=["children",""+a]):ra.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&St("scroll",i)}switch(n){case"input":za(i),bp(i,s,!0);break;case"textarea":za(i),Lp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=oc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Eg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Li]=e,t[pa]=i,Yv(t,e,!1,!1),e.stateNode=t;e:{switch(o=xf(n,i),n){case"dialog":St("cancel",t),St("close",t),r=i;break;case"iframe":case"object":case"embed":St("load",t),r=i;break;case"video":case"audio":for(r=0;r<Go.length;r++)St(Go[r],t);r=i;break;case"source":St("error",t),r=i;break;case"img":case"image":case"link":St("error",t),St("load",t),r=i;break;case"details":St("toggle",t),r=i;break;case"input":Cp(t,i),r=hf(t,i),St("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ct({},i,{value:void 0}),St("invalid",t);break;case"textarea":Pp(t,i),r=gf(t,i),St("invalid",t);break;default:r=i}_f(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Ag(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&wg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&sa(t,l):typeof l=="number"&&sa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ra.hasOwnProperty(s)?l!=null&&s==="onScroll"&&St("scroll",t):l!=null&&jd(t,s,l,o))}switch(n){case"input":za(t),bp(t,i,!1);break;case"textarea":za(t),Lp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Ur(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Xs(t,!!i.multiple,s,!1):i.defaultValue!=null&&Xs(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=oc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ln(e),null;case 6:if(t&&e.stateNode!=null)Kv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(pe(166));if(n=es(ga.current),es(Ui.current),Ka(e)){if(i=e.stateNode,n=e.memoizedProps,i[Li]=e,(s=i.nodeValue!==n)&&(t=Vn,t!==null))switch(t.tag){case 3:$a(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&$a(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Li]=e,e.stateNode=i}return ln(e),null;case 13:if(Mt(Tt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Et&&Gn!==null&&e.mode&1&&!(e.flags&128))hv(),no(),e.flags|=98560,s=!1;else if(s=Ka(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(pe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(pe(317));s[Li]=e}else no(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ln(e),s=!1}else hi!==null&&(jf(hi),hi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Tt.current&1?Ht===0&&(Ht=3):Uh())),e.updateQueue!==null&&(e.flags|=4),ln(e),null);case 4:return ro(),Xf(t,e),t===null&&da(e.stateNode.containerInfo),ln(e),null;case 10:return _h(e.type._context),ln(e),null;case 17:return bn(e.type)&&ac(),ln(e),null;case 19:if(Mt(Tt),s=e.memoizedState,s===null)return ln(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Ao(s,!1);else{if(Ht!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=pc(t),o!==null){for(e.flags|=128,Ao(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return _t(Tt,Tt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Nt()>oo&&(e.flags|=128,i=!0,Ao(s,!1),e.lanes=4194304)}else{if(!i)if(t=pc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ao(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Et)return ln(e),null}else 2*Nt()-s.renderingStartTime>oo&&n!==1073741824&&(e.flags|=128,i=!0,Ao(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Nt(),e.sibling=null,n=Tt.current,_t(Tt,i?n&1|2:n&1),e):(ln(e),null);case 22:case 23:return Dh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?On&1073741824&&(ln(e),e.subtreeFlags&6&&(e.flags|=8192)):ln(e),null;case 24:return null;case 25:return null}throw Error(pe(156,e.tag))}function SM(t,e){switch(ph(e),e.tag){case 1:return bn(e.type)&&ac(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ro(),Mt(Cn),Mt(hn),Eh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return yh(e),null;case 13:if(Mt(Tt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(pe(340));no()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Mt(Tt),null;case 4:return ro(),null;case 10:return _h(e.type._context),null;case 22:case 23:return Dh(),null;case 24:return null;default:return null}}var Qa=!1,fn=!1,MM=typeof WeakSet=="function"?WeakSet:Set,be=null;function Hs(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Lt(t,e,i)}else n.current=null}function qf(t,e,n){try{n()}catch(i){Lt(t,e,i)}}var Sm=!1;function yM(t,e){if(bf=ic,t=ev(),dh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,d=0,p=t,h=null;t:for(;;){for(var m;p!==n||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(l=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(m=p.firstChild)!==null;)h=p,p=m;for(;;){if(p===t)break t;if(h===n&&++c===r&&(a=o),h===s&&++d===i&&(l=o),(m=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Pf={focusedElem:t,selectionRange:n},ic=!1,be=e;be!==null;)if(e=be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,be=t;else for(;be!==null;){e=be;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var E=_.memoizedProps,v=_.memoizedState,u=e.stateNode,g=u.getSnapshotBeforeUpdate(e.elementType===e.type?E:fi(e.type,E),v);u.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(pe(163))}}catch(x){Lt(e,e.return,x)}if(t=e.sibling,t!==null){t.return=e.return,be=t;break}be=e.return}return _=Sm,Sm=!1,_}function jo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&qf(e,n,s)}r=r.next}while(r!==i)}}function kc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Yf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Zv(t){var e=t.alternate;e!==null&&(t.alternate=null,Zv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Li],delete e[pa],delete e[Nf],delete e[rM],delete e[sM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Jv(t){return t.tag===5||t.tag===3||t.tag===4}function Mm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Jv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function $f(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=oc));else if(i!==4&&(t=t.child,t!==null))for($f(t,e,n),t=t.sibling;t!==null;)$f(t,e,n),t=t.sibling}function Kf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Kf(t,e,n),t=t.sibling;t!==null;)Kf(t,e,n),t=t.sibling}var Qt=null,di=!1;function lr(t,e,n){for(n=n.child;n!==null;)Qv(t,e,n),n=n.sibling}function Qv(t,e,n){if(Di&&typeof Di.onCommitFiberUnmount=="function")try{Di.onCommitFiberUnmount(Pc,n)}catch{}switch(n.tag){case 5:fn||Hs(n,e);case 6:var i=Qt,r=di;Qt=null,lr(t,e,n),Qt=i,di=r,Qt!==null&&(di?(t=Qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Qt.removeChild(n.stateNode));break;case 18:Qt!==null&&(di?(t=Qt,n=n.stateNode,t.nodeType===8?mu(t.parentNode,n):t.nodeType===1&&mu(t,n),ca(t)):mu(Qt,n.stateNode));break;case 4:i=Qt,r=di,Qt=n.stateNode.containerInfo,di=!0,lr(t,e,n),Qt=i,di=r;break;case 0:case 11:case 14:case 15:if(!fn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&qf(n,e,o),r=r.next}while(r!==i)}lr(t,e,n);break;case 1:if(!fn&&(Hs(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Lt(n,e,a)}lr(t,e,n);break;case 21:lr(t,e,n);break;case 22:n.mode&1?(fn=(i=fn)||n.memoizedState!==null,lr(t,e,n),fn=i):lr(t,e,n);break;default:lr(t,e,n)}}function ym(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new MM),e.forEach(function(i){var r=LM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ai(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Qt=a.stateNode,di=!1;break e;case 3:Qt=a.stateNode.containerInfo,di=!0;break e;case 4:Qt=a.stateNode.containerInfo,di=!0;break e}a=a.return}if(Qt===null)throw Error(pe(160));Qv(s,o,r),Qt=null,di=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Lt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)jv(e,t),e=e.sibling}function jv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ai(e,t),wi(t),i&4){try{jo(3,t,t.return),kc(3,t)}catch(E){Lt(t,t.return,E)}try{jo(5,t,t.return)}catch(E){Lt(t,t.return,E)}}break;case 1:ai(e,t),wi(t),i&512&&n!==null&&Hs(n,n.return);break;case 5:if(ai(e,t),wi(t),i&512&&n!==null&&Hs(n,n.return),t.flags&32){var r=t.stateNode;try{sa(r,"")}catch(E){Lt(t,t.return,E)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Mg(r,s),xf(a,o);var c=xf(a,s);for(o=0;o<l.length;o+=2){var d=l[o],p=l[o+1];d==="style"?Ag(r,p):d==="dangerouslySetInnerHTML"?wg(r,p):d==="children"?sa(r,p):jd(r,d,p,c)}switch(a){case"input":pf(r,s);break;case"textarea":yg(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Xs(r,!!s.multiple,m,!1):h!==!!s.multiple&&(s.defaultValue!=null?Xs(r,!!s.multiple,s.defaultValue,!0):Xs(r,!!s.multiple,s.multiple?[]:"",!1))}r[pa]=s}catch(E){Lt(t,t.return,E)}}break;case 6:if(ai(e,t),wi(t),i&4){if(t.stateNode===null)throw Error(pe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(E){Lt(t,t.return,E)}}break;case 3:if(ai(e,t),wi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ca(e.containerInfo)}catch(E){Lt(t,t.return,E)}break;case 4:ai(e,t),wi(t);break;case 13:ai(e,t),wi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Ih=Nt())),i&4&&ym(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(fn=(c=fn)||d,ai(e,t),fn=c):ai(e,t),wi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!d&&t.mode&1)for(be=t,d=t.child;d!==null;){for(p=be=d;be!==null;){switch(h=be,m=h.child,h.tag){case 0:case 11:case 14:case 15:jo(4,h,h.return);break;case 1:Hs(h,h.return);var _=h.stateNode;if(typeof _.componentWillUnmount=="function"){i=h,n=h.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(E){Lt(i,n,E)}}break;case 5:Hs(h,h.return);break;case 22:if(h.memoizedState!==null){wm(p);continue}}m!==null?(m.return=h,be=m):wm(p)}d=d.sibling}e:for(d=null,p=t;;){if(p.tag===5){if(d===null){d=p;try{r=p.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,l=p.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Tg("display",o))}catch(E){Lt(t,t.return,E)}}}else if(p.tag===6){if(d===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(E){Lt(t,t.return,E)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;d===p&&(d=null),p=p.return}d===p&&(d=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:ai(e,t),wi(t),i&4&&ym(t);break;case 21:break;default:ai(e,t),wi(t)}}function wi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Jv(n)){var i=n;break e}n=n.return}throw Error(pe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(sa(r,""),i.flags&=-33);var s=Mm(t);Kf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Mm(t);$f(t,a,o);break;default:throw Error(pe(161))}}catch(l){Lt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function EM(t,e,n){be=t,e_(t)}function e_(t,e,n){for(var i=(t.mode&1)!==0;be!==null;){var r=be,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Qa;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||fn;a=Qa;var c=fn;if(Qa=o,(fn=l)&&!c)for(be=r;be!==null;)o=be,l=o.child,o.tag===22&&o.memoizedState!==null?Tm(r):l!==null?(l.return=o,be=l):Tm(r);for(;s!==null;)be=s,e_(s),s=s.sibling;be=r,Qa=a,fn=c}Em(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,be=s):Em(t)}}function Em(t){for(;be!==null;){var e=be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:fn||kc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!fn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:fi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&am(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}am(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var d=c.memoizedState;if(d!==null){var p=d.dehydrated;p!==null&&ca(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(pe(163))}fn||e.flags&512&&Yf(e)}catch(h){Lt(e,e.return,h)}}if(e===t){be=null;break}if(n=e.sibling,n!==null){n.return=e.return,be=n;break}be=e.return}}function wm(t){for(;be!==null;){var e=be;if(e===t){be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,be=n;break}be=e.return}}function Tm(t){for(;be!==null;){var e=be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{kc(4,e)}catch(l){Lt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Lt(e,r,l)}}var s=e.return;try{Yf(e)}catch(l){Lt(e,s,l)}break;case 5:var o=e.return;try{Yf(e)}catch(l){Lt(e,o,l)}}}catch(l){Lt(e,e.return,l)}if(e===t){be=null;break}var a=e.sibling;if(a!==null){a.return=e.return,be=a;break}be=e.return}}var wM=Math.ceil,vc=or.ReactCurrentDispatcher,Ph=or.ReactCurrentOwner,ti=or.ReactCurrentBatchConfig,st=0,$t=null,kt=null,en=0,On=0,Gs=Br(0),Ht=0,Sa=null,as=0,Bc=0,Lh=0,ea=null,Tn=null,Ih=0,oo=1/0,Yi=null,_c=!1,Zf=null,Ir=null,ja=!1,Er=null,xc=0,ta=0,Jf=null,zl=-1,Hl=0;function Mn(){return st&6?Nt():zl!==-1?zl:zl=Nt()}function Nr(t){return t.mode&1?st&2&&en!==0?en&-en:aM.transition!==null?(Hl===0&&(Hl=kg()),Hl):(t=ut,t!==0||(t=window.event,t=t===void 0?16:Xg(t.type)),t):1}function Si(t,e,n,i){if(50<ta)throw ta=0,Jf=null,Error(pe(185));ba(t,n,i),(!(st&2)||t!==$t)&&(t===$t&&(!(st&2)&&(Bc|=n),Ht===4&&xr(t,en)),Pn(t,i),n===1&&st===0&&!(e.mode&1)&&(oo=Nt()+500,Uc&&zr()))}function Pn(t,e){var n=t.callbackNode;aS(t,e);var i=nc(t,t===$t?en:0);if(i===0)n!==null&&Dp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Dp(n),e===1)t.tag===0?oM(Am.bind(null,t)):uv(Am.bind(null,t)),nM(function(){!(st&6)&&zr()}),n=null;else{switch(Bg(i)){case 1:n=rh;break;case 4:n=Fg;break;case 16:n=tc;break;case 536870912:n=Og;break;default:n=tc}n=l_(n,t_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function t_(t,e){if(zl=-1,Hl=0,st&6)throw Error(pe(327));var n=t.callbackNode;if(Zs()&&t.callbackNode!==n)return null;var i=nc(t,t===$t?en:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Sc(t,i);else{e=i;var r=st;st|=2;var s=i_();($t!==t||en!==e)&&(Yi=null,oo=Nt()+500,ts(t,e));do try{RM();break}catch(a){n_(t,a)}while(!0);vh(),vc.current=s,st=r,kt!==null?e=0:($t=null,en=0,e=Ht)}if(e!==0){if(e===2&&(r=wf(t),r!==0&&(i=r,e=Qf(t,r))),e===1)throw n=Sa,ts(t,0),xr(t,i),Pn(t,Nt()),n;if(e===6)xr(t,i);else{if(r=t.current.alternate,!(i&30)&&!TM(r)&&(e=Sc(t,i),e===2&&(s=wf(t),s!==0&&(i=s,e=Qf(t,s))),e===1))throw n=Sa,ts(t,0),xr(t,i),Pn(t,Nt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(pe(345));case 2:Jr(t,Tn,Yi);break;case 3:if(xr(t,i),(i&130023424)===i&&(e=Ih+500-Nt(),10<e)){if(nc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Mn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=If(Jr.bind(null,t,Tn,Yi),e);break}Jr(t,Tn,Yi);break;case 4:if(xr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-xi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Nt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*wM(i/1960))-i,10<i){t.timeoutHandle=If(Jr.bind(null,t,Tn,Yi),i);break}Jr(t,Tn,Yi);break;case 5:Jr(t,Tn,Yi);break;default:throw Error(pe(329))}}}return Pn(t,Nt()),t.callbackNode===n?t_.bind(null,t):null}function Qf(t,e){var n=ea;return t.current.memoizedState.isDehydrated&&(ts(t,e).flags|=256),t=Sc(t,e),t!==2&&(e=Tn,Tn=n,e!==null&&jf(e)),t}function jf(t){Tn===null?Tn=t:Tn.push.apply(Tn,t)}function TM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!yi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function xr(t,e){for(e&=~Lh,e&=~Bc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-xi(e),i=1<<n;t[n]=-1,e&=~i}}function Am(t){if(st&6)throw Error(pe(327));Zs();var e=nc(t,0);if(!(e&1))return Pn(t,Nt()),null;var n=Sc(t,e);if(t.tag!==0&&n===2){var i=wf(t);i!==0&&(e=i,n=Qf(t,i))}if(n===1)throw n=Sa,ts(t,0),xr(t,e),Pn(t,Nt()),n;if(n===6)throw Error(pe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Jr(t,Tn,Yi),Pn(t,Nt()),null}function Nh(t,e){var n=st;st|=1;try{return t(e)}finally{st=n,st===0&&(oo=Nt()+500,Uc&&zr())}}function ls(t){Er!==null&&Er.tag===0&&!(st&6)&&Zs();var e=st;st|=1;var n=ti.transition,i=ut;try{if(ti.transition=null,ut=1,t)return t()}finally{ut=i,ti.transition=n,st=e,!(st&6)&&zr()}}function Dh(){On=Gs.current,Mt(Gs)}function ts(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,tM(n)),kt!==null)for(n=kt.return;n!==null;){var i=n;switch(ph(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ac();break;case 3:ro(),Mt(Cn),Mt(hn),Eh();break;case 5:yh(i);break;case 4:ro();break;case 13:Mt(Tt);break;case 19:Mt(Tt);break;case 10:_h(i.type._context);break;case 22:case 23:Dh()}n=n.return}if($t=t,kt=t=Dr(t.current,null),en=On=e,Ht=0,Sa=null,Lh=Bc=as=0,Tn=ea=null,jr!==null){for(e=0;e<jr.length;e++)if(n=jr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}jr=null}return t}function n_(t,e){do{var n=kt;try{if(vh(),Ol.current=gc,mc){for(var i=Rt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}mc=!1}if(os=0,Yt=zt=Rt=null,Qo=!1,va=0,Ph.current=null,n===null||n.return===null){Ht=1,Sa=e,kt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=en,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,d=a,p=d.tag;if(!(d.mode&1)&&(p===0||p===11||p===15)){var h=d.alternate;h?(d.updateQueue=h.updateQueue,d.memoizedState=h.memoizedState,d.lanes=h.lanes):(d.updateQueue=null,d.memoizedState=null)}var m=hm(o);if(m!==null){m.flags&=-257,pm(m,o,a,s,e),m.mode&1&&dm(s,c,e),e=m,l=c;var _=e.updateQueue;if(_===null){var E=new Set;E.add(l),e.updateQueue=E}else _.add(l);break e}else{if(!(e&1)){dm(s,c,e),Uh();break e}l=Error(pe(426))}}else if(Et&&a.mode&1){var v=hm(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),pm(v,o,a,s,e),mh(so(l,a));break e}}s=l=so(l,a),Ht!==4&&(Ht=2),ea===null?ea=[s]:ea.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=Bv(s,l,e);om(s,u);break e;case 1:a=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Ir===null||!Ir.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=zv(s,a,e);om(s,x);break e}}s=s.return}while(s!==null)}s_(n)}catch(w){e=w,kt===n&&n!==null&&(kt=n=n.return);continue}break}while(!0)}function i_(){var t=vc.current;return vc.current=gc,t===null?gc:t}function Uh(){(Ht===0||Ht===3||Ht===2)&&(Ht=4),$t===null||!(as&268435455)&&!(Bc&268435455)||xr($t,en)}function Sc(t,e){var n=st;st|=2;var i=i_();($t!==t||en!==e)&&(Yi=null,ts(t,e));do try{AM();break}catch(r){n_(t,r)}while(!0);if(vh(),st=n,vc.current=i,kt!==null)throw Error(pe(261));return $t=null,en=0,Ht}function AM(){for(;kt!==null;)r_(kt)}function RM(){for(;kt!==null&&!Qx();)r_(kt)}function r_(t){var e=a_(t.alternate,t,On);t.memoizedProps=t.pendingProps,e===null?s_(t):kt=e,Ph.current=null}function s_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=SM(n,e),n!==null){n.flags&=32767,kt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ht=6,kt=null;return}}else if(n=xM(n,e,On),n!==null){kt=n;return}if(e=e.sibling,e!==null){kt=e;return}kt=e=t}while(e!==null);Ht===0&&(Ht=5)}function Jr(t,e,n){var i=ut,r=ti.transition;try{ti.transition=null,ut=1,CM(t,e,n,i)}finally{ti.transition=r,ut=i}return null}function CM(t,e,n,i){do Zs();while(Er!==null);if(st&6)throw Error(pe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(pe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(lS(t,s),t===$t&&(kt=$t=null,en=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ja||(ja=!0,l_(tc,function(){return Zs(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ti.transition,ti.transition=null;var o=ut;ut=1;var a=st;st|=4,Ph.current=null,yM(t,n),jv(n,t),$S(Pf),ic=!!bf,Pf=bf=null,t.current=n,EM(n),jx(),st=a,ut=o,ti.transition=s}else t.current=n;if(ja&&(ja=!1,Er=t,xc=r),s=t.pendingLanes,s===0&&(Ir=null),nS(n.stateNode),Pn(t,Nt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(_c)throw _c=!1,t=Zf,Zf=null,t;return xc&1&&t.tag!==0&&Zs(),s=t.pendingLanes,s&1?t===Jf?ta++:(ta=0,Jf=t):ta=0,zr(),null}function Zs(){if(Er!==null){var t=Bg(xc),e=ti.transition,n=ut;try{if(ti.transition=null,ut=16>t?16:t,Er===null)var i=!1;else{if(t=Er,Er=null,xc=0,st&6)throw Error(pe(331));var r=st;for(st|=4,be=t.current;be!==null;){var s=be,o=s.child;if(be.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(be=c;be!==null;){var d=be;switch(d.tag){case 0:case 11:case 15:jo(8,d,s)}var p=d.child;if(p!==null)p.return=d,be=p;else for(;be!==null;){d=be;var h=d.sibling,m=d.return;if(Zv(d),d===c){be=null;break}if(h!==null){h.return=m,be=h;break}be=m}}}var _=s.alternate;if(_!==null){var E=_.child;if(E!==null){_.child=null;do{var v=E.sibling;E.sibling=null,E=v}while(E!==null)}}be=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,be=o;else e:for(;be!==null;){if(s=be,s.flags&2048)switch(s.tag){case 0:case 11:case 15:jo(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,be=u;break e}be=s.return}}var g=t.current;for(be=g;be!==null;){o=be;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,be=y;else e:for(o=g;be!==null;){if(a=be,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:kc(9,a)}}catch(w){Lt(a,a.return,w)}if(a===o){be=null;break e}var x=a.sibling;if(x!==null){x.return=a.return,be=x;break e}be=a.return}}if(st=r,zr(),Di&&typeof Di.onPostCommitFiberRoot=="function")try{Di.onPostCommitFiberRoot(Pc,t)}catch{}i=!0}return i}finally{ut=n,ti.transition=e}}return!1}function Rm(t,e,n){e=so(n,e),e=Bv(t,e,1),t=Lr(t,e,1),e=Mn(),t!==null&&(ba(t,1,e),Pn(t,e))}function Lt(t,e,n){if(t.tag===3)Rm(t,t,n);else for(;e!==null;){if(e.tag===3){Rm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ir===null||!Ir.has(i))){t=so(n,t),t=zv(e,t,1),e=Lr(e,t,1),t=Mn(),e!==null&&(ba(e,1,t),Pn(e,t));break}}e=e.return}}function bM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Mn(),t.pingedLanes|=t.suspendedLanes&n,$t===t&&(en&n)===n&&(Ht===4||Ht===3&&(en&130023424)===en&&500>Nt()-Ih?ts(t,0):Lh|=n),Pn(t,e)}function o_(t,e){e===0&&(t.mode&1?(e=Va,Va<<=1,!(Va&130023424)&&(Va=4194304)):e=1);var n=Mn();t=rr(t,e),t!==null&&(ba(t,e,n),Pn(t,n))}function PM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),o_(t,n)}function LM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(pe(314))}i!==null&&i.delete(e),o_(t,n)}var a_;a_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Cn.current)An=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return An=!1,_M(t,e,n);An=!!(t.flags&131072)}else An=!1,Et&&e.flags&1048576&&fv(e,uc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Bl(t,e),t=e.pendingProps;var r=to(e,hn.current);Ks(e,n),r=Th(null,e,i,t,r,n);var s=Ah();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,bn(i)?(s=!0,lc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Sh(e),r.updater=Oc,e.stateNode=r,r._reactInternals=e,Bf(e,i,t,n),e=Gf(null,e,i,!0,s,n)):(e.tag=0,Et&&s&&hh(e),Sn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Bl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=NM(i),t=fi(i,t),r){case 0:e=Hf(null,e,i,t,n);break e;case 1:e=vm(null,e,i,t,n);break e;case 11:e=mm(null,e,i,t,n);break e;case 14:e=gm(null,e,i,fi(i.type,t),n);break e}throw Error(pe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),Hf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),vm(t,e,i,r,n);case 3:e:{if(Wv(e),t===null)throw Error(pe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,vv(t,e),hc(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=so(Error(pe(423)),e),e=_m(t,e,i,n,r);break e}else if(i!==r){r=so(Error(pe(424)),e),e=_m(t,e,i,n,r);break e}else for(Gn=Pr(e.stateNode.containerInfo.firstChild),Vn=e,Et=!0,hi=null,n=mv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(no(),i===r){e=sr(t,e,n);break e}Sn(t,e,i,n)}e=e.child}return e;case 5:return _v(e),t===null&&Ff(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Lf(i,r)?o=null:s!==null&&Lf(i,s)&&(e.flags|=32),Vv(t,e),Sn(t,e,o,n),e.child;case 6:return t===null&&Ff(e),null;case 13:return Xv(t,e,n);case 4:return Mh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=io(e,null,i,n):Sn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),mm(t,e,i,r,n);case 7:return Sn(t,e,e.pendingProps,n),e.child;case 8:return Sn(t,e,e.pendingProps.children,n),e.child;case 12:return Sn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,_t(fc,i._currentValue),i._currentValue=o,s!==null)if(yi(s.value,o)){if(s.children===r.children&&!Cn.current){e=sr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Qi(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var d=c.pending;d===null?l.next=l:(l.next=d.next,d.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Of(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(pe(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Of(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Sn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ks(e,n),r=ni(r),i=i(r),e.flags|=1,Sn(t,e,i,n),e.child;case 14:return i=e.type,r=fi(i,e.pendingProps),r=fi(i.type,r),gm(t,e,i,r,n);case 15:return Hv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),Bl(t,e),e.tag=1,bn(i)?(t=!0,lc(e)):t=!1,Ks(e,n),kv(e,i,r),Bf(e,i,r,n),Gf(null,e,i,!0,t,n);case 19:return qv(t,e,n);case 22:return Gv(t,e,n)}throw Error(pe(156,e.tag))};function l_(t,e){return Ug(t,e)}function IM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,e,n,i){return new IM(t,e,n,i)}function Fh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function NM(t){if(typeof t=="function")return Fh(t)?1:0;if(t!=null){if(t=t.$$typeof,t===th)return 11;if(t===nh)return 14}return 2}function Dr(t,e){var n=t.alternate;return n===null?(n=ei(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Gl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")Fh(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Is:return ns(n.children,r,s,e);case eh:o=8,r|=8;break;case cf:return t=ei(12,n,e,r|2),t.elementType=cf,t.lanes=s,t;case uf:return t=ei(13,n,e,r),t.elementType=uf,t.lanes=s,t;case ff:return t=ei(19,n,e,r),t.elementType=ff,t.lanes=s,t;case _g:return zc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case gg:o=10;break e;case vg:o=9;break e;case th:o=11;break e;case nh:o=14;break e;case mr:o=16,i=null;break e}throw Error(pe(130,t==null?t:typeof t,""))}return e=ei(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ns(t,e,n,i){return t=ei(7,t,i,e),t.lanes=n,t}function zc(t,e,n,i){return t=ei(22,t,i,e),t.elementType=_g,t.lanes=n,t.stateNode={isHidden:!1},t}function Eu(t,e,n){return t=ei(6,t,null,e),t.lanes=n,t}function wu(t,e,n){return e=ei(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function DM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ru(0),this.expirationTimes=ru(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ru(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Oh(t,e,n,i,r,s,o,a,l){return t=new DM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ei(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sh(s),t}function UM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ls,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function c_(t){if(!t)return Fr;t=t._reactInternals;e:{if(ps(t)!==t||t.tag!==1)throw Error(pe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(bn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(pe(171))}if(t.tag===1){var n=t.type;if(bn(n))return cv(t,n,e)}return e}function u_(t,e,n,i,r,s,o,a,l){return t=Oh(n,i,!0,t,r,s,o,a,l),t.context=c_(null),n=t.current,i=Mn(),r=Nr(n),s=Qi(i,r),s.callback=e??null,Lr(n,s,r),t.current.lanes=r,ba(t,r,i),Pn(t,i),t}function Hc(t,e,n,i){var r=e.current,s=Mn(),o=Nr(r);return n=c_(n),e.context===null?e.context=n:e.pendingContext=n,e=Qi(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Lr(r,e,o),t!==null&&(Si(t,r,o,s),Fl(t,r,o)),o}function Mc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Cm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function kh(t,e){Cm(t,e),(t=t.alternate)&&Cm(t,e)}function FM(){return null}var f_=typeof reportError=="function"?reportError:function(t){console.error(t)};function Bh(t){this._internalRoot=t}Gc.prototype.render=Bh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(pe(409));Hc(t,e,null,null)};Gc.prototype.unmount=Bh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ls(function(){Hc(null,t,null,null)}),e[ir]=null}};function Gc(t){this._internalRoot=t}Gc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Gg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<_r.length&&e!==0&&e<_r[n].priority;n++);_r.splice(n,0,t),n===0&&Wg(t)}};function zh(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Vc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function bm(){}function OM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Mc(o);s.call(c)}}var o=u_(e,i,t,0,null,!1,!1,"",bm);return t._reactRootContainer=o,t[ir]=o.current,da(t.nodeType===8?t.parentNode:t),ls(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=Mc(l);a.call(c)}}var l=Oh(t,0,!1,null,null,!1,!1,"",bm);return t._reactRootContainer=l,t[ir]=l.current,da(t.nodeType===8?t.parentNode:t),ls(function(){Hc(e,l,n,i)}),l}function Wc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Mc(o);a.call(l)}}Hc(e,o,t,r)}else o=OM(n,e,t,r,i);return Mc(o)}zg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Ho(e.pendingLanes);n!==0&&(sh(e,n|1),Pn(e,Nt()),!(st&6)&&(oo=Nt()+500,zr()))}break;case 13:ls(function(){var i=rr(t,1);if(i!==null){var r=Mn();Si(i,t,1,r)}}),kh(t,1)}};oh=function(t){if(t.tag===13){var e=rr(t,134217728);if(e!==null){var n=Mn();Si(e,t,134217728,n)}kh(t,134217728)}};Hg=function(t){if(t.tag===13){var e=Nr(t),n=rr(t,e);if(n!==null){var i=Mn();Si(n,t,e,i)}kh(t,e)}};Gg=function(){return ut};Vg=function(t,e){var n=ut;try{return ut=t,e()}finally{ut=n}};Mf=function(t,e,n){switch(e){case"input":if(pf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Dc(i);if(!r)throw Error(pe(90));Sg(i),pf(i,r)}}}break;case"textarea":yg(t,n);break;case"select":e=n.value,e!=null&&Xs(t,!!n.multiple,e,!1)}};bg=Nh;Pg=ls;var kM={usingClientEntryPoint:!1,Events:[La,Fs,Dc,Rg,Cg,Nh]},Ro={findFiberByHostInstance:Qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},BM={bundleType:Ro.bundleType,version:Ro.version,rendererPackageName:Ro.rendererPackageName,rendererConfig:Ro.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:or.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Ng(t),t===null?null:t.stateNode},findFiberByHostInstance:Ro.findFiberByHostInstance||FM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var el=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!el.isDisabled&&el.supportsFiber)try{Pc=el.inject(BM),Di=el}catch{}}Xn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kM;Xn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zh(e))throw Error(pe(200));return UM(t,e,null,n)};Xn.createRoot=function(t,e){if(!zh(t))throw Error(pe(299));var n=!1,i="",r=f_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Oh(t,1,!1,null,null,n,!1,i,r),t[ir]=e.current,da(t.nodeType===8?t.parentNode:t),new Bh(e)};Xn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(pe(188)):(t=Object.keys(t).join(","),Error(pe(268,t)));return t=Ng(e),t=t===null?null:t.stateNode,t};Xn.flushSync=function(t){return ls(t)};Xn.hydrate=function(t,e,n){if(!Vc(e))throw Error(pe(200));return Wc(null,t,e,!0,n)};Xn.hydrateRoot=function(t,e,n){if(!zh(t))throw Error(pe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=f_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=u_(e,null,t,1,n??null,r,!1,s,o),t[ir]=e.current,da(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Gc(e)};Xn.render=function(t,e,n){if(!Vc(e))throw Error(pe(200));return Wc(null,t,e,!1,n)};Xn.unmountComponentAtNode=function(t){if(!Vc(t))throw Error(pe(40));return t._reactRootContainer?(ls(function(){Wc(null,null,t,!1,function(){t._reactRootContainer=null,t[ir]=null})}),!0):!1};Xn.unstable_batchedUpdates=Nh;Xn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Vc(n))throw Error(pe(200));if(t==null||t._reactInternals===void 0)throw Error(pe(38));return Wc(t,e,n,!1,i)};Xn.version="18.3.1-next-f1338f8080-20240426";function d_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(d_)}catch(t){console.error(t)}}d_(),dg.exports=Xn;var zM=dg.exports,h_,Pm=zM;h_=Pm.createRoot,Pm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hh="187",HM=0,Lm=1,GM=2,Vl=1,p_=2,Vo=3,cs=0,Ln=1,mi=2,Js=0,na=1,Im=2,Nm=3,Dm=4,VM=5,Ps=100,WM=101,XM=102,qM=103,YM=104,$M=200,KM=201,ZM=202,JM=203,m_=204,g_=205,QM=206,jM=207,ey=208,ty=209,ny=210,iy=211,ry=212,sy=213,oy=214,ed=0,td=1,nd=2,Ma=3,id=4,rd=5,sd=6,od=7,Xc=0,ay=1,ly=2,ji=0,v_=1,__=2,x_=3,Gh=4,S_=5,M_=6,y_=7,E_=300,ao=301,ya=302,Tu=303,Au=304,Ea=1e3,Ji=1001,ad=1002,jt=1003,cy=1004,tl=1005,Rn=1006,Ru=1007,wr=1008,Hn=1009,w_=1010,T_=1011,wa=1012,Vh=1013,Oi=1014,vi=1015,ki=1016,Wh=1017,Xh=1018,lo=1020,A_=35902,R_=35899,C_=1021,b_=1022,Ni=1023,Or=1026,Tr=1027,qh=1028,Yh=1029,us=1030,$h=1031,Kh=1033,Wl=33776,Xl=33777,ql=33778,Yl=33779,ld=35840,cd=35841,ud=35842,fd=35843,dd=36196,hd=37492,pd=37496,md=37488,gd=37489,yc=37490,vd=37491,_d=37808,xd=37809,Sd=37810,Md=37811,yd=37812,Ed=37813,wd=37814,Td=37815,Ad=37816,Rd=37817,Cd=37818,bd=37819,Pd=37820,Ld=37821,Id=36492,Nd=36494,Dd=36495,Ud=36283,Fd=36284,Ec=36285,Od=36286,uy=3200,co=0,fy=1,Sr="",kn="srgb",wc="srgb-linear",Tc="linear",ct="srgb",Cu=7680,dy=519,hy=512,py=513,my=514,P_=515,gy=516,vy=517,L_=518,I_=519,_y=35044,Um="300 es",_i=2e3,Ta=2001;function xy(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ac(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Sy(){const t=Ac("canvas");return t.style.display="block",t}const Fm={};function Om(...t){const e="THREE."+t.shift();console.log(e,...t)}function N_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function He(...t){t=N_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function at(...t){t=N_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function $l(...t){const e=t.join(" ");e in Fm||(Fm[e]=!0,He(...t))}function My(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const yy={[ed]:ed,[nd]:sd,[id]:id,[Ma]:rd,[td]:td,[sd]:nd,[od]:od,[rd]:Ma};class ms{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=Math.PI/180,kd=180/Math.PI;function Na(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[t&255]+cn[t>>8&255]+cn[t>>16&255]+cn[t>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function tt(t,e,n){return Math.max(e,Math.min(n,t))}function Ey(t,e){return(t%e+e)%e}function Pu(t,e,n){return(1-n)*t+n*e}function wy(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Zh(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ty(t,e){if(e.constructor===Float32Array)return t;const n=Zh(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Ay(t,e){if(e.constructor===Float32Array)return t;const n=Zh(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const fp=class fp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fp.prototype.isVector2=!0;let Be=fp;class go{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],d=i[r+2],p=i[r+3],h=s[o+0],m=s[o+1],_=s[o+2],E=s[o+3];if(p!==E||l!==h||c!==m||d!==_){let v=l*h+c*m+d*_+p*E;v<0&&(h=-h,m=-m,_=-_,E=-E,v=-v);let u=1-a;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);u=Math.sin(u*g)/y,a=Math.sin(a*g)/y,l=l*u+h*a,c=c*u+m*a,d=d*u+_*a,p=p*u+E*a}else{l=l*u+h*a,c=c*u+m*a,d=d*u+_*a,p=p*u+E*a;const g=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=g,c*=g,d*=g,p*=g}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],d=i[r+3],p=s[o],h=s[o+1],m=s[o+2],_=s[o+3];return e[n]=a*_+d*p+l*m-c*h,e[n+1]=l*_+d*h+c*p-a*m,e[n+2]=c*_+d*m+a*h-l*p,e[n+3]=d*_-a*p-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),d=a(r/2),p=a(s/2),h=l(i/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=h*d*p+c*m*_,this._y=c*m*p-h*d*_,this._z=c*d*_+h*m*p,this._w=c*d*p-h*m*_;break;case"YXZ":this._x=h*d*p+c*m*_,this._y=c*m*p-h*d*_,this._z=c*d*_-h*m*p,this._w=c*d*p+h*m*_;break;case"ZXY":this._x=h*d*p-c*m*_,this._y=c*m*p+h*d*_,this._z=c*d*_+h*m*p,this._w=c*d*p-h*m*_;break;case"ZYX":this._x=h*d*p-c*m*_,this._y=c*m*p+h*d*_,this._z=c*d*_-h*m*p,this._w=c*d*p+h*m*_;break;case"YZX":this._x=h*d*p+c*m*_,this._y=c*m*p+h*d*_,this._z=c*d*_-h*m*p,this._w=c*d*p-h*m*_;break;case"XZY":this._x=h*d*p-c*m*_,this._y=c*m*p-h*d*_,this._z=c*d*_+h*m*p,this._w=c*d*p+h*m*_;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],d=n[6],p=n[10],h=i+a+p;if(h>0){const m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(d-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>p){const m=2*Math.sqrt(1+i-a-p);this._w=(d-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>p){const m=2*Math.sqrt(1+a-i-p);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+p-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-i*c,this._z=s*d+o*c+i*l-r*a,this._w=o*d-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,n=Math.sin(n*c)/d,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const dp=class dp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(km.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(km.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),d=2*(a*n-s*r),p=2*(s*i-o*n);return this.x=n+l*c+o*p-a*d,this.y=i+l*d+a*c-s*p,this.z=r+l*p+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Lu.copy(this).projectOnVector(e),this.sub(Lu)}reflect(e){return this.sub(Lu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dp.prototype.isVector3=!0;let Y=dp;const Lu=new Y,km=new go,hp=class hp{constructor(e,n,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],d=i[4],p=i[7],h=i[2],m=i[5],_=i[8],E=r[0],v=r[3],u=r[6],g=r[1],y=r[4],x=r[7],w=r[2],M=r[5],f=r[8];return s[0]=o*E+a*g+l*w,s[3]=o*v+a*y+l*M,s[6]=o*u+a*x+l*f,s[1]=c*E+d*g+p*w,s[4]=c*v+d*y+p*M,s[7]=c*u+d*x+p*f,s[2]=h*E+m*g+_*w,s[5]=h*v+m*y+_*M,s[8]=h*u+m*x+_*f,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return n*o*d-n*a*c-i*s*d+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],p=d*o-a*c,h=a*l-d*s,m=c*s-o*l,_=n*p+i*h+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/_;return e[0]=p*E,e[1]=(r*c-d*i)*E,e[2]=(a*i-r*o)*E,e[3]=h*E,e[4]=(d*n-r*l)*E,e[5]=(r*s-a*n)*E,e[6]=m*E,e[7]=(i*l-c*n)*E,e[8]=(o*n-i*s)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return $l("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Iu.makeScale(e,n)),this}rotate(e){return $l("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Iu.makeRotation(-e)),this}translate(e,n){return $l("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Iu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};hp.prototype.isMatrix3=!0;let Ve=hp;const Iu=new Ve,Bm=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zm=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ry(){const t={enabled:!0,workingColorSpace:wc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ct&&(r.r=er(r.r),r.g=er(r.g),r.b=er(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sr?Tc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[wc]:{primaries:e,whitePoint:i,transfer:Tc,toXYZ:Bm,fromXYZ:zm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:Bm,fromXYZ:zm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),t}const nt=Ry();function er(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Qs(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let vs;class Cy{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vs===void 0&&(vs=Ac("canvas")),vs.width=e.width,vs.height=e.height;const r=vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=vs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ac("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=er(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(er(n[i]/255)*255):n[i]=er(n[i]);return{data:n,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let by=0;class Jh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:by++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nu(r[o].image)):s.push(Nu(r[o]))}else s=Nu(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Nu(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Cy.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}let Py=0;const Du=new Y;class dn extends ms{constructor(e=dn.DEFAULT_IMAGE,n=dn.DEFAULT_MAPPING,i=Ji,r=Ji,s=Rn,o=wr,a=Ni,l=Hn,c=dn.DEFAULT_ANISOTROPY,d=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=Na(),this.name="",this.source=new Jh(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Du).x}get height(){return this.source.getSize(Du).y}get depth(){return this.source.getSize(Du).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){He(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){He(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==E_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ea:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case ad:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ea:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case ad:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=E_;dn.DEFAULT_ANISOTROPY=1;const pp=class pp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],d=l[4],p=l[8],h=l[1],m=l[5],_=l[9],E=l[2],v=l[6],u=l[10];if(Math.abs(d-h)<.01&&Math.abs(p-E)<.01&&Math.abs(_-v)<.01){if(Math.abs(d+h)<.1&&Math.abs(p+E)<.1&&Math.abs(_+v)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,x=(m+1)/2,w=(u+1)/2,M=(d+h)/4,f=(p+E)/4,S=(_+v)/4;return y>x&&y>w?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=f/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=M/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=f/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-_)*(v-_)+(p-E)*(p-E)+(h-d)*(h-d));return Math.abs(g)<.001&&(g=1),this.x=(v-_)/g,this.y=(p-E)/g,this.z=(h-d)/g,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=tt(this.x,e.x,n.x),this.y=tt(this.y,e.y,n.y),this.z=tt(this.z,e.z,n.z),this.w=tt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=tt(this.x,e,n),this.y=tt(this.y,e,n),this.z=tt(this.z,e,n),this.w=tt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pp.prototype.isVector4=!0;let At=pp;class Ly extends ms{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new At(0,0,e,n),this.scissorTest=!1,this.viewport=new At(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new dn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Jh(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends Ly{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class D_ extends dn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Iy extends dn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Cc=class Cc{constructor(e,n,i,r,s,o,a,l,c,d,p,h,m,_,E,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,d,p,h,m,_,E,v)}set(e,n,i,r,s,o,a,l,c,d,p,h,m,_,E,v){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=d,u[10]=p,u[14]=h,u[3]=m,u[7]=_,u[11]=E,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/_s.setFromMatrixColumn(e,0).length(),s=1/_s.setFromMatrixColumn(e,1).length(),o=1/_s.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=o*d,m=o*p,_=a*d,E=a*p;n[0]=l*d,n[4]=-l*p,n[8]=c,n[1]=m+_*c,n[5]=h-E*c,n[9]=-a*l,n[2]=E-h*c,n[6]=_+m*c,n[10]=o*l}else if(e.order==="YXZ"){const h=l*d,m=l*p,_=c*d,E=c*p;n[0]=h+E*a,n[4]=_*a-m,n[8]=o*c,n[1]=o*p,n[5]=o*d,n[9]=-a,n[2]=m*a-_,n[6]=E+h*a,n[10]=o*l}else if(e.order==="ZXY"){const h=l*d,m=l*p,_=c*d,E=c*p;n[0]=h-E*a,n[4]=-o*p,n[8]=_+m*a,n[1]=m+_*a,n[5]=o*d,n[9]=E-h*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const h=o*d,m=o*p,_=a*d,E=a*p;n[0]=l*d,n[4]=_*c-m,n[8]=h*c+E,n[1]=l*p,n[5]=E*c+h,n[9]=m*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const h=o*l,m=o*c,_=a*l,E=a*c;n[0]=l*d,n[4]=E-h*p,n[8]=_*p+m,n[1]=p,n[5]=o*d,n[9]=-a*d,n[2]=-c*d,n[6]=m*p+_,n[10]=h-E*p}else if(e.order==="XZY"){const h=o*l,m=o*c,_=a*l,E=a*c;n[0]=l*d,n[4]=-p,n[8]=c*d,n[1]=h*p+E,n[5]=o*d,n[9]=m*p-_,n[2]=_*p-m,n[6]=a*d,n[10]=E*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ny,e,Dy)}lookAt(e,n,i){const r=this.elements;return Un.subVectors(e,n),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),cr.crossVectors(i,Un),cr.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),cr.crossVectors(i,Un)),cr.normalize(),nl.crossVectors(Un,cr),r[0]=cr.x,r[4]=nl.x,r[8]=Un.x,r[1]=cr.y,r[5]=nl.y,r[9]=Un.y,r[2]=cr.z,r[6]=nl.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],d=i[1],p=i[5],h=i[9],m=i[13],_=i[2],E=i[6],v=i[10],u=i[14],g=i[3],y=i[7],x=i[11],w=i[15],M=r[0],f=r[4],S=r[8],b=r[12],R=r[1],P=r[5],D=r[9],X=r[13],N=r[2],U=r[6],$=r[10],C=r[14],W=r[3],G=r[7],J=r[11],V=r[15];return s[0]=o*M+a*R+l*N+c*W,s[4]=o*f+a*P+l*U+c*G,s[8]=o*S+a*D+l*$+c*J,s[12]=o*b+a*X+l*C+c*V,s[1]=d*M+p*R+h*N+m*W,s[5]=d*f+p*P+h*U+m*G,s[9]=d*S+p*D+h*$+m*J,s[13]=d*b+p*X+h*C+m*V,s[2]=_*M+E*R+v*N+u*W,s[6]=_*f+E*P+v*U+u*G,s[10]=_*S+E*D+v*$+u*J,s[14]=_*b+E*X+v*C+u*V,s[3]=g*M+y*R+x*N+w*W,s[7]=g*f+y*P+x*U+w*G,s[11]=g*S+y*D+x*$+w*J,s[15]=g*b+y*X+x*C+w*V,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],p=e[6],h=e[10],m=e[14],_=e[3],E=e[7],v=e[11],u=e[15],g=l*m-c*h,y=a*m-c*p,x=a*h-l*p,w=o*m-c*d,M=o*h-l*d,f=o*p-a*d;return n*(E*g-v*y+u*x)-i*(_*g-v*w+u*M)+r*(_*y-E*w+u*f)-s*(_*x-E*M+v*f)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],d=e[10];return n*(o*d-a*c)-i*(s*d-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],p=e[9],h=e[10],m=e[11],_=e[12],E=e[13],v=e[14],u=e[15],g=n*a-i*o,y=n*l-r*o,x=n*c-s*o,w=i*l-r*a,M=i*c-s*a,f=r*c-s*l,S=d*E-p*_,b=d*v-h*_,R=d*u-m*_,P=p*v-h*E,D=p*u-m*E,X=h*u-m*v,N=g*X-y*D+x*P+w*R-M*b+f*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=(a*X-l*D+c*P)*U,e[1]=(r*D-i*X-s*P)*U,e[2]=(E*f-v*M+u*w)*U,e[3]=(h*M-p*f-m*w)*U,e[4]=(l*R-o*X-c*b)*U,e[5]=(n*X-r*R+s*b)*U,e[6]=(v*x-_*f-u*y)*U,e[7]=(d*f-h*x+m*y)*U,e[8]=(o*D-a*R+c*S)*U,e[9]=(i*R-n*D-s*S)*U,e[10]=(_*M-E*x+u*g)*U,e[11]=(p*x-d*M-m*g)*U,e[12]=(a*b-o*P-l*S)*U,e[13]=(n*P-i*b+r*S)*U,e[14]=(E*y-_*w-v*g)*U,e[15]=(d*w-p*y+h*g)*U,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+i,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,d=o+o,p=a+a,h=s*c,m=s*d,_=s*p,E=o*d,v=o*p,u=a*p,g=l*c,y=l*d,x=l*p,w=i.x,M=i.y,f=i.z;return r[0]=(1-(E+u))*w,r[1]=(m+x)*w,r[2]=(_-y)*w,r[3]=0,r[4]=(m-x)*M,r[5]=(1-(h+u))*M,r[6]=(v+g)*M,r[7]=0,r[8]=(_+y)*f,r[9]=(v-g)*f,r[10]=(1-(h+E))*f,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=_s.set(r[0],r[1],r[2]).length();const a=_s.set(r[4],r[5],r[6]).length(),l=_s.set(r[8],r[9],r[10]).length();s<0&&(o=-o),li.copy(this);const c=1/o,d=1/a,p=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=p,li.elements[9]*=p,li.elements[10]*=p,n.setFromRotationMatrix(li),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=_i,l=!1){const c=this.elements,d=2*s/(n-e),p=2*s/(i-r),h=(n+e)/(n-e),m=(i+r)/(i-r);let _,E;if(l)_=s/(o-s),E=o*s/(o-s);else if(a===_i)_=-(o+s)/(o-s),E=-2*o*s/(o-s);else if(a===Ta)_=-o/(o-s),E=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=_i,l=!1){const c=this.elements,d=2/(n-e),p=2/(i-r),h=-(n+e)/(n-e),m=-(i+r)/(i-r);let _,E;if(l)_=1/(o-s),E=o/(o-s);else if(a===_i)_=-2/(o-s),E=-(o+s)/(o-s);else if(a===Ta)_=-1/(o-s),E=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Cc.prototype.isMatrix4=!0;let xt=Cc;const _s=new Y,li=new xt,Ny=new Y(0,0,0),Dy=new Y(1,1,1),cr=new Y,nl=new Y,Un=new Y,Hm=new xt,Gm=new go;class Bi{constructor(e=0,n=0,i=0,r=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],p=r[2],h=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Hm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class U_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Uy=0;const Vm=new Y,xs=new go,Gi=new xt,il=new Y,Co=new Y,Fy=new Y,Oy=new go,Wm=new Y(1,0,0),Xm=new Y(0,1,0),qm=new Y(0,0,1),Ym={type:"added"},ky={type:"removed"},Ss={type:"childadded",child:null},Uu={type:"childremoved",child:null};class Kt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new Y,n=new Bi,i=new go,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ve}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new U_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return xs.setFromAxisAngle(e,n),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,n){return xs.setFromAxisAngle(e,n),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Wm,e)}rotateY(e){return this.rotateOnAxis(Xm,e)}rotateZ(e){return this.rotateOnAxis(qm,e)}translateOnAxis(e,n){return Vm.copy(e).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Wm,e)}translateY(e){return this.translateOnAxis(Xm,e)}translateZ(e){return this.translateOnAxis(qm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?il.copy(e):il.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(Co,il,this.up):Gi.lookAt(il,Co,this.up),this.quaternion.setFromRotationMatrix(Gi),r&&(Gi.extractRotation(r.matrixWorld),xs.setFromRotationMatrix(Gi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ym),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ky),Uu.child=e,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ym),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,e,Fy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,Oy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),p=o(e.shapes),h=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Kt.DEFAULT_UP=new Y(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ge extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const By={type:"move"};class Fu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const E of e.hand.values()){const v=n.getJointPose(E,i),u=this._getHandJoint(c,E);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}const d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=d.position.distanceTo(p.position),m=.02,_=.005;c.inputState.pinching&&h>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(By)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const F_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Ou(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Oe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=Ey(e,1),n=tt(n,0,1),i=tt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Ou(o,s,e+1/3),this.g=Ou(o,s,e),this.b=Ou(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,n=kn){function i(s){s!==void 0&&parseFloat(s)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:He("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=kn){const i=F_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return nt.workingToColorSpace(un.copy(this),e),Math.round(tt(un.r*255,0,255))*65536+Math.round(tt(un.g*255,0,255))*256+Math.round(tt(un.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.workingToColorSpace(un.copy(this),n);const i=un.r,r=un.g,s=un.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const p=o-a;switch(c=d<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=nt.workingColorSpace){return nt.workingToColorSpace(un.copy(this),n),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=kn){nt.workingToColorSpace(un.copy(this),e);const n=un.r,i=un.g,r=un.b;return e!==kn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+n,ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(ur),e.getHSL(rl);const i=Pu(ur.h,rl.h,n),r=Pu(ur.s,rl.s,n),s=Pu(ur.l,rl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const un=new Oe;Oe.NAMES=F_;class Qh{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=n,this.far=i}clone(){return new Qh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class jh extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ci=new Y,Vi=new Y,ku=new Y,Wi=new Y,Ms=new Y,ys=new Y,$m=new Y,Bu=new Y,zu=new Y,Hu=new Y,Gu=new At,Vu=new At,Wu=new At;class gi{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ci.subVectors(e,n),r.cross(ci);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ci.subVectors(r,n),Vi.subVectors(i,n),ku.subVectors(e,n);const o=ci.dot(ci),a=ci.dot(Vi),l=ci.dot(ku),c=Vi.dot(Vi),d=Vi.dot(ku),p=o*c-a*a;if(p===0)return s.set(0,0,0),null;const h=1/p,m=(c*l-a*d)*h,_=(o*d-a*l)*h;return s.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Gu.setScalar(0),Vu.setScalar(0),Wu.setScalar(0),Gu.fromBufferAttribute(e,n),Vu.fromBufferAttribute(e,i),Wu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Gu,s.x),o.addScaledVector(Vu,s.y),o.addScaledVector(Wu,s.z),o}static isFrontFacing(e,n,i,r){return ci.subVectors(i,n),Vi.subVectors(e,n),ci.cross(Vi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ci.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return gi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return gi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ms.subVectors(r,i),ys.subVectors(s,i),Bu.subVectors(e,i);const l=Ms.dot(Bu),c=ys.dot(Bu);if(l<=0&&c<=0)return n.copy(i);zu.subVectors(e,r);const d=Ms.dot(zu),p=ys.dot(zu);if(d>=0&&p<=d)return n.copy(r);const h=l*p-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),n.copy(i).addScaledVector(Ms,o);Hu.subVectors(e,s);const m=Ms.dot(Hu),_=ys.dot(Hu);if(_>=0&&m<=_)return n.copy(s);const E=m*c-l*_;if(E<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(ys,a);const v=d*_-m*p;if(v<=0&&p-d>=0&&m-_>=0)return $m.subVectors(s,r),a=(p-d)/(p-d+(m-_)),n.copy(r).addScaledVector($m,a);const u=1/(v+E+h);return o=E*u,a=h*u,n.copy(i).addScaledVector(Ms,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Hr{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ui.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ui.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ui.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(s,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bo),ol.subVectors(this.max,bo),Es.subVectors(e.a,bo),ws.subVectors(e.b,bo),Ts.subVectors(e.c,bo),fr.subVectors(ws,Es),dr.subVectors(Ts,ws),Xr.subVectors(Es,Ts);let n=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Xr.z,Xr.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Xr.z,0,-Xr.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Xr.y,Xr.x,0];return!Xu(n,Es,ws,Ts,ol)||(n=[1,0,0,0,1,0,0,0,1],!Xu(n,Es,ws,Ts,ol))?!1:(al.crossVectors(fr,dr),n=[al.x,al.y,al.z],Xu(n,Es,ws,Ts,ol))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ui=new Y,sl=new Hr,Es=new Y,ws=new Y,Ts=new Y,fr=new Y,dr=new Y,Xr=new Y,bo=new Y,ol=new Y,al=new Y,qr=new Y;function Xu(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){qr.fromArray(t,s);const a=r.x*Math.abs(qr.x)+r.y*Math.abs(qr.y)+r.z*Math.abs(qr.z),l=e.dot(qr),c=n.dot(qr),d=i.dot(qr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Ot=new Y,ll=new Be;let zy=0;class tr extends ms{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zy++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=_y,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?Zh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ll.fromBufferAttribute(this,n),ll.applyMatrix3(e),this.setXY(n,ll.x,ll.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix3(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyMatrix4(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.applyNormalMatrix(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ot.fromBufferAttribute(this,n),Ot.transformDirection(e),this.setXYZ(n,Ot.x,Ot.y,Ot.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Ty(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):Ay(e,this.array)}}class O_ extends tr{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class k_ extends tr{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class pt extends tr{constructor(e,n,i){super(new Float32Array(e),n,i)}}const Hy=new Hr,Po=new Y,qu=new Y;class Da{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Hy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Po.subVectors(e,this.center);const n=Po.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Po,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Po.copy(e.center).add(qu)),this.expandByPoint(Po.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gy=0;const Kn=new xt,Yu=new Kt,As=new Y,Fn=new Hr,Lo=new Hr,qt=new Y;class In extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xy(e)?k_:O_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,n,i){return Kn.makeTranslation(e,n,i),this.applyMatrix4(Kn),this}scale(e,n,i){return Kn.makeScale(e,n,i),this.applyMatrix4(Kn),this}lookAt(e){return Yu.lookAt(e),Yu.updateMatrix(),this.applyMatrix4(Yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Da);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(Fn.min,Lo.min),Fn.expandByPoint(qt),qt.addVectors(Fn.max,Lo.max),Fn.expandByPoint(qt)):(Fn.expandByPoint(Lo.min),Fn.expandByPoint(Lo.max))}Fn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qt));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)qt.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(e,c),qt.add(As)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tr(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new Y,l[b]=new Y;const d=new Y,p=new Y,h=new Y,m=new Be,_=new Be,E=new Be,v=new Y,u=new Y;function g(b,R,P){c[b]=c[R]=c[P]=1,d.fromBufferAttribute(i,b),p.fromBufferAttribute(i,R),h.fromBufferAttribute(i,P),m.fromBufferAttribute(s,b),_.fromBufferAttribute(s,R),E.fromBufferAttribute(s,P),p.sub(d),h.sub(d),_.sub(m),E.sub(m);const D=1/(_.x*E.y-E.x*_.y);isFinite(D)&&(v.copy(p).multiplyScalar(E.y).addScaledVector(h,-_.y).multiplyScalar(D),u.copy(h).multiplyScalar(_.x).addScaledVector(p,-E.x).multiplyScalar(D),a[b].add(v),a[R].add(v),a[P].add(v),l[b].add(u),l[R].add(u),l[P].add(u))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,R=y.length;b<R;++b){const P=y[b],D=P.start,X=P.count;for(let N=D,U=D+X;N<U;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const x=new Y,w=new Y,M=new Y,f=new Y;function S(b){M.fromBufferAttribute(r,b),f.copy(M);const R=a[b];x.copy(R),x.sub(M.multiplyScalar(M.dot(R))).normalize(),w.crossVectors(f,R);const D=w.dot(l[b])<0?-1:1;o.setXYZW(b,x.x,x.y,x.z,D)}for(let b=0,R=i.count;b<R;++b)c[b]&&S(b);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new tr(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,c=new Y,d=new Y,p=new Y;if(e)for(let h=0,m=e.count;h<m;h+=3){const _=e.getX(h+0),E=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,E),o.fromBufferAttribute(n,v),d.subVectors(o,s),p.subVectors(r,s),d.cross(p),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,v),a.add(d),l.add(d),c.add(d),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,m=n.count;h<m;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),o.fromBufferAttribute(n,h+2),d.subVectors(o,s),p.subVectors(r,s),d.cross(p),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)qt.fromBufferAttribute(e,n),qt.normalize(),e.setXYZ(n,qt.x,qt.y,qt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,p=a.normalized,h=new c.constructor(l.length*d);let m=0,_=0;for(let E=0,v=l.length;E<v;E++){a.isInterleavedBufferAttribute?m=l[E]*a.data.stride+a.offset:m=l[E]*d;for(let u=0;u<d;u++)h[_++]=c[m++]}return new tr(h,d,p)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new In,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let d=0,p=c.length;d<p;d++){const h=c[d],m=e(h,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let p=0,h=c.length;p<h;p++){const m=c[p];d.push(m.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],p=s[c];for(let h=0,m=p.length;h<m;h++)d.push(p[h].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $u=new Y,Vy=new Y,Wy=new Ve;class vr{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=$u.subVectors(i,n).cross(Vy.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta($u),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Wy.getNormalMatrix(e),r=this.coplanarPoint($u).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Xy=0;class Gr extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=na,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=m_,this.blendDst=g_,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cu,this.stencilZFail=Cu,this.stencilZPass=Cu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){He(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){He(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qi=new Y,Ku=new Y,cl=new Y,ul=new Y;class qy{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=qi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,n),qi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Ku.copy(e).add(n).multiplyScalar(.5),cl.copy(n).sub(e).normalize(),ul.copy(this.origin).sub(Ku);const s=e.distanceTo(n)*.5,o=-this.direction.dot(cl),a=ul.dot(this.direction),l=-ul.dot(cl),c=ul.lengthSq(),d=Math.abs(1-o*o);let p,h,m,_;if(d>0)if(p=o*l-a,h=o*a-l,_=s*d,p>=0)if(h>=-_)if(h<=_){const E=1/d;p*=E,h*=E,m=p*(p+o*h+2*a)+h*(o*p+h+2*l)+c}else h=s,p=Math.max(0,-(o*h+a)),m=-p*p+h*(h+2*l)+c;else h=-s,p=Math.max(0,-(o*h+a)),m=-p*p+h*(h+2*l)+c;else h<=-_?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+h*(h+2*l)+c):h<=_?(p=0,h=Math.min(Math.max(-s,-l),s),m=h*(h+2*l)+c):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+h*(h+2*l)+c);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),m=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Ku).addScaledVector(cl,h),m}intersectSphere(e,n){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);const i=qi.dot(this.direction),r=qi.dot(qi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,d=a.z,p=e.x-o.x,h=e.y-o.y,m=e.z-o.z,_=n.x-o.x,E=n.y-o.y,v=n.z-o.z,u=i.x-o.x,g=i.y-o.y,y=i.z-o.z,x=Math.abs(l),w=Math.abs(c),M=Math.abs(d);let f,S,b,R,P,D,X,N,U,$,C,W;if(x>=w&&x>=M?(b=l,D=p,U=_,W=u,l>=0?(f=c,S=d,R=h,P=m,X=E,N=v,$=g,C=y):(f=d,S=c,R=m,P=h,X=v,N=E,$=y,C=g)):w>=M?(b=c,D=h,U=E,W=g,c>=0?(f=d,S=l,R=m,P=p,X=v,N=_,$=y,C=u):(f=l,S=d,R=p,P=m,X=_,N=v,$=u,C=y)):(b=d,D=m,U=v,W=y,d>=0?(f=l,S=c,R=p,P=h,X=_,N=E,$=u,C=g):(f=c,S=l,R=h,P=p,X=E,N=_,$=g,C=u)),b===0)return null;const G=f/b,J=S/b,V=1/b,Z=R-G*D,ie=P-J*D,k=X-G*U,L=N-J*U,B=$-G*W,z=C-J*W,ee=B*L-z*k,le=Z*z-ie*B,Ue=k*ie-L*Z;if(r){if(ee<0||le<0||Ue<0)return null}else if((ee<0||le<0||Ue<0)&&(ee>0||le>0||Ue>0))return null;const Re=ee+le+Ue;if(Re===0)return null;const $e=V*(ee*D+le*U+Ue*W);return(Re>0?$e<0:$e>0)?null:this.at($e/Re,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fs extends Gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Km=new xt,Yr=new qy,fl=new Da,Zm=new Y,dl=new Y,hl=new Y,pl=new Y,Zu=new Y,ml=new Y,Jm=new Y,gl=new Y;class lt extends Kt{constructor(e=new In,n=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ml.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=a[l],p=s[l];d!==0&&(Zu.fromBufferAttribute(p,e),o?ml.addScaledVector(Zu,d):ml.addScaledVector(Zu.sub(n),d))}n.add(ml)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fl.copy(i.boundingSphere),fl.applyMatrix4(s),Yr.copy(e.ray).recast(e.near),!(fl.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(fl,Zm)===null||Yr.origin.distanceToSquared(Zm)>(e.far-e.near)**2))&&(Km.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(Km),!(i.boundingBox!==null&&Yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Yr)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,h=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,E=h.length;_<E;_++){const v=h[_],u=o[v.materialIndex],g=Math.max(v.start,m.start),y=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let x=g,w=y;x<w;x+=3){const M=a.getX(x),f=a.getX(x+1),S=a.getX(x+2);r=vl(this,u,e,i,c,d,p,M,f,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),E=Math.min(a.count,m.start+m.count);for(let v=_,u=E;v<u;v+=3){const g=a.getX(v),y=a.getX(v+1),x=a.getX(v+2);r=vl(this,o,e,i,c,d,p,g,y,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,E=h.length;_<E;_++){const v=h[_],u=o[v.materialIndex],g=Math.max(v.start,m.start),y=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let x=g,w=y;x<w;x+=3){const M=x,f=x+1,S=x+2;r=vl(this,u,e,i,c,d,p,M,f,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),E=Math.min(l.count,m.start+m.count);for(let v=_,u=E;v<u;v+=3){const g=v,y=v+1,x=v+2;r=vl(this,o,e,i,c,d,p,g,y,x),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function Yy(t,e,n,i,r,s,o,a){let l;if(e.side===Ln?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===cs,a),l===null)return null;gl.copy(a),gl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(gl);return c<n.near||c>n.far?null:{distance:c,point:gl.clone(),object:t}}function vl(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,dl),t.getVertexPosition(l,hl),t.getVertexPosition(c,pl);const d=Yy(t,e,n,i,dl,hl,pl,Jm);if(d){const p=new Y;gi.getBarycoord(Jm,dl,hl,pl,p),r&&(d.uv=gi.getInterpolatedAttribute(r,a,l,c,p,new Be)),s&&(d.uv1=gi.getInterpolatedAttribute(s,a,l,c,p,new Be)),o&&(d.normal=gi.getInterpolatedAttribute(o,a,l,c,p,new Y),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new Y,materialIndex:0};gi.getNormal(dl,hl,pl,h.normal),d.face=h,d.barycoord=p}return d}class B_ extends dn{constructor(e=null,n=1,i=1,r,s,o,a,l,c=jt,d=jt,p,h){super(null,o,a,l,c,d,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qm extends tr{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Rs=new xt,jm=new xt,_l=[],e0=new Hr,$y=new xt,Io=new lt,No=new Da;class Ky extends lt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Qm(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,$y)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Hr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Rs),e0.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(e0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Da),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Rs),No.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(No)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),e.ray.intersectsSphere(No)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rs),jm.multiplyMatrices(i,Rs),Io.matrixWorld=jm,Io.raycast(e,_l);for(let o=0,a=_l.length;o<a;o++){const l=_l[o];l.instanceId=s,l.object=this,n.push(l)}_l.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new Qm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new B_(new Float32Array(r*this.count),r,this.count,qh,vi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const $r=new Da,Zy=new Be(.5,.5),xl=new Y;class Aa{constructor(e=new vr,n=new vr,i=new vr,r=new vr,s=new vr,o=new vr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=_i,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],d=s[4],p=s[5],h=s[6],m=s[7],_=s[8],E=s[9],v=s[10],u=s[11],g=s[12],y=s[13],x=s[14],w=s[15];if(r[0].setComponents(c-o,m-d,u-_,w-g).normalize(),r[1].setComponents(c+o,m+d,u+_,w+g).normalize(),r[2].setComponents(c+a,m+p,u+E,w+y).normalize(),r[3].setComponents(c-a,m-p,u-E,w-y).normalize(),i)r[4].setComponents(l,h,v,x).normalize(),r[5].setComponents(c-l,m-h,u-v,w-x).normalize();else if(r[4].setComponents(c-l,m-h,u-v,w-x).normalize(),n===_i)r[5].setComponents(c+l,m+h,u+v,w+x).normalize();else if(n===Ta)r[5].setComponents(l,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($r)}intersectsSprite(e){$r.center.set(0,0,0);const n=Zy.distanceTo(e.center);return $r.radius=.7071067811865476+n,$r.applyMatrix4(e.matrixWorld),this.intersectsSphere($r)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(xl.x=r.normal.x>0?e.max.x:e.min.x,xl.y=r.normal.y>0?e.max.y:e.min.y,xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const t0=new xt;class ep{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];t0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Aa),i[r].setFromProjectionMatrix(t0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Aa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new ep().copy(this)}}class z_ extends dn{constructor(e=[],n=ao,i,r,s,o,a,l,c,d){super(e,n,i,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jy extends dn{constructor(e,n,i,r,s,o,a,l,c){super(e,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uo extends dn{constructor(e,n,i=Oi,r,s,o,a=jt,l=jt,c,d=Or,p=1){if(d!==Or&&d!==Tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:n,depth:p};super(h,r,s,o,a,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class H_ extends uo{constructor(e,n=Oi,i=ao,r,s,o=jt,a=jt,l,c=Or){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,n,i,r,s,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class G_ extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vo extends In{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],d=[],p=[];let h=0,m=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2));function _(E,v,u,g,y,x,w,M,f,S,b){const R=x/f,P=w/S,D=x/2,X=w/2,N=M/2,U=f+1,$=S+1;let C=0,W=0;const G=new Y;for(let J=0;J<$;J++){const V=J*P-X;for(let Z=0;Z<U;Z++){const ie=Z*R-D;G[E]=ie*g,G[v]=V*y,G[u]=N,c.push(G.x,G.y,G.z),G[E]=0,G[v]=0,G[u]=M>0?1:-1,d.push(G.x,G.y,G.z),p.push(Z/f),p.push(1-J/S),C+=1}}for(let J=0;J<S;J++)for(let V=0;V<f;V++){const Z=h+V+U*J,ie=h+V+U*(J+1),k=h+(V+1)+U*(J+1),L=h+(V+1)+U*J;l.push(Z,ie,L),l.push(ie,k,L),W+=6}a.addGroup(m,W,b),m+=W,h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class tp extends In{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],c=new Y,d=new Be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=n;p++,h+=3){const m=i+p/n*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tp(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qc extends In{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],p=[],h=[],m=[];let _=0;const E=[],v=i/2;let u=0;g(),o===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(m,2));function g(){const x=new Y,w=new Y;let M=0;const f=(n-e)/i;for(let S=0;S<=s;S++){const b=[],R=S/s,P=R*(n-e)+e;for(let D=0;D<=r;D++){const X=D/r,N=X*l+a,U=Math.sin(N),$=Math.cos(N);w.x=P*U,w.y=-R*i+v,w.z=P*$,p.push(w.x,w.y,w.z),x.set(U,f,$).normalize(),h.push(x.x,x.y,x.z),m.push(X,1-R),b.push(_++)}E.push(b)}for(let S=0;S<r;S++)for(let b=0;b<s;b++){const R=E[b][S],P=E[b+1][S],D=E[b+1][S+1],X=E[b][S+1];(e>0||b!==0)&&(d.push(R,P,X),M+=3),(n>0||b!==s-1)&&(d.push(P,D,X),M+=3)}c.addGroup(u,M,0),u+=M}function y(x){const w=_,M=new Be,f=new Y;let S=0;const b=x===!0?e:n,R=x===!0?1:-1;for(let D=1;D<=r;D++)p.push(0,v*R,0),h.push(0,R,0),m.push(.5,.5),_++;const P=_;for(let D=0;D<=r;D++){const N=D/r*l+a,U=Math.cos(N),$=Math.sin(N);f.x=b*$,f.y=v*R,f.z=b*U,p.push(f.x,f.y,f.z),h.push(0,R,0),M.x=U*.5+.5,M.y=$*.5*R+.5,m.push(M.x,M.y),_++}for(let D=0;D<r;D++){const X=w+D,N=P+D;x===!0?d.push(N,N+1,X):d.push(N+1,N,X),S+=3}c.addGroup(u,S,x===!0?1:2),u+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yc extends qc{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Yc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class np extends In{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),c(i),d(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const y=new Y,x=new Y,w=new Y;for(let M=0;M<n.length;M+=3)m(n[M+0],y),m(n[M+1],x),m(n[M+2],w),l(y,x,w,g)}function l(g,y,x,w){const M=w+1,f=[];for(let S=0;S<=M;S++){f[S]=[];const b=g.clone().lerp(x,S/M),R=y.clone().lerp(x,S/M),P=M-S;for(let D=0;D<=P;D++)D===0&&S===M?f[S][D]=b:f[S][D]=b.clone().lerp(R,D/P)}for(let S=0;S<M;S++)for(let b=0;b<2*(M-S)-1;b++){const R=Math.floor(b/2);b%2===0?(h(f[S][R+1]),h(f[S+1][R]),h(f[S][R])):(h(f[S][R+1]),h(f[S+1][R+1]),h(f[S+1][R]))}}function c(g){const y=new Y;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(g),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function d(){const g=new Y;for(let y=0;y<s.length;y+=3){g.x=s[y+0],g.y=s[y+1],g.z=s[y+2];const x=v(g)/2/Math.PI+.5,w=u(g)/Math.PI+.5;o.push(x,1-w)}_(),p()}function p(){for(let g=0;g<o.length;g+=6){const y=o[g+0],x=o[g+2],w=o[g+4],M=Math.max(y,x,w),f=Math.min(y,x,w);M>.9&&f<.1&&(y<.2&&(o[g+0]+=1),x<.2&&(o[g+2]+=1),w<.2&&(o[g+4]+=1))}}function h(g){s.push(g.x,g.y,g.z)}function m(g,y){const x=g*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function _(){const g=new Y,y=new Y,x=new Y,w=new Y,M=new Be,f=new Be,S=new Be;for(let b=0,R=0;b<s.length;b+=9,R+=6){g.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),M.set(o[R+0],o[R+1]),f.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),w.copy(g).add(y).add(x).divideScalar(3);const P=v(w);E(M,R+0,g,P),E(f,R+2,y,P),E(S,R+4,x,P)}}function E(g,y,x,w){w<0&&g.x===1&&(o[y]=g.x-1),x.x===0&&x.z===0&&(o[y]=w/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new np(e.vertices,e.indices,e.radius,e.detail)}}class ip extends np{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new ip(e.radius,e.detail)}}class rp extends In{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=tt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],d=1/n,p=new Y,h=new Be,m=new Y,_=new Y,E=new Y;let v=0,u=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,u=e[g+1].y-e[g].y,m.x=u*1,m.y=-v,m.z=u*0,E.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:E.normalize(),l.push(E.x,E.y,E.z);break;default:v=e[g+1].x-e[g].x,u=e[g+1].y-e[g].y,m.x=u*1,m.y=-v,m.z=u*0,_.copy(m),m.x+=E.x,m.y+=E.y,m.z+=E.z,m.normalize(),l.push(m.x,m.y,m.z),E.copy(_)}for(let g=0;g<=n;g++){const y=i+g*d*r,x=Math.sin(y),w=Math.cos(y);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*x,p.y=e[M].y,p.z=e[M].x*w,o.push(p.x,p.y,p.z),h.x=g/n,h.y=M/(e.length-1),a.push(h.x,h.y);const f=l[3*M+0]*x,S=l[3*M+1],b=l[3*M+0]*w;c.push(f,S,b)}}for(let g=0;g<n;g++)for(let y=0;y<e.length-1;y++){const x=y+g*e.length,w=x,M=x+e.length,f=x+e.length+1,S=x+1;s.push(w,M,S),s.push(f,S,M)}this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rp(e.points,e.segments,e.phiStart,e.phiLength)}}class Bn extends In{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,d=l+1,p=e/a,h=n/l,m=[],_=[],E=[],v=[];for(let u=0;u<d;u++){const g=u*h-o;for(let y=0;y<c;y++){const x=y*p-s;_.push(x,-g,0),E.push(0,0,1),v.push(y/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let g=0;g<a;g++){const y=g+c*u,x=g+c*(u+1),w=g+1+c*(u+1),M=g+1+c*u;m.push(y,x,M),m.push(x,w,M)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(E,3)),this.setAttribute("uv",new pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class sp extends In{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const d=[],p=new Y,h=new Y,m=[],_=[],E=[],v=[];for(let u=0;u<=i;u++){const g=[],y=u/i,x=o+y*a,w=e*Math.cos(x),M=Math.sqrt(e*e-w*w);let f=0;u===0&&o===0?f=.5/n:u===i&&l===Math.PI&&(f=-.5/n);for(let S=0;S<=n;S++){const b=S/n,R=r+b*s;p.x=-M*Math.cos(R),p.y=w,p.z=M*Math.sin(R),_.push(p.x,p.y,p.z),h.copy(p).normalize(),E.push(h.x,h.y,h.z),v.push(b+f,1-y),g.push(c++)}d.push(g)}for(let u=0;u<i;u++)for(let g=0;g<n;g++){const y=d[u][g+1],x=d[u][g],w=d[u+1][g],M=d[u+1][g+1];(u!==0||o>0)&&m.push(y,x,M),(u!==i-1||l<Math.PI)&&m.push(x,w,M)}this.setIndex(m),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(E,3)),this.setAttribute("uv",new pt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sp(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class op extends In{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],d=[],p=[],h=new Y,m=new Y,_=new Y;for(let E=0;E<=i;E++){const v=o+E/i*a;for(let u=0;u<=r;u++){const g=u/r*s;m.x=(e+n*Math.cos(v))*Math.cos(g),m.y=(e+n*Math.cos(v))*Math.sin(g),m.z=n*Math.sin(v),c.push(m.x,m.y,m.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),_.subVectors(m,h).normalize(),d.push(_.x,_.y,_.z),p.push(u/r),p.push(E/i)}}for(let E=1;E<=i;E++)for(let v=1;v<=r;v++){const u=(r+1)*E+v-1,g=(r+1)*(E-1)+v-1,y=(r+1)*(E-1)+v,x=(r+1)*E+v;l.push(u,g,x),l.push(g,y,x)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new op(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function fo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(n0(r))r.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(n0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function _n(t){const e={};for(let n=0;n<t.length;n++){const i=fo(t[n]);for(const r in i)e[r]=i[r]}return e}function n0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Qy(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function V_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const jy={clone:fo,merge:_n};var e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends Gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=t1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=Qy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class n1 extends ds{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pi extends Gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class i1 extends Gr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class i0 extends Gr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class r1 extends Gr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class s1 extends Gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class o1 extends Gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $c extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class W_ extends $c{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Ju=new xt,r0=new Y,s0=new Y;class X_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Aa,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;r0.setFromMatrixPosition(e.matrixWorld),n.position.copy(r0),s0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(s0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Ju.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ju,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ta||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),n.multiply(Ju)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Sl=new Y,Ml=new go,Ti=new Y;class q_ extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sl,Ml,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Sl,Ml,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hr=new Y,o0=new Be,a0=new Be;class zn extends q_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=kd*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kd*2*Math.atan(Math.tan(bu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,n){return this.getViewBounds(e,o0,a0),n.subVectors(a0,o0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(bu*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class a1 extends X_{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}}class Bd extends $c{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new a1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Y_ extends q_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class l1 extends X_{constructor(){super(new Y_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zd extends $c{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new l1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Cs=-90,bs=1;class Hd extends Kt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zn(Cs,bs,e,n);r.layers=this.layers,this.add(r);const s=new zn(Cs,bs,e,n);s.layers=this.layers,this.add(s);const o=new zn(Cs,bs,e,n);o.layers=this.layers,this.add(o);const a=new zn(Cs,bs,e,n);a.layers=this.layers,this.add(a);const l=new zn(Cs,bs,e,n);l.layers=this.layers,this.add(l);const c=new zn(Cs,bs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,d]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(p,h,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class c1 extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function l0(t,e,n,i){const r=u1(i);switch(n){case C_:return t*e;case qh:return t*e/r.components*r.byteLength;case Yh:return t*e/r.components*r.byteLength;case us:return t*e*2/r.components*r.byteLength;case $h:return t*e*2/r.components*r.byteLength;case b_:return t*e*3/r.components*r.byteLength;case Ni:return t*e*4/r.components*r.byteLength;case Kh:return t*e*4/r.components*r.byteLength;case Wl:case Xl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ql:case Yl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case cd:case fd:return Math.max(t,16)*Math.max(e,8)/4;case ld:case ud:return Math.max(t,8)*Math.max(e,8)/2;case dd:case hd:case md:case gd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case pd:case yc:case vd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case _d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Md:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case yd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ed:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case wd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Td:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Ad:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Cd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case bd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Pd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Ld:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Id:case Nd:case Dd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Ud:case Fd:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ec:case Od:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function u1(t){switch(t){case Hn:case w_:return{byteLength:1,components:1};case wa:case T_:case ki:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case Oi:case Vh:case vi:return{byteLength:4,components:1};case A_:case R_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hh}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $_(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function f1(t){const e=new WeakMap;function n(a,l){const c=a.array,d=a.usage,p=c.byteLength,h=t.createBuffer();t.bindBuffer(l,h),t.bufferData(l,c,d),a.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,c){const d=l.array,p=l.updateRanges;if(t.bindBuffer(c,a),p.length===0)t.bufferSubData(c,0,d);else{p.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<p.length;m++){const _=p[h],E=p[m];E.start<=_.start+_.count+1?_.count=Math.max(_.count,E.start+E.count-_.start):(++h,p[h]=E)}p.length=h+1;for(let m=0,_=p.length;m<_;m++){const E=p[m];t.bufferSubData(c,E.start*d.BYTES_PER_ELEMENT,d,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var d1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_1=`#ifdef USE_AOMAP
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
#endif`,x1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,A1=`#ifdef USE_BUMPMAP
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
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U1=`#define PI 3.141592653589793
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
} // validated`,F1=`vec3 transformedNormal = objectNormal;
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
#endif`,O1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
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
}`,j1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iE=`#ifdef USE_ENVMAP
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
#endif`,rE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lE=`PhysicalMaterial material;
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
#endif`,cE=`uniform sampler2D dfgLUT;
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
}`,uE=`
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
#endif`,fE=`#if defined( RE_IndirectDiffuse )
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
#endif`,dE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_E=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,SE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ME=`#if defined( USE_POINTS_UV )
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
#endif`,yE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,EE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,TE=`#if defined( USE_MORPHCOLORS )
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
#endif`,AE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RE=`#ifdef USE_MORPHTARGETS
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
#endif`,CE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,LE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DE=`#ifdef USE_NORMALMAP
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
#endif`,UE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,WE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,XE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$E=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,KE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZE=`float getShadowMask() {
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
}`,JE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QE=`#ifdef USE_SKINNING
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
#endif`,jE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ew=`#ifdef USE_SKINNING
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
#endif`,tw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sw=`#ifdef USE_TRANSMISSION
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
#endif`,ow=`#ifdef USE_TRANSMISSION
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
#endif`,aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dw=`uniform sampler2D t2D;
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
}`,hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pw=`uniform float backgroundBlurriness;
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
}`,mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vw=`#include <common>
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
}`,_w=`#if DEPTH_PACKING == 3200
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
}`,xw=`#define DISTANCE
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
}`,Sw=`#define DISTANCE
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
}`,Mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ew=`uniform float scale;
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
}`,ww=`uniform vec3 diffuse;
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
}`,Tw=`#include <common>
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
}`,Aw=`uniform vec3 diffuse;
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
}`,Rw=`#define LAMBERT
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
}`,Cw=`#define LAMBERT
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
}`,bw=`#define MATCAP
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
}`,Pw=`#define MATCAP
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
}`,Lw=`#define NORMAL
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
}`,Iw=`#define NORMAL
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
}`,Nw=`#define PHONG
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
}`,Dw=`#define PHONG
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
}`,Uw=`#define STANDARD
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
}`,Fw=`#define STANDARD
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
}`,Ow=`#define TOON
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
}`,kw=`#define TOON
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
}`,Bw=`uniform float size;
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
}`,zw=`uniform vec3 diffuse;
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
}`,Hw=`#include <common>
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
}`,Gw=`uniform vec3 color;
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
}`,Vw=`uniform float rotation;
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
}`,Ww=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:d1,alphahash_pars_fragment:h1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:v1,aomap_fragment:_1,aomap_pars_fragment:x1,batching_pars_vertex:S1,batching_vertex:M1,begin_vertex:y1,beginnormal_vertex:E1,bsdfs:w1,iridescence_fragment:T1,bumpmap_pars_fragment:A1,clipping_planes_fragment:R1,clipping_planes_pars_fragment:C1,clipping_planes_pars_vertex:b1,clipping_planes_vertex:P1,color_fragment:L1,color_pars_fragment:I1,color_pars_vertex:N1,color_vertex:D1,common:U1,defaultnormal_vertex:F1,displacementmap_pars_vertex:O1,displacementmap_vertex:k1,emissivemap_fragment:B1,emissivemap_pars_fragment:z1,colorspace_fragment:H1,colorspace_pars_fragment:G1,envmap_fragment:V1,envmap_common_pars_fragment:W1,envmap_pars_fragment:X1,envmap_pars_vertex:q1,envmap_physical_pars_fragment:iE,envmap_vertex:Y1,fog_vertex:$1,fog_pars_vertex:K1,fog_fragment:Z1,fog_pars_fragment:J1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:j1,lights_lambert_fragment:eE,lights_lambert_pars_fragment:tE,lights_pars_begin:nE,lights_toon_fragment:rE,lights_toon_pars_fragment:sE,lights_phong_fragment:oE,lights_phong_pars_fragment:aE,lights_physical_fragment:lE,lights_physical_pars_fragment:cE,lights_fragment_begin:uE,lights_fragment_maps:fE,lights_fragment_end:dE,lightprobes_pars_fragment:hE,logdepthbuf_fragment:pE,logdepthbuf_pars_fragment:mE,logdepthbuf_pars_vertex:gE,logdepthbuf_vertex:vE,map_fragment:_E,map_pars_fragment:xE,map_particle_fragment:SE,map_particle_pars_fragment:ME,metalnessmap_fragment:yE,metalnessmap_pars_fragment:EE,morphinstance_vertex:wE,morphcolor_vertex:TE,morphnormal_vertex:AE,morphtarget_pars_vertex:RE,morphtarget_vertex:CE,normal_fragment_begin:bE,normal_fragment_maps:PE,normal_pars_fragment:LE,normal_pars_vertex:IE,normal_vertex:NE,normalmap_pars_fragment:DE,clearcoat_normal_fragment_begin:UE,clearcoat_normal_fragment_maps:FE,clearcoat_pars_fragment:OE,iridescence_pars_fragment:kE,opaque_fragment:BE,packing:zE,premultiplied_alpha_fragment:HE,project_vertex:GE,dithering_fragment:VE,dithering_pars_fragment:WE,roughnessmap_fragment:XE,roughnessmap_pars_fragment:qE,shadowmap_pars_fragment:YE,shadowmap_pars_vertex:$E,shadowmap_vertex:KE,shadowmask_pars_fragment:ZE,skinbase_vertex:JE,skinning_pars_vertex:QE,skinning_vertex:jE,skinnormal_vertex:ew,specularmap_fragment:tw,specularmap_pars_fragment:nw,tonemapping_fragment:iw,tonemapping_pars_fragment:rw,transmission_fragment:sw,transmission_pars_fragment:ow,uv_pars_fragment:aw,uv_pars_vertex:lw,uv_vertex:cw,worldpos_vertex:uw,background_vert:fw,background_frag:dw,backgroundCube_vert:hw,backgroundCube_frag:pw,cube_vert:mw,cube_frag:gw,depth_vert:vw,depth_frag:_w,distance_vert:xw,distance_frag:Sw,equirect_vert:Mw,equirect_frag:yw,linedashed_vert:Ew,linedashed_frag:ww,meshbasic_vert:Tw,meshbasic_frag:Aw,meshlambert_vert:Rw,meshlambert_frag:Cw,meshmatcap_vert:bw,meshmatcap_frag:Pw,meshnormal_vert:Lw,meshnormal_frag:Iw,meshphong_vert:Nw,meshphong_frag:Dw,meshphysical_vert:Uw,meshphysical_frag:Fw,meshtoon_vert:Ow,meshtoon_frag:kw,points_vert:Bw,points_frag:zw,shadow_vert:Hw,shadow_frag:Gw,sprite_vert:Vw,sprite_frag:Ww},Te={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},bi={basic:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:_n([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:_n([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:_n([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:_n([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:_n([Te.points,Te.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:_n([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:_n([Te.common,Te.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:_n([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:_n([Te.sprite,Te.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:_n([Te.common,Te.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:_n([Te.lights,Te.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};bi.physical={uniforms:_n([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const yl={r:0,b:0,g:0},Xw=new xt,K_=new Ve;K_.set(-1,0,0,0,1,0,0,0,1);function qw(t,e,n,i,r,s){const o=new Oe(0);let a=r===!0?0:1,l,c,d=null,p=0,h=null;function m(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const x=g.backgroundBlurriness>0;y=e.get(y,x)}return y}function _(g){let y=!1;const x=m(g);x===null?v(o,a):x&&x.isColor&&(v(x,1),y=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function E(g,y){const x=m(y);x&&x.isCubeTexture?(c===void 0&&(c=new lt(new vo(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:fo(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,M,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xw.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(K_),c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ct,(d!==x||p!==x.version||h!==t.toneMapping)&&(c.material.needsUpdate=!0,d=x,p=x.version,h=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new lt(new Bn(2,2),new ds({name:"BackgroundMaterial",uniforms:fo(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||p!==x.version||h!==t.toneMapping)&&(l.material.needsUpdate=!0,d=x,p=x.version,h=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(yl,V_(t)),n.buffers.color.setClear(yl.r,yl.g,yl.b,y,s)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:_,addToRenderList:E,dispose:u}}function Yw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(P,D,X,N,U){let $=!1;const C=p(P,N,X,D);s!==C&&(s=C,c(s.object)),$=m(P,N,X,U),$&&_(P,N,X,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(P,D,X,N),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function d(P){return t.deleteVertexArray(P)}function p(P,D,X,N){const U=N.wireframe===!0;let $=i[D.id];$===void 0&&($={},i[D.id]=$);const C=P.isInstancedMesh===!0?P.id:0;let W=$[C];W===void 0&&(W={},$[C]=W);let G=W[X.id];G===void 0&&(G={},W[X.id]=G);let J=G[U];return J===void 0&&(J=h(l()),G[U]=J),J}function h(P){const D=[],X=[],N=[];for(let U=0;U<n;U++)D[U]=0,X[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:N,object:P,attributes:{},index:null}}function m(P,D,X,N){const U=s.attributes,$=D.attributes;let C=0;const W=X.getAttributes();for(const G in W)if(W[G].location>=0){const V=U[G];let Z=$[G];if(Z===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),V===void 0||V.attribute!==Z||Z&&V.data!==Z.data)return!0;C++}return s.attributesNum!==C||s.index!==N}function _(P,D,X,N){const U={},$=D.attributes;let C=0;const W=X.getAttributes();for(const G in W)if(W[G].location>=0){let V=$[G];V===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(V=P.instanceColor));const Z={};Z.attribute=V,V&&V.data&&(Z.data=V.data),U[G]=Z,C++}s.attributes=U,s.attributesNum=C,s.index=N}function E(){const P=s.newAttributes;for(let D=0,X=P.length;D<X;D++)P[D]=0}function v(P){u(P,0)}function u(P,D){const X=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;X[P]=1,N[P]===0&&(t.enableVertexAttribArray(P),N[P]=1),U[P]!==D&&(t.vertexAttribDivisor(P,D),U[P]=D)}function g(){const P=s.newAttributes,D=s.enabledAttributes;for(let X=0,N=D.length;X<N;X++)D[X]!==P[X]&&(t.disableVertexAttribArray(X),D[X]=0)}function y(P,D,X,N,U,$,C){C===!0?t.vertexAttribIPointer(P,D,X,U,$):t.vertexAttribPointer(P,D,X,N,U,$)}function x(P,D,X,N){E();const U=N.attributes,$=X.getAttributes(),C=D.defaultAttributeValues;for(const W in $){const G=$[W];if(G.location>=0){let J=U[W];if(J===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),J!==void 0){const V=J.normalized,Z=J.itemSize,ie=e.get(J);if(ie===void 0)continue;const k=ie.buffer,L=ie.type,B=ie.bytesPerElement,z=L===t.INT||L===t.UNSIGNED_INT||J.gpuType===Vh;if(J.isInterleavedBufferAttribute){const ee=J.data,le=ee.isInterleavedBuffer===!0?ee.stride:ee.itemSize,Ue=J.offset;if(ee.isInstancedInterleavedBuffer||ee.isInstancedBufferAttribute){for(let Re=0;Re<G.locationSize;Re++)u(G.location+Re,ee.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Re=0;Re<G.locationSize;Re++)v(G.location+Re);t.bindBuffer(t.ARRAY_BUFFER,k);for(let Re=0;Re<G.locationSize;Re++)y(G.location+Re,Z/G.locationSize,L,V,le*B,(Ue+Z/G.locationSize*Re)*B,z)}else{if(J.isInstancedBufferAttribute){for(let ee=0;ee<G.locationSize;ee++)u(G.location+ee,J.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ee=0;ee<G.locationSize;ee++)v(G.location+ee);t.bindBuffer(t.ARRAY_BUFFER,k);for(let ee=0;ee<G.locationSize;ee++)y(G.location+ee,Z/G.locationSize,L,V,Z*B,Z/G.locationSize*ee*B,z)}}else if(C!==void 0){const V=C[W];if(V!==void 0)switch(V.length){case 2:t.vertexAttrib2fv(G.location,V);break;case 3:t.vertexAttrib3fv(G.location,V);break;case 4:t.vertexAttrib4fv(G.location,V);break;default:t.vertexAttrib1fv(G.location,V)}}}}g()}function w(){b();for(const P in i){const D=i[P];for(const X in D){const N=D[X];for(const U in N){const $=N[U];for(const C in $)d($[C].object),delete $[C];delete N[U]}}delete i[P]}}function M(P){if(i[P.id]===void 0)return;const D=i[P.id];for(const X in D){const N=D[X];for(const U in N){const $=N[U];for(const C in $)d($[C].object),delete $[C];delete N[U]}}delete i[P.id]}function f(P){for(const D in i){const X=i[D];for(const N in X){const U=X[N];if(U[P.id]===void 0)continue;const $=U[P.id];for(const C in $)d($[C].object),delete $[C];delete U[P.id]}}}function S(P){for(const D in i){const X=i[D],N=P.isInstancedMesh===!0?P.id:0,U=X[N];if(U!==void 0){for(const $ in U){const C=U[$];for(const W in C)d(C[W].object),delete C[W];delete U[$]}delete X[N],Object.keys(X).length===0&&delete i[D]}}}function b(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:f,initAttributes:E,enableAttribute:v,disableUnusedAttributes:g}}function $w(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,d){d!==0&&(t.drawArraysInstanced(i,l,c,d),n.update(c,i,d))}function a(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let m=0;m<d;m++)h+=c[m];n.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Kw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(f){return!(f!==Ni&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){const S=f===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Hn&&f!==vi&&!S&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(He("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:x,maxSamples:w,samples:M}}function Zw(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new vr,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const m=p.length!==0||h||i!==0||r;return r=h,i=p.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){n=d(p,h,0)},this.setState=function(p,h,m){const _=p.clippingPlanes,E=p.clipIntersection,v=p.clipShadows,u=t.get(p);if(!r||_===null||_.length===0||s&&!v)s?d(null):c();else{const g=s?0:i,y=g*4;let x=u.clippingState||null;l.value=x,x=d(_,h,y,m);for(let w=0;w!==y;++w)x[w]=n[w];u.clippingState=x,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,h,m,_){const E=p!==null?p.length:0;let v=null;if(E!==0){if(v=l.value,_!==!0||v===null){const u=m+E*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<u)&&(v=new Float32Array(u));for(let y=0,x=m;y!==E;++y,x+=4)o.copy(p[y]).applyMatrix4(g,a),o.normal.toArray(v,x),v[x+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,v}}class ap extends Fi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new z_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vo(5,5,5),s=new ds({name:"CubemapFromEquirect",uniforms:fo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:Js});s.uniforms.tEquirect.value=n;const o=new lt(r,s),a=n.minFilter;return n.minFilter===wr&&(n.minFilter=Rn),new Hd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const c0=256,Jw=3,Qw=20,Z_=256,J_=16,jw=3,eT=new Y,tT=new Oe;class Ra{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hd(1,10,null),this._boxMesh=new lt(new vo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=eT}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,E=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(e.background=l.getClearColor(tT));const v=new Hd(i,r,d);return v.position.copy(a),v.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=_,e.background=E,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=d0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(c0,wy(e))}_fromTexture(e,n){e.mapping===ao||e.mapping===ya?this._setSize(e.image.length===0?c0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=u0(e,!1,!1),i=Math.log2(e)-Jw;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=u0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ao||e.mapping===ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=d0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nT(),this._integrationMaterial=iT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/J_);for(let o=0;o<=i;o++){const a=Ra.lodToRoughness(o,i);if(o>i-jw)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(Z_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=rT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function u0(t,e,n){return new ap(t,{minFilter:wr,generateMipmaps:e,type:ki,colorSpace:wc,depthBuffer:n})}function Ua(t,e,n){return new ds({name:t,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:n,side:Ln,blending:Js,depthTest:!1,depthWrite:!1})}function nT(){return Ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Z_}u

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
	`)}function iT(){return Ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J_}},`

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
	`)}function rT(){return Ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qw}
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
	`)}function f0(){return Ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function d0(){return Ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(h,m=!1){return h==null?null:m?o(h):s(h)}function s(h){if(h&&h.isTexture){const m=h.mapping;if(m===Tu||m===Au)if(e.has(h)){const _=e.get(h).texture;return a(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const E=new ap(_.height);return E.fromEquirectangularTexture(t,h),e.set(h,E),h.addEventListener("dispose",c),a(E.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const m=h.mapping,_=m===Tu||m===Au,E=m===ao||m===ya;if(_||E){let v=n.get(h);const u=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return i===null&&(i=new Ra(t)),v=_?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,n.set(h,v),v.texture;if(v!==void 0)return v.texture;{const g=h.image;return _&&g&&g.height>0||E&&g&&l(g)?(i===null&&(i=new Ra(t)),v=_?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,n.set(h,v),h.addEventListener("dispose",d),v.texture):null}}}return h}function a(h,m){return m===Tu?h.mapping=ao:m===Au&&(h.mapping=ya),h}function l(h){let m=0;const _=6;for(let E=0;E<_;E++)h[E]!==void 0&&m++;return m===_}function c(h){const m=h.target;m.removeEventListener("dispose",c);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function d(h){const m=h.target;m.removeEventListener("dispose",d);const _=n.get(m);_!==void 0&&(n.delete(m),_.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function oT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&$l("WebGLRenderer: "+i+" extension not supported."),r}}}function aT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const E=s.get(_);E&&(e.remove(E),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,E){return r[E.id]!==void 0||(E.addEventListener("dispose",a),r[E.id]=new WeakRef(E),o.register(E,E.id,E),n.memory.geometries++),E}function d(_){const E=_.attributes;for(const v in E)e.update(E[v],t.ARRAY_BUFFER)}function p(_){const E=_.index,v=_.attributes.position;let u=0;if(v===void 0)return;const g=E!==null?E.array.length:v.array.length/3-1,y=v.count>=65535?k_:O_,x=new y(Math.ceil(g/3)*6,1),w=x.array;if(E!==null){const f=E.array;u=E.version;for(let S=0,b=0;S<g;S+=3){const R=f[S+0],P=f[S+1],D=f[S+2];w[b++]=R,w[b++]=P,w[b++]=P,w[b++]=D,w[b++]=D,w[b++]=R}}else{u=v.version;for(let f=0,S=0;f<g;f+=3){const b=f+0,R=f+1,P=f+2;w[S++]=b,w[S++]=R,w[S++]=R,w[S++]=P,w[S++]=P,w[S++]=b}}x.version=u;const M=s.get(_);M&&e.remove(M),s.set(_,x)}function h(_){const E=s.get(_);if(E){const v=_.index;v!==null&&E.version<v.version&&p(_)}else p(_);return s.get(_)}function m(){for(const _ in r){const E=r[_].deref();E!==void 0&&l(E)}}return{get:c,update:d,getWireframeAttribute:h,dispose:m}}function lT(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,h){t.drawElements(i,h,s,p*o),n.update(h,i,1)}function c(p,h,m){m!==0&&(t.drawElementsInstanced(i,h,s,p*o,m),n.update(h,i,m))}function d(p,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,m);let E=0;for(let v=0;v<m;v++)E+=h[v];n.update(E,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function cT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function uT(t,e,n){const i=new WeakMap,r=new At;function s(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=d!==void 0?d.length:0;let h=i.get(a);if(h===void 0||h.count!==p){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var m=R;h!==void 0&&h.texture.dispose();const _=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),E===!0&&(x=2),v===!0&&(x=3);let w=a.attributes.position.count*x,M=1;w>e.maxTextureSize&&(M=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const f=new Float32Array(w*M*4*p),S=new D_(f,w,M,p);S.type=vi,S.needsUpdate=!0;const b=x*4;for(let P=0;P<p;P++){const D=u[P],X=g[P],N=y[P],U=w*M*4*P;for(let $=0;$<D.count;$++){const C=$*b;_===!0&&(r.fromBufferAttribute(D,$),f[U+C+0]=r.x,f[U+C+1]=r.y,f[U+C+2]=r.z,f[U+C+3]=0),E===!0&&(r.fromBufferAttribute(X,$),f[U+C+4]=r.x,f[U+C+5]=r.y,f[U+C+6]=r.z,f[U+C+7]=0),v===!0&&(r.fromBufferAttribute(N,$),f[U+C+8]=r.x,f[U+C+9]=r.y,f[U+C+10]=r.z,f[U+C+11]=N.itemSize===4?r.w:1)}}h={count:p,texture:S,size:new Be(w,M)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let v=0;v<c.length;v++)_+=c[v];const E=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",E),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}return{update:s}}function fT(t,e,n,i,r){let s=new WeakMap;function o(c){const d=r.render.frame,p=c.geometry,h=e.get(c,p);if(s.get(h)!==d&&(e.update(h),s.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==d&&(m.update(),s.set(m,d))}return h}function a(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:o,dispose:a}}const dT={[v_]:"LINEAR_TONE_MAPPING",[__]:"REINHARD_TONE_MAPPING",[x_]:"CINEON_TONE_MAPPING",[Gh]:"ACES_FILMIC_TONE_MAPPING",[M_]:"AGX_TONE_MAPPING",[y_]:"NEUTRAL_TONE_MAPPING",[S_]:"CUSTOM_TONE_MAPPING"};function hT(t,e,n,i,r,s){const o=new Fi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const d=new In;d.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new pt([0,2,0,0,2,0],2));const p=new n1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new lt(d,p),m=new Y_(-1,1,1,-1,0,1);let _=null,E=null,v=!1,u,g=null,y=[],x=!1;this.setSize=function(w,M){o.setSize(w,M),a!==null&&a.setSize(w,M),l!==null&&l.setSize(w,M);for(let f=0;f<y.length;f++){const S=y[f];S.setSize&&S.setSize(w,M)}},this.setEffects=function(w){y=w,x=y.length>0&&y[0].isRenderPass===!0;const M=o.width,f=o.height;y.length>0&&a===null&&(a=new Fi(M,f,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new Fi(M,f,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(b=>b.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new uo(M,f),s===!0&&(c.format=Tr,c.type=lo)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let b=0;b<y.length;b++){const R=y[b];R.setSize&&R.setSize(M,f),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,M){if(v||w.toneMapping===ji&&y.length===0)return!1;if(g=M,M!==null){const f=M.width,S=M.height;(o.width!==f||o.height!==S)&&this.setSize(f,S)}return x===!1&&w.setRenderTarget(o),u=w.toneMapping,w.toneMapping=ji,!0},this.hasRenderPass=function(){return x},this.end=function(w,M){w.toneMapping=u,v=!0;let f=o,S=a;for(let b=0;b<y.length;b++){const R=y[b];R.enabled!==!1&&(R.render(w,S,f,M),R.needsSwap!==!1&&(f=S,S=S===a?l:a))}if(_!==w.outputColorSpace||E!==w.toneMapping){_=w.outputColorSpace,E=w.toneMapping,p.defines={},nt.getTransfer(_)===ct&&(p.defines.SRGB_TRANSFER="");const b=dT[E];b&&(p.defines[b]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=f.texture,w.setRenderTarget(g),w.render(h,m),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}const Q_=new dn,j_=new uo(1,1),ex=new H_(1),tx=new D_,nx=new Iy,ix=new z_,h0=[],p0=[],m0=new Float32Array(16),g0=new Float32Array(9),v0=new Float32Array(4);function _o(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=h0[r];if(s===void 0&&(s=new Float32Array(r),h0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Gt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Vt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Kc(t,e){let n=p0[e];n===void 0&&(n=new Int32Array(e),p0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function pT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function mT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2fv(this.addr,e),Vt(n,e)}}function gT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Gt(n,e))return;t.uniform3fv(this.addr,e),Vt(n,e)}}function vT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4fv(this.addr,e),Vt(n,e)}}function _T(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Vt(n,e)}else{if(Gt(n,i))return;v0.set(i),t.uniformMatrix2fv(this.addr,!1,v0),Vt(n,i)}}function xT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Vt(n,e)}else{if(Gt(n,i))return;g0.set(i),t.uniformMatrix3fv(this.addr,!1,g0),Vt(n,i)}}function ST(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Gt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Vt(n,e)}else{if(Gt(n,i))return;m0.set(i),t.uniformMatrix4fv(this.addr,!1,m0),Vt(n,i)}}function MT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function yT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2iv(this.addr,e),Vt(n,e)}}function ET(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Gt(n,e))return;t.uniform3iv(this.addr,e),Vt(n,e)}}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4iv(this.addr,e),Vt(n,e)}}function TT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Gt(n,e))return;t.uniform2uiv(this.addr,e),Vt(n,e)}}function RT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Gt(n,e))return;t.uniform3uiv(this.addr,e),Vt(n,e)}}function CT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Gt(n,e))return;t.uniform4uiv(this.addr,e),Vt(n,e)}}function Zc(t){return t.version===0&&(t.compareFunction=I_,t.needsUpdate=!0),t}function bT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Zc(j_):s=Q_,n.setTexture2D(e||s,r)}function PT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||nx,r)}function LT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Zc(ex):s=ix,n.setTextureCube(e||s,r)}function IT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||tx,r)}function NT(t){switch(t){case 5126:return pT;case 35664:return mT;case 35665:return gT;case 35666:return vT;case 35674:return _T;case 35675:return xT;case 35676:return ST;case 5124:case 35670:return MT;case 35667:case 35671:return yT;case 35668:case 35672:return ET;case 35669:case 35673:return wT;case 5125:return TT;case 36294:return AT;case 36295:return RT;case 36296:return CT;case 35678:case 36198:case 36298:case 36306:case 35682:return bT;case 35679:case 36299:case 36307:return PT;case 35680:case 36300:case 36308:case 36293:return LT;case 36289:case 36303:case 36311:case 36292:return IT}}function DT(t,e){t.uniform1fv(this.addr,e)}function UT(t,e){const n=_o(e,this.size,2);t.uniform2fv(this.addr,n)}function FT(t,e){const n=_o(e,this.size,3);t.uniform3fv(this.addr,n)}function OT(t,e){const n=_o(e,this.size,4);t.uniform4fv(this.addr,n)}function kT(t,e){const n=_o(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function BT(t,e){const n=_o(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function zT(t,e){const n=_o(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function HT(t,e){t.uniform1iv(this.addr,e)}function GT(t,e){t.uniform2iv(this.addr,e)}function VT(t,e){t.uniform3iv(this.addr,e)}function WT(t,e){t.uniform4iv(this.addr,e)}function XT(t,e){t.uniform1uiv(this.addr,e)}function qT(t,e){t.uniform2uiv(this.addr,e)}function YT(t,e){t.uniform3uiv(this.addr,e)}function $T(t,e){t.uniform4uiv(this.addr,e)}function KT(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Zc(j_):o=Q_;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function ZT(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||nx,s[o])}function JT(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Zc(ex):o=ix;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function QT(t,e,n){const i=this.cache,r=e.length,s=Kc(n,r);Gt(i,s)||(t.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||tx,s[o])}function jT(t){switch(t){case 5126:return DT;case 35664:return UT;case 35665:return FT;case 35666:return OT;case 35674:return kT;case 35675:return BT;case 35676:return zT;case 5124:case 35670:return HT;case 35667:case 35671:return GT;case 35668:case 35672:return VT;case 35669:case 35673:return WT;case 5125:return XT;case 36294:return qT;case 36295:return YT;case 36296:return $T;case 35678:case 36198:case 36298:case 36306:case 35682:return KT;case 35679:case 36299:case 36307:return ZT;case 35680:case 36300:case 36308:case 36293:return JT;case 36289:case 36303:case 36311:case 36292:return QT}}class eA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=NT(n.type)}}class tA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=jT(n.type)}}class nA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const Qu=/(\w+)(\])?(\[|\.)?/g;function _0(t,e){t.seq.push(e),t.map[e.id]=e}function iA(t,e,n){const i=t.name,r=i.length;for(Qu.lastIndex=0;;){const s=Qu.exec(i),o=Qu.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){_0(n,c===void 0?new eA(a,t,e):new tA(a,t,e));break}else{let p=n.map[a];p===void 0&&(p=new nA(a),_0(n,p)),n=p}}}class Kl{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);iA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function x0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const rA=37297;let sA=0;function oA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const S0=new Ve;function aA(t){nt._getMatrix(S0,nt.workingColorSpace,t);const e=`mat3( ${S0.elements.map(n=>n.toFixed(4))} )`;switch(nt.getTransfer(t)){case Tc:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function M0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+oA(t.getShaderSource(e),a)}else return s}function lA(t,e){const n=aA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cA={[v_]:"Linear",[__]:"Reinhard",[x_]:"Cineon",[Gh]:"ACESFilmic",[M_]:"AgX",[y_]:"Neutral",[S_]:"Custom"};function uA(t,e){const n=cA[e];return n===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const El=new Y;function fA(){nt.getLuminanceCoefficients(El);const t=El.x.toFixed(4),e=El.y.toFixed(4),n=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function hA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function pA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Wo(t){return t!==""}function y0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function E0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(t){return t.replace(mA,gA)}function gA(t,e){const n=Ze[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gd(n)}const vA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(t){return t.replace(vA,_A)}function _A(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function T0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const xA={[Vl]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function SA(t){return xA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const MA={[ya]:"ENVMAP_MODE_REFRACTION"};function yA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":MA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const EA={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[ay]:"ENVMAP_BLENDING_MIX",[ly]:"ENVMAP_BLENDING_ADD"};function wA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":EA[t.combine]||"ENVMAP_BLENDING_NONE"}function TA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=SA(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=yA(n),p=wA(n),h=dA(n),m=hA(s),_=r.createProgram();let E,v,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(E=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Wo).join(`
`),E.length>0&&(E+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Wo).join(`
`),v.length>0&&(v+=`
`)):(E=[T0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),v=[T0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ji?"#define TONE_MAPPING":"",n.toneMapping!==ji?Ze.tonemapping_pars_fragment:"",n.toneMapping!==ji?uA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,lA("linearToOutputTexel",n.outputColorSpace),fA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wo).join(`
`)),o=Gd(o),o=y0(o,n),o=E0(o,n),a=Gd(a),a=y0(a,n),a=E0(a,n),o=w0(o),a=w0(a),n.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,E=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,v=["#define varying in",n.glslVersion===Um?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Um?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=u+E+o,y=u+v+a,x=x0(r,r.VERTEX_SHADER,g),w=x0(r,r.FRAGMENT_SHADER,y);r.attachShader(_,x),r.attachShader(_,w),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function M(R){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",D=r.getShaderInfoLog(x)||"",X=r.getShaderInfoLog(w)||"",N=P.trim(),U=D.trim(),$=X.trim();let C=!0,W=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(C=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,x,w);else{const G=M0(r,x,"vertex"),J=M0(r,w,"fragment");at("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+G+`
`+J)}else N!==""?He("WebGLProgram: Program Info Log:",N):(U===""||$==="")&&(W=!1);W&&(R.diagnostics={runnable:C,programLog:N,vertexShader:{log:U,prefix:E},fragmentShader:{log:$,prefix:v}})}r.deleteShader(x),r.deleteShader(w),f=new Kl(r,_),S=pA(r,_)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(_,rA)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=w,this}let AA=0;class RA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new CA(e),n.set(e,i)),i}}class CA{constructor(e){this.id=AA++,this.code=e,this.usedTimes=0}}function bA(t){return t===us||t===yc||t===Ec}function PA(t,e,n,i,r,s){const o=new U_,a=new RA,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function _(f,S,b,R,P,D){const X=R.fog,N=P.geometry,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,$=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,C=e.get(f.envMap||U,$),W=h[f.type];let G=i.precision;f.precision!==null&&(G=i.getMaxPrecision(f.precision),G!==f.precision&&He("WebGLProgram.getParameters:",f.precision,"not supported, using",G,"instead."));const J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,V=J!==void 0?J.length:0;let Z=0;N.morphAttributes.position!==void 0&&(Z=1),N.morphAttributes.normal!==void 0&&(Z=2),N.morphAttributes.color!==void 0&&(Z=3);let ie,k,L,B;if(W){const ge=bi[W];ie=ge.vertexShader,k=ge.fragmentShader}else{ie=f.vertexShader,k=f.fragmentShader;const ge=a.getVertexShaderStage(f),Ke=a.getFragmentShaderStage(f);a.update(f,ge,Ke),L=ge.id,B=Ke.id}const z=t.getRenderTarget(),ee=t.state.buffers.depth.getReversed(),le=P.isInstancedMesh===!0,Ue=P.isBatchedMesh===!0,Re=!!f.map,$e=!!f.matcap,Xe=!!C,ze=Xe&&C.isPMREMTexture===!0,It=!!f.aoMap,bt=!!f.lightMap,Je=!!f.bumpMap&&f.wireframe===!1,ft=!!f.normalMap,wn=!!f.displacementMap,Pt=!!f.emissiveMap,Zt=!!f.metalnessMap,Wt=!!f.roughnessMap,nn=f.anisotropy>0,q=f.clearcoat>0,pn=f.diffuseRoughness>0,it=f.dispersion>0,dt=f.retroreflectivity>0,ye=f.iridescence>0,mt=f.sheen>0,Ce=f.transmission>0,ke=nn&&!!f.anisotropyMap,I=q&&!!f.clearcoatMap,T=q&&!!f.clearcoatNormalMap,Q=q&&!!f.clearcoatRoughnessMap,de=pn&&!!f.diffuseRoughnessMap,ue=ye&&!!f.iridescenceMap,_e=ye&&!!f.iridescenceThicknessMap,xe=mt&&!!f.sheenColorMap,oe=mt&&!!f.sheenRoughnessMap,ce=!!f.specularMap,me=!!f.specularColorMap,F=!!f.specularIntensityMap,ae=Ce&&!!f.transmissionMap,se=Ce&&!!f.thicknessMap,Se=!!f.gradientMap,ve=!!f.alphaMap,O=f.alphaTest>0,ne=!!f.alphaHash,fe=!!f.extensions;let K=ji;f.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(K=t.toneMapping);const he=ze?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Pe={shaderID:W,shaderType:f.type,shaderName:f.name,vertexShader:ie,fragmentShader:k,defines:f.defines,customVertexShaderID:L,customFragmentShaderID:B,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:G,batching:Ue,batchingColor:Ue&&P._colorsTexture!==null,instancing:le,instancingColor:le&&P.instanceColor!==null,instancingMorph:le&&P.morphTexture!==null,outputColorSpace:z===null?t.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Re,matcap:$e,envMap:Xe,envMapMode:Xe&&C.mapping,envMapPMREM:ze,envMapMaxLod:ze?he.length-1:null,envMapSize:ze?he[0].width:null,aoMap:It,lightMap:bt,bumpMap:Je,normalMap:ft,displacementMap:wn,emissiveMap:Pt,normalMapObjectSpace:ft&&f.normalMapType===fy,normalMapTangentSpace:ft&&f.normalMapType===co,packedNormalMap:ft&&f.normalMapType===co&&bA(f.normalMap.format),metalnessMap:Zt,roughnessMap:Wt,anisotropy:nn,anisotropyMap:ke,clearcoat:q,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:pn,diffuseRoughnessMap:de,dispersion:it,retroreflection:dt,iridescence:ye,iridescenceMap:ue,iridescenceThicknessMap:_e,sheen:mt,sheenColorMap:xe,sheenRoughnessMap:oe,specularMap:ce,specularColorMap:me,specularIntensityMap:F,transmission:Ce,transmissionMap:ae,thicknessMap:se,gradientMap:Se,opaque:f.transparent===!1&&f.blending===na&&f.alphaToCoverage===!1,alphaMap:ve,alphaTest:O,alphaHash:ne,combine:f.combine,mapUv:Re&&m(f.map.channel),aoMapUv:It&&m(f.aoMap.channel),lightMapUv:bt&&m(f.lightMap.channel),bumpMapUv:Je&&m(f.bumpMap.channel),normalMapUv:ft&&m(f.normalMap.channel),displacementMapUv:wn&&m(f.displacementMap.channel),emissiveMapUv:Pt&&m(f.emissiveMap.channel),metalnessMapUv:Zt&&m(f.metalnessMap.channel),roughnessMapUv:Wt&&m(f.roughnessMap.channel),anisotropyMapUv:ke&&m(f.anisotropyMap.channel),clearcoatMapUv:I&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:oe&&m(f.sheenRoughnessMap.channel),specularMapUv:ce&&m(f.specularMap.channel),specularColorMapUv:me&&m(f.specularColorMap.channel),specularIntensityMapUv:F&&m(f.specularIntensityMap.channel),transmissionMapUv:ae&&m(f.transmissionMap.channel),thicknessMapUv:se&&m(f.thicknessMap.channel),alphaMapUv:ve&&m(f.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ft||nn),vertexNormals:!!N.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Re||ve),fog:!!X,useFog:f.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||N.attributes.normal===void 0&&ft===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ee,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&b.length>0,shadowMapType:t.shadowMap.type,toneMapping:K,decodeVideoTexture:Re&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===ct,decodeVideoTextureEmissive:Pt&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===ct,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===mi,flipSided:f.side===Ln,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:fe&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&f.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function E(f){const S=[];if(f.shaderID?S.push(f.shaderID):(S.push(f.customVertexShaderID),S.push(f.customFragmentShaderID)),f.defines!==void 0)for(const b in f.defines)S.push(b),S.push(f.defines[b]);return f.isRawShaderMaterial===!1&&(v(S,f),u(S,f),S.push(t.outputColorSpace)),S.push(f.customProgramCacheKey),S.join()}function v(f,S){f.push(S.precision),f.push(S.outputColorSpace),f.push(S.envMapMode),f.push(S.envMapPMREM),f.push(S.envMapMaxLod),f.push(S.envMapSize),f.push(S.mapUv),f.push(S.alphaMapUv),f.push(S.lightMapUv),f.push(S.aoMapUv),f.push(S.bumpMapUv),f.push(S.normalMapUv),f.push(S.displacementMapUv),f.push(S.emissiveMapUv),f.push(S.metalnessMapUv),f.push(S.roughnessMapUv),f.push(S.anisotropyMapUv),f.push(S.clearcoatMapUv),f.push(S.clearcoatNormalMapUv),f.push(S.clearcoatRoughnessMapUv),f.push(S.diffuseRoughnessMapUv),f.push(S.iridescenceMapUv),f.push(S.iridescenceThicknessMapUv),f.push(S.sheenColorMapUv),f.push(S.sheenRoughnessMapUv),f.push(S.specularMapUv),f.push(S.specularColorMapUv),f.push(S.specularIntensityMapUv),f.push(S.transmissionMapUv),f.push(S.thicknessMapUv),f.push(S.combine),f.push(S.fogExp2),f.push(S.sizeAttenuation),f.push(S.morphTargetsCount),f.push(S.numSunLights),f.push(S.numDirLights),f.push(S.numPointLights),f.push(S.numSpotLights),f.push(S.numSpotLightMaps),f.push(S.numHemiLights),f.push(S.numRectAreaLights),f.push(S.numSunLightShadows),f.push(S.numDirLightShadows),f.push(S.numPointLightShadows),f.push(S.numSpotLightShadows),f.push(S.numSpotLightShadowsWithMaps),f.push(S.numLightProbes),f.push(S.numLightProbeGrids),f.push(S.shadowMapType),f.push(S.toneMapping),f.push(S.numClippingPlanes),f.push(S.numClipIntersection),f.push(S.depthPacking)}function u(f,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function g(f){const S=h[f.type];let b;if(S){const R=bi[S];b=jy.clone(R.uniforms)}else b=f.uniforms;return b}function y(f,S){let b=d.get(S);return b!==void 0?++b.usedTimes:(b=new TA(t,S,f,r),c.push(b),d.set(S,b)),b}function x(f){if(--f.usedTimes===0){const S=c.indexOf(f);c[S]=c[c.length-1],c.pop(),d.delete(f.cacheKey),f.destroy()}}function w(f){a.remove(f)}function M(){a.dispose()}return{getParameters:_,getProgramCacheKey:E,getUniforms:g,acquireProgram:y,releaseProgram:x,releaseShaderCache:w,programs:c,dispose:M}}function LA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function IA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function A0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function R0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function a(h,m,_,E,v,u){let g=t[e];return g===void 0?(g={id:h.id,object:h,geometry:m,material:_,materialVariant:o(h),groupOrder:E,renderOrder:h.renderOrder,z:v,group:u},t[e]=g):(g.id=h.id,g.object=h,g.geometry=m,g.material=_,g.materialVariant=o(h),g.groupOrder=E,g.renderOrder=h.renderOrder,g.z=v,g.group=u),e++,g}function l(h,m,_,E,v,u,g){g.reversedDepth===!0&&(v=-v);const y=a(h,m,_,E,v,u);_.transmission>0?i.push(y):_.transparent===!0?r.push(y):n.push(y)}function c(h,m,_,E,v,u){const g=a(h,m,_,E,v,u);_.transmission>0?i.unshift(g):_.transparent===!0?r.unshift(g):n.unshift(g)}function d(h,m){n.length>1&&n.sort(h||IA),i.length>1&&i.sort(m||A0),r.length>1&&r.sort(m||A0)}function p(){for(let h=e,m=t.length;h<m;h++){const _=t[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:d}}function NA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new R0,t.set(i,[o])):r>=s.length?(o=new R0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function DA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new Oe};break;case"SpotLight":n={position:new Y,direction:new Y,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":n={color:new Oe,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function UA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let FA=0;function OA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function kA(t){const e=new DA,n=UA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);const r=new Y,s=new xt,o=new xt;function a(c){let d=0,p=0,h=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let m=0,_=0,E=0,v=0,u=0,g=0,y=0,x=0,w=0,M=0,f=0,S=0,b=0,R=0;c.sort(OA);for(let D=0,X=c.length;D<X;D++){const N=c[D],U=N.color,$=N.intensity,C=N.distance;let W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===us?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=U.r*$,p+=U.g*$,h+=U.b*$;else if(N.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(N.sh.coefficients[G],$);R++}else if(N.isSunLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const J=N.shadow,V=n.get(N);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[_]=V,i.sunShadowMap[_]=W;const Z=J.getViewportCount();for(let ie=0;ie<Z;ie++)i.sunShadowMatrix[E+ie]=J.getMatrix(ie),i.sunShadowCascade[E+ie]=J._cascadeData[ie];E+=Z,_++}i.sun[m]=G,m++}else if(N.isDirectionalLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const J=N.shadow,V=n.get(N);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[v]=V,i.directionalShadowMap[v]=W,i.directionalShadowMatrix[v]=N.shadow.matrix,w++}i.directional[v]=G,v++}else if(N.isSpotLight){const G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(U).multiplyScalar($),G.distance=C,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[g]=G;const J=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,J.updateMatrices(N),N.castShadow&&b++),i.spotLightMatrix[g]=J.matrix,N.castShadow){const V=n.get(N);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[g]=V,i.spotShadowMap[g]=W,f++}g++}else if(N.isRectAreaLight){const G=e.get(N);G.color.copy(U).multiplyScalar($),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=G,y++}else if(N.isPointLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){const J=N.shadow,V=n.get(N);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[u]=V,i.pointShadowMap[u]=W,i.pointShadowMatrix[u]=N.shadow.matrix,M++}i.point[u]=G,u++}else if(N.isHemisphereLight){const G=e.get(N);G.skyColor.copy(N.color).multiplyScalar($),G.groundColor.copy(N.groundColor).multiplyScalar($),i.hemi[x]=G,x++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=h;const P=i.hash;(P.sunLength!==m||P.directionalLength!==v||P.pointLength!==u||P.spotLength!==g||P.rectAreaLength!==y||P.hemiLength!==x||P.numSunShadows!==_||P.numDirectionalShadows!==w||P.numPointShadows!==M||P.numSpotShadows!==f||P.numSpotMaps!==S||P.numLightProbes!==R)&&(i.sun.length=m,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=u,i.hemi.length=x,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+S-b,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,P.sunLength=m,P.directionalLength=v,P.pointLength=u,P.spotLength=g,P.rectAreaLength=y,P.hemiLength=x,P.numSunShadows=_,P.numDirectionalShadows=w,P.numPointShadows=M,P.numSpotShadows=f,P.numSpotMaps=S,P.numLightProbes=R,i.version=FA++)}function l(c,d){let p=0,h=0,m=0,_=0,E=0,v=0;const u=d.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const x=c[g];if(x.isSunLight){const w=i.sun[p];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(u),p++}else if(x.isDirectionalLight){const w=i.directional[h];w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(u),h++}else if(x.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(u),w.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(u),_++}else if(x.isRectAreaLight){const w=i.rectArea[E];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(u),o.identity(),s.copy(x.matrixWorld),s.premultiply(u),o.extractRotation(s),w.halfWidth.set(x.width*.5,0,0),w.halfHeight.set(0,x.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),E++}else if(x.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(x.matrixWorld),w.position.applyMatrix4(u),m++}else if(x.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(x.matrixWorld),w.direction.transformDirection(u),v++}}}return{setup:a,setupView:l,state:i}}function C0(t){const e=new kA(t),n=[],i=[],r=[];function s(p){d.camera=p,n.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):n.push(p)}function a(p){i.push(p)}function l(){e.setup(n),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(n,p)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function BA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new C0(t),e.set(r,[a])):s>=o.length?(a=new C0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const zA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HA=`uniform sampler2D shadow_pass;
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
}`,GA=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],VA=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],b0=new xt,Do=new Y,ju=new Y;function WA(t,e,n){let i=new Aa;const r=new Be,s=new Be,o=new At,a=new s1,l=new o1,c={},d=n.maxTextureSize,p={[cs]:Ln,[Ln]:cs,[mi]:mi},h=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:zA,fragmentShader:HA}),m=h.clone();m.defines.HORIZONTAL_PASS=1;const _=new In;_.setAttribute("position",new tr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new lt(_,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let u=this.type;this.render=function(M,f,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===p_&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vl);const b=t.getRenderTarget(),R=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Js),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const X=u!==this.type;X&&f.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=M.length;N<U;N++){const $=M[N],C=$.shadow;if(C===void 0){He("WebGLShadowMap:",$,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;r.copy(C.mapSize);const W=C.getFrameExtents();r.multiply(W),s.copy(C.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/W.x),r.x=s.x*W.x,C.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/W.y),r.y=s.y*W.y,C.mapSize.y=s.y));const G=t.state.buffers.depth.getReversed();if(C.camera._reversedDepth=G,C.map===null||X===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Vo){if($.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Fi(r.x,r.y,{format:us,type:ki,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),C.map.texture.name=$.name+".shadowMap",C.map.depthTexture=new uo(r.x,r.y,vi),C.map.depthTexture.name=$.name+".shadowMapDepth",C.map.depthTexture.format=Or,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=jt,C.map.depthTexture.magFilter=jt}else $.isPointLight?(C.map=new ap(r.x),C.map.depthTexture=new H_(r.x,Oi)):(C.map=new Fi(r.x,r.y),C.map.depthTexture=new uo(r.x,r.y,Oi)),C.map.depthTexture.name=$.name+".shadowMap",C.map.depthTexture.format=Or,this.type===Vl?(C.map.depthTexture.compareFunction=G?L_:P_,C.map.depthTexture.minFilter=Rn,C.map.depthTexture.magFilter=Rn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=jt,C.map.depthTexture.magFilter=jt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==r.x||C.map.height!==r.y)&&C.map.setSize(r.x,r.y);const J=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();$.isPointLight!==!0&&C.updateMatrices($,S);const V=C.camera.layers.mask&4294967294?C.camera.layers:S.layers;for(let Z=0;Z<J;Z++){const ie=C.getCamera(Z);if($.isPointLight){const k=C.camera,L=C.matrix,B=$.distance||k.far;B!==k.far&&(k.far=B,k.updateProjectionMatrix()),Do.setFromMatrixPosition($.matrixWorld),k.position.copy(Do),ju.copy(k.position),ju.add(GA[Z]),k.up.copy(VA[Z]),k.lookAt(ju),k.updateMatrixWorld(),L.makeTranslation(-Do.x,-Do.y,-Do.z),b0.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),C._frustum.setFromProjectionMatrix(b0,k.coordinateSystem,k.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)t.setRenderTarget(C.map,Z),t.clear();else{Z===0&&(t.setRenderTarget(C.map),t.clear());const k=C.getViewport(Z);o.set(s.x*k.x,s.y*k.y,s.x*k.z,s.y*k.w),D.viewport(o)}i=C.getFrustum(Z),x(f,S,ie,$,V,this.type)}C.isPointLightShadow!==!0&&this.type===Vo&&g(C,S),C.needsUpdate=!1}u=this.type,v.needsUpdate=!1,t.setRenderTarget(b,R,P)};function g(M,f){const S=e.update(E);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Fi(r.x,r.y,{format:us,type:ki}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(f,null,S,h,E,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(f,null,S,m,E,null)}function y(M,f,S,b){let R=null;const P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)R=P;else if(R=S.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const D=R.uuid,X=f.uuid;let N=c[D];N===void 0&&(N={},c[D]=N);let U=N[X];U===void 0&&(U=R.clone(),N[X]=U,f.addEventListener("dispose",w)),R=U}if(R.visible=f.visible,R.wireframe=f.wireframe,b===Vo?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:p[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const D=t.properties.get(R);D.light=S}return R}function x(M,f,S,b,R,P){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===Vo)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);const N=e.update(M),U=M.material;if(Array.isArray(U)){const $=N.groups;for(let C=0,W=$.length;C<W;C++){const G=$[C],J=U[G.materialIndex];if(J&&J.visible){const V=y(M,J,b,P);M.onBeforeShadow(t,M,f,S,N,V,G),t.renderBufferDirect(S,null,N,V,M,G),M.onAfterShadow(t,M,f,S,N,V,G)}}}else if(U.visible){const $=y(M,U,b,P);M.onBeforeShadow(t,M,f,S,N,$,null),t.renderBufferDirect(S,null,N,$,M,null),M.onAfterShadow(t,M,f,S,N,$,null)}}const X=M.children;for(let N=0,U=X.length;N<U;N++)x(X[N],f,S,b,R,P)}function w(M){M.target.removeEventListener("dispose",w);for(const S in c){const b=c[S],R=M.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}function XA(t,e){function n(){let F=!1;const ae=new At;let se=null;const Se=new At(0,0,0,0);return{setMask:function(ve){se!==ve&&!F&&(t.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){F=ve},setClear:function(ve,O,ne,fe,K){K===!0&&(ve*=fe,O*=fe,ne*=fe),ae.set(ve,O,ne,fe),Se.equals(ae)===!1&&(t.clearColor(ve,O,ne,fe),Se.copy(ae))},reset:function(){F=!1,se=null,Se.set(-1,0,0,0)}}}function i(){let F=!1,ae=!1,se=null,Se=null,ve=null;return{setReversed:function(O){if(ae!==O){const ne=e.get("EXT_clip_control");O?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ae=O;const fe=ve;ve=null,this.setClear(fe)}},getReversed:function(){return ae},setTest:function(O){O?ee(t.DEPTH_TEST):le(t.DEPTH_TEST)},setMask:function(O){se!==O&&!F&&(t.depthMask(O),se=O)},setFunc:function(O){if(ae&&(O=yy[O]),Se!==O){switch(O){case ed:t.depthFunc(t.NEVER);break;case td:t.depthFunc(t.ALWAYS);break;case nd:t.depthFunc(t.LESS);break;case Ma:t.depthFunc(t.LEQUAL);break;case id:t.depthFunc(t.EQUAL);break;case rd:t.depthFunc(t.GEQUAL);break;case sd:t.depthFunc(t.GREATER);break;case od:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Se=O}},setLocked:function(O){F=O},setClear:function(O){ve!==O&&(ve=O,ae&&(O=1-O),t.clearDepth(O))},reset:function(){F=!1,se=null,Se=null,ve=null,ae=!1}}}function r(){let F=!1,ae=null,se=null,Se=null,ve=null,O=null,ne=null,fe=null,K=null;return{setTest:function(he){F||(he?ee(t.STENCIL_TEST):le(t.STENCIL_TEST))},setMask:function(he){ae!==he&&!F&&(t.stencilMask(he),ae=he)},setFunc:function(he,Pe,ge){(se!==he||Se!==Pe||ve!==ge)&&(t.stencilFunc(he,Pe,ge),se=he,Se=Pe,ve=ge)},setOp:function(he,Pe,ge){(O!==he||ne!==Pe||fe!==ge)&&(t.stencilOp(he,Pe,ge),O=he,ne=Pe,fe=ge)},setLocked:function(he){F=he},setClear:function(he){K!==he&&(t.clearStencil(he),K=he)},reset:function(){F=!1,ae=null,se=null,Se=null,ve=null,O=null,ne=null,fe=null,K=null}}}const s=new n,o=new i,a=new r;let l={};const c=new WeakMap;let d={},p={},h={},m=new WeakMap,_=[],E=null,v=!1,u=null,g=null,y=null,x=null,w=null,M=null,f=null,S=new Oe(0,0,0),b=0,R=!1,P=null,D=null,X=null,N=null,U=null;const $=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,W=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),C=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),C=W>=2);let J=null,V={};const Z=t.getParameter(t.SCISSOR_BOX),ie=t.getParameter(t.VIEWPORT),k=new At().fromArray(Z),L=new At().fromArray(ie);function B(F,ae,se,Se){const ve=new Uint8Array(4),O=t.createTexture();t.bindTexture(F,O),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ne=0;ne<se;ne++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(ae,0,t.RGBA,1,1,Se,0,t.RGBA,t.UNSIGNED_BYTE,ve):t.texImage2D(ae+ne,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ve);return O}const z={};z[t.TEXTURE_2D]=B(t.TEXTURE_2D,t.TEXTURE_2D,1),z[t.TEXTURE_CUBE_MAP]=B(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[t.TEXTURE_2D_ARRAY]=B(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),z[t.TEXTURE_3D]=B(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(t.DEPTH_TEST),o.setFunc(Ma),Je(!1),ft(Lm),ee(t.CULL_FACE),It(Js);function ee(F){d[F]!==!0&&(t.enable(F),d[F]=!0)}function le(F){d[F]!==!1&&(t.disable(F),d[F]=!1)}function Ue(F,ae){return h[F]!==ae?(t.bindFramebuffer(F,ae),h[F]=ae,F===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=ae),F===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=ae),!0):!1}function Re(F,ae){let se=_,Se=!1;if(F){se=m.get(ae),se===void 0&&(se=[],m.set(ae,se));const ve=F.textures;if(se.length!==ve.length||se[0]!==t.COLOR_ATTACHMENT0){for(let O=0,ne=ve.length;O<ne;O++)se[O]=t.COLOR_ATTACHMENT0+O;se.length=ve.length,Se=!0}}else se[0]!==t.BACK&&(se[0]=t.BACK,Se=!0);Se&&t.drawBuffers(se)}function $e(F){return E!==F?(t.useProgram(F),E=F,!0):!1}const Xe={[Ps]:t.FUNC_ADD,[WM]:t.FUNC_SUBTRACT,[XM]:t.FUNC_REVERSE_SUBTRACT};Xe[qM]=t.MIN,Xe[YM]=t.MAX;const ze={[$M]:t.ZERO,[KM]:t.ONE,[ZM]:t.SRC_COLOR,[m_]:t.SRC_ALPHA,[ny]:t.SRC_ALPHA_SATURATE,[ey]:t.DST_COLOR,[QM]:t.DST_ALPHA,[JM]:t.ONE_MINUS_SRC_COLOR,[g_]:t.ONE_MINUS_SRC_ALPHA,[ty]:t.ONE_MINUS_DST_COLOR,[jM]:t.ONE_MINUS_DST_ALPHA,[iy]:t.CONSTANT_COLOR,[ry]:t.ONE_MINUS_CONSTANT_COLOR,[sy]:t.CONSTANT_ALPHA,[oy]:t.ONE_MINUS_CONSTANT_ALPHA};function It(F,ae,se,Se,ve,O,ne,fe,K,he){if(F===Js){v===!0&&(le(t.BLEND),v=!1);return}if(v===!1&&(ee(t.BLEND),v=!0),F!==VM){if(F!==u||he!==R){if((g!==Ps||w!==Ps)&&(t.blendEquation(t.FUNC_ADD),g=Ps,w=Ps),he)switch(F){case na:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Im:t.blendFunc(t.ONE,t.ONE);break;case Nm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Dm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:at("WebGLState: Invalid blending: ",F);break}else switch(F){case na:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Im:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Nm:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dm:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",F);break}y=null,x=null,M=null,f=null,S.set(0,0,0),b=0,u=F,R=he}return}ve=ve||ae,O=O||se,ne=ne||Se,(ae!==g||ve!==w)&&(t.blendEquationSeparate(Xe[ae],Xe[ve]),g=ae,w=ve),(se!==y||Se!==x||O!==M||ne!==f)&&(t.blendFuncSeparate(ze[se],ze[Se],ze[O],ze[ne]),y=se,x=Se,M=O,f=ne),(fe.equals(S)===!1||K!==b)&&(t.blendColor(fe.r,fe.g,fe.b,K),S.copy(fe),b=K),u=F,R=!1}function bt(F,ae){F.side===mi?le(t.CULL_FACE):ee(t.CULL_FACE);let se=F.side===Ln;ae&&(se=!se),Je(se),F.blending===na&&F.transparent===!1?It(Js):It(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Se=F.stencilWrite;a.setTest(Se),Se&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ee(t.SAMPLE_ALPHA_TO_COVERAGE):le(t.SAMPLE_ALPHA_TO_COVERAGE)}function Je(F){P!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),P=F)}function ft(F){F!==HM?(ee(t.CULL_FACE),F!==D&&(F===Lm?t.cullFace(t.BACK):F===GM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):le(t.CULL_FACE),D=F}function wn(F){F!==X&&(C&&t.lineWidth(F),X=F)}function Pt(F,ae,se){F?(ee(t.POLYGON_OFFSET_FILL),(N!==ae||U!==se)&&(N=ae,U=se,o.getReversed()&&(ae=-ae,se=-se),t.polygonOffset(ae,se))):le(t.POLYGON_OFFSET_FILL)}function Zt(F){F?ee(t.SCISSOR_TEST):le(t.SCISSOR_TEST)}function Wt(F){F===void 0&&(F=t.TEXTURE0+$-1),J!==F&&(t.activeTexture(F),J=F)}function nn(F,ae,se){se===void 0&&(J===null?se=t.TEXTURE0+$-1:se=J);let Se=V[se];Se===void 0&&(Se={type:void 0,texture:void 0},V[se]=Se),(Se.type!==F||Se.texture!==ae)&&(J!==se&&(t.activeTexture(se),J=se),t.bindTexture(F,ae||z[F]),Se.type=F,Se.texture=ae)}function q(){const F=V[J];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function pn(){try{t.compressedTexImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function it(){try{t.compressedTexImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function dt(){try{t.texSubImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function ye(){try{t.texSubImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function mt(){try{t.compressedTexSubImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function ke(){try{t.texStorage2D(...arguments)}catch(F){at("WebGLState:",F)}}function I(){try{t.texStorage3D(...arguments)}catch(F){at("WebGLState:",F)}}function T(){try{t.texImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function Q(){try{t.texImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function de(F){return p[F]!==void 0?p[F]:t.getParameter(F)}function ue(F,ae){p[F]!==ae&&(t.pixelStorei(F,ae),p[F]=ae)}function _e(F){k.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),k.copy(F))}function xe(F){L.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),L.copy(F))}function oe(F,ae){let se=c.get(ae);se===void 0&&(se=new WeakMap,c.set(ae,se));let Se=se.get(F);Se===void 0&&(Se=t.getUniformBlockIndex(ae,F.name),t.uniformBlockBinding(ae,Se,Se),se.set(F,Se))}function ce(F,ae,se){const ve=c.get(ae).get(F);l[ve]!==se&&(t.bindBufferBase(t.UNIFORM_BUFFER,ve,se),l[ve]=se)}function me(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},p={},J=null,V={},h={},l={},m=new WeakMap,_=[],E=null,v=!1,u=null,g=null,y=null,x=null,w=null,M=null,f=null,S=new Oe(0,0,0),b=0,R=!1,P=null,D=null,X=null,N=null,U=null,k.set(0,0,t.canvas.width,t.canvas.height),L.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:le,bindFramebuffer:Ue,drawBuffers:Re,useProgram:$e,setBlending:It,setMaterial:bt,setFlipSided:Je,setCullFace:ft,setLineWidth:wn,setPolygonOffset:Pt,setScissorTest:Zt,activeTexture:Wt,bindTexture:nn,unbindTexture:q,compressedTexImage2D:pn,compressedTexImage3D:it,texImage2D:T,texImage3D:Q,pixelStorei:ue,getParameter:de,updateUBOMapping:oe,uniformBlockBinding:ce,texStorage2D:ke,texStorage3D:I,texSubImage2D:dt,texSubImage3D:ye,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ce,scissor:_e,viewport:xe,reset:me}}function qA(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,d=new WeakMap,p=new Set;let h;const m=new WeakMap,_=new Set,E=new FinalizationRegistry(I=>_.delete(I));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(I,T){return v?new OffscreenCanvas(I,T):Ac("canvas")}function g(I,T,Q){let de=1;const ue=ke(I);if((ue.width>Q||ue.height>Q)&&(de=Q/Math.max(ue.width,ue.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const _e=Math.floor(de*ue.width),xe=Math.floor(de*ue.height);h===void 0&&(h=u(_e,xe));const oe=T?u(_e,xe):h;return oe.width=_e,oe.height=xe,oe.getContext("2d").drawImage(I,0,0,_e,xe),He("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+_e+"x"+xe+")."),oe}else return"data"in I&&He("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),I;return I}function y(I){return I.generateMipmaps}function x(I){t.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?t.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(I,T,Q,de,ue,_e=!1){if(I!==null){if(t[I]!==void 0)return t[I];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let xe;de&&(xe=e.get("EXT_texture_norm16"),xe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=T;if(T===t.RED&&(Q===t.FLOAT&&(oe=t.R32F),Q===t.HALF_FLOAT&&(oe=t.R16F),Q===t.UNSIGNED_BYTE&&(oe=t.R8),Q===t.UNSIGNED_SHORT&&xe&&(oe=xe.R16_EXT),Q===t.SHORT&&xe&&(oe=xe.R16_SNORM_EXT)),T===t.RED_INTEGER&&(Q===t.UNSIGNED_BYTE&&(oe=t.R8UI),Q===t.UNSIGNED_SHORT&&(oe=t.R16UI),Q===t.UNSIGNED_INT&&(oe=t.R32UI),Q===t.BYTE&&(oe=t.R8I),Q===t.SHORT&&(oe=t.R16I),Q===t.INT&&(oe=t.R32I)),T===t.RG&&(Q===t.FLOAT&&(oe=t.RG32F),Q===t.HALF_FLOAT&&(oe=t.RG16F),Q===t.UNSIGNED_BYTE&&(oe=t.RG8),Q===t.UNSIGNED_SHORT&&xe&&(oe=xe.RG16_EXT),Q===t.SHORT&&xe&&(oe=xe.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(Q===t.UNSIGNED_BYTE&&(oe=t.RG8UI),Q===t.UNSIGNED_SHORT&&(oe=t.RG16UI),Q===t.UNSIGNED_INT&&(oe=t.RG32UI),Q===t.BYTE&&(oe=t.RG8I),Q===t.SHORT&&(oe=t.RG16I),Q===t.INT&&(oe=t.RG32I)),T===t.RGB_INTEGER&&(Q===t.UNSIGNED_BYTE&&(oe=t.RGB8UI),Q===t.UNSIGNED_SHORT&&(oe=t.RGB16UI),Q===t.UNSIGNED_INT&&(oe=t.RGB32UI),Q===t.BYTE&&(oe=t.RGB8I),Q===t.SHORT&&(oe=t.RGB16I),Q===t.INT&&(oe=t.RGB32I)),T===t.RGBA_INTEGER&&(Q===t.UNSIGNED_BYTE&&(oe=t.RGBA8UI),Q===t.UNSIGNED_SHORT&&(oe=t.RGBA16UI),Q===t.UNSIGNED_INT&&(oe=t.RGBA32UI),Q===t.BYTE&&(oe=t.RGBA8I),Q===t.SHORT&&(oe=t.RGBA16I),Q===t.INT&&(oe=t.RGBA32I)),T===t.RGB&&(Q===t.UNSIGNED_SHORT&&xe&&(oe=xe.RGB16_EXT),Q===t.SHORT&&xe&&(oe=xe.RGB16_SNORM_EXT),Q===t.UNSIGNED_INT_5_9_9_9_REV&&(oe=t.RGB9_E5),Q===t.UNSIGNED_INT_10F_11F_11F_REV&&(oe=t.R11F_G11F_B10F)),T===t.RGBA){const ce=_e?Tc:nt.getTransfer(ue);Q===t.FLOAT&&(oe=t.RGBA32F),Q===t.HALF_FLOAT&&(oe=t.RGBA16F),Q===t.UNSIGNED_BYTE&&(oe=ce===ct?t.SRGB8_ALPHA8:t.RGBA8),Q===t.UNSIGNED_SHORT&&xe&&(oe=xe.RGBA16_EXT),Q===t.SHORT&&xe&&(oe=xe.RGBA16_SNORM_EXT),Q===t.UNSIGNED_SHORT_4_4_4_4&&(oe=t.RGBA4),Q===t.UNSIGNED_SHORT_5_5_5_1&&(oe=t.RGB5_A1)}return(oe===t.R16F||oe===t.R32F||oe===t.RG16F||oe===t.RG32F||oe===t.RGBA16F||oe===t.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function f(I,T){let Q;return I?T===null||T===Oi||T===lo?Q=t.DEPTH24_STENCIL8:T===vi?Q=t.DEPTH32F_STENCIL8:T===wa&&(Q=t.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===lo?Q=t.DEPTH_COMPONENT24:T===vi?Q=t.DEPTH_COMPONENT32F:T===wa&&(Q=t.DEPTH_COMPONENT16),Q}function S(I,T){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function b(I){const T=new WeakRef(I);i.get(I).__ref=T,_.add(T),E.register(I,T,T)}function R(I){const T=i.get(I).__ref;T!==void 0&&(_.delete(T),E.unregister(T))}function P(I){X(I.target)}function D(I){N(I.target)}function X(I){I.removeEventListener("dispose",P),R(I),$(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&p.delete(I)}function N(I){I.removeEventListener("dispose",D),R(I),W(I)}function U(){for(const I of _){const T=I.deref();T!==void 0&&(T.isRenderTarget===!0?N(T):X(T))}_.clear(),p.clear()}function $(I){const T=i.get(I);if(T.__webglInit===void 0)return;const Q=I.source,de=m.get(Q);if(de){const ue=de[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&C(I),Object.keys(de).length===0&&m.delete(Q)}i.remove(I)}function C(I){const T=i.get(I);t.deleteTexture(T.__webglTexture);const Q=I.source,de=m.get(Q);delete de[T.__cacheKey],o.memory.textures--}function W(I){const T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=I.depthTexture;if(Q&&Q.renderTarget===I&&X(Q),I.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let _e=0;_e<T.__webglFramebuffer[ue].length;_e++)t.deleteFramebuffer(T.__webglFramebuffer[ue][_e]);else t.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)t.deleteFramebuffer(T.__webglFramebuffer[ue]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const de=I.textures;for(let ue=0,_e=de.length;ue<_e;ue++){const xe=i.get(de[ue]);xe.__webglTexture&&(t.deleteTexture(xe.__webglTexture),o.memory.textures--),i.remove(de[ue])}i.remove(I)}let G=0;function J(){G=0}function V(){return G}function Z(I){G=I}function ie(){const I=G;return I>=r.maxTextures&&He("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,I}function k(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function L(I,T){const Q=i.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){const de=I.image;if(de===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(Q,I,T);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,Q.__webglTexture,t.TEXTURE0+T)}function B(I,T){const Q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){bt(Q,I,T);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,Q.__webglTexture,t.TEXTURE0+T)}function z(I,T){const Q=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){bt(Q,I,T);return}n.bindTexture(t.TEXTURE_3D,Q.__webglTexture,t.TEXTURE0+T)}function ee(I,T){const Q=i.get(I);if(I.version>0&&Q.__version!==I.version){Je(Q,I,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture,t.TEXTURE0+T)}const le={[Ea]:t.REPEAT,[Ji]:t.CLAMP_TO_EDGE,[ad]:t.MIRRORED_REPEAT},Ue={[jt]:t.NEAREST,[cy]:t.NEAREST_MIPMAP_NEAREST,[tl]:t.NEAREST_MIPMAP_LINEAR,[Rn]:t.LINEAR,[Ru]:t.LINEAR_MIPMAP_NEAREST,[wr]:t.LINEAR_MIPMAP_LINEAR},Re={[hy]:t.NEVER,[I_]:t.ALWAYS,[py]:t.LESS,[P_]:t.LEQUAL,[my]:t.EQUAL,[L_]:t.GEQUAL,[gy]:t.GREATER,[vy]:t.NOTEQUAL};function $e(I,T){if(T.type===vi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Rn||T.magFilter===Ru||T.magFilter===tl||T.magFilter===wr||T.minFilter===Rn||T.minFilter===Ru||T.minFilter===tl||T.minFilter===wr)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(I,t.TEXTURE_WRAP_S,le[T.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,le[T.wrapT]),(I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)&&t.texParameteri(I,t.TEXTURE_WRAP_R,le[T.wrapR]),t.texParameteri(I,t.TEXTURE_MAG_FILTER,Ue[T.magFilter]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,Ue[T.minFilter]),T.compareFunction&&(t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==tl&&T.minFilter!==wr||T.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Xe(I,T){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",P),b(T));const de=T.source;let ue=m.get(de);ue===void 0&&(ue={},m.set(de,ue));const _e=k(T);if(_e!==I.__cacheKey){ue[_e]===void 0&&(ue[_e]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ue[_e].usedTimes++;const xe=ue[I.__cacheKey];xe!==void 0&&(ue[I.__cacheKey].usedTimes--,xe.usedTimes===0&&C(T)),I.__cacheKey=_e,I.__webglTexture=ue[_e].texture}return Q}function ze(I,T,Q){return Math.floor(Math.floor(I/Q)/T)}function It(I,T,Q,de){const _e=I.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,Q,de,T.data);else{_e.sort((F,ae)=>F.start-ae.start);let xe=0;for(let F=1;F<_e.length;F++){const ae=_e[xe],se=_e[F],Se=ae.start+ae.count,ve=ze(se.start,T.width,4),O=ze(ae.start,T.width,4);se.start<=Se+1&&ve===O&&ze(se.start+se.count-1,T.width,4)===ve?ae.count=Math.max(ae.count,se.start+se.count-ae.start):(++xe,_e[xe]=se)}_e.length=xe+1;const oe=n.getParameter(t.UNPACK_ROW_LENGTH),ce=n.getParameter(t.UNPACK_SKIP_PIXELS),me=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let F=0,ae=_e.length;F<ae;F++){const se=_e[F],Se=Math.floor(se.start/4),ve=Math.ceil(se.count/4),O=Se%T.width,ne=Math.floor(Se/T.width),fe=ve,K=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,O),n.pixelStorei(t.UNPACK_SKIP_ROWS,ne),n.texSubImage2D(t.TEXTURE_2D,0,O,ne,fe,K,Q,de,T.data)}I.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,oe),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ce),n.pixelStorei(t.UNPACK_SKIP_ROWS,me)}}function bt(I,T,Q){let de=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=t.TEXTURE_3D);const ue=Xe(I,T),_e=T.source;n.bindTexture(de,I.__webglTexture,t.TEXTURE0+Q);const xe=i.get(_e);if(_e.version!==xe.__version||ue===!0){if(n.activeTexture(t.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const K=nt.getPrimaries(nt.workingColorSpace),he=T.colorSpace===Sr?null:nt.getPrimaries(T.colorSpace),Pe=T.colorSpace===Sr||K===he?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let ce=g(T.image,!1,r.maxTextureSize);ce=Ce(T,ce);const me=s.convert(T.format,T.colorSpace),F=s.convert(T.type);let ae=M(T.internalFormat,me,F,T.normalized,T.colorSpace,T.isVideoTexture);$e(de,T);let se;const Se=T.mipmaps,ve=T.isVideoTexture!==!0,O=xe.__version===void 0||ue===!0,ne=_e.dataReady,fe=S(T,ce);if(T.isDepthTexture)ae=f(T.format===Tr,T.type),O&&(ve?n.texStorage2D(t.TEXTURE_2D,1,ae,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,ae,ce.width,ce.height,0,me,F,null));else if(T.isDataTexture)if(Se.length>0){ve&&O&&n.texStorage2D(t.TEXTURE_2D,fe,ae,Se[0].width,Se[0].height);for(let K=0,he=Se.length;K<he;K++)se=Se[K],ve?ne&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,se.width,se.height,me,F,se.data):n.texImage2D(t.TEXTURE_2D,K,ae,se.width,se.height,0,me,F,se.data);T.generateMipmaps=!1}else ve?(O&&n.texStorage2D(t.TEXTURE_2D,fe,ae,ce.width,ce.height),ne&&It(T,ce,me,F)):n.texImage2D(t.TEXTURE_2D,0,ae,ce.width,ce.height,0,me,F,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&O&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,ae,Se[0].width,Se[0].height,ce.depth);for(let K=0,he=Se.length;K<he;K++)if(se=Se[K],T.format!==Ni)if(me!==null)if(ve){if(ne)if(T.layerUpdates.size>0){const Pe=l0(se.width,se.height,T.format,T.type);for(const ge of T.layerUpdates){const Ke=se.data.subarray(ge*Pe/se.data.BYTES_PER_ELEMENT,(ge+1)*Pe/se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,ge,se.width,se.height,1,me,Ke)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,se.width,se.height,ce.depth,me,se.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,K,ae,se.width,se.height,ce.depth,0,se.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?ne&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,K,0,0,0,se.width,se.height,ce.depth,me,F,se.data):n.texImage3D(t.TEXTURE_2D_ARRAY,K,ae,se.width,se.height,ce.depth,0,me,F,se.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&O&&n.texStorage2D(t.TEXTURE_2D,fe,ae,Se[0].width,Se[0].height);for(let K=0,he=Se.length;K<he;K++)se=Se[K],T.format!==Ni?me!==null?ve?ne&&n.compressedTexSubImage2D(t.TEXTURE_2D,K,0,0,se.width,se.height,me,se.data):n.compressedTexImage2D(t.TEXTURE_2D,K,ae,se.width,se.height,0,se.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?ne&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,se.width,se.height,me,F,se.data):n.texImage2D(t.TEXTURE_2D,K,ae,se.width,se.height,0,me,F,se.data)}else if(T.isDataArrayTexture)if(ve){if(O&&n.texStorage3D(t.TEXTURE_2D_ARRAY,fe,ae,ce.width,ce.height,ce.depth),ne)if(T.layerUpdates.size>0){const K=l0(ce.width,ce.height,T.format,T.type);for(const he of T.layerUpdates){const Pe=ce.data.subarray(he*K/ce.data.BYTES_PER_ELEMENT,(he+1)*K/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,he,ce.width,ce.height,1,me,F,Pe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,me,F,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ae,ce.width,ce.height,ce.depth,0,me,F,ce.data);else if(T.isData3DTexture)ve?(O&&n.texStorage3D(t.TEXTURE_3D,fe,ae,ce.width,ce.height,ce.depth),ne&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,me,F,ce.data)):n.texImage3D(t.TEXTURE_3D,0,ae,ce.width,ce.height,ce.depth,0,me,F,ce.data);else if(T.isFramebufferTexture){if(O)if(ve)n.texStorage2D(t.TEXTURE_2D,fe,ae,ce.width,ce.height);else{let K=ce.width,he=ce.height;for(let Pe=0;Pe<fe;Pe++)n.texImage2D(t.TEXTURE_2D,Pe,ae,K,he,0,me,F,null),K>>=1,he>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const K=t.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),ce.parentNode!==K){K.appendChild(ce),p.add(T),K.onpaint=he=>{const Pe=he.changedElements;for(const ge of p)Pe.includes(ge.image)&&(ge.needsUpdate=!0)},K.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ce);else{const Pe=t.RGBA,ge=t.RGBA,Ke=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Pe,ge,Ke,ce)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ve&&O){const K=ke(Se[0]);n.texStorage2D(t.TEXTURE_2D,fe,ae,K.width,K.height)}for(let K=0,he=Se.length;K<he;K++)se=Se[K],ve?ne&&n.texSubImage2D(t.TEXTURE_2D,K,0,0,me,F,se):n.texImage2D(t.TEXTURE_2D,K,ae,me,F,se);T.generateMipmaps=!1}else if(ve){if(O){const K=ke(ce);n.texStorage2D(t.TEXTURE_2D,fe,ae,K.width,K.height)}ne&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,me,F,ce)}else n.texImage2D(t.TEXTURE_2D,0,ae,me,F,ce);y(T)&&T.mipmapsAutoUpdate===!0&&x(de),xe.__version=_e.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Je(I,T,Q){if(T.image.length!==6)return;const de=Xe(I,T),ue=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+Q);const _e=i.get(ue);if(ue.version!==_e.__version||de===!0){n.activeTexture(t.TEXTURE0+Q);const xe=nt.getPrimaries(nt.workingColorSpace),oe=T.colorSpace===Sr?null:nt.getPrimaries(T.colorSpace),ce=T.colorSpace===Sr||xe===oe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const me=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let ge=0;ge<6;ge++)!me&&!F?ae[ge]=g(T.image[ge],!0,r.maxCubemapSize):ae[ge]=F?T.image[ge].image:T.image[ge],ae[ge]=Ce(T,ae[ge]);const se=ae[0],Se=s.convert(T.format,T.colorSpace),ve=s.convert(T.type);let O=M(T.internalFormat,Se,ve,T.normalized,T.colorSpace);const ne=T.isVideoTexture!==!0,fe=_e.__version===void 0||de===!0,K=ue.dataReady;let he=S(T,se);$e(t.TEXTURE_CUBE_MAP,T);let Pe;if(T.isDepthTexture){if(O=f(T.format===Tr,T.type),fe)if(ne)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,O,se.width,se.height);else for(let ge=0;ge<6;ge++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,O,se.width,se.height,0,Se,ve,null)}else if(me){ne&&fe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,he,O,se.width,se.height);for(let ge=0;ge<6;ge++){Pe=ae[ge].mipmaps;for(let Ke=0;Ke<Pe.length;Ke++){const gt=Pe[Ke];T.format!==Ni?Se!==null?ne?K&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,gt.width,gt.height,Se,gt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,O,gt.width,gt.height,0,gt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,gt.width,gt.height,Se,ve,gt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,O,gt.width,gt.height,0,Se,ve,gt.data)}}}else{if(Pe=T.mipmaps,ne&&fe){Pe.length>0&&he++;const ge=ke(ae[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,he,O,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(F){ne?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ae[ge].width,ae[ge].height,Se,ve,ae[ge].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,O,ae[ge].width,ae[ge].height,0,Se,ve,ae[ge].data);for(let Ke=0;Ke<Pe.length;Ke++){const yt=Pe[Ke].image[ge].image;ne?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,yt.width,yt.height,Se,ve,yt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,O,yt.width,yt.height,0,Se,ve,yt.data)}}else{ne?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Se,ve,ae[ge]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,O,Se,ve,ae[ge]);for(let Ke=0;Ke<Pe.length;Ke++){const gt=Pe[Ke];ne?K&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,Se,ve,gt.image[ge]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,O,Se,ve,gt.image[ge])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(t.TEXTURE_CUBE_MAP),_e.__version=ue.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ft(I,T,Q,de,ue,_e){const xe=s.convert(Q.format,Q.colorSpace),oe=s.convert(Q.type),ce=M(Q.internalFormat,xe,oe,Q.normalized,Q.colorSpace),me=i.get(T),F=i.get(Q);if(F.__renderTarget=T,!me.__hasExternalTextures){const ae=Math.max(1,T.width>>_e),se=Math.max(1,T.height>>_e);ue===t.TEXTURE_3D||ue===t.TEXTURE_2D_ARRAY?n.texImage3D(ue,_e,ce,ae,se,T.depth,0,xe,oe,null):n.texImage2D(ue,_e,ce,ae,se,0,xe,oe,null)}n.bindFramebuffer(t.FRAMEBUFFER,I),ye(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ue,F.__webglTexture,0,dt(T)):(ue===t.TEXTURE_2D||ue>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,de,ue,F.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function wn(I,T,Q){if(t.bindRenderbuffer(t.RENDERBUFFER,I),T.depthBuffer){const de=T.depthTexture,ue=de&&de.isDepthTexture?de.type:null,_e=f(T.stencilBuffer,ue),xe=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,dt(T),_e,T.width,T.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,dt(T),_e,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,_e,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,I)}else{const de=T.textures;for(let ue=0;ue<de.length;ue++){const _e=de[ue],xe=s.convert(_e.format,_e.colorSpace),oe=s.convert(_e.type),ce=M(_e.internalFormat,xe,oe,_e.normalized,_e.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,dt(T),ce,T.width,T.height):Q?t.renderbufferStorageMultisample(t.RENDERBUFFER,dt(T),ce,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,ce,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Pt(I,T,Q){const de=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(T.depthTexture);ue.__renderTarget=T;const _e=de?T.depthTexture.image[0]:T.depthTexture.image;(!ue.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),de?ee(T.depthTexture,0):L(T.depthTexture,0);const xe=ue.__webglTexture,oe=dt(T),ce=de?t.TEXTURE_CUBE_MAP_POSITIVE_X+Q:t.TEXTURE_2D,me=T.depthTexture.format===Tr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Or)ye(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ce,xe,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,me,ce,xe,0);else if(T.depthTexture.format===Tr)ye(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,me,ce,xe,0,oe):t.framebufferTexture2D(t.FRAMEBUFFER,me,ce,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(I){const T=i.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const de=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",ue)};de.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=de}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let de=0;de<6;de++)Pt(T.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?Pt(T.__webglFramebuffer[0],I,0):Pt(T.__webglFramebuffer,I,0);else if(Q){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=t.createRenderbuffer(),wn(T.__webglDepthbuffer[de],I,!1);else{const ue=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[de];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,_e)}}else if(I.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),wn(T.__webglDepthbuffer,I,!1);else{const ue=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Wt(I,T,Q){const de=i.get(I);T!==void 0&&ft(de.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),Q!==void 0&&Zt(I)}function nn(I){const T=I.texture,Q=i.get(I),de=i.get(T);I.addEventListener("dispose",D),b(I);const ue=I.textures,_e=I.isWebGLCubeRenderTarget===!0,xe=ue.length>1;if(xe||(de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture()),de.__version=T.version,o.memory.textures++),_e){Q.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0){Q.__webglFramebuffer[oe]=[];for(let ce=0;ce<T.mipmaps.length;ce++)Q.__webglFramebuffer[oe][ce]=t.createFramebuffer()}else Q.__webglFramebuffer[oe]=t.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let oe=0;oe<T.mipmaps.length;oe++)Q.__webglFramebuffer[oe]=t.createFramebuffer()}else Q.__webglFramebuffer=t.createFramebuffer();if(xe)for(let oe=0,ce=ue.length;oe<ce;oe++){const me=i.get(ue[oe]);me.__webglTexture===void 0&&(me.__webglTexture=t.createTexture(),o.memory.textures++)}if(I.samples>0&&ye(I)===!1){Q.__webglMultisampledFramebuffer=t.createFramebuffer(),Q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let oe=0;oe<ue.length;oe++){const ce=ue[oe];Q.__webglColorRenderbuffer[oe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,Q.__webglColorRenderbuffer[oe]);const me=s.convert(ce.format,ce.colorSpace),F=s.convert(ce.type),ae=M(ce.internalFormat,me,F,ce.normalized,ce.colorSpace,I.isXRRenderTarget===!0),se=dt(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,se,ae,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+oe,t.RENDERBUFFER,Q.__webglColorRenderbuffer[oe])}t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=t.createRenderbuffer(),wn(Q.__webglDepthRenderbuffer,I,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,de.__webglTexture),$e(t.TEXTURE_CUBE_MAP,T);for(let oe=0;oe<6;oe++)if(T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)ft(Q.__webglFramebuffer[oe][ce],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else ft(Q.__webglFramebuffer[oe],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);y(T)?x(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(xe){for(let oe=0,ce=ue.length;oe<ce;oe++){const me=ue[oe],F=i.get(me);let ae=t.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ae,F.__webglTexture),$e(ae,me),ft(Q.__webglFramebuffer,I,me,t.COLOR_ATTACHMENT0+oe,ae,0),y(me)&&x(ae)}n.unbindTexture()}else{let oe=t.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(oe=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,de.__webglTexture),$e(oe,T),T.mipmaps.length>0)for(let ce=0;ce<T.mipmaps.length;ce++)ft(Q.__webglFramebuffer[ce],I,T,t.COLOR_ATTACHMENT0,oe,ce);else ft(Q.__webglFramebuffer,I,T,t.COLOR_ATTACHMENT0,oe,0);y(T)?x(oe):T.mipmaps.length>0&&t.texParameteri(oe,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}I.depthBuffer&&Zt(I)}function q(I){const T=I.textures;for(let Q=0,de=T.length;Q<de;Q++){const ue=T[Q];if(y(ue)&&ue.mipmapsAutoUpdate===!0){const _e=w(I),xe=i.get(ue).__webglTexture;n.bindTexture(_e,xe),x(_e),n.unbindTexture()}}}const pn=[];function it(I){if(I.samples>0){if(ye(I)===!1){const T=I.textures,Q=I.width,de=I.height;let ue=t.COLOR_BUFFER_BIT;const _e=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xe=i.get(I),oe=T.length>1;if(oe)for(let me=0;me<T.length;me++)n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<T.length;me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ue|=t.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ue|=t.STENCIL_BUFFER_BIT)),oe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const F=i.get(T[me]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}t.blitFramebuffer(0,0,Q,de,0,0,Q,de,ue,t.NEAREST),l===!0&&(pn.length=0,pn.push(t.COLOR_ATTACHMENT0+me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&pn.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,pn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),oe)for(let me=0;me<T.length;me++){n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);const F=i.get(T[me]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+me,t.TEXTURE_2D,F,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const T=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function dt(I){return Math.min(r.maxSamples,I.samples)}function ye(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mt(I){const T=o.render.frame;d.get(I)!==T&&(d.set(I,T),I.update())}function Ce(I,T){const Q=I.colorSpace,de=I.format,ue=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==wc&&Q!==Sr&&(nt.getTransfer(Q)===ct?(de!==Ni||ue!==Hn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",Q)),T}function ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=J,this.getTextureUnits=V,this.setTextureUnits=Z,this.setTexture2D=L,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=ee,this.rebindTextures=Wt,this.setupRenderTarget=nn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ye,this.dispose=U}function YA(t,e){function n(i,r=Sr){let s;const o=nt.getTransfer(r);if(i===Hn)return t.UNSIGNED_BYTE;if(i===Wh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Xh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===A_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===R_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===w_)return t.BYTE;if(i===T_)return t.SHORT;if(i===wa)return t.UNSIGNED_SHORT;if(i===Vh)return t.INT;if(i===Oi)return t.UNSIGNED_INT;if(i===vi)return t.FLOAT;if(i===ki)return t.HALF_FLOAT;if(i===C_)return t.ALPHA;if(i===b_)return t.RGB;if(i===Ni)return t.RGBA;if(i===Or)return t.DEPTH_COMPONENT;if(i===Tr)return t.DEPTH_STENCIL;if(i===qh)return t.RED;if(i===Yh)return t.RED_INTEGER;if(i===us)return t.RG;if(i===$h)return t.RG_INTEGER;if(i===Kh)return t.RGBA_INTEGER;if(i===Wl||i===Xl||i===ql||i===Yl)if(o===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ql)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ql)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ld||i===cd||i===ud||i===fd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ld)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ud)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dd||i===hd||i===pd||i===md||i===gd||i===yc||i===vd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===dd||i===hd)return o===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===md)return s.COMPRESSED_R11_EAC;if(i===gd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===yc)return s.COMPRESSED_RG11_EAC;if(i===vd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_d||i===xd||i===Sd||i===Md||i===yd||i===Ed||i===wd||i===Td||i===Ad||i===Rd||i===Cd||i===bd||i===Pd||i===Ld)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_d)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Md)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ed)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Td)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ad)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pd)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ld)return o===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Id||i===Nd||i===Dd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Id)return o===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Nd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ud||i===Fd||i===Ec||i===Od)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ud)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Od)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const $A=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KA=`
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

}`;class ZA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new G_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ds({vertexShader:$A,fragmentShader:KA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new lt(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JA extends ms{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,p=null,h=null,m=null,_=null;const E=typeof XRWebGLBinding<"u",v=new ZA,u={},g=n.getContextAttributes();let y=null,x=null;const w=[],M=[],f=new Be;let S=null,b=null;const R=new zn;R.viewport=new At;const P=new zn;P.viewport=new At;const D=[R,P],X=new c1;let N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let L=w[k];return L===void 0&&(L=new Fu,w[k]=L),L.getTargetRaySpace()},this.getControllerGrip=function(k){let L=w[k];return L===void 0&&(L=new Fu,w[k]=L),L.getGripSpace()},this.getHand=function(k){let L=w[k];return L===void 0&&(L=new Fu,w[k]=L),L.getHandSpace()};function $(k){const L=M.indexOf(k.inputSource);if(L===-1)return;const B=w[L];B!==void 0&&(B.update(k.inputSource,k.frame,c||o),B.dispatchEvent({type:k.type,data:k.inputSource}))}function C(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",C),r.removeEventListener("inputsourceschange",W);for(let k=0;k<w.length;k++){const L=M[k];L!==null&&(M[k]=null,w[k].disconnect(L))}N=null,U=null,v.reset();for(const k in u)delete u[k];if(e.setRenderTarget(y),m=null,h=null,p=null,r=null,x=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(f.width,f.height,!1),b!==null){const k=b.camera;k.fov=b.fov,k.zoom=b.zoom,k.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return p===null&&E&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",C),r.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(f),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,z=null,ee=null;g.depth&&(ee=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,B=g.stencil?Tr:Or,z=g.stencil?lo:Oi);const le={colorFormat:n.RGBA8,depthFormat:ee,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(le),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Fi(h.textureWidth,h.textureHeight,{format:Ni,type:Hn,depthTexture:new uo(h.textureWidth,h.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const B={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,B),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Fi(m.framebufferWidth,m.framebufferHeight,{format:Ni,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(k){for(let L=0;L<k.removed.length;L++){const B=k.removed[L],z=M.indexOf(B);z>=0&&(M[z]=null,w[z].disconnect(B))}for(let L=0;L<k.added.length;L++){const B=k.added[L];let z=M.indexOf(B);if(z===-1){for(let le=0;le<w.length;le++)if(le>=M.length){M.push(B),z=le;break}else if(M[le]===null){M[le]=B,z=le;break}if(z===-1)break}const ee=w[z];ee&&ee.connect(B)}}function G(k,L){L===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(L.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let L=k.near,B=k.far;v.texture!==null&&(v.depthNear>0&&(L=v.depthNear),v.depthFar>0&&(B=v.depthFar)),X.near=P.near=R.near=L,X.far=P.far=R.far=B,(N!==X.near||U!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,U=X.far),X.layers.mask=k.layers.mask|6,R.layers.mask=X.layers.mask&-5,P.layers.mask=X.layers.mask&-3;const z=k.parent,ee=X.cameras;G(X,z);for(let le=0;le<ee.length;le++)G(ee[le],z);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),b===null&&k.isPerspectiveCamera&&(b={camera:k,fov:k.fov,zoom:k.zoom}),J(k,X,z)};function J(k,L,B){B===null?k.matrix.copy(L.matrixWorld):(k.matrix.copy(B.matrixWorld),k.matrix.invert(),k.matrix.multiply(L.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(L.projectionMatrix),k.projectionMatrixInverse.copy(L.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=kd*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(X)},this.getCameraTexture=function(k){return u[k]};let V=null;function Z(k,L){if(d=L.getViewerPose(c||o),_=L,d!==null){const B=d.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let z=!1;B.length!==X.cameras.length&&(X.cameras.length=0,z=!0);for(let Re=0;Re<B.length;Re++){const $e=B[Re];let Xe=null;if(m!==null)Xe=m.getViewport($e);else{const It=p.getViewSubImage(h,$e);Xe=It.viewport,Re===0&&(e.setRenderTargetTextures(x,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(x))}let ze=D[Re];ze===void 0&&(ze=new zn,ze.layers.enable(Re),ze.viewport=new At,D[Re]=ze),ze.matrix.fromArray($e.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray($e.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Re===0&&(X.matrix.copy(ze.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),z===!0&&X.cameras.push(ze)}const ee=r.enabledFeatures;if(ee&&ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){p=i.getBinding();const Re=p.getDepthInformation(B[0]);Re&&Re.isValid&&Re.texture&&v.init(Re,r.renderState)}if(ee&&ee.includes("camera-access")&&E){e.state.unbindTexture(),p=i.getBinding();for(let Re=0;Re<B.length;Re++){const $e=B[Re].camera;if($e){let Xe=u[$e];Xe||(Xe=new G_,u[$e]=Xe);const ze=p.getCameraImage($e);Xe.sourceTexture=ze}}}}for(let B=0;B<w.length;B++){const z=M[B],ee=w[B];z!==null&&ee!==void 0&&ee.update(z,L,c||o)}V&&V(k,L),L.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:L}),_=null}const ie=new $_;ie.setAnimationLoop(Z),this.setAnimationLoop=function(k){V=k},this.dispose=function(){}}}const QA=new xt,rx=new Ve;rx.set(-1,0,0,0,1,0,0,0,1);function jA(t,e){function n(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,V_(t)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,g,y,x){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(v,u):u.isMeshLambertMaterial?(s(v,u),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(v,u),p(v,u)):u.isMeshPhongMaterial?(s(v,u),d(v,u),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(v,u),h(v,u),u.isMeshPhysicalMaterial&&m(v,u,x)):u.isMeshMatcapMaterial?(s(v,u),_(v,u)):u.isMeshDepthMaterial?s(v,u):u.isMeshDistanceMaterial?(s(v,u),E(v,u)):u.isMeshNormalMaterial?s(v,u):u.isLineBasicMaterial?(o(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,g,y):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,n(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Ln&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,n(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Ln&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,n(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,n(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);const g=e.get(u),y=g.envMap,x=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(QA.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(rx),v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,v.aoMapTransform))}function o(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,g,y){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*g,v.scale.value=y*.5,u.map&&(v.map.value=u.map,n(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function d(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function p(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function h(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function m(v,u,g){v.ior.value=u.ior,u.diffuseRoughness>0&&(v.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ln&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.retroreflectivity>0&&(v.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,u){u.matcap&&(v.matcap.value=u.matcap)}function E(v,u){const g=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function e2(t,e,n,i){let r={},s={};function o(g,y){const x=y.program;i.uniformBlockBinding(g,x,r[g.id])}function a(g,y){let x=r[g.id];x===void 0&&(_(g),x=l(g),r[g.id]=x,g.addEventListener("dispose",v));const w=y.program;i.updateUBOMapping(g,w);const M=e.render.frame;s[g.id]!==M&&(c(g),s[g.id]=M)}function l(g){const y=t.createBuffer(),x=g.__size,w=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,x,w),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(g){const y=r[g.id],x=g.uniforms,w=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let M=0,f=x.length;M<f;M++){const S=x[M];if(Array.isArray(S))for(let b=0,R=S.length;b<R;b++)d(S[b],M,b,w);else d(S,M,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(g,y,x,w){if(h(g,y,x,w)===!0){const M=g.__offset,f=g.value;if(Array.isArray(f)){let S=0;for(let b=0;b<f.length;b++){const R=f[b],P=E(R,!0);p(R,g.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,g.__data)}}function p(g,y,x){typeof g=="number"||typeof g=="boolean"?y[x]=g:g.isMatrix3?(y[x]=g.elements[0],y[x+1]=g.elements[1],y[x+2]=g.elements[2],y[x+3]=0,y[x+4]=g.elements[3],y[x+5]=g.elements[4],y[x+6]=g.elements[5],y[x+7]=0,y[x+8]=g.elements[6],y[x+9]=g.elements[7],y[x+10]=g.elements[8],y[x+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-x),x):g.toArray(y,x)}function h(g,y,x,w){const M=g.value,f=y+"_"+x;if(Array.isArray(M)){w[f]===void 0&&(w[f]=[]);const S=w[f];let b=!1;for(let R=0;R<M.length;R++)m(M[R],S,R)===!0&&(b=!0);return b}return m(M,w,f)}function m(g,y,x){if(y[x]===void 0)return typeof g=="number"||typeof g=="boolean"?y[x]=g:ArrayBuffer.isView(g)?y[x]=g.slice():y[x]=g.clone(),!0;{const w=y[x];if(typeof g=="number"||typeof g=="boolean"){if(w!==g)return y[x]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(w.equals(g)===!1)return w.copy(g),!0}}return!1}function _(g){const y=g.uniforms;let x=0;const w=16;for(let f=0,S=y.length;f<S;f++){const b=Array.isArray(y[f])?y[f]:[y[f]];for(let R=0,P=b.length;R<P;R++){const D=b[R],X=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(y[f])||Array.isArray(D.value);let U=x;for(let C=0,W=X.length;C<W;C++){const G=X[C],J=E(G,N),V=x%w,Z=V%J.boundary,ie=V+Z;x+=Z,ie!==0&&w-ie<J.storage&&(x+=w-ie),C===0&&(U=x),x+=J.storage}const $=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new $((x-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}const M=x%w;return M>0&&(x+=w-M),g.__size=x,g.__cache={},this}function E(g,y){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=16,x.storage=48):g.isMatrix4?(x.boundary=16,x.storage=64):g.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):He("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(g){const y=g.target;y.removeEventListener("dispose",v),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function u(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:u}}const t2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function n2(){return Ai===null&&(Ai=new B_(t2,16,16,us,ki),Ai.name="DFG_LUT",Ai.minFilter=Rn,Ai.magFilter=Rn,Ai.wrapS=Ji,Ai.wrapT=Ji,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class i2{constructor(e={}){const{canvas:n=Sy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Hn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const E=m,v=new Set([Kh,$h,Yh]),u=new Set([Hn,Oi,wa,lo,Wh,Xh]),g=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let w=null,M=null;const f=[],S=[];let b=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,D=null,X=null,N=null,U=null;this._outputColorSpace=kn;let $=0,C=0,W=null,G=-1,J=null;const V=new At,Z=new At;let ie=null;const k=new Oe(0);let L=0,B=n.width,z=n.height,ee=1,le=null,Ue=null;const Re=new At(0,0,B,z),$e=new At(0,0,B,z);let Xe=!1;const ze=new Aa,It=new ep;let bt=!1,Je=!1;const ft=new xt,wn=new Y,Pt=new At,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function nn(){return W===null?ee:1}let q=i;function pn(A,H){return n.getContext(A,H)}let it,dt,ye,mt,Ce,ke,I,T,Q,de,ue,_e,xe,oe,ce,me,F,ae,se,Se,ve,O,ne;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Hh}`),n.addEventListener("webglcontextlost",he,!1),n.addEventListener("webglcontextrestored",Pe,!1),n.addEventListener("webglcontextcreationerror",ge,!1),q===null){const H="webgl2";if(q=pn(H,A),q===null)throw pn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(A){throw n.removeEventListener("webglcontextlost",he,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ge,!1),at("WebGLRenderer: "+A.message),A}function fe(){it=new oT(q),it.init(),ve=new YA(q,it),dt=new Kw(q,it,e,ve),ye=new XA(q,it),dt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),X=q.createFramebuffer(),N=q.createFramebuffer(),U=q.createFramebuffer(),mt=new cT(q),Ce=new LA,ke=new qA(q,it,ye,Ce,dt,ve,mt),I=new sT(R),T=new f1(q),O=new Yw(q,T),Q=new aT(q,T,mt,O),de=new fT(q,Q,T,O,mt),ae=new uT(q,dt,ke),ce=new Zw(Ce),ue=new PA(R,I,it,dt,O,ce),_e=new jA(R,Ce),xe=new NA,oe=new BA(it),F=new qw(R,I,ye,de,_,l),me=new WA(R,de,dt),ne=new e2(q,mt,dt,ye),se=new $w(q,it,mt),Se=new lT(q,it,mt),mt.programs=ue.programs,R.capabilities=dt,R.extensions=it,R.properties=Ce,R.renderLists=xe,R.shadowMap=me,R.state=ye,R.info=mt}E!==Hn&&(b=new hT(E,n.width,n.height,a,r,s));const K=new JA(R,q);this.xr=K,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(A){A!==void 0&&(ee=A,this.setSize(B,z,!1))},this.getSize=function(A){return A.set(B,z)},this.setSize=function(A,H,re=!0){if(K.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,z=H,n.width=Math.floor(A*ee),n.height=Math.floor(H*ee),re===!0&&(n.style.width=A+"px",n.style.height=H+"px"),b!==null&&b.setSize(n.width,n.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(B*ee,z*ee).floor()},this.setDrawingBufferSize=function(A,H,re){B=A,z=H,ee=re,n.width=Math.floor(A*re),n.height=Math.floor(H*re),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(E===Hn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(Re)},this.setViewport=function(A,H,re,j){A.isVector4?Re.set(A.x,A.y,A.z,A.w):Re.set(A,H,re,j),ye.viewport(V.copy(Re).multiplyScalar(nn()).round())},this.getScissor=function(A){return A.copy($e)},this.setScissor=function(A,H,re,j){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,H,re,j),ye.scissor(Z.copy($e).multiplyScalar(nn()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(A){ye.setScissorTest(Xe=A)},this.setOpaqueSort=function(A){le=A},this.setTransparentSort=function(A){Ue=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,re=!0){let j=0;if(A){let te=!1;if(W!==null){const Ee=W.texture.format;te=v.has(Ee)}if(te){const Ee=W.texture.type,Le=u.has(Ee),Me=F.getClearColor(),Ae=F.getClearAlpha(),De=Me.r,qe=Me.g,je=Me.b;Le?(g[0]=De,g[1]=qe,g[2]=je,g[3]=Ae,q.clearBufferuiv(q.COLOR,0,g)):(y[0]=De,y[1]=qe,y[2]=je,y[3]=Ae,q.clearBufferiv(q.COLOR,0,y))}else j|=q.COLOR_BUFFER_BIT}H&&(j|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(j|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&q.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){n.removeEventListener("webglcontextlost",he,!1),n.removeEventListener("webglcontextrestored",Pe,!1),n.removeEventListener("webglcontextcreationerror",ge,!1),F.dispose(),xe.dispose(),oe.dispose(),ke.dispose(),Ce.dispose(),I.dispose(),de.dispose(),Q.dispose(),O.dispose(),ne.dispose(),ue.dispose(),K.dispose(),K.removeEventListener("sessionstart",zi),K.removeEventListener("sessionend",Ei),Ut.stop()};function he(A){A.preventDefault(),Om("WebGLRenderer: Context Lost."),P=!0}function Pe(){Om("WebGLRenderer: Context Restored."),P=!1;const A=mt.autoReset,H=me.enabled,re=me.autoUpdate,j=me.needsUpdate,te=me.type;fe(),mt.autoReset=A,me.enabled=H,me.autoUpdate=re,me.needsUpdate=j,me.type=te}function ge(A){at("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ke(A){const H=A.target;H.removeEventListener("dispose",Ke),gt(H)}function gt(A){yt(A),Ce.remove(A)}function yt(A){const H=Ce.get(A).programs;H!==void 0&&(H.forEach(function(re){ue.releaseProgram(re)}),A.isShaderMaterial&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,re,j,te,Ee){H===null&&(H=Zt);const Le=te.isMesh&&te.matrixWorld.determinantAffine()<0,Me=cx(A,H,re,j,te);ye.setMaterial(j,Le);let Ae=re.index,De=1;if(j.wireframe===!0){if(Ae=Q.getWireframeAttribute(re),Ae===void 0)return;De=2}const qe=re.drawRange,je=re.attributes.position;let Ie=qe.start*De,et=(qe.start+qe.count)*De;Ee!==null&&(Ie=Math.max(Ie,Ee.start*De),et=Math.min(et,(Ee.start+Ee.count)*De)),Ae!==null?(Ie=Math.max(Ie,0),et=Math.min(et,Ae.count)):je!=null&&(Ie=Math.max(Ie,0),et=Math.min(et,je.count));const Ft=et-Ie;if(Ft<0||Ft===1/0)return;O.setup(te,j,Me,re,Ae);let vt,ht=se;if(Ae!==null&&(vt=T.get(Ae),ht=Se,ht.setIndex(vt)),te.isMesh)j.wireframe===!0?(ye.setLineWidth(j.wireframeLinewidth*nn()),ht.setMode(q.LINES)):ht.setMode(q.TRIANGLES);else if(te.isLine){let rn=j.linewidth;rn===void 0&&(rn=1),ye.setLineWidth(rn*nn()),te.isLineSegments?ht.setMode(q.LINES):te.isLineLoop?ht.setMode(q.LINE_LOOP):ht.setMode(q.LINE_STRIP)}else te.isPoints?ht.setMode(q.POINTS):te.isSprite&&ht.setMode(q.TRIANGLES);if(te.isBatchedMesh)if(it.get("WEBGL_multi_draw"))ht.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const rn=te._multiDrawStarts,Ne=te._multiDrawCounts,gn=te._multiDrawCount,ot=Ae?T.get(Ae).bytesPerElement:1,Vr=Ce.get(j).currentProgram.getUniforms();for(let sn=0;sn<gn;sn++)Vr.setValue(q,"_gl_DrawID",sn),ht.render(rn[sn]/ot,Ne[sn])}else if(te.isInstancedMesh)ht.renderInstances(Ie,Ft,te.count);else if(re.isInstancedBufferGeometry){const rn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ne=Math.min(re.instanceCount,rn);ht.renderInstances(Ie,Ft,Ne)}else ht.render(Ie,Ft)};function Dt(A,H,re,j){D!==null&&A.isNodeMaterial&&D.setObject(j,A),bt===!0&&ce.setState(A,re,!1),A.transparent===!0&&A.side===mi&&A.forceSinglePass===!1?(A.side=Ln,A.needsUpdate=!0,xo(A,H,j),A.side=cs,A.needsUpdate=!0,xo(A,H,j),A.side=mi):xo(A,H,j)}this.compile=function(A,H,re=null){re===null&&(re=A),D!==null&&D.renderStart(A,H,re),M=oe.get(re),M.init(H),S.push(M),re.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),A!==re&&A.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(M.pushLight(te),te.castShadow&&M.pushShadow(te))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Je=this.localClippingEnabled,bt=ce.init(this.clippingPlanes,Je),bt===!0&&ce.setGlobalState(this.clippingPlanes,H),D!==null&&me.render(M.state.shadowsArray,re,H);const j=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ee=te.material;if(Ee)if(Array.isArray(Ee))for(let Le=0;Le<Ee.length;Le++){const Me=Ee[Le];Dt(Me,re,H,te),j.add(Me)}else Dt(Ee,re,H,te),j.add(Ee)}),M=S.pop(),D!==null&&D.renderEnd(),j},this.compileAsync=function(A,H,re=null){const j=this.compile(A,H,re);return new Promise(te=>{function Ee(){if(j.forEach(function(Le){const Ae=Ce.get(Le).currentProgram;(Ae===void 0||Ae.isReady())&&j.delete(Le)}),j.size===0){te(A);return}setTimeout(Ee,10)}it.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let mn=null;function Nn(A){mn&&mn(A)}function zi(){Ut.stop()}function Ei(){Ut.start()}const Ut=new $_;Ut.setAnimationLoop(Nn),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(A){mn=A,K.setAnimationLoop(A),A===null?Ut.stop():Ut.start()},K.addEventListener("sessionstart",zi),K.addEventListener("sessionend",Ei),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,H);const re=K.enabled===!0&&K.isPresenting===!0,j=b!==null&&(W===null||re)&&b.begin(R,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,W),M=oe.get(A,S.length),M.init(H),M.state.textureUnits=ke.getTextureUnits(),S.push(M),ft.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?It.setFromArrayCamera(H):ze.setFromProjectionMatrix(ft,_i,H.reversedDepth),Je=this.localClippingEnabled,bt=ce.init(this.clippingPlanes,Je),w=xe.get(A,f.length),w.init(),f.push(w),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){const Le=R.xr.getDepthSensingMesh();Le!==null&&Dn(Le,H,-1/0,R.sortObjects)}Dn(A,H,0,R.sortObjects),w.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&w.sort(le,Ue),Wt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Wt&&F.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),bt===!0&&ce.beginShadows();const te=M.state.shadowsArray;if(me.render(te,A,H),bt===!0&&ce.endShadows(),(j&&b.hasRenderPass())===!1){const Le=w.opaque,Me=w.transmissive;if(M.setupLights(),H.isArrayCamera){const Ae=H.cameras;if(Me.length>0)for(let De=0,qe=Ae.length;De<qe;De++){const je=Ae[De];$n(Le,Me,A,je)}Wt&&F.render(A);for(let De=0,qe=Ae.length;De<qe;De++){const je=Ae[De];ri(w,A,je,je.viewport)}}else Me.length>0&&$n(Le,Me,A,H),Wt&&F.render(A),ri(w,A,H)}W!==null&&C===0&&(ke.updateMultisampleRenderTarget(W),ke.updateRenderTargetMipmap(W)),j&&b.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),O.resetDefaultState(),G=-1,J=null,S.pop(),S.length>0?(M=S[S.length-1],ke.setTextureUnits(M.state.textureUnits),bt===!0&&ce.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,D!==null&&D.renderEnd()};function Dn(A,H,re,j){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){const Le=H.isArrayCamera?It:ze;if(!A.frustumCulled||A.intersectsFrustum(Le)){j&&Pt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ft);const Me=de.update(A),Ae=A.material;Ae.visible&&w.push(A,Me,Ae,re,Pt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const Le=H.isArrayCamera?It:ze;if(!A.frustumCulled||A.intersectsFrustum(Le)){const Me=de.update(A),Ae=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pt.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Pt.copy(Me.boundingSphere.center)),Pt.applyMatrix4(A.matrixWorld).applyMatrix4(ft)),Array.isArray(Ae)){const De=Me.groups;for(let qe=0,je=De.length;qe<je;qe++){const Ie=De[qe],et=Ae[Ie.materialIndex];et&&et.visible&&w.push(A,Me,et,re,Pt.z,Ie,H)}}else Ae.visible&&w.push(A,Me,Ae,re,Pt.z,null,H)}}}const Ee=A.children;for(let Le=0,Me=Ee.length;Le<Me;Le++)Dn(Ee[Le],H,re,j)}function ri(A,H,re,j){const{opaque:te,transmissive:Ee,transparent:Le}=A;M.setupLightsView(re),bt===!0&&ce.setGlobalState(R.clippingPlanes,re),j&&ye.viewport(V.copy(j)),te.length>0&&si(te,H,re),Ee.length>0&&si(Ee,H,re),Le.length>0&&si(Le,H,re),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function $n(A,H,re,j){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){const Ie=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new Fi(1,1,{generateMipmaps:!0,type:Ie?ki:Hn,minFilter:wr,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const Ee=M.state.transmissionRenderTarget[j.id],Le=j.viewport||V;Ee.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);const Me=R.getRenderTarget(),Ae=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor(k),L=R.getClearAlpha(),L<1&&R.setClearColor(16777215,.5),R.clear(),Wt&&F.render(re);const qe=R.toneMapping;R.toneMapping=ji;const je=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),bt===!0&&ce.setGlobalState(R.clippingPlanes,j),si(A,re,j),ke.updateMultisampleRenderTarget(Ee),ke.updateRenderTargetMipmap(Ee),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let et=0,Ft=H.length;et<Ft;et++){const vt=H[et],{object:ht,geometry:rn,material:Ne,group:gn}=vt;if(Ne.side===mi&&ht.layers.test(j.layers)){const ot=Ne.side;Ne.side=Ln,Ne.needsUpdate=!0,mp(ht,re,j,rn,Ne,gn),Ne.side=ot,Ne.needsUpdate=!0,Ie=!0}}Ie===!0&&(ke.updateMultisampleRenderTarget(Ee),ke.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Me,Ae,De),R.setClearColor(k,L),je!==void 0&&(j.viewport=je),R.toneMapping=qe}function si(A,H,re){const j=H.isScene===!0?H.overrideMaterial:null;for(let te=0,Ee=A.length;te<Ee;te++){const Le=A[te],{object:Me,geometry:Ae,group:De}=Le;let qe=Le.material;qe.allowOverride===!0&&j!==null&&(qe=j),Me.layers.test(re.layers)&&mp(Me,H,re,Ae,qe,De)}}function mp(A,H,re,j,te,Ee){D!==null&&te.isNodeMaterial&&D.setObject(A,te),A.onBeforeRender(R,H,re,j,te,Ee),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(R,H,re,j,A,Ee),te.transparent===!0&&te.side===mi&&te.forceSinglePass===!1?(te.side=Ln,te.needsUpdate=!0,R.renderBufferDirect(re,H,j,te,A,Ee),te.side=cs,te.needsUpdate=!0,R.renderBufferDirect(re,H,j,te,A,Ee),te.side=mi):R.renderBufferDirect(re,H,j,te,A,Ee),A.onAfterRender(R,H,re,j,te,Ee)}function gp(A){let H=0;for(const re of A)re.texture!==null&&H++;return H}function xo(A,H,re){H.isScene!==!0&&(H=Zt);const j=Ce.get(A),te=M.state.lights,Ee=M.state.shadowsArray,Le=te.state.version,Me=ue.getParameters(A,te.state,Ee,H,re,M.state.lightProbeGridArray),Ae=ue.getProgramCacheKey(Me);let De=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,j.fog=H.fog;const qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=I.get(A.envMap||j.environment,qe),j.envMapRotation=j.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",Ke),De=new Map,j.programs=De,j.programVariants=new Map);let je=De.get(Ae);if(je!==void 0){if(j.currentProgram===je&&j.lightsStateVersion===Le)return _p(A,Me),je}else Me.uniforms=ue.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,re,Me),A.onBeforeCompile(Me,R),je=ue.acquireProgram(Me,Ae),De.set(Ae,je),j.uniforms=Me.uniforms;const Ie=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=ce.uniform),_p(A,Me),j.needsLights=fx(A),j.lightsStateVersion=Le,j.needsLights&&(Ie.ambientLightColor.value=te.state.ambient,Ie.lightProbe.value=te.state.probe,Ie.sunLights.value=te.state.sun,Ie.sunLightShadows.value=te.state.sunShadow,Ie.directionalLights.value=te.state.directional,Ie.directionalLightShadows.value=te.state.directionalShadow,Ie.spotLights.value=te.state.spot,Ie.spotLightShadows.value=te.state.spotShadow,Ie.rectAreaLights.value=te.state.rectArea,Ie.ltc_1.value=te.state.rectAreaLTC1,Ie.ltc_2.value=te.state.rectAreaLTC2,Ie.pointLights.value=te.state.point,Ie.pointLightShadows.value=te.state.pointShadow,Ie.hemisphereLights.value=te.state.hemi,Ie.sunShadowMatrix.value=te.state.sunShadowMatrix,Ie.sunShadowCascade.value=te.state.sunShadowCascade,Ie.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ie.spotLightMatrix.value=te.state.spotLightMatrix,Ie.spotLightMap.value=te.state.spotLightMap,Ie.pointShadowMatrix.value=te.state.pointShadowMatrix),j.numLightProbeGrids=gp(M.state.lightProbeGridArray),j.currentProgram=je,j.uniformsList=null,je}function lx(A,H,re,j,te){const Ee=Ce.get(A),Le=Ee.currentProgram.id+","+j+","+te;let Me=Ee.programVariants.get(Le);return Me===void 0?(Me=xo(A,H,re),Ee.programVariants.set(Le,Me)):(Ee.currentProgram=Me,Ee.uniformsList=null,Ee.outputColorSpace=j,Ee.toneMapping=te),Me}function vp(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Kl.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function _p(A,H){const re=Ce.get(A);re.outputColorSpace=H.outputColorSpace,re.batching=H.batching,re.batchingColor=H.batchingColor,re.instancing=H.instancing,re.instancingColor=H.instancingColor,re.instancingMorph=H.instancingMorph,re.skinning=H.skinning,re.morphTargets=H.morphTargets,re.morphNormals=H.morphNormals,re.morphColors=H.morphColors,re.morphTargetsCount=H.morphTargetsCount,re.numClippingPlanes=H.numClippingPlanes,re.numIntersection=H.numClipIntersection,re.vertexAlphas=H.vertexAlphas,re.vertexTangents=H.vertexTangents,re.toneMapping=H.toneMapping}function cx(A,H,re,j,te){H.isScene!==!0&&(H=Zt),ke.resetTextureUnits();const Ee=H.fog,Le=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?H.environment:null,Me=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:nt.workingColorSpace,Ae=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,De=I.get(j.envMap||Le,Ae),qe=j.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,je=!!re.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ie=!!re.morphAttributes.position,et=!!re.morphAttributes.normal,Ft=!!re.morphAttributes.color;let vt=ji;j.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(vt=R.toneMapping);const ht=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,rn=ht!==void 0?ht.length:0,Ne=Ce.get(j),gn=M.state.lights;if(bt===!0&&(Je===!0||A!==J)){const wt=A===J&&j.id===G;ce.setState(j,A,wt)}let ot=!1,Vr=!1;j.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==gn.state.version||te.isBatchedMesh&&Ne.batching===!1||!te.isBatchedMesh&&Ne.batching===!0||te.isBatchedMesh&&Ne.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ne.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ne.instancing===!1||!te.isInstancedMesh&&Ne.instancing===!0||te.isSkinnedMesh&&Ne.skinning===!1||!te.isSkinnedMesh&&Ne.skinning===!0||te.isInstancedMesh&&Ne.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ne.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ne.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ne.instancingMorph===!1&&te.morphTexture!==null||Ne.envMap!==De||j.fog===!0&&Ne.fog!==Ee||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ce.numPlanes||Ne.numIntersection!==ce.numIntersection)||Ne.vertexAlphas!==qe||Ne.vertexTangents!==je||Ne.morphTargets!==Ie||Ne.morphNormals!==et||Ne.morphColors!==Ft||Ne.morphTargetsCount!==rn||Ne.numLightProbeGrids!==gp(M.state.lightProbeGridArray)?ot=!0:(Ne.outputColorSpace!==Me||Ne.toneMapping!==vt)&&(Vr=!0):(ot=!0,Ne.__version=j.version);let sn=Ne.currentProgram;(ot===!0||Vr===!0)&&(sn=Vr===!0?lx(j,H,te,Me,vt):xo(j,H,te),D&&j.isNodeMaterial&&D.onUpdateProgram(j,sn,Ne));let Oa=!1,ar=!1,Wr=!1;const rt=sn.getUniforms(),Jt=Ne.uniforms;if(ye.useProgram(sn.program)&&(Oa=!0,ar=!0,Wr=!0),j.id!==G&&(G=j.id,ar=!0),Oa||J!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),rt.setValue(q,"projectionMatrix",A.projectionMatrix),rt.setValue(q,"viewMatrix",A.matrixWorldInverse);const Xt=rt.map.cameraPosition;Xt!==void 0&&Xt.setValue(q,wn.setFromMatrixPosition(A.matrixWorld)),dt.logarithmicDepthBuffer&&rt.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&rt.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,ar=!0,Wr=!0)}if(Ne.needsLights&&(gn.state.sunShadowMap.length>0&&rt.setValue(q,"sunShadowMap",gn.state.sunShadowMap,ke),gn.state.directionalShadowMap.length>0&&rt.setValue(q,"directionalShadowMap",gn.state.directionalShadowMap,ke),gn.state.spotShadowMap.length>0&&rt.setValue(q,"spotShadowMap",gn.state.spotShadowMap,ke),gn.state.pointShadowMap.length>0&&rt.setValue(q,"pointShadowMap",gn.state.pointShadowMap,ke)),te.isSkinnedMesh){rt.setOptional(q,te,"bindMatrix"),rt.setOptional(q,te,"bindMatrixInverse");const wt=te.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),rt.setValue(q,"boneTexture",wt.boneTexture,ke))}te.isBatchedMesh&&(rt.setOptional(q,te,"batchingTexture"),rt.setValue(q,"batchingTexture",te._matricesTexture,ke),rt.setOptional(q,te,"batchingIdTexture"),rt.setValue(q,"batchingIdTexture",te._indirectTexture,ke),rt.setOptional(q,te,"batchingColorTexture"),te._colorsTexture!==null&&rt.setValue(q,"batchingColorTexture",te._colorsTexture,ke));const oi=re.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ae.update(te,re,sn),(ar||Ne.receiveShadow!==te.receiveShadow)&&(Ne.receiveShadow=te.receiveShadow,rt.setValue(q,"receiveShadow",te.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&H.environment!==null&&(Jt.envMapIntensity.value=H.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=n2()),ar){if(rt.setValue(q,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&ux(Jt,Wr),Ee&&j.fog===!0&&_e.refreshFogUniforms(Jt,Ee),_e.refreshMaterialUniforms(Jt,j,ee,z,M.state.transmissionRenderTarget[A.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){const wt=x;let Xt=0;for(const Hi of M.state.lightProbeGridArray)Hi.texture!==null&&(wt.textures[Xt]=Hi.texture,wt.min[Xt]=Hi.boundingBox.min,wt.max[Xt]=Hi.boundingBox.max,wt.resolution[Xt]=Hi.resolution,Xt++);for(const Hi in wt)wt[Hi].length=Xt;Jt.probesSH.value=wt.textures,Jt.probesMin.value=wt.min,Jt.probesMax.value=wt.max,Jt.probesResolution.value=wt.resolution}Kl.upload(q,vp(Ne),Jt,ke)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Kl.upload(q,vp(Ne),Jt,ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&rt.setValue(q,"center",te.center),rt.setValue(q,"modelViewMatrix",te.modelViewMatrix),rt.setValue(q,"normalMatrix",te.normalMatrix),rt.setValue(q,"modelMatrix",te.matrixWorld),j.uniformsGroups!==void 0){const wt=j.uniformsGroups;for(let Xt=0,Hi=wt.length;Xt<Hi;Xt++){const Sp=wt[Xt];ne.update(Sp,sn),ne.bind(Sp,sn)}}return sn}function ux(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function fx(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,H,re){const j=Ce.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ce.get(A.texture).__webglTexture=H,Ce.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:re,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const re=Ce.get(A);re.__webglFramebuffer=H,re.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,re=0){W=A,$=H,C=re;let j=null,te=!1,Ee=!1;if(A){const Me=Ce.get(A);if(Me.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(q.FRAMEBUFFER,Me.__webglFramebuffer),V.copy(A.viewport),Z.copy(A.scissor),ie=A.scissorTest,ye.viewport(V),ye.scissor(Z),ye.setScissorTest(ie),G=-1;return}else if(Me.__webglFramebuffer===void 0)ke.setupRenderTarget(A);else if(Me.__hasExternalTextures)ke.rebindTextures(A,Ce.get(A.texture).__webglTexture,Ce.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const qe=A.depthTexture;if(Me.__boundDepthTexture!==qe){if(qe!==null&&Ce.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(A)}}const Ae=A.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(Ee=!0);const De=Ce.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(De[H])?j=De[H][re]:j=De[H],te=!0):A.samples>0&&ke.useMultisampledRTT(A)===!1?j=Ce.get(A).__webglMultisampledFramebuffer:Array.isArray(De)?j=De[re]:j=De,V.copy(A.viewport),Z.copy(A.scissor),ie=A.scissorTest}else V.copy(Re).multiplyScalar(ee).floor(),Z.copy($e).multiplyScalar(ee).floor(),ie=Xe;if(re!==0&&(j=X),ye.bindFramebuffer(q.FRAMEBUFFER,j)&&ye.drawBuffers(A,j),ye.viewport(V),ye.scissor(Z),ye.setScissorTest(ie),te){const Me=Ce.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,re)}else if(Ee){const Me=H;for(let Ae=0;Ae<A.textures.length;Ae++){const De=Ce.get(A.textures[Ae]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ae,De.__webglTexture,re,Me)}}else if(A!==null&&re!==0){const Me=Ce.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Me.__webglTexture,re)}G=-1};function xp(A){const H=Ce.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=dt.textureFormatReadable(A.format),H.__typeReadable=dt.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,re,j,te,Ee,Le,Me=0){if(!(A&&A.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){ye.bindFramebuffer(q.FRAMEBUFFER,Ae);try{const De=A.textures[Me],qe=De.format,je=De.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Me);const Ie=xp(De);if(Ie.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-j&&re>=0&&re<=A.height-te&&q.readPixels(H,re,j,te,ve.convert(qe),ve.convert(je),Ee)}finally{const De=W!==null?Ce.get(W).__webglFramebuffer:null;ye.bindFramebuffer(q.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,H,re,j,te,Ee,Le,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ce.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ae=Ae[Le],Array.isArray(Ae)&&(Ae=Ae[0])),Ae)if(H>=0&&H<=A.width-j&&re>=0&&re<=A.height-te){ye.bindFramebuffer(q.FRAMEBUFFER,Ae);const De=A.textures[Me],qe=De.format,je=De.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Me);const Ie=xp(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,et),q.bufferData(q.PIXEL_PACK_BUFFER,Ee.byteLength,q.STREAM_READ),q.readPixels(H,re,j,te,ve.convert(qe),ve.convert(je),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Ft=W!==null?Ce.get(W).__webglFramebuffer:null;ye.bindFramebuffer(q.FRAMEBUFFER,Ft);const vt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await My(q,vt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,et),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ee),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(et),q.deleteSync(vt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,re=0){const j=Math.pow(2,-re),te=Math.floor(A.image.width*j),Ee=Math.floor(A.image.height*j),Le=H!==null?H.x:0,Me=H!==null?H.y:0;ke.setTexture2D(A,0),q.copyTexSubImage2D(q.TEXTURE_2D,re,0,0,Le,Me,te,Ee),ye.unbindTexture()},this.copyTextureToTexture=function(A,H,re=null,j=null,te=0,Ee=0){let Le,Me,Ae,De,qe,je,Ie,et,Ft;const vt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(re!==null)Le=re.max.x-re.min.x,Me=re.max.y-re.min.y,Ae=re.isBox3?re.max.z-re.min.z:1,De=re.min.x,qe=re.min.y,je=re.isBox3?re.min.z:0;else{const rt=Math.pow(2,-te);Le=Math.floor(vt.width*rt),Me=Math.floor(vt.height*rt),A.isDataArrayTexture?Ae=vt.depth:A.isData3DTexture?Ae=Math.floor(vt.depth*rt):Ae=1,De=0,qe=0,je=0}j!==null?(Ie=j.x,et=j.y,Ft=j.z):(Ie=0,et=0,Ft=0);const ht=ve.convert(H.format),rn=ve.convert(H.type);let Ne;H.isData3DTexture?(ke.setTexture3D(H,0),Ne=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ke.setTexture2DArray(H,0),Ne=q.TEXTURE_2D_ARRAY):(ke.setTexture2D(H,0),Ne=q.TEXTURE_2D),ye.activeTexture(q.TEXTURE0),ye.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),ye.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ye.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);const gn=ye.getParameter(q.UNPACK_ROW_LENGTH),ot=ye.getParameter(q.UNPACK_IMAGE_HEIGHT),Vr=ye.getParameter(q.UNPACK_SKIP_PIXELS),sn=ye.getParameter(q.UNPACK_SKIP_ROWS),Oa=ye.getParameter(q.UNPACK_SKIP_IMAGES);ye.pixelStorei(q.UNPACK_ROW_LENGTH,vt.width),ye.pixelStorei(q.UNPACK_IMAGE_HEIGHT,vt.height),ye.pixelStorei(q.UNPACK_SKIP_PIXELS,De),ye.pixelStorei(q.UNPACK_SKIP_ROWS,qe),ye.pixelStorei(q.UNPACK_SKIP_IMAGES,je);const ar=A.isDataArrayTexture||A.isData3DTexture,Wr=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const rt=Ce.get(A),Jt=Ce.get(H),oi=Ce.get(rt.__renderTarget),wt=Ce.get(Jt.__renderTarget);ye.bindFramebuffer(q.READ_FRAMEBUFFER,oi.__webglFramebuffer),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Xt=0;Xt<Ae;Xt++)ar&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ce.get(A).__webglTexture,te,je+Xt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,Ee,Ft+Xt)),q.blitFramebuffer(De,qe,De+Le,qe+Me,Ie,et,Ie+Le,et+Me,q.DEPTH_BUFFER_BIT,q.NEAREST);ye.bindFramebuffer(q.READ_FRAMEBUFFER,null),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||Ce.has(A)){const rt=Ce.get(A),Jt=Ce.get(H);ye.bindFramebuffer(q.READ_FRAMEBUFFER,N),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,U);for(let oi=0;oi<Ae;oi++)ar?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,rt.__webglTexture,te,je+oi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,rt.__webglTexture,te),Wr?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.__webglTexture,Ee,Ft+oi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Jt.__webglTexture,Ee),te!==0?q.blitFramebuffer(De,qe,De+Le,qe+Me,Ie,et,Ie+Le,et+Me,q.COLOR_BUFFER_BIT,q.NEAREST):Wr?q.copyTexSubImage3D(Ne,Ee,Ie,et,Ft+oi,De,qe,Le,Me):q.copyTexSubImage2D(Ne,Ee,Ie,et,De,qe,Le,Me);ye.bindFramebuffer(q.READ_FRAMEBUFFER,null),ye.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Wr?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Ne,Ee,Ie,et,Ft,Le,Me,Ae,ht,rn,vt.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Ne,Ee,Ie,et,Ft,Le,Me,Ae,ht,vt.data):q.texSubImage3D(Ne,Ee,Ie,et,Ft,Le,Me,Ae,ht,rn,vt):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ee,Ie,et,Le,Me,ht,rn,vt.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ee,Ie,et,vt.width,vt.height,ht,vt.data):q.texSubImage2D(q.TEXTURE_2D,Ee,Ie,et,Le,Me,ht,rn,vt);ye.pixelStorei(q.UNPACK_ROW_LENGTH,gn),ye.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ot),ye.pixelStorei(q.UNPACK_SKIP_PIXELS,Vr),ye.pixelStorei(q.UNPACK_SKIP_ROWS,sn),ye.pixelStorei(q.UNPACK_SKIP_IMAGES,Oa),Ee===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Ne),ye.unbindTexture()},this.initRenderTarget=function(A){Ce.get(A).__webglFramebuffer===void 0&&ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ke.setTextureCube(A,0):A.isData3DTexture?ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ke.setTexture2DArray(A,0):ke.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){$=0,C=0,W=null,ye.reset(),O.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}const P0=[[730,1150,2500],[570,850,2400],[530,1840,2480],[640,1190,2390],[400,1950,2550]],L0=[41.2,41.2,49,41.2,55,49,41.2,36.7];function r2(t){const{ctx:e,out:n}=t.audio,i=e.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=5,i.connect(n);const r=e.createBuffer(1,e.sampleRate,e.sampleRate),s=r.getChannelData(0);for(let x=0;x<s.length;x+=1)s[x]=Math.random()*2-1;const o=(x,w,M,f)=>{const S=e.createGain();return S.gain.setValueAtTime(1e-4,x),S.gain.exponentialRampToValueAtTime(f,x+w),S.gain.exponentialRampToValueAtTime(1e-4,x+M),S.connect(i),S},a=(x,w,M,f,S,b,R=.005)=>{const P=e.createOscillator();P.type=x,P.frequency.setValueAtTime(w,f),P.frequency.exponentialRampToValueAtTime(Math.max(20,M),f+S),P.connect(o(f,R,S,b)),P.start(f),P.stop(f+S+.05)},l=(x,w,M,f,S,b,R=.003)=>{const P=e.createBufferSource();P.buffer=r,P.loop=!0;const D=e.createBiquadFilter();D.type=x,D.frequency.setValueAtTime(w,f),D.frequency.exponentialRampToValueAtTime(Math.max(30,M),f+S),P.connect(D).connect(o(f,R,S,b)),P.start(f,Math.random()*.8),P.stop(f+S+.05)},c=e.createBufferSource();c.buffer=r,c.loop=!0;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=3600,d.Q.value=.5;const p=e.createGain();p.gain.value=.02,c.connect(d).connect(p).connect(i),c.start();const h=e.createWaveShaper(),m=new Float32Array(257);for(let x=0;x<m.length;x+=1)m[x]=Math.tanh((x-128)/128*3.2);h.curve=m;const _=e.createGain();_.gain.value=.85;const E=[6,8,9].map((x,w)=>{const M=e.createBiquadFilter();M.type="bandpass",M.Q.value=x;const f=e.createGain();return f.gain.value=[1.5,1.2,.7][w],h.connect(M).connect(f).connect(_),M});_.connect(i);let v=null;const u=x=>Math.max(1,Math.min(7,x.split(/[^A-Z]*[AEIOUY]+[^AEIOUY]*/).length-1));let g=0,y=0;return{update({playing:x,through:w,rage:M,course:f}){const S=e.currentTime;p.gain.setTargetAtTime(.018+M*.04,S,.3);const b=60/(126+w*40+f*9)/2;if(!x){y=S+.05,g=0;return}for(y<S-.5&&(y=S);y<S+.12;){const R=g%8;if(R%2===0){const P=L0[Math.floor(g/2)%L0.length]*2;a("triangle",P,P*.985,y,b*1.6,.26)}(R===0||R===5)&&a("sine",130,42,y,.16,.42),(R===2||R===6)&&l("bandpass",1900,1300,y,.11,.24),(w>.3||R%2===1)&&l("highpass",7500,7e3,y,.035,.09),(R===3||R===7||w>.6&&R%2===1)&&a("square",R===3?1240:1660,R===3?1230:1650,y,.06,.028),f>=1&&(R===3||R===6)&&a("square",700,1050,y,.05,.03),f>=2&&R%2===0&&(a("square",562,556,y,.11,.05),a("square",845,838,y,.09,.035)),f>=3&&R%4===0&&a("sine",82,34,y,.3,.5),g+=1,y+=b}},shout(x,w){const M=e.currentTime+.01,f=u(x),S=.13+w*.03,b=150+w*110;if(v)try{v.stop(M)}catch{}const R=e.createOscillator();R.type="sawtooth";const P=e.createGain();P.gain.setValueAtTime(1e-4,M);for(let D=0;D<f;D+=1){const X=M+D*S,N=D===f-1,U=N?S*2.2:S,$=1+D/Math.max(1,f-1)*.35+(Math.random()-.5)*.12;R.frequency.setValueAtTime(b*$*.86,X),R.frequency.linearRampToValueAtTime(b*$*1.18,X+U*.35),R.frequency.linearRampToValueAtTime(b*$*(N?.72:.95),X+U);const C=P0[Math.floor(Math.random()*P0.length)];E.forEach((W,G)=>W.frequency.setTargetAtTime(C[G],X,.018)),P.gain.setTargetAtTime(.75+w*.35,X,.01),P.gain.setTargetAtTime(1e-4,X+U*.72,.022),l("bandpass",2600,1700,X,.045,.1+w*.08)}R.connect(P).connect(h),R.start(M),R.stop(M+S*(f+1.4)+.1),v=R},cry(x){const w=e.currentTime+.01;if(x==="flock")for(let M=0;M<6;M+=1){const f=560+Math.random()*500;a("square",f,f*1.6,w+M*.06+Math.random()*.03,.07,.05)}else if(x==="shark"){a("sawtooth",92,58,w,.34,.24,.05);for(let M=0;M<3;M+=1)l("bandpass",2400,900,w+.12+M*.11,.05,.4)}else if(x==="chicken"){for(let M=0;M<3;M+=1)a("square",620+M*60,980+M*160,w+M*.09,.07,.055);a("square",780,1500,w+.29,.16,.065)}else if(x==="fish")for(let M=0;M<3;M+=1)a("sine",260+M*90,760+M*80,w+M*.1,.09,.14),l("lowpass",1500,400,w+M*.1,.06,.16);else{const M=e.createOscillator();M.type="sawtooth",M.frequency.setValueAtTime(118,w),M.frequency.linearRampToValueAtTime(172,w+.25),M.frequency.linearRampToValueAtTime(104,w+.85);const f=e.createBiquadFilter();f.type="lowpass",f.Q.value=5,f.frequency.setValueAtTime(260,w),f.frequency.linearRampToValueAtTime(900,w+.3),f.frequency.linearRampToValueAtTime(320,w+.85),M.connect(f).connect(o(w,.08,.9,.3)),M.start(w),M.stop(w+1)}},slap(x,w){const M=e.currentTime+.002;l("bandpass",1500,700,M,.09,1,.001),l("highpass",3200,2400,M,.035,.55,.001),a("sine",210,65,M,.13,.65,.002);const f=392*Math.pow(2,Math.min(12,x)/12);a("triangle",f,f,M+.02,.14,.12),w&&a("triangle",f*1.5,f*1.5,M+.08,.2,.14)},whiff(){l("bandpass",500,1700,e.currentTime+.002,.16,.28,.05)},splat(){const x=e.currentTime+.002;l("lowpass",1300,180,x,.2,.7),a("sine",340,90,x,.14,.3),a("square",1900,1880,x+.03,.05,.03)},rumble(){const x=e.currentTime+.01;l("lowpass",90,320,x,1.9,.9,1.2);for(let w=0;w<9;w+=1)a("sine",70+w*6,40,x+w*.2,.22,.2+w*.03);a("triangle",1500,260,x+1.3,.75,.12,.2)},boom(){const x=e.currentTime+.002;a("sine",120,24,x,.7,1,.002),l("lowpass",900,70,x,.5,1,.002);for(let w=0;w<6;w+=1)a("triangle",1400+Math.random()*2600,1200,x+.03+Math.random()*.25,.2,.07)},moan(){const x=e.currentTime+.01;for(const[w,M]of[[74,.34],[111,.2]]){const f=e.createOscillator();f.type="sawtooth",f.frequency.setValueAtTime(w*.85,x),f.frequency.linearRampToValueAtTime(w*1.3,x+.35),f.frequency.linearRampToValueAtTime(w*.7,x+1.3);const S=e.createBiquadFilter();S.type="lowpass",S.Q.value=6,S.frequency.setValueAtTime(220,x),S.frequency.linearRampToValueAtTime(1e3,x+.4),S.frequency.linearRampToValueAtTime(240,x+1.3),f.connect(S).connect(o(x,.1,1.4,M)),f.start(x),f.stop(x+1.5)}},crash(){const x=e.currentTime+.002;for(let w=0;w<7;w+=1){const M=1800+Math.random()*3600;a("triangle",M,M*.96,x+Math.random()*.16,.12+Math.random()*.18,.09)}l("highpass",2600,4200,x,.3,.32),a("sawtooth",196,98,x+.05,.5,.16)},ding(){const x=e.currentTime+.002;a("sine",2093,2090,x,.6,.16),a("sine",4190,4180,x,.25,.05)},end(x){const w=e.currentTime+.25;x?[523,659,784,1047,1319].forEach((M,f)=>a("square",M,M,w+f*.1,f===4?.7:.14,.09)):[311,294,277,196].forEach((M,f)=>a("sawtooth",M,M*(f===3?.8:.98),w+f*.24,f===3?.9:.24,.13))}}}function s2(t,e){const n=new Ky(new ip(1,1),new pi({color:16777215,roughness:.5}),e);n.frustumCulled=!1,t.add(n);const i=[],r=new Oe,s=new Kt;for(let l=0;l<e;l+=1)i.push({life:0,span:1,size:0,grow:0,fall:0,at:new Y,go:new Y}),n.setColorAt(l,r);let o=0;const a=l=>{r.set(l),n.setColorAt(o,r),n.instanceColor&&(n.instanceColor.needsUpdate=!0);const c=i[o];return o=(o+1)%e,c};return{burst(l,c,d,p,h){for(let m=0;m<d;m+=1){const _=a(c);_.span=_.life=.35+Math.random()*.4,_.size=h*(.5+Math.random()),_.grow=0,_.fall=13,_.at.copy(l);const E=Math.random()*Math.PI*2;_.go.set(Math.cos(E)*p*Math.random(),p*(.4+Math.random()*.8),Math.sin(E)*p*Math.random())}},steam(l,c){const d=a(16777215);d.span=d.life=.5+Math.random()*.25,d.size=.07,d.grow=.32,d.fall=-1.5,d.at.copy(l),d.go.set(c*(3+Math.random()),.8+Math.random(),0)},update(l){i.forEach((c,d)=>{c.life=Math.max(0,c.life-l),c.go.y-=c.fall*l,c.at.addScaledVector(c.go,l);const p=c.life/c.span;s.position.copy(c.at),s.scale.setScalar(c.life>0?(c.size+c.grow*(1-p))*Math.min(1,p*2.5):0),s.updateMatrix(),n.setMatrixAt(d,s.matrix)}),n.instanceMatrix.needsUpdate=!0}}}const wl="Impact, Haettenschweiler, 'Arial Black', 'Arial Narrow Bold', sans-serif",o2={chicken:["IT'S RAW!","IT'S STILL CLUCKING!","IT JUST LAID AN EGG!","RAW! RAW! RAW!","IT HAS A PULSE!"],fish:["IT'S STILL SWIMMING!","IT BLINKED AT ME!","PUT IT BACK IN THE SEA!","IT'S RAW!","IT WANTS ITS MUM!"],steak:["IT'S STILL MOOING!","IT'S EATING THE SALAD!","A VET COULD SAVE IT!","IT'S RAW!"],flock:["THREE OF THEM?!","IT'S A CHOIR!","WHO STACKED THESE?!","THEY FORMED A UNION!","THEY'RE ALL RAW!"],shark:["THAT'S A SHARK!","IT HAS TEETH!","IT ATE THE GARNISH!","IT BIT THE PLATE!"],cow:["THAT'S A WHOLE COW!","IT HAS A NAME TAG!","IT'S CHEWING!","THAT'S A PET!"]},a2=["DID IT JUST MOO?!","IT HAS HORNS!","STAY DOWN!"],l2=["TWO FOR ONE!","TAKE THAT ONE TOO!","ALL OF IT! RAW!"],c2=["ALL OF THEM! OUT!","STRIKE!!!","THE WHOLE FARM! OUT!"],I0=["SEND IT BACK!","THEY'RE GETTING BIGGER!","IT'S A WHOLE FARM!","WHAT IS THAT NOISE?!"],u2=["CHEF THIS STEAK IS SO RAW IT IS STILL GIVING MILK!!!","THIS BEEF IS SO RAW A VET COULD STILL SAVE IT!!!","IT IS SO RAW IT JUST ASKED ME FOR THE BILL!!!"],N0=[["YOU DONKEY!","WHO LET THAT OUT?!","THEY WILL EAT THAT!"],["WAKE UP, DONKEY!","ARE YOU ASLEEP?!","IT WAVED AT ME!"],["GET OUT!!!","SHUT IT DOWN!!!"]],f2="THE COW HAS A TABLE!!!";function d2(t){const e=t.hud.canvas.getContext("2d"),n=[];let i="",r=9,s=1,o=!1,a=!1,l=[],c=0,d=0,p="",h=!0;const m=v=>{const u=v.filter(y=>y!==p),g=u.length>0?u:v;return g[Math.floor(Math.random()*g.length)]},_=(v,u,g,y)=>{const x=u.split(" "),w=[[u]];for(let S=1;S<x.length;S+=1){const b=x.slice(0,S).join(" ");w.push([b,x.slice(S).join(" ")]);for(let R=S+1;R<x.length;R+=1)w.push([b,x.slice(S,R).join(" "),x.slice(R).join(" ")])}v.font=`900 100px ${wl}`;let M={rows:[u],size:0},f=0;for(const S of w){const b=S.map(X=>v.measureText(X).width),R=Math.max(1,...b),P=Math.min(g*100/R,y/(S.length*1.04)),D=P*(.8+.2*Math.min(...b)/R);D>f&&(f=D,M={rows:S,size:P})}return M},E=(v,u,g,y,x,w)=>{v.font=`900 ${x}px ${wl}`,v.lineJoin="round",v.lineWidth=Math.max(4,x*.17),v.strokeStyle="#1a0606",v.strokeText(u,g,y),v.fillStyle=w,v.fillText(u,g,y)};return{shout(v,u){return o=v==="missed"||v==="lost"||v==="cowmissed",a=v==="cowslap",v==="missed"?i=m(N0[Math.min(N0.length,Math.max(1,u))-1]):v==="shoved"?i=m(a2):v==="bowled"?i=m(l2):v==="won"?i="FINALLY! SOME GOOD FOOD!":v==="strike"?i=m(c2):v==="lost"?i="DONKEY!!!":v==="cowmissed"?i=f2:v==="course"?i=I0[Math.min(I0.length-1,u)]:v==="cowdrop"?(i="WHO ORDERED THE COW?!",l=m(u2).split(" ")):v==="cowslap"?i=l[Math.min(l.length-1,Math.max(0,u))]??"RAW!":i=m(o2[v]),p=i,r=0,s=o||v==="won"?1.7:v==="course"||v==="cowdrop"?1.5:1.05,c=(Math.random()<.5?-1:1)*(.03+Math.random()*.03),i},pop(v,u,g,y){n.length>6&&n.shift(),n.push({text:v,x:u,y:g,age:0,color:y,lift:0})},clear(){n.length=0,r=9,e==null||e.clearRect(0,0,t.hud.canvas.width,t.hud.canvas.height)},draw(v,u,g,y,x){if(!e)return;d+=v,r+=v,e.clearRect(0,0,u.width,u.height);const w=u.shape==="wide"?20:10,M=u.free.left+w,f=u.free.right-w,S=u.free.top+w,b=u.free.bottom-w,R=f-M,P=b-S;if(R<60||P<40)return;if(e.save(),e.beginPath(),e.rect(u.free.left,u.free.top,u.free.right-u.free.left,u.free.bottom-u.free.top),e.clip(),e.textAlign="center",e.textBaseline="middle",x){const N=Math.max(17,Math.min(30,R*.055));e.font=`900 ${N}px ${wl}`;const U=e.measureText(x.text).width/2+N*.4,$=Math.min(f-U,Math.max(M+U,x.x*u.width)),C=Math.min(b-N,Math.max(S+N,x.y*u.height));E(e,x.text,$,C,N,"#ffe04a")}const D=Math.max(18,Math.min(34,R*.06)),X=[];for(let N=n.length-1;N>=0;N-=1){const U=n[N];if(U.age+=v,U.age>.9){n.splice(N,1);continue}e.font=`900 ${D}px ${wl}`;const $=e.measureText(U.text).width/2+D*.2,C=Math.min(f-$,Math.max(M+$,U.x*u.width)),W=Math.min(b-D,Math.max(S+D,U.y*u.height-U.age*60-U.lift)),G=X.find(Z=>Math.abs(Z.x-C)<Z.half+$&&Math.abs(Z.y-W)<D*1.1);G&&(U.lift+=Math.max(0,W-G.y+D*1.12)),X.push({x:C,y:G?Math.min(W,G.y-D*1.12):W,half:$});const J=X[X.length-1];if(J.y<S+D*.6)continue;const V=t.reducedMotion?1:1+Math.max(0,.1-U.age)*5;e.globalAlpha=Math.min(1,(.9-U.age)*4),E(e,U.text,J.x,J.y,D*V,U.color)}if(e.globalAlpha=1,r<s){const N=y.left*u.width,U=y.right*u.width;let $=M,C=f,W=S+Math.max(60,y.top*u.height-S-6);u.shape!=="upright"&&(r<=v&&(h=N-M>f-U),h?C=N-8:$=U+8,W=S+P*(u.shape==="short"?.8:.5));const G=a?1:((u.shape==="upright"?.9:.72)+g*.2)*(o?1.08:1),J=Math.max(60,C-$),V=Math.max(40,W-S),{rows:Z,size:ie}=_(e,i,J*.86,V*.84),k=Math.min(a||o?210:160,ie)*Math.min(1,G),L=r<.09&&!t.reducedMotion?1+(.09-r)*4:1,B=t.reducedMotion?0:(o?5:2)*(.4+g)*Math.max(0,1-r/s),z=($+C)/2+Math.sin(d*71)*B,ee=(S+W)/2+Math.cos(d*59)*B;e.globalAlpha=Math.min(1,(s-r)*7),e.translate(z,ee),e.rotate(c),e.scale(L,L),Z.forEach((le,Ue)=>E(e,le,0,(Ue-(Z.length-1)/2)*k*1.04,k,o?"#ff3b24":a?"#ffe04a":g>.5?"#ffb02e":"#ffffff"))}e.restore()}}}const Uo=new Y;function Zn(t,e,n,i,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Uo.copy(e),Uo[i]=0,Uo.normalize();const c=.5*o/(o+a),d=1-Uo.angleTo(t)/l;return Math.sign(Uo[n])===1?d*c:a/(o+a)+c+c*(1-d)}class lp extends vo{constructor(e=1,n=1,i=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,n/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:n,depth:i,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new Y,c=new Y,d=new Y(e,n,i).divideScalar(2).subScalar(s),p=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,_=p.length/6,E=new Y,v=.5/o;for(let u=0,g=0;u<p.length;u+=3,g+=2)switch(l.fromArray(p,u),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),p[u+0]=d.x*Math.sign(l.x)+c.x*s,p[u+1]=d.y*Math.sign(l.y)+c.y*s,p[u+2]=d.z*Math.sign(l.z)+c.z*s,h[u+0]=c.x,h[u+1]=c.y,h[u+2]=c.z,Math.floor(u/_)){case 0:E.set(1,0,0),m[g+0]=Zn(E,c,"z","y",s,i),m[g+1]=1-Zn(E,c,"y","z",s,n);break;case 1:E.set(-1,0,0),m[g+0]=1-Zn(E,c,"z","y",s,i),m[g+1]=1-Zn(E,c,"y","z",s,n);break;case 2:E.set(0,1,0),m[g+0]=1-Zn(E,c,"x","z",s,e),m[g+1]=Zn(E,c,"z","x",s,i);break;case 3:E.set(0,-1,0),m[g+0]=1-Zn(E,c,"x","z",s,e),m[g+1]=1-Zn(E,c,"z","x",s,i);break;case 4:E.set(0,0,1),m[g+0]=1-Zn(E,c,"x","y",s,e),m[g+1]=1-Zn(E,c,"y","x",s,n);break;case 5:E.set(0,0,-1),m[g+0]=Zn(E,c,"x","y",s,e),m[g+1]=1-Zn(E,c,"y","x",s,n);break}}static fromJSON(e){return new lp(e.width,e.height,e.depth,e.segments,e.radius)}}function h2(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new In;l.morphTargetsRelative=a;let c=0;for(let d=0;d<t.length;++d){const p=t[d];let h=0,m=0;if(n!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in p.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(p.attributes[_]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in p.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[_].length!==t[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(p.morphAttributes[_]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(n)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,d),c+=_}}if(n){let d=0;const p=[];for(let h=0;h<t.length;++h){const m=t[h].index;for(let _=0;_<m.count;++_)p.push(m.getX(_)+d);d+=t[h].attributes.position.count}l.setIndex(p)}for(const d in s){const p=D0(s[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,p)}for(const d in o){const p=o[d][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<p;++h){const m=[];for(let E=0;E<o[d].length;++E)m.push(o[d][E][h]);const _=D0(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(_)}}}return l}function D0(t){let e,n,i,r=-1,s=0;for(let c=0;c<t.length;++c){const d=t[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=d.itemSize),n!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*n}const o=new e(s),a=new tr(o,n,i);let l=0;for(let c=0;c<t.length;++c){const d=t[c];if(d.isInterleavedBufferAttribute){const p=l/n;for(let h=0,m=d.count;h<m;h++)for(let _=0;_<n;_++){const E=d.getComponent(h,_);a.setComponent(h+p,_,E)}}else o.set(d.array,l);l+=d.count*n}return r!==void 0&&(a.gpuType=r),a}const p2=new sp(1,16,11),m2=new qc(1,1,1,16),g2=new Yc(1,1,8);function Fe(t,e=.75,n=null){const i=new pi({color:t,roughness:e});return n&&(i.map=n),i}function Jc(t,e,n,i,r,s){return t.position.set(n,i,r),t.castShadow=s>.24,t.receiveShadow=!0,e.add(t),t}function Ye(t,e,n,i,r,s,o=s,a=s){const l=Jc(new lt(p2,e),t,n,i,r,s+o);return l.scale.set(s,o,a),l}function Mi(t,e,n,i,r,s,o){const a=Jc(new lt(m2,e),t,n,i,r,s+o/2);return a.scale.set(s,o,s),a}function Ci(t,e,n,i,r,s,o){const a=Jc(new lt(g2,e),t,n,i,r,s+o/2);return a.scale.set(s,o,s),a}function We(t,e,n,i,r,s,o,a,l=.12){const c=Math.min(l,s/2.1,o/2.1,a/2.1);return Jc(new lt(new lp(s,o,a,2,c),e),t,n,i,r,Math.min(s,o)*2)}function Pi(t,e,n,i,r,s,o,a=.45){const l=new Ge;l.position.set(0,i,r);for(const c of[-1,1])Ye(l,e,c*s,0,0,o,o,o*.7),Ye(l,n,c*s,0,o*.55,o*a,o*a,o*.3);return t.add(l),l}function Fa(t,e=[]){const n=[];t.traverse(i=>{i instanceof lt||n.push(i)});for(const i of n){const r=new Map;for(const s of i.children){if(!(s instanceof lt)||s.children.length>0||e.includes(s))continue;const o=s.material,a=r.get(o)??[];a.push(s),r.set(o,a)}for(const[s,o]of r){if(o.length<2)continue;const a=o.map(d=>{d.updateMatrix();const p=d.geometry;return(p.index?p.toNonIndexed():p.clone()).applyMatrix4(d.matrix)}),l=h2(a);if(!l)continue;const c=new lt(l,s);c.castShadow=o.some(d=>d.castShadow),c.receiveShadow=!0,i.remove(...o),i.add(c)}}}const xn=[-1.35,0,1.35],Bt=1,Vs=3.7,Vd=-.7,v2=-2.1,Ar=-3,cp=4.1,Ws=45,Jn=3,sx=10,_2=5,Wd=.82,U0=1.6,x2=.16,S2=.36,M2=50,y2=150,E2=6,Xd=4,F0={chicken:100,fish:100,steak:100,flock:200,shark:200,cow:200},w2={chicken:1,fish:1,steak:2,flock:1,shark:1,cow:2},T2=[0,12,24],A2=37.2,R2=38.6,C2=40.4,ox=.55,Rc=-.95,b2=.62,P2=.3,L2=.27,Zl=11,I2=2e3,ax=1e3;function Jl(t){if(t>=R2)return 3;let e=0;return T2.forEach((n,i)=>{t>=n&&(e=i)}),e}const js=(t,e,n)=>t+(e-t)*Math.min(1,Math.max(0,n));function N2(t,e){const n=.66+.34*Math.min(1,e/.16);return t==="steak"||t==="cow"?js(2.2,3.4,e)*n:t==="fish"||t==="shark"?js(2.5,4.1,e)*n:js(2.5,4.9,e)*n}function D2(t){return js(1,1.5,t*1.25)}function U2(t){return js(1.7,.62,t*1.25)}function F2(t){return js(.75,.38,t)}function O2(t,e){if(t!=="chicken"&&t!=="flock")return 1;const n=Math.random();return e===1?n<.4?2:1:e===2?n<.35?3:n<.6?2:1:1}function k2(t,e){const n=Math.random();return e===0?t<3?"chicken":t===3?"fish":t===5||n<.2?"steak":n<.55?"fish":"chicken":e===1?t===0?"shark":t===2?"flock":n<.18?"steak":n<.4?"shark":n<.52?"fish":n<.76?"flock":"chicken":t===0?"cow":t===1?"flock":n<.26?"cow":n<.5?"shark":n<.84?"flock":"chicken"}const O0=[{name:"Donkey",from:0,verdict:"The dining room is full of livestock."},{name:"Idiot Sandwich",from:600,verdict:"Two slices of bread and you in the middle."},{name:"Assistant to the Potato",from:2500,verdict:"The potato has asked for someone else."},{name:"Microwave Operator",from:7e3,verdict:"You may press Start. Do not press anything else."},{name:"Livestock Negotiator",from:14e3,verdict:"He only called you a donkey twice."},{name:"Sous Chef, Barely",from:27e3,verdict:"He nodded. Grown chefs wept."},{name:"Head Chef",from:38e3,verdict:"He tasted it. He smiled. Nobody will believe you."}];function B2(t){let e=O0[0];for(const n of O0)t>=n.from&&(e=n);return e}function Yn(t,e,n,i){const r=t.canvas2d(e,n),s=r.getContext("2d");s&&i(s);const o=new Jy(r);return o.colorSpace=kn,o.anisotropy=4,o}function Qc(t,e,n){return t.wrapS=Ea,t.wrapT=Ea,t.repeat.set(e,n),t}function k0(t,e,n,i,r,s){return Qc(Yn(t,256,256,o=>{o.fillStyle=i,o.fillRect(0,0,256,256);for(let a=0;a<2;a+=1)for(let l=0;l<2;l+=1){o.fillStyle=(a+l)%2===0?e:n,o.fillRect(l*128+4,a*128+4,120,120),o.fillStyle="rgba(255,255,255,0.12)",o.fillRect(l*128+4,a*128+4,120,8);for(let c=0;c<26;c+=1)o.fillStyle=`rgba(60,40,20,${.03+Math.random()*.05})`,o.fillRect(l*128+8+Math.random()*100,a*128+8+Math.random()*100,3+Math.random()*12,2+Math.random()*4)}}),r,s)}function B0(t,e,n){return Qc(Yn(t,256,256,i=>{i.fillStyle="#cdd3d8",i.fillRect(0,0,256,256);for(let r=0;r<420;r+=1){const s=Math.random()<.5?255:70;i.fillStyle=`rgba(${s},${s},${s},${Math.random()*.07})`,i.fillRect(Math.random()*256,Math.random()*256,1+Math.random(),30+Math.random()*120)}}),e,n)}function is(t,e,n,i){return Qc(Yn(t,128,128,r=>{r.fillStyle=e,r.fillRect(0,0,128,128);for(let s=0;s<128;s+=4)r.fillStyle="rgba(0,0,0,0.06)",r.fillRect(s,0,1,128),r.fillStyle="rgba(255,255,255,0.08)",r.fillRect(0,s,128,1)}),n,i)}function Ii(t,e,n,i){return Yn(t,128,128,r=>{r.fillStyle=e,r.fillRect(0,0,128,128),r.fillStyle=n;for(let s=0;s<i;s+=1)r.globalAlpha=.12+Math.random()*.3,r.beginPath(),r.ellipse(Math.random()*128,Math.random()*128,2+Math.random()*7,1+Math.random()*4,Math.random()*3,0,Math.PI*2),r.fill();r.globalAlpha=1})}function z2(t){return Yn(t,256,256,e=>{e.fillStyle="#c3202c",e.fillRect(0,0,256,256),e.lineCap="round";for(let n=0;n<30;n+=1){e.strokeStyle=`rgba(255,214,206,${.3+Math.random()*.45})`,e.lineWidth=1+Math.random()*5;let i=Math.random()*256,r=Math.random()*256;e.beginPath(),e.moveTo(i,r);for(let s=0;s<4;s+=1)i+=Math.random()*60-30,r+=Math.random()*60-30,e.lineTo(i,r);e.stroke()}})}function H2(t){return Yn(t,256,256,e=>{e.fillStyle="#fbf6ee",e.fillRect(0,0,256,256),e.fillStyle="#221b1a";for(let n=0;n<9;n+=1){const i=n%3*86+20+Math.random()*44,r=Math.floor(n/3)*86+20+Math.random()*44;for(let s=0;s<5;s+=1)e.beginPath(),e.ellipse(i+Math.random()*30-15,r+Math.random()*30-15,10+Math.random()*14,8+Math.random()*12,Math.random()*3,0,Math.PI*2),e.fill()}})}function G2(t){return Yn(t,256,256,e=>{e.clearRect(0,0,256,256);const n=(i,r,s)=>{e.beginPath();for(let o=0;o<24;o+=1){const a=o%2===0?i*(.82+o*7%5*.045):r,l=o/24*Math.PI*2;e.lineTo(128+Math.cos(l)*a,128+Math.sin(l)*a)}e.closePath(),e.fillStyle=s,e.fill()};n(126,74,"#ff7a1a"),n(108,60,"#ffe04a"),n(74,40,"#ffffff")})}function V2(t){return Yn(t,256,256,e=>{const n=e.createRadialGradient(128,128,84,128,128,126);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.7,"rgba(255,255,255,0.9)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,256,256)})}function W2(t,e){return Yn(t,1024,420,n=>{n.clearRect(0,0,1024,420),n.font="900 380px Impact, 'Arial Black', sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillStyle="#c4151a",n.fillText(e,512,222,990),n.globalCompositeOperation="destination-out";for(let i=0;i<260;i+=1)n.globalAlpha=.15+Math.random()*.5,n.fillRect(Math.random()*1024,Math.random()*420,1+Math.random()*3,10+Math.random()*60);n.globalAlpha=1,n.globalCompositeOperation="source-over"})}function X2(t){return Qc(Yn(t,128,128,e=>{e.fillStyle="#5f9fc4",e.fillRect(0,0,128,128);for(let n=0;n<9;n+=1)for(let i=0;i<9;i+=1){const r=i*16+n%2*8;e.fillStyle=(n+i)%3===0?"#8cc6df":"#72b0d0",e.beginPath(),e.arc(r,n*16,9,0,Math.PI),e.fill(),e.strokeStyle="rgba(20,50,80,0.45)",e.stroke()}}),3,2)}function q2(t,e,n,i){return Yn(t,1024,160,r=>{r.fillStyle=n,r.fillRect(0,0,1024,160),r.strokeStyle=i,r.lineWidth=8,r.strokeRect(12,12,1e3,136),r.fillStyle=i,r.font="900 104px Impact, 'Arial Black', sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,512,86,940)})}function Y2(t){return Yn(t,256,448,e=>{e.clearRect(0,0,256,448),e.strokeStyle="#ffffff",e.lineWidth=10,e.setLineDash([34,20]),e.strokeRect(12,12,232,424),e.setLineDash([]),e.fillStyle="#ffffff",e.beginPath(),e.roundRect(78,220,104,112,34),e.fill(),e.lineCap="round",e.lineWidth=25;const n=[[92,236,78,142],[118,228,114,112],[145,228,151,118],[169,238,184,150],[172,300,214,246]];for(const[i,r,s,o]of n)e.beginPath(),e.moveTo(i,r),e.lineTo(s,o),e.stroke()})}function $2(t){return Yn(t,64,64,e=>{const n=e.createRadialGradient(32,32,6,32,32,32);n.addColorStop(0,"rgba(0,0,0,0.75)"),n.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=n,e.fillRect(0,0,64,64)})}const K2=[9067068,15909018,13208158];function Z2(t,e){const n=Fe(16777215,.85,is(t,"#f2f1ea",2,2)),i=Fe(16777215,.2),r=Fe(1314831,.3),s=[3112912,14721052,3579994].map(d=>Fe(d,.8)),o=Fe(10476799,.1),a=xn.map((d,p)=>{const h=new Ge;h.position.set(d*1.02,0,cp+.55);const m=Fe(K2[p],.65,Ii(t,"#ffffff","#c08a70",40));We(h,n,0,.55,0,.78,1.1,.5,.2),We(h,s[p],0,1.08,.06,.5,.14,.46,.06);const _=new Ge;_.position.y=1.12,h.add(_),We(_,m,0,.3,0,.64,.6,.56,.2),Ye(_,m,0,.24,.3,.08),Pi(_,i,r,.4,.26,.15,.15,.3);const E=We(_,r,0,.09,.28,.3,.1,.06,.03),v=[-1,1].map(y=>Ye(_,o,y*.36,.5,.18,.045,.075,.045)),u=new Ge;u.position.y=.58,_.add(u),Mi(u,n,0,.1,0,.29,.22);for(let y=0;y<5;y+=1)Ye(u,n,Math.sin(y*1.257)*.17,.3,Math.cos(y*1.257)*.17,.19);const g=[-1,1].map(y=>{const x=new Ge;return x.position.set(y*.42,.98,0),h.add(x),Mi(x,n,0,-.24,0,.11,.5),Ye(x,m,0,-.54,0,.14),x});return Fa(h,[E,...v]),e.add(h),{group:h,head:_,mouth:E,drops:v,hat:u,arms:g,thrown:9,hit:9,seed:p*2.1}});let l=0,c=9;return{jump(){c=0;for(const d of a)d.hit=0},serve(d){a[d].thrown=0},bonk(d){a[d].hit=0},update(d,p){l+=d,c+=d;const h=Math.sin(Math.min(1,c/.45)*Math.PI)*.7;for(const m of a){m.thrown+=d,m.hit+=d;const _=Math.max(0,1-m.thrown/.35),E=Math.max(0,1-m.hit/.7),v=t.reducedMotion?0:Math.sin(l*38+m.seed)*(.012+p*.03);m.group.scale.set(1+E*.25,1-E*.42+_*.08-p*.06,1+E*.2),m.group.rotation.set(E*.35-_*.2,Math.sin(l*1.7+m.seed)*.22,v+Math.sin(E*14)*.2*E),m.group.position.y=_*.12+h,m.head.rotation.set(0,Math.sin(l*2.3+m.seed)*.35*(1-E),0);const u=Math.min(1,m.hit/.75);m.hat.position.y=.58+Math.sin(u*Math.PI)*1.3,m.hat.rotation.set(u*Math.PI*2,0,0),m.mouth.scale.set(1+Math.sin(l*22+m.seed)*.12,1+p*1.6+E*2.4,1),m.drops.forEach((g,y)=>{const x=(l*(.8+p)+y*.5+m.seed)%1;g.position.y=.55-x*.5,g.scale.setScalar(.03+.04*(1-x))}),m.arms.forEach((g,y)=>{const x=y===0?-1:1;g.rotation.x=-2.5*_+(1-_)*-.5,g.rotation.z=x*(.25+E*1.6+p*.3+Math.sin(l*30+m.seed)*.05)})}}}}const J2=[new Oe(15909018),new Oe(10119752),new Oe(15775904)],Q2=new Oe(6473786),z0=[-2.3,0,2.3],H0=-8.6,ia=1.5;function j2(t,e){const n=Fe(16777215,.2),i=Fe(1314831,.3),r=[3810328,1380366,12105912].map(c=>Fe(c,.7)),s=[2109518,10496072,2894900].map(c=>Fe(c,.75,is(t,"#ffffff",2,2))),o=Fe(16777215,.85,is(t,"#fbf6ea",4,4)),a=z0.map((c,d)=>{const p=new Ge;p.position.set(c,ia,H0),Mi(p,o,0,.35,.75,.72,.7),Ye(p,Fe(16765562,.3),.45,.8,.7,.06,.12,.06);const h=new Ge;p.add(h);const m=Fe(16777215,.6);We(h,s[d],0,.55,0,.86,.95,.5,.2),We(h,m,0,1.35,0,.66,.72,.56,.24),Pi(h,n,i,1.42,.26,.15,.11,.45);const _=We(h,i,0,1.15,.28,.26,.07,.05,.02);if(We(h,r[d],0,1.7,-.04,.74,.22,.62,.1),d===1)for(const E of[-1,1])We(h,r[d],E*.38,1.35,-.06,.14,.75,.5,.06);return Fa(p,[_]),e.add(p),{table:p,person:h,skin:m,mouth:_,sick:0,ill:!1,seed:d*1.9}});let l=0;return{seat:(c,d)=>d.set(z0[c],ia+.75,H0+.75),poison(c){a[c].ill=!0},reset(){for(const c of a)c.ill=!1,c.sick=0},update(c){l+=c,a.forEach((d,p)=>{d.sick=d.ill?Math.min(1,d.sick+c*1.8):0,d.skin.color.copy(J2[p]).lerp(Q2,Math.min(1,d.sick*1.6));const h=d.sick*(1-d.sick)*4;d.person.rotation.set(-.1+d.sick*.75,0,Math.sin(l*2+d.seed)*.05+Math.sin(l*26)*.12*h),d.person.position.set(0,d.sick*-.1,d.sick*.15),d.mouth.scale.y=1+h*3+(d.ill?1.5:Math.max(0,Math.sin(l*5+d.seed))*.8)})}}}function eR(t,e){const n=Fe(16777215,.22),i=Fe(2842536,.3),r=Fe(16777215,.38,Ii(t,"#f6b9a6","#d4705f",90)),s=Fe(16777215,.4,Ii(t,"#f2a493","#c55a4c",60)),o=Fe(14690844,.5),a=Fe(16163354,.5),l=Fe(16774108,.5),c=Fe(16777215,.24,X2(t)),d=Fe(15332340,.35),p=Fe(15890746,.5),h=Fe(16777215,.42,z2(t)),m=Fe(16771542,.55,Ii(t,"#ffffff","#e2b8a0",40)),_=Fe(15769760,.5),E=Fe(5218349,.7,Ii(t,"#ffffff","#1f5a10",50)),v=Fe(16777215,.2),u=Fe(1380366,.25),g=Fe(16777215,.7,H2(t)),y=Fe(3811876,.6),x=new pi({color:15906348,roughness:.3,metalness:.6}),w=Fe(7309206,.35,Ii(t,"#ffffff","#7f97a6",50)),M=Fe(13780570,.45),f=new rp([[0,.02],[.4,.02],[.46,.05],[.62,.12],[.63,.15],[.45,.09],[0,.07]].map(([V,Z])=>new Be(V,Z)),28),S=new Bn(1.7,1.7).rotateX(-Math.PI/2),b=new fs({map:$2(t),transparent:!0,opacity:.6,depthWrite:!1}),R=()=>{const V=new Ge;Ye(V,r,0,.42,0,.42,.36,.48),Ye(V,r,0,.55,.16,.34,.27,.3);const Z=new Ge;Z.position.set(0,.64,.24),V.add(Z),Mi(Z,s,0,.13,0,.12,.34),Ye(Z,r,0,.36,.03,.22,.21,.21),Pi(Z,v,u,.41,.17,.12,.1,.42);const ie=Ci(Z,a,0,.32,.3,.075,.2);ie.rotation.x=Math.PI/2;for(let L=0;L<3;L+=1)Ye(Z,o,0,.56+(L===1?.04:0),.12-L*.1,.06,.09,.07);const k=[];for(const L of[-1,1]){const B=new Ge;B.position.set(L*.27,.46,-.12),V.add(B),Ye(B,r,L*.08,.12,0,.17,.27,.17),Mi(B,l,L*.1,.44,0,.05,.26),Ye(B,l,L*.1,.58,0,.08),k.push(B);const z=new Ge;z.position.set(L*.36,.52,.16),V.add(z),Ye(z,s,L*.14,0,0,.22,.09,.14),k.push(z)}return{food:V,wriggle(L,B){k[0].rotation.set(Math.sin(L*15)*.6,0,.35),k[2].rotation.set(-Math.sin(L*15)*.6,0,-.35),k[1].rotation.z=-Math.sin(L*24)*(.6+B*.4),k[3].rotation.z=Math.sin(L*24)*(.6+B*.4),Z.rotation.set(Math.sin(L*9)*.28,Math.sin(L*5)*.5,0),V.position.y=Math.abs(Math.sin(L*11))*.07}}},P=()=>{const V=new Ge,Z=new Ge;Z.position.y=.34,V.add(Z),Ye(Z,c,0,0,.12,.27,.27,.5),Ye(Z,d,0,-.08,.16,.235,.22,.44),Pi(Z,v,u,.13,.42,.18,.12,.5),Ye(Z,p,0,-.06,.6,.12,.09,.07),Ye(Z,u,0,-.06,.645,.07,.05,.05),We(Z,p,0,.3,.05,.05,.2,.36,.02);const ie=new Ge;ie.position.set(0,.34,-.26),V.add(ie),Ye(ie,c,0,0,-.1,.17,.19,.26);for(const k of[-1,1]){const L=We(ie,p,0,k*.15,-.42,.06,.32,.18,.03);L.rotation.x=k*.6}return V.rotation.y=.25,{food:V,wriggle(k,L){const B=Math.sin(k*13);Z.rotation.set(-Math.max(0,B)*.4,B*.3,B*.35),ie.rotation.set(Math.max(0,B)*.7,-B*.6,B*.35),V.position.y=Math.max(0,B)*(.16+L*.14)}}},D=()=>{const V=new Ge,Z=new Ge;Z.position.y=.24,V.add(Z),We(Z,m,0,0,-.06,1.08,.27,.86,.13),We(Z,h,0,.03,-.04,.96,.29,.75,.13),We(Z,l,0,.05,-.34,.12,.29,.34,.05);const ie=new Ge;ie.position.set(0,.24,.28),Z.add(ie),We(ie,h,0,.12,0,.56,.5,.4,.16),We(ie,_,0,0,.2,.44,.24,.2,.09);for(const k of[-1,1]){Ye(ie,u,k*.1,.02,.3,.04,.05,.03);const L=Ci(ie,l,k*.32,.42,0,.09,.36);L.rotation.z=-k*.55;const B=Ye(ie,h,k*.4,.2,0,.17,.08,.06);B.rotation.z=-k*.3}Pi(ie,v,u,.24,.19,.14,.11,.5);for(let k=0;k<4;k+=1){const L=Ye(V,E,-.42+k%2*.12,.14,-.4+k*.12,.13,.05,.09);L.rotation.y=k}return{food:V,wriggle(k,L){ie.rotation.set(-.12+Math.sin(k*4)*.2-L*.35,0,Math.sin(k*3)*.14),Z.scale.set(1+Math.sin(k*8)*.03,1-Math.sin(k*8)*.08,1),Z.rotation.z=Math.sin(k*6)*.05}}},X=()=>{const V=new Ge,Z=[],ie=[];let k=V;for(let L=0;L<3;L+=1){const B=new Ge;B.position.y=L===0?.24:.4,B.scale.setScalar(L===0?1:.86),k.add(B);const z=L===1?s:r;Ye(B,z,0,0,0,.36,.27,.36),Ye(B,z,0,.14,.24,.17,.17,.16),Pi(B,v,u,.2,.36,.1,.09,.42);const ee=Ci(B,a,0,.1,.46,.06,.16);ee.rotation.x=Math.PI/2,Ye(B,o,0,.31,.24,.05,.08,.1);for(const le of[-1,1]){const Ue=new Ge;Ue.position.set(le*.3,.05,0),B.add(Ue),Ye(Ue,z,le*.14,0,0,.2,.07,.12),ie.push(Ue)}Z.push(B),k=B}return{food:V,wriggle(L,B){Z.forEach((z,ee)=>{z.rotation.z=Math.sin(L*7+ee*.9)*(.1+B*.25),z.rotation.y=Math.sin(L*4+ee*2.2)*.45}),ie.forEach((z,ee)=>{z.rotation.z=(ee%2===0?-1:1)*Math.sin(L*26+ee)*(.7+B*.4)}),V.position.y=Math.abs(Math.sin(L*10))*.06}}},N=()=>{const V=new Ge,Z=new Ge;Z.position.y=.36,V.add(Z),Ye(Z,w,0,.02,0,.36,.33,.6),Ye(Z,d,0,-.08,.06,.32,.26,.52);const ie=Ci(Z,w,0,.42,-.08,.2,.46);ie.scale.x=.06,ie.rotation.x=-.35;for(const z of[-1,1]){const ee=Ci(Z,w,z*.42,-.08,.05,.16,.42);ee.scale.z=.05,ee.rotation.z=-z*1.9}Pi(Z,v,u,.24,.42,.2,.11,.5);const k=new Ge,L=new Ge;for(const[z,ee]of[[k,1],[L,-1]]){z.position.set(0,-.02,.4),Z.add(z),Ye(z,ee>0?w:d,0,ee*.05,.1,.27,.09,.26),Ye(z,M,0,ee*.015,.1,.23,.05,.22);for(let le=0;le<7;le+=1){const Ue=(le/6-.5)*2.4,Re=Ci(z,v,Math.sin(Ue)*.21,-ee*.055,.1+Math.cos(Ue)*.2,.035,.11);ee>0&&(Re.rotation.x=Math.PI)}}const B=new Ge;B.position.set(0,.36,-.45),V.add(B),Ye(B,w,0,0,-.08,.15,.15,.24);for(const z of[-1,1]){const ee=Ci(B,w,0,z*.2,-.32,.13,.42);ee.scale.x=.05,ee.rotation.x=z>0?-.5:Math.PI+.5}return{food:V,wriggle(z,ee){const le=Math.sin(z*9);Z.rotation.set(-.08,le*.26,le*.12),B.rotation.set(0,-le*.7,0);const Ue=Math.max(0,Math.sin(z*14));k.rotation.x=-.15-Ue*(.45+ee*.3),L.rotation.x=.15+Ue*(.45+ee*.3),V.position.y=Math.max(0,Math.sin(z*9+1))*.08}}},U=()=>{const V=new Ge,Z=new Ge;Z.position.y=.36,V.add(Z),Ye(Z,g,0,0,-.08,.42,.36,.56);for(const[L,B]of[[-.34,.24],[.34,.24],[-.36,-.36],[.36,-.36]])Ye(Z,g,L,-.2,B,.14,.11,.24),Ye(Z,y,L*1.05,-.24,B+.22,.1,.08,.08);const ie=new Ge;ie.position.set(0,.24,.42),Z.add(ie),We(ie,g,0,.08,0,.36,.42,.32,.13),We(ie,_,0,-.08,.17,.36,.22,.2,.09);for(const L of[-1,1]){Ye(ie,u,L*.09,-.05,.27,.035,.045,.02);const B=Ci(ie,l,L*.17,.36,0,.055,.22);B.rotation.z=-L*.45;const z=Ye(ie,g,L*.28,.2,-.02,.14,.07,.05);z.rotation.z=-L*.35}Pi(ie,v,u,.17,.16,.1,.09,.5),Ye(ie,x,0,-.3,.12,.09,.1,.09);const k=new Ge;return k.position.set(0,.14,-.6),Z.add(k),Mi(k,g,0,.16,0,.03,.36),Ye(k,y,0,.38,0,.07,.1,.07),{food:V,wriggle(L,B){ie.rotation.set(-.1+Math.sin(L*3.4)*.12-B*.4,Math.sin(L*1.9)*.3,Math.sin(L*5)*.08),Z.scale.set(1+Math.sin(L*6)*.025,1-Math.sin(L*6)*.05,1),k.rotation.z=Math.sin(L*8)*.8,V.position.y=0}}},$=V=>V==="chicken"?R():V==="fish"?P():V==="steak"?D():V==="flock"?X():V==="shark"?N():U(),C=V=>{const Z=new Ge,ie=new Ge;Z.add(ie);const k=new lt(f,n);k.castShadow=!0,k.receiveShadow=!0,ie.add(k);const L=new lt(new op(.6,.02,6,32).rotateX(Math.PI/2),i);L.position.y=.135,ie.add(L);const B=$(V);Fa(B.food);const z=new Ge;z.position.y=.06,z.add(B.food),ie.add(z);const ee=new lt(S,b);return ee.position.y=.015,Z.add(ee),e.add(Z),{kind:V,group:Z,pose(le,Ue){const Re=le.id*1.7,$e=le.state!=="coming";if(B.wriggle(Ue*($e?1.7:1)+Re,$e||le.push>0?1:0),Z.position.set(le.x,Bt,le.z),ie.position.set(0,le.y,0),ie.rotation.set(0,0,0),ie.scale.setScalar(1),z.scale.setScalar(le.size),ee.visible=le.state!=="escaped",ee.scale.setScalar(Math.max(.5,1-le.y*.35)),le.giant){const Xe=le.state==="coming"&&le.y<=0?Math.max(0,1-le.age/.35):0,ze=le.state==="coming"?le.push:0;Z.position.z+=1.8,ie.scale.set(3.6*(1+Xe*.2),2.5*(1-Xe*.45+ze*.12),2.9*(1-ze*.2)),ie.rotation.set(ze*.16,0,Math.sin(Ue*34)*ze*.06),ee.scale.setScalar(le.y>0?1+1.6*1.4*Math.min(1,le.age/ox):3),$e&&ie.rotation.set(-le.age*7,le.age*2,0);return}if(le.state==="flung"){ie.rotation.set(le.age*11,le.age*4,Math.sin(Re)*le.age*5);const Xe=Math.max(0,1-le.age/.1);ie.scale.set(1+Xe*.55,1-Xe*.5,1+Xe*.2)}else le.push>0?ie.rotation.set(le.push*.05,0,Math.sin(Ue*40)*le.push*.02):le.hop>=0?ie.rotation.set(0,0,Math.sin(le.hop*Math.PI*2)*.35):ie.rotation.z=Math.sin(Ue*17+Re)*.045}}},W=[],G=new Map;for(const V of["chicken","chicken","chicken","fish","fish","steak","steak","flock","flock","flock","flock","shark","shark","cow","cow"]){const Z=C(V);Z.group.visible=!1,W.push(Z)}const J=V=>{const Z=G.get(V);Z&&(Z.group.visible=!1,Z.group.scale.setScalar(1),G.delete(V),W.push(Z))};return{get(V){const Z=G.get(V.id);if(Z)return Z;const ie=W.findIndex(L=>L.kind===V.kind),k=ie>=0?W.splice(ie,1)[0]:C(V.kind);return k.group.visible=!0,G.set(V.id,k),k},release:J,clear(){for(const V of[...G.keys()])J(V)}}}function tR(t,e){const n=new Bn(1,1),i=(h,m,_)=>{const E=[];for(let v=0;v<m;v+=1){const u=new fs({map:h,color:_,transparent:!0,depthWrite:!1,depthTest:!1,side:mi,fog:!1}),g=new lt(n,u);g.visible=!1,g.renderOrder=5,e.add(g),E.push({mesh:g,material:u,age:9,span:1,from:0,to:1,turn:0,flat:!1})}return E},r=i(G2(t),5,16777215),s=i(V2(t),9,16767136);let o=0,a=0;const l=new Bd(16773296,0,8,1.3);e.add(l);let c=0;const d=(h,m,_,E,v,u,g)=>{h.mesh.position.copy(m),h.age=-_,h.span=E,h.from=v,h.to=u,h.flat=g,h.turn=Math.random()*6.28},p=(h,m,_,E,v,u)=>{d(s[a],h,m,_,E,v,u),a=(a+1)%s.length};return{pow(h,m){d(r[o],h,0,.17+m*.03,.7*m,1.9*m,!1),o=(o+1)%r.length,p(h,.02,.26,.8*m,3*m,!1),l.position.copy(h),l.position.y+=.6,c=(t.reducedMotion?7:17)*Math.min(2,m)},scream(h,m){for(let _=0;_<m;_+=1)p(h,_*.13,.55,.5,7+m,!1)},thump(h){for(let m=0;m<3;m+=1)p(h,m*.08,.5,2,9,!0)},update(h,m){c=Math.max(0,c-c*h*13-h*4),l.intensity=c;for(const _ of[r,s])for(const E of _){E.age+=h;const v=E.age/E.span;if(E.mesh.visible=v>=0&&v<1,!E.mesh.visible)continue;E.flat?E.mesh.rotation.set(-Math.PI/2,0,0):(E.mesh.quaternion.copy(m.quaternion),E.mesh.rotateZ(E.turn));const u=1-(1-v)*(1-v);E.mesh.scale.setScalar(E.from+(E.to-E.from)*u),E.material.opacity=Math.min(1,(1-v)*(_===r?2.4:.9))}}}}const Mr=-3.75,G0=new Oe(15774860),V0=new Oe(15737359),nR=new Oe(16747024);function iR(t){const e=new Ge;e.position.z=Mr;const n=Fe(16777215,.62,Ii(t,"#ffffff","#e8b8a0",60));n.color.copy(G0);const i=Fe(16777215,.55,Ii(t,"#ffffff","#e8b8a0",60)),r=Fe(16777215,.8),s=Fe(16777215,.8,is(t,"#f4f4f0",3,3)),o=Fe(1447965,.6),a=Fe(15909194,.55,Ii(t,"#ffffff","#a86f12",90)),l=Fe(16777215,.25),c=Fe(2056110,.25),d=Fe(3803660,.7),p=Fe(14174298,.5),h=new Ge;e.add(h),We(h,s,0,1.35,0,1.35,1.5,.8,.3),We(h,o,0,.35,0,1,.8,.6,.15),Mi(h,s,0,2.08,0,.42,.24);for(const U of[-1,1])for(let $=0;$<3;$+=1)Ye(h,o,U*.24,1.86-$*.28,.41,.055);const m=new Ge;m.position.set(0,2.15,.1),e.add(m),We(m,n,0,.78,0,1.5,1.6,1.25,.42),We(m,n,0,.16,.12,1.02,.42,1.08,.2);for(const U of[-1,1])Ye(m,n,U*.8,.72,-.02,.17,.27,.15);We(m,n,0,.72,.72,.27,.42,.34,.12);const _=Pi(m,l,c,.96,.6,.31,.19,.5),E=[];for(const U of[-1,1])E.push(We(m,a,U*.34,1.21,.68,.52,.14,.2,.06));for(let U=0;U<3;U+=1)We(m,r,0,1.33+U*.075,.625-U*.02,.62-U*.12,.022,.03,.01);for(const U of[-1,1]){const $=We(m,r,U*.36,.52,.63,.03,.34,.03,.01);$.rotation.z=U*.35}const v=new Ge;v.position.set(0,.44,.6),m.add(v),We(v,d,0,-.14,0,.62,.34,.12,.06),We(v,l,0,-.02,.05,.54,.09,.08,.03),We(v,p,0,-.26,.05,.34,.09,.06,.03);for(let U=0;U<26;U+=1){const $=Math.floor(U/7),C=(U%7-3)/3;Ci(m,a,C*.66,1.62-Math.abs(C)*.14+U%2*.05,.48-$*.32,.2,.52).rotation.set(.75-$*.32,0,-C*.6+U%3*.12-.1)}const u=[],g=[];for(const U of[-1,1]){const $=new Ge;$.position.set(U*.72,1.85,.05),e.add($),Ye($,s,0,0,0,.26),Mi($,s,0,-.42,0,.19,.8),Mi($,o,0,-.82,0,.21,.08);const C=new Ge;C.position.y=-1.08,$.add(C),We(C,i,0,0,0,.5,.46,.18,.08);for(let G=0;G<4;G+=1)We(C,i,-.185+G*.123,-.37,0,.105,.36,.14,.05);const W=We(C,i,-U*.31,-.04,0,.12,.34,.14,.05);W.rotation.z=-U*.7,u.push($),g.push(C)}Fa(e,E);let y=0,x=9,w=0,M=0,f=0,S=0,b=0,R=0,P=0,D=0,X=0,N=0;return{group:e,ear:(U,$)=>$.set(U*.95*m.scale.x,2.15+.8*m.scale.y,0).add(e.position),size:()=>({half:Math.max(1.5,.95*m.scale.x),top:2.15+2.2*m.scale.y}),slap(U,$){x=0,w=U>e.position.x+.05?1:U<e.position.x-.05?0:1-w,M=Math.min(1.7,Math.max(0,$-Mr-1.2)),f=Math.max(-.6,Math.min(.6,U-e.position.x))},shout(U,$){S=Math.max(S,U),b=$},reset(){x=9,S=0,D=0,N=0,e.position.x=0,X=0},update({x:U,rage:$,dt:C,joy:W,power:G,boil:J}){y+=C,x+=C,S=Math.max(0,S-C);const V=t.reducedMotion?0:$,Z=C>0?(U-X)/C:0;X=U,P+=(Math.max(-.35,Math.min(.35,-Z*.035))-P)*Math.min(1,C*12);const ie=x<.07?x/.07:Math.max(0,1-(x-.1)/.2),k=Math.min(1,ie);e.position.set(U+f*k*.5,k*M*.3+Math.abs(Math.sin(y*9))*.05*(1+W*5),Mr+k*M),e.rotation.set(k*.18,0,P),u.forEach((ee,le)=>{const Ue=le===0?-1:1,Re=le===w?k:0,$e=Math.sin(y*(6+$*10)+le*2)*(.08+$*.18)+W*Math.sin(y*14)*.3;ee.rotation.x=(-2.35+$e)*(1-Re)+-1.15*Re,ee.rotation.z=Ue*.5*(1-Re)-Ue*.3*Re,g[le].scale.setScalar(1.05+N*.85+Re*(.75+N*.35))}),N+=(G-N)*Math.min(1,C*9),D+=($-D)*Math.min(1,C*5);const L=D>.6?Math.sin(y*12)*.08:0;n.color.copy(G0).lerp(V0,Math.min(1,D*.92+L)),i.color.copy(n.color),i.emissive.copy(nR).multiplyScalar(N*N*(.55+(t.reducedMotion?0:Math.sin(y*16)*.2))),r.color.copy(n.color).multiplyScalar(.62),n.emissive.copy(V0).multiplyScalar(D*.16);const B=S>0?.55+.45*Math.abs(Math.sin(y*24)):.12;R+=(B*(S>0?b:1)-R)*Math.min(1,C*26),v.scale.set(1+R*.28+W*.4,.3+R*1.45,1);const z=J*(1+(t.reducedMotion?0:Math.sin(y*47)*.05));m.scale.set(1+D*.3+R*.08+z*.7,1+D*.12+R*.06+z*.3,1+D*.2+R*.07+z*.5),m.rotation.x=-R*.16+k*.1,m.rotation.z=Math.sin(y*31)*.05*V*(S>0?1.6:.6),m.position.x=Math.sin(y*43)*.03*V,E[0].rotation.z=-(.32+D*.35)*(1-W*1.6),E[1].rotation.z=(.32+D*.35)*(1-W*1.6),E[0].position.y=E[1].position.y=1.21-D*.05+W*.14,_.scale.setScalar(1+R*.18+D*.12)}}}const pr=-5.4;function rR(t){const e=new jh;e.background=new Oe(6965824);const n=(s,o,a,l,c,d,p)=>{const h=new fs({side:mi});h.color.set(s).multiplyScalar(o);const m=new lt(new Bn(a,l),h);m.position.set(c,d,p),m.lookAt(0,0,0),e.add(m)};n(16773852,7,7,1.6,-3,5,1),n(16773852,7,7,1.6,3,5,-2),n(16760944,3,6,3,0,1.5,-6),n(14214399,1.6,8,4,0,2,7),n(3808280,1,14,14,0,-4,.01);const i=new Ra(t.renderer),r=i.fromScene(e,.03).texture;return i.dispose(),r}function sR(t,e){e.background=new Oe(2757656),e.fog=new Qh(2757656,20,40),e.environment=rR(t),e.environmentIntensity=.55;const n=new pi({color:16777215,map:B0(t,2,3),roughness:.36,metalness:.45}),i=new pi({color:8094861,map:B0(t,1,1),roughness:.45,metalness:.5}),r=Fe(16777215,.45,k0(t,"#d9d2c2","#8d2f2b","#5a4a40",9,9)),s=Fe(16777215,.35,k0(t,"#e9efe9","#dfe8e4","#9fb0ac",3,6)),o=Fe(16777215,.95,is(t,"#8e1f35",14,10)),a=Fe(16777215,.9,is(t,"#e7b765",8,3)),l=Fe(7028002,.6,is(t,"#ffffff",1,6)),c=(ie,k,L,B,z,ee)=>{const le=new lt(new Bn(k,L).rotateX(-Math.PI/2),ie);return le.position.set(B,z,ee),le.receiveShadow=!0,e.add(le),le};c(r,26,26,0,0,5),c(o,26,12,0,ia,pr-6),We(e,l,0,ia/2,pr-.1,26,ia,.3,.02);const d=new lt(new Bn(26,9),a);d.position.set(0,5,-11.6),d.receiveShadow=!0,e.add(d);for(const ie of[-4.6,0,4.6])We(e,l,ie,4.6,-11.5,1.7,1.3,.12,.03),We(e,Fe([4161420,11555631,5599546][Math.round(ie/4.6)+1],.8),ie,4.6,-11.42,1.4,1,.1,.02);for(const ie of[-1,1])We(e,s,ie*8.4,3.2,pr,9,6.4,.4,.04);We(e,s,0,6.3,pr,26,1.6,.42,.04);for(const ie of[-1,1])We(e,l,ie*3.85,3,pr+.05,.28,6,.6,.05);We(e,l,0,5.45,pr+.05,8,.3,.6,.05);const p=q2(t,"IT'S RAW","#3a0508","#fff0c8"),h=new pi({color:16777215,map:p,emissive:16777215,emissiveMap:p,emissiveIntensity:.6,roughness:.5}),m=new lt(new Bn(4.6,.72),h);m.position.set(0,5.3,pr+.42),e.add(m);const _=new pi({map:p,emissive:16777215,emissiveMap:p,emissiveIntensity:.25,roughness:.5});for(const ie of[-1,1]){const k=new lt(new Bn(2.3,.72),_);k.position.set(ie*2.55,.95,pr+.08),e.add(k)}const E=Vs+.5-Ar+.25,v=(Vs+.5+Ar-.25)/2;We(e,n,0,Bt-.06,v,4.5,.12,E,.05),We(e,i,0,.46,v,4.1,.86,E-.4,.05);for(const ie of[-1,1])We(e,i,ie*2.24,Bt+.03,v,.08,.1,E,.03);for(const ie of[-.675,.675])We(e,i,ie,Bt+.004,v,.035,.012,E-.3,.004);const u=new lt(new Bn(3.9,1.75).rotateX(-Math.PI/2),new pi({map:W2(t,"IT'S RAW"),transparent:!0,roughness:.55,depthWrite:!1}));u.position.set(0,Bt+.008,.85),u.receiveShadow=!0,e.add(u);const g=Y2(t),y=Vd-Ar,x=xn.map(ie=>{const k=new fs({map:g,color:16757760,transparent:!0,opacity:.5,depthWrite:!1}),L=new lt(new Bn(1.26,y).rotateX(-Math.PI/2),k);return L.position.set(ie,Bt+.012,(Vd+Ar)/2),e.add(L),{material:k,glow:0}}),w=new Oe(16753152),M=new Oe(16777040),f=new fs({color:16752682}),S=new pi({color:13662786,roughness:.3,metalness:.8}),b=[],R=[];for(const ie of[-1,1]){We(e,i,ie*4.6,.5,0,1.7,1,9,.06),We(e,n,ie*4.6,1.02,0,1.75,.08,9.05,.03);for(let k=0;k<4;k+=1){const L=-3.3+k*2.1,B=Mi(e,k%2===0?S:n,ie*4.5,1.42,L,.44,.5);R.push(B),Ye(e,Fe([14175018,7644730,14725184,11549274][(k+(ie>0?1:0))%4],.5),ie*4.5,1.6,L,.38,.16,.38);for(let z=0;z<5;z+=1){const ee=new lt(new Yc(.08,.26,6),f);ee.position.set(ie*4.5+Math.sin(z*1.257)*.42,1.14,L+Math.cos(z*1.257)*.42),e.add(ee),b.push(ee)}}}const P=Fe(16777215,.45,Ii(t,"#f6b9a6","#d4705f",90)),D=Fe(16777215,.2),X=Fe(1380366,.25),N=Fe(16163354,.5),U=Fe(14690844,.5),$=R.map((ie,k)=>{const L=new Ge;Mi(L,P,0,.1,0,.13,.7),Ye(L,P,0,.5,0,.25,.24,.24),Pi(L,D,X,.57,.2,.13,.11,.42);const B=Ci(L,N,0,.46,.32,.08,.22);B.rotation.x=Math.PI/2;for(let z=0;z<3;z+=1)Ye(L,U,0,.74,.1-z*.1,.06,.1,.07);return Fa(L),L.visible=!1,L.position.set(ie.position.x,0,ie.position.z),e.add(L),{guest:L,up:0,turn:ie.position.x>0?-.9:.9,order:k*3%R.length}});e.add(new W_(16773596,6961712,1.15));const C=new zd(16770756,2.5);C.position.set(4.5,10,6.5),C.target.position.set(0,.5,-1.5),C.castShadow=!0;const W=t.quality==="high"?2048:1024;C.shadow.mapSize.set(W,W),C.shadow.camera.left=-6,C.shadow.camera.right=6,C.shadow.camera.top=7,C.shadow.camera.bottom=-7,C.shadow.camera.near=2,C.shadow.camera.far=24,C.shadow.bias=-6e-4,C.shadow.normalBias=.03,e.add(C,C.target);const G=new Bd(16765066,60,14,1.6);G.position.set(0,5.4,-7.8),e.add(G);const J=new Bd(16722448,0,9,1.4);J.position.set(0,3.2,-1.6),e.add(J);let V=0,Z=0;return{strike(ie){x.forEach((k,L)=>{(ie===3||ie===L)&&(k.glow=1)}),Z=1},update(ie,k,L,B){V+=ie,Z=Math.max(0,Z-ie*4),h.emissiveIntensity=.55+k*.35+Z*(t.reducedMotion?.2:.8);for(const z of $){const ee=B*($.length+.5)>z.order+1?1:0;z.up+=(ee-z.up)*Math.min(1,ie*7),z.guest.visible=z.up>.02,z.guest.position.y=.95+z.up*.72+Math.sin(V*6+z.order)*.07*z.up,z.guest.rotation.set(0,z.turn+Math.sin(V*3+z.order*2)*.5,Math.sin(V*9+z.order)*.12)}x.forEach((z,ee)=>{const le=ee===L||L===3?1:0;z.glow=Math.max(le,z.glow-ie*5),z.material.opacity=.62+z.glow*.38,z.material.color.copy(w).lerp(M,z.glow)}),b.forEach((z,ee)=>{z.scale.set(1,.8+Math.sin(V*17+ee*1.3)*.25+k*1.5+B*1.1,1+B*.3)}),R.forEach((z,ee)=>{z.rotation.z=Math.sin(V*21+ee)*(.012+k*.03+B*.05)}),J.intensity=k*(22+(t.reducedMotion?0:Math.sin(V*9)*7))}}}const oR=13;function aR(t){let e=1,n=0,i=0,r=0,s=0,o=0,a=0,l=0,c=1,d={kind:"chicken",lane:0,speed:1,size:1,left:0,wait:0};const p=M=>(M.z-Ar)/M.speed+M.push*.12,h=(M,f,S,b,R)=>{const P=f==="fish"||f==="shark",D={id:e,kind:f,giant:!1,size:R,state:"coming",lane:S,x:xn[S],y:0,z:Vs,speed:b,push:0,tough:w2[f],hopAt:f==="shark"?1.7+Math.random()*.7:.6+Math.random()*1.6,hopTo:P?m(S):S,hop:-1,hopFrom:xn[S],hops:f==="shark"?2:P?1:0,volley:{hits:0},age:0};return e+=1,n+=1,i+=1,c=D.hopTo,M.plates.push(D),t.served(D),D},m=M=>M===1?Math.random()<.5?0:2:1,_=M=>{const f=M.time/Ws,S=k2(i,r);let b=n===0?1:Math.floor(Math.random()*xn.length);n===1&&(b=Math.random()<.5?0:2),n>1&&b===c&&Math.random()<.5&&(b=(b+1)%xn.length);const R=N2(S,f),P=(Vs-Ar)/R,D=F2(f);for(const U of M.plates)if(U.state==="coming"&&Math.abs(p(U)-P)<D)return!1;const X=D2(f);h(M,S,b,R,X);const N=O2(S,r)-1;return N>0&&(d={kind:S,lane:b,speed:R,size:X,left:N,wait:1.3/R}),!0},E=M=>{const f={id:e,kind:"cow",giant:!0,size:1,state:"coming",lane:1,x:0,y:7,z:Rc,speed:b2,push:0,tough:Zl,hopAt:0,hopTo:1,hop:-1,hopFrom:0,hops:0,volley:{hits:0},age:0};e+=1,M.cow="here",M.plates.push(f)},v=(M,f)=>{M.volley=f,f.hits+=1,M.state="flung",M.age=0,M.hop=-1;let S=0;xn.forEach((b,R)=>{Math.abs(b-M.x)<Math.abs(xn[S]-M.x)&&(S=R)}),M.lane=S},u=M=>{const f=M.target();if(!f){o=S2,M.combo=0,t.whiffed();return}o=f.giant?L2:x2,f.tough-=1;const S=f.tough<=0,b=!f.giant&&f.z<v2;M.combo+=1,M.bestCombo=Math.max(M.bestCombo,M.combo);const R=(F0[f.kind]+(b?M2:0))*M.multiplier()+(f.giant&&S?I2:0);M.score+=R,S?(M.returned+=1,v(f,{hits:0}),f.giant&&(M.cow="sent")):f.giant?(f.z=Math.min(Rc+.2,f.z+P2),f.push=1):f.push=9,t.slapped(f,S,b,R)},g=(M,f,S)=>{if(f.age+=S,f.giant){x(M,f,S);return}if(f.state==="flung"){f.z+=oR*S,f.y=Math.sin(Math.min(1,f.age/.5)*Math.PI)*.75+.1,f.x+=(xn[f.lane]-f.x)*Math.min(1,S*8);for(const b of M.plates){if(b.state!=="coming"||b.giant||Math.abs(b.x-f.x)>.7||Math.abs(b.z-f.z)>.55)continue;const R=(y2+F0[b.kind]*f.volley.hits)*M.multiplier();M.score+=R,M.returned+=1,M.bowls+=1,v(b,f.volley),t.bowled(b,R,f.volley.hits)}return}if(f.state!=="escaped"){if(f.push=Math.max(0,f.push-S*22),f.z=Math.min(Vs,f.z+(f.push-(f.push>0||M.rant>0?0:f.speed))*S),f.hop<0&&f.lane!==f.hopTo&&f.z<f.hopAt&&(f.hop=0,f.hopFrom=f.x,f.lane=f.hopTo,t.hopped(f)),f.hop>=0){f.hop=Math.min(1,f.hop+S/.36);const b=f.hop*f.hop*(3-2*f.hop);f.x=f.hopFrom+(xn[f.lane]-f.hopFrom)*b,f.y=Math.sin(f.hop*Math.PI)*.8,f.hop>=1&&(f.hop=-1,f.y=0,f.x=xn[f.lane],f.hops-=1,f.hops>0&&(f.hopTo=m(f.lane),f.hopAt=Math.min(f.z-.3,.7)))}f.z<=Ar&&y(M,f)}},y=(M,f)=>{f.state="escaped",f.age=0,M.misses+=1,M.combo=0,f.giant&&(M.cow="through"),M.rant=1.6+M.misses*.5,d.left=0;let S=2.8;for(const b of M.plates)b.state==="coming"&&!b.giant&&(S=Math.min(S,Vs-b.z));for(const b of M.plates)b.state==="coming"&&!b.giant&&(b.push=Math.sqrt(44*Math.max(0,S)));t.escaped(f,M.misses)},x=(M,f,S)=>{if(f.state==="coming"){if(f.y>0){const b=Math.min(1,f.age/ox);f.y=7*(1-b*b),b>=1&&(f.y=0,f.age=0,t.dropped(f));return}f.push=Math.max(0,f.push-S*7),f.age>.5&&(f.z-=f.speed*S),f.z<=Ar&&y(M,f)}},w={plates:[],time:0,score:0,combo:0,bestCombo:0,misses:0,returned:0,bowls:0,rant:0,cow:"unmet",x:0,over:!1,won:!1,multiplier:()=>Math.min(Xd,1+Math.floor(w.combo/E2)),target(){let M=null;for(const f of w.plates){if(f.giant&&f.state==="coming"&&f.y<=0)return f;f.state!=="coming"||f.giant||f.push>0||f.z>Vd||Math.abs(f.x-w.x)>Wd||(!M||f.z<M.z)&&(M=f)}return M},next(){let M=null;for(const f of w.plates)f.state==="coming"&&f.push<=0&&f.y<1.5&&(!M||f.z<M.z)&&(M=f);return M},step(M,f,S,b){if(!w.over){if(w.time+=M,w.x+=f*sx*M+S*_2,w.x=Math.min(U0,Math.max(-U0,w.x)),l=f!==0||S!==0?.15:l-M,l<=0){let P=xn[0];for(const D of xn)Math.abs(D-w.x)<Math.abs(P-w.x)&&(P=D);w.x+=(P-w.x)*Math.min(1,M*9)}o-=M,a=b?.12:a-M,a>0&&o<=0&&(a=0,u(w)),w.rant=Math.max(0,w.rant-M);const R=Jl(w.time);R!==r&&(r=R,i=0,t.course(R)),w.time<A2&&w.rant<=0&&(d.left>0?(d.wait-=M,d.wait<=0&&(h(w,d.kind,d.lane,d.speed,d.size),d.left-=1,d.wait+=1.3/d.speed)):(s-=M,s<=0&&(s=_(w)?U2(w.time/Ws):.08))),w.cow==="unmet"&&w.time>=C2&&!w.plates.some(P=>P.state==="coming")&&E(w)}for(const R of w.plates)(!w.over||R.state!=="coming")&&g(w,R,M);for(let R=w.plates.length-1;R>=0;R-=1){const P=w.plates[R];P.giant?P.state!=="coming"&&P.age>1.6&&w.plates.splice(R,1):P.state==="flung"&&P.z>=cp?(w.plates.splice(R,1),t.landed(P)):P.state==="escaped"&&P.age>.9&&w.plates.splice(R,1)}w.over||(w.misses>=Jn?w.over=!0:(w.cow==="sent"||w.cow==="through")&&(w.over=!0,w.won=!0,w.score+=(Jn-w.misses)*ax))},reset(){w.plates.length=0,w.time=0,w.score=0,w.combo=0,w.bestCombo=0,w.misses=0,w.returned=0,w.bowls=0,w.x=0,w.over=!1,w.won=!1,w.rant=0,w.cow="unmet",n=0,i=0,r=0,d.left=0,s=.25,o=0,a=0,l=0,c=1}};return w.reset(),w}const W0=40,lR=new Y(0,4.3,-3.75),cR=[new Y(2.5,2.6,-3.75),new Y(1.95,1,4.6)],Tl=1.4,uR=new Y(0,.75,4.65);function fR(t){const e=new zn(W0,1.7777777777777777,.1,80),n={from:new Y(0,7,11),to:new Y(0,1.4,-1.2)},i=new Y,r=new Y;let s=0,o=0,a=0,l=0,c=0,d=!0,p=0,h=0,m=0,_=0;return{camera:e,fit(E,v){const u=E/Math.max(1,v);d=u>1.05;const g=Math.min(1,Math.max(0,(1.25-u)/.75)),y=.46+g*.24,x=.84-g*.31,w=-.97+g*.28,M=Math.tan(W0*Math.PI/360),f=Math.cos(y),S=Math.sin(y),b=(X,N,U)=>{const $=X.y-Tl,C=X.z-N;return($*f-C*S)/((U-$*S-C*f)*M)},R=(X,N,U)=>X.x/((U-(X.y-Tl)*S-(X.z-N)*f)*M*u);let P=8,D=0;for(;P<60;P+=.25){let X=-8,N=8;for(let U=0;U<18;U+=1)D=(X+N)/2,b(uR,D,P)<w?X=D:N=D;if(b(lR,D,P)<=x&&cR.every(U=>R(U,D,P)<.97))break}n.to.set(0,Tl,D),n.from.set(0,Tl+S*P,D+f*P),p=M*u*P*.42,h=M*P*.27/S},aside(E){m=E?1:0},shake(E){t.reducedMotion||(s=Math.min(1,s+E))},punch(E){t.reducedMotion||(l=Math.min(1,l+E))},close(E){c=t.reducedMotion?0:E},update(E,v){o+=E,s=Math.max(0,s-E*2.6),a+=((t.reducedMotion?0:v)-a)*Math.min(1,E*3),l=Math.max(0,l-E*6);const u=s*s*.34;e.position.copy(n.from).lerp(n.to,a*.05+l*.05+c*(d?.16:.08)),_+=(m-_)*(t.reducedMotion||E===0?1:Math.min(1,E*7)),r.copy(n.to);const g=d?_*p:0,y=d?0:_*h;r.x-=g,r.z+=y,e.position.x+=Math.sin(o*67)*u-g,e.position.z+=y,e.position.y+=Math.sin(o*83+1)*u,e.lookAt(r),e.rotateZ(Math.sin(o*59+2)*u*.12)},project(E){return i.copy(E).project(e),{x:i.x*.5+.5,y:.5-i.y*.5}}}}const Fo={chicken:16767432,fish:9426674,steak:13637672,flock:16773336,shark:11126486,cow:16775408},dR=[16769098,16734774,16777215,3579994,3112912],X0=["","","DOUBLE!","TRIPLE!","QUADRUPLE!","STAMPEDE!"],hR=["","Mains: bigger, some with teeth","Dessert: the whole farm","Last order: one cow"],q0=2.9,pR=2,Y0=1.9;function mR(t){const e=new jh,n=fR(t),i=sR(t,e),r=iR(t);e.add(r.group);const s=Z2(t,e),o=j2(t,e),a=eR(t,e),l=s2(e,t.quality==="low"?70:190),c=tR(t,e),d=d2(t),p=r2(t),h=new Y,m=new Y,_=new Set;let E=0,v=0,u=0,g=0,y=!1,x=0,w=0,M=-1,f=1,S=0,b=0;const R=()=>Math.min(1,C.misses/Jn+(C.over&&!C.won?.2:0)),P=(L,B,z=0)=>{if(!B&&v>0)return;const ee=d.shout(L,z),le=R();p.shout(ee,le),r.shout(.35+ee.length*.028,.65+le*.5),v=B?1.1:.85},D=(L,B,z,ee,le)=>{const Ue=n.project(h.set(L,B,z));d.pop(ee,Ue.x,Ue.y,le)},X=(L,B,z)=>D(L.x,Bt+1.1+L.y,L.z,B,z),N=()=>{const L=C.multiplier();L>f&&(D(C.x,2.6,Mr,L===Xd?`HUGE HANDS! x${L}`:`BIGGER HANDS! x${L}`,"#ff9d2e"),p.ding()),f=L},U=(L,B,z)=>{const ee=Zl-Math.max(0,L.tough);if(r.slap(C.x,L.z),i.strike(3),p.slap(ee,!0),h.set(C.x*.7,Bt+1.2,L.z),c.pow(h,B?3.2:1.4+ee*.06),l.burst(h,Fo.cow,14,5.5,.09),D(ee%2===0?-1.7:1.7,Bt+.9,L.z+2.2,`+${z}`,"#ffffff"),n.punch(.7),n.shake(B?1:.3+ee*.02),w=t.reducedMotion?0:B?.16:.03,P("cowslap",!0,ee-1),!!B){p.boom(),p.moan(),s.jump();for(const le of dR)l.burst(h.set(0,Bt+1.2,0),le,t.quality==="low"?8:20,9,.1)}},C=aR({served(L){s.serve(L.lane),p.cry(L.kind)},slapped(L,B,z,ee){if(x+=1,L.giant){U(L,B,ee);return}r.slap(L.x,L.z),i.strike(L.lane),p.slap(C.combo,z),h.set(L.x,Bt+.5,L.z),c.pow(h,(z?1.25:1)*(.8+L.size*.2)),l.burst(h,Fo[L.kind],z?16:10,z?5.5:4.2,.075),X(L,z?`CLOSE! +${ee}`:`+${ee}`,z?"#ffe04a":"#ffffff"),n.shake(z?.5:.36),n.punch(.5),w=t.reducedMotion?0:.035,N(),P(B?L.kind:"shoved",!1)},whiffed(){r.slap(C.x,-2),p.whiff(),f=1,l.burst(h.set(C.x,Bt+.2,-2),12169896,6,2.4,.06),D(C.x,Bt+.9,-2,"SWISH!","#e6dfd2")},bowled(L,B,z){p.slap(C.combo+z*2,!0),h.set(L.x,Bt+.6,L.z),c.pow(h,.9+z*.2),l.burst(h,Fo[L.kind],14,5,.075),X(L,`${X0[Math.min(X0.length-1,z)]} +${B}`,"#ff9d2e"),n.shake(.2),z<=3&&P(z>2?"strike":"bowled",!0)},hopped(L){p.cry(L.kind)},landed(L){s.bonk(L.lane),p.splat(),a.release(L.id),l.burst(h.set(xn[L.lane],1.8,cp+.4),Fo[L.kind],14,4.6,.09),n.shake(.16)},escaped(L,B){o.seat(Math.min(B,Jn)-1,m),L.giant?p.moan():p.cry(L.kind),n.shake(.45+B*.15),f=1,c.scream(h.set(C.x,2.7,Mr+.9),2+B),D(0,Bt,-1.4,`RAW PLATE ${B} OF ${Jn}`,"#ff8a70"),P(L.giant&&B<Jn?"cowmissed":"missed",!0,B)},course(L){p.ding(),P("course",!0,L),t.hud.say(hR[L],2.6),L===3&&(p.rumble(),b=Y0)},dropped(){p.boom(),p.moan(),s.jump(),c.thump(h.set(0,Bt+.05,Rc+1.4)),l.burst(h.set(0,Bt+.3,Rc+1.4),15261908,30,7,.12),n.shake(1),P("cowdrop",!0)}}),W=L=>{for(const B of C.plates){const z=a.get(B);if(z.pose(B,E),B.giant&&B.state==="flung"){const le=Math.min(1,B.age/1.15);t.reducedMotion?h.set(0,14,2):h.copy(n.camera.position).setY(n.camera.position.y+2.4),z.group.position.lerp(h,le*le),z.group.position.y+=Math.sin(le*Math.PI)*1.6,z.group.visible=le<1}if(B.state!=="escaped")continue;const ee=Math.min(1,B.age/.6);z.group.position.lerp(m,ee),z.group.position.y+=Math.sin(ee*Math.PI)*2.3,ee>=1&&B.age-L<.6&&(o.poison(Math.min(C.misses,Jn)-1),p.crash(),B.giant&&(p.boom(),n.shake(1)),l.burst(m,Fo[B.kind],22,5,.12))}for(const B of _)C.plates.some(z=>z.id===B)||(a.release(B),_.delete(B));for(const B of C.plates)_.add(B.id)},G=(L,B)=>{E+=L;const z=R(),ee=B?C.target():null,le=C.over&&!C.won,Ue=le&&!y?1-Math.max(0,g)/q0:0,Re=le?0:(C.multiplier()-1)/(Xd-1);if(r.update({x:C.x,rage:z,dt:L,joy:C.cow==="sent"?1:0,power:Re,boil:Ue}),n.close(Ue),s.update(L,Math.max(z,C.over?0:Jl(C.time)*.25)),o.update(L),i.update(L,z,ee?ee.giant?3:ee.lane:-1,Math.min(1,Math.max(0,C.time-8)/30)),b-=L,b>0&&B&&n.shake(L*(3.2+(Y0-b)*1.4)),u-=L,z>.3&&u<=0&&!(C.over&&C.won)){u=.13-z*.09;for(const $e of[-1,1])l.steam(r.ear($e,h),$e)}l.update(L),n.update(L,z),c.update(L,n.camera)},J=()=>{const L=C.plates.find(B=>B.giant&&B.state==="coming");t.hud.objective(C.over?C.won?"Service!":"Kitchen closed":L?"Slap the cow!":C.misses===Jn-1?"Last chance!":"Slap it back!"),t.hud.meter("cow","Cow",L?L.tough/Zl:null),M!==C.misses&&(M=C.misses,t.hud.meter("rage","",null),t.hud.meter("rage",`Rage ${C.misses}/${Jn}`,C.misses/Jn)),t.hud.counter("score","Score",String(C.score)),t.hud.counter("hand","Slap",`x${C.multiplier()}`),t.hud.counter("time","Time",String(Math.max(0,Math.ceil(Ws-C.time))))},V=L=>{const B=C.next();if(C.over||!B)return null;if(B.giant){if(B.y>0||B.tough<Zl-1)return null;const Ue=n.project(h.set(0,Bt,B.z+4));return{text:"KEEP SLAPPING!",x:Ue.x,y:Ue.y}}if(x>=3||B.z>2)return null;const z=n.project(h.set(B.x,Bt+1.35,B.z)),ee=B.x-C.x;return Math.abs(ee)>Wd*.9?{text:ee>0?"MOVE >>":"<< MOVE",x:z.x,y:z.y}:B!==C.target()?{text:"WAIT...",x:z.x,y:z.y}:{text:L.device==="touch"?"TAP SLAP!":L.device==="gamepad"?"PRESS A!":"CLICK OR SPACE!",x:z.x,y:z.y}},Z=()=>{const{half:L,top:B}=r.size(),z=n.project(h.set(C.x,B,Mr)),ee=n.project(h.set(C.x-L,3,Mr)),le=n.project(h.set(C.x+L,3,Mr));return{left:ee.x,right:le.x,top:z.y}},ie=()=>{const L=C.next();return!L||L.giant?C.x:xn[L.lane]},k=()=>{y=!0,d.clear();const L=B2(C.score),B=C.won?C.cow==="sent"?"You sent back an entire cow.":"The cow got a table.":"Three raw plates got through.";t.end({won:C.won,title:L.name,reason:`${B} ${L.verdict}`,results:[{label:"Sent back alive",value:String(C.returned)},{label:"Bowled over",value:String(C.bowls)},{label:"Longest streak",value:String(C.bestCombo)},{label:"The cow",value:C.cow==="sent"?"Sent back":C.cow==="through"?"Has a table":"Never met her"},{label:"Lasted",value:C.won?"Full service":`${Math.min(Ws,Math.floor(C.time))} s`}]})};return n.fit(16,9),n.update(0,0),{scene:e,camera:n.camera,start(){C.reset(),a.clear(),_.clear(),r.reset(),o.reset(),d.clear(),v=0,g=0,y=!1,x=0,w=0,M=-1,f=1,S=0,b=0,n.aside(!1),n.close(0),p.ding(),P("course",!0,0)},update(L,B){v-=L;const z=C.over,ee=B.pressed("primary")||B.pressed("jump")||B.pressed("use");w-=L;const le=w>0?.12:1;if(C.step(L*le,B.move.x/le,B.look.x,ee),C.over&&!z&&(g=C.won?pR:q0,p.end(C.won),C.won)){S=.55;const Ue=Jn-C.misses;d.pop(`${Ue} TO SPARE! +${Ue*ax}`,.5,.62,"#ffe04a")}W(L*le),G(L,!C.over),p.update({playing:!C.over,through:Math.min(1,C.time/Ws),rage:R(),course:Jl(C.time)}),J(),d.draw(L,t.hud.layout(),R(),Z(),V(B)),S>0&&(S-=L,S<=0&&P(C.cow==="sent"?"won":"cowmissed",!0)),C.over&&!y&&(!C.won&&g>1.3&&g-L<=1.3&&P("lost",!0),g-=L,g<=0&&k())},idle(L){n.aside(!0),v-=L,W(L),G(L,!1),p.update({playing:!1,through:0,rage:R(),course:0})},snapshot:()=>({score:C.score,progress:C.won?1:Math.min(1,C.time/Ws),health:Math.max(0,1-C.misses/Jn),stats:{combo:C.combo,multiplier:C.multiplier(),misses:C.misses,rage:R(),moveSpeed:sx,reach:Wd,inReach:C.target()?1:0,position:C.x,nextX:ie(),course:Jl(C.time)+1,time:C.time,platesReturned:C.returned}}),resize(L,B){n.fit(L,B),n.update(0,R())}}}const gR={title:"It's Raw",tagline:"Every dish is still alive",briefing:"Slap the raw food back at the chefs before it reaches the dining room. Three plates through and you are out. Last 45 seconds and Gordon ranks you, from Donkey to Head Chef.",theme:{accent:"#ff5a36",ink:"#fff6e6",surface:"#260a0c"},actions:{primary:"Slap"},setup:mR},vR=["primary","secondary","jump","dash","use"],$0=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],K0={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Al={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},_R={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},ef=56,xR=.16;class SR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,ef);this.stickVector={x:s/a*(l/ef),y:-o/a*(l/ef)};const c=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,m;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of n)Al[_]&&a.add(Al[_]);for(const _ of this.tapped)Al[_]&&a.add(Al[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const _ of l){if(!_||!_.connected)continue;const E=w=>Math.abs(_.axes[w]??0)>xR?_.axes[w]:0,v=E(0),u=E(1),g=E(2),y=E(3);let x=v!==0||u!==0||g!==0||y!==0;i+=v,r-=u,s+=g*2.6*e,o-=y*1.8*e;for(const[w,M]of Object.entries(_R))(h=_.buttons[Number(w)])!=null&&h.pressed&&(a.add(M),x=!0);(m=_.buttons[9])!=null&&m.pressed&&(c=!0),x&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const d=Math.hypot(i,r);d>1&&(i/=d,r/=d);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:o*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const MR=[],tf={items:MR},Z0=tf==null?void 0:tf.items,up=(Array.isArray(Z0)?Z0:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),yR=new Set(up.map(t=>t.id)),J0=up.some(t=>t.kind==="coin"),Rl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},ER={low:1,medium:1.5,high:2},wR={low:1e6,medium:16e5,high:16e5},qd=new Set,vn=t=>(t&&qd.size<4e3&&qd.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...qd],writable:!1,configurable:!1});function we(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function TR(t,e){var ve;await Ux();let n={...Rl},i={},r=0;try{const O=JSON.parse(on.loadSaved()||"{}");if(O&&typeof O=="object"){const ne=O.settings||{};n={volume:typeof ne.volume=="number"?Math.min(1,Math.max(0,ne.volume)):Rl.volume,sensitivity:typeof ne.sensitivity=="number"?Math.min(3,Math.max(.2,ne.sensitivity)):Rl.sensitivity,invertY:ne.invertY===!0,quality:["low","medium","high"].includes(ne.quality)?ne.quality:Rl.quality,reducedMotion:typeof ne.reducedMotion=="boolean"?ne.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>on.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=we("canvas",{id:"toki-view",tabindex:0}),d=we("canvas",{id:"toki-hud-canvas"}),p=we("div",{class:"toki-objective"}),h=we("div",{class:"toki-meters"}),m=we("div",{class:"toki-counters"}),_=we("div",{class:"toki-say",role:"status"}),E=we("div",{class:"toki-crosshair",hidden:!0}),v=we("div",{class:"toki-say-room"},[_]),u=we("div",{id:"toki-hud"},[p,h,m,v,E]),g=we("div",{class:"toki-safe"}),y=we("div",{class:"toki-stick",hidden:!0},[we("div",{class:"toki-knob"})]),x=we("div",{class:"toki-touch-buttons",hidden:!0}),w=we("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Wt()}),M=we("div",{id:"toki-screen",hidden:!0}),f=we("div",{id:"toki-shell"},[c,d,u,y,x,w,M,g]);f.style.setProperty("--accent",t.theme.accent),f.style.setProperty("--ink",t.theme.ink),f.style.setProperty("--surface",t.theme.surface),e.replaceChildren(f),document.title=t.title;const S=new i2({canvas:c,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=p_,S.toneMapping=Gh,S.info.autoReset=!1;let b=1,R=0,P=!1;const D=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ne=Math.sqrt(wR[n.quality]/O),fe=Math.min(window.devicePixelRatio||1,ER[n.quality],ne)*b;Math.abs(fe-S.getPixelRatio())>.01&&S.setPixelRatio(fe)};D();const X=new AudioContext,N=X.createGain(),U=X.createAnalyser();U.fftSize=512,N.gain.value=n.volume,N.connect(U),U.connect(X.destination);const $=new Float32Array(U.fftSize);let C=0;const W=new Map,G=new Map;let J=0,V=null,Z=!1;const ie=[],k=()=>{const O=f.getBoundingClientRect(),ne=e.clientWidth||1,fe=e.clientHeight||1,K=$n=>{const si=$n.getBoundingClientRect();return si.width<1||si.height<1?null:Object.freeze({left:Math.floor(si.left-O.left),top:Math.floor(si.top-O.top),right:Math.ceil(si.right-O.left),bottom:Math.ceil(si.bottom-O.top)})},he=window.getComputedStyle(g),Pe=$n=>Math.max(0,Math.round(parseFloat($n)||0)),ge=Object.freeze({top:Pe(he.paddingTop),right:Pe(he.paddingRight),bottom:Pe(he.paddingBottom),left:Pe(he.paddingLeft)}),Ke=window.getComputedStyle(f).getPropertyValue("--toki-shape").trim(),gt=K(p),yt=K(h),Dt=K(m),mn=K(v),Nn=K(x),zi=K(w);let Ei=ge.left,Ut=ge.top,Dn=ne-ge.right,ri=fe-ge.bottom;for(const $n of[gt,zi,Dt,yt,mn])$n&&($n.top+$n.bottom<fe?Ut=Math.max(Ut,$n.bottom):ri=Math.min(ri,$n.top));return Nn&&Nn.top<ri&&Nn.bottom>Ut&&((Nn.left-Ei)*(ri-Ut)>=(Dn-Ei)*(Nn.top-Ut)?Dn=Math.min(Dn,Nn.left):ri=Nn.top),Dn=Math.max(Ei,Dn),ri=Math.max(Ut,ri),Object.freeze({width:ne,height:fe,shape:Ke==="upright"||Ke==="short"?Ke:"wide",touch:!w.hidden,inset:ge,objective:gt,meters:yt,counters:Dt,say:mn,actions:Nn,pause:zi,free:Object.freeze({left:Ei,top:Ut,right:Dn,bottom:ri})})},L={layout(){return V??(V=k())},onLayout(O){typeof O=="function"&&ie.length<8&&ie.push(O)},objective(O){p.textContent!==O&&(V=null),p.textContent=vn(O),p.hidden=!O},meter(O,ne,fe){let K=W.get(O);if(fe===null){K==null||K.row.remove(),W.delete(O),V=null;return}if(!K){V=null;const he=we("div",{class:"toki-meter-fill"}),Pe=we("div",{class:"toki-meter"},[we("span",{text:vn(ne)}),we("div",{class:"toki-meter-track"},[he])]);h.append(Pe),K={row:Pe,fill:he},W.set(O,K)}K.fill.style.width=`${Math.round(Math.min(1,Math.max(0,fe))*100)}%`},counter(O,ne,fe){let K=G.get(O);if(fe===null){K==null||K.row.remove(),G.delete(O),V=null;return}if(!K){V=null;const he=we("strong"),Pe=we("div",{class:"toki-counter"},[we("span",{text:vn(ne)}),he]);m.append(Pe),K={row:Pe,value:he},G.set(O,K)}K.value.textContent!==fe&&((K.value.textContent||"").length!==fe.length&&(V=null),K.value.textContent=vn(fe))},say(O,ne=4){_.textContent=vn(O),_.hidden=!O,V=null,window.clearTimeout(J),O&&(J=window.setTimeout(()=>{_.hidden=!0,V=null},ne*1e3))},crosshair(O){E.hidden=!O},canvas:d},B=()=>{var O;L.objective("");for(const ne of[...W.keys()])L.meter(ne,"",null);for(const ne of[...G.keys()])L.counter(ne,"",null);L.say(""),L.crosshair(!1),(O=d.getContext("2d"))==null||O.clearRect(0,0,d.width,d.height)};let z=a?"preview":"title",ee=!1,le={title:"",reason:"",results:[],newBest:!1};const Ue=(O,ne)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,ne):"",Re={renderer:S,audio:{ctx:X,out:N},hud:L,owns:O=>yR.has(O)&&on.owns(O),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(O,ne){const fe=document.createElement("canvas");return fe.width=Math.max(1,Math.min(4096,Math.floor(O))),fe.height=Math.max(1,Math.min(4096,Math.floor(ne))),fe},end(O){if(z!=="playing")return;z="ended",ee=!!(O!=null&&O.won),Xe.releaseAll(),bt();const ne=Math.max(0,Math.floor(Je.snapshot().score||0)),fe=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(he=>({label:Ue(he==null?void 0:he.label,24),value:Ue(he==null?void 0:he.value,24)})).filter(he=>he.label&&he.value),K=ne>r;K&&(r=ne,s()),le={title:Ue(O==null?void 0:O.title,40),reason:Ue(O==null?void 0:O.reason,160),results:fe,newBest:K},on.gameOver(ne,ee),de("ended")},store:{get:O=>i[O],set(O,ne){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof ne=="string"?ne.slice(0,120):ne,s())}}};if(a){const O=(o.get("preview")||"").split(",").filter(Boolean);on.setOwnedForPreview(O),u.hidden=!0;const ne=new jh;ne.background=new Oe(1645345),ne.add(new W_(14673663,2105898,1.1));const fe=new zd(16777215,2.4);fe.position.set(3,5,4),fe.castShadow=!0,ne.add(fe);const K=new zd(10467327,1.2);K.position.set(-4,2,-3),ne.add(K);const he=new lt(new tp(1.6,48),new pi({color:2369070,roughness:.9}));he.rotation.x=-Math.PI/2,he.receiveShadow=!0,ne.add(he);const Pe=t.preview?t.preview(Re,O):new Ge,ge=new Hr().setFromObject(Pe),Ke=ge.getSize(new Y),gt=ge.getCenter(new Y),yt=1.5/Math.max(Ke.x,Ke.y,Ke.z,.001),Dt=new Ge;Pe.position.sub(gt),Dt.add(Pe),Dt.scale.setScalar(yt),Dt.position.y=Ke.y*yt/2+.02,ne.add(Dt);const mn=new zn(38,1,.1,50);mn.position.set(2.1,1.5,2.6),mn.lookAt(0,.7,0);const Nn=()=>{const Ut=e.clientWidth||1,Dn=e.clientHeight||1;S.setSize(Ut,Dn,!1),mn.aspect=Ut/Dn,mn.updateProjectionMatrix()};new ResizeObserver(Nn).observe(e),Nn();let zi=0;const Ei=Ut=>{l||(Dt.rotation.y=Ut*6e-4),S.info.reset(),S.render(ne,mn),zi+=1,on.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:zi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Pl,audioPeak:0,camera:[mn.position.x,mn.position.y,mn.position.z],yaw:0,pitch:0,device:"keyboard"}),zi===3&&on.ready(),window.requestAnimationFrame(Ei)};window.requestAnimationFrame(Ei);return}const $e=vR.filter(O=>typeof t.actions[O]=="string"),Xe=new SR({surface:c,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{z==="playing"?Wt():z==="paused"&&it==="pause"&&nn()},onTouch:()=>{dt=!0,ye()},onStick:O=>{y.hidden=!O,O&&(y.style.left=`${O.x}px`,y.style.top=`${O.y}px`,y.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of $e){const ne=we("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:vn(t.actions[O])}),fe=K=>he=>{he.preventDefault(),Xe.setTouchAction(O,K)};ne.addEventListener("pointerdown",fe(!0));for(const K of["pointerup","pointercancel","pointerleave"])ne.addEventListener(K,fe(!1));x.append(ne)}let ze=!1;const It=()=>{var O;if(Xe.device==="keyboard")try{const ne=c.requestPointerLock();(O=ne==null?void 0:ne.catch)==null||O.call(ne,()=>{})}catch{}},bt=()=>{document.pointerLockElement&&document.exitPointerLock(),ze=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ze=!0:ze&&z==="playing"&&(ze=!1,Wt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&z==="playing"&&Wt()}),c.addEventListener("pointerdown",O=>{window.focus(),z==="playing"&&O.pointerType==="mouse"&&It()});const Je=t.setup(Re),ft={};for(const O of t.options||[])ft[O.id]=((ve=O.choices[0])==null?void 0:ve.id)??"";let wn=0,Pt=0;const Zt=()=>{B(),Xe.releaseAll(),Je.start({...ft}),wn=0,Pt=0,C=0,z="playing",de(null),X.resume(),on.gameplayStart(),It(),P=!1,R=0},Wt=()=>{z==="playing"&&(z="paused",Xe.releaseAll(),bt(),X.suspend(),de("pause"))},nn=()=>{z==="paused"&&(z="playing",de(null),X.resume(),It())},q=()=>{B(),z="title",X.resume(),de("title")};on.onPause(()=>Wt()),on.onContinue(()=>{z!=="ended"||ee||!J0||!Je.resume||(Xe.releaseAll(),Je.resume(),z="playing",de(null),X.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||it!=="title"&&it!=="ended"&&it!=="pause"||(O.preventDefault(),it==="pause"?nn():Zt())});const pn=O=>{var ne;O&&(window.parent===window||(ne=navigator.userActivation)!=null&&ne.hasBeenActive)&&O.focus({preventScroll:!0})};let it=null,dt=!1;function ye(){const O=dt&&it===null;x.hidden===O&&(V=null,Z=!0),x.hidden=!O,w.hidden=!O}let mt="title";const Ce=(O,ne,fe,K=!1)=>we("button",{id:O,type:"button",class:K?"toki-button toki-primary":"toki-button",text:ne,onclick:fe}),ke=(O,ne,fe,K)=>we("div",{class:"toki-field"},[we("span",{class:"toki-label",text:O}),we("div",{class:"toki-segmented",role:"group","aria-label":O},ne.map(he=>we("button",{type:"button",class:"toki-segment","aria-pressed":String(fe()===he.id),text:he.label,onclick:()=>{K(he.id),de(it)}})))]),I=(O,ne,fe,K,he,Pe)=>{const ge=we("input",{type:"range",min:ne,max:fe,step:K,value:he,"aria-label":O,oninput:()=>{Pe(Number(ge.value)),s()}});return we("label",{class:"toki-field"},[we("span",{class:"toki-label",text:O}),ge])},T=(O,ne,fe)=>{const K=we("input",{type:"checkbox","aria-label":O,oninput:()=>{fe(K.checked),s()}});return K.checked=ne,we("label",{class:"toki-field toki-toggle"},[we("span",{class:"toki-label",text:O}),K])},Q=()=>up.length>0&&on.hasStore()?Ce("toki-store","Store",()=>on.openStore()):null;function de(O){if(it=O,ye(),M.hidden=O===null,M.dataset.screen=O??"",u.hidden=z!=="playing"&&z!=="paused",V=null,O===null){M.replaceChildren(),pn(c);return}let ne;if(O==="title")ne=we("div",{class:"toki-panel toki-title"},[we("h1",{text:vn(t.title)}),we("p",{class:"toki-tagline",text:vn(t.tagline)}),we("p",{class:"toki-briefing",text:vn(t.briefing)}),...(t.options||[]).map(fe=>ke(vn(fe.label),fe.choices.map(K=>({id:K.id,label:vn(K.label)})),()=>ft[fe.id],K=>{ft[fe.id]=K})),we("div",{class:"toki-row"},[Ce("toki-play","Play",Zt,!0),Q(),Ce("toki-settings","Settings",()=>{mt="title",de("settings")}),Ce("toki-controls","Controls",()=>{mt="title",de("controls")})])]);else if(O==="pause")ne=we("div",{class:"toki-panel"},[we("h2",{text:"Paused"}),we("div",{class:"toki-column"},[Ce("toki-resume","Resume",nn,!0),Q(),Ce("toki-settings","Settings",()=>{mt="pause",de("settings")}),Ce("toki-controls","Controls",()=>{mt="pause",de("controls")}),Ce("toki-restart","Restart",Zt),Ce("toki-title","Quit to title",q)])]);else if(O==="ended"){const fe=Math.max(0,Math.floor(Je.snapshot().score||0)),K=he=>he.toLocaleString("en-US");ne=we("div",{class:`toki-panel toki-ended ${ee?"toki-won":"toki-lost"}`},[we("p",{class:"toki-tagline",text:ee?"Run complete":"Run over"}),we("h2",{text:vn(le.title)||(ee?"You made it":"Not this time")}),le.reason?we("p",{class:"toki-briefing",text:vn(le.reason)}):null,we("div",{class:"toki-scoreline"},[we("div",{class:"toki-score"},[we("span",{class:"toki-label",text:"Score"}),we("strong",{text:K(fe)})]),we("div",{class:"toki-score toki-best"},[we("span",{class:"toki-label",text:le.newBest?"New best":"Best"}),we("strong",{text:K(Math.max(r,fe))})])]),le.results.length?we("dl",{class:"toki-results"},le.results.flatMap(he=>[we("dt",{text:vn(he.label)}),we("dd",{text:vn(he.value)})])):null,we("div",{class:"toki-row"},[Ce("toki-again","Play again",Zt,!0),!ee&&J0&&Je.resume&&on.hasContinue()?Ce("toki-continue","Continue",()=>on.offerContinue()):null,Q(),Ce("toki-title","Title",q)])])}else if(O==="settings")ne=we("div",{class:"toki-panel"},[we("h2",{text:"Settings"}),I("Volume",0,1,.05,n.volume,fe=>{n.volume=fe,N.gain.value=fe}),I("Look sensitivity",.2,3,.1,n.sensitivity,fe=>{n.sensitivity=fe}),T("Invert look up and down",n.invertY,fe=>{n.invertY=fe}),ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,fe=>{n.quality=fe,S.shadowMap.enabled=fe!=="low",b=1,P=!1,R=0,D(),s()}),T("Reduce motion",n.reducedMotion,fe=>{n.reducedMotion=fe}),we("div",{class:"toki-row"},[Ce("toki-back","Back",()=>de(mt),!0)])]);else{const fe=[["Move",$0[0][1],"Left stick"],["Look",$0[1][1],"Right stick"],...$e.map(K=>[t.actions[K],K0[K].keyboard,K0[K].controller]),["Pause","Esc or P","Start"]];ne=we("div",{class:"toki-panel"},[we("h2",{text:"Controls"}),we("table",{class:"toki-table"},[we("thead",{},[we("tr",{},[we("th",{text:""}),we("th",{text:"Keyboard and mouse"}),we("th",{text:"Controller"})])]),we("tbody",{},fe.map(([K,he,Pe])=>we("tr",{},[we("th",{text:K}),we("td",{text:he}),we("td",{text:Pe})])))]),we("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),we("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),we("div",{class:"toki-row"},[Ce("toki-back","Back",()=>de(mt),!0)])])}M.replaceChildren(ne),M.scrollTop=0,pn(ne.querySelector(".toki-primary"))}const ue=()=>{var fe;const O=e.clientWidth||1,ne=e.clientHeight||1;D(),S.setSize(O,ne,!1),Je.camera.aspect=O/ne,Je.camera.updateProjectionMatrix(),d.width=O,d.height=ne,V=null,Z=!0,(fe=Je.resize)==null||fe.call(Je,O,ne)};new ResizeObserver(ue).observe(e),ue();const _e=new Y,xe=new Y;let oe=Pl;const ce=()=>{const O=Je.scene,ne={...Pl,environment:O.environment!==null,fog:O.fog!==null,post:typeof Je.render=="function"};return O.traverseVisible(fe=>{if(fe instanceof $c){ne.lights+=1,fe.castShadow&&(ne.shadowLights+=1);return}if(!(fe instanceof lt))return;ne.meshes+=1,fe.castShadow&&(ne.casters+=1);const K=Array.isArray(fe.material)?fe.material[0]:fe.material;K&&(K instanceof pi?(ne.lit+=1,(K.map||K.bumpMap||K.normalMap||K.roughnessMap)&&(ne.textured+=1),(K.bumpMap||K.normalMap)&&(ne.relief+=1),(ne.environment||K.envMap)&&(ne.reflecting+=1)):K instanceof r1||K instanceof i1||K instanceof i0?(ne.lit+=1,(K.map||K.bumpMap||K.normalMap)&&(ne.textured+=1),(K.bumpMap||K.normalMap)&&(ne.relief+=1),!(K instanceof i0)&&K.envMap&&(ne.reflecting+=1)):K instanceof fs?ne.unlit+=1:ne.custom+=1)}),ne},me=[];let F=performance.now(),ae=0,se=0;const Se=O=>{var gt;const ne=(O-F)/1e3;F=O;const fe=Math.min(Math.max(ne,0),1/20);if(se+=1,Z){Z=!1;const yt=L.layout();for(const Dt of ie)Dt(yt)}z==="playing"?(Xe.beginFrame(fe),Je.update(fe,Xe),wn+=1,Pt+=fe):(z==="title"||z==="ended")&&((gt=Je.idle)==null||gt.call(Je,fe)),S.info.reset(),Je.render?Je.render(S):S.render(Je.scene,Je.camera);const K=ne>.25;z!=="paused"&&!K&&(me.push(ne),me.length>90&&me.shift());const he=me.reduce((yt,Dt)=>yt+Dt,0)/Math.max(1,me.length),Pe=he>0?1/he:0;if(se%6===0&&X.state==="running"){U.getFloatTimeDomainData($);let yt=0;for(let Dt=0;Dt<$.length;Dt+=1)yt+=$[Dt]*$[Dt];C=Math.max(C,Math.sqrt(yt/$.length))}if(K)ae=0;else if(z!=="paused"&&me.length>=45&&!P){if(R>0)Pe<R*1.1&&(P=!0,b=1,D(),me.length=0),R=0,ae=0;else if(ae=Pe<50?ae+ne:0,ae>1.5&&b>.5){const yt=b===1;yt&&(R=Pe),b=Math.max(.5,b*(yt?.7:.85)),D(),ae=0,me.length=0}}(se===2||se%60===0)&&(oe=ce());const ge=Je.snapshot();Je.camera.getWorldPosition(xe),Je.camera.getWorldDirection(_e);const Ke={phase:z,score:Math.max(0,Math.floor(ge.score||0)),progress:Math.min(1,Math.max(0,ge.progress||0)),health:Math.min(1,Math.max(0,ge.health??1)),stats:ge.stats||{},tick:wn,runSeconds:Pt,fps:Pe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:oe,audioPeak:C,camera:[xe.x,xe.y,xe.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:Xe.device};on.report(Ke),se===2&&on.ready(),window.requestAnimationFrame(Se)};de("title"),window.requestAnimationFrame(Se)}function AR(){const t=Xo.useRef(null),e=Xo.useRef(!1);return Xo.useEffect(()=>{e.current||!t.current||(e.current=!0,TR(gR,t.current))},[]),cg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}h_(document.getElementById("root")).render(cg.jsx(AR,{}));
